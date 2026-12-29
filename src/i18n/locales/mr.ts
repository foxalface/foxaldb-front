import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/mr';
import { djangoExportNoteMessages } from '../django-export-notes/mr';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/mr';

export const mr: LanguageTranslation = {
    translation: {
        validation: {
            required: 'आवश्यक',
            required_fields: 'कृपया आवश्यक फील्ड पूर्ण करा.',
            invalid_fields: 'काही फील्डकडे तुमचे लक्ष हवे आहे.',
            invalid_email: 'वैध ईमेल पत्ता टाका.',
            password_confirmation: 'पासवर्ड जुळत नाहीत.',
            invalid: 'हे फील्ड तपासा.',
            too_short: 'हे खूप छोटे आहे.',
            too_long: 'हे खूप मोठे आहे.',
            already_used: 'हे आधीच वापरात आहे.',
        },
        errors: {
            network: 'नेटवर्क समस्या. कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.',
            forbidden: 'हे करण्याची तुम्हाला परवानगी नाही.',
            not_found: 'आम्हाला ते सापडले नाही.',
            server: 'आमच्या बाजूने काहीतरी चुकले. पुन्हा प्रयत्न करा.',
            too_many_requests:
                'खूप जास्त विनंत्या. कृपया थांबा आणि पुन्हा प्रयत्न करा.',
            unauthenticated: 'पुढे जाण्यासाठी साइन इन करा.',
            session_expired: 'तुमचे सत्र संपले आहे. पुन्हा साइन इन करा.',
            invalid_credentials: 'ईमेल किंवा पासवर्ड चुकीचा आहे.',
            generic: 'काहीतरी चुकले. पुन्हा प्रयत्न करा.',
        },
        toast: {
            close: 'बंद करा',
        },
        canvas_toasts: {
            incompatible_fields_title: 'फील्ड प्रकार जुळत नाहीत',
            incompatible_fields_description:
                'संबंध फक्त जुळणाऱ्या फील्ड प्रकारांमध्ये तयार करता येतात',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML निर्यात अयशस्वी झाली',
            generate_failed_description: 'DBML तयार करता आले नाही.',
            empty_field_names:
                '{{tables}} मधील नाव नसलेली फील्ड DBML निर्यातीतून वगळली गेली.',
        },
        editor_sidebar: {
            tables: 'टेबल',
            refs: 'Refs',
            dependencies: 'अवलंबने',
            custom_types: 'कस्टम प्रकार',
            conversations: 'संभाषणे',
            conversations_unread_aria:
                'संभाषणांमध्ये {{count}} वाचले नसलेले संदेश',
            visuals: 'Visuals',
            activities: 'क्रियाकलाप',
            share: 'शेअर करा',
            tags: 'टॅग',
            filters: 'फिल्टर',
        },
        menu: {
            actions: {
                diagram: 'आकृती',
                new: 'नवीन...',
                open: 'उघडा...',
                save: 'जतन करा',
                import: 'डेटाबेस इम्पोर्ट करा',
                export: 'निर्यात करा...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQL एक्स्पोर्ट करा',
                export_as: 'म्हणून एक्स्पोर्ट करा',
                merge: 'विलीन करा...',
                delete_diagram: 'हटवा',
            },
            edit: {
                edit: 'संपादन करा',
                undo: 'पूर्ववत करा',
                redo: 'पुन्हा करा',
                clear: 'साफ करा',
            },
            view: {
                view: 'दृश्य',
                show_sidebar: 'साइडबार दाखवा',
                hide_sidebar: 'साइडबार लपवा',
                hide_cardinality: 'कार्डिनॅलिटी लपवा',
                show_cardinality: 'कार्डिनॅलिटी दाखवा',
                hide_field_attributes: 'फील्ड गुणधर्म लपवा',
                show_field_attributes: 'फील्ड गुणधर्म दाखवा',
                zoom_on_scroll: 'स्क्रोलवर झूम करा',
                show_views: 'डेटाबेस व्ह्यूज',
                theme: 'थीम',
                show_dependencies: 'डिपेंडेन्सि दाखवा',
                hide_dependencies: 'डिपेंडेन्सि लपवा',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'मदत',
                docs_website: 'दस्तऐवजीकरण',
                join_discord: 'आमच्या डिस्कॉर्डमध्ये सामील व्हा',
            },
        },

        delete_diagram_alert: {
            title: 'आरेख हटवा',
            description:
                'ही क्रिया पूर्ववत केली जाऊ शकत नाही. हे आरेख कायमचे हटवेल.',
            description_online:
                'हा आकृती हटवला जाईल आणि ९० दिवसांपर्यंत तो परत मिळवता येईल. त्यानंतर तो कायमचा हटवला जाईल.',
            cancel: 'रद्द करा',
            delete: 'हटवा',
            delete_failed: 'डायग्राम हटवता आले नाही.',
        },

        clear_diagram_alert: {
            title: 'आरेख साफ करा',
            description:
                'ही क्रिया पूर्ववत केली जाऊ शकत नाही. हे आरेखातील सर्व डेटा कायमचे हटवेल.',
            cancel: 'रद्द करा',
            clear: 'साफ करा',
        },

        diagram_save: {
            failed: 'आपले बदल जतन करता आले नाहीत.',
            duplicate_tag_name: 'या नावाचा टॅग आधीच आहे.',
            duplicate_saved_filter_name:
                'या नावाचा जतन केलेला फिल्टर आधीच आहे.',
            stale_saved_filter: 'दुसऱ्या कोणी हा जतन केलेला फिल्टर बदलला.',
            invalid_saved_filter: 'हा जतन केलेला फिल्टर अवैध आहे.',
        },

        diagram_access: {
            removed: {
                title: 'प्रवेश काढला',
                description: 'तुमच्याकडे या आरेखाचा आता प्रवेश नाही.',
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
            title: 'आरेख स्वयंचलित व्यवस्थित करा',
            description:
                'ही क्रिया आरेखातील सर्व टेबल्सची पुनर्रचना करेल. तुम्हाला पुढे जायचे आहे का?',
            reorder: 'स्वयंचलित व्यवस्थित करा',
            cancel: 'रद्द करा',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'कॉपी अयशस्वी',
                description: 'क्लिपबोर्ड समर्थित नाही',
            },
            failed: {
                title: 'कॉपी अयशस्वी',
                description: 'काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा.',
            },
        },

        theme: {
            system: 'सिस्टम',
            light: 'लाईट',
            dark: 'डार्क',
        },

        zoom: {
            on: 'चालू',
            off: 'बंद',
        },

        last_saved: 'शेवटचे जतन केले',
        saved: 'जतन केले',
        loading_diagram: 'आरेख लोड करत आहे...',
        deselect_all: 'सर्व निवड रद्द करा',
        select_all: 'सर्व निवडा',
        delete: 'हटवा',
        clear: 'साफ करा',
        show_more: 'अधिक दाखवा',
        show_less: 'कमी दाखवा',
        // TODO: Add translations
        copy_to_clipboard: 'Copy to Clipboard',
        // TODO: Add translations
        copied: 'Copied!',

        tags: {
            title: 'टॅग',
            assign: 'टॅग नियुक्त करा',
            search: 'टॅग शोधा',
            no_results: 'जुळणारे टॅग नाहीत',
            create_tag: 'टॅग तयार करा',
            open_tags_panel: 'टॅग पॅनेल उघडा',
            empty_state: {
                title: 'कोणतेही टॅग नाहीत',
                description:
                    'टॅग टेबल, व्ह्यू, फील्ड आणि संबंधांना लेबल करून आरेखा फिल्टर करण्यास मदत करतात.',
                search_description: 'दुसरा शोध शब्द वापरून पहा.',
            },
            create_dialog: {
                title: 'टॅग तयार करा',
                description: 'टॅग नावे आरेखात अद्वितीय असणे आवश्यक आहे.',
                cancel: 'रद्द करा',
                confirm_create: 'तयार करा',
                confirm_create_and_assign: 'तयार करा आणि नियुक्त करा',
                create_options: 'अधिक तयार पर्याय',
            },
        },
        side_panel: {
            view_all_options: 'सर्व पर्याय पहा...',
            search_placeholder: 'शोधा...',
            tags_section: {
                title: 'टॅग',
                add_tag: 'टॅग जोडा',
                search: 'टॅग शोधा',
                collapse: 'सर्व संकुचित करा',
                clear: 'फिल्टर साफ करा',
                no_results: 'तुमच्या शोधाशी जुळणारा टॅग नाही.',
                empty_state: {
                    title: 'कोणतेही टॅग नाहीत',
                    description:
                        'टॅग तक्ते, दृश्ये, फील्ड आणि संबंध चिन्हांकित करतात, जेणेकरून आकृती फिल्टर करता येते.',
                },
                name_placeholder: 'टॅगचे नाव',
                save_name: 'टॅगचे नाव जतन करा',
                empty_name: 'टॅगचे नाव लिहा.',
                name_too_long: 'टॅगची नावे कमाल २५५ अक्षरे असू शकतात.',
                duplicate_name: 'या नावाचा टॅग आधीच आहे.',
                actions: 'टॅग क्रिया',
                rename: 'टॅगचे नाव बदला',
                delete: 'टॅग हटवा',
                assignments: 'नियुक्त्या',
                assignment_count_one: '1 नियुक्ती',
                assignment_count_other: '{{count}} नियुक्त्या',
                unused: 'न वापरलेले',
                no_assignments: 'कोणतीही नियुक्ती नाही',
                remove_assignment: '{{name}} ची नियुक्ती काढा',
                locate: '{{name}} शोधा',
                hidden: '{{name}} सध्याच्या फिल्टरमुळे लपलेला आहे.',
                groups: {
                    tables: 'तक्ते',
                    views: 'दृश्ये',
                    fields: 'फील्ड',
                    relationships: 'संबंध',
                },
                delete_dialog: {
                    title: 'टॅग हटवा',
                    description:
                        '"{{name}}" टॅग {{count}} नियुक्त्यांसह हटवला जाईल. हा टॅग वापरणारे फिल्टर बदलू शकतात. तक्ते, दृश्ये, फील्ड आणि संबंध हटवले जात नाहीत.',
                    confirm: 'टॅग हटवा',
                    cancel: 'रद्द करा',
                },
            },
            filters_section: {
                title: 'फिल्टर',
                match_label: 'जुळणी',
                match: {
                    any: 'कोणतेही',
                    all: 'सर्व',
                    none: 'एकही नाही',
                    any_hint: 'निवडलेल्या टॅगपैकी किमान एक',
                    all_hint: 'निवडलेला प्रत्येक टॅग',
                    none_hint: 'निवडलेल्या टॅगपैकी एकही नाही',
                },
                summary: {
                    no_constraint: 'टॅग मर्यादा नाही',
                    selected: '{{count}} निवडले',
                },
                clear: 'साफ करा',
                empty: 'या आकृतीवर टॅग नाहीत',
                tabs: {
                    schemas: 'स्किमा',
                },
                areas: {
                    no_constraint: 'क्षेत्र मर्यादा नाही',
                    empty: 'या आकृतीत क्षेत्रे नाहीत',
                    color: 'क्षेत्राचा रंग',
                },
                schemas: {
                    no_constraint: 'स्किमा मर्यादा नाही',
                    empty: 'या आकृतीत स्किमा नाहीत',
                },
                query: {
                    empty: 'कोणतीही अट नाही',
                    empty_state: {
                        title: 'कोणतेही फिल्टर नाही',
                        description: 'सुरू करण्यासाठी अट किंवा गट जोडा',
                        add_condition: 'अट जोडा',
                        add_group: 'गट जोडा',
                    },
                    add: 'जोडा',
                    add_condition: 'अट',
                    add_group: 'गट',
                    delete_all: 'सर्व हटवा',
                    delete_condition: 'अट हटवा',
                    delete_group: 'गट हटवा',
                    remove: 'काढा',
                    status_active: 'सक्रिय अट',
                    status_incomplete: 'अपूर्ण अट लागू नाही',
                    collapse_group: 'गट कोलॅप्स करा',
                    expand_group: 'गट विस्तार करा',
                    group_incomplete_warning: 'या गटात अपूर्ण अट आहेत',

                    group_operator: 'गट ऑपरेटर',
                    views_hidden:
                        'व्ह्यू दृश्य मेनूने लपवले आहेत. हा फिल्टर व्ह्यू लक्ष्य करू शकतो, पण डेटाबेस व्ह्यूज सुरू होईपर्यंत ते कॅनव्हासवर दिसत नाहीत.',
                    too_complex:
                        'हा फिल्टर खूप गुंतागुंतीचा आहे. लागू करण्यापूर्वी तो सोपा करा.',
                    target: {
                        label: 'लक्ष्य',
                        table: 'तक्ता',
                        field: 'फील्ड',
                        relationship: 'संबंध',
                        view: 'व्ह्यू',
                    },
                    property: {
                        label: 'गुणधर्म',
                        tag: 'टॅग',
                        area: 'क्षेत्र',
                        schema: 'स्किमा',
                        name: 'नाव',
                    },
                    operator: {
                        label: 'ऑपरेटर',
                        is_any_of: 'यापैकी कोणतेही',
                        is_all_of: 'हे सर्व',
                        is_none_of: 'यापैकी कोणतेही नाही',
                        contains: 'समावेश',
                        does_not_contain: 'समावेश नाही',
                        starts_with: 'ने सुरू',
                        ends_with: 'ने संपत',
                        is: 'आहे',
                        is_not: 'नाही',
                    },
                    operator_group: {
                        and: 'आणि',
                        or: 'किंवा',
                    },
                    value: {
                        label: 'मूल्य',
                        tags: 'टॅग',
                        areas: 'क्षेत्रे',
                        schemas: 'स्किमा',
                        name_placeholder: 'नाव',
                        select: 'निवडा',
                        summary_more: '{{name}} +{{count}}',
                        none: 'मूल्ये निवडा',
                        selected: '{{count}} निवडले',
                        empty_options: 'निवडण्यासारखे काही नाही',
                    },
                },
                saved: {
                    tab_editor: 'संपादक',
                    tab_saved: 'जतन केलेले',
                    custom_filter: 'सानुकूल फिल्टर',
                    save: 'जतन करा',
                    save_as: 'असे जतन करा',
                    save_menu: 'आणखी जतन क्रिया',
                    saved_state: 'जतन केले',
                    unsaved_changes: 'न जतन केलेले बदल',
                    invalid: 'अवैध फिल्टर',
                    invalid_tooltip:
                        'हा जतन केलेला फिल्टर आता नसलेल्या गोष्टीचा संदर्भ देतो.',
                    missing_reference:
                        'ही अट आता नसलेल्या गोष्टीचा संदर्भ देते.',
                    definition_changed: 'सामायिक जतन केलेला फिल्टर बदलला आहे.',
                    detached:
                        'हा जतन केलेला फिल्टर हटवला गेला. तो नवीन फिल्टर म्हणून जतन करा.',
                    reload: 'पुन्हा लोड करा',
                    search_placeholder: 'फिल्टर शोधा...',
                    empty_title: 'जतन केलेले फिल्टर नाहीत',
                    empty_description:
                        'या आकृतीवर पुन्हा वापरण्यासाठी फिल्टर जतन करा.',
                    no_results: 'या शोधाशी जुळणारा जतन केलेला फिल्टर नाही.',
                    clear_search: 'साफ करा',
                    active: 'सक्रिय फिल्टर',
                    actions: '{{name}} साठी क्रिया',
                    duplicate: 'प्रत',
                    delete: 'हटवा',
                    delete_title: 'जतन केलेला फिल्टर हटवा',
                    delete_description:
                        'जतन केलेला फिल्टर "{{name}}" हटवला जाईल.',
                    cancel: 'रद्द करा',
                    name_label: 'फिल्टरचे नाव',
                    name_description: 'या जतन केलेल्या फिल्टरसाठी नाव निवडा.',
                    create_title: 'फिल्टर जतन करा',
                    save_as_title: 'असे जतन करा',
                    empty_name: 'नाव टाका.',
                    duplicate_name: 'या नावाचा जतन केलेला फिल्टर आधीच आहे.',
                    name_too_long: 'जास्तीत जास्त 255 वर्ण वापरा.',
                    unsaved_title: 'न जतन केलेले बदल',
                    unsaved_description:
                        'सध्याच्या फिल्टरमध्ये न जतन केलेले बदल आहेत.',
                    unsaved_confirm: 'पुढे चला',
                    unsaved_cancel: 'रद्द करा',
                },
            },
            tables_section: {
                tables: 'टेबल्स',
                add_table: 'टेबल जोडा',
                add_view: 'व्ह्यू जोडा',
                filter: 'फिल्टर',
                collapse: 'सर्व संकुचित करा',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'फील्ड्स',
                    nullable: 'नल करण्यायोग्य?',
                    primary_key: 'प्राथमिक की',
                    indexes: 'सूचकांक',
                    check_constraints: 'तपासणी निर्बंध',
                    comments: 'टिप्पण्या',
                    no_comments: 'कोणत्याही टिप्पणी नाहीत',
                    add_field: 'फील्ड जोडा',
                    add_index: 'सूचकांक जोडा',
                    add_check: 'तपासणी जोडा',
                    index_select_fields: 'फील्ड निवडा',
                    no_types_found: 'कोणतेही प्रकार सापडले नाहीत',
                    field_name: 'नाव',
                    field_type: 'प्रकार',
                    field_actions: {
                        menu_title: 'फील्ड पर्याय',
                        attributes: 'गुणधर्म',
                        title: 'फील्ड गुणधर्म',
                        open_discussion: 'संवाद उघडा',
                        unique: 'युनिक',
                        auto_increment: 'ऑटो इंक्रिमेंट',
                        comments: 'टिप्पण्या',
                        no_comments: 'कोणत्याही टिप्पणी नाहीत',
                        delete_field: 'फील्ड हटवा',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'अचूकता',
                        scale: 'प्रमाण',
                    },
                    index_actions: {
                        title: 'इंडेक्स गुणधर्म',
                        name: 'नाव',
                        unique: 'युनिक',
                        index_type: 'इंडेक्स प्रकार',
                        delete_index: 'इंडेक्स हटवा',
                    },
                    check_constraint_actions: {
                        title: 'तपासणी निर्बंध',
                        expression: 'अभिव्यक्ती',
                        delete: 'निर्बंध हटवा',
                    },
                    table_actions: {
                        title: 'टेबल एक्शन',
                        open_discussion: 'संवाद उघडा',
                        change_schema: 'स्कीमा बदला',
                        add_field: 'फील्ड जोडा',
                        add_index: 'इंडेक्स जोडा',
                        delete_table: 'टेबल हटवा',
                        // TODO: Add translations
                        duplicate_table: 'टेबलची प्रतिलिपी तयार करा',
                    },
                },
                empty_state: {
                    title: 'कोणतेही टेबल नाहीत',
                    description: 'सुरू करण्यासाठी एक टेबल तयार करा',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'फिल्टर',
                clear: 'फिल्टर साफ करा',
                no_results:
                    'तुमच्या फिल्टरशी जुळणारे कोणतेही संदर्भ सापडले नाहीत.',
                collapse: 'सर्व संकुचित करा',
                add_relationship: 'रिलेशनशिप जोडा',
                relationships: 'रिलेशनशिप',
                dependencies: 'डिपेंडेन्सि',
                relationship: {
                    relationship: 'रिलेशनशिप',
                    primary: 'प्राथमिक टेबल',
                    foreign: 'संबंधित टेबल',
                    cardinality: 'कार्डिनॅलिटी',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'हटवा',
                    switch_tables: 'टेबल बदला',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'क्रिया',
                        open_discussion: 'संवाद उघडा',
                        delete_relationship: 'हटवा',
                    },
                },
                dependency: {
                    dependency: 'डिपेंडेन्सि',
                    table: 'टेबल',
                    dependent_table: 'डिपेंडेन्सि दृश्य',
                    delete_dependency: 'हटवा',
                    dependency_actions: {
                        title: 'क्रिया',
                        delete_dependency: 'हटवा',
                    },
                },
                empty_state: {
                    title: 'कोणतेही रिलेशनशिप नाहीत',
                    description: 'सुरू करण्यासाठी एक रिलेशनशिप तयार करा',
                },
            },

            areas_section: {
                areas: 'क्षेत्रे',
                add_area: 'क्षेत्र जोडा',
                filter: 'फिल्टर',
                clear: 'फिल्टर साफ करा',
                no_results:
                    'तुमच्या फिल्टरशी जुळणारे कोणतेही क्षेत्र सापडले नाही।',

                area: {
                    area_actions: {
                        title: 'क्षेत्र क्रिया',
                        edit_name: 'नाव संपादित करा',
                        delete_area: 'क्षेत्र हटवा',
                    },
                },
                empty_state: {
                    title: 'क्षेत्रे नाहीत',
                    description: 'सुरू करण्यासाठी क्षेत्र तयार करा',
                },
            },

            visuals_section: {
                visuals: 'Visuals',
                tabs: {
                    areas: 'क्षेत्रे',
                    notes: 'नोट्स',
                },
            },

            notes_section: {
                filter: 'फिल्टर',
                add_note: 'नोट जोडा',
                no_results: 'कोणत्याही नोट्स सापडल्या नाहीत',
                clear: 'फिल्टर साफ करा',
                empty_state: {
                    title: 'नोट्स नाहीत',
                    description:
                        'कॅनव्हासवर मजकूर भाष्य जोडण्यासाठी एक नोट तयार करा',
                },
                note: {
                    empty_note: 'रिकामी नोट',
                    note_actions: {
                        title: 'नोट क्रिया',
                        edit_content: 'सामग्री संपादित करा',
                        delete_note: 'नोट हटवा',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'कस्टम प्रकार',
                filter: 'फिल्टर',
                clear: 'फिल्टर साफ करा',
                no_results:
                    'तुमच्या फिल्टरशी जुळणारा कोणताही कस्टम प्रकार सापडला नाही.',
                new_type: 'नवीन प्रकार',
                empty_state: {
                    title: 'कस्टम प्रकार नाहीत',
                    description:
                        'तुमच्या डेटाबेसमध्ये उपलब्ध असताना कस्टम प्रकार येथे दिसतील',
                },
                custom_type: {
                    kind: 'प्रकार',
                    enum_values: 'Enum मूल्ये',
                    composite_fields: 'फील्ड्स',
                    no_fields: 'कोणतेही फील्ड परिभाषित नाहीत',
                    no_values: 'कोणतीही enum मूल्ये परिभाषित नाहीत',
                    field_name_placeholder: 'फील्डचे नाव',
                    field_type_placeholder: 'प्रकार निवडा',
                    add_field: 'फील्ड जोडा',
                    no_fields_tooltip:
                        'या कस्टम प्रकारासाठी कोणतेही फील्ड परिभाषित नाहीत',
                    custom_type_actions: {
                        title: 'क्रिया',
                        highlight_fields: 'फील्ड्स हायलाइट करा',
                        delete_custom_type: 'हटवा',
                        clear_field_highlight: 'हायलाइट काढा',
                    },
                    delete_custom_type: 'प्रकार हटवा',
                },
            },
            conversations_section: {
                title: 'संभाषणे',
                tabs_label: 'संभाषणे',
                tabs: {
                    active: 'सक्रिय',
                    archives: 'संग्रहित',
                },
                loading: 'संभाषणे लोड होत आहेत…',
                filter: 'फिल्टर',
                clear: 'फिल्टर साफ करा',
                no_results_title: 'परिणाम नाहीत',
                no_results_description:
                    'तुमच्या फिल्टरशी जुळणारी कोणतीही संभाषण सापडली नाही.',

                type_filter: {
                    trigger: 'प्रकार',
                    label: 'प्रकारानुसार फिल्टर',
                    trigger_aria: 'संभाषण प्रकारानुसार फिल्टर',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'पुन्हा प्रयत्न करा',
                dismiss: 'Dismiss',
                read_only: 'फक्त वाचनीय',
                deleted_user: 'हटवलेला वापरकर्ता',
                unread: {
                    badge_aria: '{{count}} वाचले नसलेले संदेश',
                },
                inactive: {
                    title: 'संभाषणे unavailable',
                    description:
                        'संभाषणे are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'कोणतेही संभाषण नाही',
                    active_description: 'सुरू करण्यासाठी संभाषण तयार करा',
                    archives_title: 'No archived संभाषणे',
                    archives_description:
                        'Archived संभाषणे will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load संभाषणे',
                    load_description:
                        'Something went wrong while loading संभाषणे. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'संवाद उघडा',
                    start: 'संवाद सुरू करा',
                    pending: 'संवाद सुरू होत आहे…',
                    diagram_name: 'आकृती',
                    open_aria: '{{name}} साठी संवाद उघडा',
                    start_aria: '{{name}} साठी संवाद सुरू करा',
                    open_tooltip: '{{name}} साठी संवाद उघडा',
                    start_tooltip: '{{name}} साठी संवाद सुरू करा',
                    pending_tooltip: '{{name}} साठी संवाद सुरू होत आहे…',
                    action_tooltip: 'संवाद',
                    unavailable_description:
                        'या आकृतीवर तुम्ही संवाद सुरू करू शकत नाही.',
                    errors: {
                        validation: 'हा लक्ष्य संवादासाठी वैध नाही.',
                        forbidden:
                            'हा संवाद सुरू करण्याची तुम्हाला परवानगी नाही.',
                        not_found: 'हा लक्ष्य आकृतीवर आता उपलब्ध नाही.',
                        conflict:
                            'आत्ता हा संवाद सुरू होऊ शकला नाही. पुन्हा प्रयत्न करा.',
                        generic: 'हा संवाद उघडता आला नाही. पुन्हा प्रयत्न करा.',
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
                    message_count: '{{count}} संदेश',
                    no_messages: 'अद्याप संदेश नाहीत',
                    last_activity: 'शेवटची क्रियाकलाप',
                    open_aria: '{{target}} साठी संभाषण उघडा',
                    focus_target_aria: 'आकृतीवर {{target}} दाखवा',
                    author_tooltip: '{{name}} चा शेवटचा संदेश',
                    author_missing_tooltip: 'लेखकाची माहिती नाही',
                    actions: {
                        menu_aria: 'संभाषण पर्याय',
                        open: 'उघडा',
                        delete: 'हटवा',
                    },
                    delete_dialog: {
                        title: 'संभाषण हटवायचे?',
                        description:
                            'हे संभाषण आणि त्यातील सर्व संदेश कायमस्वरूपी हटवेल.',
                        cancel: 'रद्द करा',
                        confirm: 'हटवा',
                        deleting: 'हटवत आहे…',
                        errors: {
                            delete_failed:
                                'हे संभाषण हटवता आले नाही. कृपया पुन्हा प्रयत्न करा.',
                            forbidden:
                                'हे संभाषण हटवण्याची तुमची परवानगी नाही.',
                            not_found: 'हे संभाषण आता उपलब्ध नाही.',
                        },
                    },
                },
                detail: {
                    back: 'मागे',
                    back_aria: 'संभाषण यादीवर परत जा',
                    loading: 'संदेश लोड होत आहेत…',
                    loading_more: 'जुने संदेश लोड होत आहेत…',
                    load_older: 'जुने संदेश लोड करा',
                    new_messages_badge_one: '१ नवीन संदेश',
                    new_messages_badge_other: '{{count}} नवीन संदेश',
                    new_messages_badge_label_one: 'नवीन संदेश',
                    new_messages_badge_label_other: 'नवीन संदेश',
                    new_messages_badge_aria_one: 'नवीन संदेशाकडे जा',
                    new_messages_badge_aria_other:
                        '{{count}} नवीन संदेशांकडे जा',
                    empty: {
                        title: 'संदेश नाहीत',
                        description: 'या संभाषणात कोणतेही संदेश नाहीत.',
                    },
                    errors: {
                        load_title: 'संदेश लोड करता आले नाहीत',
                        load_description:
                            'संदेश लोड करताना समस्या आली. कृपया पुन्हा प्रयत्न करा.',
                    },
                    archive_banner: {
                        title: 'संग्रहित संभाषण',
                        description:
                            'हे संभाषण केवळ वाचनीय आहे. संदेश जोडले, संपादित किंवा हटवले जाऊ शकत नाहीत.',
                    },
                    metadata: {
                        status_label: 'स्थिती',
                        status_active: 'सक्रिय',
                        status_archived: 'संग्रहित',
                        message_count_label: 'संदेशांची संख्या',
                        message_count: '{{count}} संदेश',
                    },
                    message: {
                        edited: '(संपादित)',
                        edited_aria: 'संदेश संपादित केला गेला',
                        day_separator: {
                            today: 'आज',
                            yesterday: 'काल',
                        },
                        actions: {
                            title: 'संदेश क्रिया',
                            edit: 'संपादित करा',
                            delete: 'हटवा',
                        },
                        reactions: {
                            add_aria: 'प्रतिक्रिया जोडा',
                            add_tooltip: 'प्रतिक्रिया जोडा',
                            picker_loading: 'इमोजी पिकर लोड होत आहे…',
                            picker_aria_label: 'इमोजी पिकर',
                            picker_search_placeholder: 'इमोजी शोधा…',
                            picker_empty: 'कोणताही इमोजी सापडला नाही.',
                            chip_aria: '{{emoji}} प्रतिक्रिया, {{count}}',
                            preview_and_others_one: 'आणि आणखी {{count}}',
                            preview_and_others_other: 'आणि आणखी {{count}}',
                            errors: {
                                generic:
                                    'प्रतिक्रिया अद्यतन करता आली नाही. कृपया पुन्हा प्रयत्न करा.',
                                forbidden:
                                    'तुम्हाला या संदेशावर प्रतिक्रिया देण्याची परवानगी नाही.',
                                archived:
                                    'ही संभाषण संग्रहित आहे आणि प्रतिक्रिया केवळ वाचनीय आहेत.',
                                not_found: 'हा संदेश आता उपलब्ध नाही.',
                                invalid_emoji: 'हा इमोजी वैध नाही.',
                            },
                        },
                    },
                    composer: {
                        label: 'संदेश',
                        placeholder: 'संदेश लिहा…',
                        submit: 'पाठवा',
                        submitting: 'पाठवत आहे…',
                        form_aria_label: 'नवीन संभाषण संदेश',
                        keyboard_hint:
                            'पाठवण्यासाठी Enter दाबा. नवीन ओळीसाठी Shift+Enter.',
                        counter_aria_label: '{{count}} / {{max}} वर्ण वापरले',
                        errors: {
                            empty: 'पाठवण्यासाठी संदेश प्रविष्ट करा.',
                            too_long:
                                'संदेश 2000 वर्णांपेक्षा जास्त असू शकत नाहीत.',
                            create_failed:
                                'संदेश पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा.',
                        },
                    },
                    edit: {
                        label: 'संदेश',
                        form_aria_label: 'संभाषण संदेश संपादित करा',
                        save: 'जतन करा',
                        saving: 'जतन करत आहे…',
                        cancel: 'रद्द करा',
                        counter_aria_label: '{{count}} / {{max}} वर्ण वापरले',
                        errors: {
                            empty: 'जतन करण्यासाठी संदेश प्रविष्ट करा.',
                            too_long:
                                'संदेश 2000 वर्णांपेक्षा जास्त असू शकत नाहीत.',
                            update_failed:
                                'संदेश अद्यतनित करता आला नाही. कृपया पुन्हा प्रयत्न करा.',
                        },
                    },
                    delete_dialog: {
                        title: 'संदेश हटवा',
                        description:
                            'तुम्हाला खात्री आहे की हा संदेश हटवायचा आहे? ही क्रिया पूर्ववत करता येणार नाही.',
                        cancel: 'रद्द करा',
                        confirm: 'हटवा',
                        deleting: 'हटवत आहे…',
                        errors: {
                            delete_failed:
                                'हा संदेश हटवता आला नाही. कृपया पुन्हा प्रयत्न करा.',
                        },
                    },
                    mutation_errors: {
                        forbidden: 'तुम्हाला हा संदेश बदलण्याची परवानगी नाही.',
                        archived: 'हे संभाषण संग्रहित आहे आणि फक्त वाचनीय आहे.',
                        not_found: 'हे संभाषण किंवा संदेश आता उपलब्ध नाही.',
                    },
                },

                targets: {
                    diagram: 'आकृती',
                    table: 'तक्ता',
                    field: 'फील्ड',
                    relationship: 'संबंध',
                    unknown: 'संभाषण',
                },
                target_labels: {
                    diagram: 'आकृती',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'हटवलेला तक्ता',
                    missing_field: 'हटवलेले फील्ड',
                    missing_relationship: 'हटवलेला संबंध',
                    unknown: 'संभाषण',
                },
            },
            activities_section: {
                title: 'क्रियाकलाप',
                filter: 'फिल्टर',
                clear: 'फिल्टर साफ करा',
                no_results:
                    'तुमच्या फिल्टरशी जुळणारी कोणतीही क्रियाकलाप सापडली नाही.',
                loading: 'क्रियाकलाप लोड होत आहे…',
                retry: 'पुन्हा प्रयत्न करा',
                type_filter: {
                    trigger: 'प्रकार',
                    label: 'प्रकारानुसार फिल्टर करा',
                    trigger_aria: 'क्रियाकलाप प्रकारानुसार फिल्टर करा',
                },
                types: {
                    diagram: 'आकृती',
                    table: 'तक्ता',
                    field: 'फील्ड',
                    relationship: 'संबंध',
                    note: 'टीप',
                    area: 'क्षेत्र',
                    dependency: 'अवलंबित्व',
                },
                you: 'तुम्ही',
                unknown_user: 'कोणीतरी',
                empty_state: {
                    title: 'अद्याप कोणतीही क्रियाकलाप नाही',
                    description: 'अलीकडील बदल पाहण्यासाठी संपादन सुरू करा.',
                },
                errors: {
                    load_failed: 'क्रियाकलाप लोड करता आला नाही.',
                },
                actions: {
                    add_tables: '{{user}} ने टेबल {{table}} जोडले',
                    remove_tables: '{{user}} ने एक टेबल काढले',
                    add_field: '{{user}} ने फील्ड {{field}} जोडले',
                    remove_field: '{{user}} ने एक फील्ड काढले',
                    update_field: '{{user}} ने फील्ड {{field}} अद्यतनित केले',
                    add_relationships: '{{user}} ने संबंध जोडला',
                    remove_relationships: '{{user}} ने संबंध काढला',
                    update_relationship: '{{user}} ने संबंध अद्यतनित केला',
                    add_notes: '{{user}} ने टीप जोडली',
                    remove_notes: '{{user}} ने टीप काढली',
                    add_areas: '{{user}} ने क्षेत्र जोडले',
                    remove_areas: '{{user}} ने क्षेत्र काढले',
                    add_dependencies: '{{user}} ने अवलंबित्व जोडले',
                    remove_dependencies: '{{user}} ने अवलंबित्व काढले',
                    fallback: '{{user}} ने आकृती अद्यतनित केली',
                },
            },
            share_section: {
                title: 'शेअर करा',
                tabs_label: 'शेअर पर्याय',
                tabs: {
                    collaborators: 'सहकारी',
                    public_link: 'सार्वजनिक दुवा',
                },
                collaborators: {
                    description:
                        'संपादक किंवा दर्शक प्रवेशासह सहकारींना आमंत्रित करा. त्यांच्याकडे आधीच FoxalDB खाते असले पाहिजे.',
                    filter: 'फिल्टर',
                    clear: 'फिल्टर साफ करा',
                    no_results_title: 'कोणतेही परिणाम नाहीत',
                    no_results_description:
                        'तुमच्या फिल्टरशी जुळणारे कोणतेही सहकारी नाहीत.',
                    role_filter: {
                        trigger: 'भूमिका',
                        label: 'भूमिकेनुसार फिल्टर',
                        trigger_aria: 'सहकारी भूमिकेनुसार फिल्टर',
                    },
                },
                public_link: {
                    title: 'सार्वजनिक दुवा',
                    description:
                        'दुवा असलेल्या कोणासोबतही तुमच्या आकृतीचा फक्त-वाचनीय स्नॅपशॉट शेअर करा.',
                    coming_soon: 'लवकरच येत आहे.',
                },
                loading: 'सहकारी लोड होत आहेत…',
                retry: 'पुन्हा प्रयत्न करा',
                errors: {
                    load_failed: 'सहकारी लोड करता आले नाहीत.',
                },
                member_actions: {
                    title: 'सहकारी कृती',
                    trigger_aria: 'सहकारी कृती',
                    role: 'भूमिका',
                    remove: 'सहकारी काढा',
                },
            },
        },

        toolbar: {
            zoom_in: 'झूम इन',
            zoom_out: 'झूम आउट',
            save: 'जतन करा',
            show_all: 'सर्व दाखवा',
            undo: 'पूर्ववत करा',
            redo: 'पुन्हा करा',
            reorder_diagram: 'आरेख स्वयंचलित व्यवस्थित करा',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'ओव्हरलॅपिंग टेबल्स हायलाइट करा',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'तुमचा DBMS निवडा',
                description: 'तुमच्या नवीन डायग्रामसाठी डेटाबेस सिस्टम निवडा.',
                search_placeholder: 'डेटाबेस व्यवस्थापन प्रणाली शोधा…',
                search_no_results:
                    'तुमच्या शोधाशी जुळणारी डेटाबेस व्यवस्थापन प्रणाली नाही.',
                clear_search: 'शोध साफ करा',
                primary_group: 'प्राथमिक डेटाबेस',
                other_group: 'इतर डेटाबेस',
            },

            destination: {
                aria_label: 'नवीन डायग्राम कुठे जतन करायचे',
            },

            choose_creation_destination: {
                title: 'हा आरेख कुठे जतन करायचा?',
                description:
                    'फक्त या डिव्हाइसवर ठेवायचा की FoxalDB खात्याशी सिंक करायचा ते निवडा.',
                device_description:
                    'फक्त या ब्राउझरमध्ये जतन. ऑफलाइन जलद मसुद्यांसाठी चांगले.',
                online_description:
                    'तुमच्या खात्यात जतन; इतर डिव्हाइसवर साइन इन केल्यावर उपलब्ध.',
                remember_choice: 'पुढच्यावेळी माझी निवड लक्षात ठेवा',
                back: 'मागे',
                create: 'आरेख तयार करा',
                save_preference_error_title: 'प्राधान्य जतन झाले नाही',
                save_preference_error_description:
                    'आरेख तयार झाला, पण डिफॉल्ट ठिकाण जतन करता आले नाही. सेटिंग्समध्ये बदलू शकता.',
            },

            choose_intent: {
                title: 'तुम्हाला काय करायचे आहे?',
                description: '{{database}} साठी नवीन डायग्राम तयार करा.',
                create_empty: 'रिक्त डायग्राम तयार करा',
                create_empty_description:
                    'स्वतः टेबल जोडून सुरुवातीपासून सुरू करा.',
                import: 'आयात करा',
                import_description:
                    'फाइल, पेस्ट केलेल्या मजकुरातून किंवा तुमच्या डेटाबेसमधून.',
                back: 'मागे',
            },

            choose_import_method: {
                title: 'तुम्ही कसे आयात करू इच्छिता?',
                description: 'तुमच्या {{database}} आकृतीसाठी स्रोत निवडा.',
                from_file: 'फाइल किंवा पेस्ट केलेला मजकूर',
                from_file_description:
                    'SQL, DBML, JSON, प्रकल्प आर्काइव (.zip).',
                from_database: 'विद्यमान डेटाबेस',
                from_database_description:
                    'तुमच्या डेटाबेसमध्ये क्वेरी चालवा आणि निकाल पेस्ट करा.',
                back: 'मागे',
            },

            import_from_database: {
                title: 'विद्यमान डेटाबेसमधून आयात करा',
                description:
                    'जेव्हा तुमच्याकडे SQL किंवा DBML स्कीमा फाइल नसेल तेव्हा हे वापरा. तुमच्या डेटाबेसमध्ये क्वेरी चालवा, नंतर खाली निकाल पेस्ट करा.',
                database_edition: 'डेटाबेस आवृत्ती',
                edition_regular: 'नियमित',
                run_query: 'तुमच्या डेटाबेसमध्ये ही क्वेरी चालवा',
                client_sql: 'SQL',
                paste_result: 'निकाल पेस्ट करा',
                paste_result_placeholder: 'क्वेरीचा निकाल येथे पेस्ट करा…',
                check_result: 'निकाल तपासा',
                valid_result: 'निकाल वैध दिसतो.',
                invalid_result:
                    'निकाल प्रमाणित करता आला नाही. सामग्री तपासा आणि पुन्हा प्रयत्न करा.',
                truncated_result:
                    'निकाल कापला असू शकतो. SQL क्लायंट सेटिंग्ज समायोजित करा आणि क्वेरी पुन्हा चालवा.',
                waiting_for_result: 'पुढे जाण्यासाठी क्वेरीचा निकाल पेस्ट करा.',
                unsupported_database:
                    'या डेटाबेस प्रकारासाठी स्कीमा एक्सट्रॅक्शन उपलब्ध नाही.',
                import_failed:
                    'डेटाबेस स्कीमा आयात करता आली नाही. निकाल तपासा आणि पुन्हा प्रयत्न करा.',
                back: 'मागे',
                import: 'आयात करा',
            },

            import_schema: {
                title: 'तुमचे स्कीमा पेस्ट करा',
                textarea_label: 'स्कीमा सामग्री',
                source_placeholder:
                    'SQL, DBML किंवा JSON पेस्ट करा, किंवा फाइल ड्रॉप करा…',
                auto_detect_hint: 'आम्ही फॉरमॅट आपोआप ओळखू.',
                or_divider: 'किंवा',
                choose_file: 'फाइल निवडा',
                choose_file_or_project: 'फाइल किंवा प्रकल्प निवडा',
                supported_formats_hint:
                    'समर्थित: SQL, DBML, JSON, प्रकल्प आर्काइव (.zip)',
                privacy_info: {
                    link_label: 'अधिक माहिती…',
                    title: 'गोपनीयता आणि समर्थित स्वरूपे',
                    intro_import:
                        'फाइल निवडण्यापूर्वी, आयात दरम्यान FoxalDB तुमचा डेटा कसा हाताळतो ते जाणून घ्या.',
                    intro_merge:
                        'फाइल निवडण्यापूर्वी, विलीन करण्यासाठी FoxalDB तुमचा डेटा कसा हाताळतो ते जाणून घ्या. प्रोजेक्ट आर्काइव्ह तुमच्या डिव्हाइसवर राहतात; तुलनेसाठी फक्त तयार स्कीमा पाठवली जाते.',
                    highlights: {
                        no_execution:
                            'आयात फक्त स्थिर विश्लेषण वापरतो — तुमचा कोड कधीही चालवला जात नाही.',
                        no_full_upload:
                            'संपूर्ण प्रकल्प आर्काइव्ह कधीही सर्व्हरवर अपलोड केले जात नाहीत.',
                        filtered_files:
                            'फक्त स्कीमा-संबंधित फाइल्स ठेवल्या जातात; .env, vendor/, node_modules/ आणि tests/ वगळले जातात.',
                    },
                    simple_formats_title: 'SQL, DBML आणि JSON',
                    simple_formats_description:
                        'पूर्णपणे तुमच्या ब्राउझरमध्ये प्रक्रिया. कमाल फाइल आकार: {{sizeMb}} MB.',
                    project_archives_title: 'प्रकल्प आर्काइव्ह (.zip)',
                    project_archives_description:
                        'आर्काइव्ह स्थानिकरित्या उघडला जातो आणि फक्त स्कीमा-संबंधित फाइल्स काढल्या जातात. कमाल आर्काइव्ह आकार: {{sizeMb}} MB.',
                    excluded_paths:
                        'कधीही समाविष्ट नाही: .env, vendor/, node_modules/, tests/ आणि इतर गैर-स्कीमा स्रोत फाइल्स.',
                    table: {
                        framework: 'फ्रेमवर्क',
                        files: 'विश्लेषण केलेल्या फाइल्स',
                        processing: 'प्रक्रिया',
                        processing_local: 'फक्त ब्राउझर',
                        processing_remote: 'सर्व्हर (साइन-इन आवश्यक)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'मागे',
                },
                change_file_aria: 'फाइल बदला, सध्या: {{name}}',
                selected_file: 'निवडलेली फाइल: {{name}}',
                back: 'मागे',
                import: 'आयात करा',
                mismatch: {
                    title: 'हे स्कीमा {{detected}} सारखे दिसते, पण तुम्ही {{selected}} निवडले आहे.',
                    description:
                        'शोधलेल्या डेटाबेस प्रकारावर स्विच करा किंवा दुसरे निवडण्यासाठी मागे जा.',
                    switch: '{{database}} वर स्विच करा',
                    go_back: 'मागे',
                },
                ambiguous: {
                    title: 'स्रोत DBMS निवडा',
                    multiple_dbms_title: 'अनेक DBMS आढळले',
                    selection_help_percentages:
                        'टक्केवारी प्रत्येक DBMS साठी SQL बोली जुळणी निर्देशक दर्शवते.',
                    selection_help_recommended:
                        'तारा शिफारस केलेला DBMS दर्शवतो.',
                    selection_help_aria: 'टक्केवारी आणि शिफारसीबद्दल मदत',
                    confidence_explanation:
                        'टक्केवारी प्रत्येक DBMS साठी आढळलेल्या SQL बोलीच्या जुळणी निर्देशकाचे प्रतिनिधित्व करते.',
                    description:
                        'SQL बोली आपोआप ओळखता आली नाही. हे स्कीमा कोणत्या DBMS मधून आले ते निश्चित करा.',
                    choose_source: 'स्रोत DBMS निवडा',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% विश्वास, स्वयंचलित ओळख)',
                    recommended_tooltip: 'शिफारस केलेला DBMS',
                    recommended_aria: '{{database}}, शिफारस केलेला DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS विसंगती',
                        mismatch_description:
                            'फाइल {{detected}} दर्शवते, पण तुम्ही {{selected}} निवडले होते.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'या आयातासाठी लागू करण्यासाठी पर्याय निवडा.',
                        selection_help_percentages:
                            'टक्केवारी प्रत्येक DBMS साठी जुळणी निर्देशक दर्शवते.',
                        selection_help_recommended:
                            'तारा फाइलमध्ये नमूद केलेला DBMS दर्शवतो.',
                        selection_help_aria: 'टक्केवारी आणि शिफारसीबद्दल मदत',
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
                    dialect: '{{database}} आढळले',
                    dbml: 'DBML आढळले',
                    metadata_json: 'मेटाडेटा JSON आढळले',
                    diagram_json: 'डायग्राम JSON आढळले',
                    invalid_diagram_json: 'अवैध डायाग्राम JSON',
                    sql_ambiguous_title: 'SQL आढळले',
                    sql_ambiguous_description: 'डेटाबेस ओळखता आला नाही.',
                    clickhouse_unsupported: 'ClickHouse SQL आढळले',
                    unsupported: 'असमर्थित फॉरमॅट',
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
                    analyzing_project: 'प्रकल्प आर्काइवचे विश्लेषण सुरू आहे…',
                    detected: '{{framework}} प्रकल्प सापडला',
                    migrations_found_one: '{{count}} मायग्रेशन सापडले',
                    migrations_found_other: '{{count}} मायग्रेशन सापडले',
                    schema_files_found_one: '{{count}} स्कीमा फाइल सापडली',
                    schema_files_found_other: '{{count}} स्कीमा फाइल सापडल्या',
                    model_snapshots_found_one:
                        '{{count}} मॉडेल स्नॅपशॉट सापडले',
                    model_snapshots_found_other:
                        '{{count}} मॉडेल स्नॅपशॉट सापडले',
                    sql_migrations_found_one: '{{count}} SQL मायग्रेशन सापडले',
                    sql_migrations_found_other:
                        '{{count}} SQL मायग्रेशन सापडले',
                    migrations_button_one: '{{count}} मायग्रेशन सापडले',
                    migrations_button_other: '{{count}} मायग्रेशन सापडले',
                    schema_files_button_one: '{{count}} स्कीमा फाइल सापडली',
                    schema_files_button_other: '{{count}} स्कीमा फाइल सापडल्या',
                    model_snapshots_button_one:
                        '{{count}} मॉडेल स्नॅपशॉट सापडले',
                    model_snapshots_button_other:
                        '{{count}} मॉडेल स्नॅपशॉट सापडले',
                    sql_migrations_button_one: '{{count}} SQL मायग्रेशन सापडले',
                    sql_migrations_button_other:
                        '{{count}} SQL मायग्रेशन सापडले',
                    multiple_projects_title: 'अनेक डेटाबेस स्कीमा सापडले',
                    multiple_projects_description:
                        'या आर्काइवमध्ये एकापेक्षा जास्त समर्थित डेटाबेस प्रकल्प आहेत. कोणता आयात करायचा ते निवडा.',
                    multiple_database_groups_title: 'अनेक डेटाबेस स्कीमा आढळले',
                    multiple_database_groups_description:
                        'या प्रकल्पात अनेक डेटाबेस स्कीमा आहेत. आयात करण्यासाठी एक निवडा.',
                    choose_database_group: 'डेटाबेस स्कीमा निवडा',
                    group_recommended_aria: '{{label}} शिफारस केलेले',
                    group_recommended_tooltip: 'शिफारस केलेली स्कीमा',
                    choose_project: 'प्रकल्प निवडा',
                    unsupported_project: 'असमर्थित प्रकल्प आर्काइव',
                    unsupported_project_description:
                        'या आर्काइवमध्ये Laravel, Prisma, Drizzle, Rails, Entity Framework Core किंवा Django डेटाबेस प्रकल्प सापडला नाही.',
                    project_root: 'प्रकल्प रूट: {{path}}',
                    sign_in_to_import_framework:
                        'आयात उपलब्ध झाल्यावर {{framework}} प्रकल्प आयात करण्यासाठी साइन इन करा.',
                    remote_processing_notice:
                        'आयात उपलब्ध झाल्यावर फक्त स्कीमा-संबंधित फाइल्स प्रक्रिया केल्या जातील.',
                    remote_processing_scope:
                        'संपूर्ण आर्काइव किंवा असंबंधित सोर्स फाइल्स कधीही अपलोड केल्या जात नाहीत.',
                    remote_processing_security:
                        'विश्लेषण स्थिर आहे आणि अपलोड केलेला कोड चालवत नाही.',
                },
                errors: {
                    unreadable_file: 'निवडलेली फाइल वाचता आली नाही.',
                    malformed_json: 'JSON सामग्री पार्स करता आली नाही.',
                    unsupported: 'स्कीमा आयातासाठी हा फॉरमॅट समर्थित नाही.',
                    diagram_json:
                        'डायग्राम JSON डायग्राम फाइल पर्यायाद्वारे आयात केले जाऊ शकते.',
                    clickhouse_unsupported:
                        'ClickHouse साठी SQL DDL आयात समर्थित नाही. DBML वापरा किंवा विद्यमान डेटाबेसमधून आयात करा.',
                    file_too_large: 'निवडलेली फाइल 5 MB पेक्षा मोठी आहे.',
                    archive_too_large:
                        'निवडलेले प्रकल्प आर्काइव 50 MB पेक्षा मोठे आहे.',
                    archive_invalid: 'निवडलेली फाइल वैध प्रकल्प आर्काइव नाही.',
                    unsupported_file_extension:
                        'फक्त .sql, .dbml, .json आणि .zip प्रकल्प आर्काइव समर्थित आहेत.',
                    import_failed:
                        'स्कीमा आयात करता आले नाही. सामग्री तपासा आणि पुन्हा प्रयत्न करा.',
                    invalid_diagram_json:
                        'डायाग्राम JSON अवैध आहे. फाइल तपासा आणि पुन्हा प्रयत्न करा.',
                    invalid_diagram_json_hint:
                        'फाइल तपासा आणि पुन्हा प्रयत्न करा.',
                    project_import: {
                        unauthenticated:
                            'हा प्रोजेक्ट फ्रेमवर्क आयात करण्यासाठी साइन इन करा.',
                        parser_unavailable:
                            'हा प्रोजेक्ट फ्रेमवर्क सध्या आयात करता येत नाही. नंतर पुन्हा प्रयत्न करा.',
                        unsafe_path: 'प्रोजेक्ट बंडलमधील फाइल पथ परवानगी नाही.',
                        duplicate_path:
                            'या प्रोजेक्ट बंडलमध्ये डुप्लिकेट फाइल पथ आहेत.',
                        disallowed_file:
                            'निवडलेल्या फ्रेमवर्कसाठी बंडलमध्ये परवानगी नसलेली फाइल आहे.',
                        missing_evidence:
                            'निवडलेल्या फ्रेमवर्कसाठी बंडलमध्ये पुरेशा स्कीमा फाइल नाहीत.',
                        bundle_too_many_files:
                            'प्रोजेक्ट बंडलमध्ये खूप जास्त फाइल आहेत.',
                        bundle_file_too_large: 'बंडलमधील एक फाइल खूप मोठी आहे.',
                        bundle_total_too_large:
                            'प्रोजेक्ट बंडल एकूण खूप मोठे आहे.',
                        parse_failed:
                            'प्रोजेक्ट स्कीमा विश्लेषण करता आली नाही. आर्काइव तपासा आणि पुन्हा प्रयत्न करा.',
                        network_failure:
                            'प्रोजेक्ट आयात विनंती पूर्ण होऊ शकली नाही. कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.',
                        remote_failure:
                            'प्रोजेक्ट आयात सेवेने अनपेक्षित त्रुटी दिली. नंतर पुन्हा प्रयत्न करा.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS सूचना',
                    title: 'सूचना',
                    step_1: 'टूल्स > पर्याय > क्वेरी परिणाम > SQL सर्व्हर वर जा.',
                    step_2: 'जर तुम्ही "ग्रिडला परिणाम" वापरत असाल, तर नॉन-XML डेटासाठी जास्तीत जास्त वर्ण पुनर्प्राप्ती बदला (9999999 वर सेट करा).',
                },
            },

            cancel: 'रद्द करा',
            // TODO: Add translations
            back: 'मागे',
            empty_diagram: 'रिक्त डेटाबेस',
            continue: 'सुरू ठेवा',
            import: 'आयात करा',
        },

        share_diagram_dialog: {
            title: 'आकृती सामायिक करा',
            description:
                'संपादक किंवा दर्शक प्रवेशासह सहकार्‍यांना आमंत्रित करा. त्यांच्याकडे आधीच FoxalDB खाते असणे आवश्यक आहे.',
            share_button: 'सामायिक करा',
            empty_members: 'अद्याप कोणतेही सहकारी नाहीत.',
            remove: 'काढा',
            roles: {
                owner: 'मालक',
                editor: 'संपादक',
                viewer: 'दर्शक',
            },
            add_member: {
                title: 'सहकारी जोडा',
                email_label: 'ईमेल',
                email_placeholder: 'ईमेल पत्ता',
                add: 'जोडा',
                adding: 'जोडले जात आहे…',
                cancel: 'रद्द करा',
                success: 'शेअरिंग अद्ययावत झाली.',
                helper: 'ज्यांच्याकडे आधीच FoxalDB खाते आहे त्यांना लगेच प्रवेश मिळतो. अन्यथा या ईमेलसाठी आमंत्रण तयार होईल. भूमिका शेअरिंग पॅनलमधून बदलता येतात.',
            },
            invitations: {
                heading: 'प्रलंबित आमंत्रणे',
                pending: 'प्रलंबित',
                expired: 'कालबाह्य',
                expires: '{{date}} रोजी कालबाह्य',
                resend: 'पुन्हा पाठवा',
                resending: 'पुन्हा पाठवत आहे…',
                renewed: 'आमंत्रण नूतनीकरण झाले.',
                revoke: 'आमंत्रण रद्द करा',
                role_failed: 'आमंत्रणाची भूमिका बदलता आली नाही.',
                resend_failed: 'आमंत्रण नूतनीकरण करता आले नाही.',
                resend_limited: 'हे आमंत्रण पुन्हा पाठवण्यापूर्वी थांबा.',
                revoke_failed: 'आमंत्रण रद्द करता आले नाही.',
                load_failed: 'आमंत्रणे लोड करता आली नाहीत.',
            },
            errors: {
                load_failed: 'सहकारी लोड करता आले नाहीत.',
                add_failed: 'सहकारी जोडता आला नाही.',
                role_failed: 'सहकाऱ्याची भूमिका बदलता आली नाही.',
                remove_failed: 'सहकाऱ्याला काढता आले नाही.',
            },
        },

        diagram_invitation: {
            title: 'आकृती आमंत्रण',
            loading: 'आमंत्रण लोड होत आहे…',
            invited_by: 'आमंत्रित करणारे',
            diagram: 'आकृती',
            role: 'भूमिका',
            sent_to: 'पाठवले',
            expires: 'कालबाह्य',
            create_account: 'खाते तयार करा',
            sign_in: 'साइन इन',
            back: 'मागे',
            wrong_account:
                'हे आमंत्रण {{invitedEmail}} ला पाठवले आहे. तुम्ही {{currentEmail}} म्हणून साइन इन आहात.',
            switch_account: 'साइन आउट करून खाते बदला',
            accept: 'आमंत्रण स्वीकारा',
            accepting: 'स्वीकारत आहे…',
            accepted: 'हे आमंत्रण आधीच स्वीकारले आहे.',
            open_diagram: 'आकृती उघडा',
            expired: 'या आमंत्रणाची मुदत संपली आहे.',
            revoked: 'हे आमंत्रण रद्द केले आहे.',
            invalid: 'ही आमंत्रण लिंक वैध नाही.',
            retry: 'पुन्हा प्रयत्न करा',
            generic_error: 'काहीतरी चुकले. पुन्हा प्रयत्न करा.',
        },

        diagram_role: {
            owner: 'मालक',
            editor: 'संपादक',
            viewer: 'दर्शक',
        },

        editor_role: {
            view_only: 'फक्त पाहणे',
        },

        open_diagram_dialog: {
            title: 'डायग्राम उघडा',
            description: 'खालील यादीतून उघडण्यासाठी डायग्राम निवडा.',
            tabs: {
                device: 'या उपकरणावर',
                online: 'ऑनलाइन',
            },
            local_storage_indicator: {
                description: 'हा डायाग्राम फक्त या ब्राउझरमध्ये साठवला आहे.',
            },
            empty: {
                device: 'या उपकरणावर डायग्राम नाहीत.',
                online: 'ऑनलाइन डायग्राम नाहीत.',
                online_role_filter: 'या भूमिकेसाठी ऑनलाइन डायग्राम नाहीत.',
            },
            role_filter: {
                all: 'सर्व भूमिका',
                popover_title: 'भूमिकेनुसार फिल्टर',
                filter_button_aria: 'भूमिका फिल्टर उघडा',
                clear: 'फिल्टर साफ करा',
            },
            guest_online_disabled:
                'तुमच्या ऑनलाइन डायग्राममध्ये प्रवेश करण्यासाठी साइन इन करा.',
            table_columns: {
                database: 'डेटाबेस',
                name: 'डायग्राम',
                role: 'भूमिका',
                created_at: 'तयार',
                last_modified: 'बदलले',
                tables_count: 'टेबल',
                actions: 'क्रिया',
            },
            cancel: 'रद्द',
            open: 'उघडा',
            new_diagram: 'नवीन डायग्राम',
            put_online: {
                label: 'ऑनलाइन करा',
                copy: 'कॉपी',
                move: 'हलवा',
                sign_in_required: 'हा डायग्राम ऑनलाइन करण्यासाठी साइन इन करा',
            },
            errors: {
                put_online_failed: 'डायग्राम ऑनलाइन करता आला नाही.',
                duplicate_failed: 'डायग्रामची प्रतिलिपी करता आली नाही.',
                copy_to_device_failed:
                    'डायग्राम या डिव्हाइसवर कॉपी करता आला नाही.',
            },
            diagram_actions: {
                open: 'उघडा',
                duplicate: 'प्रतिलिपी',
                copy_to_device: 'या डिव्हाइसवर कॉपी करा',
                delete: 'हटवा',
            },
        },

        export_wizard: {
            filter: {
                back: 'मागे',
                mode: {
                    none: 'फिल्टर नाही',
                    current: 'सध्याचा फिल्टर',
                    custom: 'सानुकूल फिल्टर',
                    saved: 'जतन केलेला फिल्टर',
                },
                trigger: {
                    none: 'निर्यात फिल्टर',
                    current: 'संपादकाचा सध्याचा फिल्टर',
                    custom: 'सानुकूल निर्यात फिल्टर',
                    saved: 'जतन केलेला फिल्टर: {{name}}',
                    saved_missing: 'जतन केलेला फिल्टर उपलब्ध नाही',
                },
                custom: {
                    use_draft: 'हा सानुकूल फिल्टर वापरा',
                },
                saved: {
                    search_placeholder: 'फिल्टर शोधा…',
                    search_aria: 'जतन केलेले फिल्टर शोधा',
                    empty: 'अद्याप जतन केलेले फिल्टर नाहीत.',
                    invalid: 'हा जतन केलेला फिल्टर या आकृतीसाठी अवैध आहे.',
                },
                block: {
                    custom_inactive:
                        'पूर्ण अट जोडा किंवा दुसरी फिल्टर पद्धत निवडा.',
                    current_inactive:
                        'संपादक फिल्टर रिक्त आहे. दुसरा निर्यात फिल्टर निवडा.',
                    saved_missing: 'हा जतन केलेला फिल्टर आता उपलब्ध नाही.',
                    saved_invalid: 'हा जतन केलेला फिल्टर लागू करता येत नाही.',
                    too_complex: 'हा फिल्टर निर्यातीसाठी खूप जटिल आहे.',
                    invalid_references:
                        'हा फिल्टर आकृतीतील गहाळ घटकांचा संदर्भ देतो.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        'या निर्यातातून {{count}} CHECK मर्यादा वगळली',
                    trigger_aria_other:
                        'या निर्यातातून {{count}} CHECK मर्यादा वगळल्या',
                },
                tooltip: {
                    title_one: '{{count}} CHECK मर्यादा वगळली',
                    title_other: '{{count}} CHECK मर्यादा वगळल्या',
                    excluded_field_one:
                        'ही मर्यादा फिल्टरने वगळलेल्या फील्डचा वापर करते.',
                    excluded_field_other:
                        'या मर्यादा फिल्टरने वगळलेल्या फील्डचा वापर करतात.',
                    unverified_one:
                        'या मर्यादेत वापरलेली फील्ड निश्चितपणे ओळखता आली नाहीत.',
                    unverified_other:
                        'या मर्यादांमध्ये वापरलेली फील्ड निश्चितपणे ओळखता आली नाहीत.',
                    invalid_expression_one:
                        'या मर्यादेची पडताळणी करता आली नाही.',
                    invalid_expression_other:
                        'या मर्यादांची पडताळणी करता आली नाही.',
                    local_policy:
                        'आंशिक टेबल निर्यातीवर स्थानिक आकृत्यांसाठी CHECK विश्लेषण उपलब्ध नाही.',
                    service_unavailable:
                        'विश्लेषण सेवा तात्पुरती अनुपलब्ध आहे. अप्रमाणित मर्यादा सावधानतेने वगळल्या.',
                    unsupported_dialect:
                        'या डेटाबेस बोलीसाठी CHECK विश्लेषण समर्थित नाही.',
                    resource_limit:
                        'आकृती विश्लेषणासाठी खूप मोठी होती. अप्रमाणित मर्यादा वगळल्या.',
                    show_details: 'तपशीलासाठी क्लिक करा.',
                },
                popover: {
                    title_one: 'वगळलेली CHECK मर्यादा ({{count}})',
                    title_other: 'वगळलेल्या CHECK मर्यादा ({{count}})',
                    close_aria: 'CHECK वगळण्याचे तपशील बंद करा',
                },
                detail: {
                    excluded_field_one: 'फिल्टरने वगळलेले फील्ड: {{field}}',
                    excluded_fields_other:
                        'फिल्टरने वगळलेली फील्डे: {{fields}}',
                    excluded_field_unknown:
                        'ही मर्यादा फिल्टरने वगळलेल्या फील्डचा वापर करते.',
                    unverified: 'या मर्यादेचे अवलंबित्व ठरवता आले नाही.',
                    invalid_expression: 'या मर्यादेची पडताळणी करता आली नाही.',
                    unsupported_dialect:
                        'या डेटाबेस बोलीसाठी CHECK विश्लेषण समर्थित नाही.',
                    analysis_unavailable:
                        'या निर्यातीसाठी या मर्यादेची पडताळणी करता आली नाही.',
                    resource_limit:
                        'आकृतीने विश्लेषण मर्यादा ओलांडल्यामुळे या मर्यादेचे विश्लेषण करता आले नाही.',
                },
            },
            title: 'निर्यात',
            description: 'तुमचा डायग्राम निर्यात करण्यासाठी एक फॉरमॅट निवडा.',
            back: 'मागे',
            export: 'निर्यात',
            generated_files: {
                close_preview: 'पूर्वावलोकन बंद करा',
                close_preview_aria: 'फाइल पूर्वावलोकन बंद करा',
            },
            sql: {
                target_step: {
                    title: 'SQL एक्सपोर्ट',
                    description:
                        'तुमच्या {{database}} डायग्रामसाठी लक्ष्य डेटाबेस निवडा.',
                    source_label: 'स्रोत डेटाबेस: {{database}}',
                    same_dialect_description:
                        '{{database}} DDL म्हणून एक्सपोर्ट',
                    cross_dialect_description:
                        '{{source}} वरून {{target}} मध्ये रूपांतर',
                },
                unsupported_source: {
                    title: '{{database}} साठी SQL एक्सपोर्ट उपलब्ध नाही',
                    description:
                        'FoxalDB मध्ये या डेटाबेस प्रकारासाठी निश्चित SQL एक्सपोर्ट समर्थित नाही.',
                },
                preview_step: {
                    title: 'SQL पूर्वावलोकन',
                    description: 'तयार केलेली {{database}} स्क्रिप्ट तपासा.',
                    target_label: 'लक्ष्य: {{database}}',
                    generating: '{{database}} SQL तयार होत आहे...',
                    download: 'SQL डाउनलोड',
                    error: 'SQL तयार करू शकलो नाही. पुन्हा प्रयत्न करा.',
                    empty: 'सध्याच्या डायग्रामसाठी कोणतेही SQL तयार झाले नाही.',
                },
            },
            sections: {
                database: 'डेटाबेस',
                framework: 'फ्रेमवर्क',
                portable: 'स्कीमा',
                visual: 'व्हिज्युअल',
            },
            targets: {
                unsupported_framework:
                    '{{framework}} एक्सपोर्ट डायाग्रामच्या डेटाबेस व्यवस्थापन प्रणालीशी विसंगत आहे',
                sql: {
                    title: 'SQL',
                    description: 'सध्याच्या डायग्रामसाठी डेटाबेस DDL स्क्रिप्ट',
                    description_generic: 'डेटाबेस DDL स्क्रिप्ट',
                },
                dbml: {
                    title: 'DBML',
                    description: 'पोर्टेबल DBML स्कीमा फाइल',
                    coming_soon:
                        'फाइल निर्यात लवकरच. साइड पॅनेलमध्ये DBML पहा आणि कॉपी करा.',
                },
                framework: {
                    coming_soon: 'भविष्यातील निर्यात टप्प्यासाठी नियोजित.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'पोर्टेबल FoxalDB डायग्राम फाइल',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel मायग्रेशन ZIP संग्रह',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma स्कीमा निर्यात',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core निर्यात',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails स्कीमा निर्यात',
                },
                django: {
                    title: 'Django',
                    description:
                        'Django 6.1 थेट एकत्रित करता येणारा अ‍ॅप निर्यात',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 स्कीमा पॅकेज निर्यात',
                },
                png: {
                    title: 'PNG',
                    description: 'रास्टर प्रतिमा',
                },
                jpg: {
                    title: 'JPG',
                    description: 'रास्टर प्रतिमा',
                },
                svg: {
                    title: 'SVG',
                    description: 'आकृतीचा SVG स्नॅपशॉट',
                },
            },
            dbml: {
                preview_step: {
                    description: 'तयार केलेली DBML स्कीमा तपासा.',
                    generating: 'DBML तयार होत आहे...',
                    download: 'DBML डाउनलोड',
                    error: 'DBML तयार करू शकलो नाही. पुन्हा प्रयत्न करा.',
                    empty: 'सध्याच्या डायग्रामसाठी कोणतेही DBML तयार झाले नाही.',
                },
            },
            json: {
                download_step: {
                    description: 'या डायग्रामची पोर्टेबल प्रत निर्यात करा.',
                    explanation:
                        'संपूर्ण डायग्राम निर्यात होतो. ही फाइल आयात केल्याने नवीन डायग्राम तयार होतो; सध्याचा डायग्राम ओव्हरराइट होत नाही.',
                    filename_label: 'फाइलनाव: {{filename}}',
                    download: 'JSON डाउनलोड',
                    loading: 'JSON पूर्वावलोकन लोड होत आहे...',
                    empty: 'सध्याच्या निर्यात फिल्टरशी कोणतीही टेबल किंवा दृश्य जुळत नाही.',
                },
            },
            visual: {
                preview: {
                    title: 'पूर्वावलोकन',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'सध्याच्या निर्यात फिल्टरशी कोणतीही टेबल किंवा दृश्य जुळत नाही.',
                },
                options_step: {
                    description:
                        'ही {{format}} प्रतिमा कशी निर्यात करायची ते निवडा.',
                    explanation:
                        'थेट पूर्वावलोकनासह फिल्टर केलेल्या आकृतीची प्रतिमा निर्यात करा.',
                    show_views: 'दृश्य दाखवा',
                    show_views_description:
                        'निर्यात फिल्टर उत्तीर्ण होणारे डेटाबेस दृश्य समाविष्ट करा.',
                    show_areas: 'क्षेत्रे दाखवा',
                    show_areas_description:
                        'गटबद्ध टेबलभोवती क्षेत्र फ्रेम काढा. क्षेत्र लपवल्याने टेबल हलत नाहीत.',
                    show_notes: 'नोट्स दाखवा',
                    show_notes_description:
                        'निर्यात केलेल्या प्रतिमेवर आकृतीच्या नोट्स समाविष्ट करा.',

                    filename_label: 'फाइलनाव: {{filename}}',
                    extent_label: 'निर्यात क्षेत्र',
                    extent_diagram: 'संपूर्ण आकृती',
                    extent_diagram_description:
                        'सध्याच्या दृश्याबाहेरील सारण्यांसह सध्या रेंडर केलेली संपूर्ण आकृती समाविष्ट करा.',
                    extent_viewport: 'सध्याचे दृश्य',
                    extent_viewport_description:
                        'कॅनव्हासवर सध्या दिसत असलेलेच निर्यात करा.',
                    scale_label: 'स्केल',
                    scale_description:
                        'एक्सपोर्ट रिझोल्यूशन गुणाकार करा.\n2x पिक्सेलमध्ये रुंदी आणि उंची दुप्पट करते.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'पार्श्वभूमी नमुना समाविष्ट करा',
                    pattern_description: 'पार्श्वभूमीवर हलका ग्रीड नमुना जोडा.',
                    transparent: 'पारदर्शक पार्श्वभूमी',
                    transparent_description:
                        'घन पार्श्वभूमी रंग नसलेली PNG निर्यात करा.',
                    svg_limitation:
                        'हे SVG ब्राउझरसाठी आकृतीचा स्नॅपशॉट आहे,\nपूर्णपणे संपादनयोग्य व्हेक्टर फाइल नाही.',
                    svg_limitation_aria: 'SVG निर्यात मर्यादांबद्दल',
                    export: 'निर्यात',
                    generating: 'प्रतिमा तयार होत आहे...',
                    error: 'प्रतिमा निर्यात करता आली नाही. कृपया पुन्हा प्रयत्न करा.',
                    error_canvas:
                        'निर्यात करण्यासाठी आकृतीचा कॅनव्हास सापडला नाही.',
                    error_too_large:
                        'ही आकृती {{scale}} वर निर्यात करण्यासाठी खूप मोठी आहे. स्केल कमी करा किंवा सध्याचे दृश्य निर्यात करा.',
                    error_empty: 'कॅनव्हासवर निर्यात करण्यासाठी काहीही नाही.',
                },
            },
            prisma: {
                unsupported_database:
                    'सध्याच्या डेटाबेस प्रकारासाठी Prisma निर्यात उपलब्ध नाही.',
                version_step: {
                    title: 'Prisma आवृत्ती',
                    description:
                        'तुमच्या schema.prisma निर्यातासाठी Prisma मुख्य आवृत्ती निवडा.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'शिफारस केलेले',
                    prisma_6: 'Prisma 6',
                    continue: 'पुढे जा',
                },
                preview_step: {
                    description: 'तयार केलेली Prisma स्कीमा पहा.',
                    generating: 'Prisma स्कीमा तयार होत आहे...',
                    download: 'schema.prisma डाउनलोड करा',
                    generation_error:
                        'Prisma स्कीमा तयार करता आली नाही. पुन्हा प्रयत्न करा.',
                    empty: 'सध्याच्या आकृतीसाठी Prisma स्कीमा तयार झाली नाही.',
                    limitations: 'मर्यादा',
                    errors: {
                        unsupported_database:
                            'या डेटाबेस प्रकारासाठी Prisma निर्यात समर्थित नाही.',
                        empty_diagram:
                            'आकृतीत निर्यात करण्यासाठी कोणतेही टेबल नाहीत.',
                        invalid_primary_key:
                            'एका टेबलची प्राथमिक की कॉन्फिगरेशन अवैध आहे.',
                        unsupported_structural_field:
                            'प्राथमिक किंवा परकीय की unsupported फील्ड प्रकार वापरते.',
                        invalid_enum: 'enum व्याख्या निर्यात करता आली नाही.',
                    },
                    notes: {
                        view_skipped:
                            'डेटाबेस व्ह्यू Prisma स्कीमामध्ये निर्यात होत नाहीत.',
                        schema_namespace_unsupported:
                            'या निर्यातात टेबल स्कीमा/नेमस्पेस मॅप केले जात नाहीत.',
                        unsupported_field_omitted:
                            'काही unsupported फील्ड वगळले.',
                        unsupported_default_omitted:
                            'काही unsupported डीफॉल्ट मूल्ये वगळली.',
                        unsupported_index_omitted: 'काही निर्देशक वगळले.',
                        relation_skipped: 'एक संबंध निर्यात करता आला नाही.',
                        relation_degraded:
                            'एक संबंध कमी अचूकतेने निर्यात केला.',
                        composite_fk_unsupported:
                            'संयुक्त परकीय की समर्थित नाहीत.',
                        many_to_many_label_only:
                            'जॉइन टेबल नसलेले अनेक-ते-अनेक संबंध फक्त लेबल म्हणून निर्यात होतात.',
                        set_null_omitted:
                            'असमर्थित ठिकाणी ON DELETE SET NULL वगळले.',
                        enum_skipped: 'enum निर्यात करता आला नाही.',
                        composite_type_skipped:
                            'संयुक्त प्रकार निर्यात करता आला नाही.',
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
                    'सध्याच्या डेटाबेस प्रकारासाठी EF Core निर्यात उपलब्ध नाही.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'या EF Core एक्सपोर्टबद्दल',
                    export_info:
                        'हा एक्सपोर्ट EF Core 10 (.NET 10) मॉडेल प्रोजेक्ट तयार करतो.\nमायग्रेशन समाविष्ट नाहीत.\nएक्सपोर्ट केलेल्या प्रोजेक्टवरून EF Core CLI वापरून स्थानिक पातळीवर तयार करा.',
                    explanation:
                        'EF Core 10 (.NET 10) मॉडेल प्रकल्प निर्यात करा. डेटाबेस प्रदाता सध्याच्या आकृतीवरून ठरतो. मायग्रेशन तयार होत नाहीत; निर्यात केलेल्या प्रकल्पातून तुम्ही ते स्थानिक पातळीवर तयार करू शकता.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'प्रदाता: {{provider}}',
                    migrations_not_generated:
                        'या निर्यातीत मायग्रेशन समाविष्ट नाहीत. EF Core CLI ने स्थानिक पातळीवर मायग्रेशन तयार करण्यासाठी तयार झालेला प्रकल्प वापरा.',
                    namespace: 'नेमस्पेस',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'तयार झालेल्या प्रकल्पाचा मूळ C# नेमस्पेस.\nसर्व्हरने आकृतीच्या नावावरून निवडावा यासाठी रिकामे ठेवा.',
                    namespace_help_aria: 'नेमस्पेस मदत',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext वर्गाचे नाव.\nAppDbContext वापरण्यासाठी रिकामे ठेवा.',
                    db_context_help_aria: 'DbContext मदत',
                    export: 'निर्यात करा',
                    generating: 'EF Core प्रकल्प तयार होत आहे...',
                    error_rate_limited:
                        'खूप जास्त निर्यात विनंत्या. कृपया थोडा वेळ थांबून पुन्हा प्रयत्न करा.',
                    error_unexpected:
                        'EF Core प्रकल्प निर्यात करता आला नाही. कृपया पुन्हा प्रयत्न करा.',
                    error_semantic: 'EF Core प्रकल्प तयार करता आला नाही.',
                    error_unauthenticated:
                        'EF Core प्रकल्प निर्यात करण्यासाठी तुम्ही साइन इन असणे आवश्यक आहे.',

                    errors: {
                        empty_diagram:
                            'आकृतीत निर्यात करण्यासाठी कोणतेही टेबल नाहीत.',
                    },
                },
                result_step: {
                    description: 'तयार केलेला EF Core प्रोजेक्ट तपासा.',
                    success: 'EF Core प्रकल्प तयार झाला.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'प्रदाता: {{provider}}',
                    generated_files: 'तयार झालेल्या फाइल्स ({{count}})',
                    notes: 'टीपा',
                    download_zip: 'ZIP डाउनलोड करा',
                    error_unsafe_path:
                        'निर्यातीत असुरक्षित फाइल मार्ग आहे आणि तो डाउनलोड झाला नाही.',
                    error_empty_files: 'निर्यातीत कोणतीही फाइल नव्हती.',
                },
            },
            rails: {
                unsupported_database:
                    'सध्याच्या डेटाबेस प्रकारासाठी Rails निर्यात उपलब्ध नाही.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'या Rails एक्सपोर्टबद्दल',
                    export_info:
                        'हा निर्यात Rails 8.1 साठी सध्याच्या स्कीमाचा आधार आहे, पुन्हा तयार केलेला माइग्रेशन इतिहास नाही. तयार केलेल्या README नुसार तो नवीन किंवा विद्यमान Rails अॅपवर लागू करा.',
                    explanation:
                        'हा निर्यात Rails 8.1 साठी सध्याच्या स्कीमाचा आधार आहे, पुन्हा तयार केलेला माइग्रेशन इतिहास नाही. तयार केलेल्या README नुसार तो नवीन किंवा विद्यमान Rails अॅपवर लागू करा.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'प्रदाता: {{provider}}',
                    generating: 'Rails पॅकेज तयार होत आहे...',
                    success: 'Rails 8.1 पॅकेज तयार झाले.',
                    generated_files: 'तयार केलेल्या फाइल्स ({{count}})',
                    notes_heading: 'टिपा',
                    notes: railsExportNoteMessages,
                    download_zip: 'ZIP डाउनलोड करा',
                    retry: 'पुन्हा प्रयत्न करा',
                    error_semantic: 'Rails पॅकेज तयार करता आले नाही.',
                    error_unauthenticated:
                        'Rails पॅकेजेस निर्यात करण्यासाठी साइन इन करणे आवश्यक आहे.',
                    error_invalid_request:
                        'डायग्राम निर्यात करता आला नाही. तो अवैध किंवा खूप मोठा असू शकतो.',
                    error_rate_limited:
                        'खूप जास्त निर्यात विनंत्या. कृपया थोडा वेळ थांबून पुन्हा प्रयत्न करा.',
                    error_unexpected:
                        'Rails पॅकेज निर्यात करता आले नाही. कृपया पुन्हा प्रयत्न करा.',
                    error_unsafe_path:
                        'निर्यातीत असुरक्षित फाइल मार्ग आहे म्हणून तो डाउनलोड झाला नाही.',
                    error_empty_files: 'निर्यातीत कोणतीही फाइल नव्हती.',
                    error_invalid_package:
                        'तयार केलेले पॅकेज अवैध आहे म्हणून ते डाउनलोड झाले नाही.',

                    errors: {
                        empty_diagram:
                            'आकृतीत निर्यात करण्यासाठी कोणतेही टेबल नाहीत.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django निर्यात सध्या PostgreSQL, MySQL, MariaDB आणि SQLite ला समर्थन देते.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'या Django एक्सपोर्टबद्दल',
                    export_info:
                        'हा निर्यात थेट एकत्रित करता येणारा Django अ‍ॅप (`foxaldb_models`) आहे. 0001_initial.py ही सध्याच्या schema ची प्रारंभिक migration आहे, पुनर्निर्मित Django migration history नाही. Django 6.1.3 विरुद्ध runtime validation SQLite, PostgreSQL, MySQL आणि MariaDB समाविष्ट करते.',
                    explanation:
                        'हा निर्यात थेट एकत्रित करता येणारा Django अ‍ॅप (`foxaldb_models`) आहे. 0001_initial.py ही सध्याच्या schema ची प्रारंभिक migration आहे, पुनर्निर्मित Django migration history नाही. Django 6.1.3 विरुद्ध runtime validation SQLite, PostgreSQL, MySQL आणि MariaDB समाविष्ट करते.',
                    django_version: 'Django {{version}}',
                    provider_label: 'प्रदाता: {{provider}}',
                    package_type:
                        'पॅकेज: थेट एकत्रित करता येणारा Django अ‍ॅप (`foxaldb_models`)',
                    generating: 'Django पॅकेज तयार होत आहे…',
                    success: 'Django 6.1 पॅकेज तयार झाले.',
                    generated_files: 'तयार केलेली फाइल्स ({{count}})',
                    notes_heading: 'टिपा',
                    warnings_heading: 'चेतावणी ({{count}})',
                    adaptations_heading_one: 'तांत्रिक अनुकूलन',
                    adaptations_heading_other: 'तांत्रिक अनुकूलने ({{count}})',
                    path_label: 'मार्ग: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'ZIP डाउनलोड करा',
                    retry: 'पुन्हा प्रयत्न करा',
                    error_semantic: 'Django पॅकेज तयार करता आले नाही.',
                    error_unauthenticated:
                        'Django पॅकेज निर्यात करण्यासाठी साइन इन करणे आवश्यक आहे.',
                    error_invalid_request:
                        'डायग्राम निर्यात करता आला नाही. तो अवैध किंवा खूप मोठा असू शकतो.',
                    error_rate_limited:
                        'खूप जास्त निर्यात विनंत्या. थोडा वेळ थांबा आणि पुन्हा प्रयत्न करा.',
                    error_unexpected:
                        'सर्व्हरवर Django निर्यात अयशस्वी झाले. कृपया पुन्हा प्रयत्न करा.',
                    error_network:
                        'सर्व्हरपर्यंत पोहोचता आले नाही. तुमचे कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.',
                    error_unsafe_path:
                        'निर्यातात असुरक्षित फाइल path आहे आणि डाउनलोड झाले नाही.',
                    error_empty_files: 'निर्यातात कोणत्याही फाइल्स नव्हत्या.',
                    error_invalid_package:
                        'तयार केलेले पॅकेज अवैध आहे म्हणून ते डाउनलोड झाले नाही.',
                    errors: {
                        unsupported_database:
                            'या डेटाबेस प्रकारासाठी Django निर्यात उपलब्ध नाही.',
                        empty_diagram:
                            'डायग्राममध्ये निर्यात करण्यायोग्य टेबल्स नाहीत.',
                        unsupported_structural_field:
                            '«{{path}}» वरील primary-key field Django मध्ये represent करता येत नाही.',
                        mysql_catalog_collision:
                            '«{{path}}» साठी catalog काढल्यानंतर MySQL catalogs collide होतात.',
                        mariadb_catalog_collision:
                            '«{{path}}» साठी catalog काढल्यानंतर MariaDB catalogs collide होतात.',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle निर्यात सध्या PostgreSQL, MySQL, MariaDB आणि SQLite ला समर्थन देते.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'या Drizzle एक्सपोर्टबद्दल',
                    export_info:
                        'हा निर्यात Drizzle स्कीमा पॅकेज आहे. schema.ts सत्य स्रोत आहे. drizzle.config.ts क्रेडेन्शियल-मुक्त आहे (फक्त dialect, स्कीमा मार्ग आणि आउटपुट डिरेक्टरी). SQL माइग्रेशन इतिहास पुनर्रचित होत नाही. drizzle-kit रनटाइम पडताळणी SQLite, PostgreSQL, MySQL आणि MariaDB समाविष्ट करते.',
                    explanation:
                        'हा निर्यात Drizzle स्कीमा पॅकेज आहे. schema.ts सत्य स्रोत आहे. drizzle.config.ts क्रेडेन्शियल-मुक्त आहे (फक्त dialect, स्कीमा मार्ग आणि आउटपुट डिरेक्टरी). SQL माइग्रेशन इतिहास पुनर्रचित होत नाही. drizzle-kit रनटाइम पडताळणी SQLite, PostgreSQL, MySQL आणि MariaDB समाविष्ट करते.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'प्रदाता: {{provider}}',
                    package_type:
                        'पॅकेज: Drizzle स्कीमा (schema.ts + drizzle.config.ts)',
                    generating: 'Drizzle पॅकेज तयार होत आहे…',
                    success: 'Drizzle पॅकेज तयार झाले.',
                    generated_files: 'तयार केलेली फाइल्स ({{count}})',
                    notes_heading: 'टिपा',
                    warnings_heading: 'चेतावणी ({{count}})',
                    adaptations_heading_one: 'तांत्रिक अनुकूलन',
                    adaptations_heading_other: 'तांत्रिक अनुकूलने ({{count}})',
                    path_label: 'मार्ग: {{path}}',
                    unknown_note:
                        'अतिरिक्त निर्यात टीप परत आली आणि तिचे स्थानिकीकरण करता आले नाही.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'ZIP डाउनलोड करा',
                    retry: 'पुन्हा प्रयत्न करा',
                    error_semantic: 'Drizzle पॅकेज तयार करता आले नाही.',
                    error_unauthenticated:
                        'Drizzle पॅकेज निर्यात करण्यासाठी साइन इन आवश्यक आहे.',
                    error_invalid_request:
                        'आरेख निर्यात करता आला नाही. तो अवैध किंवा खूप मोठा असू शकतो.',
                    error_rate_limited:
                        'खूप जास्त निर्यात विनंत्या. थोडा थांबा आणि पुन्हा प्रयत्न करा.',
                    error_unexpected:
                        'सर्व्हरवर Drizzle निर्यात अयशस्वी झाला. कृपया पुन्हा प्रयत्न करा.',
                    error_network:
                        'सर्व्हरपर्यंत पोहोचता आले नाही. कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.',
                    error_unsafe_path:
                        'निर्यातात असुरक्षित फाइल मार्ग आहे आणि डाउनलोड झाले नाही.',
                    error_empty_files: 'निर्यातात कोणतीही फाइल नव्हती.',
                    error_invalid_package:
                        'तयार पॅकेज अवैध आहे आणि डाउनलोड झाले नाही.',
                    errors: {
                        unsupported_database:
                            'या डेटाबेस प्रकारासाठी Drizzle निर्यात उपलब्ध नाही.',
                        empty_diagram: 'आरेखात निर्यातयोग्य तक्ते नाहीत.',
                        unsupported_structural_field:
                            '«{{path}}» वरील प्राथमिक-की किंवा संरचनात्मक फील्ड Drizzle मध्ये दाखवता येत नाही.',
                        mysql_catalog_collision:
                            'अनेक MySQL catalog मध्ये तोच भौतिक तक्ता «{{path}}» आहे आणि त्यांना एका Drizzle MySQL स्कीमामध्ये सुरक्षितपणे सपाट करता येत नाही.',
                        mariadb_catalog_collision:
                            'अनेक MariaDB catalog मध्ये तोच भौतिक तक्ता «{{path}}» आहे आणि त्यांना एका Drizzle MariaDB स्कीमामध्ये सुरक्षितपणे सपाट करता येत नाही.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Laravel मायग्रेशन कसे निर्यात करायचे ते निवडा.',
                    explanation:
                        'सध्याच्या आकृतीतून Laravel मायग्रेशन फाइलांचा ZIP तयार करा.',
                    filename_label: 'फाईलनाव: {{filename}}',
                    laravel_version: 'Laravel आवृत्ती',
                    version_recommended: 'शिफारस केलेली',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy आवृत्ती',
                    legacy_warning_description:
                        'या Laravel आवृत्तीला आता सुरक्षा सुधारणा मिळत नाहीत. माइग्रेशनची रचना तपासली जाते, पण या आवृत्तीवरील अंमलबजावणी आता आपोआप तपासली जात नाही.',
                    include_indexes: 'टेबल इंडेक्स समाविष्ट करा',
                    include_indexes_description:
                        'स्पष्ट टेबल इंडेक्स व्याख्या निर्यात करा.\nफील्ड-स्तरीय युनिक बंधने नेहमी समाविष्ट असतात.',
                    include_foreign_keys: 'परकीय की समाविष्ट करा',
                    include_foreign_keys_description:
                        'परकीय कींसाठी वेगळ्या मायग्रेशन फाइल्स निर्यात करा.',
                    export: 'निर्यात करा',
                    generating: 'Laravel मायग्रेशन तयार होत आहेत...',
                    error: 'Laravel मायग्रेशन निर्यात करता आली नाहीत. पुन्हा प्रयत्न करा.',
                    error_unauthenticated:
                        'Laravel मायग्रेशन निर्यात करण्यासाठी साइन इन करावे लागेल.',
                    error_forbidden: 'ही आकृती निर्यात करण्याची परवानगी नाही.',
                    error_not_found: 'ही आकृती सापडली नाही.',
                    error_empty: 'या आकृतीत निर्यात करता येतील अशा टेबल नाहीत.',
                    error_invalid:
                        'आकृती निर्यात करता आली नाही. स्कीमा तपासा आणि पुन्हा प्रयत्न करा.',
                    error_network:
                        'सर्व्हरशी संपर्क होऊ शकला नाही. कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.',
                },
            },
        },

        export_dialog: {
            title: 'निर्यात',
            description: 'तुमचा डायग्राम निर्यात करण्यासाठी फॉरमॅट निवडा.',
            schema_code_section: 'स्कीमा / कोड',
            visual_section: 'व्हिज्युअल',
            sql: {
                title: 'SQL',
                description: 'सध्याच्या डायग्रामसाठी डेटाबेस DDL स्क्रिप्ट',
                description_generic: 'डेटाबेस DDL स्क्रिप्ट',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'फाइल निर्यात लवकरच. साइडबारमध्ये DBML पहा आणि कॉपी करा.',
            },
            diagram_json: {
                title: 'डायग्राम JSON',
                description: 'पोर्टेबल FoxalDB डायग्राम फाइल',
            },
            laravel_migrations: {
                title: 'Laravel मायग्रेशन',
                description: 'Laravel मायग्रेशन ZIP संग्रह',
            },
            png: {
                title: 'PNG',
                description: 'रास्टर प्रतिमा',
            },
            jpg: {
                title: 'JPG',
                description: 'रास्टर प्रतिमा',
            },
            svg: {
                title: 'SVG',
                description: 'वेक्टर प्रतिमा',
            },
        },

        export_sql_dialog: {
            title: 'SQL निर्यात करा',
            description:
                'तुमच्या आरेख स्कीमाला {{databaseType}} स्क्रिप्टमध्ये निर्यात करा',
            close: 'बंद करा',
            loading: {
                text: 'AI {{databaseType}} साठी SQL तयार करत आहे...',
                description: 'याला 30 सेकंद लागतील.',
            },
            error: {
                message:
                    'SQL स्क्रिप्ट तयार करताना एरर. कृपया नंतर पुन्हा प्रयत्न करा.',
                description:
                    'तुमचा OPENAI_TOKEN वापरण्यास मोकळे रहा, मॅन्युअल <0>येथे</0> पहा.',
            },
        },

        create_relationship_dialog: {
            title: 'रिलेशनशिप तयार करा',
            primary_table: 'प्राथमिक टेबल',
            primary_field: 'रेफरन्स फील्ड',
            referenced_table: 'रेफरन्स टेबल',
            referenced_field: 'रेफरन्स फील्ड',
            primary_table_placeholder: 'टेबल निवडा',
            primary_field_placeholder: 'फील्ड निवडा',
            referenced_table_placeholder: 'टेबल निवडा',
            referenced_field_placeholder: 'फील्ड निवडा',
            no_tables_found: 'कोणतेही टेबल सापडले नाहीत',
            no_fields_found: 'कोणतेही फील्ड सापडले नाहीत',
            create: 'तयार करा',
            cancel: 'रद्द करा',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'ही स्कीमा {{detected}} सारखी दिसते, पण हा आकृती {{selected}} आहे.',
                    description: 'क्रॉस-डेटाबेस आयात अद्याप समर्थित नाही.',
                    cancel: 'रद्द करा',
                },
                ambiguous: {
                    description:
                        'SQL बोली स्वयंचलितपणे ओळखता आली नाही. सध्याच्या {{selected}} आकृतीसाठी ही स्कीमा कशी समजावायची ते निश्चित करा.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'स्कीमा निवडा',
            description:
                'सध्या एकाधिक स्कीमा प्रदर्शित आहेत. नवीन टेबलसाठी एक निवडा.',
            cancel: 'रद्द करा',
            confirm: 'पुष्टी करा',
        },

        update_table_schema_dialog: {
            title: 'स्कीमा बदला',
            description: 'टेबल "{{tableName}}" स्कीमा अपडेट करा',
            cancel: 'रद्द करा',
            confirm: 'बदला',
        },

        create_table_schema_dialog: {
            title: 'नवीन स्कीमा तयार करा',
            description:
                'अजून कोणतीही स्कीमा अस्तित्वात नाही. आपल्या टेबल्स व्यवस्थित करण्यासाठी आपली पहिली स्कीमा तयार करा.',
            create: 'तयार करा',
            cancel: 'रद्द करा',
        },

        // TODO: Add translations
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'हा आलेख उघडता आला नाही. कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.',
                load_local_failed:
                    'या डिव्हाइसवरील आलेख लोड होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा.',
                load_remote_failed:
                    'तुमचे ऑनलाइन आलेख लोड होऊ शकले नाहीत. कृपया पुन्हा प्रयत्न करा.',
                session_restore_failed:
                    'तुमचे सत्र पुनर्स्थापित होऊ शकले नाही. कृपया पुन्हा प्रयत्न करा.',
            },
            recovery: {
                retry: 'पुन्हा प्रयत्न करा',
            },
        },
        export_diagram_dialog: {
            title: 'Export Diagram',
            description: 'Choose the format for export:',
            format_json: 'JSON',
            cancel: 'Cancel',
            export: 'Export',
            error: {
                title: 'Error exporting diagram',
                description: 'काहीतरी चुकले. कृपया पुन्हा प्रयत्न करा.',
            },
        },

        // TO
        import_diagram_dialog: {
            title: 'डायग्राम पुनर्स्थापित करा',
            description:
                'डायग्राम बॅकअप JSON फाइल अपलोड करा. हे नवीन डायग्राम तयार करते; उघडलेले डायग्राम बदलत नाही किंवा विलीन करत नाही.',
            cancel: 'रद्द करा',
            import: 'पुनर्स्थापित करा',
            error: {
                title: 'डायग्राम पुनर्स्थापित करता आले नाही',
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
            one_to_one: 'एक ते एक',
            one_to_many: 'एक ते अनेक',
            many_to_one: 'अनेक ते एक',
            many_to_many: 'अनेक ते अनेक',
        },

        canvas_context_menu: {
            new_table: 'नवीन टेबल',
            new_view: 'नवीन व्ह्यू',
            new_relationship: 'नवीन रिलेशनशिप',
            // TODO: Translate
            new_area: 'नवीन क्षेत्र',
            new_note: 'नवीन टीप',
        },

        table_node_context_menu: {
            edit_table: 'टेबल संपादित करा',
            delete_table: 'टेबल हटवा',
            duplicate_table: 'टेबलची प्रतिलिपी तयार करा',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'क्षेत्रात हलवा',
            no_area: 'क्षेत्र नाही',
        },

        // TODO: Add translations
        snap_to_grid_tooltip: 'Snap to Grid (Hold {{key}})',

        // TODO: Add translations
        editing_conflict: {
            one: '{{name}} हे देखील संपादित करत आहेत.',
            two: '{{name1}} आणि {{name2}} हे देखील संपादित करत आहेत.',
            many: '{{name}} आणि आणखी {{count}} जण हे देखील संपादित करत आहेत.',
            fallback_name: 'सहकारी',
            last_writer_wins:
                'बदल लॉक केलेले नाहीत. शेवटचे जतन केलेले संपादन विजयी होते.',
        },

        tool_tips: {
            double_click_to_edit: 'Double-click to edit',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'तुमचे डेटाबेस आकृती डिझाइन करा, पहा आणि शेअर करा.',
                support:
                    'थेट ब्राउझरमध्ये सुरू करा, किंवा ऑनलाइन जतन करण्यासाठी आणि सहकार्य करण्यासाठी साइन इन करा.',
                guest_note:
                    'खात्याशिवाय तुमच्या आकृत्या या ब्राउझरमध्ये राहतात.',
                online_diagram: 'हा ऑनलाइन आकृती उघडण्यासाठी साइन इन करा.',
            },
            dialog: {
                account_title: 'खाते',
                login_title: 'FoxalDB मध्ये साइन इन करा',
                register_title: 'FoxalDB खाते तयार करा',
                account_description: 'तुमचे सध्याचे सत्र व्यवस्थापित करा.',
                login_description:
                    'अधिक डायग्राम जतन करण्यासाठी आणि सिंक करण्यासाठी साइन इन करा.',
                register_description:
                    'अधिक डायग्राम जतन करण्यासाठी खाते तयार करा.',
                checking_session: 'सत्र तपासत आहे...',
                continue_without_account: 'खाते न करता सुरू ठेवा',
                back: 'मागे',
            },
            login: {
                title: 'लॉग इन',
                email_label: 'ईमेल',
                password_label: 'पासवर्ड',
                submit: 'साइन इन करा',
                submitting: 'साइन इन होत आहे...',
                switch_to_register: 'नोंदणी',
                forgot_password: 'पासवर्ड विसरलात?',
                no_account: 'खाते नाही?',
            },
            password_visibility: {
                show: 'पासवर्ड दाखवा',
                hide: 'पासवर्ड लपवा',
            },
            register: {
                title: 'नोंदणी',
                first_name_label: 'पहिले नाव',
                last_name_label: 'आडनाव',
                email_label: 'ईमेल',
                password_label: 'पासवर्ड',
                password_confirmation_label: 'पासवर्डची पुष्टी करा',
                submit: 'खाते तयार करा',
                submitting: 'खाते तयार होत आहे...',
                switch_to_login: 'लॉग इन',
                already_have_account: 'आधीच खाते आहे?',
                accept_terms:
                    'मी <terms>वापराच्या अटी</terms> स्वीकारतो आणि मी <privacy>गोपनीयता धोरण</privacy> वाचले आहे हे मान्य करतो.',
                accept_terms_required:
                    'खाते तयार करण्यासाठी वापराच्या अटी स्वीकारा.',
            },
            account: {
                signed_in_as: 'या रूपात साइन इन',
                logout: 'लॉग आउट',
                back_to_editor: 'संपादकावर परत जा',
            },
            settings: {
                title: 'वापरकर्ता सेटिंग्ज',
                description: 'तुमची वैयक्तिक माहिती आणि पासवर्ड अद्यतनित करा.',
                change_password_heading: 'पासवर्ड बदला',
                current_password_label: 'सध्याचा पासवर्ड',
                new_password_label: 'नवीन पासवर्ड',
                password_confirmation_label: 'नवीन पासवर्डची पुष्टी करा',
                first_name_label: 'पहिले नाव',
                last_name_label: 'आडनाव',
                email_label: 'ईमेल पत्ता',
                email_change_password_hint:
                    'ईमेल पत्ता बदलण्यासाठी सध्याचा पासवर्ड टाका. नवीन पत्त्याची पडताळणी करावी लागेल.',
                email_change_success_description:
                    'ईमेल पत्ता अद्ययावत झाला. पडताळलेला ईमेल लागणाऱ्या सुविधा वापरण्यापूर्वी नवीन पत्ता पडताळा.',
                submit: 'बदल जतन करा',
                submitting: 'जतन करत आहे...',
                success_title: 'प्रोफाइल अद्यतनित केले',
                success_description: 'तुमचे प्रोफाइल जतन केले.',
                diagram_creation: {
                    heading: 'नवीन आरेख',
                    description:
                        'साइन इन करताना आरेख तयार करताना FoxalDB डिफॉल्ट जतन ठिकाण वापरू शकते किंवा प्रत्येक वेळी विचारू शकते.',
                    ask_each_time: 'प्रत्येक वेळी मला विचारा',
                    prefer_device: 'डिफॉल्ट: हे डिव्हाइस (ब्राउझर)',
                    prefer_online: 'डिफॉल्ट: माझे FoxalDB खाते (ऑनलाइन)',
                    saving: 'प्राधान्य जतन करत आहे…',
                    reset_success_title: 'प्राधान्य अपडेट झाले',
                    reset_success_description:
                        'पुढच्यावेळी आरेख तयार करताना कुठे जतन करायचे ते विचारले जाईल.',
                    save_error_title: 'प्राधान्य जतन करता आले नाही',
                    save_error_description:
                        'प्राधान्य अपडेट करता आले नाही. पुन्हा प्रयत्न करा.',
                },
                danger_zone: {
                    title: 'धोकादायक विभाग',
                    description:
                        'प्रवेश लगेच बंद होतो. ऑनलाइन खात्याचा डेटा 90 दिवसांपर्यंत पुनर्स्थापित करता येतो. त्यानंतर तो कायमचा हटवला जातो.',
                    device_warning:
                        'फक्त या डिव्हाइसवर साठवलेले आरेख तुम्ही FoxalDB खाते बंद केल्यावर हटवले जात नाहीत.',
                    delete_account: 'खाते हटवा',
                    confirm_title: 'खाते हटवा',
                    confirm_description:
                        'तुमचा प्रवेश लगेच संपतो. हे खाते आणि पात्र ऑनलाइन आरेख 90 दिवसांपर्यंत पुनर्स्थापित करता येतात. त्यानंतर खाते कायमचे हटवले जाते. फक्त या डिव्हाइसवर साठवलेले आरेख या ब्राउझरमध्ये राहतात.',
                    current_password_label: 'सध्याचा पासवर्ड',
                    current_password_invalid: 'सध्याचा पासवर्ड चुकीचा आहे.',
                    submit: 'खाते हटवा',
                    submitting: 'खाते हटवले जात आहे...',
                    failure: 'खाते हटवता आले नाही. पुन्हा प्रयत्न करा.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'हा पत्ता अलीकडे हटवलेल्या खात्याशी जोडलेला आहे.',
                recoverable_until:
                    'हे खाते {{date}} पर्यंत पुनर्स्थापित करता येते.',
                restore_action: 'माझे खाते पुनर्स्थापित करा',
                requesting: 'पाठवले जात आहे...',
                instructions_sent:
                    'हे खाते पुनर्स्थापित करता येत असेल तर आम्ही या ईमेल पत्त्यावर सूचना पाठवल्या आहेत.',
                unavailable: 'या पत्त्यावरून खाते तयार करता येत नाही.',
                request_error:
                    'पुनर्स्थापना सूचना पाठवता आल्या नाहीत. पुन्हा प्रयत्न करा.',
                page_title: 'FoxalDB — खाते पुनर्स्थापित करा',
                confirm_title: 'तुमचे खाते पुनर्स्थापित करा',
                confirm_description:
                    'पुनर्स्थापना खाते पुन्हा सक्रिय करते आणि पात्र ऑनलाइन आरेख परत आणते. त्यानंतरही तुम्हाला साइन इन करावे लागेल.',
                restoring: 'पुनर्स्थापित होत आहे...',
                restored_title: 'तुमचे खाते पुनर्स्थापित झाले आहे.',
                restored_description:
                    'पुढे जाण्यासाठी तुमच्या सध्याच्या पासवर्डने साइन इन करा.',
                sign_in: 'साइन इन',
                invalid_title:
                    'ही पुनर्स्थापना लिंक अवैध आहे किंवा कालबाह्य झाली आहे.',
                invalid_description:
                    'नोंदणी पृष्ठावरून नवीन पुनर्स्थापना ईमेल मागवा.',
            },
            nav: {
                sign_in: 'साइन इन',
                logout: 'लॉग आउट',
                loading: '...',
                user_menu: 'खाते',
                settings: 'सेटिंग्ज',
                change_language: 'भाषा',
            },
            pages: {
                login_title: 'FoxalDB — लॉग इन',
                register_title: 'FoxalDB — नोंदणी',
                checking_session: 'सत्र तपासत आहे…',
            },
            verify: {
                page_title: 'FoxalDB — ईमेल पडताळणी',
                title: 'तुमचा ईमेल पडताळा',
                description:
                    'FoxalDBची ऑनलाइन वैशिष्ट्ये वापरण्यापूर्वी ईमेल पत्ता निश्चित करा. पुन्हा पाठवण्यासाठी किंवा लॉग आउट करण्यासाठी तुम्ही साइन इन राहता.',
                email_label: 'ईमेल',
                resend: 'ईमेल पुन्हा पाठवा',
                sending: 'पाठवत आहे…',
                sent: 'पडताळणी ईमेल पाठवला.',
                resend_failure:
                    'पडताळणी ईमेल पाठवता आला नाही. पुन्हा प्रयत्न करा.',
                cooldown: '{{seconds}} सेकंदांनी पुन्हा पाठवू शकता.',
                verified_title: 'ईमेल पडताळला',
                verified_description:
                    'तुमचा ईमेल पडताळला आहे. आता FoxalDBची ऑनलाइन वैशिष्ट्ये वापरू शकता.',
                verified_continue: 'पुढे चला',
                invalid_title: 'पडताळणी दुवा अवैध',
                invalid_description:
                    'हा दुवा अवैध आहे किंवा कालबाह्य झाला आहे. साइन इन असाल तर नवीन ईमेल मागा.',
                sign_in: 'साइन इन',
                logout: 'लॉग आउट',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — पासवर्ड विसरलात',
                    title: 'पासवर्ड विसरलात?',
                    description:
                        'आपल्या FoxalDB खात्याचा ईमेल प्रविष्ट करा. खाते असल्यास रीसेट दुवा पाठवू.',
                    email_label: 'ईमेल',
                    send: 'दुवा पाठवा',
                    sending: 'पाठवत आहे…',
                    sent: 'या ईमेलसाठी खाते असल्यास रीसेट दुवा पाठवला आहे.',
                    back_to_sign_in: 'साइन इनवर परत',
                },
                reset: {
                    page_title: 'FoxalDB — पासवर्ड रीसेट',
                    title: 'पासवर्ड रीसेट करा',
                    email_label: 'ईमेल',
                    password_label: 'नवीन पासवर्ड',
                    password_confirmation_label: 'नवीन पासवर्ड निश्चित करा',
                    submit: 'पासवर्ड रीसेट',
                    submitting: 'रीसेट होत आहे…',
                    success_title: 'पासवर्ड अद्यतनित',
                    success_description:
                        'पासवर्ड रीसेट झाला. नवीन पासवर्डने साइन इन करा.',
                    invalid_title: 'दुवा अवैध',
                    invalid_description:
                        'रीसेट दुवा अवैध किंवा कालबाह्य. पुढे जाण्यासाठी नवा दुवा मागा.',
                    sign_in: 'साइन इन',
                },
                errors: {
                    rate_limit: 'खूप विनंत्या. थांबा आणि पुन्हा प्रयत्न करा.',
                    server: 'विनंती पूर्ण होऊ शकली नाही. पुन्हा प्रयत्न करा.',
                },
            },
            errors: {
                first_name_required: 'पहिले नाव आवश्यक आहे.',
                last_name_required: 'आडनाव आवश्यक आहे.',
                generic: 'काहीतरी चुकले.',
            },
        },

        dbml: {
            ref_format: {
                label: 'संदर्भ शैली',
                inline: 'इनलाइन रेफ',
                standard: 'मानक रेफ',
                show_inline: 'इनलाइन रेफ दाखवा',
                show_standard: 'मानक रेफ दाखवा',
                hint: 'एक्सपोर्ट केलेल्या DBML मध्ये संबंध कसे लिहिले जातील ते निवडा.',
            },
        },

        merge_wizard: {
            title: 'विलीन करा',
            description: 'तुलना करण्याचा स्रोत',
            source_label: 'स्रोत',
            source_hint: 'स्वरूप आपोआप ओळखले जाते.',
            choose_file: 'फाइल आयात करा',
            change_file_aria: 'निवडलेली फाइल: {{name}}. दुसरी फाइल निवडा.',
            analyzing: 'स्रोत ओळखला जात आहे…',
            detection: {
                unsupported_description:
                    'विलीन करण्यासाठी हा स्वरूप समर्थित नाही.',
            },
            compare: 'तुलना करा',
            comparing: 'तुलना सुरू आहे…',
            cancel: 'रद्द करा',
            applying: 'लागू करत आहे…',
            applied: 'विलीनीकरण लागू झाले',
            unavailable: 'विलीनीकरण जतन केलेल्या आकृत्यांसाठी उपलब्ध आहे.',
            include_deletions: {
                label: 'हटवण्याचा प्रस्ताव द्या',
                description:
                    'तुलना केलेल्या स्रोतात नसलेले घटक आकृतीतून काढण्याचा प्रस्ताव द्या.',
                warning:
                    'अपूर्ण स्रोत त्यात नसलेले घटक हटवण्याचा प्रस्ताव देऊ शकतो.',
                warning_info_aria: 'आंशिक स्रोतासह हटवण्याबद्दल माहिती',
            },
            errors: {
                unable_to_detect: 'हा स्रोत ओळखता आला नाही.',
                unsupported_source: 'हा स्रोत समर्थित नाही.',
                unsupported_file_extension: 'हा फाइल प्रकार समर्थित नाही.',
                malformed_source: 'हा स्रोत वाचता आला नाही.',
                invalid_diagram_json:
                    'डायाग्राम JSON अवैध आहे. फाइल तपासा आणि पुन्हा प्रयत्न करा.',
                malformed_archive: 'हे संग्रहण वाचता आले नाही.',
                unreadable_file: 'निवडलेली फाइल वाचता आली नाही.',
                file_too_large: 'ही फाइल खूप मोठी आहे.',
                malformed_diagram: 'या स्रोताची तुलना करता आली नाही.',
                database_type_mismatch:
                    'हा स्रोत आकृतीच्या डेटाबेसशी जुळत नाही.',
                payload_too_large: 'तुलना खूप मोठी आहे.',
                analysis_failed: 'तुलना अयशस्वी.',
                rate_limit: 'खूप तुलना. थोड्या वेळाने पुन्हा प्रयत्न करा.',
                unauthenticated: 'तुलना करण्यासाठी साइन इन करा.',
                forbidden: 'तुम्ही या आकृतीची तुलना करू शकत नाही.',
                unexpected: 'तुलना अयशस्वी.',
                autosave_failed: 'तुलना करण्यापूर्वी आकृती जतन करता आली नाही.',
                stale_comparison: 'आकृती बदलली. पुन्हा तुलना करा.',
                incomplete_selection:
                    'ही तुलना जुनी झाली आहे. पुन्हा तुलना करा.',
                project_unreadable: 'हा प्रकल्प वाचता आला नाही.',
                invalid_resolution: 'पुढे जाण्यासाठी वैध पर्याय निवडा.',
            },
            apply_errors: {
                malformed_diagram: 'विलीनीकरण लागू करता आले नाही.',
                database_type_mismatch:
                    'हा स्रोत आकृतीच्या डेटाबेसशी जुळत नाही.',
                payload_too_large: 'विलीनीकरण खूप मोठे आहे.',
                unsupported_source: 'हा स्रोत समर्थित नाही.',
                analysis_failed: 'विलीनीकरण अयशस्वी.',
                rate_limit:
                    'विलीनीकरणाचे खूप प्रयत्न. थोड्या वेळाने पुन्हा प्रयत्न करा.',
                unauthenticated: 'विलीन करण्यासाठी साइन इन करा.',
                forbidden: 'तुम्ही ही आकृती विलीन करू शकत नाही.',
                unexpected: 'विलीनीकरण अयशस्वी.',
            },
            preview: {
                canvas_aria: 'स्कीमा विलीन आकृती पूर्वावलोकन',
            },
            result: {
                summary: 'विलीन करण्यापूर्वी बदल तपासा.',
                change_legend_aria: 'बदल चिन्हांचे स्पष्टीकरण',
                change_legend_title: 'सूची',
                operation_detail_aria: 'बदलाचे तपशील',
                changes: 'बदल',
                preview: 'पूर्वावलोकन',
                no_differences: 'कोणताही फरक आढळला नाही',
                done: 'पूर्ण करा',
                views_not_compared:
                    'या स्रोत स्वरूपात दृश्यांची विश्वसनीय तुलना होऊ शकत नाही.',
                analysis_error: 'ही तुलना तपासता आली नाही.',
                empty_section: 'कोणतेही बदल नाहीत',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} गुणधर्म बदलला',
                properties_changed_other: '{{count}} गुणधर्म बदलले',
                merge_one: '{{count}} बदल विलीन करा',
                merge_other: '{{count}} बदल विलीन करा',
                select_change: 'बदल निवडा: {{description}}',
                select_all_section: '{{section}} चे सर्व बदल निवडा',
                attribute_changed: '{{attribute}} बदलले',
                empty_value: 'काहीही नाही',
                sections: {
                    table: 'तक्ते',
                    field: 'फील्ड',
                    relationship: 'संबंध',
                    index: 'निर्देशांक',
                    check: 'CHECK निर्बंध',
                    view: 'दृश्ये',
                },
                merge_disabled_empty: 'विलीन करण्यासाठी किमान एक बदल निवडा.',
                merge_disabled_conflict:
                    'विलीन करण्यापूर्वी निवडलेला संघर्ष सोडवा.',
                merge_disabled_conflicts_one:
                    'विलीन करण्यापूर्वी {{count}} संघर्ष सोडवावा लागेल.',
                merge_disabled_conflicts_other:
                    'विलीन करण्यापूर्वी {{count}} संघर्ष सोडवावे लागतील.',
                section_conflict: 'या श्रेणीत सोडवायचा संघर्ष आहे.',
                pk_confirm_title: 'प्राथमिक की बदलाची पुष्टी करा',
                pk_confirm_description:
                    'हे विलीनीकरण संमिश्र प्राथमिक की कमी करते आणि तक्त्याचे अद्वितीयता नियम बदलू शकते.',
                pk_confirm_tables: 'प्रभावित तक्ते: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'हटवणे बंद असल्याने विद्यमान CHECK निर्बंध राहतो. हा जोड फक्त स्वतंत्र असेल तरच निवडा.',
                    ambiguous_index_replacement:
                        'हटवणे बंद असल्याने विद्यमान निर्देशांक राहतो. हा जोड फक्त स्वतंत्र असेल तरच निवडा.',
                    invalid_check:
                        'ही CHECK अभिव्यक्ती अवैध आहे आणि लागू करता येत नाही.',
                    unresolved_check:
                        'या निर्बंधाने वापरलेले स्तंभ ठरवता आले नाहीत.',
                    check_resource_limit:
                        'ही CHECK अभिव्यक्ती विश्लेषणासाठी खूप मोठी आहे आणि लागू करता येत नाही.',
                    surviving_check_requires_deletion:
                        'या बदलासाठी CHECK निर्बंध हटवावा लागेल.',
                    surviving_check_blocks_field_change:
                        'उरलेला CHECK निर्बंध हटवता येत नसल्याने हा बदल अवरोधित आहे.',
                    unresolved_check_requires_deletion:
                        'या बदलासाठी अनिर्णीत CHECK निर्बंध हटवावा लागेल.',
                    unresolved_check_blocks_field_change:
                        'अनिर्णीत CHECK निर्बंधाची सुसंगतता सिद्ध करता येत नसल्याने हा बदल अवरोधित आहे.',
                    unresolved_check_conflicts_with_field_change:
                        'ही क्रिया दुसऱ्या निवडलेल्या बदलाशी विसंगत आहे.',
                    mutual_field_check:
                        'या नवीन फील्ड तपासण्या एकमेकांवर अवलंबून आहेत आणि दोन्ही निवडाव्या लागतील.',
                    blocked_prerequisite:
                        'हा बदल अवरोधित क्रियेवर अवलंबून आहे.',
                    composite_primary_key_reduction:
                        'हा बदल संमिश्र प्राथमिक की कमी करतो.',
                    composite_primary_key_change:
                        'हा बदल संमिश्र प्राथमिक की बदलतो.',
                    active_conflict:
                        'ही क्रिया दुसऱ्या निवडलेल्या बदलाशी विसंगत आहे.',
                    blocked: 'ही क्रिया लागू करता येत नाही.',
                },
                change: {
                    add: 'जोडा',
                    modify: 'बदला',
                    rename: 'नाव बदला',
                    delete: 'हटवा',
                },
                action_description: {
                    add: '{{label}} जोडा',
                    modify: '{{label}} बदला',
                    rename: '{{from}} चे नाव {{to}} करा',
                    delete: '{{label}} हटवा',
                },
                entity: {
                    table: 'तक्ता {{name}}',
                    view: 'दृश्य {{name}}',
                },
                cardinality: {
                    one: 'एक',
                    many: 'अनेक',
                },
                attributes: {
                    type: 'प्रकार',
                    nullable: 'नल अनुमत',
                    primaryKey: 'प्राथमिक की',
                    unique: 'अद्वितीय',
                    increment: 'स्वयंचलित वाढ',
                    isArray: 'अ‍ॅरे',
                    length: 'लांबी',
                    precision: 'अचूकता',
                    scale: 'स्केल',
                    default: 'डीफॉल्ट मूल्य',
                    comment: 'टिप्पणी',
                    check: 'तपासणी',
                    collation: 'कोलेशन',
                    name: 'नाव',
                    onDelete: 'हटवताना',
                    onUpdate: 'अद्ययावत करताना',
                    sourceCardinality: 'स्रोत कार्डिनॅलिटी',
                    targetCardinality: 'लक्ष्य कार्डिनॅलिटी',
                    materialized: 'मटेरियलाइज्ड',
                    indexes: 'इंडेक्स बदलले',
                    checks: 'तपासण्या बदलल्या',
                    dependencies: 'अवलंबित्वे बदलली',
                    sourceFields: 'स्रोत फील्ड बदलली',
                    targetFields: 'लक्ष्य फील्ड बदलली',
                },
            },
        },

        legal: {
            nav: {
                label: 'कायदेशीर माहिती',
                legal: 'कायदेशीर सूचना',
                privacy: 'गोपनीयता धोरण',
                terms: 'वापराच्या अटी',
                source: 'स्रोत कोड',
                home: 'मुख्यपृष्ठ',
            },
            last_updated: 'शेवटचे अद्यतन: {{date}}',
            pages: {
                legal_title: 'FoxalDB कायदेशीर सूचना',
                privacy_title: 'FoxalDB गोपनीयता धोरण',
                terms_title: 'FoxalDB वापराच्या अटी',
            },
        },

        language_select: {
            change_language: 'भाषा बदला',
        },

        on: 'चालू',
        off: 'बंद',
    },
};

export const mrMetadata: LanguageMetadata = {
    name: 'Marathi (India)',
    nativeName: 'मराठी (भारत)',
    code: 'mr',
    countryCode: 'in',
};
