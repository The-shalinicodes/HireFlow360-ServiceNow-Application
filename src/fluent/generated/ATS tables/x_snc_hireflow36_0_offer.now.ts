
import {
    Table,
    StringColumn,
    ReferenceColumn,
    DateColumn,
    ChoiceColumn,
    EmailColumn,
    IntegerColumn,
} from '@servicenow/sdk/core'

export const x_snc_hireflow36_0_offer = Table({
    name: 'x_snc_hireflow36_0_offer',
    label: 'HireFlow Offer',
    audit: true,
    display: 'offer_id',
    autoNumber: { prefix: 'OFR', number: 1000, numberOfDigits: 6 },
    schema: {
        offer_id: StringColumn({
            label: 'Offer ID',
            maxLength: 40,
            readOnly: true,
            unique: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        candidate_name: StringColumn({ label: 'Candidate Name', maxLength: 150, mandatory: true }),
        personal_email: EmailColumn({ label: 'Personal Email', mandatory: true }),
        job_role: ChoiceColumn({
            label: 'Job Role',
            choices: {
                software_engineer: { label: 'Software Engineer' },
                senior_software_engineer: { label: 'Senior Software Engineer' },
                qa_engineer: { label: 'QA Engineer' },
                devops_engineer: { label: 'DevOps Engineer' },
                business_analyst: { label: 'Business Analyst' },
                data_analyst: { label: 'Data Analyst' },
                project_manager: { label: 'Project Manager' },
                support_engineer: { label: 'Support Engineer' },
                hr_executive: { label: 'HR Executive' },
                other: { label: 'Other' },
            },
            mandatory: true,
        }),
        department: ReferenceColumn({ label: 'Department', referenceTable: 'cmn_department', mandatory: true }),
        location: ReferenceColumn({ label: 'Location', referenceTable: 'cmn_location', mandatory: true }),
        manager: ReferenceColumn({ label: 'Manager', referenceTable: 'sys_user' }),
        qualification: ChoiceColumn({
            label: 'Qualification',
            choices: {
                bachelors: { label: 'UG' },
                masters: { label: "Master's Degree" },
                diploma: { label: 'Diploma' },
                doctorate: { label: 'Doctorate' },
                other: { label: 'Other' },
            },
        }),
        total_experience: IntegerColumn({ label: 'Total Experience (Years)' }),
        current_company: StringColumn({ label: 'Current Company', maxLength: 150 }),
        skills: StringColumn({ label: 'Skills', maxLength: 2000 }),
        offer_status: ChoiceColumn({
            label: 'Offer Status',
            choices: {
                draft: { label: 'Draft' },
                pending_approval: { label: 'Pending Approval' },
                approved: { label: 'Approved' },
                released: { label: 'Released' },
                accepted: { label: 'Accepted' },
                declined: { label: 'Declined' },
                withdrawn: { label: 'Withdrawn' },
                expired: { label: 'Expired' },
            },
            default: 'draft',
            mandatory: true,
        }),
        offer_date: DateColumn({
            label: 'Offer Date',
        }),
        joining_date: DateColumn({
            label: 'Proposed Joining Date',
            mandatory: true,
        }),
        response_deadline: DateColumn({
            label: 'Offer Response Deadline',
        }),
        offer_document_reference: StringColumn({
            label: 'Offer Document Reference',
            maxLength: 100,
        }),
        joiner: ReferenceColumn({
            label: 'Created Joiner',
            referenceTable: 'x_snc_hireflow36_0_joiner',
        }),
        handoff_status: ChoiceColumn({
            label: 'Onboarding Handoff Status',
            choices: {
                not_started: { label: 'Not Started' },
                pending: { label: 'Pending' },
                completed: { label: 'Completed' },
                failed: { label: 'Failed' },
            },
            default: 'not_started',
            mandatory: true,
        }),
        handoff_error: StringColumn({
            label: 'Handoff Error Details',
            maxLength: 2000,
        }),
    },
})
