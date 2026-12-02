# Native Table Field Mapping – Corrected Review

This is a source-level plan, not proof of live Hackathon dictionary state. Target instance permissions and availability remain UNVERIFIED unless explicitly noted in supplied evidence.

## Already available (based on supplied Hackathon inspection evidence)

| Native table | Existing field | Proposed field | Type | Reason |
|---|---|---|---|---|
| `sn_hr_le_activity_set` | `title`, `display_title`, `description`, `active`, `display_order`, `activity_set_dependencies` | Joiner `template` reference | Reference | Replaces removed custom onboarding-template table |
| `sn_hr_le_activity` | `activity_set`, `order_number`, `display_order`, `owning_group`, `wait_for_generated_tasks_to_complete` | Onboarding Task `template_task` reference | Reference | Replaces removed custom template-task table |
| `core_company` | `name`, `vendor` | Verification Status `vendor` reference | Reference | Replaces custom BGV vendor table |
| `sn_hr_core_profile` | `user`, `date_of_birth`, `mobile_phone`, `home_phone`, `work_phone`, `personal_email`, `probation_end_date`, `position` | Joiner `hr_profile` reference | Reference | HR profile data remains linked natively |
| `sys_user` | Native table exists | Offer/Joiner user and manager references | Reference | User identity and manager relationships |
| `cmn_department` | Native table exists | Offer/Joiner department references | Reference | Department master data |
| `cmn_location` | Native table exists | Offer/Joiner location references | Reference | Location master data |

## Native table alterations

None. The earlier proposal to add `u_joiner` to `sn_hr_core_case` is **dropped**: `x_snc_hireflow36_0_joiner.hr_case` already references `sn_hr_core_case`.

## Extension

| Native table | Extended by | Note |
|---|---|---|
| `task` | `x_snc_hireflow36_0_onboarding_task` | Inherits assigned_to, assignment_group, state, due_date, short_description. Confirm no collision with `depends_on` and `mandatory` on the instance. |

## Not needed / not proposed

| Native table | Existing field | Proposed field | Type | Reason |
|---|---|---|---|---|
| `sn_hr_core_profile` | `date_of_birth` | No new HR Profile field | — | Already exists on native profile; Joiner also has a plain `date_of_birth` field per PDF instruction, so define source-of-truth policy before use. |
| `sys_outbound_http_log` | Table exists but read-only cross-scope | No reference | — | Use a plain transaction identifier string instead. |
| `sn_hr_core_task` | `is_extendable=0` in supplied inspection | No extension | — | Do not use as `onboarding_task` parent. |

## Unverified / additional inspection

| Native table | Existing field | Proposed field | Type | Reason |
|---|---|---|---|---|
| `sn_hr_le_activity` | Display/title field | UNVERIFIED | — | Exact title field was not checked in the supplied instance inspection. |
| `sn_hr_le_case` | Required lifecycle fields | UNVERIFIED | — | Confirm HRSD availability and target table dictionary. |
| `sc_cat_item` | Catalog item fields | UNVERIFIED | — | Referenced by `fulfilment_baseline.catalog_item`. |
| `task` | Parent fields including `depends_on` | UNVERIFIED | — | Confirm inherited field collision before deployment. |
| `sys_user_group` | Group fields | UNVERIFIED | — | Included for ownership/group reference validation. |
| All listed native tables | Alter/extension permissions | UNVERIFIED | — | Must be checked on Hackathon instance; inspection script is read-only. |
