-- ==============================================================================
-- Adiciona controle global de notificações por e-mail em user_settings
-- ==============================================================================

alter table public.user_settings
    add column if not exists notifications_enabled boolean not null default true;

