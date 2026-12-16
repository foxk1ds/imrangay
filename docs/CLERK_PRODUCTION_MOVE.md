# Moving LEVEL UP from Clerk Development to Clerk Production

For the adult owner of the Clerk, Supabase and Vercel accounts.

**Why:**
* The development instance is limited to 100 users and uses test keys.
* Production needs the school's own domain.
* Production gives every person a new user id. LEVEL UP finds a person's data by that id (`profiles.clerk_id`). Voice recordings are stored in a folder named after it. So the ids must be moved.

## Steps
1. **Domain.** The school's IT adds the DNS records Clerk shows for the new production instance, for example on `levelup.<school domain>`.
2. **Production instance** (Clerk dashboard). Copy these settings from development:
   * e-mail code sign-in;
   * Google with the school's own Google OAuth keys;
   * Apple only if the school pays for Apple Developer;
   * bot protection (CAPTCHA) on;
   * the session token claim `"levelup_role": "{{user.public_metadata.role}}"`.
3. **Database.** Install migration 17 (`move_clerk_account`) together with migrations 8 to 16.
4. **Plan** (changes nothing):
   ```bash
   CLERK_DEV_SECRET_KEY=… CLERK_PROD_SECRET_KEY=… node scripts/clerk-prod-move.mjs plan
   ```
5. **Create the production users**: same e-mail, same name, same role, no password.
   ```bash
   … node scripts/clerk-prod-move.mjs import --apply
   ```
6. **Move the data and recordings**: profile, XP, classes, homework, recordings.
   ```bash
   … SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… node scripts/clerk-prod-move.mjs move --apply
   ```
7. **Switch the site.** In Vercel, set `VITE_CLERK_PUBLISHABLE_KEY` to the production key (`pk_live_…`) and redeploy.
8. **Check.** People sign in with the same e-mail and receive a code. No new password is needed. Each person checks that their level, XP and classes are there.

Run steps 5 and 6 **before** people sign in to the production site. If someone signs in first, they get a new empty profile. The move then stops for that person, and their two profiles are joined by hand.

Without `--apply`, every step only prints what it would do.
The keys are read from the terminal and never saved.
The plan output contains ids only, no e-mail addresses.

**Undo:** call `move_clerk_account(new, old)` and move the folders back.

Tested with `npm run test:clerk-move` (17 checks):
* only the owner can run the move;
* the new id opens the same profile and the old id no longer does;
* points stay with the person;
* the move refuses to overwrite an existing profile;
* the order is files first, database second;
* a dry run changes nothing.
