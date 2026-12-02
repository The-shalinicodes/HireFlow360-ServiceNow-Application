# Architecture Addendum (supersedes HireFlow360_Table_Architecture.pdf where they differ)

| Topic | PDF said | Final position | Evidence |
|---|---|---|---|
| `onboarding_task` parent | Extend `sn_hr_core_task` | Extend plain `task` | `sn_hr_core_task` has `is_extendable = false` (checked on instance). Task states -5/1/3/7 are native `task` values; confirm their meaning on the instance. |
| Task generation | Native Lifecycle Event generates tasks | Generation from `sn_hr_le_activity` templates is custom logic (later phase). `template_task` is therefore optional for now | HR Task cannot be the parent. |
| Applicant | Native sys_user + HR Profile | No Applicant table. Fields live on Offer and Joiner | Implemented in source. |
| Joiner.date_of_birth | Plain field | Kept as plain field. Once `hr_profile` is linked, `sn_hr_core_profile.date_of_birth` is the source of truth and is not overwritten by Joiner | Policy; no code yet. |
| HR Case -> Joiner field | Recreate `u_joiner` on `sn_hr_core_case` | **Dropped (not needed).** `joiner.hr_case` already links Joiner to the HR Case, so no native table is altered | Joiner schema. |
| ID generation | (not specified) | Native auto-number: `autoNumber` on Offer (OFR), Joiner (JNR), Offer Intake (INT); ID fields default to `getNextObjNumberPadded()`. No Business Rule | Build emits `sys_number` records. |
| `allocation`, `forecast_flag` | Inspect | Deferred, not in this build | |
| Batch upload widget | New widget | Deferred, separate work | |
| bgv_document | verification_status rows | Accepted; `verification_status` retained | |
