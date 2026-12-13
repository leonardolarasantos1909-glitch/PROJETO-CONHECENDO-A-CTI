-- Run after the migrations as database owner. All fixtures are rolled back.
\set ON_ERROR_STOP on
begin;
set local plpgsql.check_asserts = on;

insert into auth.users(id) values ('10000000-0000-4000-8000-000000000003');
set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000003', true);
select set_config('request.jwt.claims', '{"sub":"10000000-0000-4000-8000-000000000003","role":"authenticated"}', true);

insert into public.files(id, user_id, name, kind, path, media_type, bytes)
values (
  '30000000-0000-4000-8000-000000000003', auth.uid(), 'Ilustração.png', 'upload',
  '10000000-0000-4000-8000-000000000003/30000000-0000-4000-8000-000000000003', 'image/png', 128
);

insert into public.profiles(id, name) values (auth.uid(), 'Perfil de teste');
insert into public.profiles(id, avatar_file_id)
values (auth.uid(), '30000000-0000-4000-8000-000000000003')
on conflict (id) do update set avatar_file_id = excluded.avatar_file_id;

do $$
begin
  assert (
    select name = 'Perfil de teste' and avatar_file_id = '30000000-0000-4000-8000-000000000003'
    from public.profiles where id = auth.uid()
  ), 'A foto deve ser salva mantendo os outros dados do perfil';
end;
$$;

delete from public.files where id = '30000000-0000-4000-8000-000000000003';

do $$
begin
  assert (
    select name = 'Perfil de teste' and avatar_file_id is null from public.profiles where id = auth.uid()
  ), 'A exclusão da imagem deve limpar a foto mantendo o perfil';
end;
$$;

rollback;
