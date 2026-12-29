import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/hi';
import { djangoExportNoteMessages } from '../django-export-notes/hi';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/hi';

export const hi: LanguageTranslation = {
    translation: {
        validation: {
            required: 'आवश्यक',
            required_fields: 'कृपया आवश्यक फ़ील्ड पूरे करें।',
            invalid_fields: 'कुछ फ़ील्ड पर आपका ध्यान चाहिए।',
            invalid_email: 'एक मान्य ईमेल पता दर्ज करें।',
            password_confirmation: 'पासवर्ड मेल नहीं खाते।',
            invalid: 'इस फ़ील्ड की जाँच करें।',
            too_short: 'यह बहुत छोटा है।',
            too_long: 'यह बहुत लंबा है।',
            already_used: 'यह पहले से उपयोग में है।',
        },
        errors: {
            network: 'नेटवर्क समस्या। अपना कनेक्शन जाँचकर फिर कोशिश करें।',
            forbidden: 'आपको ऐसा करने की अनुमति नहीं है।',
            not_found: 'हम इसे नहीं ढूँढ सके।',
            server: 'हमारी ओर कुछ गलत हुआ। फिर कोशिश करें।',
            too_many_requests:
                'बहुत अधिक अनुरोध। कृपया प्रतीक्षा करके फिर कोशिश करें।',
            unauthenticated: 'जारी रखने के लिए साइन इन करें।',
            session_expired: 'आपका सत्र समाप्त हो गया है। फिर साइन इन करें।',
            invalid_credentials: 'ईमेल या पासवर्ड गलत है।',
            generic: 'कुछ गलत हो गया। फिर कोशिश करें।',
        },
        toast: {
            close: 'बंद करें',
        },
        canvas_toasts: {
            incompatible_fields_title: 'फ़ील्ड प्रकार संगत नहीं हैं',
            incompatible_fields_description:
                'संबंध केवल संगत फ़ील्ड प्रकारों के बीच बनाए जा सकते हैं',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML निर्यात विफल रहा',
            generate_failed_description: 'DBML बनाया नहीं जा सका।',
            empty_field_names:
                '{{tables}} में बिना नाम वाले कुछ फ़ील्ड DBML निर्यात से बाहर रह गए।',
        },
        editor_sidebar: {
            tables: 'टेबल',
            refs: 'रेफ्स',
            dependencies: 'निर्भरताएं',
            custom_types: 'कस्टम टाइप',
            conversations: 'वार्तालाप',
            conversations_unread_aria: 'वार्तालापों में {{count}} अपठित संदेश',
            visuals: 'Visuals',
            activities: 'गतिविधि',
            share: 'साझा करें',
            tags: 'टैग',
            filters: 'फ़िल्टर',
        },
        menu: {
            actions: {
                diagram: 'डायाग्राम',
                new: 'नया...',
                open: 'खोलें...',
                save: 'सहेजें',
                import: 'डेटाबेस आयात करें',
                export: 'निर्यात करें...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQL निर्यात करें',
                export_as: 'के रूप में निर्यात करें',
                merge: 'मर्ज करें...',
                delete_diagram: 'हटाएँ',
            },
            edit: {
                edit: 'संपादित करें',
                undo: 'पूर्ववत करें',
                redo: 'पुनः करें',
                clear: 'साफ़ करें',
            },
            view: {
                view: 'देखें',
                show_sidebar: 'साइडबार दिखाएँ',
                hide_sidebar: 'साइडबार छिपाएँ',
                hide_cardinality: 'कार्डिनैलिटी छिपाएँ',
                show_cardinality: 'कार्डिनैलिटी दिखाएँ',
                hide_field_attributes: 'फ़ील्ड विशेषताएँ छिपाएँ',
                show_field_attributes: 'फ़ील्ड विशेषताएँ दिखाएँ',
                zoom_on_scroll: 'स्क्रॉल पर ज़ूम',
                show_views: 'डेटाबेस व्यू',
                theme: 'थीम',
                show_dependencies: 'निर्भरता दिखाएँ',
                hide_dependencies: 'निर्भरता छिपाएँ',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'मदद',
                docs_website: 'દસ્તાવેજીકરણ',
                join_discord: 'हमसे Discord पर जुड़ें',
            },
        },

        delete_diagram_alert: {
            title: 'आरेख हटाएँ',
            description:
                'यह क्रिया पूर्ववत नहीं की जा सकती। यह आरेख को स्थायी रूप से हटा देगी।',
            description_online:
                'यह डायग्राम हटा दिया जाएगा और 90 दिनों तक इसे वापस लाया जा सकेगा। उसके बाद इसे स्थायी रूप से हटा दिया जाएगा।',
            cancel: 'रद्द करें',
            delete: 'हटाएँ',
            delete_failed: 'आरेख हटाया नहीं जा सका।',
        },

        clear_diagram_alert: {
            title: 'आरेख साफ़ करें',
            description:
                'यह क्रिया पूर्ववत नहीं की जा सकती। यह आरेख में सभी डेटा को स्थायी रूप से हटा देगी।',
            cancel: 'रद्द करें',
            clear: 'साफ़ करें',
        },

        diagram_save: {
            failed: 'आपके बदलाव सहेजे नहीं जा सके।',
            duplicate_tag_name: 'इस नाम का टैग पहले से मौजूद है।',
            duplicate_saved_filter_name: 'इस नाम का सहेजा फ़िल्टर पहले से है।',
            stale_saved_filter: 'किसी और ने यह सहेजा फ़िल्टर बदल दिया।',
            invalid_saved_filter: 'यह सहेजा फ़िल्टर अमान्य है।',
        },

        diagram_access: {
            removed: {
                title: 'पहुँच हटा दी गई',
                description: 'अब आपके पास इस डायग्राम तक पहुँच नहीं है।',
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
            title: 'आरेख स्वचालित व्यवस्थित करें',
            description:
                'यह क्रिया आरेख में सभी तालिकाओं को पुनः व्यवस्थित कर देगी। क्या आप जारी रखना चाहते हैं?',
            reorder: 'स्वचालित व्यवस्थित करें',
            cancel: 'रद्द करें',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'कॉपी असफल',
                description: 'क्लिपबोर्ड समर्थित नहीं है',
            },
            failed: {
                title: 'कॉपी असफल',
                description: 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
            },
        },

        theme: {
            system: 'सिस्टम',
            light: 'हल्का',
            dark: 'गहरा',
        },

        zoom: {
            on: 'चालू',
            off: 'बंद',
        },

        last_saved: 'अंतिम सहेजा गया',
        saved: 'सहेजा गया',
        loading_diagram: 'आरेख लोड हो रहा है...',
        deselect_all: 'सभी को अचयनित करें',
        select_all: 'सभी को चुनें',
        delete: 'हटाएँ',
        clear: 'साफ़ करें',
        show_more: 'अधिक दिखाएँ',
        show_less: 'कम दिखाएँ',
        // TODO: Translate
        copy_to_clipboard: 'Copy to Clipboard',
        copied: 'Copied!',

        tags: {
            title: 'टैग',
            assign: 'टैग असाइन करें',
            search: 'टैग खोजें',
            no_results: 'कोई मेल खाता टैग नहीं',
            create_tag: 'टैग बनाएँ',
            open_tags_panel: 'टैग पैनल खोलें',
            empty_state: {
                title: 'कोई टैग नहीं',
                description:
                    'टैग तालिकाओं, व्यू, फ़ील्ड और संबंधों को लेबल करते हैं ताकि आप आरेख फ़िल्टर कर सकें।',
                search_description: 'कोई अन्य खोज शब्द आज़माएँ।',
            },
            create_dialog: {
                title: 'टैग बनाएँ',
                description: 'टैग नाम आरेख में अद्वितीय होने चाहिए।',
                cancel: 'रद्द करें',
                confirm_create: 'बनाएँ',
                confirm_create_and_assign: 'बनाएँ और असाइन करें',
                create_options: 'अधिक निर्माण विकल्प',
            },
        },
        side_panel: {
            view_all_options: 'सभी विकल्प देखें...',
            search_placeholder: 'खोजें...',
            tags_section: {
                title: 'टैग',
                add_tag: 'टैग जोड़ें',
                search: 'टैग खोजें',
                collapse: 'सभी समेटें',
                clear: 'फ़िल्टर साफ़ करें',
                no_results: 'आपकी खोज से कोई टैग मेल नहीं खाता।',
                empty_state: {
                    title: 'कोई टैग नहीं',
                    description:
                        'टैग तालिकाओं, व्यू, फ़ील्ड और संबंधों को चिह्नित करते हैं ताकि आरेख फ़िल्टर किया जा सके।',
                },
                name_placeholder: 'टैग का नाम',
                save_name: 'टैग का नाम सहेजें',
                empty_name: 'टैग का नाम दर्ज करें।',
                name_too_long: 'टैग नाम अधिकतम 255 अक्षरों के हो सकते हैं।',
                duplicate_name: 'इस नाम का टैग पहले से मौजूद है।',
                actions: 'टैग क्रियाएँ',
                rename: 'टैग का नाम बदलें',
                delete: 'टैग हटाएँ',
                assignments: 'असाइनमेंट',
                assignment_count_one: '1 असाइनमेंट',
                assignment_count_other: '{{count}} असाइनमेंट',
                unused: 'अप्रयुक्त',
                no_assignments: 'कोई असाइनमेंट नहीं',
                remove_assignment: '{{name}} का असाइनमेंट हटाएँ',
                locate: '{{name}} ढूँढें',
                hidden: '{{name}} मौजूदा फ़िल्टर से छिपा है।',
                groups: {
                    tables: 'तालिकाएँ',
                    views: 'व्यू',
                    fields: 'फ़ील्ड',
                    relationships: 'संबंध',
                },
                delete_dialog: {
                    title: 'टैग हटाएँ',
                    description:
                        'टैग "{{name}}" {{count}} असाइनमेंट के साथ हटा दिया जाएगा। इस टैग का उपयोग करने वाले फ़िल्टर बदल सकते हैं। तालिकाएँ, व्यू, फ़ील्ड और संबंध नहीं हटते।',
                    confirm: 'टैग हटाएँ',
                    cancel: 'रद्द करें',
                },
            },
            filters_section: {
                title: 'फ़िल्टर',
                match_label: 'मिलान',
                match: {
                    any: 'कोई भी',
                    all: 'सभी',
                    none: 'कोई नहीं',
                    any_hint: 'कम से कम एक चुना हुआ टैग',
                    all_hint: 'हर चुना हुआ टैग',
                    none_hint: 'चुने हुए टैग में से कोई नहीं',
                },
                summary: {
                    no_constraint: 'कोई टैग प्रतिबंध नहीं',
                    selected: '{{count}} चुने गए',
                },
                clear: 'साफ़ करें',
                empty: 'इस आरेख पर कोई टैग नहीं',
                tabs: {
                    schemas: 'स्कीमा',
                },
                areas: {
                    no_constraint: 'कोई क्षेत्र बाधा नहीं',
                    empty: 'इस आरेख में कोई क्षेत्र नहीं है',
                    color: 'क्षेत्र का रंग',
                },
                schemas: {
                    no_constraint: 'कोई स्कीमा बाधा नहीं',
                    empty: 'इस आरेख में कोई स्कीमा नहीं है',
                },
                query: {
                    empty: 'कोई शर्त नहीं',
                    empty_state: {
                        title: 'कोई फ़िल्टर नहीं',
                        description: 'शुरू करने के लिए शर्त या समूह जोड़ें',
                        add_condition: 'शर्त जोड़ें',
                        add_group: 'समूह जोड़ें',
                    },
                    add: 'जोड़ें',
                    add_condition: 'शर्त',
                    add_group: 'समूह',
                    delete_all: 'सभी हटाएँ',
                    delete_condition: 'शर्त हटाएँ',
                    delete_group: 'समूह हटाएँ',
                    remove: 'हटाएँ',
                    status_active: 'सक्रिय शर्त',
                    status_incomplete: 'अपूर्ण शर्त लागू नहीं',
                    collapse_group: 'समूह समेटें',
                    expand_group: 'समूह फैलाएँ',
                    group_incomplete_warning: 'इस समूह में अपूर्ण शर्तें हैं',

                    group_operator: 'समूह ऑपरेटर',
                    views_hidden:
                        'व्यू देखें मेनू से छिपे हैं। यह फ़िल्टर व्यू को लक्षित कर सकता है, लेकिन डेटाबेस व्यू चालू होने तक वे कैनवास पर नहीं दिखते।',
                    too_complex:
                        'यह फ़िल्टर बहुत जटिल है। लागू करने से पहले इसे सरल करें।',
                    target: {
                        label: 'लक्ष्य',
                        table: 'तालिका',
                        field: 'फ़ील्ड',
                        relationship: 'संबंध',
                        view: 'व्यू',
                    },
                    property: {
                        label: 'गुण',
                        tag: 'टैग',
                        area: 'क्षेत्र',
                        schema: 'स्कीमा',
                        name: 'नाम',
                    },
                    operator: {
                        label: 'ऑपरेटर',
                        is_any_of: 'इनमें से कोई',
                        is_all_of: 'ये सभी',
                        is_none_of: 'इनमें से कोई नहीं',
                        contains: 'शामिल है',
                        does_not_contain: 'शामिल नहीं है',
                        starts_with: 'इससे शुरू',
                        ends_with: 'इस पर समाप्त',
                        is: 'है',
                        is_not: 'नहीं है',
                    },
                    operator_group: {
                        and: 'और',
                        or: 'या',
                    },
                    value: {
                        label: 'मान',
                        tags: 'टैग',
                        areas: 'क्षेत्र',
                        schemas: 'स्कीमा',
                        name_placeholder: 'नाम',
                        select: 'चुनें',
                        summary_more: '{{name}} +{{count}}',
                        none: 'मान चुनें',
                        selected: '{{count}} चुने गए',
                        empty_options: 'चुनने के लिए कुछ नहीं',
                    },
                },
                saved: {
                    tab_editor: 'संपादक',
                    tab_saved: 'सहेजे गए',
                    custom_filter: 'कस्टम फ़िल्टर',
                    save: 'सहेजें',
                    save_as: 'इस रूप में सहेजें',
                    save_menu: 'और सहेजने के विकल्प',
                    saved_state: 'सहेजा गया',
                    unsaved_changes: 'बिना सहेजे बदलाव',
                    invalid: 'अमान्य फ़िल्टर',
                    invalid_tooltip:
                        'यह सहेजा फ़िल्टर किसी ऐसी चीज़ को संदर्भित करता है जो अब मौजूद नहीं है।',
                    missing_reference:
                        'यह शर्त किसी ऐसी चीज़ को संदर्भित करती है जो अब मौजूद नहीं है।',
                    definition_changed: 'साझा सहेजा फ़िल्टर बदल गया है।',
                    detached:
                        'यह सहेजा फ़िल्टर हटा दिया गया था। इसे नए फ़िल्टर के रूप में सहेजें।',
                    reload: 'फिर लोड करें',
                    search_placeholder: 'फ़िल्टर खोजें...',
                    empty_title: 'कोई सहेजा फ़िल्टर नहीं',
                    empty_description:
                        'इस आरेख पर दोबारा इस्तेमाल करने के लिए फ़िल्टर सहेजें।',
                    no_results: 'इस खोज से कोई सहेजा फ़िल्टर मेल नहीं खाता।',
                    clear_search: 'साफ़ करें',
                    active: 'सक्रिय फ़िल्टर',
                    actions: '{{name}} की क्रियाएँ',
                    duplicate: 'डुप्लिकेट',
                    delete: 'हटाएँ',
                    delete_title: 'सहेजा फ़िल्टर हटाएँ',
                    delete_description:
                        'सहेजा फ़िल्टर "{{name}}" हटा दिया जाएगा।',
                    cancel: 'रद्द करें',
                    name_label: 'फ़िल्टर का नाम',
                    name_description: 'इस सहेजे फ़िल्टर के लिए नाम चुनें।',
                    create_title: 'फ़िल्टर सहेजें',
                    save_as_title: 'इस रूप में सहेजें',
                    empty_name: 'नाम दर्ज करें।',
                    duplicate_name: 'इस नाम का सहेजा फ़िल्टर पहले से है।',
                    name_too_long: 'अधिकतम 255 अक्षर लिखें।',
                    unsaved_title: 'बिना सहेजे बदलाव',
                    unsaved_description:
                        'वर्तमान फ़िल्टर में ऐसे बदलाव हैं जो सहेजे नहीं गए।',
                    unsaved_confirm: 'जारी रखें',
                    unsaved_cancel: 'रद्द करें',
                },
            },
            tables_section: {
                tables: 'तालिकाएँ',
                add_table: 'तालिका जोड़ें',
                add_view: 'व्यू जोड़ें',
                filter: 'फ़िल्टर',
                collapse: 'सभी को संक्षिप्त करें',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'फ़ील्ड्स',
                    nullable: 'Nullable?',
                    primary_key: 'प्राथमिक कुंजी',
                    indexes: 'सूचकांक',
                    check_constraints: 'जाँच प्रतिबंध',
                    comments: 'टिप्पणियाँ',
                    no_comments: 'कोई टिप्पणी नहीं',
                    add_field: 'फ़ील्ड जोड़ें',
                    add_index: 'सूचकांक जोड़ें',
                    add_check: 'जाँच जोड़ें',
                    index_select_fields: 'फ़ील्ड्स चुनें',
                    no_types_found: 'कोई प्रकार नहीं मिला',
                    field_name: 'नाम',
                    field_type: 'प्रकार',
                    field_actions: {
                        menu_title: 'फ़ील्ड विकल्प',
                        attributes: 'विशेषताएँ',
                        title: 'फ़ील्ड विशेषताएँ',
                        open_discussion: 'वार्तालाप खोलें',
                        unique: 'अद्वितीय',
                        auto_increment: 'ऑटो इंक्रीमेंट',
                        comments: 'टिप्पणियाँ',
                        no_comments: 'कोई टिप्पणी नहीं',
                        delete_field: 'फ़ील्ड हटाएँ',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'Precision',
                        scale: 'Scale',
                    },
                    index_actions: {
                        title: 'सूचकांक विशेषताएँ',
                        name: 'नाम',
                        unique: 'अद्वितीय',
                        index_type: 'इंडेक्स प्रकार',
                        delete_index: 'सूचकांक हटाएँ',
                    },
                    check_constraint_actions: {
                        title: 'जाँच प्रतिबंध',
                        expression: 'अभिव्यक्ति',
                        delete: 'प्रतिबंध हटाएं',
                    },
                    table_actions: {
                        title: 'तालिका क्रियाएँ',
                        open_discussion: 'वार्तालाप खोलें',
                        change_schema: 'स्कीमा बदलें',
                        add_field: 'फ़ील्ड जोड़ें',
                        add_index: 'सूचकांक जोड़ें',
                        duplicate_table: 'तालिका की प्रतिलिपि बनाएँ',
                        delete_table: 'तालिका हटाएँ',
                    },
                },
                empty_state: {
                    title: 'कोई तालिकाएँ नहीं',
                    description: 'शुरू करने के लिए एक तालिका बनाएँ',
                },
            },
            refs_section: {
                refs: 'रेफ्स',
                filter: 'फ़िल्टर',
                clear: 'फ़िल्टर साफ़ करें',
                no_results:
                    'आपके फ़िल्टर से मेल खाने वाले कोई संदर्भ नहीं मिले।',
                collapse: 'सभी को संक्षिप्त करें',
                add_relationship: 'संबंध जोड़ें',
                relationships: 'संबंध',
                dependencies: 'निर्भरताएँ',
                relationship: {
                    relationship: 'संबंध',
                    primary: 'प्राथमिक तालिका',
                    foreign: 'संबंधित तालिका',
                    cardinality: 'कार्डिनैलिटी',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'हटाएँ',
                    switch_tables: 'टेबल बदलें',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'क्रियाएँ',
                        open_discussion: 'वार्तालाप खोलें',
                        delete_relationship: 'हटाएँ',
                    },
                },
                dependency: {
                    dependency: 'निर्भरता',
                    table: 'तालिका',
                    dependent_table: 'आश्रित दृश्य',
                    delete_dependency: 'हटाएँ',
                    dependency_actions: {
                        title: 'क्रियाएँ',
                        delete_dependency: 'हटाएँ',
                    },
                },
                empty_state: {
                    title: 'कोई संबंध नहीं',
                    description: 'शुरू करने के लिए एक संबंध बनाएँ',
                },
            },

            areas_section: {
                areas: 'क्षेत्र',
                add_area: 'क्षेत्र जोड़ें',
                filter: 'फ़िल्टर',
                clear: 'फ़िल्टर साफ़ करें',
                no_results:
                    'आपके फ़िल्टर से मेल खाने वाला कोई क्षेत्र नहीं मिला।',

                area: {
                    area_actions: {
                        title: 'क्षेत्र क्रियाएं',
                        edit_name: 'नाम संपादित करें',
                        delete_area: 'क्षेत्र हटाएं',
                    },
                },
                empty_state: {
                    title: 'कोई क्षेत्र नहीं',
                    description: 'शुरू करने के लिए एक क्षेत्र बनाएं',
                },
            },

            visuals_section: {
                visuals: 'Visuals',
                tabs: {
                    areas: 'क्षेत्र',
                    notes: 'नोट्स',
                },
            },

            notes_section: {
                filter: 'फ़िल्टर',
                add_note: 'नोट जोड़ें',
                no_results: 'कोई नोट नहीं मिला',
                clear: 'फ़िल्टर साफ़ करें',
                empty_state: {
                    title: 'कोई नोट नहीं',
                    description:
                        'कैनवास पर टेक्स्ट एनोटेशन जोड़ने के लिए एक नोट बनाएं',
                },
                note: {
                    empty_note: 'खाली नोट',
                    note_actions: {
                        title: 'नोट क्रियाएं',
                        edit_content: 'सामग्री संपादित करें',
                        delete_note: 'नोट हटाएं',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'कस्टम प्रकार',
                filter: 'फ़िल्टर',
                clear: 'फ़िल्टर साफ़ करें',
                no_results:
                    'आपके फ़िल्टर से मेल खाने वाला कोई कस्टम प्रकार नहीं मिला।',
                new_type: 'नया प्रकार',
                empty_state: {
                    title: 'कोई कस्टम प्रकार नहीं',
                    description:
                        'जब आपके डेटाबेस में उपलब्ध होंगे तो कस्टम प्रकार यहाँ दिखाई देंगे',
                },
                custom_type: {
                    kind: 'प्रकार',
                    enum_values: 'Enum मान',
                    composite_fields: 'फ़ील्ड',
                    no_fields: 'कोई फ़ील्ड परिभाषित नहीं',
                    no_values: 'कोई enum मान परिभाषित नहीं',
                    field_name_placeholder: 'फ़ील्ड का नाम',
                    field_type_placeholder: 'प्रकार चुनें',
                    add_field: 'फ़ील्ड जोड़ें',
                    no_fields_tooltip:
                        'इस कस्टम प्रकार के लिए कोई फ़ील्ड परिभाषित नहीं',
                    custom_type_actions: {
                        title: 'क्रियाएं',
                        highlight_fields: 'फ़ील्ड हाइलाइट करें',
                        delete_custom_type: 'हटाएं',
                        clear_field_highlight: 'हाइलाइट हटाएं',
                    },
                    delete_custom_type: 'प्रकार हटाएं',
                },
            },
            conversations_section: {
                title: 'वार्तालाप',
                tabs_label: 'वार्तालाप',
                tabs: {
                    active: 'सक्रिय',
                    archives: 'संगृहीत',
                },
                loading: 'वार्तालाप लोड हो रहे हैं…',
                filter: 'फ़िल्टर',
                clear: 'फ़िल्टर साफ़ करें',
                no_results_title: 'कोई परिणाम नहीं',
                no_results_description:
                    'आपके फ़िल्टर से मेल खाती कोई बातचीत नहीं मिली।',

                type_filter: {
                    trigger: 'प्रकार',
                    label: 'प्रकार से फ़िल्टर करें',
                    trigger_aria: 'बातचीत प्रकार से फ़िल्टर करें',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'पुनः प्रयास करें',
                dismiss: 'Dismiss',
                read_only: 'केवल पढ़ने योग्य',
                deleted_user: 'हटाया गया उपयोगकर्ता',
                unread: {
                    badge_aria: '{{count}} अपठित संदेश',
                },
                inactive: {
                    title: 'वार्तालाप unavailable',
                    description:
                        'वार्तालाप are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'कोई वार्तालाप नहीं',
                    active_description: 'शुरू करने के लिए एक वार्तालाप बनाएँ',
                    archives_title: 'No archived वार्तालाप',
                    archives_description:
                        'Archived वार्तालाप will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load वार्तालाप',
                    load_description:
                        'Something went wrong while loading वार्तालाप. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'वार्तालाप खोलें',
                    start: 'वार्तालाप शुरू करें',
                    pending: 'वार्तालाप शुरू हो रहा है…',
                    diagram_name: 'आरेख',
                    open_aria: '{{name}} के लिए वार्तालाप खोलें',
                    start_aria: '{{name}} के लिए वार्तालाप शुरू करें',
                    open_tooltip: '{{name}} के लिए वार्तालाप खोलें',
                    start_tooltip: '{{name}} के लिए वार्तालाप शुरू करें',
                    pending_tooltip:
                        '{{name}} के लिए वार्तालाप शुरू हो रहा है…',
                    action_tooltip: 'वार्तालाप',
                    unavailable_description:
                        'आप इस आरेख पर वार्तालाप शुरू नहीं कर सकते।',
                    errors: {
                        validation: 'यह लक्ष्य वार्तालाप के लिए मान्य नहीं है।',
                        forbidden:
                            'आपके पास यह वार्तालाप शुरू करने की अनुमति नहीं है।',
                        not_found: 'यह लक्ष्य आरेख पर अब उपलब्ध नहीं है।',
                        conflict:
                            'अभी यह वार्तालाप शुरू नहीं हो सका। कृपया पुनः प्रयास करें।',
                        generic:
                            'यह वार्तालाप खोला नहीं जा सका। कृपया पुनः प्रयास करें।',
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
                    no_messages: 'अभी कोई संदेश नहीं',
                    last_activity: 'अंतिम गतिविधि',
                    open_aria: '{{target}} के लिए बातचीत खोलें',
                    focus_target_aria: 'आरेख पर {{target}} दिखाएँ',
                    author_tooltip: '{{name}} का अंतिम संदेश',
                    author_missing_tooltip: 'लेखक की जानकारी नहीं',
                    actions: {
                        menu_aria: 'वार्तालाप विकल्प',
                        open: 'खोलें',
                        delete: 'हटाएँ',
                    },
                    delete_dialog: {
                        title: 'वार्तालाप हटाएँ?',
                        description:
                            'यह इस वार्तालाप और उसके सभी संदेशों को स्थायी रूप से हटा देगा।',
                        cancel: 'रद्द करें',
                        confirm: 'हटाएँ',
                        deleting: 'हटाया जा रहा है…',
                        errors: {
                            delete_failed:
                                'यह वार्तालाप हटाया नहीं जा सका। कृपया पुनः प्रयास करें।',
                            forbidden:
                                'आपके पास इस वार्तालाप को हटाने की अनुमति नहीं है।',
                            not_found: 'यह वार्तालाप अब उपलब्ध नहीं है।',
                        },
                    },
                },
                detail: {
                    back: 'वापस',
                    back_aria: 'बातचीत सूची पर वापस जाएँ',
                    loading: 'संदेश लोड हो रहे हैं…',
                    loading_more: 'पुराने संदेश लोड हो रहे हैं…',
                    load_older: 'पुराने संदेश लोड करें',
                    new_messages_badge_one: '1 नया संदेश',
                    new_messages_badge_other: '{{count}} नए संदेश',
                    new_messages_badge_label_one: 'नया संदेश',
                    new_messages_badge_label_other: 'नए संदेश',
                    new_messages_badge_aria_one: 'नए संदेश पर जाएँ',
                    new_messages_badge_aria_other:
                        '{{count}} नए संदेशों पर जाएँ',
                    empty: {
                        title: 'कोई संदेश नहीं',
                        description: 'इस बातचीत में कोई संदेश नहीं है।',
                    },
                    errors: {
                        load_title: 'संदेश लोड नहीं हो सके',
                        load_description:
                            'संदेश लोड करते समय समस्या हुई। कृपया पुनः प्रयास करें।',
                    },
                    archive_banner: {
                        title: 'संग्रहीत बातचीत',
                        description:
                            'यह बातचीत केवल पढ़ने योग्य है। संदेश जोड़े, संपादित या हटाए नहीं जा सकते।',
                    },
                    metadata: {
                        status_label: 'स्थिति',
                        status_active: 'सक्रिय',
                        status_archived: 'संग्रहीत',
                        message_count_label: 'संदेशों की संख्या',
                        message_count: '{{count}} संदेश',
                    },
                    message: {
                        edited: '(संपादित)',
                        edited_aria: 'संदेश संपादित किया गया',
                        day_separator: {
                            today: 'आज',
                            yesterday: 'कल',
                        },
                        actions: {
                            title: 'संदेश क्रियाएँ',
                            edit: 'संपादित करें',
                            delete: 'हटाएँ',
                        },
                        reactions: {
                            add_aria: 'प्रतिक्रिया जोड़ें',
                            add_tooltip: 'प्रतिक्रिया जोड़ें',
                            picker_loading: 'इमोजी पिकर लोड हो रहा है…',
                            picker_aria_label: 'इमोजी पिकर',
                            picker_search_placeholder: 'इमोजी खोजें…',
                            picker_empty: 'कोई इमोजी नहीं मिला।',
                            chip_aria: '{{emoji}} प्रतिक्रिया, {{count}}',
                            preview_and_others_one: 'और {{count}} अन्य',
                            preview_and_others_other: 'और {{count}} अन्य',
                            errors: {
                                generic:
                                    'प्रतिक्रिया अपडेट नहीं हो सकी। कृपया पुनः प्रयास करें।',
                                forbidden:
                                    'आपको इस संदेश पर प्रतिक्रिया देने की अनुमति नहीं है।',
                                archived:
                                    'यह वार्तालाप संग्रहीत है और प्रतिक्रियाएँ केवल पढ़ने योग्य हैं।',
                                not_found: 'यह संदेश अब उपलब्ध नहीं है।',
                                invalid_emoji: 'यह इमोजी मान्य नहीं है।',
                            },
                        },
                    },
                    composer: {
                        label: 'संदेश',
                        placeholder: 'संदेश लिखें…',
                        submit: 'भेजें',
                        submitting: 'भेजा जा रहा है…',
                        form_aria_label: 'नया वार्तालाप संदेश',
                        keyboard_hint:
                            'भेजने के लिए Enter दबाएँ। नई पंक्ति के लिए Shift+Enter।',
                        counter_aria_label:
                            '{{count}} / {{max}} वर्ण उपयोग किए गए',
                        errors: {
                            empty: 'भेजने के लिए संदेश दर्ज करें।',
                            too_long: 'संदेश 2000 वर्णों से अधिक नहीं हो सकते।',
                            create_failed:
                                'संदेश नहीं भेजा जा सका। कृपया पुनः प्रयास करें।',
                        },
                    },
                    edit: {
                        label: 'संदेश',
                        form_aria_label: 'वार्तालाप संदेश संपादित करें',
                        save: 'सहेजें',
                        saving: 'सहेजा जा रहा है…',
                        cancel: 'रद्द करें',
                        counter_aria_label:
                            '{{count}} / {{max}} वर्ण उपयोग किए गए',
                        errors: {
                            empty: 'सहेजने के लिए संदेश दर्ज करें।',
                            too_long: 'संदेश 2000 वर्णों से अधिक नहीं हो सकते।',
                            update_failed:
                                'संदेश अपडेट नहीं हो सका। कृपया पुनः प्रयास करें।',
                        },
                    },
                    delete_dialog: {
                        title: 'संदेश हटाएँ',
                        description:
                            'क्या आप वाकई इस संदेश को हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकती।',
                        cancel: 'रद्द करें',
                        confirm: 'हटाएँ',
                        deleting: 'हटाया जा रहा है…',
                        errors: {
                            delete_failed:
                                'यह संदेश हटाया नहीं जा सका। कृपया पुनः प्रयास करें।',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'आपके पास इस संदेश को बदलने की अनुमति नहीं है।',
                        archived:
                            'यह वार्तालाप संग्रहीत है और केवल-पढ़ने योग्य है।',
                        not_found: 'यह वार्तालाप या संदेश अब उपलब्ध नहीं है।',
                    },
                },

                targets: {
                    diagram: 'आरेख',
                    table: 'तालिका',
                    field: 'फ़ील्ड',
                    relationship: 'संबंध',
                    unknown: 'वार्तालाप',
                },
                target_labels: {
                    diagram: 'आरेख',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'हटाई गई तालिका',
                    missing_field: 'हटाया गया फ़ील्ड',
                    missing_relationship: 'हटाया गया संबंध',
                    unknown: 'वार्तालाप',
                },
            },
            activities_section: {
                title: 'गतिविधि',
                filter: 'फ़िल्टर',
                clear: 'फ़िल्टर साफ़ करें',
                no_results: 'आपके फ़िल्टर से मेल खाती कोई गतिविधि नहीं मिली।',
                loading: 'गतिविधि लोड हो रही है…',
                retry: 'पुनः प्रयास करें',
                type_filter: {
                    trigger: 'प्रकार',
                    label: 'प्रकार से फ़िल्टर करें',
                    trigger_aria: 'गतिविधि प्रकार से फ़िल्टर करें',
                },
                types: {
                    diagram: 'आरेख',
                    table: 'तालिका',
                    field: 'फ़ील्ड',
                    relationship: 'संबंध',
                    note: 'नोट',
                    area: 'क्षेत्र',
                    dependency: 'निर्भरता',
                },
                you: 'आप',
                unknown_user: 'कोई व्यक्ति',
                empty_state: {
                    title: 'अभी तक कोई गतिविधि नहीं',
                    description: 'हाल के बदलाव देखने के लिए संपादन शुरू करें।',
                },
                errors: {
                    load_failed: 'गतिविधि लोड नहीं हो सकी।',
                },
                actions: {
                    add_tables: '{{user}} ने तालिका {{table}} जोड़ी',
                    remove_tables: '{{user}} ने एक तालिका हटाई',
                    add_field: '{{user}} ने फ़ील्ड {{field}} जोड़ा',
                    remove_field: '{{user}} ने एक फ़ील्ड हटाया',
                    update_field: '{{user}} ने फ़ील्ड {{field}} अपडेट किया',
                    add_relationships: '{{user}} ने एक संबंध जोड़ा',
                    remove_relationships: '{{user}} ने एक संबंध हटाया',
                    update_relationship: '{{user}} ने एक संबंध अपडेट किया',
                    add_notes: '{{user}} ने एक नोट जोड़ा',
                    remove_notes: '{{user}} ने एक नोट हटाया',
                    add_areas: '{{user}} ने एक क्षेत्र जोड़ा',
                    remove_areas: '{{user}} ने एक क्षेत्र हटाया',
                    add_dependencies: '{{user}} ने एक निर्भरता जोड़ी',
                    remove_dependencies: '{{user}} ने एक निर्भरता हटाई',
                    fallback: '{{user}} ने आरेख अपडेट किया',
                },
            },
            share_section: {
                title: 'साझा करें',
                tabs_label: 'साझा करने के विकल्प',
                tabs: {
                    collaborators: 'सहयोगी',
                    public_link: 'सार्वजनिक लिंक',
                },
                collaborators: {
                    description:
                        'संपादक या दर्शक पहुंच के साथ सहयोगियों को आमंत्रित करें। उनके पास पहले से FoxalDB खाता होना चाहिए।',
                    filter: 'फ़िल्टर',
                    clear: 'फ़िल्टर साफ़ करें',
                    no_results_title: 'कोई परिणाम नहीं',
                    no_results_description:
                        'आपके फ़िल्टर से मेल खाने वाला कोई सहयोगी नहीं मिला।',
                    role_filter: {
                        trigger: 'भूमिका',
                        label: 'भूमिका के अनुसार फ़िल्टर',
                        trigger_aria: 'सहयोगी भूमिका के अनुसार फ़िल्टर',
                    },
                },
                public_link: {
                    title: 'सार्वजनिक लिंक',
                    description:
                        'अपने आरेख का केवल-पढ़ने योग्य स्नैपशॉट लिंक वाले किसी के साथ साझा करें।',
                    coming_soon: 'जल्द आ रहा है।',
                },
                loading: 'सहयोगी लोड हो रहे हैं…',
                retry: 'पुनः प्रयास करें',
                errors: {
                    load_failed: 'सहयोगी लोड नहीं हो सके।',
                },
                member_actions: {
                    title: 'सहयोगी क्रियाएँ',
                    trigger_aria: 'सहयोगी क्रियाएँ',
                    role: 'भूमिका',
                    remove: 'सहयोगी हटाएँ',
                },
            },
        },

        toolbar: {
            zoom_in: 'ज़ूम इन',
            zoom_out: 'ज़ूम आउट',
            save: 'सहेजें',
            show_all: 'सभी दिखाएँ',
            undo: 'पूर्ववत करें',
            redo: 'पुनः करें',
            reorder_diagram: 'आरेख स्वचालित व्यवस्थित करें',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'ओवरलैपिंग तालिकाओं को हाइलाइट करें',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'अपना DBMS चुनें',
                description: 'अपने नए डायग्राम के लिए डेटाबेस सिस्टम चुनें।',
                search_placeholder: 'डेटाबेस प्रबंधन प्रणाली खोजें…',
                search_no_results:
                    'आपकी खोज से कोई डेटाबेस प्रबंधन प्रणाली मेल नहीं खाती।',
                clear_search: 'खोज साफ़ करें',
                primary_group: 'प्राथमिक डेटाबेस',
                other_group: 'अन्य डेटाबेस',
            },

            destination: {
                aria_label: 'नया आरेख कहाँ सहेजना है',
            },

            choose_creation_destination: {
                title: 'यह आरेख कहाँ सहेजना है?',
                description:
                    'चुनें कि इसे केवल इस डिवाइस पर रखना है या अपने FoxalDB खाते के साथ सिंक करना है।',
                device_description:
                    'केवल इस ब्राउज़र में सहेजा गया। त्वरित ऑफ़लाइन मसौदों के लिए उपयुक्त।',
                online_description:
                    'आपके खाते में सहेजा गया; अन्य डिवाइस पर साइन इन करने पर उपलब्ध।',
                remember_choice: 'अगली बार मेरी पसंद याद रखें',
                back: 'वापस',
                create: 'आरेख बनाएँ',
                save_preference_error_title: 'पसंद सहेजी नहीं गई',
                save_preference_error_description:
                    'आरेख बन गया, लेकिन डिफ़ॉल्ट गंतव्य सहेजा नहीं जा सका। इसे सेटिंग्स में बदल सकते हैं।',
            },

            choose_intent: {
                title: 'आप क्या करना चाहते हैं?',
                description: '{{database}} के लिए एक नया डायग्राम बनाएं।',
                create_empty: 'खाली डायग्राम बनाएं',
                create_empty_description:
                    'खुद टेबल जोड़कर शुरुआत से शुरू करें।',
                import: 'आयात करें',
                import_description:
                    'फ़ाइल, चिपकाए गए टेक्स्ट या अपने डेटाबेस से।',
                back: 'वापस',
            },

            choose_import_method: {
                title: 'आप कैसे आयात करना चाहते हैं?',
                description: 'अपने {{database}} आरेख के लिए स्रोत चुनें।',
                from_file: 'फ़ाइल या चिपकाया टेक्स्ट',
                from_file_description:
                    'SQL, DBML, JSON, प्रोजेक्ट आर्काइव (.zip).',
                from_database: 'मौजूदा डेटाबेस',
                from_database_description:
                    'अपने डेटाबेस में क्वेरी चलाएँ और परिणाम चिपकाएँ।',
                back: 'वापस',
            },

            import_from_database: {
                title: 'मौजूदा डेटाबेस से आयात करें',
                description:
                    'जब आपके पास SQL या DBML स्कीमा फ़ाइल न हो तो इसका उपयोग करें। अपने डेटाबेस में क्वेरी चलाएँ, फिर नीचे परिणाम पेस्ट करें।',
                database_edition: 'डेटाबेस संस्करण',
                edition_regular: 'सामान्य',
                run_query: 'अपने डेटाबेस में यह क्वेरी चलाएँ',
                client_sql: 'SQL',
                paste_result: 'परिणाम पेस्ट करें',
                paste_result_placeholder: 'क्वेरी का परिणाम यहाँ पेस्ट करें…',
                check_result: 'परिणाम जाँचें',
                valid_result: 'परिणाम मान्य लगता है।',
                invalid_result:
                    'परिणाम सत्यापित नहीं हो सका। सामग्री जाँचें और पुनः प्रयास करें।',
                truncated_result:
                    'परिणाम कटा हुआ हो सकता है। SQL क्लाइंट सेटिंग समायोजित करें और क्वेरी फिर चलाएँ।',
                waiting_for_result:
                    'जारी रखने के लिए क्वेरी का परिणाम पेस्ट करें।',
                unsupported_database:
                    'इस डेटाबेस प्रकार के लिए स्कीमा निष्कर्षण उपलब्ध नहीं है।',
                import_failed:
                    'डेटाबेस स्कीमा आयात नहीं हो सका। परिणाम जाँचें और पुनः प्रयास करें।',
                back: 'वापस',
                import: 'आयात करें',
            },

            import_schema: {
                title: 'अपना स्कीमा पेस्ट करें',
                textarea_label: 'स्कीमा सामग्री',
                source_placeholder:
                    'SQL, DBML या JSON चिपकाएँ, या फ़ाइल छोड़ें…',
                auto_detect_hint: 'हम प्रारूप को स्वचालित रूप से पहचानेंगे।',
                or_divider: 'या',
                choose_file: 'फ़ाइल चुनें',
                choose_file_or_project: 'फ़ाइल या प्रोजेक्ट चुनें',
                supported_formats_hint:
                    'समर्थित: SQL, DBML, JSON, प्रोजेक्ट आर्काइव (.zip)',
                privacy_info: {
                    link_label: 'अधिक जानकारी…',
                    title: 'गोपनीयता और समर्थित प्रारूप',
                    intro_import:
                        'फ़ाइल चुनने से पहले, जानें कि आयात के दौरान FoxalDB आपके डेटा को कैसे संभालता है।',
                    intro_merge:
                        'फ़ाइल चुनने से पहले, जानें कि मर्ज के लिए FoxalDB आपके डेटा को कैसे संभालता है। प्रोजेक्ट आर्काइव आपके डिवाइस पर रहते हैं; तुलना के लिए केवल तैयार स्कीमा भेजी जाती है।',
                    highlights: {
                        no_execution:
                            'आयात केवल स्थैतिक विश्लेषण का उपयोग करता है — आपका कोड कभी निष्पादित नहीं होता।',
                        no_full_upload:
                            'पूरे प्रोजेक्ट आर्काइव कभी सर्वर पर अपलोड नहीं होते।',
                        filtered_files:
                            'केवल स्कीमा-संबंधित फ़ाइलें रखी जाती हैं; .env, vendor/, node_modules/ और tests/ बाहर रखे जाते हैं।',
                    },
                    simple_formats_title: 'SQL, DBML और JSON',
                    simple_formats_description:
                        'पूरी तरह आपके ब्राउज़र में संसाधित। अधिकतम फ़ाइल आकार: {{sizeMb}} MB।',
                    project_archives_title: 'प्रोजेक्ट आर्काइव (.zip)',
                    project_archives_description:
                        'आर्काइव स्थानीय रूप से खोला जाता है और केवल स्कीमा-संबंधित फ़ाइलें निकाली जाती हैं। अधिकतम आर्काइव आकार: {{sizeMb}} MB।',
                    excluded_paths:
                        'कभी शामिल नहीं: .env, vendor/, node_modules/, tests/ और अन्य गैर-स्कीमा स्रोत फ़ाइलें।',
                    table: {
                        framework: 'फ्रेमवर्क',
                        files: 'विश्लेषित फ़ाइलें',
                        processing: 'प्रसंस्करण',
                        processing_local: 'केवल ब्राउज़र',
                        processing_remote: 'सर्वर (साइन-इन आवश्यक)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'वापस',
                },
                change_file_aria: 'फ़ाइल बदलें, वर्तमान: {{name}}',
                selected_file: 'चयनित फ़ाइल: {{name}}',
                back: 'वापस',
                import: 'आयात करें',
                mismatch: {
                    title: 'यह स्कीमा {{detected}} जैसा लगता है, लेकिन आपने {{selected}} चुना है।',
                    description:
                        'पहचाने गए डेटाबेस प्रकार पर स्विच करें या दूसरा चुनने के लिए वापस जाएं।',
                    switch: '{{database}} पर स्विच करें',
                    go_back: 'वापस',
                },
                ambiguous: {
                    title: 'स्रोत DBMS चुनें',
                    multiple_dbms_title: 'कई DBMS का पता चला',
                    selection_help_percentages:
                        'प्रतिशत प्रत्येक DBMS के लिए SQL बोली मिलान सूचकांक दर्शाते हैं।',
                    selection_help_recommended:
                        'सितारा अनुशंसित DBMS को चिह्नित करता है।',
                    selection_help_aria:
                        'प्रतिशत और अनुशंसा के बारे में सहायता',
                    confidence_explanation:
                        'प्रतिशत प्रत्येक DBMS के लिए पाए गए SQL बोली के मिलान सूचकांक को दर्शाते हैं।',
                    description:
                        'SQL बोली स्वचालित रूप से पहचानी नहीं जा सकी। पुष्टि करें कि यह स्कीमा किस DBMS से आया है।',
                    choose_source: 'स्रोत DBMS चुनें',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% विश्वास, स्वचालित पहचान)',
                    recommended_tooltip: 'अनुशंसित DBMS',
                    recommended_aria: '{{database}}, अनुशंसित DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS असंगति',
                        mismatch_description:
                            'फ़ाइल {{detected}} दर्शाती है, लेकिन आपने {{selected}} चुना था।',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'इस आयात के लिए लागू करने के लिए विकल्प चुनें।',
                        selection_help_percentages:
                            'प्रतिशत प्रत्येक DBMS के लिए मिलान सूचकांक दर्शाते हैं।',
                        selection_help_recommended:
                            'सितारा फ़ाइल में बताए गए DBMS को चिह्नित करता है।',
                        selection_help_aria:
                            'प्रतिशत और अनुशंसा के बारे में सहायता',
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
                    dialect: '{{database}} का पता चला',
                    dbml: 'DBML का पता चला',
                    metadata_json: 'मेटाडेटा JSON का पता चला',
                    diagram_json: 'डायग्राम JSON का पता चला',
                    invalid_diagram_json: 'अमान्य डायग्राम JSON',
                    sql_ambiguous_title: 'SQL का पता चला',
                    sql_ambiguous_description: 'डेटाबेस की पहचान नहीं हो सकी।',
                    clickhouse_unsupported: 'ClickHouse SQL का पता चला',
                    unsupported: 'असमर्थित प्रारूप',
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
                    analyzing_project:
                        'प्रोजेक्ट आर्काइव का विश्लेषण हो रहा है…',
                    detected: '{{framework}} प्रोजेक्ट पहचाना गया',
                    migrations_found_one: '{{count}} माइग्रेशन मिला',
                    migrations_found_other: '{{count}} माइग्रेशन मिले',
                    schema_files_found_one: '{{count}} स्कीमा फ़ाइल मिली',
                    schema_files_found_other: '{{count}} स्कीमा फ़ाइलें मिलीं',
                    model_snapshots_found_one: '{{count}} मॉडल स्नैपशॉट मिला',
                    model_snapshots_found_other: '{{count}} मॉडल स्नैपशॉट मिले',
                    sql_migrations_found_one: '{{count}} SQL माइग्रेशन मिला',
                    sql_migrations_found_other: '{{count}} SQL माइग्रेशन मिले',
                    migrations_button_one: '{{count}} माइग्रेशन',
                    migrations_button_other: '{{count}} माइग्रेशन',
                    schema_files_button_one: '{{count}} स्कीमा फ़ाइल',
                    schema_files_button_other: '{{count}} स्कीमा फ़ाइलें मिलीं',
                    model_snapshots_button_one: '{{count}} मॉडल स्नैपशॉट',
                    model_snapshots_button_other: '{{count}} मॉडल स्नैपशॉट',
                    sql_migrations_button_one: '{{count}} माइग्रेशन',
                    sql_migrations_button_other: '{{count}} माइग्रेशन',
                    multiple_projects_title: 'कई डेटाबेस स्कीमा पहचाने गए',
                    multiple_projects_description:
                        'इस आर्काइव में एक से अधिक समर्थित डेटाबेस प्रोजेक्ट हैं। कौन सा आयात करना है चुनें।',
                    multiple_database_groups_title: 'कई डेटाबेस स्कीमा पाए गए',
                    multiple_database_groups_description:
                        'इस प्रोजेक्ट में कई डेटाबेस स्कीमा हैं। कृपया आयात करने के लिए एक चुनें।',
                    choose_database_group: 'डेटाबेस स्कीमा चुनें',
                    group_recommended_aria: '{{label}} अनुशंसित',
                    group_recommended_tooltip: 'अनुशंसित स्कीमा',
                    choose_project: 'प्रोजेक्ट चुनें',
                    unsupported_project: 'असमर्थित प्रोजेक्ट आर्काइव',
                    unsupported_project_description:
                        'इस आर्काइव में Laravel, Prisma, Drizzle, Rails, Entity Framework Core या Django डेटाबेस प्रोजेक्ट नहीं मिला।',
                    project_root: 'प्रोजेक्ट रूट: {{path}}',
                    sign_in_to_import_framework:
                        'आयात उपलब्ध होने पर {{framework}} प्रोजेक्ट आयात करने के लिए साइन इन करें।',
                    remote_processing_notice:
                        'आयात उपलब्ध होने पर केवल स्कीमा-संबंधित फ़ाइलें संसाधित होंगी।',
                    remote_processing_scope:
                        'पूरा आर्काइव या असंबंधित सोर्स फ़ाइलें कभी अपलोड नहीं होतीं।',
                    remote_processing_security:
                        'विश्लेषण स्थिर है और अपलोड किया गया कोड नहीं चलाता।',
                },
                errors: {
                    unreadable_file: 'चयनित फ़ाइल पढ़ी नहीं जा सकी।',
                    malformed_json: 'JSON सामग्री पार्स नहीं की जा सकी।',
                    unsupported:
                        'स्कीमा आयात के लिए यह प्रारूप समर्थित नहीं है।',
                    diagram_json:
                        'डायग्राम JSON को डायग्राम फ़ाइल विकल्प से आयात किया जा सकता है।',
                    clickhouse_unsupported:
                        'ClickHouse के लिए SQL DDL आयात समर्थित नहीं है। DBML का उपयोग करें या मौजूदा डेटाबेस से आयात करें।',
                    file_too_large: 'चयनित फ़ाइल 5 MB से बड़ी है।',
                    archive_too_large:
                        'चयनित प्रोजेक्ट आर्काइव 50 MB से बड़ा है।',
                    archive_invalid:
                        'चयनित फ़ाइल मान्य प्रोजेक्ट आर्काइव नहीं है।',
                    unsupported_file_extension:
                        'केवल .sql, .dbml, .json और .zip प्रोजेक्ट आर्काइव समर्थित हैं।',
                    import_failed:
                        'स्कीमा आयात नहीं हो सका। सामग्री जांचें और पुनः प्रयास करें।',
                    invalid_diagram_json:
                        'डायाग्राम JSON अमान्य है। फ़ाइल जाँचें और पुनः प्रयास करें।',
                    invalid_diagram_json_hint:
                        'फ़ाइल जाँचें और पुनः प्रयास करें।',
                    project_import: {
                        unauthenticated:
                            'इस प्रोजेक्ट फ़्रेमवर्क को आयात करने के लिए साइन इन करें।',
                        parser_unavailable:
                            'यह प्रोजेक्ट फ़्रेमवर्क अभी आयात नहीं किया जा सकता। बाद में पुनः प्रयास करें।',
                        unsafe_path:
                            'प्रोजेक्ट बंडल में एक फ़ाइल पथ अनुमत नहीं है।',
                        duplicate_path:
                            'इस प्रोजेक्ट बंडल में डुप्लिकेट फ़ाइल पथ हैं।',
                        disallowed_file:
                            'बंडल में चयनित फ़्रेमवर्क के लिए अनुमत नहीं फ़ाइल शामिल है।',
                        missing_evidence:
                            'चयनित फ़्रेमवर्क के लिए बंडल में पर्याप्त स्कीमा फ़ाइलें नहीं हैं।',
                        bundle_too_many_files:
                            'प्रोजेक्ट बंडल में बहुत अधिक फ़ाइलें हैं।',
                        bundle_file_too_large: 'बंडल की एक फ़ाइल बहुत बड़ी है।',
                        bundle_total_too_large:
                            'प्रोजेक्ट बंडल कुल मिलाकर बहुत बड़ा है।',
                        parse_failed:
                            'प्रोजेक्ट स्कीमा का विश्लेषण नहीं हो सका। संग्रह जाँचें और पुनः प्रयास करें।',
                        network_failure:
                            'प्रोजेक्ट आयात अनुरोध पूरा नहीं हो सका। कनेक्शन जाँचें और पुनः प्रयास करें।',
                        remote_failure:
                            'प्रोजेक्ट आयात सेवा ने अप्रत्याशित त्रुटि लौटाई। बाद में पुनः प्रयास करें।',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS निर्देश',
                    title: 'निर्देश',
                    step_1: 'टूल्स > ऑप्शंस > क्वेरी परिणाम > SQL सर्वर पर जाएँ।',
                    step_2: 'यदि आप "ग्रिड में परिणाम" का उपयोग कर रहे हैं, तो Non-XML डेटा के लिए अधिकतम वर्ण प्राप्ति (9999999 पर सेट करें)।',
                },
            },

            cancel: 'रद्द करें',
            back: 'वापस',
            // TODO: Translate
            empty_diagram: 'खाली डेटाबेस',
            continue: 'जारी रखें',
            import: 'आयात करें',
        },

        share_diagram_dialog: {
            title: 'आरेख साझा करें',
            description:
                'संपादक या दर्शक पहुँच के साथ सहयोगियों को आमंत्रित करें। उनके पास पहले से FoxalDB खाता होना चाहिए।',
            share_button: 'साझा करें',
            empty_members: 'अभी तक कोई सहयोगी नहीं है।',
            remove: 'हटाएँ',
            roles: {
                owner: 'स्वामी',
                editor: 'संपादक',
                viewer: 'दर्शक',
            },
            add_member: {
                title: 'सहयोगी जोड़ें',
                email_label: 'ईमेल',
                email_placeholder: 'ईमेल पता',
                add: 'जोड़ें',
                adding: 'जोड़ा जा रहा है…',
                cancel: 'रद्द करें',
                success: 'साझाकरण अपडेट हो गया।',
                helper: 'जिनके पास पहले से FoxalDB खाता है, उन्हें तुरंत पहुँच मिलती है। अन्यथा हम इस ईमेल के लिए आमंत्रण बनाएंगे। भूमिकाएँ साझाकरण पैनल से बदली जा सकती हैं।',
            },
            invitations: {
                heading: 'लंबित आमंत्रण',
                pending: 'लंबित',
                expired: 'समाप्त',
                expires: '{{date}} को समाप्त',
                resend: 'फिर भेजें',
                resending: 'फिर भेजा जा रहा है…',
                renewed: 'आमंत्रण नवीनीकृत हुआ।',
                revoke: 'आमंत्रण रद्द करें',
                role_failed: 'आमंत्रण की भूमिका नहीं बदल सकी।',
                resend_failed: 'आमंत्रण नवीनीकृत नहीं हो सका।',
                resend_limited:
                    'इस आमंत्रण को फिर भेजने से पहले प्रतीक्षा करें।',
                revoke_failed: 'आमंत्रण रद्द नहीं हो सका।',
                load_failed: 'आमंत्रण लोड नहीं हो सके।',
            },
            errors: {
                load_failed: 'सहयोगियों को लोड नहीं किया जा सका।',
                add_failed: 'सहयोगी जोड़ा नहीं जा सका।',
                role_failed: 'सहयोगी की भूमिका बदली नहीं जा सकी।',
                remove_failed: 'सहयोगी को हटाया नहीं जा सका।',
            },
        },

        diagram_invitation: {
            title: 'आरेख निमंत्रण',
            loading: 'निमंत्रण लोड हो रहा है…',
            invited_by: 'आमंत्रित करने वाले',
            diagram: 'आरेख',
            role: 'भूमिका',
            sent_to: 'भेजा गया',
            expires: 'समाप्ति',
            create_account: 'खाता बनाएँ',
            sign_in: 'साइन इन',
            back: 'वापस',
            wrong_account:
                'यह निमंत्रण {{invitedEmail}} को भेजा गया था। आप {{currentEmail}} से साइन इन हैं।',
            switch_account: 'साइन आउट करें और खाता बदलें',
            accept: 'निमंत्रण स्वीकार करें',
            accepting: 'स्वीकार हो रहा है…',
            accepted: 'यह निमंत्रण पहले ही स्वीकार हो चुका है।',
            open_diagram: 'आरेख खोलें',
            expired: 'यह निमंत्रण समाप्त हो गया है।',
            revoked: 'यह निमंत्रण रद्द कर दिया गया है।',
            invalid: 'यह निमंत्रण लिंक मान्य नहीं है।',
            retry: 'फिर कोशिश करें',
            generic_error: 'कुछ गलत हो गया। कृपया फिर कोशिश करें।',
        },

        diagram_role: {
            owner: 'स्वामी',
            editor: 'संपादक',
            viewer: 'दर्शक',
        },

        editor_role: {
            view_only: 'केवल देखें',
        },

        open_diagram_dialog: {
            title: 'डायग्राम खोलें',
            description: 'नीचे की सूची से खोलने के लिए एक डायग्राम चुनें।',
            tabs: {
                device: 'इस डिवाइस पर',
                online: 'ऑनलाइन',
            },
            local_storage_indicator: {
                description: 'यह डायाग्राम केवल इस ब्राउज़र में संग्रहीत है।',
            },
            empty: {
                device: 'इस डिवाइस पर कोई डायग्राम नहीं है।',
                online: 'कोई ऑनलाइन डायग्राम नहीं है।',
                online_role_filter:
                    'इस भूमिका के लिए कोई ऑनलाइन डायग्राम नहीं।',
            },
            role_filter: {
                all: 'सभी भूमिकाएँ',
                popover_title: 'भूमिका से फ़िल्टर करें',
                filter_button_aria: 'भूमिका फ़िल्टर खोलें',
                clear: 'फ़िल्टर साफ करें',
            },
            guest_online_disabled:
                'अपने ऑनलाइन डायग्राम तक पहुँचने के लिए साइन इन करें।',
            table_columns: {
                database: 'डेटाबेस',
                name: 'डायग्राम',
                role: 'भूमिका',
                created_at: 'बनाया गया',
                last_modified: 'संशोधित',
                tables_count: 'तालिकाएँ',
                actions: 'क्रियाएँ',
            },
            cancel: 'रद्द करें',
            open: 'खोलें',
            new_diagram: 'नया डायग्राम',
            put_online: {
                label: 'ऑनलाइन करें',
                copy: 'कॉपी',
                move: 'स्थानांतरित',
                sign_in_required:
                    'इस डायग्राम को ऑनलाइन करने के लिए साइन इन करें',
            },
            errors: {
                put_online_failed: 'डायग्राम ऑनलाइन नहीं किया जा सका।',
                duplicate_failed: 'डायग्राम की प्रतिलिपि नहीं बनाई जा सकी।',
                copy_to_device_failed:
                    'डायग्राम इस डिवाइस पर कॉपी नहीं किया जा सका।',
            },
            diagram_actions: {
                open: 'खोलें',
                duplicate: 'डुप्लिकेट',
                copy_to_device: 'इस डिवाइस पर कॉपी करें',
                delete: 'हटाएँ',
            },
        },

        export_wizard: {
            filter: {
                back: 'वापस',
                mode: {
                    none: 'कोई फ़िल्टर नहीं',
                    current: 'वर्तमान फ़िल्टर',
                    custom: 'कस्टम फ़िल्टर',
                    saved: 'सहेजा गया फ़िल्टर',
                },
                trigger: {
                    none: 'निर्यात फ़िल्टर',
                    current: 'संपादक का वर्तमान फ़िल्टर',
                    custom: 'कस्टम निर्यात फ़िल्टर',
                    saved: 'सहेजा गया फ़िल्टर: {{name}}',
                    saved_missing: 'सहेजा गया फ़िल्टर उपलब्ध नहीं',
                },
                custom: {
                    use_draft: 'यह कस्टम फ़िल्टर उपयोग करें',
                },
                saved: {
                    search_placeholder: 'फ़िल्टर खोजें…',
                    search_aria: 'सहेजे गए फ़िल्टर खोजें',
                    empty: 'अभी तक कोई सहेजा फ़िल्टर नहीं।',
                    invalid: 'यह सहेजा फ़िल्टर इस आरेख के लिए अमान्य है।',
                },
                block: {
                    custom_inactive:
                        'पूरी शर्त जोड़ें या कोई अन्य फ़िल्टर मोड चुनें।',
                    current_inactive:
                        'संपादक फ़िल्टर खाली है। कोई अन्य निर्यात फ़िल्टर चुनें।',
                    saved_missing: 'यह सहेजा फ़िल्टर अब उपलब्ध नहीं है।',
                    saved_invalid: 'यह सहेजा फ़िल्टर लागू नहीं किया जा सकता।',
                    too_complex: 'यह फ़िल्टर निर्यात के लिए बहुत जटिल है।',
                    invalid_references:
                        'यह फ़िल्टर आरेख में गायब वस्तुओं का संदर्भ देता है।',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        'इस निर्यात से {{count}} CHECK बाध्यता बाहर रखी गई',
                    trigger_aria_other:
                        'इस निर्यात से {{count}} CHECK बाध्यताएँ बाहर रखी गईं',
                },
                tooltip: {
                    title_one: '{{count}} CHECK बाध्यता बाहर रखी गई',
                    title_other: '{{count}} CHECK बाध्यताएँ बाहर रखी गईं',
                    excluded_field_one:
                        'यह बाध्यता फ़िल्टर द्वारा बाहर रखे गए क्षेत्र का उपयोग करती है।',
                    excluded_field_other:
                        'ये बाध्यताएँ फ़िल्टर द्वारा बाहर रखे गए क्षेत्रों का उपयोग करती हैं।',
                    unverified_one:
                        'इस बाध्यता में उपयोग किए गए क्षेत्रों की निश्चित पहचान नहीं हो सकी।',
                    unverified_other:
                        'इन बाध्यताओं में उपयोग किए गए क्षेत्रों की निश्चित पहचान नहीं हो सकी।',
                    invalid_expression_one:
                        'इस बाध्यता को मान्य नहीं किया जा सका।',
                    invalid_expression_other:
                        'इन बाध्यताओं को मान्य नहीं किया जा सका।',
                    local_policy:
                        'आंशिक तालिका निर्यात पर स्थानीय आरेखों के लिए CHECK विश्लेषण उपलब्ध नहीं है।',
                    service_unavailable:
                        'विश्लेषण सेवा अस्थायी रूप से अनुपलब्ध है। अप्रमाणित बाध्यताएँ सावधानी से बाहर रखी गईं।',
                    unsupported_dialect:
                        'इस डेटाबेस बोली के लिए CHECK विश्लेषण समर्थित नहीं है।',
                    resource_limit:
                        'आरेख विश्लेषण के लिए बहुत बड़ा था। अप्रमाणित बाध्यताएँ बाहर रखी गईं।',
                    show_details: 'विवरण के लिए क्लिक करें।',
                },
                popover: {
                    title_one: 'बाहर रखी गई CHECK बाध्यता ({{count}})',
                    title_other: 'बाहर रखी गई CHECK बाध्यताएँ ({{count}})',
                    close_aria: 'CHECK बहिष्करण विवरण बंद करें',
                },
                detail: {
                    excluded_field_one:
                        'फ़िल्टर द्वारा बाहर रखा गया क्षेत्र: {{field}}',
                    excluded_fields_other:
                        'फ़िल्टर द्वारा बाहर रखे गए क्षेत्र: {{fields}}',
                    excluded_field_unknown:
                        'यह बाध्यता फ़िल्टर द्वारा बाहर रखे गए क्षेत्रों का उपयोग करती है।',
                    unverified:
                        'इस बाध्यता की निर्भरताएँ निर्धारित नहीं हो सकीं।',
                    invalid_expression: 'इस बाध्यता को मान्य नहीं किया जा सका।',
                    unsupported_dialect:
                        'इस डेटाबेस बोली के लिए CHECK विश्लेषण समर्थित नहीं है।',
                    analysis_unavailable:
                        'इस निर्यात के लिए इस बाध्यता की पुष्टि नहीं हो सकी।',
                    resource_limit:
                        'आरेख ने विश्लेषण सीमा पार करने के कारण इस बाध्यता का विश्लेषण नहीं हो सका।',
                },
            },
            title: 'निर्यात',
            description: 'अपना डायग्राम निर्यात करने के लिए एक प्रारूप चुनें।',
            back: 'वापस',
            export: 'निर्यात',
            generated_files: {
                close_preview: 'पूर्वावलोकन बंद करें',
                close_preview_aria: 'फ़ाइल पूर्वावलोकन बंद करें',
            },
            sql: {
                target_step: {
                    title: 'SQL निर्यात',
                    description:
                        'अपने {{database}} डायग्राम के लिए लक्ष्य डेटाबेस चुनें।',
                    source_label: 'स्रोत डेटाबेस: {{database}}',
                    same_dialect_description:
                        '{{database}} DDL के रूप में निर्यात',
                    cross_dialect_description:
                        '{{source}} से {{target}} में बदलें',
                },
                unsupported_source: {
                    title: '{{database}} के लिए SQL निर्यात उपलब्ध नहीं है',
                    description:
                        'FoxalDB में इस डेटाबेस प्रकार के लिए निर्धारक SQL निर्यात समर्थित नहीं है।',
                },
                preview_step: {
                    title: 'SQL पूर्वावलोकन',
                    description:
                        'जनरेट किए गए {{database}} स्क्रिप्ट की समीक्षा करें।',
                    target_label: 'लक्ष्य: {{database}}',
                    generating: '{{database}} SQL जनरेट हो रहा है...',
                    download: 'SQL डाउनलोड',
                    error: 'SQL जनरेट नहीं हो सका। कृपया पुनः प्रयास करें।',
                    empty: 'वर्तमान डायग्राम के लिए कोई SQL जनरेट नहीं हुआ।',
                },
            },
            sections: {
                database: 'डेटाबेस',
                framework: 'फ्रेमवर्क',
                portable: 'स्कीमा',
                visual: 'विज़ुअल',
            },
            targets: {
                unsupported_framework:
                    '{{framework}} निर्यात डायाग्राम के डेटाबेस प्रबंधन प्रणाली के साथ असंगत है',
                sql: {
                    title: 'SQL',
                    description:
                        'वर्तमान डायग्राम के लिए डेटाबेस DDL स्क्रिप्ट',
                    description_generic: 'डेटाबेस DDL स्क्रिप्ट',
                },
                dbml: {
                    title: 'DBML',
                    description: 'पोर्टेबल DBML स्कीमा फ़ाइल',
                    coming_soon:
                        'फ़ाइल निर्यात जल्द आ रहा है। साइड पैनल में DBML देखें और कॉपी करें।',
                },
                framework: {
                    coming_soon: 'भविष्य के निर्यात माइलस्टोन के लिए नियोजित।',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'पोर्टेबल FoxalDB डायग्राम फ़ाइल',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel माइग्रेशन ZIP संग्रह',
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
                    description: 'Django 6.1 तुरंत एकीकृत ऐप निर्यात',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 स्कीमा पैकेज निर्यात',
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
                    description: 'आरेख का SVG स्नैपशॉट',
                },
            },
            dbml: {
                preview_step: {
                    description: 'जनरेट किए गए DBML स्कीमा की समीक्षा करें।',
                    generating: 'DBML जनरेट हो रहा है...',
                    download: 'DBML डाउनलोड',
                    error: 'DBML जनरेट नहीं हो सका। कृपया पुनः प्रयास करें।',
                    empty: 'वर्तमान डायग्राम के लिए कोई DBML जनरेट नहीं हुआ।',
                },
            },
            json: {
                download_step: {
                    description: 'इस डायग्राम की पोर्टेबल प्रति निर्यात करें।',
                    explanation:
                        'पूरा डायग्राम निर्यात होता है। इस फ़ाइल को आयात करने से एक नया डायग्राम बनता है; वर्तमान डायग्राम ओवरराइट नहीं होता।',
                    filename_label: 'फ़ाइल नाम: {{filename}}',
                    download: 'JSON डाउनलोड',
                    loading: 'JSON पूर्वावलोकन लोड हो रहा है...',
                    empty: 'वर्तमान निर्यात फ़िल्टर से कोई तालिका या दृश्य मेल नहीं खाता।',
                },
            },
            visual: {
                preview: {
                    title: 'पूर्वावलोकन',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'वर्तमान निर्यात फ़िल्टर से कोई तालिका या दृश्य मेल नहीं खाता।',
                },
                options_step: {
                    description:
                        'यह {{format}} छवि कैसे निर्यात करनी है, चुनें।',
                    explanation:
                        'लाइव पूर्वावलोकन के साथ फ़िल्टर किया गया आरेख चित्र निर्यात करें।',
                    show_views: 'दृश्य दिखाएँ',
                    show_views_description:
                        'निर्यात फ़िल्टर पार करने वाले डेटाबेस दृश्य शामिल करें।',
                    show_areas: 'क्षेत्र दिखाएँ',
                    show_areas_description:
                        'समूहित तालिकाओं के चारों ओर क्षेत्र फ़्रेम बनाएँ। क्षेत्र छिपाने से तालिकाएँ नहीं हिलतीं।',
                    show_notes: 'नोट्स दिखाएँ',
                    show_notes_description:
                        'निर्यात की गई छवि पर आरेख नोट्स शामिल करें।',

                    filename_label: 'फ़ाइल नाम: {{filename}}',
                    extent_label: 'निर्यात क्षेत्र',
                    extent_diagram: 'पूरा आरेख',
                    extent_diagram_description:
                        'वर्तमान दृश्य के बाहर की तालिकाओं सहित पूरा रेंडर किया गया आरेख शामिल करें।',
                    extent_viewport: 'वर्तमान दृश्य',
                    extent_viewport_description:
                        'केवल वही निर्यात करें जो कैनवास पर अभी दिख रहा है।',
                    scale_label: 'स्केल',
                    scale_description:
                        'निर्यात रिज़ॉल्यूशन को गुणा करें।\n2x पिक्सेल में चौड़ाई और ऊँचाई दोगुनी करता है।',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'पृष्ठभूमि पैटर्न शामिल करें',
                    pattern_description:
                        'पृष्ठभूमि में हल्का ग्रिड पैटर्न जोड़ें।',
                    transparent: 'पारदर्शी पृष्ठभूमि',
                    transparent_description:
                        'ठोस पृष्ठभूमि रंग के बिना PNG निर्यात करें।',
                    svg_limitation:
                        'यह SVG ब्राउज़र के लिए आरेख का स्नैपशॉट है,\nपूरी तरह संपादन योग्य वेक्टर फ़ाइल नहीं।',
                    svg_limitation_aria: 'SVG निर्यात सीमाओं के बारे में',
                    export: 'निर्यात',
                    generating: 'छवि बनाई जा रही है...',
                    error: 'छवि निर्यात नहीं हो सकी। कृपया फिर से कोशिश करें।',
                    error_canvas: 'निर्यात करने के लिए आरेख कैनवास नहीं मिला।',
                    error_too_large:
                        'यह आरेख {{scale}} पर निर्यात करने के लिए बहुत बड़ा है। स्केल घटाएँ या वर्तमान दृश्य निर्यात करें।',
                    error_empty: 'कैनवास पर निर्यात करने के लिए कुछ नहीं है।',
                },
            },
            prisma: {
                unsupported_database:
                    'वर्तमान डेटाबेस प्रकार के लिए Prisma निर्यात उपलब्ध नहीं है।',
                version_step: {
                    title: 'Prisma संस्करण',
                    description:
                        'अपने schema.prisma निर्यात के लिए Prisma मुख्य संस्करण चुनें।',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'अनुशंसित',
                    prisma_6: 'Prisma 6',
                    continue: 'जारी रखें',
                },
                preview_step: {
                    description: 'जनरेट किए गए Prisma स्कीमा की समीक्षा करें।',
                    generating: 'Prisma स्कीमा जनरेट हो रहा है...',
                    download: 'schema.prisma डाउनलोड करें',
                    generation_error:
                        'Prisma स्कीमा जनरेट नहीं हो सका। कृपया पुनः प्रयास करें।',
                    empty: 'वर्तमान आरेख के लिए कोई Prisma स्कीमा जनरेट नहीं हुआ।',
                    limitations: 'सीमाएँ',
                    errors: {
                        unsupported_database:
                            'इस डेटाबेस प्रकार के लिए Prisma निर्यात समर्थित नहीं है।',
                        empty_diagram:
                            'आरेख में निर्यात करने योग्य तालिकाएँ नहीं हैं।',
                        invalid_primary_key:
                            'एक तालिका की प्राथमिक कुंजी कॉन्फ़िगरेशन अमान्य है।',
                        unsupported_structural_field:
                            'प्राथमिक या विदेशी कुंजी unsupported फ़ील्ड प्रकार का उपयोग करती है।',
                        invalid_enum: 'enum परिभाषा निर्यात नहीं हो सकी।',
                    },
                    notes: {
                        view_skipped:
                            'डेटाबेस व्यू Prisma स्कीमा में निर्यात नहीं होते।',
                        schema_namespace_unsupported:
                            'इस निर्यात में तालिका स्कीमा/नेमस्पेस मैप नहीं होते।',
                        unsupported_field_omitted:
                            'कुछ unsupported फ़ील्ड छोड़ दिए गए।',
                        unsupported_default_omitted:
                            'कुछ unsupported डिफ़ॉल्ट मान छोड़ दिए गए।',
                        unsupported_index_omitted: 'कुछ इंडेक्स छोड़ दिए गए।',
                        relation_skipped: 'एक संबंध निर्यात नहीं हो सका।',
                        relation_degraded:
                            'एक संबंध कम सटीकता के साथ निर्यात हुआ।',
                        composite_fk_unsupported:
                            'संयुक्त विदेशी कुंजी समर्थित नहीं हैं।',
                        many_to_many_label_only:
                            'जॉइन तालिका के बिना कई-से-कई संबंध केवल लेबल के रूप में निर्यात होते हैं।',
                        set_null_omitted:
                            'असमर्थित स्थानों पर ON DELETE SET NULL छोड़ दिया गया।',
                        enum_skipped: 'enum निर्यात नहीं हो सका।',
                        composite_type_skipped:
                            'संयुक्त प्रकार निर्यात नहीं हो सका।',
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
                    'वर्तमान डेटाबेस प्रकार के लिए EF Core निर्यात उपलब्ध नहीं है।',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'इस EF Core निर्यात के बारे में',
                    export_info:
                        'यह निर्यात EF Core 10 (.NET 10) मॉडल प्रोजेक्ट बनाता है।\nमाइग्रेशन शामिल नहीं हैं।\nनिर्यात किए गए प्रोजेक्ट से EF Core CLI से स्थानीय रूप से बनाएं।',
                    explanation:
                        'एक EF Core 10 (.NET 10) मॉडल प्रोजेक्ट निर्यात करें। डेटाबेस प्रदाता वर्तमान आरेख से निर्धारित होता है। माइग्रेशन जनरेट नहीं होते; आप निर्यात किए गए प्रोजेक्ट से उन्हें स्थानीय रूप से बना सकते हैं।',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'प्रदाता: {{provider}}',
                    migrations_not_generated:
                        'इस निर्यात में माइग्रेशन शामिल नहीं हैं। EF Core CLI से स्थानीय रूप से माइग्रेशन बनाने के लिए जनरेट किए गए प्रोजेक्ट का उपयोग करें।',
                    namespace: 'नेमस्पेस',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'जनरेट किए गए प्रोजेक्ट का मूल C# नेमस्पेस।\nसर्वर को आरेख नाम से चुनने देने के लिए खाली छोड़ें।',
                    namespace_help_aria: 'नेमस्पेस सहायता',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext क्लास का नाम।\nAppDbContext उपयोग करने के लिए खाली छोड़ें।',
                    db_context_help_aria: 'DbContext सहायता',
                    export: 'निर्यात करें',
                    generating: 'EF Core प्रोजेक्ट जनरेट हो रहा है...',
                    error_rate_limited:
                        'बहुत अधिक निर्यात अनुरोध। कृपया थोड़ी देर प्रतीक्षा करके फिर कोशिश करें।',
                    error_unexpected:
                        'EF Core प्रोजेक्ट निर्यात नहीं हो सका। कृपया फिर कोशिश करें।',
                    error_semantic: 'EF Core प्रोजेक्ट जनरेट नहीं हो सका।',
                    error_unauthenticated:
                        'EF Core प्रोजेक्ट निर्यात करने के लिए आपको साइन इन होना होगा।',

                    errors: {
                        empty_diagram:
                            'आरेख में निर्यात करने योग्य तालिकाएँ नहीं हैं।',
                    },
                },
                result_step: {
                    description:
                        'जेनरेट किए गए EF Core प्रोजेक्ट की समीक्षा करें।',
                    success: 'EF Core प्रोजेक्ट जनरेट हो गया।',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'प्रदाता: {{provider}}',
                    generated_files: 'जनरेट की गई फ़ाइलें ({{count}})',
                    notes: 'नोट्स',
                    download_zip: 'ZIP डाउनलोड करें',
                    error_unsafe_path:
                        'निर्यात में एक असुरक्षित फ़ाइल पथ है और उसे डाउनलोड नहीं किया गया।',
                    error_empty_files: 'निर्यात में कोई फ़ाइल शामिल नहीं थी।',
                },
            },
            rails: {
                unsupported_database:
                    'वर्तमान डेटाबेस प्रकार के लिए Rails निर्यात उपलब्ध नहीं है।',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'इस Rails निर्यात के बारे में',
                    export_info:
                        'यह निर्यात Rails 8.1 के लिए वर्तमान स्कीमा का आधार है, पुनर्निर्मित माइग्रेशन इतिहास नहीं। जनरेट किए गए README के अनुसार इसे नए या मौजूदा Rails ऐप पर लागू करें।',
                    explanation:
                        'यह निर्यात Rails 8.1 के लिए वर्तमान स्कीमा का आधार है, पुनर्निर्मित माइग्रेशन इतिहास नहीं। जनरेट किए गए README के अनुसार इसे नए या मौजूदा Rails ऐप पर लागू करें।',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'प्रदाता: {{provider}}',
                    generating: 'Rails पैकेज जनरेट हो रहा है...',
                    success: 'Rails 8.1 पैकेज जनरेट हो गया।',
                    generated_files: 'जनरेट की गई फ़ाइलें ({{count}})',
                    notes_heading: 'नोट्स',
                    notes: railsExportNoteMessages,
                    download_zip: 'ZIP डाउनलोड करें',
                    retry: 'पुनः प्रयास करें',
                    error_semantic: 'Rails पैकेज जनरेट नहीं किया जा सका।',
                    error_unauthenticated:
                        'Rails पैकेज निर्यात करने के लिए साइन इन करना आवश्यक है।',
                    error_invalid_request:
                        'डायग्राम निर्यात नहीं किया जा सका। यह अमान्य या बहुत बड़ा हो सकता है।',
                    error_rate_limited:
                        'बहुत अधिक निर्यात अनुरोध। कृपया थोड़ी देर प्रतीक्षा करके पुनः प्रयास करें।',
                    error_unexpected:
                        'Rails पैकेज निर्यात नहीं किया जा सका। कृपया पुनः प्रयास करें।',
                    error_unsafe_path:
                        'निर्यात में एक असुरक्षित फ़ाइल पथ है, इसलिए उसे डाउनलोड नहीं किया गया।',
                    error_empty_files: 'निर्यात में कोई फ़ाइल शामिल नहीं थी।',
                    error_invalid_package:
                        'जनरेट किया गया पैकेज अमान्य है, इसलिए उसे डाउनलोड नहीं किया गया।',

                    errors: {
                        empty_diagram:
                            'आरेख में निर्यात करने योग्य तालिकाएँ नहीं हैं।',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django निर्यात वर्तमान में PostgreSQL, MySQL, MariaDB और SQLite का समर्थन करता है।',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'इस Django निर्यात के बारे में',
                    export_info:
                        'यह निर्यात तुरंत एकीकृत होने वाला Django ऐप (`foxaldb_models`) है। 0001_initial.py वर्तमान schema की प्रारंभिक migration है, Django migration history का पुनर्निर्माण नहीं। Django 6.1.3 के विरुद्ध runtime validation SQLite, PostgreSQL, MySQL और MariaDB को कवर करती है।',
                    explanation:
                        'यह निर्यात तुरंत एकीकृत होने वाला Django ऐप (`foxaldb_models`) है। 0001_initial.py वर्तमान schema की प्रारंभिक migration है, Django migration history का पुनर्निर्माण नहीं। Django 6.1.3 के विरुद्ध runtime validation SQLite, PostgreSQL, MySQL और MariaDB को कवर करती है।',
                    django_version: 'Django {{version}}',
                    provider_label: 'प्रदाता: {{provider}}',
                    package_type:
                        'पैकेज: तुरंत एकीकृत Django ऐप (`foxaldb_models`)',
                    generating: 'Django पैकेज जनरेट हो रहा है…',
                    success: 'Django 6.1 पैकेज जनरेट हुआ।',
                    generated_files: 'जनरेट की गई फ़ाइलें ({{count}})',
                    notes_heading: 'नोट्स',
                    warnings_heading: 'चेतावनियाँ ({{count}})',
                    adaptations_heading_one: 'तकनीकी अनुकूलन',
                    adaptations_heading_other: 'तकनीकी अनुकूलन ({{count}})',
                    path_label: 'पथ: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'ZIP डाउनलोड करें',
                    retry: 'पुनः प्रयास करें',
                    error_semantic: 'Django पैकेज जनरेट नहीं हो सका।',
                    error_unauthenticated:
                        'Django पैकेज निर्यात करने के लिए साइन इन करना आवश्यक है।',
                    error_invalid_request:
                        'डायाग्राम निर्यात नहीं हो सका। यह अमान्य या बहुत बड़ा हो सकता है।',
                    error_rate_limited:
                        'बहुत अधिक निर्यात अनुरोध। कृपया थोड़ा प्रतीक्षा करें और पुनः प्रयास करें।',
                    error_unexpected:
                        'सर्वर पर Django निर्यात विफल रहा। कृपया फिर से प्रयास करें।',
                    error_network:
                        'सर्वर तक नहीं पहुँचा जा सका। अपना कनेक्शन जाँचें और फिर से प्रयास करें।',
                    error_unsafe_path:
                        'निर्यात में असुरक्षित फ़ाइल पथ है और डाउनलोड नहीं किया गया।',
                    error_empty_files: 'निर्यात में कोई फ़ाइल शामिल नहीं थी।',
                    error_invalid_package:
                        'जनरेट किया गया पैकेज अमान्य है और डाउनलोड नहीं किया गया।',
                    errors: {
                        unsupported_database:
                            'इस डेटाबेस प्रकार के लिए Django निर्यात उपलब्ध नहीं है।',
                        empty_diagram:
                            'डायाग्राम में कोई निर्यात योग्य तालिका नहीं है।',
                        unsupported_structural_field:
                            '«{{path}}» पर primary-key field Django में represent नहीं किया जा सकता।',
                        mysql_catalog_collision:
                            '«{{path}}» के लिए catalog हटाने के बाद MySQL catalogs collide करते हैं।',
                        mariadb_catalog_collision:
                            '«{{path}}» के लिए catalog हटाने के बाद MariaDB catalogs collide करते हैं।',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle निर्यात वर्तमान में PostgreSQL, MySQL, MariaDB और SQLite का समर्थन करता है।',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'इस Drizzle निर्यात के बारे में',
                    export_info:
                        'यह निर्यात एक Drizzle स्कीमा पैकेज है। schema.ts सत्य का स्रोत है। drizzle.config.ts क्रेडेंशियल-मुक्त है (केवल dialect, स्कीमा पथ और आउटपुट निर्देशिका)। SQL माइग्रेशन इतिहास पुनर्निर्मित नहीं होता। drizzle-kit रनटाइम सत्यापन SQLite, PostgreSQL, MySQL और MariaDB को कवर करता है।',
                    explanation:
                        'यह निर्यात एक Drizzle स्कीमा पैकेज है। schema.ts सत्य का स्रोत है। drizzle.config.ts क्रेडेंशियल-मुक्त है (केवल dialect, स्कीमा पथ और आउटपुट निर्देशिका)। SQL माइग्रेशन इतिहास पुनर्निर्मित नहीं होता। drizzle-kit रनटाइम सत्यापन SQLite, PostgreSQL, MySQL और MariaDB को कवर करता है।',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'प्रदाता: {{provider}}',
                    package_type:
                        'पैकेज: Drizzle स्कीमा (schema.ts + drizzle.config.ts)',
                    generating: 'Drizzle पैकेज जनरेट हो रहा है…',
                    success: 'Drizzle पैकेज जनरेट हुआ।',
                    generated_files: 'जनरेट की गई फ़ाइलें ({{count}})',
                    notes_heading: 'नोट्स',
                    warnings_heading: 'चेतावनियाँ ({{count}})',
                    adaptations_heading_one: 'तकनीकी अनुकूलन',
                    adaptations_heading_other: 'तकनीकी अनुकूलन ({{count}})',
                    path_label: 'पथ: {{path}}',
                    unknown_note:
                        'एक अतिरिक्त निर्यात नोट लौटाया गया और उसे स्थानीयकृत नहीं किया जा सका।',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'ZIP डाउनलोड करें',
                    retry: 'पुनः प्रयास करें',
                    error_semantic: 'Drizzle पैकेज जनरेट नहीं हो सका।',
                    error_unauthenticated:
                        'Drizzle पैकेज निर्यात करने के लिए साइन इन होना आवश्यक है।',
                    error_invalid_request:
                        'आरेख निर्यात नहीं किया जा सका। यह अमान्य या बहुत बड़ा हो सकता है।',
                    error_rate_limited:
                        'बहुत अधिक निर्यात अनुरोध। कृपया कुछ देर प्रतीक्षा कर फिर प्रयास करें।',
                    error_unexpected:
                        'सर्वर पर Drizzle निर्यात विफल रहा। कृपया पुनः प्रयास करें।',
                    error_network:
                        'सर्वर तक नहीं पहुँच सके। कनेक्शन जाँचें और पुनः प्रयास करें।',
                    error_unsafe_path:
                        'निर्यात में असुरक्षित फ़ाइल पथ है और डाउनलोड नहीं हुआ।',
                    error_empty_files: 'निर्यात में कोई फ़ाइल शामिल नहीं थी।',
                    error_invalid_package:
                        'जनरेट किया गया पैकेज अमान्य है और डाउनलोड नहीं हुआ।',
                    errors: {
                        unsupported_database:
                            'इस डेटाबेस प्रकार के लिए Drizzle निर्यात उपलब्ध नहीं है।',
                        empty_diagram:
                            'आरेख में कोई निर्यात योग्य तालिका नहीं है।',
                        unsupported_structural_field:
                            '«{{path}}» पर प्राथमिक-कुंजी या संरचनात्मक फ़ील्ड को Drizzle में दर्शाया नहीं जा सकता।',
                        mysql_catalog_collision:
                            'कई MySQL catalog में एक ही भौतिक तालिका «{{path}}» है और उन्हें एक Drizzle MySQL स्कीमा में सुरक्षित रूप से समतल नहीं किया जा सकता।',
                        mariadb_catalog_collision:
                            'कई MariaDB catalog में एक ही भौतिक तालिका «{{path}}» है और उन्हें एक Drizzle MariaDB स्कीमा में सुरक्षित रूप से समतल नहीं किया जा सकता।',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Laravel माइग्रेशन निर्यात करने का तरीका चुनें।',
                    explanation:
                        'वर्तमान आरेख से Laravel माइग्रेशन फ़ाइलों का ZIP बनाएँ।',
                    filename_label: 'फ़ाइल नाम: {{filename}}',
                    laravel_version: 'Laravel संस्करण',
                    version_recommended: 'अनुशंसित',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy संस्करण',
                    legacy_warning_description:
                        'यह Laravel संस्करण अब सुरक्षा सुधार प्राप्त नहीं करता। माइग्रेशन संरचना जाँची जाती है, लेकिन इस संस्करण पर निष्पादन अब स्वचालित रूप से परीक्षण नहीं किया जाता।',
                    include_indexes: 'तालिका अनुक्रमणिका शामिल करें',
                    include_indexes_description:
                        'स्पष्ट तालिका अनुक्रमणिका परिभाषाएँ निर्यात करें।\nफ़ील्ड-स्तरीय यूनिक बाधाएँ हमेशा शामिल रहती हैं।',
                    include_foreign_keys: 'विदेशी कुंजियाँ शामिल करें',
                    include_foreign_keys_description:
                        'विदेशी कुंजियों के लिए अलग माइग्रेशन फ़ाइलें निर्यात करें।',
                    export: 'निर्यात करें',
                    generating: 'Laravel माइग्रेशन बन रहे हैं...',
                    error: 'Laravel माइग्रेशन निर्यात नहीं हो सके। कृपया फिर कोशिश करें।',
                    error_unauthenticated:
                        'Laravel माइग्रेशन निर्यात करने के लिए साइन इन करना आवश्यक है।',
                    error_forbidden:
                        'इस आरेख को निर्यात करने की अनुमति नहीं है।',
                    error_not_found: 'यह आरेख नहीं मिला।',
                    error_empty:
                        'इस आरेख में निर्यात करने योग्य तालिकाएँ नहीं हैं।',
                    error_invalid:
                        'आरेख निर्यात नहीं हो सका। स्कीमा जाँचें और फिर कोशिश करें।',
                    error_network:
                        'सर्वर से संपर्क नहीं हो सका। कनेक्शन जाँचें और फिर कोशिश करें।',
                },
            },
        },

        export_dialog: {
            title: 'निर्यात',
            description: 'अपना डायग्राम निर्यात करने के लिए एक प्रारूप चुनें।',
            schema_code_section: 'स्कीमा / कोड',
            visual_section: 'दृश्य',
            sql: {
                title: 'SQL',
                description: 'वर्तमान डायग्राम के लिए डेटाबेस DDL स्क्रिप्ट',
                description_generic: 'डेटाबेस DDL स्क्रिप्ट',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'फ़ाइल निर्यात जल्द आ रहा है। साइडबार में DBML देखें और कॉपी करें।',
            },
            diagram_json: {
                title: 'डायग्राम JSON',
                description: 'पोर्टेबल FoxalDB डायग्राम फ़ाइल',
            },
            laravel_migrations: {
                title: 'Laravel माइग्रेशन',
                description: 'Laravel माइग्रेशन ZIP संग्रह',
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
                description: 'वेक्टर छवि',
            },
        },

        export_sql_dialog: {
            title: 'SQL निर्यात करें',
            description:
                '{{databaseType}} स्क्रिप्ट के लिए आपका आरेख स्कीमा निर्यात करें',
            close: 'बंद करें',
            loading: {
                text: '{{databaseType}} के लिए AI SQL बना रहा है...',
                description: 'इसमें 30 सेकंड तक का समय लग सकता है।',
            },
            error: {
                message:
                    'SQL स्क्रिप्ट उत्पन्न करने में त्रुटि। कृपया बाद में पुनः प्रयास करें।.',
                description:
                    'अपने OPENAI_TOKEN का उपयोग करने के लिए स्वतंत्र महसूस करें, मैनुअल <0>यहाँ देखें</0>।',
            },
        },

        create_relationship_dialog: {
            title: 'संबंध बनाएँ',
            primary_table: 'प्राथमिक तालिका',
            primary_field: 'प्राथमिक फ़ील्ड',
            referenced_table: 'संदर्भित तालिका',
            referenced_field: 'संदर्भित फ़ील्ड',
            primary_table_placeholder: 'तालिका चुनें',
            primary_field_placeholder: 'फ़ील्ड चुनें',
            referenced_table_placeholder: 'तालिका चुनें',
            referenced_field_placeholder: 'फ़ील्ड चुनें',
            no_tables_found: 'कोई तालिकाएँ नहीं मिलीं',
            no_fields_found: 'कोई फ़ील्ड्स नहीं मिलीं',
            create: 'बनाएँ',
            cancel: 'रद्द करें',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'यह स्कीमा {{detected}} जैसी लगती है, लेकिन यह आरेख {{selected}} है।',
                    description: 'क्रॉस-डेटाबेस आयात अभी समर्थित नहीं है।',
                    cancel: 'रद्द करें',
                },
                ambiguous: {
                    description:
                        'SQL बोली स्वचालित रूप से पहचानी नहीं जा सकी। वर्तमान {{selected}} आरेख के लिए इस स्कीमा की व्याख्या कैसे करनी है, पुष्टि करें।',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'स्कीमा चुनें',
            description:
                'वर्तमान में कई स्कीमा प्रदर्शित हैं। नई तालिका के लिए एक चुनें।',
            cancel: 'रद्द करें',
            confirm: 'पुष्टि करें',
        },

        update_table_schema_dialog: {
            title: 'स्कीमा बदलें',
            description: 'तालिका "{{tableName}}" का स्कीमा अपडेट करें',
            cancel: 'रद्द करें',
            confirm: 'बदलें',
        },

        create_table_schema_dialog: {
            title: 'नया स्कीमा बनाएं',
            description:
                'अभी तक कोई स्कीमा मौजूद नहीं है। अपनी तालिकाओं को व्यवस्थित करने के लिए अपना पहला स्कीमा बनाएं।',
            create: 'बनाएं',
            cancel: 'रद्द करें',
        },
        // TODO: Translate
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'यह आरेख नहीं खोला जा सका। अपना कनेक्शन जांचें और पुनः प्रयास करें।',
                load_local_failed:
                    'इस डिवाइस पर आरेख लोड नहीं हो सका। कृपया पुनः प्रयास करें।',
                load_remote_failed:
                    'आपके ऑनलाइन आरेख लोड नहीं हो सके। कृपया पुनः प्रयास करें।',
                session_restore_failed:
                    'आपका सत्र पुनर्स्थापित नहीं हो सका। कृपया पुनः प्रयास करें।',
            },
            recovery: {
                retry: 'पुनः प्रयास करें',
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
                description: 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
            },
        },
        import_diagram_dialog: {
            title: 'आरेख पुनर्स्थापित करें',
            description:
                'डायग्राम बैकअप JSON फ़ाइल अपलोड करें। यह एक नया आरेख बनाता है; खुले आरेख को बदलता या मर्ज नहीं करता।',
            cancel: 'रद्द करें',
            import: 'पुनर्स्थापित करें',
            error: {
                title: 'आरेख पुनर्स्थापित नहीं हो सका',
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
            one_to_one: 'एक से एक',
            one_to_many: 'एक से कई',
            many_to_one: 'कई से एक',
            many_to_many: 'कई से कई',
        },

        canvas_context_menu: {
            new_table: 'नई तालिका',
            new_view: 'नया व्यू',
            new_relationship: 'नया संबंध',
            // TODO: Translate
            new_area: 'नया क्षेत्र',
            new_note: 'नया नोट',
        },

        table_node_context_menu: {
            edit_table: 'तालिका संपादित करें',
            duplicate_table: 'तालिका की प्रतिलिपि बनाएँ',
            delete_table: 'तालिका हटाएँ',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'क्षेत्र में ले जाएं',
            no_area: 'कोई क्षेत्र नहीं',
        },

        // TODO: Add translations
        snap_to_grid_tooltip: 'Snap to Grid (Hold {{key}})',

        editing_conflict: {
            one: '{{name}} भी इसे संपादित कर रहे हैं।',
            two: '{{name1}} और {{name2}} भी इसे संपादित कर रहे हैं।',
            many: '{{name}} और {{count}} अन्य भी इसे संपादित कर रहे हैं।',
            fallback_name: 'सहयोगी',
            last_writer_wins:
                'परिवर्तन लॉक नहीं हैं। अंतिम सहेजा गया संपादन ही मान्य होगा।',
        },

        tool_tips: {
            double_click_to_edit: 'संपादित करने के लिए डबल-क्लिक करें',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'अपने डेटाबेस आरेख डिज़ाइन करें, देखें और साझा करें।',
                support:
                    'सीधे ब्राउज़र में शुरू करें, या ऑनलाइन सहेजने और साथ काम करने के लिए साइन इन करें।',
                guest_note: 'बिना खाते के आपके आरेख इसी ब्राउज़र में रहते हैं।',
                online_diagram: 'यह ऑनलाइन आरेख खोलने के लिए साइन इन करें।',
            },
            dialog: {
                account_title: 'खाता',
                login_title: 'FoxalDB में साइन इन करें',
                register_title: 'FoxalDB खाता बनाएं',
                account_description: 'अपने वर्तमान सत्र का प्रबंधन करें।',
                login_description:
                    'अधिक डायग्राम सहेजने और उन्हें सिंक करने के लिए साइन इन करें।',
                register_description:
                    'अधिक डायग्राम सहेजने के लिए एक खाता बनाएं।',
                checking_session: 'सत्र की जाँच हो रही है...',
                continue_without_account: 'खाते के बिना जारी रखें',
                back: 'वापस',
            },
            login: {
                title: 'लॉग इन',
                email_label: 'ईमेल',
                password_label: 'पासवर्ड',
                submit: 'साइन इन करें',
                submitting: 'साइन इन हो रहा है...',
                switch_to_register: 'पंजीकरण',
                forgot_password: 'पासवर्ड भूल गए?',
                no_account: 'खाता नहीं है?',
            },
            password_visibility: {
                show: 'पासवर्ड दिखाएँ',
                hide: 'पासवर्ड छिपाएँ',
            },
            register: {
                title: 'पंजीकरण',
                first_name_label: 'पहला नाम',
                last_name_label: 'अंतिम नाम',
                email_label: 'ईमेल',
                password_label: 'पासवर्ड',
                password_confirmation_label: 'पासवर्ड की पुष्टि करें',
                submit: 'खाता बनाएं',
                submitting: 'खाता बनाया जा रहा है...',
                switch_to_login: 'लॉग इन',
                already_have_account: 'पहले से खाता है?',
                accept_terms:
                    'मैं <terms>उपयोग की शर्तें</terms> स्वीकार करता हूँ और पुष्टि करता हूँ कि मैंने <privacy>गोपनीयता नीति</privacy> पढ़ ली है।',
                accept_terms_required:
                    'खाता बनाने के लिए उपयोग की शर्तें स्वीकार करें।',
            },
            account: {
                signed_in_as: 'इस रूप में साइन इन',
                logout: 'लॉग आउट',
                back_to_editor: 'संपादक पर वापस जाएं',
            },
            settings: {
                title: 'उपयोगकर्ता सेटिंग्स',
                description: 'अपनी व्यक्तिगत जानकारी और पासवर्ड अपडेट करें।',
                change_password_heading: 'पासवर्ड बदलें',
                current_password_label: 'वर्तमान पासवर्ड',
                new_password_label: 'नया पासवर्ड',
                password_confirmation_label: 'नए पासवर्ड की पुष्टि करें',
                first_name_label: 'पहला नाम',
                last_name_label: 'उपनाम',
                email_label: 'ईमेल पता',
                email_change_password_hint:
                    'ईमेल पता बदलने के लिए वर्तमान पासवर्ड दर्ज करें। नए पते की पुष्टि करनी होगी।',
                email_change_success_description:
                    'आपका ईमेल पता अपडेट हो गया है। सत्यापित ईमेल वाली सुविधाओं का उपयोग करने से पहले नए पते की पुष्टि करें।',
                submit: 'परिवर्तन सहेजें',
                submitting: 'सहेजा जा रहा है...',
                success_title: 'प्रोफ़ाइल अपडेट की गई',
                success_description: 'आपकी प्रोफ़ाइल सहेज ली गई है।',
                diagram_creation: {
                    heading: 'नए आरेख',
                    description:
                        'साइन इन होने पर आरेख बनाते समय FoxalDB डिफ़ॉल्ट सहेज स्थान उपयोग कर सकता है या हर बार पूछ सकता है।',
                    ask_each_time: 'हर बार मुझसे पूछें',
                    prefer_device: 'डिफ़ॉल्ट: यह डिवाइस (ब्राउज़र)',
                    prefer_online: 'डिफ़ॉल्ट: मेरा FoxalDB खाता (ऑनलाइन)',
                    saving: 'पसंद सहेजी जा रही है…',
                    reset_success_title: 'पसंद अपडेट हुई',
                    reset_success_description:
                        'अगली बार आरेख बनाते समय पूछा जाएगा कि कहाँ सहेजना है।',
                    save_error_title: 'पसंद सहेजी नहीं जा सकी',
                    save_error_description:
                        'पसंद अपडेट नहीं हो सकी। पुनः प्रयास करें।',
                },
                danger_zone: {
                    title: 'खतरनाक क्षेत्र',
                    description:
                        'पहुँच तुरंत बंद हो जाती है। ऑनलाइन खाते का डेटा 90 दिनों तक बहाल किया जा सकता है। उसके बाद वह स्थायी रूप से मिटा दिया जाता है।',
                    device_warning:
                        'केवल इस डिवाइस पर संग्रहीत आरेख आपके FoxalDB खाते को बंद करने पर नहीं मिटते।',
                    delete_account: 'खाता हटाएँ',
                    confirm_title: 'खाता हटाएँ',
                    confirm_description:
                        'आपकी पहुँच तुरंत समाप्त हो जाती है। आप इस खाते और योग्य ऑनलाइन आरेखों को 90 दिनों तक बहाल कर सकते हैं। उसके बाद खाता स्थायी रूप से मिट जाता है। केवल इस डिवाइस पर संग्रहीत आरेख इस ब्राउज़र में बने रहते हैं।',
                    current_password_label: 'वर्तमान पासवर्ड',
                    current_password_invalid: 'वर्तमान पासवर्ड गलत है।',
                    submit: 'खाता हटाएँ',
                    submitting: 'खाता हटाया जा रहा है...',
                    failure: 'आपका खाता हटाया नहीं जा सका। फिर से प्रयास करें।',
                },
            },
            account_recovery: {
                recoverable_description:
                    'यह पता हाल ही में हटाए गए खाते से जुड़ा है।',
                recoverable_until: 'यह खाता {{date}} तक बहाल किया जा सकता है।',
                restore_action: 'मेरा खाता बहाल करें',
                requesting: 'भेजा जा रहा है...',
                instructions_sent:
                    'यदि यह खाता बहाल किया जा सकता है, तो हमने इस ईमेल पते पर पुनर्प्राप्ति निर्देश भेज दिए हैं।',
                unavailable: 'इस पते से खाता नहीं बनाया जा सकता।',
                request_error:
                    'पुनर्प्राप्ति निर्देश नहीं भेजे जा सके। फिर से प्रयास करें।',
                page_title: 'FoxalDB — खाता बहाल करें',
                confirm_title: 'अपना खाता बहाल करें',
                confirm_description:
                    'बहाली आपके खाते को फिर से सक्रिय करती है और योग्य ऑनलाइन आरेख वापस लाती है। इसके बाद भी आपको साइन इन करना होगा।',
                restoring: 'बहाल किया जा रहा है...',
                restored_title: 'आपका खाता बहाल हो गया है।',
                restored_description:
                    'जारी रखने के लिए अपने मौजूदा पासवर्ड से साइन इन करें।',
                sign_in: 'साइन इन करें',
                invalid_title: 'यह बहाली लिंक अमान्य है या समाप्त हो चुका है।',
                invalid_description:
                    'पंजीकरण पृष्ठ से एक नया बहाली ईमेल माँगें।',
            },
            nav: {
                sign_in: 'साइन इन',
                logout: 'लॉग आउट',
                loading: '...',
                user_menu: 'खाता',
                settings: 'सेटिंग्स',
                change_language: 'भाषा',
            },
            pages: {
                login_title: 'FoxalDB — लॉग इन',
                register_title: 'FoxalDB — पंजीकरण',
                checking_session: 'सत्र की जाँच हो रही है…',
            },
            verify: {
                page_title: 'FoxalDB — ईमेल सत्यापित करें',
                title: 'अपना ईमेल सत्यापित करें',
                description:
                    'FoxalDB की ऑनलाइन सुविधाएँ इस्तेमाल करने से पहले अपना ईमेल पक्का करें। दोबारा भेजने या लॉग आउट करने के लिए आप साइन इन रहेंगे।',
                email_label: 'ईमेल',
                resend: 'ईमेल फिर भेजें',
                sending: 'भेजा जा रहा है…',
                sent: 'सत्यापन ईमेल भेज दिया गया।',
                resend_failure:
                    'सत्यापन ईमेल नहीं भेजा जा सका। फिर कोशिश करें।',
                cooldown: '{{seconds}} सेकंड बाद फिर भेज सकते हैं।',
                verified_title: 'ईमेल सत्यापित हो गया',
                verified_description:
                    'आपका ईमेल सत्यापित है। अब FoxalDB की ऑनलाइन सुविधाएँ इस्तेमाल कर सकते हैं।',
                verified_continue: 'जारी रखें',
                invalid_title: 'सत्यापन लिंक अमान्य है',
                invalid_description:
                    'यह लिंक अमान्य है या इसकी अवधि समाप्त हो गई है। साइन इन हों तो नया ईमेल माँगें।',
                sign_in: 'साइन इन',
                logout: 'लॉग आउट',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — पासवर्ड भूल गए',
                    title: 'पासवर्ड भूल गए?',
                    description:
                        'अपने FoxalDB खाते का ईमेल दर्ज करें। यदि खाता मौजूद है, हम रीसेट लिंक भेजेंगे।',
                    email_label: 'ईमेल',
                    send: 'लिंक भेजें',
                    sending: 'भेजा जा रहा है…',
                    sent: 'यदि इस ईमेल का खाता है, तो रीसेट लिंक भेज दिया गया है।',
                    back_to_sign_in: 'साइन इन पर वापस',
                },
                reset: {
                    page_title: 'FoxalDB — पासवर्ड रीसेट',
                    title: 'पासवर्ड रीसेट करें',
                    email_label: 'ईमेल',
                    password_label: 'नया पासवर्ड',
                    password_confirmation_label: 'नए पासवर्ड की पुष्टि',
                    submit: 'पासवर्ड रीसेट',
                    submitting: 'रीसेट हो रहा है…',
                    success_title: 'पासवर्ड अपडेट हुआ',
                    success_description:
                        'आपका पासवर्ड रीसेट हो गया। नए पासवर्ड से साइन इन करें।',
                    invalid_title: 'लिंक अमान्य',
                    invalid_description:
                        'यह रीसेट लिंक अमान्य या समाप्त है। जारी रखने के लिए नया लिंक मांगें।',
                    sign_in: 'साइन इन',
                },
                errors: {
                    rate_limit:
                        'बहुत अधिक अनुरोध। प्रतीक्षा करें और पुनः प्रयास करें।',
                    server: 'अनुरोध पूरा नहीं हो सका। पुनः प्रयास करें।',
                },
            },
            errors: {
                first_name_required: 'पहला नाम आवश्यक है।',
                last_name_required: 'अंतिम नाम आवश्यक है।',
                generic: 'कुछ गलत हो गया।',
            },
        },

        dbml: {
            ref_format: {
                label: 'संदर्भ शैली',
                inline: 'इनलाइन रेफ',
                standard: 'स्टैंडर्ड रेफ',
                show_inline: 'इनलाइन रेफ दिखाएँ',
                show_standard: 'स्टैंडर्ड रेफ दिखाएँ',
                hint: 'निर्यात किए गए DBML में संबंध कैसे लिखे जाएँ, चुनें।',
            },
        },

        merge_wizard: {
            title: 'मर्ज करें',
            description: 'तुलना करने का स्रोत',
            source_label: 'स्रोत',
            source_hint: 'प्रारूप अपने आप पहचाना जाता है।',
            choose_file: 'फ़ाइल आयात करें',
            change_file_aria: 'चुनी गई फ़ाइल: {{name}}। दूसरी फ़ाइल चुनें।',
            analyzing: 'स्रोत पहचाना जा रहा है…',
            detection: {
                unsupported_description:
                    'मर्ज के लिए यह प्रारूप समर्थित नहीं है।',
            },
            compare: 'तुलना करें',
            comparing: 'तुलना हो रही है…',
            cancel: 'रद्द करें',
            applying: 'लागू किया जा रहा है…',
            applied: 'मर्ज लागू हो गया',
            unavailable: 'मर्ज सहेजे गए आरेखों के लिए उपलब्ध है।',
            include_deletions: {
                label: 'हटाने का प्रस्ताव दें',
                description:
                    'तुलना किए गए स्रोत में न होने वाले तत्वों को आरेख से हटाने का प्रस्ताव दें।',
                warning:
                    'अधूरा स्रोत उन तत्वों को हटाने का सुझाव दे सकता है जो उसमें नहीं हैं।',
                warning_info_aria: 'आंशिक स्रोत के साथ हटाने की जानकारी',
            },
            errors: {
                unable_to_detect: 'यह स्रोत पहचाना नहीं जा सका।',
                unsupported_source: 'यह स्रोत समर्थित नहीं है।',
                unsupported_file_extension: 'यह फ़ाइल प्रकार समर्थित नहीं है।',
                malformed_source: 'यह स्रोत पढ़ा नहीं जा सका।',
                invalid_diagram_json:
                    'डायाग्राम JSON अमान्य है। फ़ाइल जाँचें और पुनः प्रयास करें।',
                malformed_archive: 'यह संग्रह पढ़ा नहीं जा सका।',
                unreadable_file: 'चुनी गई फ़ाइल पढ़ी नहीं जा सकी।',
                file_too_large: 'यह फ़ाइल बहुत बड़ी है।',
                malformed_diagram: 'इस स्रोत की तुलना नहीं हो सकी।',
                database_type_mismatch:
                    'यह स्रोत आरेख के डेटाबेस से मेल नहीं खाता।',
                payload_too_large: 'तुलना बहुत बड़ी है।',
                analysis_failed: 'तुलना विफल रही।',
                rate_limit: 'बहुत अधिक तुलनाएँ। थोड़ी देर बाद फिर कोशिश करें।',
                unauthenticated: 'तुलना करने के लिए साइन इन करें।',
                forbidden: 'आप इस आरेख की तुलना नहीं कर सकते।',
                unexpected: 'तुलना विफल रही।',
                autosave_failed: 'तुलना से पहले आरेख सहेजा नहीं जा सका।',
                stale_comparison: 'आरेख बदल गया। फिर से तुलना करें।',
                incomplete_selection:
                    'यह तुलना पुरानी हो गई है। फिर से तुलना करें।',
                project_unreadable: 'यह प्रोजेक्ट पढ़ा नहीं जा सका।',
                invalid_resolution: 'जारी रखने के लिए मान्य विकल्प चुनें।',
            },
            apply_errors: {
                malformed_diagram: 'मर्ज लागू नहीं हो सका।',
                database_type_mismatch:
                    'यह स्रोत आरेख के डेटाबेस से मेल नहीं खाता।',
                payload_too_large: 'मर्ज बहुत बड़ा है।',
                unsupported_source: 'यह स्रोत समर्थित नहीं है।',
                analysis_failed: 'मर्ज विफल रहा।',
                rate_limit:
                    'मर्ज के बहुत अधिक प्रयास। थोड़ी देर बाद फिर कोशिश करें।',
                unauthenticated: 'मर्ज करने के लिए साइन इन करें।',
                forbidden: 'आप इस आरेख को मर्ज नहीं कर सकते।',
                unexpected: 'मर्ज विफल रहा।',
            },
            preview: {
                canvas_aria: 'स्कीमा मर्ज आरेख पूर्वावलोकन',
            },
            result: {
                summary: 'मर्ज करने से पहले बदलाव देखें।',
                change_legend_aria: 'परिवर्तन चिह्नों की व्याख्या',
                change_legend_title: 'चिह्न',
                operation_detail_aria: 'परिवर्तन का विवरण',
                changes: 'परिवर्तन',
                preview: 'पूर्वावलोकन',
                no_differences: 'कोई अंतर नहीं मिला',
                done: 'समाप्त करें',
                views_not_compared:
                    'यह स्रोत प्रारूप दृश्यों की विश्वसनीय तुलना नहीं कर सकता।',
                analysis_error: 'इस तुलना की समीक्षा नहीं हो सकी।',
                empty_section: 'कोई बदलाव नहीं',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} गुण बदला',
                properties_changed_other: '{{count}} गुण बदले',
                merge_one: '{{count}} बदलाव मर्ज करें',
                merge_other: '{{count}} बदलाव मर्ज करें',
                select_change: 'बदलाव चुनें: {{description}}',
                select_all_section: '{{section}} के सभी बदलाव चुनें',
                attribute_changed: '{{attribute}} बदला',
                empty_value: 'कोई नहीं',
                sections: {
                    table: 'तालिकाएँ',
                    field: 'फ़ील्ड',
                    relationship: 'संबंध',
                    index: 'इंडेक्स',
                    check: 'CHECK बाधाएँ',
                    view: 'दृश्य',
                },
                merge_disabled_empty:
                    'मर्ज करने के लिए कम से कम एक परिवर्तन चुनें।',
                merge_disabled_conflict:
                    'मर्ज करने से पहले चयनित विरोध हल करें।',
                merge_disabled_conflicts_one:
                    'मर्ज करने से पहले {{count}} विरोध हल करना होगा।',
                merge_disabled_conflicts_other:
                    'मर्ज करने से पहले {{count}} विरोध हल करने होंगे।',
                section_conflict: 'इस श्रेणी में हल करने योग्य विरोध है।',
                pk_confirm_title: 'प्राथमिक कुंजी परिवर्तन की पुष्टि करें',
                pk_confirm_description:
                    'यह मर्ज समग्र प्राथमिक कुंजी घटाता है और तालिका की विशिष्टता नियम बदल सकता है।',
                pk_confirm_tables: 'प्रभावित तालिकाएँ: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'हटाना बंद होने के कारण मौजूदा CHECK बाधा बनी रहती है। इसे केवल तभी चुनें जब यह स्वतंत्र हो।',
                    ambiguous_index_replacement:
                        'हटाना बंद होने के कारण मौजूदा इंडेक्स बना रहता है। इसे केवल तभी चुनें जब यह स्वतंत्र हो।',
                    invalid_check:
                        'यह CHECK व्यंजक अमान्य है और लागू नहीं किया जा सकता।',
                    unresolved_check:
                        'इस बाधा द्वारा उपयोग किए गए स्तंभ निर्धारित नहीं किए जा सके।',
                    check_resource_limit:
                        'यह CHECK व्यंजक विश्लेषण के लिए बहुत बड़ा है और लागू नहीं किया जा सकता।',
                    surviving_check_requires_deletion:
                        'इस परिवर्तन के लिए CHECK बाधा हटानी होगी।',
                    surviving_check_blocks_field_change:
                        'यह परिवर्तन अवरुद्ध है क्योंकि बची हुई CHECK बाधा हटाई नहीं जा सकती।',
                    unresolved_check_requires_deletion:
                        'इस परिवर्तन के लिए अनसुलझी CHECK बाधा हटानी होगी।',
                    unresolved_check_blocks_field_change:
                        'यह परिवर्तन अवरुद्ध है क्योंकि अनसुलझी CHECK बाधा की संगतता सिद्ध नहीं की जा सकती।',
                    unresolved_check_conflicts_with_field_change:
                        'यह क्रिया किसी अन्य चयनित परिवर्तन के साथ असंगत है।',
                    mutual_field_check:
                        'ये नई फ़ील्ड जाँचें एक-दूसरे पर निर्भर हैं और दोनों का चयन आवश्यक है।',
                    blocked_prerequisite:
                        'यह परिवर्तन किसी अवरुद्ध क्रिया पर निर्भर है।',
                    composite_primary_key_reduction:
                        'यह परिवर्तन समग्र प्राथमिक कुंजी घटाता है।',
                    composite_primary_key_change:
                        'यह परिवर्तन समग्र प्राथमिक कुंजी बदलता है।',
                    active_conflict:
                        'यह क्रिया किसी अन्य चयनित परिवर्तन के साथ असंगत है।',
                    blocked: 'यह क्रिया लागू नहीं की जा सकती।',
                },
                change: {
                    add: 'जोड़ें',
                    modify: 'बदलें',
                    rename: 'नाम बदलें',
                    delete: 'हटाएँ',
                },
                action_description: {
                    add: '{{label}} जोड़ें',
                    modify: '{{label}} बदलें',
                    rename: '{{from}} का नाम {{to}} करें',
                    delete: '{{label}} हटाएँ',
                },
                entity: {
                    table: 'तालिका {{name}}',
                    view: 'दृश्य {{name}}',
                },
                cardinality: {
                    one: 'एक',
                    many: 'अनेक',
                },
                attributes: {
                    type: 'प्रकार',
                    nullable: 'रिक्त मान्य',
                    primaryKey: 'प्राथमिक कुंजी',
                    unique: 'अद्वितीय',
                    increment: 'स्वतः वृद्धि',
                    isArray: 'सरणी',
                    length: 'लंबाई',
                    precision: 'परिशुद्धता',
                    scale: 'स्केल',
                    default: 'डिफ़ॉल्ट मान',
                    comment: 'टिप्पणी',
                    check: 'जाँच',
                    collation: 'कोलेशन',
                    name: 'नाम',
                    onDelete: 'हटाने पर',
                    onUpdate: 'अद्यतन पर',
                    sourceCardinality: 'स्रोत कार्डिनैलिटी',
                    targetCardinality: 'लक्ष्य कार्डिनैलिटी',
                    materialized: 'मटेरियलाइज़्ड',
                    indexes: 'इंडेक्स बदले',
                    checks: 'जाँचें बदलीं',
                    dependencies: 'निर्भरताएँ बदलीं',
                    sourceFields: 'स्रोत फ़ील्ड बदले',
                    targetFields: 'लक्ष्य फ़ील्ड बदले',
                },
            },
        },

        legal: {
            nav: {
                label: 'कानूनी जानकारी',
                legal: 'कानूनी सूचना',
                privacy: 'गोपनीयता नीति',
                terms: 'उपयोग की शर्तें',
                source: 'स्रोत कोड',
                home: 'होम',
            },
            last_updated: 'अंतिम अपडेट: {{date}}',
            pages: {
                legal_title: 'FoxalDB कानूनी सूचना',
                privacy_title: 'FoxalDB गोपनीयता नीति',
                terms_title: 'FoxalDB उपयोग की शर्तें',
            },
        },

        language_select: {
            change_language: 'भाषा बदलें',
        },

        on: 'चालू',
        off: 'बंद',
    },
};

export const hiMetadata: LanguageMetadata = {
    name: 'Hindi (India)',
    nativeName: 'हिन्दी (भारत)',
    code: 'hi',
    countryCode: 'in',
};
