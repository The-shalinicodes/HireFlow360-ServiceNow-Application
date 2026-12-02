/*
 * HireFlow 360 native-table inspection (READ ONLY / DRY RUN)
 * Run from System Definition > Scripts - Background in GLOBAL scope.
 * This script performs no insert/update/delete and never writes sys_db_object,
 * sys_dictionary, or sys_choice. GlideRecordSecure is used so access restrictions
 * are respected. If metadata access is denied, the report explicitly says UNVERIFIED.
 * APPLY is intentionally disabled; no schema changes are attempted.
 */
(function () {
    var APPLY = false; // Intentionally fixed OFF. This file is inspection-only.
    var TABLES = [
        'sn_hr_le_activity_set', 'sn_hr_le_activity', 'core_company',
        'sn_hr_core_profile', 'sn_hr_core_case',
        'sys_user', 'cmn_department', 'cmn_location',
        'sn_hr_le_case', 'sc_cat_item', 'task', 'sys_user_group'
    ];
    var EXPECTED_REFERENCES = {
        sn_hr_le_activity_set: {},
        sn_hr_le_activity: { activity_set: 'sn_hr_le_activity_set', owning_group: 'sys_user_group' },
        core_company: {},
        sn_hr_core_profile: { user: 'sys_user' },
        sn_hr_core_case: {}, sys_user: {}, cmn_department: {}, cmn_location: {},
        sn_hr_le_case: {}, sc_cat_item: {}, task: {}, sys_user_group: {}
    };
    var EXPECTED = {
        sn_hr_le_activity_set: ['title','display_title','description','active','display_order','activity_set_dependencies'],
        sn_hr_le_activity: ['activity_set','order_number','display_order','owning_group','wait_for_generated_tasks_to_complete'],
        core_company: ['name','vendor'],
        sn_hr_core_profile: ['user','date_of_birth','mobile_phone','home_phone','work_phone','personal_email','probation_end_date','position'],
        sn_hr_core_case: [], sys_user: [], cmn_department: [], cmn_location: [],
        sn_hr_le_case: [], sc_cat_item: [], task: [], sys_user_group: []
    };
    function log(s) { gs.info('[HireFlow360 Native Inspection] ' + s); }
    function inspect(tableName) {
        log('TABLE ' + tableName);
        var table = new GlideRecordSecure(tableName);
        if (!table.isValid()) { log('  TABLE STATUS: NOT FOUND or inaccessible'); return; }
        var fields = table.getFields();
        var seen = {};
        for (var i = 0; i < fields.size(); i++) {
            var element = fields.get(i);
            var name = String(element.getName());
            seen[name] = true;
            var ed = element.getED();
            var type = 'UNVERIFIED', length = 'UNVERIFIED', reference = '—';
            try { type = String(ed.getInternalType()); } catch (e1) {}
            try { length = String(ed.getLength()); } catch (e2) {}
            try { var ref = String(ed.getReference()); if (ref && ref !== 'null') reference = ref; } catch (e3) {}
            var refValidity = '—';
            if (reference && reference !== '—') {
                try { var refTable = new GlideRecordSecure(reference); refValidity = refTable.isValid() ? 'VALID' : 'INVALID/INACCESSIBLE'; } catch (refErr) { refValidity = 'UNVERIFIED'; }
            }
            log('  FIELD ' + name + ' | type=' + type + ' | length=' + length + ' | reference=' + reference + ' | reference_target=' + refValidity + ' | choices=UNVERIFIED (not queried to avoid sys_choice cross-scope privilege side effects)');
        }
        var expected = EXPECTED[tableName] || [];
        for (var j = 0; j < expected.length; j++) if (!seen[expected[j]]) log('  EXPECTED FIELD MISSING/UNVERIFIED: ' + expected[j]);
        log('  EXTENSION/ALTER PERMISSION: UNVERIFIED; confirm table metadata and application access in the target instance.');
    }
    log('MODE=' + (APPLY ? 'APPLY' : 'DRY RUN') + '; APPLY is disabled and no writes are implemented.');
    for (var t = 0; t < TABLES.length; t++) {
        try { inspect(TABLES[t]); } catch (err) { log('  INSPECTION ERROR: ' + TABLES[t] + ' | ' + err.message); }
    }
    log('COMPLETE. No schema changes made. Choice definitions and denied metadata are UNVERIFIED.');
})();
