# Deployment Guide (not deployed)

## Before pushing
1. Extract into a new working directory and create a new Git branch. Do not push directly to `main`.
2. Confirm the target is the Hackathon instance and the scope is `x_snc_hireflow36_0`.
3. **Replace `scopeId` in `now.config.json` with the real scope sys_id** (currently 32 zeros).
4. Use a supported Node version (`^20.20.0 || >=22.22.0`, see `.nvmrc`).
5. Run `servicenow/scripts/hireflow_native_table_customization.js` in Global scope as a read-only Background Script. Review reported missing fields, invalid references and collisions on `task`.
6. `npm install` then `npm run build` (passes locally).

## After deploy (manual, separate step)
- Create the After Business Rule from `servicenow/automation/offer_acceptance_handoff.js` (see `servicenow/automation/README.md`). Test acceptance, failure and retry.
- Optionally add reference qualifier `vendor=true` on `verification_status.vendor`.
- Configure ACLs and roles.

## Not included
ACLs, roles, menus, UI pages, notifications, production Business Rules, data migration, live instance changes.
