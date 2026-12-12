-- Run after the migration as database owner. All test fixtures are rolled back.
\set ON_ERROR_STOP on
begin;
set local plpgsql.check_asserts = on;
set constraints all immediate;

insert into auth.users(id) values
  ('10000000-0000-4000-8000-000000000001'),
  ('10000000-0000-4000-8000-000000000002');

-- Model another existing Storage policy to check that it still cannot expose
-- private CTI documents or bypass the upload endpoint.
create policy cti_policy_test_broad_storage on storage.objects for all to anon, authenticated
using (true) with check (true);

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', true);
select set_config('request.jwt.claims', '{"sub":"10000000-0000-4000-8000-000000000001","role":"authenticated"}', true);

insert into public.profiles(id, name, role) values ('10000000-0000-4000-8000-000000000001', 'Perfil de teste A', 'estudante');
insert into public.folders(id, user_id, name) values ('20000000-0000-4000-8000-000000000001', auth.uid(), 'Raiz A');
insert into public.folders(id, user_id, parent_id, name) values ('20000000-0000-4000-8000-000000000011', auth.uid(), '20000000-0000-4000-8000-000000000001', 'Filha A');
insert into public.files(id, user_id, folder_id, name, kind, path, media_type, bytes) values (
  '30000000-0000-4000-8000-000000000001', auth.uid(), '20000000-0000-4000-8000-000000000011', 'A.pdf', 'upload',
  '10000000-0000-4000-8000-000000000001/30000000-0000-4000-8000-000000000001', 'application/pdf', 128
);

do $$
begin
  assert (select version = 1 from public.put_learning_record('completion', 'teste', '{"ended":true}', false, 0));
  assert (select count(*) = 0 from public.put_learning_record('completion', 'teste', '{"ended":false}', false, 0));
  assert (select version = 2 from public.put_learning_record('completion', 'teste', '{"ended":false}', false, 1));
  assert (select count(*) = 0 from public.put_learning_record('completion', 'teste', '{"ended":true}', false, 1));
  assert (select version = 3 and data is null and tombstone from public.put_learning_record('completion', 'teste', '{}', true, 2));
  begin
    update public.profiles set role = 'admin';
    raise exception 'Perfil educacional aceitou papel administrativo';
  exception when check_violation then null;
  end;
  begin
    update public.folders set parent_id = '20000000-0000-4000-8000-000000000011'
      where id = '20000000-0000-4000-8000-000000000001';
    raise exception 'Ciclo de pastas aceito';
  exception when check_violation then null;
  end;
  begin
    delete from public.folders where id = '20000000-0000-4000-8000-000000000001';
    raise exception 'Pasta não vazia excluída';
  exception when foreign_key_violation then null;
  end;
  begin
    insert into storage.objects(bucket_id, name) values (
      'cti-private-files', '10000000-0000-4000-8000-000000000001/30000000-0000-4000-8000-000000000001');
    raise exception 'Upload direto aceito';
  exception when insufficient_privilege then null;
  end;
end;
$$;

reset role;
insert into storage.objects(bucket_id, name) values (
  'cti-private-files', '10000000-0000-4000-8000-000000000001/30000000-0000-4000-8000-000000000001');

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000002', true);
select set_config('request.jwt.claims', '{"sub":"10000000-0000-4000-8000-000000000002","role":"authenticated"}', true);

do $$
begin
  assert (select count(*) = 0 from public.profiles), 'A conta B viu perfil da conta A';
  assert (select count(*) = 0 from public.learning_records), 'A conta B viu registros da conta A';
  assert (select count(*) = 0 from public.folders), 'A conta B viu pastas da conta A';
  assert (select count(*) = 0 from public.files), 'A conta B viu arquivos da conta A';
  assert (select count(*) = 0 from storage.objects where bucket_id = 'cti-private-files'), 'A conta B viu objetos da conta A';
  assert (select count(*) = 0 from public.put_learning_record('completion', 'teste', '{}', false, 3));
  begin
    insert into public.files(user_id, folder_id, name, kind, content)
    values (auth.uid(), '20000000-0000-4000-8000-000000000001', 'Link', 'link', 'https://example.org');
    raise exception 'Uma conta organizou conteúdo dentro da pasta de outra';
  exception when foreign_key_violation then null;
  end;
  begin
    perform public.begin_cti_account_deletion('10000000-0000-4000-8000-000000000001');
    raise exception 'A conta B acionou atribuição administrativa';
  exception when insufficient_privilege then null;
  end;
end;
$$;

set local role anon;
select set_config('request.jwt.claim.sub', '', true);
select set_config('request.jwt.claims', '{}', true);

do $$
begin
  assert (select count(*) = 0 from storage.objects where bucket_id = 'cti-private-files');
  begin
    perform * from public.learning_records;
    raise exception 'Visitante conseguiu ler registros pessoais';
  exception when insufficient_privilege then null;
  end;
end;
$$;

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', true);
select set_config('request.jwt.claims', '{"sub":"10000000-0000-4000-8000-000000000001","role":"authenticated"}', true);

do $$
begin
  assert (select count(*) = 1 from storage.objects where bucket_id = 'cti-private-files');
  begin
    delete from public.files where id = '30000000-0000-4000-8000-000000000001';
    raise exception 'Metadados removidos deixando documento privado órfão';
  exception when check_violation then null;
  end;
end;
$$;

set local role service_role;
select public.begin_cti_account_deletion('10000000-0000-4000-8000-000000000001');
do $$ begin
  assert (select count(*) = 1 from public.cti_account_deletion_paths('10000000-0000-4000-8000-000000000001'));
  assert (select count(*) = 0 from public.cti_account_deletion_paths('10000000-0000-4000-8000-000000000002'));
end $$;

set local role authenticated;
do $$ begin
  assert (select count(*) = 0 from public.files);
  assert (select count(*) = 0 from storage.objects where bucket_id = 'cti-private-files');
  begin
    perform * from public.put_learning_record('settings', 'tema', '{"theme":"dark"}', false, 0);
    raise exception 'Escrita aceita com exclusão da conta em andamento';
  exception when insufficient_privilege then null;
  end;
end $$;

reset role;
delete from storage.objects where name = '10000000-0000-4000-8000-000000000001/30000000-0000-4000-8000-000000000001';
delete from auth.users where id = '10000000-0000-4000-8000-000000000001';
do $$ begin
  assert not exists(select 1 from public.profiles where id = '10000000-0000-4000-8000-000000000001');
  assert not exists(select 1 from public.folders where user_id = '10000000-0000-4000-8000-000000000001');
  assert not exists(select 1 from public.files where user_id = '10000000-0000-4000-8000-000000000001');
  assert not exists(select 1 from public.learning_records where user_id = '10000000-0000-4000-8000-000000000001');
  assert exists(select 1 from auth.users where id = '10000000-0000-4000-8000-000000000002');
end $$;

rollback;
\echo Testes de segurança e sincronização concluídos.
