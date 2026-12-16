-- Rollback of migration 17: removes move_clerk_account. Accounts already moved stay moved; to undo a move, call the
-- function with the ids swapped before running this rollback.
drop function if exists public.move_clerk_account(text, text);
