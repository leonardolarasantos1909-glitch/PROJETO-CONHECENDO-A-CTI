begin;

alter table public.files add constraint files_owner_file_unique unique (user_id, id);

alter table public.profiles
  add column avatar_file_id uuid,
  add constraint profiles_avatar_own_file foreign key (id, avatar_file_id)
    references public.files (user_id, id) on delete set null (avatar_file_id);

create function cti_private.check_profile_avatar()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if new.avatar_file_id is not null and not exists (
    select 1 from public.files
    where user_id = new.id and id = new.avatar_file_id and kind = 'upload'
      and media_type in ('image/jpeg', 'image/png', 'image/webp')
  ) then
    raise exception using errcode = '23514', message = 'Selecione uma imagem da biblioteca pessoal';
  end if;
  return new;
end;
$$;

create trigger profiles_check_avatar before insert or update of avatar_file_id on public.profiles
for each row execute function cti_private.check_profile_avatar();

revoke all on function cti_private.check_profile_avatar() from public;
grant insert (avatar_file_id), update (avatar_file_id) on public.profiles to authenticated;

commit;
