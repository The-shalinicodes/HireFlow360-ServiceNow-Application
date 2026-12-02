# HireFlow 360 – ServiceNow Fluent SDK project (Final v4)

Target scope: `x_snc_hireflow36_0`. Ten custom Fluent tables plus prepared (not deployed) support scripts.

## Table decisions
| Category | Tables |
|---|---|
| Custom tables retained (10) | offer, offer_intake, offer_intake_item, joiner, onboarding_task, readiness_verification, readiness_snapshot, verification_status, task_evidence, fulfilment_baseline |
| Extended native table (1) | `onboarding_task` extends `task`. `sn_hr_core_task` is not extendable (`is_extendable=0`). |
| Native tables used by reference only | `sys_user`, `cmn_department`, `cmn_location`, `core_company`, `sc_cat_item`, `sn_hr_core_profile`, `sn_hr_core_case`, `sn_hr_le_case`, `sn_hr_le_activity_set`, `sn_hr_le_activity` |

No native table is altered. There is no Applicant table; applicant fields live on Offer and Joiner.

## Contents
- `src/fluent/generated/ATS tables/` – Offer, Offer Intake, Offer Intake Item.
- `src/fluent/generated/CustomTables/` – Joiner, Onboarding Task, Readiness, Verification, Evidence, Baseline.
- `servicenow/scripts/` – read-only native-table inspection Background Script.
- `servicenow/automation/` – prepared Offer acceptance handoff Business Rule (not deployed).
- Docs: `MIGRATION_CHANGELOG.md`, `ARCHITECTURE_ADDENDUM.md`, `NATIVE_TABLE_FIELD_MAPPING.md`, `VALIDATION_REPORT.md`, `DEPLOYMENT_GUIDE.md`.

## Status
Local SDK build passes (SDK 4.14.3, Node 22). **Not deployed; no instance was contacted.**
One mandatory input before deploy: replace the `scopeId` placeholder (32 zeros) in `now.config.json` with the real scope sys_id. It was deliberately not fabricated. See `DEPLOYMENT_GUIDE.md`.

```bash
npm install
npm run build
```
