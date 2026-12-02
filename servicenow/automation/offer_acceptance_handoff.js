/*
 * HireFlow 360 – Offer Acceptance -> Joiner handoff
 * PREPARED SCRIPT ONLY. Configure as an AFTER Business Rule (insert + update) on the Offer table.
 * Rule condition: offer_status is accepted AND (offer_status changes OR handoff_status changes to pending).
 * Retry path: after fixing the cause of a failed handoff, set handoff_status to 'pending' on the accepted Offer.
 * Not deployed or runtime-tested.
 * The helper updates the Offer with workflow disabled to avoid recursive Business
 * Rule execution. Existing Joiner records are never overwritten by this handoff.
 */
(function executeRule(current, previous) {
    var OFFER_TABLE = 'x_snc_hireflow36_0_offer';
    var JOINER_TABLE = 'x_snc_hireflow36_0_joiner';
    var LOG_PREFIX = '[HireFlow360 Offer Handoff] ';

    function updateOffer(values) {
        var offer = new GlideRecord(OFFER_TABLE);
        if (!offer.get(current.getUniqueValue())) throw 'Could not reload Offer for handoff status update.';
        offer.setWorkflow(false); // prevent re-triggering this Business Rule
        for (var field in values) {
            if (values.hasOwnProperty(field)) offer.setValue(field, values[field]);
        }
        offer.update();
    }
    function fail(message) {
        var msg = String(message).substring(0, 2000);
        try { updateOffer({ handoff_status: 'failed', handoff_error: msg }); }
        catch (updateError) { gs.error(LOG_PREFIX + 'Could not persist failure status: ' + updateError); }
        gs.error(LOG_PREFIX + current.getUniqueValue() + ': ' + msg);
    }

    try {
        if (current.getTableName() !== OFFER_TABLE) return;
        if (current.getValue('offer_status') !== 'accepted') return;
        var becameAccepted = !previous || previous.getValue('offer_status') !== 'accepted';
        var retryRequested = current.getValue('handoff_status') === 'pending' &&
            (!previous || previous.getValue('handoff_status') !== 'pending');
        if (!becameAccepted && !retryRequested) return;

        // Pre-flight: Joiner requires offer_id and location. Fail early with a clear message.
        var missing = [];
        if (!current.getValue('offer_id')) missing.push('offer_id (auto-numbered on insert; check the Offer record)');
        if (!current.getValue('location')) missing.push('location');
        if (missing.length) throw 'Cannot create Joiner. Offer is missing: ' + missing.join(', ');

        var existingJoinerId = current.getValue('joiner');
        var joiner = new GlideRecord(JOINER_TABLE);
        if (existingJoinerId) {
            if (!joiner.get(existingJoinerId)) throw 'Offer references a Joiner that could not be found: ' + existingJoinerId;
            // A linked Joiner is authoritative. Do not overwrite its data.
            updateOffer({ handoff_status: 'completed', handoff_error: '' });
            return;
        }

        // Idempotency fallback: find an existing Joiner by unique offer_id.
        joiner.addQuery('offer_id', current.getValue('offer_id'));
        joiner.setLimit(1);
        joiner.query();
        if (joiner.next()) {
            updateOffer({ joiner: joiner.getUniqueValue(), handoff_status: 'completed', handoff_error: '' });
            return;
        }

        joiner.initialize();
        joiner.setValue('offer_id', current.getValue('offer_id'));
        joiner.setValue('full_name', current.getValue('candidate_name'));
        joiner.setValue('personal_email', current.getValue('personal_email'));
        joiner.setValue('job_role', current.getValue('job_role'));
        joiner.setValue('department', current.getValue('department'));
        joiner.setValue('location', current.getValue('location'));
        joiner.setValue('manager', current.getValue('manager'));
        joiner.setValue('joining_date', current.getValue('joining_date'));
        joiner.setValue('qualification', current.getValue('qualification'));
        joiner.setValue('total_experience', current.getValue('total_experience'));
        joiner.setValue('current_company', current.getValue('current_company'));
        joiner.setValue('skills', current.getValue('skills'));
        joiner.setValue('source', 'ats');
        joiner.setValue('lifecycle_status', 'pre_boarding');
        joiner.setValue('plan_status', 'draft');
        joiner.setValue('validation_status', 'pending');
        joiner.setValue('eligibility_status', 'pending');

        var newJoinerId = joiner.insert();
        if (!newJoinerId) throw 'Joiner insert returned no sys_id. Check mandatory fields, ACLs and Business Rules.';

        updateOffer({ joiner: newJoinerId, handoff_status: 'completed', handoff_error: '' });
        gs.info(LOG_PREFIX + 'Created Joiner ' + newJoinerId + ' from accepted Offer ' + current.getUniqueValue());
    } catch (ex) {
        fail(ex && ex.message ? ex.message : ex);
    }
})(current, previous);
