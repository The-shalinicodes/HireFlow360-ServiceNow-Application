# HireFlow 360 Validation Report – Final v4

**Target scope:** `x_snc_hireflow36_0`
**Validation type:** Local source and build checks only. No ServiceNow instance access or deployment was performed.

## Local checks
| Check | Result | Evidence / limitation |
|---|---|---|
| Ten approved custom tables | PASS | Ten `.now.ts` files; `index.now.ts` imports all; `keys.ts` lists only these ten. |
| Old scope references | PASS | 0 remaining. |
| SDK build (`now-sdk build`, SDK 4.14.3, Node 22.23) | PASS | Build completed; emits three `sys_number` records and ID defaults. |
| Auto-number IDs (Offer OFR, Joiner JNR, Intake INT) | PASS (build output) | Runtime numbering not tested on an instance. |
| Display fields set on every table | PASS (source) | Offer `offer_id`, Intake `intake_id`, Intake Item `file_name`, Joiner `joiner_id`. |
| Offer/Joiner mandatory consistency (department, location, joining_date) | PASS (source) | |
| Handoff script syntax | PASS | Parsed with Node. Retry path added (set `handoff_status` to `pending`). |
| Handoff recursion safety | RUNTIME UNVERIFIED | No `current.update()`; status written via separate GlideRecord with `setWorkflow(false)`. |
| Inspection script | PASS (syntax) | Read-only; no writes. Run by a human in Global scope. |
| Native table existence, field collisions (`depends_on`, `mandatory` on `task`), HRSD availability, alter/extend permissions | UNVERIFIED | Needs the inspection script run on the Hackathon instance. |

## Open items before deploy
1. **Scope sys_id:** `now.config.json` (and generated `.now/bom.json`) hold a 32-zero placeholder. Replace with the real value. Not fabricated.
2. Run the read-only inspection script on the Hackathon instance and review its output.
3. Create and test the handoff Business Rule on the instance.

## Deferred (not in this build)
OCR / upload widget, batch widget, `allocation` / `forecast_flag`, ACLs and roles, deployed Business Rules, reference qualifier on `verification_status.vendor` (filter `vendor=true`; configure on instance), data migration.

## Known design notes (accepted, not changed)
- `readiness_snapshot` keeps both `forecast_status` (choice) and boolean `forecast_late`.
- Qualification choice value `bachelors` keeps the label "UG" as previously approved; the choice lists are duplicated on Offer and Joiner.
- `job_role` is a fixed choice list; the Joiner links to `sn_hr_core_profile` which has `position`.
- Joiner `date_of_birth` duplicates HR Profile; HR Profile wins once linked.
