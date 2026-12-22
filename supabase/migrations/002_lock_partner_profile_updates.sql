-- ============================================================================
-- Partners could update every column of their own partner_profiles row through
-- the API, including account_status, the can_* permissions and their custom
-- commission. Row-level security limits rows, not columns.
--
-- Direct writes are removed. Profile changes still work through the functions:
--   * update_own_partner_profile    (partner: contact and payout details only)
--   * admin_update_partner_account  (admin: status, permissions, commission)
-- Both are SECURITY DEFINER, so they do not need these table privileges.
-- ============================================================================
drop policy if exists "partner_profiles_update_own" on public.partner_profiles;

revoke insert, update, delete, truncate on public.partner_profiles from anon, authenticated;
