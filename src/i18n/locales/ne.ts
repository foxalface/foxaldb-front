import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/ne';
import { djangoExportNoteMessages } from '../django-export-notes/ne';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/ne';

export const ne: LanguageTranslation = {
    translation: {
        validation: {
            required: 'आवश्यक',
            required_fields: 'कृपया आवश्यक फिल्डहरू पूरा गर्नुहोस्।',
            invalid_fields: 'केही फिल्डमा तपाईंको ध्यान चाहिन्छ।',
            invalid_email: 'मान्य इमेल ठेगाना लेख्नुहोस्।',
            password_confirmation: 'पासवर्ड मिलेन।',
            invalid: 'यो फिल्ड जाँच गर्नुहोस्।',
            too_short: 'यो निकै छोटो छ।',
            too_long: 'यो निकै लामो छ।',
            already_used: 'यो पहिले नै प्रयोगमा छ।',
        },
        errors: {
            network: 'नेटवर्क समस्या। जडान जाँचेर फेरि प्रयास गर्नुहोस्।',
            forbidden: 'यो गर्न तपाईंलाई अनुमति छैन।',
            not_found: 'हामीले त्यो फेला पार्न सकेनौं।',
            server: 'हाम्रो तर्फ समस्या भयो। फेरि प्रयास गर्नुहोस्।',
            too_many_requests:
                'अत्यधिक अनुरोध। कृपया पर्खेर फेरि प्रयास गर्नुहोस्।',
            unauthenticated: 'जारी राख्न साइन इन गर्नुहोस्।',
            session_expired: 'तपाईंको सत्र समाप्त भयो। फेरि साइन इन गर्नुहोस्।',
            invalid_credentials: 'इमेल वा पासवर्ड गलत छ।',
            generic: 'केही गडबड भयो। फेरि प्रयास गर्नुहोस्।',
        },
        toast: {
            close: 'बन्द गर्नुहोस्',
        },
        canvas_toasts: {
            incompatible_fields_title: 'फिल्डका प्रकारहरू मिल्दैनन्',
            incompatible_fields_description:
                'सम्बन्ध मिल्ने फिल्ड प्रकारहरू बीच मात्र बनाउन सकिन्छ',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML निर्यात असफल भयो',
            generate_failed_description: 'DBML बनाउन सकिएन।',
            empty_field_names:
                '{{tables}} मा नाम नभएका फिल्ड DBML निर्यातबाट हटाइए।',
        },
        editor_sidebar: {
            tables: 'टेबलहरू',
            refs: 'Refs',
            dependencies: 'निर्भरताहरू',
            custom_types: 'कस्टम प्रकारहरू',
            conversations: 'कुराकानी',
            conversations_unread_aria: 'कुराकानीमा {{count}} नपढिएका सन्देशहरू',
            visuals: 'Visuals',
            activities: 'गतिविधि',
            share: 'साझा गर्नुहोस्',
            tags: 'ट्याग',
            filters: 'फिल्टरहरू',
        },
        menu: {
            actions: {
                diagram: 'डायाग्राम',
                new: 'नयाँ...',
                open: 'खोल्नुहोस्...',
                save: 'सुरक्षित गर्नुहोस्',
                import: 'डाटाबेस आयात गर्नुहोस्',
                export: 'निर्यात गर्नुहोस्...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQL निर्यात गर्नुहोस्',
                export_as: 'निर्यात गर्नुहोस्',
                merge: 'मर्ज...',
                delete_diagram: 'हटाउनुहोस्',
            },
            edit: {
                edit: 'सम्पादन',
                undo: 'पूर्ववत',
                redo: 'पुनः गर्नुहोस्',
                clear: 'स्पष्ट',
            },
            view: {
                view: 'हेर्नुहोस्',
                show_sidebar: 'साइडबार देखाउनुहोस्',
                hide_sidebar: 'साइडबार लुकाउनुहोस्',
                hide_cardinality: 'कार्डिन्यालिटी लुकाउनुहोस्',
                show_cardinality: 'कार्डिन्यालिटी देखाउनुहोस्',
                hide_field_attributes: 'फिल्ड विशेषताहरू लुकाउनुहोस्',
                show_field_attributes: 'फिल्ड विशेषताहरू देखाउनुहोस्',
                zoom_on_scroll: 'स्क्रोलमा जुम गर्नुहोस्',
                show_views: 'डाटाबेस भ्यूहरू',
                theme: 'थिम',
                show_dependencies: 'डिपेन्डेन्सीहरू देखाउनुहोस्',
                hide_dependencies: 'डिपेन्डेन्सीहरू लुकाउनुहोस्',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'मद्दत',
                docs_website: 'कागजात',
                join_discord: 'डिस्कोर्डमा सामिल हुनुहोस्',
            },
        },

        delete_diagram_alert: {
            title: 'डायाग्राम हटाउनुहोस्',
            description:
                'यो कार्य पूर्ववत गर्न सकिँदैन। यो डायाग्राम स्थायी रूपमा हटाउनेछ।',
            description_online:
                'यो रेखाचित्र मेटिनेछ र ९० दिनसम्म पुनः प्राप्त गर्न सकिनेछ। त्यसपछि यो स्थायी रूपमा मेटिनेछ।',
            cancel: 'रद्द गर्नुहोस्',
            delete: 'हटाउनुहोस्',
            delete_failed: 'डायग्राम मेटाउन सकिएन।',
        },

        clear_diagram_alert: {
            title: 'डायाग्राम स्पष्ट गर्नुहोस्',
            description:
                'यो कार्य पूर्ववत गर्न सकिँदैन। यो डायाग्राम स्थायी रूपमा हटाउनेछ।',
            cancel: 'रद्द गर्नुहोस्',
            clear: 'स्पष्ट गर्नुहोस्',
        },

        diagram_save: {
            failed: 'तपाईंका परिवर्तनहरू सुरक्षित गर्न सकिएन।',
            duplicate_tag_name: 'यो नामको ट्याग पहिले नै छ।',
            duplicate_saved_filter_name: 'यो नामको सुरक्षित फिल्टर पहिले नै छ।',
            stale_saved_filter: 'अरू कसैले यो सुरक्षित फिल्टर परिवर्तन गरे।',
            invalid_saved_filter: 'यो सुरक्षित फिल्टर अवैध छ।',
        },

        diagram_access: {
            removed: {
                title: 'पहुँच हटाइयो',
                description: 'तपाईंसँग अब यो डायाग्रामको पहुँच छैन।',
            },
            role_changed_viewer: {
                title: 'View-only access',
                description:
                    'Your role on this diagram was changed to viewer. Editing is now disabled.',
            },
            role_changed_editor: {
                title: 'Edit access granted',
                description:
                    'Your role on this diagram was changed to editor. You can edit again.',
            },
        },

        reorder_diagram_alert: {
            title: 'डायाग्राम स्वचालित मिलाउनुहोस्',
            description:
                'यो कार्य पूर्ववत गर्न सकिँदैन। यो डायाग्राम स्थायी रूपमा हटाउनेछ।',
            reorder: 'स्वचालित मिलाउनुहोस्',
            cancel: 'रद्द गर्नुहोस्',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'प्रतिलिपि असफल',
                description: 'क्लिपबोर्ड समर्थित छैन',
            },
            failed: {
                title: 'प्रतिलिपि असफल',
                description: 'केही गडबड भयो। कृपया फेरि प्रयास गर्नुहोस्।',
            },
        },

        theme: {
            system: 'सिस्टम',
            light: 'लाइट',
            dark: 'डार्क',
        },

        zoom: {
            on: 'चालू',
            off: 'बन्द',
        },

        last_saved: 'अन्तिम सुरक्षित',
        saved: 'सुरक्षित',
        loading_diagram: 'डायाग्राम लोड हुँदैछ...',
        deselect_all: 'सबै चयन हटाउनुहोस्',
        select_all: 'सबै चयन गर्नुहोस्',
        delete: 'मेटाउनुहोस्',
        clear: 'स्पष्ट',
        show_more: 'थप देखाउनुहोस्',
        show_less: 'कम देखाउनुहोस्',
        copy_to_clipboard: 'क्लिपबोर्डमा प्रतिलिपि गर्नुहोस्',
        copied: 'प्रतिलिपि गरियो!',

        tags: {
            title: 'ट्याग',
            assign: 'ट्याग तोक्नुहोस्',
            search: 'ट्याग खोज्नुहोस्',
            no_results: 'मिल्ने ट्याग छैन',
            create_tag: 'ट्याग सिर्जना गर्नुहोस्',
            open_tags_panel: 'ट्याग प्यानल खोल्नुहोस्',
            empty_state: {
                title: 'कुनै ट्याग छैन',
                description:
                    'ट्यागले तालिका, भ्यू, फिल्ड र सम्बन्धलाई लेबल गर्छन् जसले तपाईंले डायग्राम फिल्टर गर्न सक्नुहुन्छ।',
                search_description: 'अर्को खोज शब्द प्रयास गर्नुहोस्।',
            },
            create_dialog: {
                title: 'ट्याग सिर्जना गर्नुहोस्',
                description: 'ट्याग नाम डायग्राममा अद्वितीय हुनुपर्छ।',
                cancel: 'रद्द गर्नुहोस्',
                confirm_create: 'सिर्जना गर्नुहोस्',
                confirm_create_and_assign: 'सिर्जना गर्नुहोस् र तोक्नुहोस्',
                create_options: 'थप सिर्जना विकल्पहरू',
            },
        },
        side_panel: {
            view_all_options: 'सबै विकल्पहरू हेर्नुहोस्',
            search_placeholder: 'खोज्नुहोस्...',
            tags_section: {
                title: 'ट्याग',
                add_tag: 'ट्याग थप्नुहोस्',
                search: 'ट्याग खोज्नुहोस्',
                collapse: 'सबै खुम्च्याउनुहोस्',
                clear: 'फिल्टर हटाउनुहोस्',
                no_results: 'तपाईंको खोजसँग कुनै ट्याग मिलेन।',
                empty_state: {
                    title: 'कुनै ट्याग छैन',
                    description:
                        'ट्यागले तालिका, दृश्य, फिल्ड र सम्बन्ध चिन्ह लगाउँछन्, ताकि रेखाचित्र छान्न सकियोस्।',
                },
                name_placeholder: 'ट्यागको नाम',
                save_name: 'ट्यागको नाम सुरक्षित गर्नुहोस्',
                empty_name: 'ट्यागको नाम लेख्नुहोस्।',
                name_too_long: 'ट्याग नाम अधिकतम २५५ वर्णसम्मा मात्र हुन सक्छ।',
                duplicate_name: 'यो नामको ट्याग पहिले नै छ।',
                actions: 'ट्याग कार्यहरू',
                rename: 'ट्याग पुन: नामकरण',
                delete: 'ट्याग मेटाउनुहोस्',
                assignments: 'तोकिएका',
                assignment_count_one: '१ तोकिएको',
                assignment_count_other: '{{count}} तोकिएका',
                unused: 'प्रयोग नगरिएको',
                no_assignments: 'कुनै तोकिएको छैन',
                remove_assignment: '{{name}} को तोकिएको हटाउनुहोस्',
                locate: '{{name}} पत्ता लगाउनुहोस्',
                hidden: '{{name}} हालका फिल्टरले लुकाएको छ।',
                groups: {
                    tables: 'तालिका',
                    views: 'दृश्य',
                    fields: 'फिल्ड',
                    relationships: 'सम्बन्ध',
                },
                delete_dialog: {
                    title: 'ट्याग मेटाउनुहोस्',
                    description:
                        '"{{name}}" ट्याग {{count}} तोकिएकासँग मेटिनेछ। यो ट्याग प्रयोग गर्ने फिल्टर बदलिन सक्छन्। तालिका, दृश्य, फिल्ड र सम्बन्ध मेटिँदैनन्।',
                    confirm: 'ट्याग मेटाउनुहोस्',
                    cancel: 'रद्द गर्नुहोस्',
                },
            },
            filters_section: {
                title: 'फिल्टरहरू',
                match_label: 'मिल्दो',
                match: {
                    any: 'कुनै एक',
                    all: 'सबै',
                    none: 'कुनै होइन',
                    any_hint: 'छानिएका ट्यागमध्ये कम्तीमा एउटा',
                    all_hint: 'छानिएको हरेक ट्याग',
                    none_hint: 'छानिएका ट्यागमध्ये कुनै होइन',
                },
                summary: {
                    no_constraint: 'ट्यागको कुनै सीमा छैन',
                    selected: '{{count}} छानियो',
                },
                clear: 'खाली गर्नुहोस्',
                empty: 'यो रेखाचित्रमा ट्याग छैन',
                tabs: {
                    schemas: 'स्किमाहरू',
                },
                areas: {
                    no_constraint: 'क्षेत्र बाधा छैन',
                    empty: 'यो रेखाचित्रमा क्षेत्रहरू छैनन्',
                    color: 'क्षेत्रको रङ',
                },
                schemas: {
                    no_constraint: 'स्किमा बाधा छैन',
                    empty: 'यो रेखाचित्रमा स्किमाहरू छैनन्',
                },
                query: {
                    empty: 'कुनै सर्त छैन',
                    empty_state: {
                        title: 'कुनै फिल्टर छैन',
                        description: 'सुरु गर्न सर्त वा समूह थप्नुहोस्',
                        add_condition: 'सर्त थप्नुहोस्',
                        add_group: 'समूह थप्नुहोस्',
                    },
                    add: 'थप्नुहोस्',
                    add_condition: 'सर्त',
                    add_group: 'समूह',
                    delete_all: 'सबै हटाउनुहोस्',
                    delete_condition: 'सर्त हटाउनुहोस्',
                    delete_group: 'समूह हटाउनुहोस्',
                    remove: 'हटाउनुहोस्',
                    status_active: 'सक्रिय सर्त',
                    status_incomplete: 'अपूर्ण सर्त लागू छैन',
                    collapse_group: 'समूह संक्षिप्त गर्नुहोस्',
                    expand_group: 'समूह विस्तार गर्नुहोस्',
                    group_incomplete_warning: 'यो समूहमा अपूर्ण सर्तहरू छन्',

                    group_operator: 'समूह अपरेटर',
                    views_hidden:
                        'भ्यूहरू हेर्नुहोस् मेनुले लुकाएका छन्। यो फिल्टरले भ्यू लक्षित गर्न सक्छ, तर डाटाबेस भ्यूहरू नखोलेसम्म तिनीहरू क्यानभासमा देखिँदैनन्।',
                    too_complex:
                        'यो फिल्टर धेरै जटिल छ। लागू गर्नुअघि यसलाई सरल बनाउनुहोस्।',
                    target: {
                        label: 'लक्ष्य',
                        table: 'तालिका',
                        field: 'फिल्ड',
                        relationship: 'सम्बन्ध',
                        view: 'भ्यू',
                    },
                    property: {
                        label: 'गुण',
                        tag: 'ट्याग',
                        area: 'क्षेत्र',
                        schema: 'स्किमा',
                        name: 'नाम',
                    },
                    operator: {
                        label: 'अपरेटर',
                        is_any_of: 'यी मध्ये कुनै',
                        is_all_of: 'यी सबै',
                        is_none_of: 'यी मध्ये कुनै होइन',
                        contains: 'समावेश',
                        does_not_contain: 'समावेश छैन',
                        starts_with: 'बाट सुरु',
                        ends_with: 'मा अन्त्य',
                        is: 'हो',
                        is_not: 'होइन',
                    },
                    operator_group: {
                        and: 'र',
                        or: 'वा',
                    },
                    value: {
                        label: 'मान',
                        tags: 'ट्याग',
                        areas: 'क्षेत्रहरू',
                        schemas: 'स्किमाहरू',
                        name_placeholder: 'नाम',
                        select: 'छान्नुहोस्',
                        summary_more: '{{name}} +{{count}}',
                        none: 'मान छान्नुहोस्',
                        selected: '{{count}} छानियो',
                        empty_options: 'छान्न केही छैन',
                    },
                },
                saved: {
                    tab_editor: 'सम्पादक',
                    tab_saved: 'सुरक्षित',
                    custom_filter: 'अनुकूल फिल्टर',
                    save: 'सुरक्षित गर्नुहोस्',
                    save_as: 'यस रूपमा सुरक्षित गर्नुहोस्',
                    save_menu: 'थप सुरक्षित गर्ने कार्य',
                    saved_state: 'सुरक्षित',
                    unsaved_changes: 'सुरक्षित नगरिएका परिवर्तन',
                    invalid: 'अवैध फिल्टर',
                    invalid_tooltip:
                        'यो सुरक्षित फिल्टर अब नभएको कुराको सन्दर्भ दिन्छ।',
                    missing_reference: 'यो सर्त अब नभएको कुराको सन्दर्भ दिन्छ।',
                    definition_changed: 'साझा सुरक्षित फिल्टर परिवर्तन भएको छ।',
                    detached:
                        'यो सुरक्षित फिल्टर मेटाइयो। यसलाई नयाँ फिल्टरका रूपमा सुरक्षित गर्नुहोस्।',
                    reload: 'फेरि लोड गर्नुहोस्',
                    search_placeholder: 'फिल्टर खोज्नुहोस्...',
                    empty_title: 'कुनै सुरक्षित फिल्टर छैन',
                    empty_description:
                        'यो रेखाचित्रमा पुन: प्रयोग गर्न फिल्टर सुरक्षित गर्नुहोस्।',
                    no_results: 'यो खोजसँग कुनै सुरक्षित फिल्टर मेल खाँदैन।',
                    clear_search: 'खाली गर्नुहोस्',
                    active: 'सक्रिय फिल्टर',
                    actions: '{{name}} का कार्य',
                    duplicate: 'नक्कल',
                    delete: 'मेटाउनुहोस्',
                    delete_title: 'सुरक्षित फिल्टर मेटाउनुहोस्',
                    delete_description: 'सुरक्षित फिल्टर "{{name}}" मेटाइनेछ।',
                    cancel: 'रद्द गर्नुहोस्',
                    name_label: 'फिल्टरको नाम',
                    name_description: 'यो सुरक्षित फिल्टरको नाम छान्नुहोस्।',
                    create_title: 'फिल्टर सुरक्षित गर्नुहोस्',
                    save_as_title: 'यस रूपमा सुरक्षित गर्नुहोस्',
                    empty_name: 'नाम लेख्नुहोस्।',
                    duplicate_name: 'यो नामको सुरक्षित फिल्टर पहिले नै छ।',
                    name_too_long: 'बढीमा २५५ वर्ण प्रयोग गर्नुहोस्।',
                    unsaved_title: 'सुरक्षित नगरिएका परिवर्तन',
                    unsaved_description:
                        'हालको फिल्टरमा सुरक्षित नगरिएका परिवर्तन छन्।',
                    unsaved_confirm: 'जारी राख्नुहोस्',
                    unsaved_cancel: 'रद्द गर्नुहोस्',
                },
            },
            tables_section: {
                tables: 'तालिकाहरू',
                add_table: 'तालिका थप्नुहोस्',
                add_view: 'भ्यू थप्नुहोस्',
                filter: 'फिल्टर',
                collapse: 'सबै लुकाउनुहोस्',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'क्षेत्रहरू',
                    nullable: 'नलेबल?',
                    primary_key: 'प्राथमिक कुंजी',
                    indexes: 'सूचकहरू',
                    check_constraints: 'जाँच प्रतिबन्धहरू',
                    comments: 'टिप्पणीहरू',
                    no_comments: 'कुनै टिप्पणीहरू छैनन्',
                    add_field: 'क्षेत्र थप्नुहोस्',
                    add_index: 'सूचक थप्नुहोस्',
                    add_check: 'जाँच थप्नुहोस्',
                    index_select_fields: 'क्षेत्रहरू चयन गर्नुहोस्',
                    no_types_found: 'कुनै प्रकारहरू फेला परेनन्',
                    field_name: 'नाम',
                    field_type: 'प्रकार',
                    field_actions: {
                        menu_title: 'क्षेत्र विकल्पहरू',
                        attributes: 'विशेषताहरू',
                        title: 'क्षेत्र विशेषताहरू',
                        open_discussion: 'कुराकानी खोल्नुहोस्',
                        unique: 'अनन्य',
                        auto_increment: 'स्वचालित वृद्धि',
                        comments: 'टिप्पणीहरू',
                        no_comments: 'कुनै टिप्पणीहरू छैनन्',
                        delete_field: 'क्षेत्र हटाउनुहोस्',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'परिशुद्धता',
                        scale: 'स्केल',
                    },
                    index_actions: {
                        title: 'सूचक विशेषताहरू',
                        name: 'नाम',
                        unique: 'अनन्य',
                        index_type: 'इन्डेक्स प्रकार',
                        delete_index: 'सूचक हटाउनुहोस्',
                    },
                    check_constraint_actions: {
                        title: 'जाँच प्रतिबन्ध',
                        expression: 'अभिव्यक्ति',
                        delete: 'प्रतिबन्ध हटाउनुहोस्',
                    },
                    table_actions: {
                        title: 'तालिका विशेषताहरू',
                        open_discussion: 'कुराकानी खोल्नुहोस्',
                        change_schema: 'स्कीम परिवर्तन गर्नुहोस्',
                        add_field: 'क्षेत्र थप्नुहोस्',
                        add_index: 'सूचक थप्नुहोस्',
                        duplicate_table: 'तालिका प्रतिलिपि गर्नुहोस्',
                        delete_table: 'तालिका हटाउनुहोस्',
                    },
                },
                empty_state: {
                    title: 'कुनै तालिकाहरू छैनन्',
                    description: 'सुरु गर्नका लागि एक तालिका बनाउनुहोस्',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'फिल्टर',
                clear: 'फिल्टर हटाउनुहोस्',
                no_results: 'तपाईंको फिल्टरसँग मिल्ने कुनै सन्दर्भ फेला परेन।',
                collapse: 'सबै लुकाउनुहोस्',
                add_relationship: 'सम्बन्ध थप्नुहोस्',
                relationships: 'सम्बन्धहरू',
                dependencies: 'डिपेन्डेन्सीहरू',
                relationship: {
                    relationship: 'सम्बन्ध',
                    primary: 'मुख्य तालिका',
                    foreign: 'सम्बन्धित तालिका',
                    cardinality: 'कार्डिन्यालिटी',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'हटाउनुहोस्',
                    switch_tables: 'तालिकाहरू साट्नुहोस्',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'कार्यहरू',
                        open_discussion: 'कुराकानी खोल्नुहोस्',
                        delete_relationship: 'हटाउनुहोस्',
                    },
                },
                dependency: {
                    dependency: 'डिपेन्डेन्सी',
                    table: 'तालिका',
                    dependent_table: 'विचलित तालिका',
                    delete_dependency: 'हटाउनुहोस्',
                    dependency_actions: {
                        title: 'कार्यहरू',
                        delete_dependency: 'हटाउनुहोस्',
                    },
                },
                empty_state: {
                    title: 'कुनै सम्बन्धहरू छैनन्',
                    description: 'सुरु गर्नका लागि एक सम्बन्ध बनाउनुहोस्',
                },
            },

            areas_section: {
                areas: 'क्षेत्रहरू',
                add_area: 'क्षेत्र थप्नुहोस्',
                filter: 'फिल्टर',
                clear: 'फिल्टर खाली गर्नुहोस्',
                no_results: 'तपाईंको फिल्टरसँग मिल्ने कुनै क्षेत्र फेला परेन।',

                area: {
                    area_actions: {
                        title: 'क्षेत्र कार्यहरू',
                        edit_name: 'नाम सम्पादन गर्नुहोस्',
                        delete_area: 'क्षेत्र मेट्नुहोस्',
                    },
                },
                empty_state: {
                    title: 'कुनै क्षेत्र छैन',
                    description: 'सुरु गर्न क्षेत्र बनाउनुहोस्',
                },
            },

            visuals_section: {
                visuals: 'Visuals',
                tabs: {
                    areas: 'क्षेत्रहरू',
                    notes: 'टिप्पणीहरू',
                },
            },

            notes_section: {
                filter: 'फिल्टर',
                add_note: 'टिप्पणी थप्नुहोस्',
                no_results: 'कुनै टिप्पणी फेला परेन',
                clear: 'फिल्टर खाली गर्नुहोस्',
                empty_state: {
                    title: 'कुनै टिप्पणी छैन',
                    description:
                        'क्यानभासमा पाठ टिप्पणी थप्न टिप्पणी सिर्जना गर्नुहोस्',
                },
                note: {
                    empty_note: 'खाली टिप्पणी',
                    note_actions: {
                        title: 'टिप्पणी कार्यहरू',
                        edit_content: 'सामग्री सम्पादन गर्नुहोस्',
                        delete_note: 'टिप्पणी मेटाउनुहोस्',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'कस्टम प्रकारहरू',
                filter: 'फिल्टर',
                clear: 'फिल्टर खाली गर्नुहोस्',
                no_results:
                    'तपाईंको फिल्टरसँग मिल्ने कुनै कस्टम प्रकार फेला परेन।',
                new_type: 'नयाँ प्रकार',
                empty_state: {
                    title: 'कुनै कस्टम प्रकार छैन',
                    description:
                        'तपाईंको डाटाबेसमा उपलब्ध हुँदा कस्टम प्रकारहरू यहाँ देखिनेछन्',
                },
                custom_type: {
                    kind: 'प्रकार',
                    enum_values: 'Enum मानहरू',
                    composite_fields: 'फिल्डहरू',
                    no_fields: 'कुनै फिल्ड परिभाषित छैन',
                    no_values: 'कुनै enum मानहरू परिभाषित छैनन्',
                    field_name_placeholder: 'फिल्डको नाम',
                    field_type_placeholder: 'प्रकार छान्नुहोस्',
                    add_field: 'फिल्ड थप्नुहोस्',
                    no_fields_tooltip:
                        'यस कस्टम प्रकारका लागि कुनै फिल्ड परिभाषित छैन',
                    custom_type_actions: {
                        title: 'कार्यहरू',
                        highlight_fields: 'फिल्डहरू हाइलाइट गर्नुहोस्',
                        delete_custom_type: 'मेट्नुहोस्',
                        clear_field_highlight: 'हाइलाइट हटाउनुहोस्',
                    },
                    delete_custom_type: 'प्रकार मेट्नुहोस्',
                },
            },
            conversations_section: {
                title: 'कुराकानी',
                tabs_label: 'कुराकानी',
                tabs: {
                    active: 'सक्रिय',
                    archives: 'अभिलेख गरिएको',
                },
                loading: 'कुराकानी लोड हुँदैछ…',
                filter: 'फिल्टर',
                clear: 'फिल्टर खाली गर्नुहोस्',
                no_results_title: 'कुनै परिणाम छैन',
                no_results_description:
                    'तपाईंको फिल्टरसँग मेल खाने कुनै कुराकानी फेला परेन।',

                type_filter: {
                    trigger: 'प्रकार',
                    label: 'प्रकार अनुसार फिल्टर',
                    trigger_aria: 'कुराकानी प्रकार अनुसार फिल्टर',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'पुन: प्रयास गर्नुहोस्',
                dismiss: 'Dismiss',
                read_only: 'पढ्न मात्र',
                deleted_user: 'मेटाइएको प्रयोगकर्ता',
                unread: {
                    badge_aria: '{{count}} नपढिएका सन्देशहरू',
                },
                inactive: {
                    title: 'कुराकानी unavailable',
                    description:
                        'कुराकानी are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'कुनै कुराकानी छैन',
                    active_description: 'सुरु गर्न कुराकानी सिर्जना गर्नुहोस्',
                    archives_title: 'No archived कुराकानी',
                    archives_description:
                        'Archived कुराकानी will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load कुराकानी',
                    load_description:
                        'Something went wrong while loading कुराकानी. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'कुराकानी खोल्नुहोस्',
                    start: 'कुराकानी सुरु गर्नुहोस्',
                    pending: 'कुराकानी सुरु हुँदैछ…',
                    diagram_name: 'डायाग्राम',
                    open_aria: '{{name}} को लागि कुराकानी खोल्नुहोस्',
                    start_aria: '{{name}} को लागि कुराकानी सुरु गर्नुहोस्',
                    open_tooltip: '{{name}} को लागि कुराकानी खोल्नुहोस्',
                    start_tooltip: '{{name}} को लागि कुराकानी सुरु गर्नुहोस्',
                    pending_tooltip: '{{name}} को लागि कुराकानी सुरु हुँदैछ…',
                    action_tooltip: 'कुराकानी',
                    unavailable_description:
                        'तपाईं यस डायाग्राममा कुराकानी सुरु गर्न सक्नुहुन्न।',
                    errors: {
                        validation: 'यो लक्ष्य कुराकानीका लागि मान्य छैन।',
                        forbidden:
                            'यो कुराकानी सुरु गर्ने अनुमति तपाईंसँग छैन।',
                        not_found: 'यो लक्ष्य डायाग्राममा अब उपलब्ध छैन।',
                        conflict:
                            'अहिले यो कुराकानी सुरु गर्न सकिएन। फेरि प्रयास गर्नुहोस्।',
                        generic:
                            'यो कुराकानी खोल्न सकिएन। फेरि प्रयास गर्नुहोस्।',
                    },
                },
                actions: {
                    archive: 'Archive',
                    archiving: 'Archiving…',
                    reopen: 'Reopen',
                    reopening: 'Reopening…',
                    archive_aria: 'Archive conversation for {{target}}',
                    reopen_aria: 'Reopen conversation for {{target}}',
                },
                summary: {
                    message_count: '{{count}} सन्देश',
                    no_messages: 'अहिलेसम्म कुनै सन्देश छैन',
                    last_activity: 'अन्तिम गतिविधि',
                    open_aria: '{{target}} को लागि कुराकानी खोल्नुहोस्',
                    focus_target_aria: 'आरेखमा {{target}} देखाउनुहोस्',
                    author_tooltip: '{{name}} को अन्तिम सन्देश',
                    author_missing_tooltip: 'लेखकको जानकारी छैन',
                    actions: {
                        menu_aria: 'कुराकानी विकल्पहरू',
                        open: 'खोल्नुहोस्',
                        delete: 'मेटाउनुहोस्',
                    },
                    delete_dialog: {
                        title: 'कुराकानी मेटाउने?',
                        description:
                            'यसले यो कुराकानी र यसका सबै सन्देशहरू स्थायी रूपमा मेटाउनेछ।',
                        cancel: 'रद्द गर्नुहोस्',
                        confirm: 'मेटाउनुहोस्',
                        deleting: 'मेटाउँदै…',
                        errors: {
                            delete_failed:
                                'यो कुराकानी मेटाउन सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
                            forbidden:
                                'तपाईंसँग यो कुराकानी मेटाउने अनुमति छैन।',
                            not_found: 'यो कुराकानी अब उपलब्ध छैन।',
                        },
                    },
                },
                detail: {
                    back: 'पछाडि',
                    back_aria: 'कुराकानी सूचीमा फर्कनुहोस्',
                    loading: 'सन्देशहरू लोड हुँदैछ…',
                    loading_more: 'पुराना सन्देशहरू लोड हुँदैछ…',
                    load_older: 'पुराना सन्देशहरू लोड गर्नुहोस्',
                    new_messages_badge_one: '१ नयाँ सन्देश',
                    new_messages_badge_other: '{{count}} नयाँ सन्देशहरू',
                    new_messages_badge_label_one: 'नयाँ सन्देश',
                    new_messages_badge_label_other: 'नयाँ सन्देशहरू',
                    new_messages_badge_aria_one: 'नयाँ सन्देशमा जानुहोस्',
                    new_messages_badge_aria_other:
                        '{{count}} नयाँ सन्देशहरूमा जानुहोस्',
                    empty: {
                        title: 'कुनै सन्देश छैन',
                        description: 'यो कुराकानीमा कुनै सन्देश छैन।',
                    },
                    errors: {
                        load_title: 'सन्देशहरू लोड गर्न सकिएन',
                        load_description:
                            'सन्देशहरू लोड गर्दा समस्या भयो। कृपया फेरि प्रयास गर्नुहोस्।',
                    },
                    archive_banner: {
                        title: 'अभिलेखित कुराकानी',
                        description:
                            'यो कुराकानी केवल पढ्न मिल्ने हो। सन्देशहरू थप्न, सम्पादन गर्न वा मेटाउन सकिँदैन।',
                    },
                    metadata: {
                        status_label: 'स्थिति',
                        status_active: 'सक्रिय',
                        status_archived: 'अभिलेखित',
                        message_count_label: 'सन्देश संख्या',
                        message_count: '{{count}} सन्देशहरू',
                    },
                    message: {
                        edited: '(सम्पादित)',
                        edited_aria: 'सन्देश सम्पादन गरिएको छ',
                        day_separator: {
                            today: 'आज',
                            yesterday: 'हिजो',
                        },
                        actions: {
                            title: 'सन्देश कार्यहरू',
                            edit: 'सम्पादन गर्नुहोस्',
                            delete: 'मेटाउनुहोस्',
                        },
                        reactions: {
                            add_aria: 'प्रतिक्रिया थप्नुहोस्',
                            add_tooltip: 'प्रतिक्रिया थप्नुहोस्',
                            picker_loading: 'इमोजी पिकर लोड हुँदैछ…',
                            picker_aria_label: 'इमोजी पिकर',
                            picker_search_placeholder: 'इमोजी खोज्नुहोस्…',
                            picker_empty: 'कुनै इमोजी फेला परेन।',
                            chip_aria: '{{emoji}} प्रतिक्रिया, {{count}}',
                            preview_and_others_one: 'र अन्य {{count}}',
                            preview_and_others_other: 'र अन्य {{count}}',
                            errors: {
                                generic:
                                    'प्रतिक्रिया अपडेट गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
                                forbidden:
                                    'तपाईंलाई यो सन्देशमा प्रतिक्रिया दिन अनुमति छैन।',
                                archived:
                                    'यो कुराकानी अभिलेखित छ र प्रतिक्रियाहरू केवल पढ्न मिल्छ।',
                                not_found: 'यो सन्देश अब उपलब्ध छैन।',
                                invalid_emoji: 'यो इमोजी मान्य छैन।',
                            },
                        },
                    },
                    composer: {
                        label: 'सन्देश',
                        placeholder: 'सन्देश लेख्नुहोस्…',
                        submit: 'पठाउनुहोस्',
                        submitting: 'पठाउँदै…',
                        form_aria_label: 'नयाँ कुराकानी सन्देश',
                        keyboard_hint:
                            'पठाउन Enter थिच्नुहोस्। नयाँ पङ्क्तिका लागि Shift+Enter।',
                        counter_aria_label:
                            '{{count}} / {{max}} वर्ण प्रयोग भयो',
                        errors: {
                            empty: 'पठाउन सन्देश प्रविष्ट गर्नुहोस्।',
                            too_long: 'सन्देश 2000 वर्णभन्दा बढी हुन सक्दैन।',
                            create_failed:
                                'सन्देश पठाउन सकिएन। कृपया पुनः प्रयास गर्नुहोस्।',
                        },
                    },
                    edit: {
                        label: 'सन्देश',
                        form_aria_label: 'कुराकानी सन्देश सम्पादन गर्नुहोस्',
                        save: 'सुरक्षित गर्नुहोस्',
                        saving: 'सुरक्षित गर्दै…',
                        cancel: 'रद्द गर्नुहोस्',
                        counter_aria_label:
                            '{{count}} / {{max}} वर्ण प्रयोग भयो',
                        errors: {
                            empty: 'सुरक्षित गर्न सन्देश प्रविष्ट गर्नुहोस्।',
                            too_long: 'सन्देश 2000 वर्णभन्दा बढी हुन सक्दैन।',
                            update_failed:
                                'सन्देश अद्यावधिक गर्न सकिएन। कृपया पुनः प्रयास गर्नुहोस्।',
                        },
                    },
                    delete_dialog: {
                        title: 'सन्देश मेटाउनुहोस्',
                        description:
                            'के तपाईं यो सन्देश मेटाउन निश्चित हुनुहुन्छ? यो कार्य पूर्ववत गर्न सकिँदैन।',
                        cancel: 'रद्द गर्नुहोस्',
                        confirm: 'मेटाउनुहोस्',
                        deleting: 'मेटाउँदै…',
                        errors: {
                            delete_failed:
                                'यो सन्देश मेटाउन सकिएन। कृपया पुनः प्रयास गर्नुहोस्।',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'तपाईंसँग यो सन्देश परिवर्तन गर्ने अनुमति छैन।',
                        archived: 'यो कुराकानी अभिलेखित छ र केवल पढ्न मिल्छ।',
                        not_found: 'यो कुराकानी वा सन्देश अब उपलब्ध छैन।',
                    },
                },

                targets: {
                    diagram: 'रेखाचित्र',
                    table: 'तालिका',
                    field: 'फिल्ड',
                    relationship: 'सम्बन्ध',
                    unknown: 'कुराकानी',
                },
                target_labels: {
                    diagram: 'रेखाचित्र',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'मेटाइएको तालिका',
                    missing_field: 'मेटाइएको फिल्ड',
                    missing_relationship: 'मेटाइएको सम्बन्ध',
                    unknown: 'कुराकानी',
                },
            },
            activities_section: {
                title: 'गतिविधि',
                filter: 'फिल्टर',
                clear: 'फिल्टर मेटाउनुहोस्',
                no_results:
                    'तपाईंको फिल्टरसँग मेल खाने कुनै गतिविधि फेला परेन।',
                loading: 'गतिविधि लोड हुँदैछ…',
                retry: 'पुन: प्रयास गर्नुहोस्',
                type_filter: {
                    trigger: 'प्रकार',
                    label: 'प्रकार अनुसार फिल्टर गर्नुहोस्',
                    trigger_aria: 'गतिविधि प्रकार अनुसार फिल्टर गर्नुहोस्',
                },
                types: {
                    diagram: 'रेखाचित्र',
                    table: 'तालिका',
                    field: 'फिल्ड',
                    relationship: 'सम्बन्ध',
                    note: 'नोट',
                    area: 'क्षेत्र',
                    dependency: 'निर्भरता',
                },
                you: 'तपाईं',
                unknown_user: 'कसैले',
                empty_state: {
                    title: 'अहिलेसम्म कुनै गतिविधि छैन',
                    description:
                        'हालका परिवर्तनहरू हेर्न सम्पादन सुरु गर्नुहोस्।',
                },
                errors: {
                    load_failed: 'गतिविधि लोड गर्न सकिएन।',
                },
                actions: {
                    add_tables: '{{user}} ले तालिका {{table}} थप्नुभयो',
                    remove_tables: '{{user}} ले एउटा तालिका हटाउनुभयो',
                    add_field: '{{user}} ले फिल्ड {{field}} थप्नुभयो',
                    remove_field: '{{user}} ले एउटा फिल्ड हटाउनुभयो',
                    update_field:
                        '{{user}} ले फिल्ड {{field}} अद्यावधिक गर्नुभयो',
                    add_relationships: '{{user}} ले सम्बन्ध थप्नुभयो',
                    remove_relationships: '{{user}} ले सम्बन्ध हटाउनुभयो',
                    update_relationship:
                        '{{user}} ले सम्बन्ध अद्यावधिक गर्नुभयो',
                    add_notes: '{{user}} ले नोट थप्नुभयो',
                    remove_notes: '{{user}} ले नोट हटाउनुभयो',
                    add_areas: '{{user}} ले क्षेत्र थप्नुभयो',
                    remove_areas: '{{user}} ले क्षेत्र हटाउनुभयो',
                    add_dependencies: '{{user}} ले निर्भरता थप्नुभयो',
                    remove_dependencies: '{{user}} ले निर्भरता हटाउनुभयो',
                    fallback: '{{user}} ले डायाग्राम अद्यावधिक गर्नुभयो',
                },
            },
            share_section: {
                title: 'साझा गर्नुहोस्',
                tabs_label: 'साझा विकल्पहरू',
                tabs: {
                    collaborators: 'सहयोगीहरू',
                    public_link: 'सार्वजनिक लिङ्क',
                },
                collaborators: {
                    description:
                        'सम्पादक वा दर्शक पहुँचसह सहयोगीहरूलाई निमन्त्रणा गर्नुहोस्। उनीहरूसँग पहिले नै FoxalDB खाता हुनुपर्छ।',
                    filter: 'फिल्टर',
                    clear: 'फिल्टर हटाउनुहोस्',
                    no_results_title: 'कुनै परिणाम छैन',
                    no_results_description:
                        'तपाईंको फिल्टरसँग मेल खाने कुनै सहकारी छैन।',
                    role_filter: {
                        trigger: 'भूमिका',
                        label: 'भूमिका अनुसार फिल्टर',
                        trigger_aria: 'सहकारी भूमिका अनुसार फिल्टर',
                    },
                },
                public_link: {
                    title: 'सार्वजनिक लिङ्क',
                    description:
                        'लिङ्क भएका जो कोसँग पनि तपाईंको डायाग्रामको पढ्न-मात्र स्न्यापसट साझा गर्नुहोस्।',
                    coming_soon: 'चाँडै आउँदैछ।',
                },
                loading: 'सहयोगीहरू लोड हुँदैछ…',
                retry: 'पुनः प्रयास गर्नुहोस्',
                errors: {
                    load_failed: 'सहयोगीहरू लोड गर्न सकिएन।',
                },
                member_actions: {
                    title: 'सहयोगी कार्यहरू',
                    trigger_aria: 'सहयोगी कार्यहरू',
                    role: 'भूमिका',
                    remove: 'सहयोगी हटाउनुहोस्',
                },
            },
        },

        toolbar: {
            zoom_in: 'जुम इन',
            zoom_out: 'जुम आउट',
            save: 'सुरक्षित गर्नुहोस्',
            show_all: 'सबै देखाउनुहोस्',
            undo: 'पूर्ववत',
            redo: 'पुनः गर्नुहोस्',
            reorder_diagram: 'डायाग्राम स्वचालित मिलाउनुहोस्',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables:
                'अतिरिक्त तालिकाहरू हाइलाइट गर्नुहोस्',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'आफ्नो DBMS छान्नुहोस्',
                description:
                    'आफ्नो नयाँ डायग्रामका लागि डाटाबेस प्रणाली छान्नुहोस्।',
                search_placeholder: 'डाटाबेस व्यवस्थापन प्रणाली खोज्नुहोस्…',
                search_no_results:
                    'तपाईंको खोजसँग मेल खाने कुनै डाटाबेस व्यवस्थापन प्रणाली छैन।',
                clear_search: 'खोज खाली गर्नुहोस्',
                primary_group: 'प्राथमिक डाटाबेसहरू',
                other_group: 'अन्य डाटाबेसहरू',
            },

            destination: {
                aria_label: 'नयाँ डायग्राम कहाँ बचत गर्ने',
            },

            choose_creation_destination: {
                title: 'यो डायाग्राम कहाँ बचत गर्ने?',
                description:
                    'यो मात्र यो उपकरणमा राख्ने वा FoxalDB खातामा सिङ्क गर्ने छान्नुहोस्.',
                device_description:
                    'यो ब्राउजरमामात्र बचत। छिटो अफलाइन मस्यौदाका लागि उपयुक्त.',
                online_description:
                    'तपाईंको खातामा बचत; अन्य उपकरणमा साइन इन गर्दा उपलब्ध.',
                remember_choice: 'अर्को पटक मेरो छनोट सम्झनुहोस्',
                back: 'पछाडि',
                create: 'डायाग्राम बनाउनुहोस्',
                save_preference_error_title: 'प्राथमिकता बचत भएन',
                save_preference_error_description:
                    'डायाग्राम बनियो, तर पूर्वनिर्धारित गन्तव्य बचत गर्न सकिएन। सेटिङ्गमा परिवर्तन गर्न सक्नुहुन्छ.',
            },

            choose_intent: {
                title: 'तपाईं के गर्न चाहनुहुन्छ?',
                description:
                    '{{database}} को लागि नयाँ डायग्राम सिर्जना गर्नुहोस्।',
                create_empty: 'खाली डायग्राम सिर्जना गर्नुहोस्',
                create_empty_description:
                    'आफैं टेबल थपेर शून्यबाट सुरु गर्नुहोस्।',
                import: 'आयात गर्नुहोस्',
                import_description: 'फाइल, टाँसिएको पाठ वा तपाईंको डाटाबेसबाट।',
                back: 'पछाडि',
            },

            choose_import_method: {
                title: 'तपाईं कसरी आयात गर्न चाहनुहुन्छ?',
                description:
                    'तपाईंको {{database}} डायाग्रामको लागि स्रोत छान्नुहोस्।',
                from_file: 'फाइल वा टाँसिएको पाठ',
                from_file_description:
                    'SQL, DBML, JSON, परियोजना अभिलेख (.zip).',
                from_database: 'अवस्थित डाटाबेस',
                from_database_description:
                    'आफ्नो डाटाबेसमा क्वेरी चलाउनुहोस् र नतिजा टाँस्नुहोस्।',
                back: 'पछाडि',
            },

            import_from_database: {
                title: 'अवस्थित डाटाबेसबाट आयात गर्नुहोस्',
                description:
                    'जब तपाईंसँग SQL वा DBML स्किमा फाइल छैन भने यो प्रयोग गर्नुहोस्। आफ्नो डाटाबेसमा क्वेरी चलाउनुहोस्, त्यसपछि तल नतिजा टाँस्नुहोस्।',
                database_edition: 'डाटाबेस संस्करण',
                edition_regular: 'नियमित',
                run_query: 'आफ्नो डाटाबेसमा यो क्वेरी चलाउनुहोस्',
                client_sql: 'SQL',
                paste_result: 'नतिजा टाँस्नुहोस्',
                paste_result_placeholder: 'क्वेरीको नतिजा यहाँ टाँस्नुहोस्…',
                check_result: 'नतिजा जाँच गर्नुहोस्',
                valid_result: 'नतिजा मान्य देखिन्छ।',
                invalid_result:
                    'नतिजा प्रमाणित गर्न सकिएन। सामग्री जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।',
                truncated_result:
                    'नतिजा काटिएको हुन सक्छ। SQL क्लाइन्ट सेटिङ समायोजन गरी क्वेरी फेरि चलाउनुहोस्।',
                waiting_for_result: 'जारी राख्न क्वेरीको नतिजा टाँस्नुहोस्।',
                unsupported_database:
                    'यो डाटाबेस प्रकारका लागि स्किमा निकाल्न उपलब्ध छैन।',
                import_failed:
                    'डाटाबेस स्किमा आयात गर्न सकिएन। नतिजा जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।',
                back: 'पछाडि',
                import: 'आयात गर्नुहोस्',
            },

            import_schema: {
                title: 'आफ्नो स्किमा टाँस्नुहोस्',
                textarea_label: 'स्किमा सामग्री',
                source_placeholder:
                    'SQL, DBML वा JSON टाँस्नुहोस्, वा फाइल छोड्नुहोस्…',
                auto_detect_hint: 'हामी ढाँचा स्वचालित रूपमा पत्ता लगाउँछौं।',
                or_divider: 'वा',
                choose_file: 'फाइल छान्नुहोस्',
                choose_file_or_project: 'फाइल वा परियोजना छान्नुहोस्',
                supported_formats_hint:
                    'समर्थित: SQL, DBML, JSON, परियोजना अभिलेख (.zip)',
                privacy_info: {
                    link_label: 'थप जानकारी…',
                    title: 'गोपनीयता र समर्थित ढाँचाहरू',
                    intro_import:
                        'फाइल छान्नु अघि, आयात गर्दा FoxalDB ले तपाईंको डाटा कसरी ह्यान्डल गर्छ भन्ने जान्नुहोस्।',
                    intro_merge:
                        'फाइल छान्नु अघि, मर्जका लागि FoxalDB ले तपाईंको डाटा कसरी ह्यान्डल गर्छ भन्ने जान्नुहोस्। प्रोजेक्ट अभिलेखहरू तपाईंको यन्त्रमा रहन्छन्; तुलनाका लागि तयार स्किमा मात्र पठाइन्छ।',
                    highlights: {
                        no_execution:
                            'आयातले मात्र स्थिर विश्लेषण प्रयोग गर्छ — तपाईंको कोड कहिल्यै चलाइँदैन।',
                        no_full_upload:
                            'पूरा परियोजना अभिलेख कहिल्यै सर्भरमा अपलोड हुँदैन।',
                        filtered_files:
                            'केवल स्किमा-सम्बन्धित फाइलहरू राखिन्छ; .env, vendor/, node_modules/ र tests/ बाहिर राखिन्छ।',
                    },
                    simple_formats_title: 'SQL, DBML र JSON',
                    simple_formats_description:
                        'पूर्ण रूपमा तपाईंको ब्राउजरमा प्रशोधन। अधिकतम फाइल साइज: {{sizeMb}} MB।',
                    project_archives_title: 'परियोजना अभिलेख (.zip)',
                    project_archives_description:
                        'अभिलेख स्थानीय रूपमा खोलिन्छ र केवल स्किमा-सम्बन्धित फाइलहरू निकालिन्छ। अधिकतम अभिलेख साइज: {{sizeMb}} MB।',
                    excluded_paths:
                        'कहिल्यै समावेश हुँदैन: .env, vendor/, node_modules/, tests/ र अन्य गैर-स्किमा स्रोत फाइलहरू।',
                    table: {
                        framework: 'फ्रेमवर्क',
                        files: 'विश्लेषण गरिएका फाइलहरू',
                        processing: 'प्रशोधन',
                        processing_local: 'ब्राउजर मात्र',
                        processing_remote: 'सर्भर (साइन-इन आवश्यक)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'पछाडि',
                },
                change_file_aria: 'फाइल परिवर्तन गर्नुहोस्, हाल: {{name}}',
                selected_file: 'छानिएको फाइल: {{name}}',
                back: 'पछाडि',
                import: 'आयात गर्नुहोस्',
                mismatch: {
                    title: 'यो स्किमा {{detected}} जस्तो देखिन्छ, तर तपाईंले {{selected}} छान्नुभयो।',
                    description:
                        'पत्ता लागेको डाटाबेस प्रकारमा स्विच गर्नुहोस् वा अर्को छान्न फर्कनुहोस्।',
                    switch: '{{database}} मा स्विच गर्नुहोस्',
                    go_back: 'पछाडि',
                },
                ambiguous: {
                    title: 'स्रोत DBMS छान्नुहोस्',
                    multiple_dbms_title: 'धेरै DBMS पत्ता लाग्यो',
                    selection_help_percentages:
                        'प्रतिशतले प्रत्येक DBMS का लागि SQL बोली मिलान सूचक देखाउँछ।',
                    selection_help_recommended:
                        'ताराले सिफारिस गरिएको DBMS जनाउँछ।',
                    selection_help_aria: 'प्रतिशत र सिफारिसको बारेमा मद्दत',
                    confidence_explanation:
                        'प्रतिशतले प्रत्येक DBMS का लागि पत्ता लागेको SQL बोलीको मिलान सूचकाङ्क जनाउँछ।',
                    description:
                        'SQL बोली स्वचालित रूपमा पहिचान गर्न सकिएन। यो स्किमा कुन DBMS बाट आएको हो पुष्टि गर्नुहोस्।',
                    choose_source: 'स्रोत DBMS छान्नुहोस्',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% विश्वास, स्वचालित पहिचान)',
                    recommended_tooltip: 'सिफारिस गरिएको DBMS',
                    recommended_aria: '{{database}}, सिफारिस गरिएको DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS मिलान नभएको',
                        mismatch_description:
                            'फाइलले {{detected}} देखाउँछ, तर तपाईंले {{selected}} छान्नुभएको थियो।',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'यो आयातका लागि लागू गर्ने विकल्प छान्नुहोस्।',
                        selection_help_percentages:
                            'प्रतिशतले प्रत्येक DBMS का लागि मिलान सूचक देखाउँछ।',
                        selection_help_recommended:
                            'ताराले फाइलमा उल्लेख गरिएको DBMS जनाउँछ।',
                        selection_help_aria: 'प्रतिशत र सिफारिसको बारेमा मद्दत',
                        choose_source: 'Choose diagram DBMS',
                        candidate: '{{database}}',
                        candidate_with_confidence:
                            '{{database}} ({{percent}}%)',
                        candidate_recommended:
                            '{{database}} (from file, recommended)',
                        confidence_badge: '{{percent}}%',
                        recommended_tooltip: 'DBMS from the diagram file',
                        recommended_aria:
                            '{{database}}, DBMS from the diagram file',
                    },
                },
                detection: {
                    dialect: '{{database}} पत्ता लाग्यो',
                    dbml: 'DBML पत्ता लाग्यो',
                    metadata_json: 'मेटाडेटा JSON पत्ता लाग्यो',
                    diagram_json: 'डायग्राम JSON पत्ता लाग्यो',
                    invalid_diagram_json: 'अवैध डायाग्राम JSON',
                    sql_ambiguous_title: 'SQL पत्ता लाग्यो',
                    sql_ambiguous_description: 'डाटाबेस पहिचान गर्न सकिएन।',
                    clickhouse_unsupported: 'ClickHouse SQL पत्ता लाग्यो',
                    unsupported: 'असमर्थित ढाँचा',
                },
                project: {
                    frameworks: {
                        laravel: 'Laravel',
                        prisma: 'Prisma',
                        drizzle: 'Drizzle',
                        rails: 'Rails',
                        entity_framework_core: 'Entity Framework Core',
                        django: 'Django',
                    },
                    analyzing_project: 'परियोजना अभिलेख विश्लेषण गरिँदैछ…',
                    detected: '{{framework}} परियोजना पत्ता लाग्यो',
                    migrations_found_one: '{{count}} माइग्रेसन भेटियो',
                    migrations_found_other: '{{count}} माइग्रेसन भेटिए',
                    schema_files_found_one: '{{count}} स्किमा फाइल भेटियो',
                    schema_files_found_other: '{{count}} स्किमा फाइल भेटिए',
                    model_snapshots_found_one:
                        '{{count}} मोडेल स्न्यापसट भेटियो',
                    model_snapshots_found_other:
                        '{{count}} मोडेल स्न्यापसट भेटिए',
                    sql_migrations_found_one: '{{count}} SQL माइग्रेसन भेटियो',
                    sql_migrations_found_other: '{{count}} SQL माइग्रेसन भेटिए',
                    migrations_button_one: '{{count}} माइग्रेसन भेटियो',
                    migrations_button_other: '{{count}} माइग्रेसन भेटिए',
                    schema_files_button_one: '{{count}} स्किमा फाइल भेटियो',
                    schema_files_button_other: '{{count}} स्किमा फाइल भेटिए',
                    model_snapshots_button_one:
                        '{{count}} मोडेल स्न्यापसट भेटियो',
                    model_snapshots_button_other:
                        '{{count}} मोडेल स्न्यापसट भेटिए',
                    sql_migrations_button_one: '{{count}} SQL माइग्रेसन भेटियो',
                    sql_migrations_button_other:
                        '{{count}} SQL माइग्रेसन भेटिए',
                    multiple_projects_title: 'धेरै डाटाबेस स्किमा पत्ता लाग्यो',
                    multiple_projects_description:
                        'यो अभिलेखमा एकभन्दा बढी समर्थित डाटाबेस परियोजना छन्। कुन आयात गर्ने छान्नुहोस्।',
                    multiple_database_groups_title:
                        'धेरै डाटाबेस स्किमा फेला पर्यो',
                    multiple_database_groups_description:
                        'यो परियोजनामा धेरै डाटाबेस स्किमा छन्। आयात गर्न एउटा छान्नुहोस्।',
                    choose_database_group: 'डाटाबेस स्किमा छान्नुहोस्',
                    group_recommended_aria: '{{label}} सिफारिस गरिएको',
                    group_recommended_tooltip: 'सिफारिस गरिएको स्किमा',
                    choose_project: 'परियोजना छान्नुहोस्',
                    unsupported_project: 'असमर्थित परियोजना अभिलेख',
                    unsupported_project_description:
                        'यो अभिलेखमा Laravel, Prisma, Drizzle, Rails, Entity Framework Core वा Django डाटाबेस परियोजना फेला परेन।',
                    project_root: 'परियोजना रूट: {{path}}',
                    sign_in_to_import_framework:
                        'आयात उपलब्ध भएपछि {{framework}} परियोजना आयात गर्न साइन इन गर्नुहोस्।',
                    remote_processing_notice:
                        'आयात उपलब्ध भएपछि स्किमा-सम्बन्धित फाइल मात्र प्रशोधन हुनेछ।',
                    remote_processing_scope:
                        'पूरा अभिलेख वा असम्बन्धित स्रोत फाइल कहिल्यै अपलोड हुँदैन।',
                    remote_processing_security:
                        'विश्लेषण स्थिर छ र अपलोड गरिएको कोड चलाउँदैन।',
                },
                errors: {
                    unreadable_file: 'छानिएको फाइल पढ्न सकिएन।',
                    malformed_json: 'JSON सामग्री पार्स गर्न सकिएन।',
                    unsupported: 'स्किमा आयातका लागि यो ढाँचा समर्थित छैन।',
                    diagram_json:
                        'डायग्राम JSON डायग्राम फाइल विकल्पबाट आयात गर्न सकिन्छ।',
                    clickhouse_unsupported:
                        'ClickHouse का लागि SQL DDL आयात समर्थित छैन। DBML प्रयोग गर्नुहोस् वा अवस्थित डाटाबेसबाट आयात गर्नुहोस्।',
                    file_too_large: 'छानिएको फाइल 5 MB भन्दा ठूलो छ।',
                    archive_too_large:
                        'छानिएको परियोजना अभिलेख 50 MB भन्दा ठूलो छ।',
                    archive_invalid: 'छानिएको फाइल मान्य परियोजना अभिलेख होइन।',
                    unsupported_file_extension:
                        'मात्र .sql, .dbml, .json र .zip परियोजना अभिलेख समर्थित छ।',
                    import_failed:
                        'स्किमा आयात गर्न सकिएन। सामग्री जाँच गरेर फेरि प्रयास गर्नुहोस्।',
                    invalid_diagram_json:
                        'डायाग्राम JSON अमान्य छ। फाइल जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।',
                    invalid_diagram_json_hint:
                        'फाइल जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।',
                    project_import: {
                        unauthenticated:
                            'यो प्रोजेक्ट फ्रेमवर्क आयात गर्न साइन इन गर्नुहोस्।',
                        parser_unavailable:
                            'यो प्रोजेक्ट फ्रेमवर्क अहिले आयात गर्न सकिँदैन। पछि फेरि प्रयास गर्नुहोस्।',
                        unsafe_path: 'प्रोजेक्ट बन्डलको फाइल बाटो अनुमत छैन।',
                        duplicate_path:
                            'यो प्रोजेक्ट बन्डलमा दोहोरिएका फाइल बाटोहरू छन्।',
                        disallowed_file:
                            'छानिएको फ्रेमवर्कका लागि बन्डलमा अनुमति नभएको फाइल छ।',
                        missing_evidence:
                            'छानिएको फ्रेमवर्कका लागि बन्डलमा पर्याप्त स्किमा फाइलहरू छैनन्।',
                        bundle_too_many_files:
                            'प्रोजेक्ट बन्डलमा धेरै फाइलहरू छन्।',
                        bundle_file_too_large: 'बन्डलको एक फाइल धेरै ठूलो छ।',
                        bundle_total_too_large:
                            'प्रोजेक्ट बन्डल जम्मा धेरै ठूलो छ।',
                        parse_failed:
                            'प्रोजेक्ट स्किमा विश्लेषण गर्न सकिएन। अभिलेख जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।',
                        network_failure:
                            'प्रोजेक्ट आयात अनुरोध पूरा हुन सकेन। जडान जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।',
                        remote_failure:
                            'प्रोजेक्ट आयात सेवाले अप्रत्याशित त्रुटि फर्कायो। पछि फेरि प्रयास गर्नुहोस्।',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS निर्देशन',
                    title: 'निर्देशन',
                    step_1: 'टुल्स > विकल्प > क्वेरी परिणाम > SQL सर्भरमा जानुहोस्।',
                    step_2: 'तपाईं "नतिजा ग्रिड" प्रयोग गरिरहेको छ भने, गैर-XML डाटाका लागि अधिकतम वर्णहरू प्राप्त गर्नका लागि परिणामहरू परिवर्तन गर्नुहोस् (९९९९९९९ मा सेट गर्नुहोस्)।',
                },
            },

            cancel: 'रद्द गर्नुहोस्',
            back: 'फर्क',
            empty_diagram: 'खाली डाटाबेस',
            continue: 'जारी राख्नुहोस्',
            import: 'आयात गर्नुहोस्',
        },

        share_diagram_dialog: {
            title: 'डायाग्राम साझा गर्नुहोस्',
            description:
                'सम्पादक वा दर्शक पहुँचसह सहकारीहरूलाई निमन्त्रणा गर्नुहोस्। उनीहरूसँग पहिले नै FoxalDB खाता हुनुपर्छ।',
            share_button: 'साझा गर्नुहोस्',
            empty_members: 'अहिलेसम्म कुनै सहकारी छैन।',
            remove: 'हटाउनुहोस्',
            roles: {
                owner: 'मालिक',
                editor: 'सम्पादक',
                viewer: 'दर्शक',
            },
            add_member: {
                title: 'सहकारी थप्नुहोस्',
                email_label: 'इमेल',
                email_placeholder: 'इमेल ठेगाना',
                add: 'थप्नुहोस्',
                adding: 'थपिँदै…',
                cancel: 'रद्द गर्नुहोस्',
                success: 'सेयरिङ अद्यावधिक भयो।',
                helper: 'पहिले नै FoxalDB खाता भएकाहरूले तुरुन्त पहुँच पाउँछन्। नभए यो इमेलका लागि निमन्त्रणा बन्छ। भूमिकाहरू सेयरिङ प्यानलबाट बदल्न सकिन्छ।',
            },
            invitations: {
                heading: 'बाँकी निमन्त्रणाहरू',
                pending: 'बाँकी',
                expired: 'म्याद सकियो',
                expires: '{{date}} मा म्याद सकिन्छ',
                resend: 'फेरि पठाउनुहोस्',
                resending: 'फेरि पठाइँदै…',
                renewed: 'निमन्त्रणा नवीकरण भयो।',
                revoke: 'निमन्त्रणा रद्द गर्नुहोस्',
                role_failed: 'निमन्त्रणाको भूमिका बदल्न सकिएन।',
                resend_failed: 'निमन्त्रणा नवीकरण गर्न सकिएन।',
                resend_limited: 'यो निमन्त्रणा फेरि पठाउनु अघि पर्खनुहोस्।',
                revoke_failed: 'निमन्त्रणा रद्द गर्न सकिएन।',
                load_failed: 'निमन्त्रणाहरू लोड गर्न सकिएन।',
            },
            errors: {
                load_failed: 'सहकारीहरू लोड गर्न सकिएन।',
                add_failed: 'सहकारी थप्न सकिएन।',
                role_failed: 'सहकर्मीको भूमिका परिवर्तन गर्न सकिएन।',
                remove_failed: 'सहकर्मी हटाउन सकिएन।',
            },
        },

        diagram_invitation: {
            title: 'रेखाचित्र निमन्त्रणा',
            loading: 'निमन्त्रणा लोड हुँदैछ…',
            invited_by: 'निमन्त्रणा गर्ने',
            diagram: 'रेखाचित्र',
            role: 'भूमिका',
            sent_to: 'पठाइएको',
            expires: 'म्याद',
            create_account: 'खाता बनाउनुहोस्',
            sign_in: 'साइन इन',
            back: 'पछाडि',
            wrong_account:
                'यो निमन्त्रणा {{invitedEmail}} लाई पठाइएको हो। तपाईं {{currentEmail}} का रूपमा साइन इन हुनुहुन्छ।',
            switch_account: 'साइन आउट गरेर खाता बदल्नुहोस्',
            accept: 'निमन्त्रणा स्वीकार गर्नुहोस्',
            accepting: 'स्वीकार गर्दै…',
            accepted: 'यो निमन्त्रणा पहिले नै स्वीकार भइसकेको छ।',
            open_diagram: 'रेखाचित्र खोल्नुहोस्',
            expired: 'यो निमन्त्रणाको म्याद सकियो।',
            revoked: 'यो निमन्त्रणा रद्द गरियो।',
            invalid: 'यो निमन्त्रणा लिंक मान्य छैन।',
            retry: 'फेरि प्रयास गर्नुहोस्',
            generic_error: 'केही गडबड भयो। फेरि प्रयास गर्नुहोस्।',
        },

        diagram_role: {
            owner: 'मालिक',
            editor: 'सम्पादक',
            viewer: 'दर्शक',
        },

        editor_role: {
            view_only: 'हेर्न मात्र',
        },

        open_diagram_dialog: {
            title: 'डायाग्राम खोल्नुहोस्',
            description: 'तलको सूचीबाट खोल्न डायाग्राम छान्नुहोस्।',
            tabs: {
                device: 'यो उपकरणमा',
                online: 'अनलाइन',
            },
            local_storage_indicator: {
                description: 'यो डायाग्राम यो ब्राउजरमा मात्र सुरक्षित छ।',
            },
            empty: {
                device: 'यो उपकरणमा कुनै डायाग्राम छैन।',
                online: 'कुनै अनलाइन डायाग्राम छैन।',
                online_role_filter:
                    'यो भूमिकाका लागि कुनै अनलाइन डायाग्राम छैन।',
            },
            role_filter: {
                all: 'सबै भूमिकाहरू',
                popover_title: 'भूमिका अनुसार फिल्टर',
                filter_button_aria: 'भूमिका फिल्टर खोल्नुहोस्',
                clear: 'फिल्टर हटाउनुहोस्',
            },
            guest_online_disabled:
                'आफ्ना अनलाइन डायाग्रामहरू पहुँच गर्न साइन इन गर्नुहोस्।',
            table_columns: {
                database: 'डाटाबेस',
                name: 'डायाग्राम',
                role: 'भूमिका',
                created_at: 'सिर्जना',
                last_modified: 'परिवर्तन',
                tables_count: 'तालिकाहरू',
                actions: 'कार्यहरू',
            },
            cancel: 'रद्द',
            open: 'खोल्नुहोस्',
            new_diagram: 'नयाँ डायाग्राम',
            put_online: {
                label: 'अनलाइन राख्नुहोस्',
                copy: 'प्रतिलिपि',
                move: 'सार्नुहोस्',
                sign_in_required: 'यो डायाग्राम अनलाइन राख्न साइन इन गर्नुहोस्',
            },
            errors: {
                put_online_failed: 'डायाग्राम अनलाइन राख्न सकिएन।',
                duplicate_failed: 'डायाग्राम प्रतिलिपि गर्न सकिएन।',
                copy_to_device_failed:
                    'डायाग्राम यो उपकरणमा प्रतिलिपि गर्न सकिएन।',
            },
            diagram_actions: {
                open: 'खोल्नुहोस्',
                duplicate: 'प्रतिलिपि',
                copy_to_device: 'यो उपकरणमा प्रतिलिपि गर्नुहोस्',
                delete: 'मेटाउनुहोस्',
            },
        },

        export_wizard: {
            filter: {
                back: 'पछाड्त',
                mode: {
                    none: 'कुनै फिल्टर छैन',
                    current: 'हालको फिल्टर',
                    custom: 'अनुकूलन फिल्टर',
                    saved: 'सुरक्षित फिल्टर',
                },
                trigger: {
                    none: 'निर्यात फिल्टर',
                    current: 'सम्पादकको हालको फिल्टर',
                    custom: 'अनुकूलन निर्यात फिल्टर',
                    saved: 'सुरक्षित फिल्टर: {{name}}',
                    saved_missing: 'सुरक्षित फिल्टर उपलब्ध छैन',
                },
                custom: {
                    use_draft: 'यो अनुकूलन फिल्टर प्रयोग गर्नुहोस्',
                },
                saved: {
                    search_placeholder: 'फिल्टर खोज्नुहोस्…',
                    search_aria: 'सुरक्षित फिल्टर खोज्नुहोस्',
                    empty: 'अहिलेसम्म कुनै सुरक्षित फिल्टर छैन।',
                    invalid: 'यो सुरक्षित फिल्टर यो डायग्रामका लागि अमान्य छ।',
                },
                block: {
                    custom_inactive:
                        'पूरा सर्त थप्नुहोस् वा अर्को फिल्टर मोड छान्नुहोस्।',
                    current_inactive:
                        'सम्पादक फिल्टर खाली छ। अर्को निर्यात फिल्टर छान्नुहोस्।',
                    saved_missing: 'यो सुरक्षित फिल्टर अब उपलब्ध छैन।',
                    saved_invalid: 'यो सुरक्षित फिल्टर लागू गर्न सकिँदैन।',
                    too_complex: 'यो फिल्टर निर्यातका लागि धेरै जटिल छ।',
                    invalid_references:
                        'यो फिल्टरले डायग्राममा हराएका वस्तुहरू सूचित गर्छ।',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        'यो निर्यातबाट {{count}} CHECK बाध्यता बाहिर राखियो',
                    trigger_aria_other:
                        'यो निर्यातबाट {{count}} CHECK बाध्यताहरू बाहिर राखिए',
                },
                tooltip: {
                    title_one: '{{count}} CHECK बाध्यता बाहिर राखियो',
                    title_other: '{{count}} CHECK बाध्यताहरू बाहिर राखिए',
                    excluded_field_one:
                        'यो बाध्यताले फिल्टरले बाहिर राखेको क्षेत्र प्रयोग गर्छ।',
                    excluded_field_other:
                        'यी बाध्यताहरूले फिल्टरले बाहिर राखेका क्षेत्रहरू प्रयोग गर्छन्।',
                    unverified_one:
                        'यो बाध्यताले प्रयोग गरेको क्षेत्र निश्चित रूपमा पहिचान गर्न सकिएन।',
                    unverified_other:
                        'यी बाध्यताहरूले प्रयोग गरेका क्षेत्रहरू निश्चित रूपमा पहिचान गर्न सकिएन।',
                    invalid_expression_one: 'यो बाध्यता प्रमाणित गर्न सकिएन।',
                    invalid_expression_other:
                        'यी बाध्यताहरू प्रमाणित गर्न सकिएन।',
                    local_policy:
                        'आंशिक तालिका निर्यातमा स्थानीय डायाग्रामका लागि CHECK विश्लेषण उपलब्ध छैन।',
                    service_unavailable:
                        'विश्लेषण सेवा अस्थायी रूपमा उपलब्ध छैन। अप्रमाणित बाध्यताहरू सावधानीका लागि बाहिर राखिए।',
                    unsupported_dialect:
                        'यो डाटाबेस उपभाषाका लागि CHECK विश्लेषण समर्थित छैन।',
                    resource_limit:
                        'डायाग्राम विश्लेषणका लागि धेरै ठूलो थियो। अप्रमाणित बाध्यताहरू बाहिर राखिए।',
                    show_details: 'विवरणका लागि क्लिक गर्नुहोस्।',
                },
                popover: {
                    title_one: 'बाहिर राखिएको CHECK बाध्यता ({{count}})',
                    title_other: 'बाहिर राखिएका CHECK बाध्यताहरू ({{count}})',
                    close_aria: 'CHECK बहिष्करण विवरण बन्द गर्नुहोस्',
                },
                detail: {
                    excluded_field_one:
                        'फिल्टरले बाहिर राखेको क्षेत्र: {{field}}',
                    excluded_fields_other:
                        'फिल्टरले बाहिर राखेका क्षेत्रहरू: {{fields}}',
                    excluded_field_unknown:
                        'यो बाध्यताले फिल्टरले बाहिर राखेका क्षेत्रहरू प्रयोग गर्छ।',
                    unverified: 'यो बाध्यताको निर्भरता निर्धारण गर्न सकिएन।',
                    invalid_expression: 'यो बाध्यता प्रमाणित गर्न सकिएन।',
                    unsupported_dialect:
                        'यो डाटाबेस उपभाषाका लागि CHECK विश्लेषण समर्थित छैन।',
                    analysis_unavailable:
                        'यो निर्यातका लागि यो बाध्यता प्रमाणित गर्न सकिएन।',
                    resource_limit:
                        'डायाग्रामले विश्लेषण सीमा नाघेकाले यो बाध्यता विश्लेषण गर्न सकिएन।',
                },
            },
            title: 'निर्यात',
            description: 'आफ्नो डायाग्राम निर्यात गर्न ढाँचा छान्नुहोस्।',
            back: 'पछाडि',
            export: 'निर्यात',
            generated_files: {
                close_preview: 'पूर्वावलोकन बन्द गर्नुहोस्',
                close_preview_aria: 'फाइल पूर्वावलोकन बन्द गर्नुहोस्',
            },
            sql: {
                target_step: {
                    title: 'SQL निर्यात',
                    description:
                        'तपाईंको {{database}} डायग्रामका लागि लक्ष्य डाटाबेस छान्नुहोस्।',
                    source_label: 'स्रोत डाटाबेस: {{database}}',
                    same_dialect_description:
                        '{{database}} DDL को रूपमा निर्यात',
                    cross_dialect_description:
                        '{{source}} बाट {{target}} मा रूपान्तरण',
                },
                unsupported_source: {
                    title: '{{database}} को लागि SQL निर्यात उपलब्ध छैन',
                    description:
                        'FoxalDB मा यो डाटाबेस प्रकारका लागि निश्चित SQL निर्यात समर्थित छैन।',
                },
                preview_step: {
                    title: 'SQL पूर्वावलोकन',
                    description:
                        'उत्पन्न गरिएको {{database}} स्क्रिप्ट समीक्षा गर्नुहोस्।',
                    target_label: 'लक्ष्य: {{database}}',
                    generating: '{{database}} SQL उत्पन्न हुँदैछ...',
                    download: 'SQL डाउनलोड',
                    error: 'SQL उत्पन्न गर्न सकिएन। कृपया पुनः प्रयास गर्नुहोस्।',
                    empty: 'हालको डायग्रामका लागि कुनै SQL उत्पन्न भएन।',
                },
            },
            sections: {
                database: 'डाटाबेस',
                framework: 'फ्रेमवर्क',
                portable: 'स्किमा',
                visual: 'भिजुअल',
            },
            targets: {
                unsupported_framework:
                    '{{framework}} निर्यात डायाग्रामको डाटाबेस व्यवस्थापन प्रणालीसँग मिल्दो छैन',
                sql: {
                    title: 'SQL',
                    description: 'हालको डायाग्रामको लागि डाटाबेस DDL स्क्रिप्ट',
                    description_generic: 'डाटाबेस DDL स्क्रिप्ट',
                },
                dbml: {
                    title: 'DBML',
                    description: 'पोर्टेबल DBML स्किमा फाइल',
                    coming_soon:
                        'फाइल निर्यात चाँडै आउँदैछ। साइड प्यानलमा DBML हेर्नुहोस् र कपी गर्नुहोस्।',
                },
                framework: {
                    coming_soon:
                        'भविष्यको निर्यात माइलस्टोनका लागि योजना गरिएको।',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'पोर्टेबल FoxalDB डायाग्राम फाइल',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel माइग्रेसन ZIP अभिलेख',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma स्किमा निर्यात',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core निर्यात',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails स्किमा निर्यात',
                },
                django: {
                    title: 'Django',
                    description:
                        'Django 6.1 सिधै एकीकरण गर्न मिल्ने एप निर्यात',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 स्किमा प्याकेज निर्यात',
                },
                png: {
                    title: 'PNG',
                    description: 'रास्टर छवि',
                },
                jpg: {
                    title: 'JPG',
                    description: 'रास्टर छवि',
                },
                svg: {
                    title: 'SVG',
                    description: 'रेखाचित्रको SVG स्न्यापसट',
                },
            },
            dbml: {
                preview_step: {
                    description:
                        'उत्पन्न गरिएको DBML स्किमा समीक्षा गर्नुहोस्।',
                    generating: 'DBML उत्पन्न हुँदैछ...',
                    download: 'DBML डाउनलोड',
                    error: 'DBML उत्पन्न गर्न सकिएन। कृपया पुनः प्रयास गर्नुहोस्।',
                    empty: 'हालको डायग्रामका लागि कुनै DBML उत्पन्न भएन।',
                },
            },
            json: {
                download_step: {
                    description:
                        'यो डायग्रामको पोर्टेबल प्रतिलिपि निर्यात गर्नुहोस्।',
                    explanation:
                        'पूरा डायग्राम निर्यात हुन्छ। यो फाइल आयात गर्दा नयाँ डायग्राम बन्छ; हालको डायग्राम अधिलेखन हुँदैन।',
                    filename_label: 'फाइलनाम: {{filename}}',
                    download: 'JSON डाउनलोड',
                    loading: 'JSON पूर्वावलोकन लोड हुँदैछ...',
                    empty: 'हालको निर्यात फिल्टरसँग कुनै तालिका वा दृश्य मेल खाँदैन।',
                },
            },
            visual: {
                preview: {
                    title: 'पूर्वावलोकन',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'हालको निर्यात फिल्टरसँग कुनै तालिका वा दृश्य मेल खाँदैन।',
                },
                options_step: {
                    description:
                        'यो {{format}} तस्बिर कसरी निर्यात गर्ने छान्नुहोस्।',
                    explanation:
                        'प्रत्यक्ष पूर्वावलोकनसह फिल्टर गरिएको रेखाचित्रको तस्बिर निर्यात गर्नुहोस्।',
                    show_views: 'दृश्यहरू देखाउनुहोस्',
                    show_views_description:
                        'निर्यात फिल्टर पार गर्ने डाटाबेस दृश्यहरू समावेश गर्नुहोस्।',
                    show_areas: 'क्षेत्रहरू देखाउनुहोस्',
                    show_areas_description:
                        'समूहबद्ध तालिकाहरू वरिपरि क्षेत्र फ्रेम कोर्नुहोस्। क्षेत्र लुकाउँदा तालिकाहरू सारिँदैनन्।',
                    show_notes: 'नोटहरू देखाउनुहोस्',
                    show_notes_description:
                        'निर्यात गरिएको तस्बिरमा रेखाचित्रका नोटहरू समावेश गर्नुहोस्।',

                    filename_label: 'फाइलनाम: {{filename}}',
                    extent_label: 'निर्यात क्षेत्र',
                    extent_diagram: 'पूरा रेखाचित्र',
                    extent_diagram_description:
                        'हालको दृश्य बाहिरका तालिका सहित अहिले रेंडर भएको पूरा रेखाचित्र समावेश गर्नुहोस्।',
                    extent_viewport: 'हालको दृश्य',
                    extent_viewport_description:
                        'क्यानभासमा अहिले देखिएको मात्र निर्यात गर्नुहोस्।',
                    scale_label: 'स्केल',
                    scale_description:
                        'निर्यात रिजोल्युसन गुणा गर्नुहोस्।\n2x ले पिक्सेलमा चौडाइ र उचाइ दोब्बर बनाउँछ।',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'पृष्ठभूमि ढाँचा समावेश गर्नुहोस्',
                    pattern_description:
                        'पृष्ठभूमिमा हल्का ग्रिड ढाँचा थप्नुहोस्।',
                    transparent: 'पारदर्शी पृष्ठभूमि',
                    transparent_description:
                        'ठोस पृष्ठभूमि रङ बिना PNG निर्यात गर्नुहोस्।',
                    svg_limitation:
                        'यो SVG ब्राउजरका लागि रेखाचित्रको स्न्यापसट हो,\nपूर्ण रूपमा सम्पादन गर्न मिल्ने भेक्टर फाइल होइन।',
                    svg_limitation_aria: 'SVG निर्यात सीमाहरूको बारेमा',
                    export: 'निर्यात',
                    generating: 'तस्बिर बनाइँदैछ...',
                    error: 'तस्बिर निर्यात गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
                    error_canvas: 'निर्यात गर्न रेखाचित्र क्यानभास फेला परेन।',
                    error_too_large:
                        'यो रेखाचित्र {{scale}} मा निर्यात गर्न धेरै ठूलो छ। स्केल घटाउनुहोस् वा हालको दृश्य निर्यात गर्नुहोस्।',
                    error_empty: 'क्यानभासमा निर्यात गर्ने केही छैन।',
                },
            },
            prisma: {
                unsupported_database:
                    'हालको डाटाबेस प्रकारका लागि Prisma निर्यात उपलब्ध छैन।',
                version_step: {
                    title: 'Prisma संस्करण',
                    description:
                        'तपाईंको schema.prisma निर्यातका लागि Prisma मुख्य संस्करण छान्नुहोस्।',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'सिफारिस गरिएको',
                    prisma_6: 'Prisma 6',
                    continue: 'जारी राख्नुहोस्',
                },
                preview_step: {
                    description: 'उत्पन्न Prisma स्किमा समीक्षा गर्नुहोस्।',
                    generating: 'Prisma स्किमा उत्पन्न गर्दै...',
                    download: 'schema.prisma डाउनलोड गर्नुहोस्',
                    generation_error:
                        'Prisma स्किमा उत्पन्न गर्न सकिएन। फेरि प्रयास गर्नुहोस्।',
                    empty: 'हालको डायाग्रामका लागि कुनै Prisma स्किमा उत्पन्न भएन।',
                    limitations: 'सीमाहरू',
                    errors: {
                        unsupported_database:
                            'यो डाटाबेस प्रकारका लागि Prisma निर्यात समर्थित छैन।',
                        empty_diagram:
                            'डायाग्राममा निर्यात गर्न मिल्ने तालिकाहरू छैनन्।',
                        invalid_primary_key:
                            'एउटा तालिकाको प्राथमिक कुञ्जी कन्फिगरेसन अमान्य छ।',
                        unsupported_structural_field:
                            'प्राथमिक वा बाह्य कुञ्जीले असमर्थित फिल्ड प्रकार प्रयोग गरेको छ।',
                        invalid_enum: 'enum परिभाषा निर्यात गर्न सकिएन।',
                    },
                    notes: {
                        view_skipped:
                            'डाटाबेस भ्यूहरू Prisma स्किमामा निर्यात हुँदैनन्।',
                        schema_namespace_unsupported:
                            'यो निर्यातमा तालिका स्किमा/नेमस्पेस म्याप गरिँदैन।',
                        unsupported_field_omitted:
                            'केही असमर्थित फिल्डहरू हटाइयो।',
                        unsupported_default_omitted:
                            'केही असमर्थित पूर्वनिर्धारित मानहरू हटाइयो।',
                        unsupported_index_omitted: 'केही सूचकहरू हटाइयो।',
                        relation_skipped: 'एउटा सम्बन्ध निर्यात गर्न सकिएन।',
                        relation_degraded:
                            'एउटा सम्बन्ध कम शुद्धतामा निर्यात भयो।',
                        composite_fk_unsupported:
                            'संयुक्त बाह्य कुञ्जीहरू समर्थित छैनन्।',
                        many_to_many_label_only:
                            'जोड तालिका बिनाका धेरै-देखि-धेरै सम्बन्धहरू लेबल मात्र निर्यात हुन्छन्।',
                        set_null_omitted:
                            'असमर्थित ठाउँमा ON DELETE SET NULL हटाइयो।',
                        enum_skipped: 'enum निर्यात गर्न सकिएन।',
                        composite_type_skipped:
                            'संयुक्त प्रकार निर्यात गर्न सकिएन।',
                    },
                    notes_grouped: {
                        schema_namespace_unsupported:
                            'Table schemas/namespaces are not mapped in this export. ({{count}} tables)',
                        relation_skipped:
                            'Some relationships could not be exported. ({{count}})',
                        relation_degraded:
                            'Some relationships were exported with reduced fidelity. ({{count}})',
                        composite_fk_unsupported:
                            'Composite foreign keys are not supported. ({{count}})',
                        many_to_many_label_only:
                            'Many-to-many relationships without a join table are exported as label-only. ({{count}})',
                        set_null_omitted:
                            'ON DELETE SET NULL was omitted where unsupported. ({{count}})',
                        view_skipped:
                            'Database views are not exported to Prisma schemas. ({{count}})',
                        unsupported_field_omitted:
                            'Some unsupported fields were omitted. ({{count}})',
                        unsupported_default_omitted:
                            'Some unsupported default values were omitted. ({{count}})',
                        unsupported_index_omitted:
                            'Some indexes were omitted. ({{count}})',
                        enum_skipped:
                            'Some enums could not be exported. ({{count}})',
                        composite_type_skipped:
                            'Some composite types could not be exported. ({{count}})',
                        with_count: '{{message}} ({{count}})',
                    },
                },
            },
            ef_core: {
                unsupported_database:
                    'हालको डाटाबेस प्रकारका लागि EF Core निर्यात उपलब्ध छैन।',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'यो EF Core निर्यात बारे',
                    export_info:
                        'यो निर्यात EF Core 10 (.NET 10) मोडेल प्रोजेक्ट सिर्जना गर्छ।\nमाइग्रेसन समावेश छैन।\nनिर्यात गरिएको प्रोजेक्टबाट EF Core CLI बाट स्थानीय रूपमा सिर्जना गर्नुहोस्।',
                    explanation:
                        'EF Core 10 (.NET 10) मोडेल परियोजना निर्यात गर्नुहोस्। डाटाबेस प्रदायक हालको रेखाचित्रबाट अनुमान गरिन्छ। माइग्रेसनहरू उत्पन्न हुँदैनन्; तपाईं निर्यात गरिएको परियोजनाबाट तिनीहरूलाई स्थानीय रूपमा बनाउन सक्नुहुन्छ।',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'प्रदायक: {{provider}}',
                    migrations_not_generated:
                        'यो निर्यातमा माइग्रेसन समावेश छैनन्। EF Core CLI बाट स्थानीय रूपमा माइग्रेसन बनाउन उत्पन्न परियोजना प्रयोग गर्नुहोस्।',
                    namespace: 'नेमस्पेस',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'उत्पन्न परियोजनाको मूल C# नेमस्पेस।\nसर्भरलाई रेखाचित्रको नामबाट छान्न दिन खाली छोड्नुहोस्।',
                    namespace_help_aria: 'नेमस्पेस मद्दत',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext वर्गको नाम।\nAppDbContext प्रयोग गर्न खाली छोड्नुहोस्।',
                    db_context_help_aria: 'DbContext मद्दत',
                    export: 'निर्यात गर्नुहोस्',
                    generating: 'EF Core परियोजना उत्पन्न हुँदैछ...',
                    error_rate_limited:
                        'धेरै निर्यात अनुरोधहरू। कृपया केही समय पर्खेर फेरि प्रयास गर्नुहोस्।',
                    error_unexpected:
                        'EF Core परियोजना निर्यात गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
                    error_semantic: 'EF Core परियोजना उत्पन्न गर्न सकिएन।',
                    error_unauthenticated:
                        'EF Core परियोजना निर्यात गर्न तपाईं साइन इन हुनुपर्छ।',

                    errors: {
                        empty_diagram:
                            'डायाग्राममा निर्यात गर्न मिल्ने तालिकाहरू छैनन्।',
                    },
                },
                result_step: {
                    description:
                        'सिर्जना गरिएको EF Core प्रोजेक्ट समीक्षा गर्नुहोस्।',
                    success: 'EF Core परियोजना उत्पन्न भयो।',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'प्रदायक: {{provider}}',
                    generated_files: 'उत्पन्न फाइलहरू ({{count}})',
                    notes: 'टिप्पणीहरू',
                    download_zip: 'ZIP डाउनलोड गर्नुहोस्',
                    error_unsafe_path:
                        'निर्यातमा असुरक्षित फाइल पथ छ र डाउनलोड गरिएन।',
                    error_empty_files: 'निर्यातमा कुनै फाइल समावेश थिएन।',
                },
            },
            rails: {
                unsupported_database:
                    'हालको डाटाबेस प्रकारका लागि Rails निर्यात उपलब्ध छैन।',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'यो Rails निर्यातको बारेमा',
                    export_info:
                        'यो निर्यात Rails 8.1 का लागि हालको स्किमाको आधार हो, पुनःनिर्माण गरिएको माइग्रेसन इतिहास होइन। जनरेट गरिएको README अनुसार यसलाई नयाँ वा विद्यमान Rails एपमा लागू गर्नुहोस्।',
                    explanation:
                        'यो निर्यात Rails 8.1 का लागि हालको स्किमाको आधार हो, पुनःनिर्माण गरिएको माइग्रेसन इतिहास होइन। जनरेट गरिएको README अनुसार यसलाई नयाँ वा विद्यमान Rails एपमा लागू गर्नुहोस्।',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'प्रदायक: {{provider}}',
                    generating: 'Rails प्याकेज जनरेट हुँदैछ...',
                    success: 'Rails 8.1 प्याकेज जनरेट भयो।',
                    generated_files: 'जनरेट गरिएका फाइलहरू ({{count}})',
                    notes_heading: 'टिप्पणीहरू',
                    notes: railsExportNoteMessages,
                    download_zip: 'ZIP डाउनलोड गर्नुहोस्',
                    retry: 'पुनः प्रयास गर्नुहोस्',
                    error_semantic: 'Rails प्याकेज जनरेट गर्न सकिएन।',
                    error_unauthenticated:
                        'Rails प्याकेज निर्यात गर्न साइन इन गर्नुपर्छ।',
                    error_invalid_request:
                        'डायाग्राम निर्यात गर्न सकिएन। यो अमान्य वा धेरै ठूलो हुन सक्छ।',
                    error_rate_limited:
                        'धेरै निर्यात अनुरोधहरू। कृपया केही समय पर्खेर फेरि प्रयास गर्नुहोस्।',
                    error_unexpected:
                        'Rails प्याकेज निर्यात गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
                    error_unsafe_path:
                        'निर्यातमा असुरक्षित फाइल पथ छ र डाउनलोड गरिएन।',
                    error_empty_files: 'निर्यातमा कुनै फाइल समावेश थिएन।',
                    error_invalid_package:
                        'जनरेट गरिएको प्याकेज अमान्य छ र डाउनलोड गरिएन।',

                    errors: {
                        empty_diagram:
                            'डायाग्राममा निर्यात गर्न मिल्ने तालिकाहरू छैनन्।',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django निर्यातले हाल PostgreSQL, MySQL, MariaDB र SQLite लाई समर्थन गर्छ।',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'यो Django निर्यातको बारेमा',
                    export_info:
                        'यो निर्यात सिधै एकीकरण गर्न मिल्ने Django एप (`foxaldb_models`) हो। 0001_initial.py हालको schema को प्रारम्भिक migration हो, पुनर्निर्मित Django migration history होइन। Django 6.1.3 विरुद्ध runtime validation ले SQLite, PostgreSQL, MySQL र MariaDB समेट गर्छ।',
                    explanation:
                        'यो निर्यात सिधै एकीकरण गर्न मिल्ने Django एप (`foxaldb_models`) हो। 0001_initial.py हालको schema को प्रारम्भिक migration हो, पुनर्निर्मित Django migration history होइन। Django 6.1.3 विरुद्ध runtime validation ले SQLite, PostgreSQL, MySQL र MariaDB समेट गर्छ।',
                    django_version: 'Django {{version}}',
                    provider_label: 'प्रदायक: {{provider}}',
                    package_type:
                        'प्याकेज: सिधै एकीकरण गर्न मिल्ने Django एप (`foxaldb_models`)',
                    generating: 'Django प्याकेज जनरेट हुँदैछ…',
                    success: 'Django 6.1 प्याकेज जनरेट भयो।',
                    generated_files: 'जनरेट गरिएका फाइलहरू ({{count}})',
                    notes_heading: 'टिप्पणीहरू',
                    warnings_heading: 'चेतावनीहरू ({{count}})',
                    adaptations_heading_one: 'प्राविधिक अनुकूलन',
                    adaptations_heading_other:
                        'प्राविधिक अनुकूलनहरू ({{count}})',
                    path_label: 'पथ: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'ZIP डाउनलोड गर्नुहोस्',
                    retry: 'पुनः प्रयास गर्नुहोस्',
                    error_semantic: 'Django प्याकेज जनरेट गर्न सकिएन।',
                    error_unauthenticated:
                        'Django प्याकेज निर्यात गर्न साइन इन गर्नुपर्छ।',
                    error_invalid_request:
                        'डायाग्राम निर्यात गर्न सकिएन। यो अमान्य वा धेरै ठूलो हुन सक्छ।',
                    error_rate_limited:
                        'धेरै निर्यात अनुरोधहरू। केही पर्खनुहोस् र पुनः प्रयास गर्नुहोस्।',
                    error_unexpected:
                        'सर्भरमा Django निर्यात असफल भयो। कृपया फेरि प्रयास गर्नुहोस्।',
                    error_network:
                        'सर्भरमा पुग्न सकिएन। आफ्नो जडान जाँच गरी फेरि प्रयास गर्नुहोस्।',
                    error_unsafe_path:
                        'निर्यातमा असुरक्षित फाइल path छ र डाउनलोड गरिएन।',
                    error_empty_files: 'निर्यातमा कुनै फाइल समावेश थिएन।',
                    error_invalid_package:
                        'जनरेट गरिएको प्याकेज अमान्य छ र डाउनलोड गरिएन।',
                    errors: {
                        unsupported_database:
                            'यो डाटाबेस प्रकारका लागि Django निर्यात उपलब्ध छैन।',
                        empty_diagram:
                            'डायाग्राममा निर्यात योग्य तालिकाहरू छैनन्।',
                        unsupported_structural_field:
                            '«{{path}}» मा primary-key field Django मा represent गर्न सकिँदैन।',
                        mysql_catalog_collision:
                            '«{{path}}» का लागि catalog हटाएपछि MySQL catalogs collide हुन्छन्।',
                        mariadb_catalog_collision:
                            '«{{path}}» का लागि catalog हटाएपछि MariaDB catalogs collide हुन्छन्।',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle निर्यात हाल PostgreSQL, MySQL, MariaDB र SQLite ला समर्थन गर्छ।',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'यो Drizzle निर्यातको बारेमा',
                    export_info:
                        'यो निर्यात Drizzle स्किमा प्याकेज हो। schema.ts सत्यको स्रोत हो। drizzle.config.ts क्रेडेन्शियल-रहित छ (dialect, स्किमा पथ र आउटपुट डाइरेक्टरी मात्र)। SQL माइग्रेसन इतिहास पुनर्निर्माण हुँदैन। drizzle-kit रनटाइम प्रमाणीकरणले SQLite, PostgreSQL, MySQL र MariaDB समेट गर्छ।',
                    explanation:
                        'यो निर्यात Drizzle स्किमा प्याकेज हो। schema.ts सत्यको स्रोत हो। drizzle.config.ts क्रेडेन्शियल-रहित छ (dialect, स्किमा पथ र आउटपुट डाइरेक्टरी मात्र)। SQL माइग्रेसन इतिहास पुनर्निर्माण हुँदैन। drizzle-kit रनटाइम प्रमाणीकरणले SQLite, PostgreSQL, MySQL र MariaDB समेट गर्छ।',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'प्रदायक: {{provider}}',
                    package_type:
                        'प्याकेज: Drizzle स्किमा (schema.ts + drizzle.config.ts)',
                    generating: 'Drizzle प्याकेज जनरेट हुँदैछ…',
                    success: 'Drizzle प्याकेज जनरेट भयो।',
                    generated_files: 'जनरेट गरिएका फाइलहरू ({{count}})',
                    notes_heading: 'टिप्पणीहरू',
                    warnings_heading: 'चेतावनीहरू ({{count}})',
                    adaptations_heading_one: 'प्राविधिक अनुकूलन',
                    adaptations_heading_other:
                        'प्राविधिक अनुकूलनहरू ({{count}})',
                    path_label: 'पथ: {{path}}',
                    unknown_note:
                        'थप निर्यात टिप्पणी फर्कियो र त्यसलाई स्थानीयकरण गर्न सकिएन।',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'ZIP डाउनलोड गर्नुहोस्',
                    retry: 'पुनः प्रयास गर्नुहोस्',
                    error_semantic: 'Drizzle प्याकेज जनरेट गर्न सकिएन।',
                    error_unauthenticated:
                        'Drizzle प्याकेज निर्यात गर्न साइन इन आवश्यक छ।',
                    error_invalid_request:
                        'चित्र निर्यात गर्न सकिएन। यो अमान्य वा धेरै ठूलो हुन सक्छ।',
                    error_rate_limited:
                        'धेरै निर्यात अनुरोधहरू। केही क्षण पर्खेर फेरि प्रयास गर्नुहोस्।',
                    error_unexpected:
                        'सर्भरमा Drizzle निर्यात असफल भयो। कृपया फेरि प्रयास गर्नुहोस्।',
                    error_network:
                        'सर्भरमा पुग्न सकिएन। जडान जाँचेर फेरि प्रयास गर्नुहोस्।',
                    error_unsafe_path:
                        'निर्यातमा असुरक्षित फाइल पथ छ र डाउनलोड भएन।',
                    error_empty_files: 'निर्यातमा कुनै फाइल थिएन।',
                    error_invalid_package:
                        'उत्पन्न प्याकेज अमान्य छ र डाउनलोड भएन।',
                    errors: {
                        unsupported_database:
                            'यो डाटाबेस प्रकारका लागि Drizzle निर्यात उपलब्ध छैन।',
                        empty_diagram: 'चित्रमा निर्यातयोग्य तालिका छैनन्।',
                        unsupported_structural_field:
                            '«{{path}}» मा प्राथमिक-कुञ्जी वा संरचनात्मक फिल्ड Drizzle मा देखाउन सकिँदैन।',
                        mysql_catalog_collision:
                            'धेरै MySQL catalog मा एउटै भौतिक तालिका «{{path}}» छ र तिनीहरूलाई एउटा Drizzle MySQL स्किमामा सुरक्षित रूपमा समतल गर्न सकिँदैन।',
                        mariadb_catalog_collision:
                            'धेरै MariaDB catalog मा एउटै भौतिक तालिका «{{path}}» छ र तिनीहरूलाई एउटा Drizzle MariaDB स्किमामा सुरक्षित रूपमा समतल गर्न सकिँदैन।',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Laravel माइग्रेसन कसरी निर्यात गर्ने चयन गर्नुहोस्।',
                    explanation:
                        'हालको रेखाचित्रबाट Laravel माइग्रेसन फाइलहरूको ZIP बनाउनुहोस्।',
                    filename_label: 'फाइल नाम: {{filename}}',
                    laravel_version: 'Laravel संस्करण',
                    version_recommended: 'सिफारिस गरिएको',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy संस्करण',
                    legacy_warning_description:
                        'यो Laravel संस्करणले अब सुरक्षा सुधार प्राप्त गर्दैन। माइग्रेसन संरचना जाँच गरिन्छ, तर यस संस्करणमा कार्यान्वयन अब स्वचालित रूपमा परीक्षण गरिँदैन।',
                    include_indexes: 'तालिका अनुक्रमणिका समावेश गर्नुहोस्',
                    include_indexes_description:
                        'स्पष्ट तालिका अनुक्रमणिका परिभाषाहरू निर्यात गर्नुहोस्।\nफिल्ड-स्तरका युनिक बाध्यता सधैं समावेश हुन्छन्।',
                    include_foreign_keys: 'विदेशी कुञ्जीहरू समावेश गर्नुहोस्',
                    include_foreign_keys_description:
                        'विदेशी कुञ्जीका लागि छुट्टै माइग्रेसन फाइलहरू निर्यात गर्नुहोस्।',
                    export: 'निर्यात गर्नुहोस्',
                    generating: 'Laravel माइग्रेसन बनाइँदैछ...',
                    error: 'Laravel माइग्रेसन निर्यात गर्न सकिएन। फेरि प्रयास गर्नुहोस्।',
                    error_unauthenticated:
                        'Laravel माइग्रेसन निर्यात गर्न साइन इन गर्नुपर्छ।',
                    error_forbidden: 'यो रेखाचित्र निर्यात गर्ने अनुमति छैन।',
                    error_not_found: 'यो रेखाचित्र फेला परेन।',
                    error_empty:
                        'यो रेखाचित्रमा निर्यात गर्न मिल्ने तालिका छैनन्।',
                    error_invalid:
                        'रेखाचित्र निर्यात गर्न सकिएन। स्किमा जाँच गरी फेरि प्रयास गर्नुहोस्।',
                    error_network:
                        'सर्भरमा पुग्न सकिएन। जडान जाँच गरी फेरि प्रयास गर्नुहोस्।',
                },
            },
        },

        export_dialog: {
            title: 'निर्यात',
            description: 'आफ्नो डायग्राम निर्यात गर्न ढाँचा छान्नुहोस्।',
            schema_code_section: 'स्किमा / कोड',
            visual_section: 'दृश्य',
            sql: {
                title: 'SQL',
                description: 'हालको डायग्रामका लागि डाटाबेस DDL स्क्रिप्ट',
                description_generic: 'डाटाबेस DDL स्क्रिप्ट',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'फाइल निर्यात चाँडै आउँदैछ। साइडबारमा DBML हेर्नुहोस् र प्रतिलिपि गर्नुहोस्।',
            },
            diagram_json: {
                title: 'डायग्राम JSON',
                description: 'पोर्टेबल FoxalDB डायग्राम फाइल',
            },
            laravel_migrations: {
                title: 'Laravel माइग्रेसन',
                description: 'Laravel माइग्रेसन ZIP अभिलेख',
            },
            png: {
                title: 'PNG',
                description: 'रास्टर छवि',
            },
            jpg: {
                title: 'JPG',
                description: 'रास्टर छवि',
            },
            svg: {
                title: 'SVG',
                description: 'भेक्टर छवि',
            },
        },

        export_sql_dialog: {
            title: 'SQL निर्यात गर्नुहोस्',
            description:
                'तलको विकल्पहरूबाट तपाईंको डायाग्राम स्कीम निर्यात गर्नुहोस्।',
            close: 'बन्द गर्नुहोस्',
            loading: {
                text: 'AI ले {{databaseType}} को लागि SQL उत्पन्न गर्दैछ...',
                description:
                    'आफ्नो नयाँ डायग्रामका लागि डाटाबेस प्रणाली छान्नुहोस्।',
            },
            error: {
                message:
                    'SQL स्क्रिप्ट उत्पन्न गर्नमा त्रुटि। कृपया पछि प्रयास गर्नुहोस् वा।.',
                description:
                    'तपाईंले OPENAI_TOKEN प्रयोग गर्न सक्नुहुन्छ, यहाँ <0>यहाँ</0> म्यानुअल हेर्नुहोस्।',
            },
        },

        create_relationship_dialog: {
            title: 'सम्बन्ध बनाउनुहोस्',
            primary_table: 'मुख्य तालिका',
            primary_field: 'मुख्य क्षेत्र',
            referenced_table: 'संदर्भित तालिका',
            referenced_field: 'संदर्भित क्षेत्र',
            primary_table_placeholder: 'तालिका चयन गर्नुहोस्',
            primary_field_placeholder: 'क्षेत्र चयन गर्नुहोस्',
            referenced_table_placeholder: 'तालिका चयन गर्नुहोस्',
            referenced_field_placeholder: 'क्षेत्र चयन गर्नुहोस्',
            no_tables_found: 'कुनै तालिकाहरू फेला परेनन्',
            no_fields_found: 'कुनै क्षेत्रहरू फेला परेनन्',
            create: 'बनाउनुहोस्',
            cancel: 'रद्द गर्नुहोस्',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'यो स्किमा {{detected}} जस्तो देखिन्छ, तर यो डायाग्राम {{selected}} हो।',
                    description: 'क्रस-डाटाबेस आयात अझै समर्थित छैन।',
                    cancel: 'रद्द गर्नुहोस्',
                },
                ambiguous: {
                    description:
                        'SQL बोली स्वचालित रूपमा पहिचान गर्न सकिएन। हालको {{selected}} डायाग्रामका लागि यो स्किमालाई कसरी बुझ्ने भनेर पुष्टि गर्नुहोस्।',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'स्कीम चयन गर्नुहोस्',
            description:
                'विभिन्न स्कीमहरू वर्तमानमा देखाइएको छन्। नयाँ तालिकाका लागि एक चयन गर्नुहोस्।',
            cancel: 'रद्द गर्नुहोस्',
            confirm: 'पुष्टि गर्नुहोस्',
        },

        update_table_schema_dialog: {
            title: 'स्कीम परिवर्तन गर्नुहोस्',
            description: 'तालिका "{{tableName}}" स्कीम अपडेट गर्नुहोस्',
            cancel: 'रद्द गर्नुहोस्',
            confirm: 'परिवर्तन गर्नुहोस्',
        },

        create_table_schema_dialog: {
            title: 'नयाँ स्कीम सिर्जना गर्नुहोस्',
            description:
                'अहिलेसम्म कुनै स्कीम अस्तित्वमा छैन। आफ्ना तालिकाहरू व्यवस्थित गर्न आफ्नो पहिलो स्कीम सिर्जना गर्नुहोस्।',
            create: 'सिर्जना गर्नुहोस्',
            cancel: 'रद्द गर्नुहोस्',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'यो डायाग्राम खोल्न सकिएन। जडान जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।',
                load_local_failed:
                    'यो उपकरणमा डायाग्राम लोड गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
                load_remote_failed:
                    'तपाईंका अनलाइन डायाग्राम लोड गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
                session_restore_failed:
                    'तपाईंको सत्र पुनर्स्थापना गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।',
            },
            recovery: {
                retry: 'पुनः प्रयास गर्नुहोस्',
            },
        },
        export_diagram_dialog: {
            title: 'डायाग्राम निर्यात गर्नुहोस्',
            description: 'निर्यात गर्नका लागि निर्यात फरम्याट छान्नुहोस:',
            format_json: 'JSON',
            cancel: 'रद्द गर्नुहोस्',
            export: 'निर्यात गर्नुहोस्',
            error: {
                title: 'Error exporting diagram',
                description: 'केही गलत भयो। कृपया पुनः प्रयास गर्नुहोस्।',
            },
        },

        import_diagram_dialog: {
            title: 'डायग्राम पुनर्स्थापना',
            description:
                'डायग्राम ब्याकअप JSON फाइल अपलोड गर्नुहोस्। यसले नयाँ डायग्राम बनाउँछ; खुला डायग्राम प्रतिस्थापन वा मर्ज गर्दैन।',
            cancel: 'रद्द गर्नुहोस्',
            import: 'पुनर्स्थापना',
            error: {
                title: 'डायग्राम पुनर्स्थापना गर्न सकिएन',
                description: '.',
            },
        },
        // TODO: Translate
        import_dbml_dialog: {
            example_title: 'Import Example DBML',
            title: 'Import DBML',
            description: 'Import a database schema from DBML format.',
            import: 'Import',
            cancel: 'Cancel',
            skip_and_empty: 'Skip & Empty',
            show_example: 'Show Example',
            error: {
                title: 'Error',
                description: 'Failed to parse DBML. Please check the syntax.',
            },
        },

        relationship_type: {
            one_to_one: 'एक देखि एक',
            one_to_many: 'एक देखि धेरै',
            many_to_one: 'धेरै देखि एक',
            many_to_many: 'धेरै देखि धेरै',
        },

        canvas_context_menu: {
            new_table: 'नयाँ तालिका',
            new_view: 'नयाँ भ्यू',
            new_relationship: 'नयाँ सम्बन्ध',
            // TODO: Translate
            new_area: 'नयाँ क्षेत्र',
            new_note: 'नयाँ नोट',
        },

        table_node_context_menu: {
            edit_table: 'तालिका सम्पादन गर्नुहोस्',
            duplicate_table: 'तालिका प्रतिलिपि गर्नुहोस्',
            delete_table: 'तालिका हटाउनुहोस्',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'क्षेत्रमा सार्नुहोस्',
            no_area: 'कुनै क्षेत्र छैन',
        },

        snap_to_grid_tooltip: 'ग्रिडमा स्न्याप गर्नुहोस् ({{key}} थिच्नुहोस)',

        editing_conflict: {
            one: '{{name}} ले यो पनि सम्पादन गर्दै हुनुहुन्छ।',
            two: '{{name1}} र {{name2}} ले यो पनि सम्पादन गर्दै हुनुहुन्छ।',
            many: '{{name}} र थप {{count}} जनाले यो पनि सम्पादन गर्दै हुनुहुन्छ।',
            fallback_name: 'सहकर्मी',
            last_writer_wins:
                'परिवर्तनहरू लक छैनन्। अन्तिम सुरक्षित सम्पादनले जित्छ।',
        },

        tool_tips: {
            double_click_to_edit: 'सम्पादन गर्नका लागि डबल क्लिक गर्नुहोस्',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'आफ्ना डाटाबेस रेखाचित्र डिजाइन गर्नुहोस्, हेर्नुहोस् र साझा गर्नुहोस्।',
                support:
                    'सिधै ब्राउजरमा सुरु गर्नुहोस्, वा अनलाइन सुरक्षित राख्न र सहकार्य गर्न साइन इन गर्नुहोस्।',
                guest_note:
                    'खाता बिना तपाईंका रेखाचित्र यसै ब्राउजरमा रहन्छन्।',
                online_diagram: 'यो अनलाइन रेखाचित्र खोल्न साइन इन गर्नुहोस्।',
            },
            dialog: {
                account_title: 'खाता',
                login_title: 'FoxalDB मा साइन इन गर्नुहोस्',
                register_title: 'FoxalDB खाता सिर्जना गर्नुहोस्',
                account_description: 'आफ्नो हालको सत्र व्यवस्थापन गर्नुहोस्।',
                login_description:
                    'थप डायाग्रामहरू बचत गर्न र सिङ्क गर्न साइन इन गर्नुहोस्।',
                register_description:
                    'थप डायाग्रामहरू बचत गर्न खाता सिर्जना गर्नुहोस्।',
                checking_session: 'सत्र जाँच गर्दै...',
                continue_without_account: 'खाता बिना जारी राख्नुहोस्',
                back: 'पछाडि',
            },
            login: {
                title: 'लग इन',
                email_label: 'इमेल',
                password_label: 'पासवर्ड',
                submit: 'साइन इन गर्नुहोस्',
                submitting: 'साइन इन गर्दै...',
                switch_to_register: 'दर्ता',
                forgot_password: 'पासवर्ड बिर्सनुभयो?',
                no_account: 'खाता छैन?',
            },
            password_visibility: {
                show: 'पासवर्ड देखाउनुहोस्',
                hide: 'पासवर्ड लुकाउनुहोस्',
            },
            register: {
                title: 'दर्ता',
                first_name_label: 'पहिलो नाम',
                last_name_label: 'थर',
                email_label: 'इमेल',
                password_label: 'पासवर्ड',
                password_confirmation_label: 'पासवर्ड पुष्टि गर्नुहोस्',
                submit: 'खाता सिर्जना गर्नुहोस्',
                submitting: 'खाता सिर्जना गर्दै...',
                switch_to_login: 'लग इन',
                already_have_account: 'पहिले नै खाता छ?',
                accept_terms:
                    'म <terms>प्रयोगका सर्तहरू</terms> स्वीकार गर्छु र मैले <privacy>गोपनीयता नीति</privacy> पढेको पुष्टि गर्छु।',
                accept_terms_required:
                    'खाता बनाउन प्रयोगका सर्तहरू स्वीकार गर्नुहोस्।',
            },
            account: {
                signed_in_as: 'यस रूपमा साइन इन',
                logout: 'लग आउट',
                back_to_editor: 'सम्पादकमा फर्कनुहोस्',
            },
            settings: {
                title: 'प्रयोगकर्ता सेटिङहरू',
                description:
                    'आफ्नो व्यक्तिगत जानकारी र पासवर्ड अद्यावधिक गर्नुहोस्।',
                change_password_heading: 'पासवर्ड परिवर्तन गर्नुहोस्',
                current_password_label: 'हालको पासवर्ड',
                new_password_label: 'नयाँ पासवर्ड',
                password_confirmation_label: 'नयाँ पासवर्ड पुष्टि गर्नुहोस्',
                first_name_label: 'नाम',
                last_name_label: 'थर',
                email_label: 'इमेल ठेगाना',
                email_change_password_hint:
                    'इमेल ठेगाना बदल्न हालको पासवर्ड लेख्नुहोस्। नयाँ ठेगाना प्रमाणित गर्नुपर्छ।',
                email_change_success_description:
                    'इमेल ठेगाना अद्यावधिक भयो। प्रमाणित इमेल चाहिने सुविधा प्रयोग गर्नुअघि नयाँ ठेगाना प्रमाणित गर्नुहोस्।',
                submit: 'परिवर्तन सुरक्षित गर्नुहोस्',
                submitting: 'सुरक्षित गर्दै...',
                success_title: 'प्रोफाइल अद्यावधिक भयो',
                success_description: 'तपाईंको प्रोफाइल सुरक्षित गरियो।',
                diagram_creation: {
                    heading: 'नयाँ डायाग्राम',
                    description:
                        'साइन इन गरेर डायाग्राम बनाउँदा FoxalDB ले पूर्वनिर्धारित बचत स्थान प्रयोग गर्न वा हरेक पटक सोध्न सक्छ.',
                    ask_each_time: 'हरेक पटक सोध्नुहोस्',
                    prefer_device: 'पूर्वनिर्धारित: यो उपकरण (ब्राउजर)',
                    prefer_online: 'पूर्वनिर्धारित: मेरो FoxalDB खाता (अनलाइन)',
                    saving: 'प्राथमिकता बचत गर्दै…',
                    reset_success_title: 'प्राथमिकता अद्यावधिक भयो',
                    reset_success_description:
                        'अर्को पटक डायाग्राम बनाउँदा कहाँ बचत गर्ने सोधिनेछ.',
                    save_error_title: 'प्राथमिकता बचत गर्न सकिएन',
                    save_error_description:
                        'प्राथमिकता अद्यावधिक गर्न सकिएन। फेरि प्रयास गर्नुहोस्.',
                },
                danger_zone: {
                    title: 'खतरा क्षेत्र',
                    description:
                        'पहुँच तुरुन्तै बन्द हुन्छ। अनलाइन खाताको डेटा 90 दिनसम्म पुनर्स्थापना गर्न सकिन्छ। त्यसपछि यो स्थायी रूपमा मेटिन्छ।',
                    device_warning:
                        'यो उपकरणमा मात्र राखिएका रेखाचित्रहरू FoxalDB खाता बन्द गर्दा मेटिँदैनन्।',
                    delete_account: 'खाता मेटाउनुहोस्',
                    confirm_title: 'खाता मेटाउनुहोस्',
                    confirm_description:
                        'तपाईंको पहुँच तुरुन्तै समाप्त हुन्छ। यो खाता र योग्य अनलाइन रेखाचित्रहरू 90 दिनसम्म पुनर्स्थापना गर्न सकिन्छ। त्यसपछि खाता स्थायी रूपमा मेटिन्छ। यो उपकरणमा मात्र राखिएका रेखाचित्रहरू यो ब्राउजरमै रहन्छन्।',
                    current_password_label: 'हालको पासवर्ड',
                    current_password_invalid: 'हालको पासवर्ड गलत छ।',
                    submit: 'खाता मेटाउनुहोस्',
                    submitting: 'खाता मेटिँदै छ...',
                    failure: 'खाता मेटाउन सकिएन। फेरि प्रयास गर्नुहोस्।',
                },
            },
            account_recovery: {
                recoverable_description:
                    'यो ठेगाना हालै मेटिएको खातासँग जोडिएको छ।',
                recoverable_until:
                    'यो खाता {{date}} सम्म पुनर्स्थापना गर्न सकिन्छ।',
                restore_action: 'मेरो खाता पुनर्स्थापना गर्नुहोस्',
                requesting: 'पठाइँदै छ...',
                instructions_sent:
                    'यदि यो खाता पुनर्स्थापना गर्न मिल्छ भने, हामीले यो इमेल ठेगानामा निर्देशन पठाएका छौं।',
                unavailable: 'यो ठेगानाले खाता बनाउन मिल्दैन।',
                request_error:
                    'पुनर्स्थापना निर्देशन पठाउन सकिएन। फेरि प्रयास गर्नुहोस्।',
                page_title: 'FoxalDB — खाता पुनर्स्थापना',
                confirm_title: 'आफ्नो खाता पुनर्स्थापना गर्नुहोस्',
                confirm_description:
                    'पुनर्स्थापनाले खाता फेरि सक्रिय गर्छ र योग्य अनलाइन रेखाचित्रहरू फर्काउँछ। त्यसपछि पनि तपाईंले साइन इन गर्नुपर्छ।',
                restoring: 'पुनर्स्थापना हुँदै छ...',
                restored_title: 'तपाईंको खाता पुनर्स्थापना भयो।',
                restored_description:
                    'जारी राख्न आफ्नो हालको पासवर्डले साइन इन गर्नुहोस्।',
                sign_in: 'साइन इन',
                invalid_title:
                    'यो पुनर्स्थापना लिंक अमान्य छ वा म्याद सकिएको छ।',
                invalid_description:
                    'दर्ता पृष्ठबाट नयाँ पुनर्स्थापना इमेल माग्नुहोस्।',
            },
            nav: {
                sign_in: 'साइन इन',
                logout: 'लग आउट',
                loading: '...',
                user_menu: 'खाता',
                settings: 'सेटिङहरू',
                change_language: 'भाषा',
            },
            pages: {
                login_title: 'FoxalDB — लग इन',
                register_title: 'FoxalDB — दर्ता',
                checking_session: 'सत्र जाँच गर्दै…',
            },
            verify: {
                page_title: 'FoxalDB — इमेल प्रमाणित गर्नुहोस्',
                title: 'आफ्नो इमेल प्रमाणित गर्नुहोस्',
                description:
                    'FoxalDB का अनलाइन सुविधा प्रयोग गर्नुअघि इमेल ठेगाना पुष्टि गर्नुहोस्। फेरि पठाउन वा लग आउट गर्न तपाईं साइन इन रहनुहुन्छ।',
                email_label: 'इमेल',
                resend: 'इमेल फेरि पठाउनुहोस्',
                sending: 'पठाउँदै…',
                sent: 'प्रमाणीकरण इमेल पठाइयो।',
                resend_failure:
                    'प्रमाणीकरण इमेल पठाउन सकिएन। फेरि प्रयास गर्नुहोस्।',
                cooldown: '{{seconds}} सेकेन्डपछि फेरि पठाउन सकिन्छ।',
                verified_title: 'इमेल प्रमाणित भयो',
                verified_description:
                    'तपाईंको इमेल प्रमाणित भयो। अब FoxalDB का अनलाइन सुविधा प्रयोग गर्न सक्नुहुन्छ।',
                verified_continue: 'जारी राख्नुहोस्',
                invalid_title: 'प्रमाणीकरण लिंक अमान्य',
                invalid_description:
                    'यो लिंक अमान्य छ वा म्याद सकियो। साइन इन हुनुहुन्छ भने नयाँ इमेल माग्नुहोस्।',
                sign_in: 'साइन इन',
                logout: 'लग आउट',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — पासवर्ड बिर्सनुभयो',
                    title: 'पासवर्ड बिर्सनुभयो?',
                    description:
                        'आफ्नो FoxalDB खाताको इमेल प्रविष्ट गर्नुहोस्। खाता भएमा रिसेट लिङ्क पठाउँछौं।',
                    email_label: 'इमेल',
                    send: 'लिङ्क पठाउनुहोस्',
                    sending: 'पठाइँदै छ…',
                    sent: 'यो इमेलका लागि खाता भएमा रिसेट लिङ्क पठाइएको छ।',
                    back_to_sign_in: 'साइन इनमा फर्कनुहोस्',
                },
                reset: {
                    page_title: 'FoxalDB — पासवर्ड रिसेट',
                    title: 'पासवर्ड रिसेट गर्नुहोस्',
                    email_label: 'इमेल',
                    password_label: 'नयाँ पासवर्ड',
                    password_confirmation_label: 'नयाँ पासवर्ड पुष्टि',
                    submit: 'पासवर्ड रिसेट',
                    submitting: 'रिसेट हुँदै…',
                    success_title: 'पासवर्ड अद्यावधिक भयो',
                    success_description:
                        'पासवर्ड रिसेट भयो। नयाँ पासवर्डले साइन इन गर्नुहोस्।',
                    invalid_title: 'लिङ्क अमान्य',
                    invalid_description:
                        'रिसेट लिङ्क अमान्य वा म्याद सकियो। जारी राख्न नयाँ लिङ्क माग्नुहोस्।',
                    sign_in: 'साइन इन',
                },
                errors: {
                    rate_limit: 'धेरै अनुरोध। पर्खेर पुनः प्रयास गर्नुहोस्।',
                    server: 'अनुरोध पूरा भएन। पुनः प्रयास गर्नुहोस्।',
                },
            },
            errors: {
                first_name_required: 'पहिलो नाम आवश्यक छ।',
                last_name_required: 'थर आवश्यक छ।',
                generic: 'केही गलत भयो।',
            },
        },

        dbml: {
            ref_format: {
                label: 'सन्दर्भ शैली',
                inline: 'इनलाइन रेफ',
                standard: 'मानक रेफ',
                show_inline: 'इनलाइन रेफ देखाउनुहोस्',
                show_standard: 'मानक रेफ देखाउनुहोस्',
                hint: 'निर्यात गरिएको DBML मा सम्बन्ध कसरी लेखिने छान्नुहोस्।',
            },
        },

        merge_wizard: {
            title: 'मर्ज',
            description: 'तुलना गर्ने स्रोत',
            source_label: 'स्रोत',
            source_hint: 'ढाँचा स्वतः पहिचान हुन्छ।',
            choose_file: 'फाइल आयात गर्नुहोस्',
            change_file_aria: 'छानिएको फाइल: {{name}}। अर्को फाइल छान्नुहोस्।',
            analyzing: 'स्रोत पहिचान हुँदैछ…',
            detection: {
                unsupported_description: 'मर्जका लागि यो ढाँचा समर्थित छैन।',
            },
            compare: 'तुलना गर्नुहोस्',
            comparing: 'तुलना हुँदैछ…',
            cancel: 'रद्द गर्नुहोस्',
            applying: 'लागू गर्दै…',
            applied: 'मर्ज लागू भयो',
            unavailable: 'मर्ज सुरक्षित रेखाचित्रका लागि उपलब्ध छ।',
            include_deletions: {
                label: 'मेटाउने प्रस्ताव गर्नुहोस्',
                description:
                    'तुलना गरिएको स्रोतमा नभएका तत्वहरू रेखाचित्रबाट हटाउने प्रस्ताव गर्नुहोस्।',
                warning:
                    'आंशिक स्रोतले आफूमा नभएका तत्व मेटाउन प्रस्ताव गर्न सक्छ।',
                warning_info_aria: 'आंशिक स्रोतमा मेटाउने बारे जानकारी',
            },
            errors: {
                unable_to_detect: 'यो स्रोत चिन्न सकिएन।',
                unsupported_source: 'यो स्रोत समर्थित छैन।',
                unsupported_file_extension: 'यो फाइल प्रकार समर्थित छैन।',
                malformed_source: 'यो स्रोत पढ्न सकिएन।',
                invalid_diagram_json:
                    'डायाग्राम JSON अमान्य छ। फाइल जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।',
                malformed_archive: 'यो अभिलेख पढ्न सकिएन।',
                unreadable_file: 'छानिएको फाइल पढ्न सकिएन।',
                file_too_large: 'यो फाइल धेरै ठूलो छ।',
                malformed_diagram: 'यो स्रोत तुलना गर्न सकिएन।',
                database_type_mismatch:
                    'यो स्रोत रेखाचित्रको डाटाबेससँग मिल्दैन।',
                payload_too_large: 'तुलना धेरै ठूलो छ।',
                analysis_failed: 'तुलना असफल भयो।',
                rate_limit: 'धेरै तुलना। केही बेरपछि फेरि प्रयास गर्नुहोस्।',
                unauthenticated: 'तुलना गर्न साइन इन गर्नुहोस्।',
                forbidden: 'तपाईं यो रेखाचित्र तुलना गर्न सक्नुहुन्न।',
                unexpected: 'तुलना असफल भयो।',
                autosave_failed: 'तुलनाअघि रेखाचित्र सुरक्षित गर्न सकिएन।',
                stale_comparison: 'रेखाचित्र बदलियो। फेरि तुलना गर्नुहोस्।',
                incomplete_selection:
                    'यो तुलना पुरानो भयो। फेरि तुलना गर्नुहोस्।',
                project_unreadable: 'यो परियोजना पढ्न सकिएन।',
                invalid_resolution: 'जारी राख्न मान्य विकल्प छान्नुहोस्।',
            },
            apply_errors: {
                malformed_diagram: 'मर्ज लागू गर्न सकिएन।',
                database_type_mismatch:
                    'यो स्रोत रेखाचित्रको डाटाबेससँग मेल खाँदैन।',
                payload_too_large: 'मर्ज धेरै ठूलो छ।',
                unsupported_source: 'यो स्रोत समर्थित छैन।',
                analysis_failed: 'मर्ज असफल भयो।',
                rate_limit:
                    'मर्जका प्रयास धेरै भए। केही बेरपछि फेरि प्रयास गर्नुहोस्।',
                unauthenticated: 'मर्ज गर्न साइन इन गर्नुहोस्।',
                forbidden: 'तपाईं यो रेखाचित्र मर्ज गर्न सक्नुहुन्न।',
                unexpected: 'मर्ज असफल भयो।',
            },
            preview: {
                canvas_aria: 'स्किमा मर्ज डायाग्राम पूर्वावलोकन',
            },
            result: {
                summary: 'मर्ज गर्नु अघि परिवर्तनहरू हेर्नुहोस्।',
                change_legend_aria: 'परिवर्तन प्रतीकको व्याख्या',
                change_legend_title: 'चिन्हहरू',
                operation_detail_aria: 'परिवर्तनको विवरण',
                changes: 'परिवर्तनहरू',
                preview: 'पूर्वावलोकन',
                no_differences: 'कुनै भिन्नता भेटिएन',
                done: 'सम्पन्न',
                views_not_compared:
                    'यो स्रोत ढाँचाले भ्यूहरू भरपर्दो रूपमा तुलना गर्न सक्दैन।',
                analysis_error: 'यो तुलना समीक्षा गर्न सकिएन।',
                empty_section: 'कुनै परिवर्तन छैन',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} गुण परिवर्तन भयो',
                properties_changed_other: '{{count}} गुण परिवर्तन भए',
                merge_one: '{{count}} परिवर्तन मर्ज गर्नुहोस्',
                merge_other: '{{count}} परिवर्तन मर्ज गर्नुहोस्',
                select_change: 'परिवर्तन छान्नुहोस्: {{description}}',
                select_all_section: '{{section}} का सबै परिवर्तन छान्नुहोस्',
                attribute_changed: '{{attribute}} परिवर्तन भयो',
                empty_value: 'कुनै होइन',
                sections: {
                    table: 'तालिका',
                    field: 'फिल्ड',
                    relationship: 'सम्बन्ध',
                    index: 'सूचकांक',
                    check: 'CHECK बाधाहरू',
                    view: 'भ्यू',
                },
                merge_disabled_empty:
                    'मर्ज गर्न कम्तीमा एउटा परिवर्तन छान्नुहोस्।',
                merge_disabled_conflict:
                    'मर्ज गर्नुअघि चयन गरिएको द्वन्द्व समाधान गर्नुहोस्।',
                merge_disabled_conflicts_one:
                    'मर्ज गर्नुअघि {{count}} द्वन्द्व समाधान गर्नुपर्छ।',
                merge_disabled_conflicts_other:
                    'मर्ज गर्नुअघि {{count}} द्वन्द्व समाधान गर्नुपर्छ।',
                section_conflict: 'यस श्रेणीमा समाधान गर्नुपर्ने द्वन्द्व छ।',
                pk_confirm_title: 'प्राथमिक कुञ्जी परिवर्तन पुष्टि गर्नुहोस्',
                pk_confirm_description:
                    'यो मर्जले संयुक्त प्राथमिक कुञ्जी घटाउँछ र तालिकाको uniqueness नियम बदल्न सक्छ।',
                pk_confirm_tables: 'प्रभावित तालिकाहरू: {{tables}}।',
                warnings: {
                    ambiguous_check_replacement:
                        'मेटाउने बन्द भएकाले विद्यमान CHECK बाधा रहन्छ। यो थप स्वतन्त्र भए मात्र छान्नुहोस्।',
                    ambiguous_index_replacement:
                        'मेटाउने बन्द भएकाले विद्यमान सूचकांक रहन्छ। यो थप स्वतन्त्र भए मात्र छान्नुहोस्।',
                    invalid_check:
                        'यो CHECK अभिव्यक्ति अमान्य छ र लागू गर्न सकिँदैन।',
                    unresolved_check:
                        'यो बाधाले प्रयोग गर्ने स्तम्भहरू निर्धारण गर्न सकिएन।',
                    check_resource_limit:
                        'यो CHECK अभिव्यक्ति विश्लेषण गर्न धेरै ठूलो छ र लागू गर्न सकिँदैन।',
                    surviving_check_requires_deletion:
                        'यो परिवर्तनका लागि CHECK बाधा हटाउनुपर्छ।',
                    surviving_check_blocks_field_change:
                        'बाँकी CHECK बाधा हटाउन नसकिने भएकाले यो परिवर्तन रोकिएको छ।',
                    unresolved_check_requires_deletion:
                        'यो परिवर्तनका लागि नखुलेको CHECK बाधा हटाउनुपर्छ।',
                    unresolved_check_blocks_field_change:
                        'नखुलेको CHECK बाधाको अनुकूलता प्रमाणित गर्न नसकिने भएकाले यो परिवर्तन रोकिएको छ।',
                    unresolved_check_conflicts_with_field_change:
                        'यो कार्य अर्को चयन गरिएको परिवर्तनसँग मिल्दैन।',
                    mutual_field_check:
                        'यी नयाँ फिल्ड जाँचहरू एकअर्कामा निर्भर छन् र दुवै छान्नुपर्छ।',
                    blocked_prerequisite:
                        'यो परिवर्तन रोकिएको कार्यमा निर्भर छ।',
                    composite_primary_key_reduction:
                        'यो परिवर्तनले संयुक्त प्राथमिक कुञ्जी घटाउँछ।',
                    composite_primary_key_change:
                        'यो परिवर्तनले संयुक्त प्राथमिक कुञ्जी बदल्छ।',
                    active_conflict:
                        'यो कार्य अर्को चयन गरिएको परिवर्तनसँग मिल्दैन।',
                    blocked: 'यो कार्य लागू गर्न सकिँदैन।',
                },
                change: {
                    add: 'थप्नुहोस्',
                    modify: 'परिवर्तन',
                    rename: 'नाम बदल्नुहोस्',
                    delete: 'हटाउनुहोस्',
                },
                action_description: {
                    add: '{{label}} थप्नुहोस्',
                    modify: '{{label}} परिवर्तन गर्नुहोस्',
                    rename: '{{from}} को नाम {{to}} बनाउनुहोस्',
                    delete: '{{label}} हटाउनुहोस्',
                },
                entity: {
                    table: 'तालिका {{name}}',
                    view: 'भ्यू {{name}}',
                },
                cardinality: {
                    one: 'एक',
                    many: 'धेरै',
                },
                attributes: {
                    type: 'प्रकार',
                    nullable: 'नल हुन सक्छ',
                    primaryKey: 'प्राथमिक कुञ्जी',
                    unique: 'अद्वितीय',
                    increment: 'स्वतः वृद्धि',
                    isArray: 'एरे',
                    length: 'लम्बाइ',
                    precision: 'शुद्धता',
                    scale: 'स्केल',
                    default: 'पूर्वनिर्धारित मान',
                    comment: 'टिप्पणी',
                    check: 'जाँच',
                    collation: 'कोलेसन',
                    name: 'नाम',
                    onDelete: 'हटाउँदा',
                    onUpdate: 'अद्यावधिक गर्दा',
                    sourceCardinality: 'स्रोत कार्डिनालिटी',
                    targetCardinality: 'लक्ष्य कार्डिनालिटी',
                    materialized: 'मटेरियलाइज्ड',
                    indexes: 'इन्डेक्स परिवर्तन भयो',
                    checks: 'जाँच परिवर्तन भयो',
                    dependencies: 'निर्भरता परिवर्तन भयो',
                    sourceFields: 'स्रोत फिल्ड परिवर्तन भयो',
                    targetFields: 'लक्ष्य फिल्ड परिवर्तन भयो',
                },
            },
        },

        legal: {
            nav: {
                label: 'कानुनी जानकारी',
                legal: 'कानुनी सूचना',
                privacy: 'गोपनीयता नीति',
                terms: 'प्रयोगका सर्तहरू',
                source: 'स्रोत कोड',
                home: 'गृहपृष्ठ',
            },
            last_updated: 'अन्तिम अद्यावधिक: {{date}}',
            pages: {
                legal_title: 'FoxalDB कानुनी सूचना',
                privacy_title: 'FoxalDB गोपनीयता नीति',
                terms_title: 'FoxalDB प्रयोगका सर्तहरू',
            },
        },

        language_select: {
            change_language: 'भाषा परिवर्तन गर्नुहोस्',
        },

        on: 'सक्रिय',
        off: 'निष्क्रिय',
    },
};

export const neMetadata: LanguageMetadata = {
    name: 'Nepali',
    nativeName: 'नेपाली',
    code: 'ne',
    countryCode: 'np',
};
