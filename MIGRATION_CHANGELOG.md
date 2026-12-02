# Migration Changelog – Corrected

## Scope
- All 41 old-scope occurrences found in the original attached ZIP were replaced with `x_snc_hireflow36_0`.
- The supplied brief mentioned 43; direct counting of the original ZIP found 41.

## Joiner – corrections in this revision
- Restored `location` as a mandatory reference to `cmn_location`.
- Restored mandatory `joining_date` (Date).
- Restored `actual_joining_date` (Date).
- Restored `validation_status` Choice with `pending` default and `pending`, `valid`, `incomplete`, `hr_review` values.
- Restored `template` as a reference to native `sn_hr_le_activity_set` (the original reference to the removed custom onboarding-template table is not retained).
- Added mandatory `eligibility_status` Choice with `pending` default and `pending`, `verified` values.
- Added `qualification`, `total_experience`, `current_company`, and `skills` as previously approved.
- Added `date_of_birth` as a plain Date field to match the PDF discrepancy identified in the latest review. This duplicates data available through `hr_profile`; confirm the desired source of truth before production use.
- `batch` remains removed as approved.

## Offer
- Removed `job_application` and `applicant` references.
- Added `candidate_name`, `personal_email`, `job_role`, `department`, `location`, `manager`, `qualification`, `total_experience`, `current_company`, and `skills`.
- Changed `department` to mandatory to match Joiner's mandatory department requirement.
- Preserved `handoff_status`, `handoff_error`, `joiner`, and `joining_date`.

## Offer intake and intake item
- Preserved `processing_mode.batch` choice.
- Removed `offer_intake_item.applicant`; retained `intake`, `offer`, and `joiner`.

## Onboarding task
- Preserved parent `task`; `sn_hr_core_task` remains unapproved/non-extendable per supplied Hackathon evidence.
- Repointed `template_task` to `sn_hr_le_activity`.
- Added BGV vendor timestamps and self-reference `depends_on`.

## Other tables
- `readiness_snapshot`: added `forecast_status` choices `on_track`, `at_risk`, `forecast_late`, `partial`.
- `verification_status`: repointed `vendor` to `core_company`; added `submission_data`.
- `task_evidence`: changed `integration_transaction` to String(40); added six approved BGV fields.
- `offer_intake`, `readiness_verification`, `fulfilment_baseline`: scope-only changes.

## Automation and support files
- Reworked Offer acceptance handoff to avoid `current.update()` recursion. Offer status updates use a separate GlideRecord with workflow disabled. Existing Joiner records are not overwritten.
- Expanded read-only native inspection inventory to include `sn_hr_le_case`, `sc_cat_item`, `task`, and `sys_user_group`.
- Added `tsconfig.json`.
- Added a `scopeId` placeholder in `now.config.json`; the actual Hackathon scope sys_id is not available locally and MUST be replaced with the real value before SDK build/deploy.

## Still excluded / not implemented
- `phone`, `portfolio_url`, `applicant_source`, `employment_type`, `annual_ctc` remain excluded as directed.
- Applicant remains a distinct logical entity; its target representation is unresolved and has not been merged into Offer or Joiner.
- No `sn_hr_core_case.u_joiner` native field is created; requires separately verified, supported native-table alteration.
- No OCR/upload widget or extraction flow is included; those assets were absent from the supplied ZIP.
- ACLs, roles, deployed Business Rules, ID-generation automation and deployment are not included.

## Revision 3 (this update)
- Offer `location` is now mandatory (Joiner requires it; handoff failed without it).
- Handoff script pre-checks `offer_id` and `location` and fails with a clear message.
- Added `servicenow/automation/generate_ids.js` (prepared Before Insert rule for Offer, Joiner and Intake IDs).
- Added `ARCHITECTURE_ADDENDUM.md` recording where the PDF is superseded (`onboarding_task` extends `task`, not `sn_hr_core_task`).
- Joiner `date_of_birth` policy documented: HR Profile wins once linked.
- Added `engines` to package.json and `.nvmrc`.
- The earlier line "Applicant ... unresolved" is superseded: applicant fields are on Offer and Joiner; no Applicant table.
- Deferred: HR Case to Joiner field, `allocation`/`forecast_flag`, batch upload widget.
- `now.config.json`: removed `scopeName`/`scopePrefix` (rejected by the SDK schema). `scopeId` is a 32-zero placeholder so the build validates; replace it with the real scope sys_id before deploy.
- `npm install` and `npm run build` now complete successfully locally (SDK 4.14.3, Node 22.23). Only telemetry network errors appeared.

## Revision 4 (Final)
- IDs: replaced `generate_ids.js` (non-concurrency-safe property counter) with native auto-number on Offer (OFR), Joiner (JNR) and Offer Intake (INT); ID fields default to `javascript:global.getNextObjNumberPadded();`. Script removed.
- Display fields set for Offer, Offer Intake, Offer Intake Item; Offer now has `audit: true`.
- Onboarding Task: `template_task` no longer mandatory (task generation from templates is a later phase).
- Handoff script: added retry path (set `handoff_status` to `pending` on an accepted Offer).
- `sn_hr_core_case.u_joiner` dropped as not needed (`joiner.hr_case` already exists).
- Inspection script: removed unused `alm_hardware`.
- Documentation rewritten so README, Validation Report, Addendum, Mapping and Deployment Guide agree.
- Build re-run: PASS (SDK 4.14.3). `keys.ts` regenerated.
- Still required: real `scopeId` in `now.config.json`.
