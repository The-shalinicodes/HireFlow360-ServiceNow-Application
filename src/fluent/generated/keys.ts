import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '6a9ac4c0ebe543b493b7022a488ee362'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '82c533ae33a14e1094cc84f81e229b3f'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '00fde46319924e238efb28db463261e3'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'handoff_error'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '012eed8b13fa4cd58719da95de738159'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'run_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '01f19bc958aa41ad9c939a8f82b1601f'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '02025c963c1e46f984ef10ab606acf83'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'personal_email'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '02bad34ba4bb4b12b8beedf3025c492d'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '02fe781274e4458d973e27a298ed258a'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'review_status'
                            value: 'submitted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0374fd76218b4834966fa592ae7d781c'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'file_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '048d99d712c744f681a0fe2f9f31834a'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'devops_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '049507130d7548e5833e0a0108f475b7'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                            value: 'pending_approval'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '04fc705f5a37408c8504676b658bdba7'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '05c57f6c60dd415fbd77b1a40a15c022'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'qualification'
                            value: 'bachelors'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '073bdfb0498b489fbd5b1430de9e2e50'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'template'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '080ca299c00a4a4b94dcc4a2b9478852'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'personal_email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '08a7e02606a94cfeb64901440291ea17'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'hr_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '096c8bebb7004e6680310247029701b2'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'bgv_vendor_started_at'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '09a6ea20949e4645bc97894a6ce316ad'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'processing_mode'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09ae5f0cee894de19a7aa3804b138325'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_company'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '09bd302d4a05415db0c4a103ad1756e6'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_status'
                            value: 'no_show'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '09d186b16de34a60bb798570689f0f5a'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0a1f4749f0c24a4eac6aceec2a6e7506'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'processing_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ad9e90768bb4796a95e04b4923ccc15'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_readiness_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ada36c7358e4ce6977e3322c8bf535f'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0b7f7b63069445a2982e3a575531d1f5'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'recheck_status'
                            value: 'passed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0b8578956af742edaefa4c9f211353e5'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_readiness_status'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0c08668b539c4a78a04afb0325c2df4b'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_status'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0ddc5719522d4d8fae52f7741f8d5f65'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0e1eed48405b43be8bb968c218f1578d'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'submitted_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ee7c711ff684ca984109fd3c42a479a'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f946ec31e2a4fb9a19b29e6a78b38ba'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'department'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0fdf1380bd3a4411a765cb60f3fb83d1'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'submitted_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0ffc6f39abf04c8186fe2f4122fb3d56'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'qualification'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '100ddd6682d44276ba768d68164ef154'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'relocation_required'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '101272d1981846b19c998a1cb2707451'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_readiness_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '113860da898e40b1ab07cff64c5f7779'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'bgv_initiated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1149740302e144c4a14917024276723d'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'valid'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '116ab02c57e14a2caa0e666c0f1e0deb'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'attachment_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '124aa4b91bb048529de06102172941cd'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'template'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '12d9a656951c458a8a5c8a5697779a15'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'validation_status'
                            value: 'hr_review'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '14c11a0ceb6d482ebe6c71a082c7b9b2'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '14f8176efca3471c92695c8ff63da64f'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'final_status'
                            value: 'not_ready'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '15563c071582404ba1c0fc8d7335740c'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'readiness_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1571c884dbea4ec29dca5c06d3a260b7'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'initiated_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '15d74b72bac548b29d6026a8cc6d1f25'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'business_analyst'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16750da2e8a2438687706f9424a5096a'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'response_deadline'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '167ed4000a5a4425a760d8ccbc7497eb'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '16bdfaf9e17e4e34b0c0292aa14b0e7a'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'state'
                            value: 'discrepancy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '16d33ac64c504be1bef1678f134156d6'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_status'
                            value: 'withdrawn'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '171b2981ae9d4de8b225107fcae6aae0'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'validation_status'
                            value: 'valid'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1723adec385f4789951c0a5248b7e549'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'external_reference'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '172b8879b3b04ce8aef49dc5a66d68ba'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'average_days'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1752c5db1a534216b5cc11628a4bf079'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '175423236c75476bab8bff3ed5735c7e'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'joiner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '17993c83485f4b10a06a4fc19fddc43a'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'validation_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '17fbbb92e2094098b213367e45ddbffc'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'department'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '199095bc666b49ada02a7c503787291f'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_status'
                            value: 'forecast_late'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '19d91caf7bdc4455b054aee5b47d2655'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_reason'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1b102d131ed94af08a35119a7bd49c3c'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'state'
                            value: 'in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1b9a8a14ca6746bf8e98a574cde6082e'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_readiness_status'
                            value: 'blocked'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1bdb8c7ba46d4d309e5270abe3cb44c0'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'validation_retry_count'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1bf9ae175855433e866bc26675bbaa45'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'joining_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d1cd6b3e7b84b01999b56cbaa2459c5'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'onboarding_task'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1da9906a752c44028b68c1c80ca87e8a'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'readiness_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1de52cc622a44751a4df858f89cbeea8'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'earliest_blocker'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1eb5bc67533346baa52075aeda1a8236'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1eba044762f14ba5aafc00a8e0f6e812'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ee2614dfeaf4d889953bc90c2fb1de9'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1f0494bb4d314aa48ca852a7e416c5d1'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'mandatory'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1f54663f477f49b7a2717d2702a1af2a'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_late'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '20338258f9674ca9bfbaf470af073c25'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'evidence_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '220b51dd2a7649aa960e8c03c9ac7718'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'final_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2248d41fa81d4fbca1fc06d43addf31f'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '232024286af648739da4bb74132ab0dc'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '23695f17d18d4513bfee25acfe865386'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'skills'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '236dd1098b22434e802477c2c16e2eb5'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '23e7dd701e4c4b4fb97ad465d4e2671c'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'buddy'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '255e585df29347d4af2cb60f8321c17b'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '260586a0c19b4d518fbd4ea287535e14'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'verification_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '27f0f19b19ad4a848c91ae1f534c2c90'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'verified_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '28444782e9894c0284e4ac000e4dcce0'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'intake'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '288929f72a4e44b2aa14d616980cda41'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2982debf587649f9a00b70e9d60c602e'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a24c756dac84de194e1c50678651a08'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'skills'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a6d5d06660743cba0e340da46f59871'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'ageing_start_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2aa52f6ad6c547a09bfba06f1c441afc'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'last_calculated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2b69e967b8c942ad9ec1dbf20322b91b'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'handoff_status'
                            value: 'completed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b9dc57e027441e18a360ecf19927a72'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'hr_profile'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '2bc206bc700e49ceb997894f0d1b8966'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2bc8aeeefe8549e2959cabefcaa92e80'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2bfd585b89944d448c9d4d1c1b5beef2'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'eligibility_status'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2bfda9a758c449eb98b616fcaaf9ed60'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'qualification'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2d1301b99682420c9178948363df4152'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'verification_type'
                            value: 'pf'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2eb44074dc224925b872af4f2372bfe2'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'verification_method'
                            value: 'automated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2f077b15594b4aaf9b0e4614bf43160f'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'handoff_status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '3117e042421b498ba767df37cbc2a882'
                        key: {
                            category: 'x_snc_hireflow36_0_joiner'
                            prefix: 'JNR'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '31194ff1089e415099c9086c6619538c'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'review_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '321a5db3b85342e58ae54daea17e3970'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'sla_due_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32e35b1656fb4f98a4b01267c74e5844'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '33134d9d62974cf8b15cec5fa3c843a4'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'data_analyst'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '334804c37bab4106b35e0589d97df229'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '336d2c1b5b5840918c3429dcd9c089a2'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'source'
                            value: 'batch_upload'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '33797b75ea0f45bea27c79218da12610'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'eligibility_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '33b37b95b5b541648098e706079b77a4'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'data_analyst'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '342f3f6489eb49c290c8d3a58ae581af'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'offer_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '34dc467080b641cc885941dc9cc0f755'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_submission_comments'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3547d50baa8a4be6ac00454e16f5fe1b'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'business_analyst'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '35e8a1d4f7a9458b9300bfcdeb385c6d'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'template_task'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '36062d118ee1430382732d9fe7f560ad'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'evidence_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '36157191741f444689f1e7b616e6f9f9'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'review_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '361fce1e7ac54b2ea960ab913a4f29f6'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'verification_type'
                            value: 'bgv'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '36b9aeede02145c8a8ed8169b4356318'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'total_experience'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '36f0dcaa21d84ae3b89590ea8dd8beae'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                            value: 'draft'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '37d37e0472da44e099bbb2884b4643e4'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'joiner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '38398b986e7a4b34a0a29361a108a932'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'decision_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '39367a02dab5434e90c91158a39a3fce'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3958bb0b94bb434ab75b0695d851e3dc'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_previous_submission'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3aa35630445247e1992c48895ff2ba27'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'depends_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b49767a31e5429789ceecab57197572'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'skills'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c2d53fe53444a978c9d756ebfaa3d0e'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'candidate_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c471efd8ffc4d48a98724fcdd6ccaaa'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3c561b0bfe094ac7a5e5354ae3066361'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'calculated_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c71e21bef7f4ac5a91705a0a833bd4f'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'readiness_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3d36297b05bb4bdeada8777cb7e12b08'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'esi_eligible'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3d6b86542c8f47af8bb9f62d4f348d4c'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'submitted_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3e16cf51d80647c7b2ac3f97667cd88b'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e3b378863214d0b8768399222398e68'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ebd0ee11ae14d3d99f3ee00ff6ed60b'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3f2db629f56a4480b98abed1fc465b64'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_status'
                            value: 'in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3fbd1f478ccc4e65929db9222addd56e'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '40907045d03347cc86778060439f5e45'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_status'
                            value: 'on_track'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '409d8383f64247bbb21324c2d35d629c'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'manager'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '40fbaf95acd34b44b14c3517988ef41c'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'recheck_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '43404e7e016d4476b259c2bed2076347'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'hand_off_to_hr'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '434729220c6b4f1e9333ada94696ed14'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'extracted_data'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '436df152795a4a499045cbfdc65fd45b'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'qualification'
                            value: 'diploma'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4427fd5341244038ba2748a4f12b4923'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'handoff_error'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4522a9517e9c4557ba6a5718a501a4ba'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '45244fdab64b4ae095adbe90bbd0e8f6'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'review_files'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '456bb1be94084e65a596a406372b35fe'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'review_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '456c00059c2b43dd94c78064cfb281db'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_status'
                            value: 'processing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46665c2ae5c04b71b23f38ec68beaeb0'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'review_files'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46ac3731eaff45ecb2ae637b3ec3f1f6'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'first_flagged_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '470642122f74434c97f2a3cfa7d4c1ca'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '475d5dc84e6343eda87159776e13d6b2'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'processed_files'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '47f7e655ce9c4b6fa3a003537dda4338'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'first_flagged_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '47f8ae66a8c64fac9c73f7d4167af05d'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'offer_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '47ff2969c4974c9f820108bf3a098191'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'total_files'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '481389145ca5486a957482fcb167209e'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4906344242f944b995a352718f77b59b'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4958746c341c4dd0a5ae0c8cbacd5462'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'qualification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '496763ba49fb4b93acc27453d963c9b9'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'source_record'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '49980be26dd54e43b45cdb3497162da4'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_status'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '49a91378fb29460b9fef04759eaa8c39'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'state'
                            value: 'not_applicable'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '49e4503d426b4f5eaf6f61928b57f721'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '49e4d8face564b52bbd3f7aef8af2f82'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_status'
                            value: 'draft'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4c49482fb400418f92784228d3c4941e'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'source_table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4cedc950131549fbb4402a4a77c1aa55'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'failed_files'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4d4f8c84a15c4973ac93f816a3c365b6'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4d5807a734414fa88f2c7df7a17396ef'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'handoff_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4de291de1f5c4e259b2b4537cb11a6b7'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4de3de77416c4714b27948a0d355f721'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'processing_status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4de492791b274ecab518c14f371e1e77'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'hr_profile'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4e079d0fe33b4731ad3d46b3a0fc22c8'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_readiness_status'
                            value: 'at_risk'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4e79be670fcd4e32ab33412e5ed9b08f'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'evidence_type'
                            value: 'document'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4ed4c0fb84c14d8c989c132604a82681'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_status'
                            value: 'separated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4f0198d65b0b4a218d4c408cb9573b02'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'total_experience'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5012e71965694650ae6024ded358c3a4'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5029e5280d054ce693206f7a324c8c9f'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_reviewer_comments'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '511a3939e9ae4adf8b6afa62ebe0277f'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'configured_days'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '513122411682456dbadd735d10878f3b'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_readiness_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '513cce34d11d4a10860cd32f76799bc3'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'state'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '524481b7191a4d26b83a528ad103e975'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'mandatory_checks_passed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '528044d9fa5346519dbf698d22e22c06'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_id'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '529b004f2eba4237921ec84c7c77ebd3'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5331f0d095044132b0b8fabb030eb374'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_reviewer_comments'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '540789476d3d419ba189468bafa277dc'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'validation_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5449653ba50746d39c45a325de9dcaa4'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'gate'
                            value: 'day1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5456e348753f4a9e94d2d7b7b0654e51'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'candidate_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '54b35688b0e34c1a946c22c5a96f3b07'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '55e6538ef2204981a619944082b117db'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'vendor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '55f320747da5462c82c914f9cbd2cd68'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'change_reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5649701caed14499beaa9959b7409113'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'bgv_initiated'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5671454f638b4406986f925ac9f835c7'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'qa_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5696459a4ae04c33b069dc6ec016c59f'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '56d44d5bd9b24ba5bef4544613960b31'
                        key: {
                            category: 'x_snc_hireflow36_0_offer_intake'
                            prefix: 'INT'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '56ecb00f97134975a55f4cb0dd3c115f'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                            value: 'withdrawn'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '59cc727d832d4fa4b1f243faac3b7100'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'false_ready'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5ae43e3a7a644627b5d9628feb10854a'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'project_manager'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5b3676ef7d814012b7246f9b331cd14b'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5b8821c6719b4397b85b43380b937a30'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5b9a73021b94439f939fa6e6afb2a714'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5becb0faa9ea4abf825b0767a6ffce95'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'source_table'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5c21a5a330bf422092c1814a2b18522a'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'joiner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5cc4e721476c4ffbb05c970750fc85b7'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'processing_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5cdc100a1ee9489eaa7deaf7201198c2'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5ce0465c802748408538041e54fa6046'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'processing_status'
                            value: 'completed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5d1f6fc7069a4e319e23f97b16ca1dd5'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'calculated_by'
                            value: 'user'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5dda9a3dbf8343b1955d908e606a540d'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'recheck_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e09142de7474d47b50efb52395dbae1'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'esi_eligible'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5e1599a3740241abb9b0d245c12862e7'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5fe609ebdc754a9ea14ef109db97f374'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_document_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6021536d017b49fab774b4e8a602d685'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'joining_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '60e5563d2d4248dcbaa6fe9f2c59fcfc'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'reviewer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '60f3c8dc064e4d82a481e49598b4ccfb'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'response_deadline'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '60fd686325234cfc8f385ca24744b772'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'evidence_type'
                            value: 'system_record'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '624f6284cc34446bb313c95a9eaf547d'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'full_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '626f26ab3f99474b90138f25daea7d7d'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '62bda910d9e44707bb6cb0193a0ae632'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '63fd428bb0b54d55a4d8a5e8d19f1eef'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'period_end'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '667d21314aad4c42872efddaca645512'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6686b620c2c042d8b2a96c6e141f26b8'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'evidence_type'
                            value: 'approval'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '66963f7fd1584156981ce0c348007560'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'final_status'
                            value: 'ready'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '67da34868bd144f8aef49b97b39a12a8'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6807aa7111604e4c9ea0b49da97d4188'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'recheck_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6841b49955b5445b811c738e85788ca0'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                            value: 'expired'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '687d134ac886480da17ba02ded177539'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'ageing_start_time'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '688b6d44283043d988592856ac8fd303'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'verification_method'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '68e52e358f6d4ad085ec5acf2409e1e6'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'relocation_required'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a4f1df14fc0400883cace94c16e61ee'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'total_experience'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6a962e974af34b93b5380247864dbc4c'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6aa99c5d944d4bcb9000c90d18b4fc99'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_status'
                            value: 'partial'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6afa0294d9904a7f90431f03dbabfa3c'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6bffd9c4e8b54de5a10de5d094247afe'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6c2048bc83a04b37ad2bfed2c015a8dd'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_submission_number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6cd31f6f7dbc4e1fafb5675f406cbb4e'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'task_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6d830b5557024b9b81795dd385337112'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'devops_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d95c33d984b42b29602255c3c3755d9'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'date_of_birth'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6db9c66b21644c31b1ffd5a305ccc217'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6dc548397e4b43739304443db7ffd889'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'processing_status'
                            value: 'extracted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6df9d5d3608d49fb82f5c6349f199657'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'processing_mode'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6e656eaf7f4847d0a5f3074bea9709f3'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_status'
                            value: 'probation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6e784fdf8dfe4577babe2f82133ee1c6'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '704a9655a4384800a4a920bc0286888b'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                            value: 'released'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '707d4aad931f463d8b083278dd5fb831'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'recheck_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '70a7195bb4024d3494e94c6e09c23d08'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_company'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '711469ed39b348dba4a3e1dc8ae3a6fe'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'initiated_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '71bea771ceb44e20b0d4b06dd99cde10'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'period_start'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7230c894656246bfb971b06982c89b19'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'evidence_checks_passed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '724c4f535979409b8fa9bb089b59a92e'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'recheck_date'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7293948c524a4ece920bbfd2a80ec458'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72abe1c7495240018b577f5bea33e1eb'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'pf_eligible'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72ac9792b5a04c85b8ca25064c0eff3c'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'evidence_pending_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '73281213c0444a64bc038f2b5185e0e8'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'submission_data'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '73ce611ce6ba495c93fa9b84deb41968'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'pf_eligible'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '746c5bdb4f1040e09be13d7e46f95d01'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '746cf6bd48214cb691995628c053d3e6'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'calculated_by'
                            value: 'system'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '74cd3c7349c54b418d0b3c532c95d2dc'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'snapshot'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '757dd51edf7644c0be6d697618c23018'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_status'
                            value: 'active'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '75822e93a70846369003aae48078a6c0'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'final_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '775f508075b9445bb356f8239ec7ac01'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'joiner'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '780e042edf7a48d9bf8b8d0722fddaff'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'validation_status'
                            value: 'incomplete'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '78353b0eb2c84a27aec45e94f2a13aac'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'software_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '791d913c42544cdcaff9a4a4fc26321b'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'total_files'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '791ebefe1e684c57a6a4cd0f6966ab5d'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'bgv_vendor_started_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79ba0679e10446b080c8f4ecff42ee5a'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'verification_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7a16aa7f42c143219e2af650747e9eaa'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'joiner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7a93b8af3ff54eeb87c59e1ec0da47b0'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'verification_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b41faa2dcbc41cca7a58954ef4073fa'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'intake'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7b4c8a0062cb4b1fa2d85cf43c564405'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'validation_retry_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7b6069e5e86e481fb07f4a4b38bc9c50'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                            value: 'declined'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b7d52948ca9417bad876b69e547656d'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'threshold'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7d022d4ebfb84b878e61464c796643b2'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'readiness_status'
                            value: 'on_track'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7d0888a279de4b818dff8b6a5bf1c2aa'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'configured_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7d1ed2d7ed8a4c8fa410f23ea1bb5dee'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'senior_software_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7d74ed41c0884774a0c5f599ae3bf631'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'actual_joining_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7db5137d79b74220b9ca32c6074fa8bd'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_status'
                            value: 'completed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7fdea4bd3bd3400b8da1de48bbc0e3a6'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'evidence_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80fac4e5a58a4152a9fc5314d8c65916'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_start_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8212cde8b2464692b395f5676d83f888'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'joining_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8310d611756c4e3587c78aefbba8b5ae'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'joiner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '83db7aba51a04702840c9a8331f533c6'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '83f3325c50d848e9813fdc837582e45b'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'attachment_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8410a51692b04fea8faddb957f0d2e59'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_submission_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8444568db55443138d8544aa259e5ea4'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '847be74e4b8743b7ae6cf809c7d33830'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'joiner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '84b677a9620a47f0b41b8d07b0313b6d'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'false_ready'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '84f83853a2584766ae46ee4a119f6ad6'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '85c43a08a12e4e04aa7fc1e0122c5d2f'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'processed_files'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '865df999f7174f7eb90963093ef2f26f'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'buddy'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8707952af9ac4776973b149a166f4442'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'qualification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '878d371862bb4cf7bad41b08857fcaac'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'qualification'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '88198a1d647f48a9b3b09479accc3560'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '88a89ef0a26b416d8ac10804536738db'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'last_calculated'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '88c5346c335c42d3ae2134df369d85f0'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_status'
                            value: 'extended'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '891d4ac1424b4e4d8f83bc4f1c5cced3'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8928db7ba8654d9495235b35cb84ba94'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'depends_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '892ceeaad40d471783d2235e9f8582db'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8953d15f5ca84b0da1b4058bd222bad9'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'joiner_id'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '897ebe55b19e4f158323f08499564979'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'final_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '89b08a4fa11d45a7831c9fda9581a23e'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'state'
                            value: 'clear'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8a49e28354b64cf5921bb7ea474e1d80'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'verified_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8a62a8671131487a8c4569a0f1f51bc7'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'recheck_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8a78d8889a8c4e53a80c92654f9e55e1'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'joiner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8afc2e3246f54d29a22d74cf4adc2a5c'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'evidence_checks_passed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '8bb1bd1855854f238a21d0f7b45efc31'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8bc840cdccc8477fb0aaf5126e3e2f8b'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_status'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8c1fc29da2764b6892af465afd87dec5'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_end_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c3b60d9e6ea402e9c5cfdf2a4d0178a'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'final_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c40bffe140642b5b211ae9fe4c21e9f'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'joiner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c6615745099484dae1bf2ca8e9f2acb'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'error_message'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8d920a69d4cb44b98edd983b94624ec0'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'bgv_vendor_completed_at'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8dd2e7e2456b4d6381b5339765aba0ea'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_end_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8dfc7ace3fbc464fa51c46f2d54bc78f'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'change_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8e0e98ae37104dcab8a3136a2c003e0f'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'qualification'
                            value: 'doctorate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '903181252c9c4a0385b02171415d92e1'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'current_company'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '906db418b996409bbd76f3ac7215ca1d'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'processing_status'
                            value: 'review_required'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9114af70baf949919e950a1faef1e7a2'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'gate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91b16e5989c74d47936775559463a817'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'recheck_status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91ce7fad0426439b8f4ea8d7dfdd1694'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'eligibility_status'
                            value: 'verified'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '91f3b0300a214d6ebe9854461d52d82e'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9208dd93dd9a47389ccfe79f53c65122'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'gate'
                            value: 'allocation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9256f86e7c7a4876b286e7e2804fece3'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'support_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '92ca81c1b3bf48d98cc7508fe6d48641'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'catalog_item'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93c0fbe5a52441fc831361d40bfd74a6'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'weight'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '95928e2cf2b54f6690982bca6299b484'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '96204a427bb44b8ba5fb3024e0e78e5f'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'evidence_verified'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '962d166d79494dbfb50f3f6564c0e647'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_event'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '96d12970053345b887ad27e860a2dd31'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'qualification'
                            value: 'diploma'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '972fba3d1d364de0a19061c11819e83f'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'period_start'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9795ffeb87514b05b00c6ba5385889b7'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '97ab35722f6b483097a3a0a4fec6cab5'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '989cde48a3664e4895831a9dd99156b3'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'submitted_at'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9a0b5bc07d82409cb15488b8c7c2606e'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'actual_joining_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9a318c456c6e45ab964904405a763da8'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'personal_email'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b180f2044de4af39200feecd5c2064b'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'catalog_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9c55e563d4b9495da1e54623c17144ef'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'support_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9d3f42d9092943809671fc727acea26f'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'mandatory_pending_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9d59e157633e4d779f044cfa0759d43b'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'forecast_completion_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9dcb6017d9ab48d487174a9cab10aeae'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'day1_ready'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9e3065641b724232b711921b86bf6466'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'valid'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '9ef46301872b420ea47628b4fd630b1c'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'readiness_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f15e02b781b4b1c8ef6c3dbea014906'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'eligibility_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a006fef901574afbbf5e16b0c9df9829'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a074a3062434484eb3669dbde64df4dc'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a07dde1a8f0b45f3846b68e53df4853d'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_version'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a09c3d03b8f1432cb04bd7e224e048a1'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'joiner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a0a3a95586df4005b998679b90068497'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'error_message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a11fe1d8f0ef44e897d07e9550f6acd4'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a1eb2a558cba4d8db3df2d67033f94e0'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_readiness_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a1f4974816f64eb0965d190811edeb59'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'failed_files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a21b39e9df664216aacb18ca50d40e29'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'personal_email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a23c4883a834482c8464f84ebffcc77b'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'manager'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a3d09ce062ea482ab738e6d2d6013b92'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'verification_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a3e2699ddce0466ba9187b1a096b24a7'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'joiner_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a41013913a114286965f904541070666'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'evidence_type'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a41ac8f9813842e597730138f0ad1d31'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_status'
                            value: 'completed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a458bba425bf4ca0a531a8ecde24edc3'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'reviewer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a788e35b9deb40f5b8901888e299d5c6'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_event'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a7e343174f4340d481c8ecf7e80c07ec'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'days_to_join'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a8d0be0654de4be1bb9cc5eb62de9109'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_status'
                            value: 'generated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a94f5b92b5a642628c515af1ead1e704'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9e4eba9e0b841b1800df8b0248a1651'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ab0cf7f9ff864714921f7c6e93050d82'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ab705246a65047d5aa8a75929997b59c'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'current_company'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab8d163cd2a7420fba2238786c1254a0'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'submitted_by'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'acc2416d459142f4bacb7fc227d1abb1'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'review_status'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ad1353507094484ab6f370ee1be7bd5e'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'vendor'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ad17f0aa7e6d48f29cfc532c9d64f5a8'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'qa_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ad61cde6c2264209891f54ed37c4eb19'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ad68e13679d64ab6807a4acdbe2544fe'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'sample_count'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ae98560ff20c409aa1f16c05ca974e05'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'sla_due_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aeca529270fc46d093bf41b81a007a19'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_resubmission'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'aeded8a8ad624564ace06e7fe94dddb0'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'source'
                            value: 'calculated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'af315882b2074388917d136ea3e3f372'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'evidence_verified'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b1031a9dea8f467da9fd495614d9526d'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'nudge_count'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b12b709f3cb24dcd999d42f07b4594cb'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'period_end'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b1a16efc57fe4323ad4392dc1841bc97'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'eligibility_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b1d94ebc11ed4177876fdf0729dcec85'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'calculated_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b22d04a403ab49378b8e9752135047ee'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b32a4bd47fd64460913f4eae5196a5ab'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'hr_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b349b7dfdc774a3cb87379b3f029f652'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'processing_status'
                            value: 'uploaded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b38b4cb137ea452baba88fa8db99e00c'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'source'
                            value: 'ats'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b393da4b22fd41a5912040037ab23a0d'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b39e2ce87a104bc988cf706bd3ff2d81'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'plan_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b3d22c0aee5b463294a5a0fe62490053'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3eb92c96e404f07bcda30e348595151'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'bgv_vendor_completed_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b43a94fb06fc408f88ebaee7277fec01'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_status'
                            value: 'revoked'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b44900dc55bd4e9dabc610064dcf1cfe'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b459ca528deb483faaa0d4179aeb1672'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'submission_data'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b498b61fc1f44d78a8ad5ba9c2f2dc87'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'validation_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b5f6b0d7a0dc4ae091f0392c946ba7ec'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'joiner'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b64c9c9c490248bb83b3e5e3ae1829d4'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_status'
                            value: 'at_risk'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b6514c24d3b745828bbaeab223c6e666'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'hr_executive'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b68db470d8b248c8a8de995fb189d6d4'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'joining_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b6a891a97b8c413aa2b7fc56e029d49f'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_status'
                            value: 'accepted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b717a5662d7442e9a170d17e932c0f8e'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b8b3c1d650f4497d94f78f21de97f5e4'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'project_manager'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b8bb5e97f77c4ef984df88e1245ab5df'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'calculated_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ba8094cc7bf44e9eb2cf560bb21b02c7'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'requested_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc1c1074add94a118efbaa2aafb55ebb'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'remarks'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bcede632c6dc4a73abfaa742fbc6bfcf'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'requested_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bd07642106354b1892a54fbd561774e7'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_status'
                            value: 'not_started'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'be2e2f1740974ce09821d2fdfaca8f6a'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'review_status'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bfcfc076e71946c892646f33b8604575'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'offer'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c0096c0ad58042e4840aa62739e13b6d'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'processing_mode'
                            value: 'batch'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c04bf10996544477b18940a40de5a9f2'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'verified_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c0bdb2b2dbc44034a3ac3e492aba7685'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'calculated_by'
                            value: 'scheduled_job'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c109ed3bcc484841a73804fc87c89221'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'forecast_completion_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c10e39f745634f3180eea37e27ed7f72'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'verification_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c18eba5ccc3d4a75947ae018c2a2623a'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c2258417932d4a8094ddcde14c01872f'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'threshold'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c2d8e72797b740e789f7c6aacf0ef69c'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'completed_at'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c3684dca61ee4d82ba8a403ccadacb8c'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'final_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c39f4354cb544421b8344bc9f024f28d'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'evidence_pending_count'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c3af7e0a8d3b4418bf2cf67ee8c69b08'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'mandatory'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c5c83570afa2420aadf561127c1229d2'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'sample_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c68a51494f3944abbd6bd4db4d0c1389'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'external_reference'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c7f2e5b1b1d74d9f9dd212c4e21ea662'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_status'
                            value: 'partial'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c87c6fce6160451b92c606e0a2e389cf'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'mandatory_checks_passed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c8e7da07ed764e979a66adddfbcd54c9'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c9541009e3b645d4aafcab2ae6125726'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'joiner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c9c37dbb3eb8423e8467f7e59bb52e9c'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'skills'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c9c5b243297e44ce81201235a9cbd4e2'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'processing_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ca85677c9fe4481b9275e22e0c2b9e3e'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'department'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb1fd581597c4f5eb71cdcaecf432b42'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cb2bde03c055431aaff3aed98f7e11c9'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'current_readiness_status'
                            value: 'on_track'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cb59807c6f2a4d0eaef10ae09264676a'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'processing_mode'
                            value: 'single'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cb93ccdb1c2047478245af133ca0cffe'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'verification_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cba041796c74465983327dde3d57e01b'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'run_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cbd2f77564624a81853d1ce8535e3200'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'handoff_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ccfd40d221e749548f0b9e7d818d5df6'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'verification_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cd52e118b91b409fab2fad7510bafd82'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'threshold'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cdbc18f8084a482eb18c88d57b275870'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ce29ee32f5814da8b1bd585762c11cdd'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'extracted_data'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ce2ead91e10745b6ae5832fb851d31d6'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_start_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cf938903302945158bde549a6632f7fb'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'software_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cfc8fb9d4182436f9d38664025e11703'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'readiness_status'
                            value: 'at_risk'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd01d50fdf0b14444b9eac11e631821bb'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'rejection_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd0d746531a5a466f9456d7f21684db48'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'user'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd1a7042743e2460db3d0ca530e60fbff'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'day1_ready'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd1c5a27aa891480e9e701b9aa54531f9'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_document_reference'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd2dff5bdbd8144fba6b1b16c70ec6c0c'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd3341e394fa34250b7510aa5861a0fe8'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'weight'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd3d577e93bbf4db2b02f6cf0e5159bc7'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'offer_document_reference'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd3e602313c234ec38e73952fc9f02cf6'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd41e83c7ae2a4ddd94bbc035414ed9b0'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'average_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd436640474394887977bdce502cdd6a0'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'recheck_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd4c9a6ba1bdf4a96bfe3cb8f9035a370'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'integration_transaction'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd628324539ef448bac35f47cdf4e87ba'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'completed_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd6a1be17e3bb44a088c721607c5ce7c0'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'qualification'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd6a29da71cd9433cbf1386059ad6d3fe'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'threshold'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd6bc7f7b0ce848efbc34ad5dd1bf0b42'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'gate'
                            value: 'post_joining'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd716d3c1485b4151b4508c544fabcc8c'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd72884bc4c3c4496ae8940d9ae9aa765'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'source'
                            value: 'manual'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd741c94369fe491ba1ca0784961088c8'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'verification_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd752afc2a7644fc5957f6aea95a47cca'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'task_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd76d91e85a91455b9decb4d894e24db6'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'verification_method'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd80fe6cc057240abbc0f69eefbc04dde'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'source'
                            value: 'configured'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd944b2d7f16a407884ec5551f74d648e'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'qualification'
                            value: 'bachelors'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd95d0c535c144ae89ffa22a99825a062'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'integration_transaction'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd974833a8aaf49c49180d6be1d6eda40'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_resubmission'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd9a66c0e04b64e9faa006f015f272451'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'remarks'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd9bddc0b6a334393bf8025f557f73018'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'nudge_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'da9ce4a99627464a8b4b6715801c63fe'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'qualification'
                            value: 'masters'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dadfe36604e44c0b8b18d3d784447fab'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_id'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dbda1ae896bc4b2aab31c36645802ee4'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'validation_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'dcff0d85123c41f98328af276a115ef5'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'handoff_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'de72ca6fb17b4e319a54c273b659be51'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'rejection_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dfdee20d78a54d40ad378e619d03ba1d'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'joiner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e0e68762856842708c0ac5679564642b'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e241fe538ef44e89b10d18264ad9846a'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e2d0f46348ec4d25b6abd1a8318d9bb3'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'total_experience'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e39498ab4f9e48d3828c306172bb844b'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'verification_type'
                            value: 'esi'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e3c19cc5c86e42dfa5ba415f906687c3'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'joiner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e458a665df83415ca101534afaa13618'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'mandatory_pending_count'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e54fb29638d140ff9513ce35ebb5721d'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'hand_off_to_hr'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5d335cecf8c427d8fa350b48c1fe11d'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_document_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e67ede787aa34f8783e8132b3973a20d'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_status'
                            value: 'uploaded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e68a9e0a2e3d4ca6bec455ce0da9565d'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e69f015d5c64487a83d03d474ecda6a5'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'qualification'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e7163bf50d2d4233983de810b06be66a'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'gate'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e91fe4f6e37c427a88db1485d1ea9dc4'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'handoff_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e97a60a1a77d4c0994dbccdf7f36905f'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'submitted_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e99b0eceab4e43cb8a23f96d08b84ba6'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'forecast_late'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb3ebcc701c94e9a80f51b2f5d6ff4d0'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eb6b613118f844df8fb0837947356231'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'file_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'eb6ccb436c2b463dafe388516cca1609'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'verification_method'
                            value: 'manual'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ebd3f82e0d7948c983b9f7b51ec67355'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_previous_submission'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ec606e8967464400b0c18b76b0a3583e'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'department'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ecc33098218d49b0ba2e42c64cc98168'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'review_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ed203633f819476a9f538f45c951b006'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'job_role'
                            value: 'hr_executive'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ed4bbe35ddb947e8829e27f5b2134411'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'edb85c25a0d5447c8c5cd6d9a820dffb'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'qualification'
                            value: 'masters'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'edcad2a9708e43b3b1111f6414fd2039'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'processing_status'
                            value: 'processing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ee65362d98184d52bc2ec46b8c8f3909'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eeb636be05b74af0b6f992e3eae516c8'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'manager'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eed3dc66f81f42649e2f18b3e5429143'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'source_record'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'efedfebc385b481c969871eb02f126f0'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'review_status'
                            value: 'under_review'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f08961651dfb4e5086ab2a5e30a97da6'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'review_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f0f01496f5fd42899396dee0503d771f'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'readiness_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f1933921ed2045319869fc991e99121c'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'decision_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f20cf0b3d0bb485395aaee01cfb9ba29'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'template_task'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f27423fd245a4ce48460783e9182a570'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'date_of_birth'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'f2cefd21c21d4b2a83b2aad55ebcfdfb'
                        key: {
                            category: 'x_snc_hireflow36_0_offer'
                            prefix: 'OFR'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f35cde448c55488a8aaf637d2f9f7db9'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'earliest_blocker'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f3ed7d6c2a454baf98d747bfe0ee8114'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'days_to_join'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f517f2ffd1724223a681d9be24d56f35'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'onboarding_task'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f534f579acfa46fcb86d67aa019a401b'
                        key: {
                            name: 'x_snc_hireflow36_0_fulfilment_baseline'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f5863f61e8214bd09db780b7320b56b6'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'qualification'
                            value: 'doctorate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f5d0608591e645f68070255017e70f6a'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'job_role'
                            value: 'senior_software_engineer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f784b4726c3b4c07bf8e17dcb4469974'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'bgv_submission_comments'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f79e1658c7674005989fea5e02f2fd2c'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_verification'
                            element: 'verified_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f86241eb73a84b8892efa98f7c465ad5'
                        key: {
                            name: 'x_snc_hireflow36_0_readiness_snapshot'
                            element: 'readiness_status'
                            value: 'blocked'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f86a330491154fdaadac1fbac108d869'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f86e26106bd148248ecc46e1aa8252f1'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f943084420cd4533a714c4ae8bf5046c'
                        key: {
                            name: 'x_snc_hireflow36_0_verification_status'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f9f60754e21e449d840519eee74131b8'
                        key: {
                            name: 'x_snc_hireflow36_0_task_evidence'
                            element: 'evidence_type'
                            value: 'screenshot'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fa5eb268793e496f88e38187deeaea2e'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'lifecycle_status'
                            value: 'pre_boarding'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fa9501f9425844fc82618bdc14d56de0'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake_item'
                            element: 'offer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'facb63d2cf004ac6a1111b56b5630837'
                        key: {
                            name: 'x_snc_hireflow36_0_onboarding_task'
                            element: 'gate'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fb39341c1c144156884def2233a434e2'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'handoff_status'
                            value: 'not_started'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd2aa650d23f4cb89e15c969ba28018b'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'manager'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fdba9687cecb472eb3407fa8af4a5d7f'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'intake_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fe29ceb7b3c44514b2d02b77cbabda09'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'probation_status'
                            value: 'confirmed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fe619f8182574ee38c258e656b7090ca'
                        key: {
                            name: 'x_snc_hireflow36_0_joiner'
                            element: 'full_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fedd95d716984b36a44086294dd725d3'
                        key: {
                            name: 'x_snc_hireflow36_0_offer'
                            element: 'qualification'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ffc08323929645a69d88b7646639917c'
                        key: {
                            name: 'x_snc_hireflow36_0_offer_intake'
                            element: 'processing_mode'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
