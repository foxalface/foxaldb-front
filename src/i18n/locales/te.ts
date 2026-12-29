import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/te';
import { djangoExportNoteMessages } from '../django-export-notes/te';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/te';

export const te: LanguageTranslation = {
    translation: {
        validation: {
            required: 'తప్పనిసరి',
            required_fields: 'దయచేసి తప్పనిసరి ఫీల్డ్‌లను పూరించండి.',
            invalid_fields: 'కొన్ని ఫీల్డ్‌లపై మీ దృష్టి అవసరం.',
            invalid_email: 'చెల్లుబాటు అయ్యే ఇమెయిల్ చిరునామాను నమోదు చేయండి.',
            password_confirmation: 'పాస్‌వర్డ్‌లు సరిపోలడం లేదు.',
            invalid: 'ఈ ఫీల్డ్‌ను తనిఖీ చేయండి.',
            too_short: 'ఇది చాలా చిన్నది.',
            too_long: 'ఇది చాలా పొడవు.',
            already_used: 'ఇది ఇప్పటికే ఉపయోగంలో ఉంది.',
        },
        errors: {
            network:
                'నెట్‌వర్క్ సమస్య. కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
            forbidden: 'దీన్ని చేయడానికి మీకు అనుమతి లేదు.',
            not_found: 'మేము దాన్ని కనుగొనలేకపోయాం.',
            server: 'మా వైపు సమస్య వచ్చింది. మళ్లీ ప్రయత్నించండి.',
            too_many_requests:
                'చాలా ఎక్కువ అభ్యర్థనలు. దయచేసి వేచి మళ్లీ ప్రయత్నించండి.',
            unauthenticated: 'కొనసాగించడానికి సైన్ ఇన్ చేయండి.',
            session_expired: 'మీ సెషన్ ముగిసింది. మళ్లీ సైన్ ఇన్ చేయండి.',
            invalid_credentials: 'ఈమెయిల్ లేదా పాస్‌వర్డ్ తప్పు.',
            generic: 'ఏదో తప్పు జరిగింది. మళ్లీ ప్రయత్నించండి.',
        },
        toast: {
            close: 'మూసివేయి',
        },
        canvas_toasts: {
            incompatible_fields_title: 'ఫీల్డ్ రకాలు అనుకూలంగా లేవు',
            incompatible_fields_description:
                'సంబంధాలు అనుకూలమైన ఫీల్డ్ రకాల మధ్య మాత్రమే సృష్టించవచ్చు',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML ఎగుమతి విఫలమైంది',
            generate_failed_description: 'DBMLను రూపొందించలేకపోయాం.',
            empty_field_names:
                '{{tables}}లో పేరు లేని ఫీల్డ్‌లు DBML ఎగుమతి నుండి మినహాయించబడ్డాయి.',
        },
        editor_sidebar: {
            tables: 'టేబల్లు',
            refs: 'సంబంధాలు',
            dependencies: 'ఆధారతలు',
            custom_types: 'కస్టమ్ టైప్స్',
            conversations: 'సంభాషణలు',
            conversations_unread_aria: 'సంభాషణలలో {{count}} చదవని సందేశాలు',
            visuals: 'Visuals',
            activities: 'కార్యకలాపం',
            share: 'షేర్ చేయండి',
            tags: 'ట్యాగ్‌లు',
            filters: 'ఫిల్టర్లు',
        },
        menu: {
            actions: {
                diagram: 'డయాగ్రామ్',
                new: 'కొత్తది...',
                open: 'తెరవండి...',
                save: 'సేవ్',
                import: 'డేటాబేస్‌ను దిగుమతి చేసుకోండి',
                export: 'ఎగుమతి చేయి...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQL ఎగుమతి',
                export_as: 'వగా ఎగుమతి చేయండి',
                merge: 'విలీనం...',
                delete_diagram: 'తొలగించండి',
            },
            edit: {
                edit: 'సవరించు',
                undo: 'తిరిగి చేయు',
                redo: 'మరలా చేయు',
                clear: 'తొలగించు',
            },
            view: {
                view: 'కாணండి',
                show_sidebar: 'సైడ్‌బార్ చూపించు',
                hide_sidebar: 'సైడ్‌బార్ దాచండి',
                hide_cardinality: 'కార్డినాలిటీని దాచండి',
                show_cardinality: 'కార్డినాలిటీని చూపించండి',
                show_field_attributes: 'ఫీల్డ్ గుణాలను చూపించు',
                hide_field_attributes: 'ఫీల్డ్ గుణాలను దాచండి',
                zoom_on_scroll: 'స్క్రోల్‌పై జూమ్',
                show_views: 'డేటాబేస్ వ్యూలు',
                theme: 'థీమ్',
                show_dependencies: 'ఆధారాలు చూపించండి',
                hide_dependencies: 'ఆధారాలను దాచండి',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'సహాయం',
                docs_website: 'డాక్యుమెంటేషన్',
                join_discord: 'డిస్కార్డ్‌లో మా నుంచి చేరండి',
            },
        },

        delete_diagram_alert: {
            title: 'డయాగ్రామ్‌ను తొలగించు',
            description:
                'ఈ చర్యను తిరిగి చేయలేరు. ఇది డయాగ్రామ్‌ను శాశ్వతంగా తొలగిస్తుంది.',
            description_online:
                'ఈ రేఖాచిత్రం తొలగించబడుతుంది మరియు 90 రోజుల వరకు పునరుద్ధరించవచ్చు. ఆ తర్వాత అది శాశ్వతంగా తొలగించబడుతుంది.',
            cancel: 'రద్దు',
            delete: 'తొలగించు',
            delete_failed: 'డయాగ్రామ్‌ను తొలగించలేకపోయాం.',
        },

        clear_diagram_alert: {
            title: 'చిత్రాన్ని తొలగించు',
            description:
                'ఈ చర్యను తిరిగి చేయలేరు. ఇది చిత్రంలో ఉన్న అన్ని డేటాను శాశ్వతంగా తొలగిస్తుంది.',
            cancel: 'రద్దు',
            clear: 'తొలగించు',
        },

        diagram_save: {
            failed: 'మీ మార్పులను సేవ్ చేయలేకపోయాం.',
            duplicate_tag_name: 'ఈ పేరుతో ట్యాగ్ ఇప్పటికే ఉంది.',
            duplicate_saved_filter_name:
                'ఈ పేరుతో సేవ్ చేసిన ఫిల్టర్ ఇప్పటికే ఉంది.',
            stale_saved_filter: 'వేరొకరు ఈ సేవ్ చేసిన ఫిల్టర్‌ను మార్చారు.',
            invalid_saved_filter: 'ఈ సేవ్ చేసిన ఫిల్టర్ చెల్లదు.',
        },

        diagram_access: {
            removed: {
                title: 'యాక్సెస్ తీసివేయబడింది',
                description: 'మీకు ఈ డయాగ్రామ్‌కు ఇంకా యాక్సెస్ లేదు.',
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
            title: 'చిత్రాన్ని స్వయంచాలకంగా అమర్చండి',
            description:
                'ఈ చర్య చిత్రంలోని అన్ని పట్టికలను పునఃస్థాపిస్తుంది. మీరు కొనసాగించాలనుకుంటున్నారా?',
            reorder: 'స్వయంచాలకంగా అమర్చండి',
            cancel: 'రద్దు',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'కాపీ విఫలమైంది',
                description: 'క్లిప్‌బోర్డ్ మద్దతు ఇవ్వదు',
            },
            failed: {
                title: 'కాపీ విఫలమైంది',
                description: 'ఏదో తప్పు జరిగింది. దయచేసి మళ్లీ ప్రయత్నించండి.',
            },
        },

        theme: {
            system: 'సిస్టమ్',
            light: 'హালకా',
            dark: 'నలుపు',
        },

        zoom: {
            on: 'ఆన్',
            off: 'ఆఫ్',
        },

        last_saved: 'చివరిగా సేవ్ చేయబడిన',
        saved: 'సేవ్ చేయబడింది',
        loading_diagram: 'చిత్రం లోడ్ అవుతోంది...',
        deselect_all: 'అన్ని ఎంచుకోకుండా ఉంచు',
        select_all: 'అన్ని ఎంచుకోండి',
        delete: 'తొలగించు',
        clear: 'తొలగించు',
        show_more: 'మరింత చూపించు',
        show_less: 'తక్కువ చూపించు',
        copy_to_clipboard: 'క్లిప్బోర్డుకు కాపీ చేయండి',
        copied: 'కాపీ చేయబడింది!',

        tags: {
            title: 'ట్యాగ్‌లు',
            assign: 'ట్యాగ్‌లు కేటాయించండి',
            search: 'ట్యాగ్ వెతకండి',
            no_results: 'సరిపోలే ట్యాగ్‌లు లేవు',
            create_tag: 'ట్యాగ్ సృష్టించండి',
            open_tags_panel: 'ట్యాగ్ ప్యానెల్ తెరవండి',
            empty_state: {
                title: 'ట్యాగ్‌లు లేవు',
                description:
                    'ట్యాగ్‌లు పట్టికలు, వ్యూలు, ఫీల్డ్‌లు మరియు సంబంధాలను లేబుల్ చేసి డయాగ్రామ్‌ను ఫిల్టర్ చేయడానికి సహాయపడతాయి.',
                search_description: 'మరొక శోధన పదాన్ని ప్రయత్నించండి.',
            },
            create_dialog: {
                title: 'ట్యాగ్ సృష్టించండి',
                description: 'ట్యాగ్ పేర్లు డయాగ్రామ్‌లో అనన్యంగా ఉండాలి.',
                cancel: 'రద్దు',
                confirm_create: 'సృష్టించు',
                confirm_create_and_assign: 'సృష్టించి కేటాయించు',
                create_options: 'మరిన్ని సృష్టి ఎంపికలు',
            },
        },
        side_panel: {
            view_all_options: 'అన్ని ఎంపికలను చూడండి...',
            search_placeholder: 'శోధించండి...',
            tags_section: {
                title: 'ట్యాగ్‌లు',
                add_tag: 'ట్యాగ్ జోడించండి',
                search: 'ట్యాగ్ వెతకండి',
                collapse: 'అన్నీ మూసివేయి',
                clear: 'ఫిల్టర్ తీసివేయి',
                no_results: 'మీ శోధనకు సరిపోలే ట్యాగ్ లేదు.',
                empty_state: {
                    title: 'ట్యాగ్‌లు లేవు',
                    description:
                        'ట్యాగ్‌లు పట్టికలు, వ్యూలు, ఫీల్డ్‌లు మరియు సంబంధాలను గుర్తించి రేఖాచిత్రాన్ని ఫిల్టర్ చేస్తాయి.',
                },
                name_placeholder: 'ట్యాగ్ పేరు',
                save_name: 'ట్యాగ్ పేరు సేవ్ చేయండి',
                empty_name: 'ట్యాగ్ పేరు నమోదు చేయండి.',
                name_too_long: 'ట్యాగ్ పేర్లు గరిష్ఠంగా 255 అక్షరాలు మాత్రమే.',
                duplicate_name: 'ఈ పేరుతో ట్యాగ్ ఇప్పటికే ఉంది.',
                actions: 'ట్యాగ్ చర్యలు',
                rename: 'ట్యాగ్ పేరు మార్చండి',
                delete: 'ట్యాగ్ తొలగించండి',
                assignments: 'కేటాయింపులు',
                assignment_count_one: '1 కేటాయింపు',
                assignment_count_other: '{{count}} కేటాయింపులు',
                unused: 'ఉపయోగించని',
                no_assignments: 'కేటాయింపులు లేవు',
                remove_assignment: '{{name}} కేటాయింపు తీసివేయండి',
                locate: '{{name}}ను కనుగొనండి',
                hidden: '{{name}} ప్రస్తుత ఫిల్టర్‌ల వల్ల దాచబడింది.',
                groups: {
                    tables: 'పట్టికలు',
                    views: 'వ్యూలు',
                    fields: 'ఫీల్డ్‌లు',
                    relationships: 'సంబంధాలు',
                },
                delete_dialog: {
                    title: 'ట్యాగ్ తొలగించండి',
                    description:
                        '"{{name}}" ట్యాగ్ {{count}} కేటాయింపులతో తొలగించబడుతుంది. ఈ ట్యాగ్‌ను ఉపయోగించే ఫిల్టర్‌లు మారవచ్చు. పట్టికలు, వ్యూలు, ఫీల్డ్‌లు మరియు సంబంధాలు తొలగించబడవు.',
                    confirm: 'ట్యాగ్ తొలగించండి',
                    cancel: 'రద్దు',
                },
            },
            filters_section: {
                title: 'ఫిల్టర్లు',
                match_label: 'సరిపోలిక',
                match: {
                    any: 'ఏదైనా',
                    all: 'అన్నీ',
                    none: 'ఏవీ కావు',
                    any_hint: 'ఎంచుకున్న ట్యాగ్‌లలో కనీసం ఒకటి',
                    all_hint: 'ఎంచుకున్న ప్రతి ట్యాగ్',
                    none_hint: 'ఎంచుకున్న ట్యాగ్‌లు ఏవీ కావు',
                },
                summary: {
                    no_constraint: 'ట్యాగ్ పరిమితి లేదు',
                    selected: '{{count}} ఎంచుకున్నారు',
                },
                clear: 'తీసివేయండి',
                empty: 'ఈ రేఖాచిత్రంలో ట్యాగ్‌లు లేవు',
                tabs: {
                    schemas: 'స్కీమాలు',
                },
                areas: {
                    no_constraint: 'ప్రాంత పరిమితి లేదు',
                    empty: 'ఈ రేఖాచిత్రంలో ప్రాంతాలు లేవు',
                    color: 'ప్రాంతపు రంగు',
                },
                schemas: {
                    no_constraint: 'స్కీమా పరిమితి లేదు',
                    empty: 'ఈ రేఖాచిత్రంలో స్కీమాలు లేవు',
                },
                query: {
                    empty: 'షరతులు లేవు',
                    empty_state: {
                        title: 'ఫిల్టర్లు లేవు',
                        description:
                            'ప్రారంభించడానికి షరతు లేదా సమూహాన్ని జోడించండి',
                        add_condition: 'షరతు జోడించండి',
                        add_group: 'సమూహం జోడించండి',
                    },
                    add: 'జోడించండి',
                    add_condition: 'షరతు',
                    add_group: 'సమూహం',
                    delete_all: 'అన్నీ తొలగించండి',
                    delete_condition: 'షరతును తొలగించండి',
                    delete_group: 'సమూహాన్ని తొలగించండి',
                    remove: 'తొలగించండి',
                    status_active: 'సక్రియ షరతు',
                    status_incomplete: 'అసంపూర్ణ షరతు వర్తింపబడదు',
                    collapse_group: 'సమూహాన్ని ముడుచు',
                    expand_group: 'సమూహాన్ని విస్తరించు',
                    group_incomplete_warning:
                        'ఈ సమూహంలో అసంపూర్ణ షరతులు ఉన్నాయి',

                    group_operator: 'సమూహ ఆపరేటర్',
                    views_hidden:
                        'వ్యూలు వ్యూ మెనూలో దాచబడ్డాయి. ఈ ఫిల్టర్ వ్యూలను లక్ష్యంగా పెట్టగలదు, కానీ డేటాబేస్ వ్యూలు ఆన్ అయ్యే వరకు అవి కాన్వాస్‌పై కనిపించవు.',
                    too_complex:
                        'ఈ ఫిల్టర్ చాలా క్లిష్టంగా ఉంది. వర్తింపజేయడానికి ముందు దీన్ని సరళంగా చేయండి.',
                    target: {
                        label: 'లక్ష్యం',
                        table: 'పట్టిక',
                        field: 'ఫీల్డ్',
                        relationship: 'సంబంధం',
                        view: 'వ్యూ',
                    },
                    property: {
                        label: 'లక్షణం',
                        tag: 'ట్యాగ్',
                        area: 'ప్రాంతం',
                        schema: 'స్కీమా',
                        name: 'పేరు',
                    },
                    operator: {
                        label: 'ఆపరేటర్',
                        is_any_of: 'వీటిలో ఏదైనా',
                        is_all_of: 'ఇవన్నీ',
                        is_none_of: 'వీటిలో ఏదీ కాదు',
                        contains: 'కలిగి ఉంది',
                        does_not_contain: 'కలిగి లేదు',
                        starts_with: 'తో మొదలు',
                        ends_with: 'తో అంతం',
                        is: 'అవుతుంది',
                        is_not: 'కాదు',
                    },
                    operator_group: {
                        and: 'మరియు',
                        or: 'లేదా',
                    },
                    value: {
                        label: 'విలువ',
                        tags: 'ట్యాగ్‌లు',
                        areas: 'ప్రాంతాలు',
                        schemas: 'స్కీమాలు',
                        name_placeholder: 'పేరు',
                        select: 'ఎంచుకోండి',
                        summary_more: '{{name}} +{{count}}',
                        none: 'విలువలు ఎంచుకోండి',
                        selected: '{{count}} ఎంచుకున్నారు',
                        empty_options: 'ఎంచుకోవడానికి ఏమీ లేదు',
                    },
                },
                saved: {
                    tab_editor: 'ఎడిటర్',
                    tab_saved: 'సేవ్ చేసినవి',
                    custom_filter: 'అనుకూల ఫిల్టర్',
                    save: 'సేవ్ చేయి',
                    save_as: 'ఇలా సేవ్ చేయి',
                    save_menu: 'మరిన్ని సేవ్ చర్యలు',
                    saved_state: 'సేవ్ అయింది',
                    unsaved_changes: 'సేవ్ కాని మార్పులు',
                    invalid: 'చెల్లని ఫిల్టర్',
                    invalid_tooltip:
                        'ఈ సేవ్ చేసిన ఫిల్టర్ ఇప్పుడు లేని దానిని సూచిస్తోంది.',
                    missing_reference:
                        'ఈ నిబంధన ఇప్పుడు లేని దానిని సూచిస్తోంది.',
                    definition_changed: 'పంచుకున్న సేవ్ చేసిన ఫిల్టర్ మారింది.',
                    detached:
                        'ఈ సేవ్ చేసిన ఫిల్టర్ తొలగించబడింది. దీన్ని కొత్త ఫిల్టర్‌గా సేవ్ చేయండి.',
                    reload: 'మళ్లీ లోడ్ చేయి',
                    search_placeholder: 'ఫిల్టర్లను వెతకండి...',
                    empty_title: 'సేవ్ చేసిన ఫిల్టర్లు లేవు',
                    empty_description:
                        'ఈ చిత్రంలో మళ్లీ వాడటానికి ఫిల్టర్‌ను సేవ్ చేయండి.',
                    no_results: 'ఈ శోధనకు సరిపోయే సేవ్ చేసిన ఫిల్టర్ లేదు.',
                    clear_search: 'తుడిచివేయి',
                    active: 'క్రియాశీల ఫిల్టర్',
                    actions: '{{name}} చర్యలు',
                    duplicate: 'నకలు',
                    delete: 'తొలగించు',
                    delete_title: 'సేవ్ చేసిన ఫిల్టర్‌ను తొలగించు',
                    delete_description:
                        'సేవ్ చేసిన ఫిల్టర్ "{{name}}" తొలగించబడుతుంది.',
                    cancel: 'రద్దు',
                    name_label: 'ఫిల్టర్ పేరు',
                    name_description: 'ఈ సేవ్ చేసిన ఫిల్టర్‌కు పేరు ఎంచుకోండి.',
                    create_title: 'ఫిల్టర్‌ను సేవ్ చేయి',
                    save_as_title: 'ఇలా సేవ్ చేయి',
                    empty_name: 'పేరు నమోదు చేయండి.',
                    duplicate_name:
                        'ఈ పేరుతో సేవ్ చేసిన ఫిల్టర్ ఇప్పటికే ఉంది.',
                    name_too_long: 'గరిష్టంగా 255 అక్షరాలు వాడండి.',
                    unsaved_title: 'సేవ్ కాని మార్పులు',
                    unsaved_description:
                        'ప్రస్తుత ఫిల్టర్‌లో సేవ్ కాని మార్పులు ఉన్నాయి.',
                    unsaved_confirm: 'కొనసాగించు',
                    unsaved_cancel: 'రద్దు',
                },
            },
            tables_section: {
                tables: 'పట్టికలు',
                add_table: 'పట్టికను జోడించు',
                add_view: 'వ్యూ జోడించండి',
                filter: 'ఫిల్టర్',
                collapse: 'అన్ని కూల్ చేయి',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'ఫీల్డులు',
                    nullable: 'నల్వాలు?',
                    primary_key: 'ప్రాథమిక కీ',
                    indexes: 'ఇండెక్సులు',
                    check_constraints: 'తనిఖీ పరిమితులు',
                    comments: 'వ్యాఖ్యలు',
                    no_comments: 'వ్యాఖ్యలు లేవు',
                    add_field: 'ఫీల్డ్ జోడించు',
                    add_index: 'ఇండెక్స్ జోడించు',
                    add_check: 'తనిఖీ జోడించు',
                    index_select_fields: 'ఫీల్డ్స్ ఎంచుకోండి',
                    no_types_found: 'ప్రకృతులు కనుగొనబడలేదు',
                    field_name: 'పేరు',
                    field_type: 'ప్రకృతి',
                    field_actions: {
                        menu_title: 'ఫీల్డ్ ఎంపికలు',
                        attributes: 'గుణాలు',
                        title: 'ఫీల్డ్ గుణాలు',
                        open_discussion: 'సంభాషణ తెరవండి',
                        unique: 'అద్వితీయ',
                        auto_increment: 'ఆటో ఇంక్రిమెంట్',
                        comments: 'వ్యాఖ్యలు',
                        no_comments: 'వ్యాఖ్యలు లేవు',
                        delete_field: 'ఫీల్డ్ తొలగించు',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'సూక్ష్మత',
                        scale: 'స్కేల్',
                    },
                    index_actions: {
                        title: 'ఇండెక్స్ గుణాలు',
                        name: 'పేరు',
                        unique: 'అద్వితీయ',
                        index_type: 'ఇండెక్స్ రకం',
                        delete_index: 'ఇండెక్స్ తొలగించు',
                    },
                    check_constraint_actions: {
                        title: 'తనిఖీ పరిమితి',
                        expression: 'వ్యక్తీకరణ',
                        delete: 'పరిమితిని తొలగించు',
                    },
                    table_actions: {
                        title: 'పట్టిక చర్యలు',
                        open_discussion: 'సంభాషణ తెరవండి',
                        change_schema: 'స్కీమాను మార్చు',
                        add_field: 'ఫీల్డ్ జోడించు',
                        add_index: 'ఇండెక్స్ జోడించు',
                        // TODO: Translate
                        duplicate_table: 'పట్టికను నకలు చేయండి',
                        delete_table: 'పట్టికను తొలగించు',
                    },
                },
                empty_state: {
                    title: 'పట్టికలు లేవు',
                    description: 'ప్రారంభించడానికి ఒక పట్టిక సృష్టించండి',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'ఫిల్టర్',
                clear: 'ఫిల్టర్‌ను క్లియర్ చేయండి',
                no_results: 'మీ ఫిల్టర్‌కు సరిపోలే రెఫరెన్స్‌లు కనుగొనబడలేదు.',
                collapse: 'అన్ని కూల్ చేయి',
                add_relationship: 'సంబంధం జోడించు',
                relationships: 'సంబంధాలు',
                dependencies: 'ఆధారాలు',
                relationship: {
                    relationship: 'సంబంధం',
                    primary: 'ప్రాథమిక పట్టిక',
                    foreign: 'సంబంధిత పట్టిక',
                    cardinality: 'కార్డినాలిటీ',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'సంబంధం తొలగించు',
                    switch_tables: 'పట్టికలను మార్చు',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'చర్యలు',
                        open_discussion: 'సంభాషణ తెరవండి',
                        delete_relationship: 'సంబంధం తొలగించు',
                    },
                },
                dependency: {
                    dependency: 'ఆధారం',
                    table: 'పట్టిక',
                    dependent_table: 'ఆధారిత వీక్షణ',
                    delete_dependency: 'ఆధారాన్ని తొలగించు',
                    dependency_actions: {
                        title: 'చర్యలు',
                        delete_dependency: 'ఆధారాన్ని తొలగించు',
                    },
                },
                empty_state: {
                    title: 'సంబంధాలు లేవు',
                    description: 'ప్రారంభించడానికి ఒక సంబంధం సృష్టించండి',
                },
            },

            areas_section: {
                areas: 'ప్రాంతాలు',
                add_area: 'ప్రాంతం జోడించండి',
                filter: 'ఫిల్టర్',
                clear: 'ఫిల్టర్‌ను క్లియర్ చేయండి',
                no_results: 'మీ ఫిల్టర్‌కు సరిపోలే ప్రాంతాలు కనుగొనబడలేదు.',

                area: {
                    area_actions: {
                        title: 'ప్రాంత చర్యలు',
                        edit_name: 'పేరు సవరించండి',
                        delete_area: 'ప్రాంతాన్ని తొలగించండి',
                    },
                },
                empty_state: {
                    title: 'ప్రాంతాలు లేవు',
                    description: 'ప్రారంభించడానికి ఒక ప్రాంతం సృష్టించండి',
                },
            },

            visuals_section: {
                visuals: 'Visuals',
                tabs: {
                    areas: 'ప్రాంతాలు',
                    notes: 'గమనికలు',
                },
            },

            notes_section: {
                filter: 'ఫిల్టర్',
                add_note: 'గమనిక జోడించండి',
                no_results: 'గమనికలు కనుగొనబడలేదు',
                clear: 'ఫిల్టర్‌ను క్లియర్ చేయండి',
                empty_state: {
                    title: 'గమనికలు లేవు',
                    description:
                        'కాన్వాస్‌పై టెక్స్ట్ ఉల్లేఖనలను జోడించడానికి ఒక గమనికను సృష్టించండి',
                },
                note: {
                    empty_note: 'ఖాళీ గమనిక',
                    note_actions: {
                        title: 'గమనిక చర్యలు',
                        edit_content: 'కంటెంట్‌ను సవరించండి',
                        delete_note: 'గమనికను తొలగించండి',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'అనుకూల రకాలు',
                filter: 'ఫిల్టర్',
                clear: 'ఫిల్టర్‌ను క్లియర్ చేయండి',
                no_results: 'మీ ఫిల్టర్‌కు సరిపోలే అనుకూల రకాలు కనుగొనబడలేదు.',
                new_type: 'కొత్త రకం',
                empty_state: {
                    title: 'అనుకూల రకాలు లేవు',
                    description:
                        'మీ డేటాబేస్‌లో అందుబాటులో ఉన్నప్పుడు అనుకూల రకాలు ఇక్కడ కనిపిస్తాయి',
                },
                custom_type: {
                    kind: 'రకం',
                    enum_values: 'Enum విలువలు',
                    composite_fields: 'ఫీల్డ్‌లు',
                    no_fields: 'ఫీల్డ్‌లు నిర్వచించబడలేదు',
                    no_values: 'ఏ enum విలువలు నిర్వచించబడలేదు',
                    field_name_placeholder: 'ఫీల్డ్ పేరు',
                    field_type_placeholder: 'రకాన్ని ఎంచుకోండి',
                    add_field: 'ఫీల్డ్ జోడించండి',
                    no_fields_tooltip:
                        'ఈ అనుకూల రకానికి ఫీల్డ్‌లు నిర్వచించబడలేదు',
                    custom_type_actions: {
                        title: 'చర్యలు',
                        highlight_fields: 'ఫీల్డ్‌లను హైలైట్ చేయండి',
                        delete_custom_type: 'తొలగించండి',
                        clear_field_highlight: 'హైలైట్ తొలగించండి',
                    },
                    delete_custom_type: 'రకాన్ని తొలగించండి',
                },
            },
            conversations_section: {
                title: 'సంభాషణలు',
                tabs_label: 'సంభాషణలు',
                tabs: {
                    active: 'సక్రియ',
                    archives: 'ఆర్కైవ్ చేసిన',
                },
                loading: 'సంభాషణలు లోడ్ అవుతున్నాయి…',
                filter: 'ఫిల్టర్',
                clear: 'ఫిల్టర్ క్లియర్ చేయండి',
                no_results_title: 'ఫలితాలు లేవు',
                no_results_description:
                    'మీ ఫిల్టర్‌కు సరిపోలే సంభాషణలు కనుగొనబడలేదు.',

                type_filter: {
                    trigger: 'రకం',
                    label: 'రకం ద్వారా ఫిల్టర్',
                    trigger_aria: 'సంభాషణ రకం ద్వారా ఫిల్టర్',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'మళ్లీ ప్రయత్నించండి',
                dismiss: 'Dismiss',
                read_only: 'చదవడానికి మాత్రమే',
                deleted_user: 'తొలగించిన వినియోగదారు',
                unread: {
                    badge_aria: '{{count}} చదవని సందేశాలు',
                },
                inactive: {
                    title: 'సంభాషణలు unavailable',
                    description:
                        'సంభాషణలు are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'సంభాషణ లేదు',
                    active_description: 'ప్రారంభించడానికి సంభాషణను సృష్టించండి',
                    archives_title: 'No archived సంభాషణలు',
                    archives_description:
                        'Archived సంభాషణలు will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load సంభాషణలు',
                    load_description:
                        'Something went wrong while loading సంభాషణలు. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'సంభాషణ తెరవండి',
                    start: 'సంభాషణ ప్రారంభించండి',
                    pending: 'సంభాషణ ప్రారంభమవుతోంది…',
                    diagram_name: 'డయాగ్రామ్',
                    open_aria: '{{name}} కోసం సంభాషణ తెరవండి',
                    start_aria: '{{name}} కోసం సంభాషణ ప్రారంభించండి',
                    open_tooltip: '{{name}} కోసం సంభాషణ తెరవండి',
                    start_tooltip: '{{name}} కోసం సంభాషణ ప్రారంభించండి',
                    pending_tooltip: '{{name}} కోసం సంభాషణ ప్రారంభమవుతోంది…',
                    action_tooltip: 'సంభాషణ',
                    unavailable_description:
                        'ఈ డయాగ్రామ్‌లో మీరు సంభాషణలను ప్రారంభించలేరు.',
                    errors: {
                        validation: 'ఈ లక్ష్యం సంభాషణకు చెల్లదు.',
                        forbidden: 'ఈ సంభాషణను ప్రారంభించే అనుమతి మీకు లేదు.',
                        not_found: 'ఈ లక్ష్యం డయాగ్రామ్‌లో ఇక అందుబాటులో లేదు.',
                        conflict:
                            'ఇప్పుడు ఈ సంభాషణను ప్రారంభించలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
                        generic:
                            'ఈ సంభాషణను తెరవలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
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
                    message_count: '{{count}} సందేశాలు',
                    no_messages: 'ఇంకా సందేశాలు లేవు',
                    last_activity: 'చివరి కార్యకలాపం',
                    open_aria: '{{target}} కోసం సంభాషణను తెరవండి',
                    focus_target_aria: 'డయాగ్రామ్లో {{target}} చూపించు',
                    author_tooltip: '{{name}} యొక్క చివరి సందేశం',
                    author_missing_tooltip: 'రచయిత సమాచారం లేదు',
                    actions: {
                        menu_aria: 'సంభాషణ ఎంపికలు',
                        open: 'తెరవండి',
                        delete: 'తొలగించు',
                    },
                    delete_dialog: {
                        title: 'సంభాషణను తొలగించాలా?',
                        description:
                            'ఇది ఈ సంభాషణను మరియు దాని అన్ని సందేశాలను శాశ్వతంగా తొలగిస్తుంది.',
                        cancel: 'రద్దు చేయి',
                        confirm: 'తొలగించు',
                        deleting: 'తొలగిస్తోంది…',
                        errors: {
                            delete_failed:
                                'ఈ సంభాషణను తొలగించలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
                            forbidden: 'ఈ సంభాషణను తొలగించే అనుమతి మీకు లేదు.',
                            not_found: 'ఈ సంభాషణ ఇక అందుబాటులో లేదు.',
                        },
                    },
                },
                detail: {
                    back: 'వెనక్కి',
                    back_aria: 'సంభాషణ జాబితాకు తిరిగి వెళ్లండి',
                    loading: 'సందేశాలు లోడ్ అవుతున్నాయి…',
                    loading_more: 'పాత సందేశాలు లోడ్ అవుతున్నాయి…',
                    load_older: 'పాత సందేశాలను లోడ్ చేయండి',
                    new_messages_badge_one: '1 కొత్త సందేశం',
                    new_messages_badge_other: '{{count}} కొత్త సందేశాలు',
                    new_messages_badge_label_one: 'కొత్త సందేశం',
                    new_messages_badge_label_other: 'కొత్త సందేశాలు',
                    new_messages_badge_aria_one: 'కొత్త సందేశానికి వెళ్లండి',
                    new_messages_badge_aria_other:
                        '{{count}} కొత్త సందేశాలకు వెళ్లండి',
                    empty: {
                        title: 'సందేశాలు లేవు',
                        description: 'ఈ సంభాషణలో సందేశాలు లేవు.',
                    },
                    errors: {
                        load_title: 'సందేశాలను లోడ్ చేయలేకపోయాం',
                        load_description:
                            'సందేశాలను లోడ్ చేస్తున్నప్పుడు సమస్య ఏర్పడింది. దయచేసి మళ్లీ ప్రయత్నించండి.',
                    },
                    archive_banner: {
                        title: 'ఆర్కైవ్ చేసిన సంభాషణ',
                        description:
                            'ఈ సంభాషణ చదవడానికి మాత్రమే. సందేశాలను జోడించలు, సవరించలు లేదా తొలగించలు.',
                    },
                    metadata: {
                        status_label: 'స్థితి',
                        status_active: 'సక్రియం',
                        status_archived: 'ఆర్కైవ్ చేయబడింది',
                        message_count_label: 'సందేశాల సంఖ్య',
                        message_count: '{{count}} సందేశాలు',
                    },
                    message: {
                        edited: '(సవరించబడింది)',
                        edited_aria: 'సందేశం సవరించబడింది',
                        day_separator: {
                            today: 'ఈ రోజు',
                            yesterday: 'నిన్న',
                        },
                        actions: {
                            title: 'సందేశ చర్యలు',
                            edit: 'సవరించు',
                            delete: 'తొలగించు',
                        },
                        reactions: {
                            add_aria: 'ప్రతిస్పందన జోడించండి',
                            add_tooltip: 'ప్రతిస్పందన జోడించండి',
                            picker_loading: 'ఎమోజీ పికర్ లోడ్ అవుతోంది…',
                            picker_aria_label: 'ఎమోజీ పికర్',
                            picker_search_placeholder: 'ఎమోజీ వెతకండి…',
                            picker_empty: 'ఎమోజీ కనుగొనబడలేదు.',
                            chip_aria: '{{emoji}} ప్రతిస్పందన, {{count}}',
                            preview_and_others_one: 'మరియు మరో {{count}}',
                            preview_and_others_other: 'మరియు మరో {{count}}',
                            errors: {
                                generic:
                                    'ప్రతిస్పందనను నవీకరించలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.',
                                forbidden:
                                    'ఈ సందేశానికి ప్రతిస్పందించే అనుమతి మీకు లేదు.',
                                archived:
                                    'ఈ సంభాషణ ఆర్కైవ్ చేయబడింది, ప్రతిస్పందనలు చదవడానికి మాత్రమే.',
                                not_found: 'ఈ సందేశం ఇప్పుడు అందుబాటులో లేదు.',
                                invalid_emoji: 'ఈ ఎమోజీ చెల్లదు.',
                            },
                        },
                    },
                    composer: {
                        label: 'సందేశం',
                        placeholder: 'సందేశం రాయండి…',
                        submit: 'పంపు',
                        submitting: 'పంపుతోంది…',
                        form_aria_label: 'కొత్త సంభాషణ సందేశం',
                        keyboard_hint:
                            'పంపడానికి Enter నొక్కండి. కొత్త పంక్తికి Shift+Enter.',
                        counter_aria_label:
                            '{{count}} / {{max}} అక్షరాలు ఉపయోగించబడ్డాయి',
                        errors: {
                            empty: 'పంపడానికి సందేశం నమోదు చేయండి.',
                            too_long: 'సందేశాలు 2000 అక్షరాలకు మించకూడదు.',
                            create_failed:
                                'సందేశం పంపలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.',
                        },
                    },
                    edit: {
                        label: 'సందేశం',
                        form_aria_label: 'సంభాషణ సందేశాన్ని సవరించు',
                        save: 'సేవ్ చేయి',
                        saving: 'సేవ్ చేస్తోంది…',
                        cancel: 'రద్దు',
                        counter_aria_label:
                            '{{count}} / {{max}} అక్షరాలు ఉపయోగించబడ్డాయి',
                        errors: {
                            empty: 'సేవ్ చేయడానికి సందేశం నమోదు చేయండి.',
                            too_long: 'సందేశాలు 2000 అక్షరాలకు మించకూడదు.',
                            update_failed:
                                'సందేశం నవీకరించలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.',
                        },
                    },
                    delete_dialog: {
                        title: 'సందేశం తొలగించు',
                        description:
                            'మీరు ఈ సందేశాన్ని తొలగించాలని ఖచ్చితంగా అనుకుంటున్నారా? ఈ చర్యను రద్దు చేయలేరు.',
                        cancel: 'రద్దు',
                        confirm: 'తొలగించు',
                        deleting: 'తొలగిస్తోంది…',
                        errors: {
                            delete_failed:
                                'ఈ సందేశం తొలగించలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.',
                        },
                    },
                    mutation_errors: {
                        forbidden: 'ఈ సందేశాన్ని మార్చడానికి మీకు అనుమతి లేదు.',
                        archived:
                            'ఈ సంభాషణ ఆర్కైవ్ చేయబడింది మరియు చదవడానికి మాత్రమే.',
                        not_found: 'ఈ సంభాషణ లేదా సందేశం ఇక అందుబాటులో లేదు.',
                    },
                },

                targets: {
                    diagram: 'రేఖాచిత్రం',
                    table: 'పట్టిక',
                    field: 'ఫీల్డ్',
                    relationship: 'సంబంధం',
                    unknown: 'సంభాషణ',
                },
                target_labels: {
                    diagram: 'రేఖాచిత్రం',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'తొలగించిన పట్టిక',
                    missing_field: 'తొలగించిన ఫీల్డ్',
                    missing_relationship: 'తొలగించిన సంబంధం',
                    unknown: 'సంభాషణ',
                },
            },
            activities_section: {
                title: 'కార్యకలాపం',
                filter: 'ఫిల్టర్',
                clear: 'ఫిల్టర్ తొలగించు',
                no_results: 'మీ ఫిల్టర్‌కు సరిపోయే కార్యకలాపం కనుగొనబడలేదు.',
                loading: 'కార్యకలాపం లోడ్ అవుతోంది…',
                retry: 'మళ్లీ ప్రయత్నించు',
                type_filter: {
                    trigger: 'రకం',
                    label: 'రకం ద్వారా ఫిల్టర్ చేయి',
                    trigger_aria: 'కార్యకలాప రకం ద్వారా ఫిల్టర్ చేయి',
                },
                types: {
                    diagram: 'రేఖాచిత్రం',
                    table: 'పట్టిక',
                    field: 'ఫీల్డ్',
                    relationship: 'సంబంధం',
                    note: 'నోట్',
                    area: 'ప్రాంతం',
                    dependency: 'ఆధారం',
                },
                you: 'మీరు',
                unknown_user: 'ఎవరో',
                empty_state: {
                    title: 'ఇంకా కార్యకలాపం లేదు',
                    description:
                        'ఇటీవలి మార్పులను చూడటానికి సవరణ ప్రారంభించండి.',
                },
                errors: {
                    load_failed: 'కార్యకలాపాన్ని లోడ్ చేయలేకపోయాం.',
                },
                actions: {
                    add_tables: '{{user}} పట్టిక {{table}} ను జోడించారు',
                    remove_tables: '{{user}} ఒక పట్టికను తీసివేశారు',
                    add_field: '{{user}} ఫీల్డ్ {{field}} ను జోడించారు',
                    remove_field: '{{user}} ఒక ఫీల్డ్‌ను తీసివేశారు',
                    update_field: '{{user}} ఫీల్డ్ {{field}} ను నవీకరించారు',
                    add_relationships: '{{user}} సంబంధాన్ని జోడించారు',
                    remove_relationships: '{{user}} సంబంధాన్ని తీసివేశారు',
                    update_relationship: '{{user}} సంబంధాన్ని నవీకరించారు',
                    add_notes: '{{user}} నోట్‌ను జోడించారు',
                    remove_notes: '{{user}} నోట్‌ను తీసివేశారు',
                    add_areas: '{{user}} ప్రాంతాన్ని జోడించారు',
                    remove_areas: '{{user}} ప్రాంతాన్ని తీసివేశారు',
                    add_dependencies: '{{user}} ఆధారాన్ని జోడించారు',
                    remove_dependencies: '{{user}} ఆధారాన్ని తీసివేశారు',
                    fallback: '{{user}} డయాగ్రామ్‌ను నవీకరించారు',
                },
            },
            share_section: {
                title: 'షేర్ చేయండి',
                tabs_label: 'షేర్ ఎంపికలు',
                tabs: {
                    collaborators: 'సహకారులు',
                    public_link: 'పబ్లిక్ లింక్',
                },
                collaborators: {
                    description:
                        'ఎడిటర్ లేదా వ్యూయర్ యాక్సెస్‌తో సహకారులను ఆహ్వానించండి. వారికి ఇప్పటికే FoxalDB ఖాతా ఉండాలి.',
                    filter: 'ఫిల్టర్',
                    clear: 'ఫిల్టర్ క్లియర్ చేయి',
                    no_results_title: 'ఫలితాలు లేవు',
                    no_results_description:
                        'మీ ఫిల్టర్‌కు సరిపోలే సహకారులు లేరు.',
                    role_filter: {
                        trigger: 'పాత్ర',
                        label: 'పాత్ర ద్వారా ఫిల్టర్',
                        trigger_aria: 'సహకారి పాత్ర ద్వారా ఫిల్టర్',
                    },
                },
                public_link: {
                    title: 'పబ్లిక్ లింక్',
                    description:
                        'లింక్ ఉన్న ఎవరితోనైనా మీ డయాగ్రామ్ యొక్క రీడ్-ఓన్లీ స్నాప్‌షాట్‌ను షేర్ చేయండి.',
                    coming_soon: 'త్వరలో వస్తోంది.',
                },
                loading: 'సహకారులను లోడ్ చేస్తోంది…',
                retry: 'మళ్లీ ప్రయత్నించండి',
                errors: {
                    load_failed: 'సహకారులను లోడ్ చేయలేకపోయాం.',
                },
                member_actions: {
                    title: 'సహకారి చర్యలు',
                    trigger_aria: 'సహకారి చర్యలు',
                    role: 'పాత్ర',
                    remove: 'సహకారిని తీసివేయండి',
                },
            },
        },

        toolbar: {
            zoom_in: 'జూమ్ ఇన్',
            zoom_out: 'జూమ్ అవుట్',
            save: 'సేవ్',
            show_all: 'అన్ని చూపించు',
            undo: 'తిరిగి చేయు',
            redo: 'మరలా చేయు',
            reorder_diagram: 'చిత్రాన్ని స్వయంచాలకంగా అమర్చండి',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'అవకాశించు పట్టికలను హైలైట్ చేయండి',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'మీ DBMS ను ఎంచుకోండి',
                description:
                    'మీ కొత్త డయాగ్రామ్ కోసం డేటాబేస్ సిస్టమ్‌ను ఎంచుకోండి.',
                search_placeholder:
                    'డేటాబేస్ మేనేజ్‌మెంట్ సిస్టమ్‌లను శోధించండి…',
                search_no_results:
                    'మీ శోధనకు సరిపోలే డేటాబేస్ మేనేజ్‌మెంట్ సిస్టమ్ ఏదీ లేదు.',
                clear_search: 'శోధన తొలగించండి',
                primary_group: 'ప్రాథమిక డేటాబేస్‌లు',
                other_group: 'ఇతర డేటాబేస్‌లు',
            },

            destination: {
                aria_label: 'కొత్త డయాగ్రామ్ ఎక్కడ సేవ్ చేయాలి',
            },

            choose_creation_destination: {
                title: 'ఈ రేఖాపటాన్ని ఎక్కడ సేవ్ చేయాలి?',
                description:
                    'దీన్ని ఈ పరికరంలో మాత్రమే ఉంచాలా లేదా FoxalDB ఖాతాతో సమకాలీకరించాలా ఎంచుకోండి.',
                device_description:
                    'ఈ బ్రౌజర్‌లో మాత్రమే సేవ్. ఆఫ్‌లైన్‌లో త్వరగా ముసాయిదాలకు అనువైనది.',
                online_description:
                    'మీ ఖాతాలో సేవ్; ఇతర పరికరాలలో సైన్ ఇన్ చేసినప్పుడు అందుబాటులో ఉంటుంది.',
                remember_choice: 'తరువాత సారి నా ఎంపికను గుర్తుంచుకోండి',
                back: 'వెనుకకు',
                create: 'రేఖాపటం సృష్టించు',
                save_preference_error_title: 'ప్రాధాన్యత సేవ్ కాలేదు',
                save_preference_error_description:
                    'రేఖాపటం సృష్టించబడింది, కానీ డిఫాల్ట్ గమ్యాన్ని సేవ్ చేయలేకపోయాము. సెట్టింగ్‌లలో మార్చుకోండి.',
            },

            choose_intent: {
                title: 'మీరు ఏమి చేయాలనుకుంటున్నారు?',
                description:
                    '{{database}} కోసం కొత్త డయాగ్రామ్‌ను సృష్టించండి.',
                create_empty: 'ఖాళీ డయాగ్రామ్ సృష్టించండి',
                create_empty_description:
                    'మీరే టేబుల్స్ జోడించి ప్రారంభం నుండి ప్రారంభించండి.',
                import: 'దిగుమతి',
                import_description:
                    'ఫైల్, అతికించిన టెక్స్ట్ లేదా మీ డేటాబేస్ నుండి.',
                back: 'వెనక్కి',
            },

            choose_import_method: {
                title: 'మీరు ఎలా దిగుమతి చేయాలనుకుంటున్నారు?',
                description:
                    'మీ {{database}} డయాగ్రామ్ కోసం మూలాన్ని ఎంచుకోండి.',
                from_file: 'ఫైల్ లేదా అతికించిన టెక్స్ట్',
                from_file_description:
                    'SQL, DBML, JSON, ప్రాజెక్ట్ ఆర్కైవ్ (.zip).',
                from_database: 'ఇప్పటికే ఉన్న డేటాబేస్',
                from_database_description:
                    'మీ డేటాబేస్‌లో క్వెరీ నడపండి మరియు ఫలితాన్ని అతికించండి.',
                back: 'వెనక్కి',
            },

            import_from_database: {
                title: 'ఇప్పటికే ఉన్న డేటాబేస్ నుండి దిగుమతి చేయండి',
                description:
                    'మీకు SQL లేదా DBML స్కీమా ఫైల్ లేనప్పుడు దీన్ని ఉపయోగించండి. మీ డేటాబేస్‌లో క్వెరీని అమలు చేసి, ఫలితాన్ని క్రింద అతికించండి.',
                database_edition: 'డేటాబేస్ ఎడిషన్',
                edition_regular: 'సాధారణ',
                run_query: 'మీ డేటాబేస్‌లో ఈ క్వెరీని అమలు చేయండి',
                client_sql: 'SQL',
                paste_result: 'ఫలితాన్ని అతికించండి',
                paste_result_placeholder: 'క్వెరీ ఫలితాన్ని ఇక్కడ అతికించండి…',
                check_result: 'ఫలితాన్ని తనిఖీ చేయండి',
                valid_result: 'ఫలితం చెల్లుబాటు అయ్యేలా ఉంది.',
                invalid_result:
                    'ఫలితాన్ని ధృవీకరించలేకపోయాం. కంటెంట్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                truncated_result:
                    'ఫలితం కత్తిరించబడి ఉండవచ్చు. SQL క్లయింట్ సెట్టింగ్‌లను సర్దుబాటు చేసి క్వెరీని మళ్లీ అమలు చేయండి.',
                waiting_for_result: 'కొనసాగడానికి క్వెరీ ఫలితాన్ని అతికించండి.',
                unsupported_database:
                    'ఈ డేటాబేస్ రకానికి స్కీమా ఎక్స్‌ట్రాక్షన్ అందుబాటులో లేదు.',
                import_failed:
                    'డేటాబేస్ స్కీమాను దిగుమతి చేయలేకపోయాం. ఫలితాన్ని తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                back: 'వెనక్కి',
                import: 'దిగుమతి చేయి',
            },

            import_schema: {
                title: 'మీ స్కీమాను అతికించండి',
                textarea_label: 'స్కీమా కంటెంట్',
                source_placeholder:
                    'SQL, DBML లేదా JSON అతికించండి, లేదా ఫైల్ డ్రాప్ చేయండి…',
                auto_detect_hint: 'మేము ఫార్మాట్‌ను స్వయంచాలకంగా గుర్తిస్తాము.',
                or_divider: 'లేదా',
                choose_file: 'ఫైల్ ఎంచుకోండి',
                choose_file_or_project: 'ఫైల్ లేదా ప్రాజెక్ట్ ఎంచుకోండి',
                supported_formats_hint:
                    'మద్దతు: SQL, DBML, JSON, ప్రాజెక్ట్ ఆర్కైవ్ (.zip)',
                privacy_info: {
                    link_label: 'మరింత సమాచారం…',
                    title: 'గోప్యత మరియు మద్దతు ఇచ్చే ఫార్మాట్‌లు',
                    intro_import:
                        'ఫైల్ ఎంచుకోవడానికి ముందు, దిగుమతి సమయంలో FoxalDB మీ డేటాను ఎలా నిర్వహిస్తుందో తెలుసుకోండి.',
                    intro_merge:
                        'ఫైల్ ఎంచుకోవడానికి ముందు, విలీనం కోసం FoxalDB మీ డేటాను ఎలా నిర్వహిస్తుందో తెలుసుకోండి. ప్రాజెక్ట్ ఆర్కైవ్‌లు మీ పరికరంలో ఉంటాయి; పోలిక కోసం సిద్ధం చేసిన స్కీమా మాత్రమే పంపబడుతుంది.',
                    highlights: {
                        no_execution:
                            'దిగుమతి స్థిర విశ్లేషణను మాత్రమే ఉపయోగిస్తుంది — మీ కోడ్ ఎప్పుడూ అమలు కాదు.',
                        no_full_upload:
                            'పూర్తి ప్రాజెక్ట్ ఆర్కైవ్‌లు ఎప్పుడూ సర్వర్‌కు అప్‌లోడ్ కావు.',
                        filtered_files:
                            'స్కీమాకు సంబంధించిన ఫైల్‌లు మాత్రమే ఉంచబడతాయి; .env, vendor/, node_modules/ మరియు tests/ మినహాయించబడతాయి.',
                    },
                    simple_formats_title: 'SQL, DBML మరియు JSON',
                    simple_formats_description:
                        'మీ బ్రౌజర్‌లో పూర్తిగా ప్రాసెస్ అవుతుంది. గరిష్ట ఫైల్ పరిమాణం: {{sizeMb}} MB.',
                    project_archives_title: 'ప్రాజెక్ట్ ఆర్కైవ్‌లు (.zip)',
                    project_archives_description:
                        'ఆర్కైవ్ స్థానికంగా తెరవబడుతుంది మరియు స్కీమాకు సంబంధించిన ఫైల్‌లు మాత్రమే తీసివేయబడతాయి. గరిష్ట ఆర్కైవ్ పరిమాణం: {{sizeMb}} MB.',
                    excluded_paths:
                        'ఎప్పుడూ చేర్చబడవు: .env, vendor/, node_modules/, tests/ మరియు ఇతర నాన్-స్కీమా సోర్స్ ఫైల్‌లు.',
                    table: {
                        framework: 'ఫ్రేమ్‌వర్క్',
                        files: 'విశ్లేషించిన ఫైల్‌లు',
                        processing: 'ప్రాసెసింగ్',
                        processing_local: 'బ్రౌజర్ మాత్రమే',
                        processing_remote: 'సర్వర్ (సైన్-ఇన్ అవసరం)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'వెనక్కి',
                },
                change_file_aria: 'ఫైల్ మార్చు, ప్రస్తుతం: {{name}}',
                selected_file: 'ఎంచుకున్న ఫైల్: {{name}}',
                back: 'వెనక్కి',
                import: 'దిగుమతి చేయి',
                mismatch: {
                    title: 'ఈ స్కీమా {{detected}} లాగా కనిపిస్తోంది, కానీ మీరు {{selected}} ఎంచుకున్నారు.',
                    description:
                        'గుర్తించిన డేటాబేస్ రకానికి మారండి లేదా మరొకదాన్ని ఎంచుకోవడానికి వెనక్కి వెళ్లండి.',
                    switch: '{{database}} కు మారండి',
                    go_back: 'వెనక్కి',
                },
                ambiguous: {
                    title: 'మూల DBMS ఎంచుకోండి',
                    multiple_dbms_title: 'అనేక DBMS లు గుర్తించబడ్డాయి',
                    selection_help_percentages:
                        'శాతాలు ప్రతి DBMS కోసం SQL మాండలిక సరిపోలిక సూచికను సూచిస్తాయి.',
                    selection_help_recommended:
                        'నక్షత్రం సిఫార్సు చేసిన DBMS ను సూచిస్తుంది.',
                    selection_help_aria: 'శాతాలు మరియు సిఫార్సు గురించి సహాయం',
                    confidence_explanation:
                        'శాతాలు ప్రతి DBMS కోసం గుర్తించిన SQL భాషా విభాగంతో సరిపోలిక సూచికను సూచిస్తాయి.',
                    description:
                        'SQL భాషా విభాగాన్ని స్వయంచాలకంగా గుర్తించలేకపోయాము. ఈ స్కీమా ఏ DBMS నుండి వచ్చిందో నిర్ధారించండి.',
                    choose_source: 'మూల DBMS ఎంచుకోండి',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% నమ్మకం, స్వయంచాలక గుర్తింపు)',
                    recommended_tooltip: 'సిఫార్సు చేసిన DBMS',
                    recommended_aria: '{{database}}, సిఫార్సు చేసిన DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS అసమానత',
                        mismatch_description:
                            'ఫైల్ {{detected}} ని సూచిస్తుంది, కానీ మీరు {{selected}} ని ఎంచుకున్నారు.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'ఈ దిగుమతికి వర్తింపజేయడానికి ఎంపికను ఎంచుకోండి.',
                        selection_help_percentages:
                            'శాతాలు ప్రతి DBMS కోసం సరిపోలిక సూచికను సూచిస్తాయి.',
                        selection_help_recommended:
                            'నక్షత్రం ఫైల్‌లో పేర్కొన్న DBMS ను సూచిస్తుంది.',
                        selection_help_aria:
                            'శాతాలు మరియు సిఫార్సు గురించి సహాయం',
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
                    dialect: '{{database}} గుర్తించబడింది',
                    dbml: 'DBML గుర్తించబడింది',
                    metadata_json: 'మెటాడేటా JSON గుర్తించబడింది',
                    diagram_json: 'డయాగ్రామ్ JSON గుర్తించబడింది',
                    invalid_diagram_json: 'చెల్లని డయాగ్రామ్ JSON',
                    sql_ambiguous_title: 'SQL గుర్తించబడింది',
                    sql_ambiguous_description: 'డేటాబేస్ గుర్తించబడలేదు.',
                    clickhouse_unsupported: 'ClickHouse SQL గుర్తించబడింది',
                    unsupported: 'మద్దతు లేని ఫార్మాట్',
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
                    analyzing_project: 'ప్రాజెక్ట్ ఆర్కైవ్ విశ్లేషిస్తోంది…',
                    detected: '{{framework}} ప్రాజెక్ట్ కనుగొనబడింది',
                    migrations_found_one: '{{count}} మైగ్రేషన్ కనుగొనబడింది',
                    migrations_found_other:
                        '{{count}} మైగ్రేషన్లు కనుగొనబడ్డాయి',
                    schema_files_found_one:
                        '{{count}} స్కీమా ఫైల్ కనుగొనబడింది',
                    schema_files_found_other:
                        '{{count}} స్కీమా ఫైల్లు కనుగొనబడ్డాయి',
                    model_snapshots_found_one:
                        '{{count}} మోడల్ స్నాప్‌షాట్ కనుగొనబడింది',
                    model_snapshots_found_other:
                        '{{count}} మోడల్ స్నాప్‌షాట్‌లు కనుగొనబడ్డాయి',
                    sql_migrations_found_one:
                        '{{count}} SQL మైగ్రేషన్ కనుగొనబడింది',
                    sql_migrations_found_other:
                        '{{count}} SQL మైగ్రేషన్‌లు కనుగొనబడ్డాయి',
                    migrations_button_one: '{{count}} మైగ్రేషన్',
                    migrations_button_other:
                        '{{count}} మైగ్రేషన్లు కనుగొనబడ్డాయి',
                    schema_files_button_one: '{{count}} స్కీమా ఫైల్',
                    schema_files_button_other:
                        '{{count}} స్కీమా ఫైల్లు కనుగొనబడ్డాయి',
                    model_snapshots_button_one: '{{count}} మోడల్ స్నాప్‌షాట్',
                    model_snapshots_button_other:
                        '{{count}} మోడల్ స్నాప్‌షాట్‌లు కనుగొనబడ్డాయి',
                    sql_migrations_button_one: '{{count}} SQL మైగ్రేషన్',
                    sql_migrations_button_other:
                        '{{count}} SQL మైగ్రేషన్‌లు కనుగొనబడ్డాయి',
                    multiple_projects_title:
                        'అనేక డేటాబేస్ స్కీమాలు కనుగొనబడ్డాయి',
                    multiple_projects_description:
                        'ఈ ఆర్కైవ్‌లో ఒకటికంటే ఎక్కువ మద్దతు ఉన్న డేటాబేస్ ప్రాజెక్ట్‌లు ఉన్నాయి. ఏది దిగుమతి చేయాలో ఎంచుకోండి.',
                    multiple_database_groups_title:
                        'అనేక డేటాబేస్ స్కీమాలు కనుగొనబడ్డాయి',
                    multiple_database_groups_description:
                        'ఈ ప్రాజెక్ట్‌లో అనేక డేటాబేస్ స్కీమాలు ఉన్నాయి. దిగుమతి చేయడానికి ఒకదాన్ని ఎంచుకోండి.',
                    choose_database_group: 'డేటాబేస్ స్కీమాను ఎంచుకోండి',
                    group_recommended_aria: '{{label}} సిఫార్సు చేయబడింది',
                    group_recommended_tooltip: 'సిఫార్సు చేయబడిన స్కీమా',
                    choose_project: 'ప్రాజెక్ట్ ఎంచుకోండి',
                    unsupported_project: 'మద్దతు లేని ప్రాజెక్ట్ ఆర్కైవ్',
                    unsupported_project_description:
                        'ఈ ఆర్కైవ్‌లో Laravel, Prisma, Drizzle, Rails, Entity Framework Core లేదా Django డేటాబేస్ ప్రాజెక్ట్ కనుగొనబడలేదు.',
                    project_root: 'ప్రాజెక్ట్ రూట్: {{path}}',
                    sign_in_to_import_framework:
                        'దిగుమతి అందుబాటులో ఉన్నప్పుడు {{framework}} ప్రాజెక్ట్‌లను దిగుమతి చేయడానికి సైన్ ఇన్ చేయండి.',
                    remote_processing_notice:
                        'దిగుమతి అందుబాటులో ఉన్నప్పుడు స్కీమాకు సంబంధించిన ఫైల్‌లు మాత్రమే ప్రాసెస్ చేయబడతాయి.',
                    remote_processing_scope:
                        'పూర్తి ఆర్కైవ్ లేదా సంబంధం లేని సోర్స్ ఫైల్‌లు ఎప్పుడూ అప్‌లోడ్ చేయబడవు.',
                    remote_processing_security:
                        'విశ్లేషణ స్థిరమైనది మరియు అప్‌లోడ్ చేసిన కోడ్‌ను అమలు చేయదు.',
                },
                errors: {
                    unreadable_file: 'ఎంచుకున్న ఫైల్ చదవలేకపోయాము.',
                    malformed_json: 'JSON కంటెంట్‌ను పార్స్ చేయలేకపోయాము.',
                    unsupported: 'స్కీమా దిగుమతికి ఈ ఫార్మాట్ మద్దతు లేదు.',
                    diagram_json:
                        'డయాగ్రామ్ JSONను డయాగ్రామ్ ఫైల్ ఎంపిక నుండి దిగుమతి చేయవచ్చు.',
                    clickhouse_unsupported:
                        'ClickHouse కోసం SQL DDL దిగుమతి మద్దతు లేదు. DBML ఉపయోగించండి లేదా ఇప్పటికే ఉన్న డేటాబేస్ నుండి దిగుమతి చేయండి.',
                    file_too_large: 'ఎంచుకున్న ఫైల్ 5 MB కంటే పెద్దది.',
                    archive_too_large:
                        'ఎంచుకున్న ప్రాజెక్ట్ ఆర్కైవ్ 50 MB కంటే పెద్దది.',
                    archive_invalid:
                        'ఎంచుకున్న ఫైల్ చెల్లుబాటు అయ్యే ప్రాజెక్ట్ ఆర్కైవ్ కాదు.',
                    unsupported_file_extension:
                        '.sql, .dbml, .json మరియు .zip ప్రాజెక్ట్ ఆర్కైవ్‌లు మాత్రమే మద్దతు ఉంటాయి.',
                    import_failed:
                        'స్కీమాను దిగుమతి చేయలేకపోయాము. కంటెంట్ తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                    invalid_diagram_json:
                        'డయాగ్రామ్ JSON చెల్లదు. ఫైల్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                    invalid_diagram_json_hint:
                        'ఫైల్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                    project_import: {
                        unauthenticated:
                            'ఈ ప్రాజెక్ట్ ఫ్రేమ్‌వర్క్ దిగుమతి చేయడానికి సైన్ ఇన్ చేయండి.',
                        parser_unavailable:
                            'ఈ ప్రాజెక్ట్ ఫ్రేమ్‌వర్క్ ఇప్పుడు దిగుమతి చేయలేము. తర్వాత మళ్లీ ప్రయత్నించండి.',
                        unsafe_path:
                            'ప్రాజెక్ట్ బండిల్‌లో ఫైల్ మార్గం అనుమతించబడదు.',
                        duplicate_path:
                            'ఈ ప్రాజెక్ట్ బండిల్‌లో నకిలీ ఫైల్ మార్గాలు ఉన్నాయి.',
                        disallowed_file:
                            'ఎంచుకున్న ఫ్రేమ్‌వర్క్‌కు అనుమతి లేని ఫైల్ బండిల్‌లో ఉంది.',
                        missing_evidence:
                            'ఎంచుకున్న ఫ్రేమ్‌వర్క్‌కు తగిన స్కీమా ఫైల్‌లు బండిల్‌లో లేవు.',
                        bundle_too_many_files:
                            'ప్రాజెక్ట్ బండిల్‌లో చాలా ఫైల్‌లు ఉన్నాయి.',
                        bundle_file_too_large:
                            'బండిల్‌లో ఒక ఫైల్ చాలా పెద్దది.',
                        bundle_total_too_large:
                            'ప్రాజెక్ట్ బండిల్ మొత్తంగా చాలా పెద్దది.',
                        parse_failed:
                            'ప్రాజెక్ట్ స్కీమాను విశ్లేషించలేకపోయాం. ఆర్కైవ్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                        network_failure:
                            'ప్రాజెక్ట్ దిగుమతి అభ్యర్థన పూర్తి కాలేదు. కనెక్షన్ తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                        remote_failure:
                            'ప్రాజెక్ట్ దిగుమతి సేవ అనుకోని లోపాన్ని తిరిగి ఇచ్చింది. తర్వాత మళ్లీ ప్రయత్నించండి.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS సూచనల్ని చూపించు',
                    title: 'సూచనలు',
                    step_1: 'Tools > Options > Query Results > SQL Server కు వెళ్ళండి.',
                    step_2: 'మీరు "Results to Grid" ఉపయోగిస్తే, Maximum Characters Retrieved for Non-XML డేటా (9999999 కు సెట్ చేయండి) మార్చండి.',
                },
            },

            cancel: 'రద్దు',
            // TODO: Translate
            back: 'తిరుగు',
            empty_diagram: 'ఖాళీ డేటాబేస్',
            continue: 'కొనసాగించు',
            import: 'డిగుమతి',
        },

        share_diagram_dialog: {
            title: 'డయాగ్రామ్‌ను షేర్ చేయండి',
            description:
                'ఎడిటర్ లేదా వ్యూయర్ యాక్సెస్‌తో సహకారులను ఆహ్వానించండి. వారికి ఇప్పటికే FoxalDB ఖాతా ఉండాలి.',
            share_button: 'షేర్ చేయండి',
            empty_members: 'ఇంకా సహకారులు లేరు.',
            remove: 'తొలగించు',
            roles: {
                owner: 'యజమాని',
                editor: 'ఎడిటర్',
                viewer: 'వ్యూయర్',
            },
            add_member: {
                title: 'సహకారిని జోడించండి',
                email_label: 'ఇమెయిల్',
                email_placeholder: 'ఇమెయిల్ చిరునామా',
                add: 'జోడించండి',
                adding: 'జోడిస్తోంది…',
                cancel: 'రద్దు చేయి',
                success: 'షేరింగ్ నవీకరించబడింది.',
                helper: 'ఇప్పటికే FoxalDB ఖాతా ఉన్నవారికి వెంటనే ప్రవేశం లభిస్తుంది. లేకపోతే ఈ ఇమెయిల్‌కు ఆహ్వానం సృష్టిస్తాం. పాత్రలను షేరింగ్ ప్యానెల్‌లో మార్చవచ్చు.',
            },
            invitations: {
                heading: 'పెండింగ్ ఆహ్వానాలు',
                pending: 'పెండింగ్',
                expired: 'గడువు ముగిసింది',
                expires: '{{date}} న గడువు',
                resend: 'మళ్లీ పంపు',
                resending: 'మళ్లీ పంపుతోంది…',
                renewed: 'ఆహ్వానం నవీకరించబడింది.',
                revoke: 'ఆహ్వానం రద్దు చేయి',
                role_failed: 'ఆహ్వాన పాత్రను మార్చలేకపోయాం.',
                resend_failed: 'ఆహ్వానాన్ని నవీకరించలేకపోయాం.',
                resend_limited: 'ఈ ఆహ్వానాన్ని మళ్లీ పంపే ముందు వేచి ఉండండి.',
                revoke_failed: 'ఆహ్వానాన్ని రద్దు చేయలేకపోయాం.',
                load_failed: 'ఆహ్వానాలను లోడ్ చేయలేకపోయాం.',
            },
            errors: {
                load_failed: 'సహకారులను లోడ్ చేయలేకపోయాం.',
                add_failed: 'సహకారిని జోడించలేకపోయాం.',
                role_failed: 'సహకారి పాత్రను మార్చలేకపోయాం.',
                remove_failed: 'సహకారిని తొలగించలేకపోయాం.',
            },
        },

        diagram_invitation: {
            title: 'రేఖాచిత్ర ఆహ్వానం',
            loading: 'ఆహ్వానం లోడ్ అవుతోంది…',
            invited_by: 'ఆహ్వానించినవారు',
            diagram: 'రేఖాచిత్రం',
            role: 'పాత్ర',
            sent_to: 'పంపిన చిరునామా',
            expires: 'గడువు',
            create_account: 'ఖాతా సృష్టించండి',
            sign_in: 'సైన్ ఇన్',
            back: 'వెనక్కి',
            wrong_account:
                'ఈ ఆహ్వానం {{invitedEmail}} కు పంపబడింది. మీరు {{currentEmail}} గా సైన్ ఇన్ అయి ఉన్నారు.',
            switch_account: 'సైన్ అవుట్ చేసి ఖాతా మార్చండి',
            accept: 'ఆహ్వానం అంగీకరించండి',
            accepting: 'అంగీకరిస్తోంది…',
            accepted: 'ఈ ఆహ్వానం ఇప్పటికే అంగీకరించబడింది.',
            open_diagram: 'రేఖాచిత్రం తెరవండి',
            expired: 'ఈ ఆహ్వానం గడువు ముగిసింది.',
            revoked: 'ఈ ఆహ్వానం రద్దు చేయబడింది.',
            invalid: 'ఈ ఆహ్వాన లింక్ చెల్లదు.',
            retry: 'మళ్లీ ప్రయత్నించండి',
            generic_error: 'ఏదో తప్పు జరిగింది. మళ్లీ ప్రయత్నించండి.',
        },

        diagram_role: {
            owner: 'అధిపతి',
            editor: 'సంపాదకుడు',
            viewer: 'వీక్షకుడు',
        },

        editor_role: {
            view_only: 'చూడడం మాత్రమే',
        },

        open_diagram_dialog: {
            title: 'డయాగ్రామ్ తెరవండి',
            description: 'క్రింది జాబితా నుండి తెరవడానికి డయాగ్రామ్ ఎంచుకోండి.',
            tabs: {
                device: 'ఈ పరికరంలో',
                online: 'ఆన్‌లైన్',
            },
            local_storage_indicator: {
                description:
                    'ఈ డయాగ్రామ్ ఈ బ్రౌజర్‌లో మాత్రమే నిల్వ చేయబడుతుంది.',
            },
            empty: {
                device: 'ఈ పరికరంలో డయాగ్రామ్‌లు లేవు.',
                online: 'ఆన్‌లైన్ డయాగ్రామ్‌లు లేవు.',
                online_role_filter: 'ఈ పాత్రకు ఆన్‌లైన్ డయాగ్రామ్‌లు లేవు.',
            },
            role_filter: {
                all: 'అన్ని పాత్రలు',
                popover_title: 'పాత్ర ద్వారా ఫిల్టర్',
                filter_button_aria: 'పాత్ర ఫిల్టర్ తెరవండి',
                clear: 'ఫిల్టర్ తొలగించండి',
            },
            guest_online_disabled:
                'మీ ఆన్‌లైన్ డయాగ్రామ్‌లను యాక్సెస్ చేయడానికి సైన్ ఇన్ చేయండి.',
            table_columns: {
                database: 'డేటాబేస్',
                name: 'డయాగ్రామ్',
                role: 'పాత్ర',
                created_at: 'సృష్టించబడింది',
                last_modified: 'మార్చబడింది',
                tables_count: 'పట్టికలు',
                actions: 'చర్యలు',
            },
            cancel: 'రద్దు',
            open: 'తెరవండి',
            new_diagram: 'కొత్త డయాగ్రామ్',
            put_online: {
                label: 'ఆన్‌లైన్‌కి పెట్టండి',
                copy: 'కాపీ',
                move: 'తరలించు',
                sign_in_required:
                    'ఈ డయాగ్రామ్‌ను ఆన్‌లైన్‌కి పెట్టడానికి సైన్ ఇన్ చేయండి',
            },
            errors: {
                put_online_failed: 'డయాగ్రామ్‌ను ఆన్‌లైన్‌కి పెట్టలేకపోయాం.',
                duplicate_failed: 'డయాగ్రామ్‌ను నకలు చేయలేకపోయాం.',
                copy_to_device_failed:
                    'డయాగ్రామ్‌ను ఈ పరికరానికి కాపీ చేయలేకపోయాం.',
            },
            diagram_actions: {
                open: 'తెరవండి',
                duplicate: 'నకలు',
                copy_to_device: 'ఈ పరికరానికి కాపీ చేయండి',
                delete: 'తొలగించు',
            },
        },

        export_wizard: {
            filter: {
                back: 'వెనక్కి',
                mode: {
                    none: 'ఫిల్టర్ లేదు',
                    current: 'ప్రస్తుత ఫిల్టర్',
                    custom: 'అనుకూల ఫిల్టర్',
                    saved: 'సేవ్ చేసిన ఫిల్టర్',
                },
                trigger: {
                    none: 'ఎగుమతి ఫిల్టర్',
                    current: 'ఎడిటర్ ప్రస్తుత ఫిల్టర్',
                    custom: 'అనుకూల ఎగుమతి ఫిల్టర్',
                    saved: 'సేవ్ చేసిన ఫిల్టర్: {{name}}',
                    saved_missing: 'సేవ్ చేసిన ఫిల్టర్ అందుబాటులో లేదు',
                },
                custom: {
                    use_draft: 'ఈ అనుకూల ఫిల్టర్‌ను ఉపయోగించండి',
                },
                saved: {
                    search_placeholder: 'ఫిల్టర్‌లు వెతకండి…',
                    search_aria: 'సేవ్ చేసిన ఫిల్టర్‌లు వెతకండి',
                    empty: 'ఇంకా సేవ్ చేసిన ఫిల్టర్‌లు లేవు.',
                    invalid: 'ఈ సేవ్ చేసిన ఫిల్టర్ ఈ డయాగ్రామ్‌కు చెల్లదు.',
                },
                block: {
                    custom_inactive:
                        'పూర్తి షరతును జోడించండి లేదా మరొక ఫిల్టర్ మోడ్‌ను ఎంచుకోండి.',
                    current_inactive:
                        'ఎడిటర్ ఫిల్టర్ ఖాళీగా ఉంది. మరొక ఎగుమతి ఫిల్టర్‌ను ఎంచుకోండి.',
                    saved_missing: 'ఈ సేవ్ చేసిన ఫిల్టర్ ఇక అందుబాటులో లేదు.',
                    saved_invalid: 'ఈ సేవ్ చేసిన ఫిల్టర్‌ను వర్తింపజేయలేము.',
                    too_complex: 'ఈ ఫిల్టర్ ఎగుమతికి చాలా సంక్లిష్టంగా ఉంది.',
                    invalid_references:
                        'ఈ ఫిల్టర్ డయాగ్రామ్‌లో లేని అంశాలను సూచిస్తుంది.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        'ఈ ఎగుమతి నుండి {{count}} CHECK నియమం తొలగించబడింది',
                    trigger_aria_other:
                        'ఈ ఎగుమతి నుండి {{count}} CHECK నియమాలు తొలగించబడ్డాయి',
                },
                tooltip: {
                    title_one: '{{count}} CHECK నియమం తొలగించబడింది',
                    title_other: '{{count}} CHECK నియమాలు తొలగించబడ్డాయి',
                    excluded_field_one:
                        'ఈ నియమం ఫిల్టర్ తొలగించిన ఫీల్డ్‌ను ఉపయోగిస్తుంది.',
                    excluded_field_other:
                        'ఈ నియమాలు ఫిల్టర్ తొలగించిన ఫీల్డ్‌లను ఉపయోగిస్తాయి.',
                    unverified_one:
                        'ఈ నియమం ఉపయోగించే ఫీల్డ్‌లను నిర్ధారణగా గుర్తించలేకపోయాం.',
                    unverified_other:
                        'ఈ నియమాలు ఉపయోగించే ఫీల్డ్‌లను నిర్ధారణగా గుర్తించలేకపోయాం.',
                    invalid_expression_one: 'ఈ నియమాన్ని ధృవీకరించలేకపోయాం.',
                    invalid_expression_other: 'ఈ నియమాలను ధృవీకరించలేకపోయాం.',
                    local_policy:
                        'పాక్షిక పట్టిక ఎగుమతులపై స్థానిక రేఖాచిత్రాలకు CHECK విశ్లేషణ అందుబాటులో లేదు.',
                    service_unavailable:
                        'విశ్లేషణ సేవ తాత్కాలికంగా అందుబాటులో లేదు. ధృవీకరించని నియమాలు జాగ్రత్తగా తొలగించబడ్డాయి.',
                    unsupported_dialect:
                        'ఈ డేటాబేస్ మాండలికానికి CHECK విశ్లేషణకు మద్దతు లేదు.',
                    resource_limit:
                        'రేఖాచిత్రం విశ్లేషణకు చాలా పెద్దది. ధృవీకరించని నియమాలు తొలగించబడ్డాయి.',
                    show_details: 'వివరాల కోసం క్లిక్ చేయండి.',
                },
                popover: {
                    title_one: 'తొలగించబడిన CHECK నియమం ({{count}})',
                    title_other: 'తొలగించబడిన CHECK నియమాలు ({{count}})',
                    close_aria: 'CHECK తొలగింపు వివరాలను మూసివేయండి',
                },
                detail: {
                    excluded_field_one: 'ఫిల్టర్ తొలగించిన ఫీల్డ్: {{field}}',
                    excluded_fields_other:
                        'ఫిల్టర్ తొలగించిన ఫీల్డ్‌లు: {{fields}}',
                    excluded_field_unknown:
                        'ఈ నియమం ఫిల్టర్ తొలగించిన ఫీల్డ్‌లను ఉపయోగిస్తుంది.',
                    unverified: 'ఈ నియమం యొక్క ఆధారాలను నిర్ణయించలేకపోయాం.',
                    invalid_expression: 'ఈ నియమాన్ని ధృవీకరించలేకపోయాం.',
                    unsupported_dialect:
                        'ఈ డేటాబేస్ మాండలికానికి CHECK విశ్లేషణకు మద్దతు లేదు.',
                    analysis_unavailable:
                        'ఈ ఎగుమతికి ఈ నియమాన్ని ధృవీకరించలేకపోయాం.',
                    resource_limit:
                        'రేఖాచిత్రం విశ్లేషణ పరిమితులను మించినందున ఈ నియమాన్ని విశ్లేషించలేకపోయాం.',
                },
            },
            title: 'ఎగుమతి',
            description:
                'మీ డయాగ్రామ్‌ను ఎగుమతి చేయడానికి ఫార్మాట్‌ను ఎంచుకోండి.',
            back: 'వెనక్కి',
            export: 'ఎగుమతి',
            generated_files: {
                close_preview: 'ప్రివ్యూను మూసివేయి',
                close_preview_aria: 'ఫైల్ ప్రివ్యూను మూసివేయి',
            },
            sql: {
                target_step: {
                    title: 'SQL ఎగుమతి',
                    description:
                        'మీ {{database}} డయాగ్రామ్ కోసం లక్ష్య డేటాబేస్‌ను ఎంచుకోండి.',
                    source_label: 'మూల డేటాబేస్: {{database}}',
                    same_dialect_description: '{{database}} DDL గా ఎగుమతి',
                    cross_dialect_description:
                        '{{source}} నుండి {{target}} కు మార్చండి',
                },
                unsupported_source: {
                    title: '{{database}} కోసం SQL ఎగుమతి అందుబాటులో లేదు',
                    description:
                        'FoxalDBలో ఈ డేటాబేస్ రకానికి నిర్ణీత SQL ఎగుమతి మద్దతు లేదు.',
                },
                preview_step: {
                    title: 'SQL ప్రివ్యూ',
                    description:
                        'సృష్టించిన {{database}} స్క్రిప్ట్‌ను సమీక్షించండి.',
                    target_label: 'లక్ష్యం: {{database}}',
                    generating: '{{database}} SQL సృష్టిస్తోంది...',
                    download: 'SQL డౌన్‌లోడ్',
                    error: 'SQL సృష్టించలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
                    empty: 'ప్రస్తుత డయాగ్రామ్ కోసం SQL సృష్టించబడలేదు.',
                },
            },
            sections: {
                database: 'డేటాబేస్',
                framework: 'ఫ్రేమ్‌వర్క్',
                portable: 'స్కీమా',
                visual: 'విజువల్',
            },
            targets: {
                unsupported_framework:
                    '{{framework}} ఎక్స్పోర్ట్ డయాగ్రామ్ DBMSకి అనుకూలం కాదు',
                sql: {
                    title: 'SQL',
                    description:
                        'ప్రస్తుత డయాగ్రామ్ కోసం డేటాబేస్ DDL స్క్రిప్ట్',
                    description_generic: 'డేటాబేస్ DDL స్క్రిప్ట్',
                },
                dbml: {
                    title: 'DBML',
                    description: 'పోర్టబుల్ DBML స్కీమా ఫైల్',
                    coming_soon:
                        'ఫైల్ ఎగుమతి త్వరలో. సైడ్ ప్యానెల్‌లో DBML చూడండి మరియు కాపీ చేయండి.',
                },
                framework: {
                    coming_soon:
                        'భవిష్యత్ ఎగుమతి మైల్‌స్టోన్ కోసం ప్రణాళిక చేయబడింది.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'పోర్టబుల్ FoxalDB డయాగ్రామ్ ఫైల్',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel మైగ్రేషన్ ZIP ఆర్కైవ్',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma స్కీమా ఎగుమతి',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core ఎగుమతి',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails స్కీమా ఎగుమతి',
                },
                django: {
                    title: 'Django',
                    description:
                        'Django 6.1 నేరుగా ఇంటిగ్రేట్ అయ్యే యాప్ ఎగుమతి',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 స్కీమా ప్యాకేజీ ఎగుమతి',
                },
                png: {
                    title: 'PNG',
                    description: 'రాస్టర్ చిత్రం',
                },
                jpg: {
                    title: 'JPG',
                    description: 'రాస్టర్ చిత్రం',
                },
                svg: {
                    title: 'SVG',
                    description: 'రేఖాచిత్రం యొక్క SVG స్నాప్‌షాట్',
                },
            },
            dbml: {
                preview_step: {
                    description: 'సృష్టించిన DBML స్కీమాను సమీక్షించండి.',
                    generating: 'DBML సృష్టిస్తోంది...',
                    download: 'DBML డౌన్‌లోడ్',
                    error: 'DBML సృష్టించలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
                    empty: 'ప్రస్తుత డయాగ్రామ్ కోసం DBML సృష్టించబడలేదు.',
                },
            },
            json: {
                download_step: {
                    description:
                        'ఈ డయాగ్రామ్ యొక్క పోర్టబుల్ కాపీని ఎగుమతి చేయండి.',
                    explanation:
                        'పూర్తి డయాగ్రామ్ ఎగుమతి అవుతుంది. ఈ ఫైల్‌ను దిగుమతి చేస్తే కొత్త డయాగ్రామ్ ఏర్పడుతుంది; ప్రస్తుత డయాగ్రామ్ ఓవర్‌రైట్ కాదు.',
                    filename_label: 'ఫైల్ పేరు: {{filename}}',
                    download: 'JSON డౌన్‌లోడ్',
                    loading: 'JSON ప్రివ్యూ లోడ్ అవుతోంది...',
                    empty: 'ప్రస్తుత ఎగుమతి ఫిల్టర్‌కు ఏ పట్టికలు లేదా వీక్షణలు సరిపోలడం లేదు.',
                },
            },
            visual: {
                preview: {
                    title: 'ప్రివ్యూ',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'ప్రస్తుత ఎగుమతి ఫిల్టర్‌కు ఏ పట్టికలు లేదా వీక్షణలు సరిపోలడం లేదు.',
                },
                options_step: {
                    description:
                        'ఈ {{format}} చిత్రాన్ని ఎలా ఎగుమతి చేయాలో ఎంచుకోండి.',
                    explanation:
                        'లైవ్ ప్రివ్యూతో ఫిల్టర్ చేసిన రేఖాచిత్ర చిత్రాన్ని ఎగుమతి చేయండి.',
                    show_views: 'వీక్షణలను చూపు',
                    show_views_description:
                        'ఎగుమతి ఫిల్టర్‌ను దాటిన డేటాబేస్ వీక్షణలను చేర్చండి.',
                    show_areas: 'ప్రాంతాలను చూపు',
                    show_areas_description:
                        'సమూహీకృత పట్టికల చుట్టూ ప్రాంత ఫ్రేమ్‌లు గీయండి. ప్రాంతాలను దాచితే పట్టికలు కదలవు.',
                    show_notes: 'గమనికలను చూపు',
                    show_notes_description:
                        'ఎగుమతి చేసిన చిత్రంలో రేఖాచిత్ర గమనికలను చేర్చండి.',

                    filename_label: 'ఫైల్ పేరు: {{filename}}',
                    extent_label: 'ఎగుమతి ప్రాంతం',
                    extent_diagram: 'పూర్తి రేఖాచిత్రం',
                    extent_diagram_description:
                        'ప్రస్తుత వీక్షణ వెలుపలి పట్టికలతో సహా ప్రస్తుతం రెండర్ అవుతున్న మొత్తం రేఖాచిత్రాన్ని చేర్చండి.',
                    extent_viewport: 'ప్రస్తుత వీక్షణ',
                    extent_viewport_description:
                        'కాన్వాస్‌పై ప్రస్తుతం కనిపించేదాన్ని మాత్రమే ఎగుమతి చేయండి.',
                    scale_label: 'స్కేల్',
                    scale_description:
                        'ఎగుమతి రిజల్యూషన్‌ను గుణించండి.\n2x పిక్సెల్‌లలో వెడల్పు మరియు ఎత్తును రెట్టింపు చేస్తుంది.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'నేపథ్య నమూనాను చేర్చండి',
                    pattern_description:
                        'నేపథ్యానికి సున్నితమైన గ్రిడ్ నమూనాను జోడించండి.',
                    transparent: 'పారదర్శక నేపథ్యం',
                    transparent_description:
                        'ఘన నేపథ్య రంగు లేకుండా PNGని ఎగుమతి చేయండి.',
                    svg_limitation:
                        'ఈ SVG బ్రౌజర్ కోసం రేఖాచిత్రం యొక్క స్నాప్‌షాట్,\nపూర్తిగా సవరించదగిన వెక్టర్ ఫైల్ కాదు.',
                    svg_limitation_aria: 'SVG ఎగుమతి పరిమితుల గురించి',
                    export: 'ఎగుమతి',
                    generating: 'చిత్రం సృష్టిస్తోంది...',
                    error: 'చిత్రాన్ని ఎగుమతి చేయలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.',
                    error_canvas:
                        'ఎగుమతి చేయడానికి రేఖాచిత్ర కాన్వాస్ కనబడలేదు.',
                    error_too_large:
                        'ఈ రేఖాచిత్రం {{scale}} వద్ద ఎగుమతి చేయడానికి చాలా పెద్దది. స్కేల్ తగ్గించండి లేదా ప్రస్తుత వీక్షణను ఎగుమతి చేయండి.',
                    error_empty: 'కాన్వాస్‌పై ఎగుమతి చేయడానికి ఏమీ లేదు.',
                },
            },
            prisma: {
                unsupported_database:
                    'ప్రస్తుత డేటాబేస్ రకానికి Prisma ఎగుమతి అందుబాటులో లేదు.',
                version_step: {
                    title: 'Prisma వెర్షన్',
                    description:
                        'మీ schema.prisma ఎగుమతి కోసం Prisma ప్రధాన వెర్షన్‌ను ఎంచుకోండి.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'సిఫార్సు చేయబడింది',
                    prisma_6: 'Prisma 6',
                    continue: 'కొనసాగించు',
                },
                preview_step: {
                    description: 'రూపొందించిన Prisma స్కీమాను సమీక్షించండి.',
                    generating: 'Prisma స్కీమా రూపొందించబడుతోంది...',
                    download: 'schema.prisma డౌన్‌లోడ్ చేయండి',
                    generation_error:
                        'Prisma స్కీమాను రూపొందించలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
                    empty: 'ప్రస్తుత డయాగ్రామ్ కోసం Prisma స్కీమా రూపొందించబడలేదు.',
                    limitations: 'పరిమితులు',
                    errors: {
                        unsupported_database:
                            'ఈ డేటాబేస్ రకానికి Prisma ఎగుమతి మద్దతు లేదు.',
                        empty_diagram:
                            'డయాగ్రామ్‌లో ఎగుమతి చేయదగిన పట్టికలు లేవు.',
                        invalid_primary_key:
                            'ఒక పట్టికలో చెల్లని ప్రాథమిక కీ కాన్ఫిగరేషన్ ఉంది.',
                        unsupported_structural_field:
                            'ప్రాథమిక లేదా విదేశీ కీ మద్దతు లేని ఫీల్డ్ రకాన్ని ఉపయోగిస్తుంది.',
                        invalid_enum: 'enum నిర్వచనాన్ని ఎగుమతి చేయలేకపోయాం.',
                    },
                    notes: {
                        view_skipped:
                            'డేటాబేస్ వ్యూలు Prisma స్కీమాలకు ఎగుమతి చేయబడవు.',
                        schema_namespace_unsupported:
                            'ఈ ఎగుమతిలో పట్టిక స్కీమాలు/నేమ్‌స్పేస్‌లు మ్యాప్ చేయబడవు.',
                        unsupported_field_omitted:
                            'మద్దతు లేని కొన్ని ఫీల్డ్‌లు వదిలివేయబడ్డాయి.',
                        unsupported_default_omitted:
                            'మద్దతు లేని కొన్ని డిఫాల్ట్ విలువలు వదిలివేయబడ్డాయి.',
                        unsupported_index_omitted:
                            'కొన్ని ఇండెక్స్‌లు వదిలివేయబడ్డాయి.',
                        relation_skipped: 'ఒక సంబంధాన్ని ఎగుమతి చేయలేకపోయాం.',
                        relation_degraded:
                            'ఒక సంబంధం తక్కువ నిఖరతతో ఎగుమతి చేయబడింది.',
                        composite_fk_unsupported:
                            'కంపోజిట్ విదేశీ కీలకు మద్దతు లేదు.',
                        many_to_many_label_only:
                            'జాయింట్ పట్టిక లేని అనేకం-కు-అనేకం సంబంధాలు లేబుల్ మాత్రమేగా ఎగుమతి చేయబడతాయి.',
                        set_null_omitted:
                            'మద్దతు లేని చోట్ల ON DELETE SET NULL వదిలివేయబడింది.',
                        enum_skipped: 'enum ఎగుమతి చేయలేకపోయాం.',
                        composite_type_skipped:
                            'కంపోజిట్ రకాన్ని ఎగుమతి చేయలేకపోయాం.',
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
                    'ప్రస్తుత డేటాబేస్ రకానికి EF Core ఎగుమతి అందుబాటులో లేదు.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'ఈ EF Core ఎగుమతి గురించి',
                    export_info:
                        'ఈ ఎగుమతి EF Core 10 (.NET 10) మోడల్ ప్రాజెక్ట్‌ను సృష్టిస్తుంది.\nమైగ్రేషన్‌లు భాగంగా లేవు.\nఎగుమతి చేసిన ప్రాజెక్ట్ నుండి EF Core CLI తో స్థానికంగా సృష్టించండి.',
                    explanation:
                        'EF Core 10 (.NET 10) మోడల్ ప్రాజెక్ట్‌ను ఎగుమతి చేయండి. డేటాబేస్ ప్రొవైడర్ ప్రస్తుత రేఖాచిత్రం నుండి నిర్ధారించబడుతుంది. మైగ్రేషన్లు రూపొందించబడవు; ఎగుమతి చేసిన ప్రాజెక్ట్ నుండి వాటిని స్థానికంగా సృష్టించవచ్చు.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'ప్రొవైడర్: {{provider}}',
                    migrations_not_generated:
                        'ఈ ఎగుమతిలో మైగ్రేషన్లు ఉండవు. EF Core CLIతో స్థానికంగా మైగ్రేషన్లు సృష్టించడానికి రూపొందించిన ప్రాజెక్ట్‌ను ఉపయోగించండి.',
                    namespace: 'నేమ్‌స్పేస్',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'రూపొందించిన ప్రాజెక్ట్ యొక్క రూట్ C# నేమ్‌స్పేస్.\nసర్వర్ రేఖాచిత్రం పేరు నుండి ఎంచుకునేలా ఖాళీగా ఉంచండి.',
                    namespace_help_aria: 'నేమ్‌స్పేస్ సహాయం',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext తరగతి పేరు.\nAppDbContext ఉపయోగించడానికి ఖాళీగా ఉంచండి.',
                    db_context_help_aria: 'DbContext సహాయం',
                    export: 'ఎగుమతి చేయి',
                    generating: 'EF Core ప్రాజెక్ట్ రూపొందిస్తోంది...',
                    error_rate_limited:
                        'చాలా ఎగుమతి అభ్యర్థనలు. దయచేసి కాసేపు వేచి మళ్లీ ప్రయత్నించండి.',
                    error_unexpected:
                        'EF Core ప్రాజెక్ట్‌ను ఎగుమతి చేయలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.',
                    error_semantic: 'EF Core ప్రాజెక్ట్‌ను రూపొందించలేకపోయాం.',
                    error_unauthenticated:
                        'EF Core ప్రాజెక్ట్‌లను ఎగుమతి చేయడానికి మీరు సైన్ ఇన్ అయి ఉండాలి.',

                    errors: {
                        empty_diagram:
                            'డయాగ్రామ్‌లో ఎగుమతి చేయదగిన పట్టికలు లేవు.',
                    },
                },
                result_step: {
                    description:
                        'రూపొందించిన EF Core ప్రాజెక్ట్‌ను సమీక్షించండి.',
                    success: 'EF Core ప్రాజెక్ట్ రూపొందించబడింది.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'ప్రొవైడర్: {{provider}}',
                    generated_files: 'రూపొందించిన ఫైళ్లు ({{count}})',
                    notes: 'గమనికలు',
                    download_zip: 'ZIP డౌన్‌లోడ్ చేయి',
                    error_unsafe_path:
                        'ఎగుమతిలో సురక్షితం కాని ఫైల్ మార్గం ఉంది కాబట్టి డౌన్‌లోడ్ కాలేదు.',
                    error_empty_files: 'ఎగుమతిలో ఫైళ్లు లేవు.',
                },
            },
            rails: {
                unsupported_database:
                    'ప్రస్తుత డేటాబేస్ రకానికి Rails ఎగుమతి అందుబాటులో లేదు.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'ఈ Rails ఎగుమతి గురించి',
                    export_info:
                        'ఈ ఎగుమతి Rails 8.1 కోసం ప్రస్తుత స్కీమా బేస్‌లైన్, పునర్నిర్మించిన మైగ్రేషన్ చరిత్ర కాదు. జనరేట్ చేసిన README ప్రకారం కొత్త లేదా ఉన్న Rails యాప్‌కు వర్తింపజేయండి.',
                    explanation:
                        'ఈ ఎగుమతి Rails 8.1 కోసం ప్రస్తుత స్కీమా బేస్‌లైన్, పునర్నిర్మించిన మైగ్రేషన్ చరిత్ర కాదు. జనరేట్ చేసిన README ప్రకారం కొత్త లేదా ఉన్న Rails యాప్‌కు వర్తింపజేయండి.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'ప్రొవైడర్: {{provider}}',
                    generating: 'Rails ప్యాకేజీని జనరేట్ చేస్తోంది...',
                    success: 'Rails 8.1 ప్యాకేజీ జనరేట్ అయింది.',
                    generated_files: 'జనరేట్ చేసిన ఫైళ్లు ({{count}})',
                    notes_heading: 'గమనికలు',
                    notes: railsExportNoteMessages,
                    download_zip: 'ZIP డౌన్‌లోడ్ చేయండి',
                    retry: 'మళ్లీ ప్రయత్నించండి',
                    error_semantic: 'Rails ప్యాకేజీని జనరేట్ చేయలేకపోయాం.',
                    error_unauthenticated:
                        'Rails ప్యాకేజీలను ఎగుమతి చేయడానికి సైన్ ఇన్ చేయాలి.',
                    error_invalid_request:
                        'డయాగ్రామ్‌ను ఎగుమతి చేయలేకపోయాం. అది చెల్లదు లేదా చాలా పెద్దది కావచ్చు.',
                    error_rate_limited:
                        'ఎగుమతి అభ్యర్థనలు ఎక్కువయ్యాయి. కాసేపు వేచి మళ్లీ ప్రయత్నించండి.',
                    error_unexpected:
                        'Rails ప్యాకేజీని ఎగుమతి చేయలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.',
                    error_unsafe_path:
                        'ఎగుమతిలో సురక్షితం కాని ఫైల్ మార్గం ఉంది కాబట్టి డౌన్‌లోడ్ కాలేదు.',
                    error_empty_files: 'ఎగుమతిలో ఫైళ్లు లేవు.',
                    error_invalid_package:
                        'జనరేట్ చేసిన ప్యాకేజీ చెల్లదు కాబట్టి డౌన్‌లోడ్ కాలేదు.',

                    errors: {
                        empty_diagram:
                            'డయాగ్రామ్‌లో ఎగుమతి చేయదగిన పట్టికలు లేవు.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django ఎగుమతి ప్రస్తుతం PostgreSQL, MySQL, MariaDB మరియు SQLiteకు మద్దతు ఇస్తుంది.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'ఈ Django ఎగుమతి గురించి',
                    export_info:
                        'ఈ ఎగుమతి నేరుగా ఇంటిగ్రేట్ అయ్యే Django యాప్ (`foxaldb_models`). 0001_initial.py ప్రస్తుత schema యొక్క ప్రారంభ migration, పునర్నిర్మించిన Django migration history కాదు. Django 6.1.3 వ్యతిరేకంగా runtime validation SQLite, PostgreSQL, MySQL మరియు MariaDB లను కవర్ చేస్తుంది.',
                    explanation:
                        'ఈ ఎగుమతి నేరుగా ఇంటిగ్రేట్ అయ్యే Django యాప్ (`foxaldb_models`). 0001_initial.py ప్రస్తుత schema యొక్క ప్రారంభ migration, పునర్నిర్మించిన Django migration history కాదు. Django 6.1.3 వ్యతిరేకంగా runtime validation SQLite, PostgreSQL, MySQL మరియు MariaDB లను కవర్ చేస్తుంది.',
                    django_version: 'Django {{version}}',
                    provider_label: 'ప్రొవైడర్: {{provider}}',
                    package_type:
                        'ప్యాకేజీ: నేరుగా ఇంటిగ్రేట్ అయ్యే Django యాప్ (`foxaldb_models`)',
                    generating: 'Django ప్యాకేజీ జనరేట్ అవుతోంది…',
                    success: 'Django 6.1 ప్యాకేజీ జనరేట్ అయింది.',
                    generated_files: 'జనరేట్ చేసిన ఫైళ్లు ({{count}})',
                    notes_heading: 'గమనికలు',
                    warnings_heading: 'హెచ్చరికలు ({{count}})',
                    adaptations_heading_one: 'సాంకేతిక అనుకూలత',
                    adaptations_heading_other: 'సాంకేతిక అనుకూలతలు ({{count}})',
                    path_label: 'మార్గం: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'ZIP డౌన్‌లోడ్ చేయండి',
                    retry: 'మళ్లీ ప్రయత్నించండి',
                    error_semantic: 'Django ప్యాకేజీని జనరేట్ చేయలేకపోయాం.',
                    error_unauthenticated:
                        'Django ప్యాకేజీలను ఎగుమతి చేయడానికి సైన్ ఇన్ అవసరం.',
                    error_invalid_request:
                        'డయాగ్రామ్‌ను ఎగుమతి చేయలేకపోయాం. అది చెల్లదు లేదా చాలా పెద్దది కావచ్చు.',
                    error_rate_limited:
                        'చాలా ఎగుమతి అభ్యర్థనలు. కొద్దిసేపు వేచి మళ్లీ ప్రయత్నించండి.',
                    error_unexpected:
                        'సర్వర్‌లో Django ఎగుమతి విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.',
                    error_network:
                        'సర్వర్‌ను చేరుకోలేకపోయాం. మీ కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                    error_unsafe_path:
                        'ఎగుమతిలో సురక్షితం కాని ఫైల్ మార్గం ఉంది కాబట్టి డౌన్‌లోడ్ కాలేదు.',
                    error_empty_files: 'ఎగుమతిలో ఫైళ్లు లేవు.',
                    error_invalid_package:
                        'జనరేట్ చేసిన ప్యాకేజీ చెల్లదు కాబట్టి డౌన్‌లోడ్ కాలేదు.',
                    errors: {
                        unsupported_database:
                            'ఈ డేటాబేస్ రకానికి Django ఎగుమతి అందుబాటులో లేదు.',
                        empty_diagram:
                            'డయాగ్రామ్‌లో ఎగుమతి చేయదగిన టేబుల్స్ లేవు.',
                        unsupported_structural_field:
                            '«{{path}}»పై primary-key field Djangoలో represent చేయలేము.',
                        mysql_catalog_collision:
                            '«{{path}}» కోసం catalog తొలగించిన తర్వాత MySQL catalogs collide అవుతాయి.',
                        mariadb_catalog_collision:
                            '«{{path}}» కోసం catalog తొలగించిన తర్వాత MariaDB catalogs collide అవుతాయి.',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle ఎగుమతి ప్రస్తుతం PostgreSQL, MySQL, MariaDB మరియు SQLiteను మద్దతు ఇస్తుంది.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'ఈ Drizzle ఎగుమతి గురించి',
                    export_info:
                        'ఈ ఎగుమతి Drizzle స్కీమా ప్యాకేజీ. schema.ts సత్య మూలం. drizzle.config.ts క్రెడెన్షియల్-రహితం (dialect, స్కీమా మార్గం మరియు అవుట్‌పుట్ డైరెక్టరీ మాత్రమే). SQL మైగ్రేషన్ చరిత్ర పునర్నిర్మించబడదు. drizzle-kit రన్‌టైమ్ ధృవీకరణ SQLite, PostgreSQL, MySQL మరియు MariaDB లను కవర్ చేస్తుంది.',
                    explanation:
                        'ఈ ఎగుమతి Drizzle స్కీమా ప్యాకేజీ. schema.ts సత్య మూలం. drizzle.config.ts క్రెడెన్షియల్-రహితం (dialect, స్కీమా మార్గం మరియు అవుట్‌పుట్ డైరెక్టరీ మాత్రమే). SQL మైగ్రేషన్ చరిత్ర పునర్నిర్మించబడదు. drizzle-kit రన్‌టైమ్ ధృవీకరణ SQLite, PostgreSQL, MySQL మరియు MariaDB లను కవర్ చేస్తుంది.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'ప్రొవైడర్: {{provider}}',
                    package_type:
                        'ప్యాకేజీ: Drizzle స్కీమా (schema.ts + drizzle.config.ts)',
                    generating: 'Drizzle ప్యాకేజీ జనరేట్ అవుతోంది…',
                    success: 'Drizzle ప్యాకేజీ జనరేట్ అయింది.',
                    generated_files: 'జనరేట్ చేసిన ఫైళ్లు ({{count}})',
                    notes_heading: 'గమనికలు',
                    warnings_heading: 'హెచ్చరికలు ({{count}})',
                    adaptations_heading_one: 'సాంకేతిక అనుకూలత',
                    adaptations_heading_other: 'సాంకేతిక అనుకూలతలు ({{count}})',
                    path_label: 'మార్గం: {{path}}',
                    unknown_note:
                        'అదనపు ఎగుమతి గమనిక తిరిగి వచ్చింది మరియు స్థానికీకరించలేకపోయాం.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'ZIP డౌన్‌లోడ్ చేయండి',
                    retry: 'మళ్లీ ప్రయత్నించండి',
                    error_semantic: 'Drizzle ప్యాకేజీని జనరేట్ చేయలేకపోయాం.',
                    error_unauthenticated:
                        'Drizzle ప్యాకేజీలను ఎగుమతి చేయడానికి సైన్ ఇన్ అవసరం.',
                    error_invalid_request:
                        'రేఖాచిత్రాన్ని ఎగుమతి చేయలేకపోయాం. అది చెల్లనిది లేదా చాలా పెద్దది కావచ్చు.',
                    error_rate_limited:
                        'ఎగుమతి అభ్యర్థనలు ఎక్కువ. కాసేపు వేచి మళ్లీ ప్రయత్నించండి.',
                    error_unexpected:
                        'సర్వర్‌పై Drizzle ఎగుమతి విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.',
                    error_network:
                        'సర్వర్‌ను చేరుకోలేకపోయాం. కనెక్షన్ తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                    error_unsafe_path:
                        'ఎగుమతిలో సురక్షితం కాని ఫైల్ మార్గం ఉంది కాబట్టి డౌన్‌లోడ్ కాలేదు.',
                    error_empty_files: 'ఎగుమతిలో ఫైళ్లు లేవు.',
                    error_invalid_package:
                        'జనరేట్ చేసిన ప్యాకేజీ చెల్లదు కాబట్టి డౌన్‌లోడ్ కాలేదు.',
                    errors: {
                        unsupported_database:
                            'ఈ డేటాబేస్ రకానికి Drizzle ఎగుమతి అందుబాటులో లేదు.',
                        empty_diagram:
                            'రేఖాచిత్రంలో ఎగుమతి చేయదగిన టేబుల్‌లు లేవు.',
                        unsupported_structural_field:
                            '«{{path}}»పై ప్రాథమిక-కీ లేదా నిర్మాణాత్మక ఫీల్డ్‌ను Drizzleలో చూపించలేము.',
                        mysql_catalog_collision:
                            'బహుళ MySQL catalogలు ఒకే భౌతిక టేబుల్ «{{path}}»ను కలిగి ఉన్నాయి మరియు వాటిని ఒక Drizzle MySQL స్కీమాగా సురక్షితంగా చదును చేయలేము.',
                        mariadb_catalog_collision:
                            'బహుళ MariaDB catalogలు ఒకే భౌతిక టేబుల్ «{{path}}»ను కలిగి ఉన్నాయి మరియు వాటిని ఒక Drizzle MariaDB స్కీమాగా సురక్షితంగా చదును చేయలేము.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Laravel మైగ్రేషన్‌లను ఎలా ఎగుమతి చేయాలో ఎంచుకోండి.',
                    explanation:
                        'ప్రస్తుత రేఖాచిత్రం నుండి Laravel మైగ్రేషన్ ఫైళ్ల ZIPను రూపొందించండి.',
                    filename_label: 'ఫైల్ పేరు: {{filename}}',
                    laravel_version: 'Laravel వెర్షన్',
                    version_recommended: 'సిఫార్సు చేయబడింది',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy వెర్షన్',
                    legacy_warning_description:
                        'ఈ Laravel వెర్షన్ ఇకపై భద్రతా పరిష్కారాలను అందుకోదు. మైగ్రేషన్ నిర్మాణం తనిఖీ చేయబడుతుంది, కానీ ఈ వెర్షన్‌పై అమలు ఇకపై స్వయంచాలకంగా పరీక్షించబడదు.',
                    include_indexes: 'టేబుల్ ఇండెక్స్‌లను చేర్చండి',
                    include_indexes_description:
                        'స్పష్టమైన టేబుల్ ఇండెక్స్ నిర్వచనాలను ఎగుమతి చేయండి.\nఫీల్డ్-స్థాయి యూనిక్ నిబంధనలు ఎల్లప్పుడూ చేరి ఉంటాయి.',
                    include_foreign_keys: 'విదేశీ కీలను చేర్చండి',
                    include_foreign_keys_description:
                        'విదేశీ కీల కోసం వేరు మైగ్రేషన్ ఫైళ్లను ఎగుమతి చేయండి.',
                    export: 'ఎగుమతి',
                    generating: 'Laravel మైగ్రేషన్‌లు రూపొందుతున్నాయి...',
                    error: 'Laravel మైగ్రేషన్‌లను ఎగుమతి చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
                    error_unauthenticated:
                        'Laravel మైగ్రేషన్‌లను ఎగుమతి చేయడానికి సైన్ ఇన్ కావాలి.',
                    error_forbidden:
                        'ఈ రేఖాచిత్రాన్ని ఎగుమతి చేయడానికి అనుమతి లేదు.',
                    error_not_found: 'ఈ రేఖాచిత్రం కనబడలేదు.',
                    error_empty: 'ఈ రేఖాచిత్రంలో ఎగుమతి చేయదగిన పట్టికలు లేవు.',
                    error_invalid:
                        'రేఖాచిత్రాన్ని ఎగుమతి చేయలేకపోయాం. స్కీమాను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                    error_network:
                        'సర్వర్‌ను చేరుకోలేకపోయాం. కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                },
            },
        },

        export_dialog: {
            title: 'ఎగుమతి',
            description:
                'మీ డయాగ్రామ్‌ను ఎగుమతి చేయడానికి ఫార్మాట్‌ను ఎంచుకోండి.',
            schema_code_section: 'స్కీమా / కోడ్',
            visual_section: 'విజువల్',
            sql: {
                title: 'SQL',
                description: 'ప్రస్తుత డయాగ్రామ్ కోసం డేటాబేస్ DDL స్క్రిప్ట్',
                description_generic: 'డేటాబేస్ DDL స్క్రిప్ట్',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'ఫైల్ ఎగుమతి త్వరలో వస్తుంది. సైడ్‌బార్‌లో DBML చూడండి మరియు కాపీ చేయండి.',
            },
            diagram_json: {
                title: 'డయాగ్రామ్ JSON',
                description: 'పోర్టబుల్ FoxalDB డయాగ్రామ్ ఫైల్',
            },
            laravel_migrations: {
                title: 'Laravel మైగ్రేషన్‌లు',
                description: 'Laravel మైగ్రేషన్ ZIP ఆర్కైవ్',
            },
            png: {
                title: 'PNG',
                description: 'రాస్టర్ చిత్రం',
            },
            jpg: {
                title: 'JPG',
                description: 'రాస్టర్ చిత్రం',
            },
            svg: {
                title: 'SVG',
                description: 'వెక్టర్ చిత్రం',
            },
        },

        export_sql_dialog: {
            title: 'SQL ఎగుమతి',
            description:
                'మీ చిత్ర స్కీమాను {{databaseType}} స్క్రిప్ట్‌గా ఎగుమతి చేయండి',
            close: 'మూసి వేయండి',
            loading: {
                text: '{{databaseType}} కోసం SQL ను ఉత్పత్తి చేయడంలో AI',
                description: 'ఇది 30 సెకన్లు పడుతుంది.',
            },
            error: {
                message:
                    'SQL స్క్రిప్ట్ ఉత్పత్తి చేయడంలో తప్పు. దయచేసి తర్వాతి సమయంలో ప్రయత్నించండి లేదా.',
                description:
                    'మీ OPENAI_TOKEN ఉపయోగించి ప్రయత్నించండి, మాన్యువల్‌ను <0>ఇక్కడ</0> చూడండి.',
            },
        },

        create_relationship_dialog: {
            title: 'సంబంధం సృష్టించు',
            primary_table: 'ప్రాథమిక పట్టిక',
            primary_field: 'ప్రాథమిక ఫీల్డ్',
            referenced_table: 'సూచించబడిన పట్టిక',
            referenced_field: 'సూచించబడిన ఫీల్డ్',
            primary_table_placeholder: 'పట్టిక ఎంచుకోండి',
            primary_field_placeholder: 'ఫీల్డ్ ఎంచుకోండి',
            referenced_table_placeholder: 'పట్టిక ఎంచుకోండి',
            referenced_field_placeholder: 'ఫీల్డ్ ఎంచుకోండి',
            no_tables_found: 'ఏ పట్టికలు కూడా కనుగొనబడలేదు',
            no_fields_found: 'ఏ ఫీల్డ్‌లు కనుగొనబడలేదు',
            create: 'సృష్టించు',
            cancel: 'రద్దు',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'ఈ స్కీమా {{detected}} లాగా కనిపిస్తోంది, కానీ ఈ డయాగ్రామ్ {{selected}}.',
                    description: 'క్రాస్-డేటాబేస్ దిగుమతి ఇంకా మద్దతు లేదు.',
                    cancel: 'రద్దు',
                },
                ambiguous: {
                    description:
                        'SQL డయలెక్ట్‌ను స్వయంచాలకంగా గుర్తించలేకపోయాం. ప్రస్తుత {{selected}} డయాగ్రామ్ కోసం ఈ స్కీమాను ఎలా అర్థం చేసుకోవాలో నిర్ధారించండి.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'స్కీమాను ఎంచుకోండి',
            description:
                'ప్రస్తుతం బహుళ స్కీమాలు చూపబడుతున్నాయి. కొత్త పట్టిక కోసం ఒకటి ఎంచుకోండి.',
            cancel: 'రద్దు',
            confirm: 'కన్ఫర్మ్',
        },

        update_table_schema_dialog: {
            title: 'స్కీమా మార్చు',
            description: '{{tableName}} పట్టిక యొక్క స్కీమాను నవీకరించండి',
            cancel: 'రద్దు',
            confirm: 'మార్చు',
        },

        create_table_schema_dialog: {
            title: 'కొత్త స్కీమా సృష్టించండి',
            description:
                'ఇంకా ఏ స్కీమాలు లేవు. మీ పట్టికలను వ్యవస్థీకరించడానికి మీ మొదటి స్కీమాను సృష్టించండి.',
            create: 'సృష్టించు',
            cancel: 'రద్దు',
        },

        // TODO: Translate
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'ఈ డయాగ్రామ్‌ను తెరవలేకపోయాము. కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                load_local_failed:
                    'ఈ పరికరంలో డయాగ్రామ్‌ను లోడ్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.',
                load_remote_failed:
                    'మీ ఆన్‌లైన్ డయాగ్రామ్‌లను లోడ్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.',
                session_restore_failed:
                    'మీ సెషన్‌ను పునరుద్ధరించలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.',
            },
            recovery: {
                retry: 'మళ్లీ ప్రయత్నించండి',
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
                description: 'ఏదో తప్పు జరిగింది. దయచేసి మళ్లీ ప్రయత్నించండి.',
            },
        },
        import_diagram_dialog: {
            title: 'డయాగ్రామ్‌ను పునరుద్ధరించు',
            description:
                'డయాగ్రామ్ బ్యాకప్ JSON ఫైల్‌ను అప్‌లోడ్ చేయండి. ఇది కొత్త డయాగ్రామ్‌ను సృష్టిస్తుంది; తెరిచిన దానిని భర్తీ చేయదు లేదా విలీనం చేయదు.',
            cancel: 'రద్దు',
            import: 'పునరుద్ధరించు',
            error: {
                title: 'డయాగ్రామ్‌ను పునరుద్ధరించలేకపోయాం',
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
            one_to_one: 'ఒకటి_కీ_ఒకటి',
            one_to_many: 'ఒకటి_కీ_చాలా',
            many_to_one: 'చాలా_కీ_ఒకటి',
            many_to_many: 'చాలా_కీ_చాలా',
        },

        canvas_context_menu: {
            new_table: 'కొత్త పట్టిక',
            new_view: 'కొత్త వ్యూ',
            new_relationship: 'కొత్త సంబంధం',
            // TODO: Translate
            new_area: 'కొత్త ప్రాంతం',
            new_note: 'కొత్త నోట్',
        },

        table_node_context_menu: {
            edit_table: 'పట్టికను సవరించు',
            duplicate_table: 'పట్టికను నకలు చేయండి',
            delete_table: 'పట్టికను తొలగించు',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'ప్రాంతానికి తరలించు',
            no_area: 'ప్రాంతం లేదు',
        },

        // TODO: Translate
        snap_to_grid_tooltip: 'Snap to Grid (Hold {{key}})',

        // TODO: Translate
        editing_conflict: {
            one: '{{name}} కూడా దీన్ని సవరిస్తున్నారు.',
            two: '{{name1}} మరియు {{name2}} కూడా దీన్ని సవరిస్తున్నారు.',
            many: '{{name}} మరియు మరో {{count}} మంది కూడా దీన్ని సవరిస్తున్నారు.',
            fallback_name: 'సహకారి',
            last_writer_wins:
                'మార్పులు లాక్ చేయబడలేదు. చివరిగా సేవ్ చేసిన సవరణే గెలుస్తుంది.',
        },

        tool_tips: {
            double_click_to_edit: 'Double-click to edit',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'మీ డేటాబేస్ రేఖాచిత్రాలను రూపొందించండి, చూడండి మరియు పంచుకోండి.',
                support:
                    'నేరుగా బ్రౌజర్‌లో ప్రారంభించండి, లేదా ఆన్‌లైన్‌లో సేవ్ చేసి కలిసి పని చేయడానికి సైన్ ఇన్ చేయండి.',
                guest_note:
                    'ఖాతా లేకుండా మీ రేఖాచిత్రాలు ఈ బ్రౌజర్‌లోనే ఉంటాయి.',
                online_diagram:
                    'ఈ ఆన్‌లైన్ రేఖాచిత్రాన్ని తెరవడానికి సైన్ ఇన్ చేయండి.',
            },
            dialog: {
                account_title: 'ఖాతా',
                login_title: 'FoxalDBకి సైన్ ఇన్ చేయండి',
                register_title: 'FoxalDB ఖాతా సృష్టించండి',
                account_description: 'మీ ప్రస్తుత సెషన్‌ను నిర్వహించండి.',
                login_description:
                    'మరిన్ని డయాగ్రామ్‌లను సేవ్ చేసి సమకాలీకరించడానికి సైన్ ఇన్ చేయండి.',
                register_description:
                    'మరిన్ని డయాగ్రామ్‌లను సేవ్ చేయడానికి ఖాతా సృష్టించండి.',
                checking_session: 'సెషన్ తనిఖీ చేస్తోంది...',
                continue_without_account: 'ఖాతా లేకుండా కొనసాగించండి',
                back: 'వెనుకకు',
            },
            login: {
                title: 'లాగిన్',
                email_label: 'ఇమెయిల్',
                password_label: 'పాస్‌వర్డ్',
                submit: 'సైన్ ఇన్',
                submitting: 'సైన్ ఇన్ అవుతోంది...',
                switch_to_register: 'నమోదు',
                forgot_password: 'పాస్‌వర్డ్ మర్చిపోయారా?',
                no_account: 'ఖాతా లేదా?',
            },
            password_visibility: {
                show: 'పాస్‌వర్డ్ చూపించు',
                hide: 'పాస్‌వర్డ్ దాచు',
            },
            register: {
                title: 'నమోదు',
                first_name_label: 'మొదటి పేరు',
                last_name_label: 'చివరి పేరు',
                email_label: 'ఇమెయిల్',
                password_label: 'పాస్‌వర్డ్',
                password_confirmation_label: 'పాస్‌వర్డ్ నిర్ధారించండి',
                submit: 'ఖాతా సృష్టించండి',
                submitting: 'ఖాతా సృష్టిస్తోంది...',
                switch_to_login: 'లాగిన్',
                already_have_account: 'ఇప్పటికే ఖాతా ఉందా?',
                accept_terms:
                    'నేను <terms>వినియోగ నిబంధనలు</terms> అంగీకరిస్తున్నాను మరియు <privacy>గోప్యతా విధానం</privacy> చదివానని నిర్ధారిస్తున్నాను.',
                accept_terms_required:
                    'ఖాతా సృష్టించడానికి వినియోగ నిబంధనలను అంగీకరించండి.',
            },
            account: {
                signed_in_as: 'ఇలా సైన్ ఇన్ అయ్యారు',
                logout: 'లాగ్ అవుట్',
                back_to_editor: 'ఎడిటర్‌కు తిరిగి వెళ్ళండి',
            },
            settings: {
                title: 'వినియోగదారు సెట్టింగ్‌లు',
                description:
                    'మీ వ్యక్తిగత సమాచారం మరియు పాస్‌వర్డ్‌ను నవీకరించండి.',
                change_password_heading: 'పాస్‌వర్డ్ మార్చండి',
                current_password_label: 'ప్రస్తుత పాస్‌వర్డ్',
                new_password_label: 'కొత్త పాస్‌వర్డ్',
                password_confirmation_label: 'కొత్త పాస్‌వర్డ్ నిర్ధారించండి',
                first_name_label: 'మొదటి పేరు',
                last_name_label: 'చివరి పేరు',
                email_label: 'ఇమెయిల్ చిరునామా',
                email_change_password_hint:
                    'ఇమెయిల్ చిరునామా మార్చడానికి ప్రస్తుత పాస్‌వర్డ్ ఇవ్వండి. కొత్త చిరునామాను ధృవీకరించాలి.',
                email_change_success_description:
                    'ఇమెయిల్ చిరునామా నవీకరించబడింది. ధృవీకరించిన ఇమెయిల్ కావాల్సిన సౌలభ్యాల ముందు కొత్త చిరునామాను ధృవీకరించండి.',
                submit: 'మార్పులను సేవ్ చేయండి',
                submitting: 'సేవ్ చేస్తోంది...',
                success_title: 'ప్రొఫైల్ నవీకరించబడింది',
                success_description: 'మీ ప్రొఫైల్ సేవ్ చేయబడింది.',
                diagram_creation: {
                    heading: 'కొత్త రేఖాపటాలు',
                    description:
                        'సైన్ ఇన్ చేసి రేఖాపటం సృష్టించేటప్పుడు FoxalDB డిఫాల్ట్ సేవ్ స్థలాన్ని వాడవచ్చు లేదా ప్రతిసారీ అడగవచ్చు.',
                    ask_each_time: 'ప్రతిసారీ నన్ను అడగండి',
                    prefer_device: 'డిఫాల్ట్: ఈ పరికరం (బ్రౌజర్)',
                    prefer_online: 'డిఫాల్ట్: నా FoxalDB ఖాతా (ఆన్‌లైన్)',
                    saving: 'ప్రాధాన్యత సేవ్ చేస్తోంది…',
                    reset_success_title: 'ప్రాధాన్యత నవీకరించబడింది',
                    reset_success_description:
                        'తదుపరి రేఖాపటం సృష్టించేటప్పుడు ఎక్కడ సేవ్ చేయాలో అడుగుతాము.',
                    save_error_title: 'ప్రాధాన్యతను సేవ్ చేయలేకపోయాము',
                    save_error_description:
                        'ప్రాధాన్యతను నవీకరించలేకపోయాము. మళ్లీ ప్రయత్నించండి.',
                },
                danger_zone: {
                    title: 'ప్రమాద ప్రాంతం',
                    description:
                        'యాక్సెస్ వెంటనే నిలిపివేయబడుతుంది. ఆన్‌లైన్ ఖాతా డేటాను 90 రోజుల వరకు పునరుద్ధరించవచ్చు. ఆ తర్వాత అది శాశ్వతంగా తొలగించబడుతుంది.',
                    device_warning:
                        'ఈ పరికరంలో మాత్రమే ఉన్న రేఖాచిత్రాలు మీరు FoxalDB ఖాతాను మూసివేసినప్పుడు తొలగించబడవు.',
                    delete_account: 'ఖాతాను తొలగించండి',
                    confirm_title: 'ఖాతాను తొలగించండి',
                    confirm_description:
                        'మీ యాక్సెస్ వెంటనే ముగుస్తుంది. ఈ ఖాతాను మరియు అర్హత ఉన్న ఆన్‌లైన్ రేఖాచిత్రాలను 90 రోజుల వరకు పునరుద్ధరించవచ్చు. ఆ తర్వాత ఖాతా శాశ్వతంగా తొలగించబడుతుంది. ఈ పరికరంలో మాత్రమే ఉన్న రేఖాచిత్రాలు ఈ బ్రౌజర్‌లోనే ఉంటాయి.',
                    current_password_label: 'ప్రస్తుత పాస్‌వర్డ్',
                    current_password_invalid: 'ప్రస్తుత పాస్‌వర్డ్ తప్పు.',
                    submit: 'ఖాతాను తొలగించండి',
                    submitting: 'ఖాతా తొలగించబడుతోంది...',
                    failure: 'ఖాతాను తొలగించలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'ఈ చిరునామా ఇటీవల తొలగించిన ఖాతాతో అనుబంధించబడి ఉంది.',
                recoverable_until: 'ఈ ఖాతాను {{date}} వరకు పునరుద్ధరించవచ్చు.',
                restore_action: 'నా ఖాతాను పునరుద్ధరించండి',
                requesting: 'పంపుతోంది...',
                instructions_sent:
                    'ఈ ఖాతాను పునరుద్ధరించగలిగితే, ఈ ఇమెయిల్ చిరునామాకు సూచనలు పంపాం.',
                unavailable: 'ఈ చిరునామాతో ఖాతా సృష్టించలేరు.',
                request_error:
                    'పునరుద్ధరణ సూచనలు పంపలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
                page_title: 'FoxalDB — ఖాతాను పునరుద్ధరించండి',
                confirm_title: 'మీ ఖాతాను పునరుద్ధరించండి',
                confirm_description:
                    'పునరుద్ధరణ ఖాతాను మళ్లీ సక్రియం చేస్తుంది మరియు అర్హత ఉన్న ఆన్‌లైన్ రేఖాచిత్రాలను తిరిగి తెస్తుంది. ఆ తర్వాత కూడా మీరు సైన్ ఇన్ చేయాలి.',
                restoring: 'పునరుద్ధరిస్తోంది...',
                restored_title: 'మీ ఖాతా పునరుద్ధరించబడింది.',
                restored_description:
                    'కొనసాగించడానికి మీ ప్రస్తుత పాస్‌వర్డ్‌తో సైన్ ఇన్ చేయండి.',
                sign_in: 'సైన్ ఇన్',
                invalid_title:
                    'ఈ పునరుద్ధరణ లింక్ చెల్లదు లేదా గడువు ముగిసింది.',
                invalid_description:
                    'నమోదు పేజీ నుండి కొత్త పునరుద్ధరణ ఇమెయిల్ అభ్యర్థించండి.',
            },
            nav: {
                sign_in: 'సైన్ ఇన్',
                logout: 'లాగ్ అవుట్',
                loading: '...',
                user_menu: 'ఖాతా',
                settings: 'సెట్టింగ్‌లు',
                change_language: 'భాష',
            },
            pages: {
                login_title: 'FoxalDB — లాగిన్',
                register_title: 'FoxalDB — నమోదు',
                checking_session: 'సెషన్ తనిఖీ చేస్తోంది…',
            },
            verify: {
                page_title: 'FoxalDB — ఇమెయిల్ ధృవీకరణ',
                title: 'మీ ఇమెయిల్‌ను ధృవీకరించండి',
                description:
                    'FoxalDB ఆన్‌లైన్ సౌకర్యాలు వాడే ముందు ఇమెయిల్ చిరునామాను నిర్ధారించండి. మళ్లీ పంపడానికి లేదా లాగ్ అవుట్ కావడానికి మీరు సైన్ ఇన్‌లోనే ఉంటారు.',
                email_label: 'ఇమెయిల్',
                resend: 'ఇమెయిల్ మళ్లీ పంపండి',
                sending: 'పంపుతోంది…',
                sent: 'ధృవీకరణ ఇమెయిల్ పంపబడింది.',
                resend_failure:
                    'ధృవీకరణ ఇమెయిల్ పంపలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
                cooldown: '{{seconds}} సెకన్ల తర్వాత మళ్లీ పంపవచ్చు.',
                verified_title: 'ఇమెయిల్ ధృవీకరించబడింది',
                verified_description:
                    'మీ ఇమెయిల్ ధృవీకరించబడింది. ఇప్పుడు FoxalDB ఆన్‌లైన్ సౌకర్యాలు వాడవచ్చు.',
                verified_continue: 'కొనసాగించండి',
                invalid_title: 'ధృవీకరణ లింక్ చెల్లదు',
                invalid_description:
                    'ఈ లింక్ చెల్లదు లేదా గడువు ముగిసింది. సైన్ ఇన్‌లో ఉంటే కొత్త ఇమెయిల్ అడగండి.',
                sign_in: 'సైన్ ఇన్',
                logout: 'లాగ్ అవుట్',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — పాస్‌వర్డ్ మర్చిపోయారా',
                    title: 'పాస్‌వర్డ్ మర్చిపోయారా?',
                    description:
                        'మీ FoxalDB ఖాతా ఇమెయిల్‌ను నమోదు చేయండి. ఖాతా ఉంటే రీసెట్ లింక్ పంపుతాం.',
                    email_label: 'ఇమెయిల్',
                    send: 'లింక్ పంపు',
                    sending: 'పంపుతోంది…',
                    sent: 'ఈ ఇమెయిల్‌కు ఖాతా ఉంటే రీసెట్ లింక్ పంపబడింది.',
                    back_to_sign_in: 'సైన్ ఇన్‌కు తిరిగి',
                },
                reset: {
                    page_title: 'FoxalDB — పాస్‌వర్డ్ రీసెట్',
                    title: 'పాస్‌వర్డ్ రీసెట్ చేయండి',
                    email_label: 'ఇమెయిల్',
                    password_label: 'కొత్త పాస్‌వర్డ్',
                    password_confirmation_label:
                        'కొత్త పాస్‌వర్డ్ నిర్ధారించండి',
                    submit: 'పాస్‌వర్డ్ రీసెట్',
                    submitting: 'రీసెట్ అవుతోంది…',
                    success_title: 'పాస్‌వర్డ్ నవీకరించబడింది',
                    success_description:
                        'మీ పాస్‌వర్డ్ రీసెట్ అయింది. కొత్త పాస్‌వర్డ్‌తో సైన్ ఇన్ చేయండి.',
                    invalid_title: 'లింక్ చెల్లదు',
                    invalid_description:
                        'రీసెట్ లింక్ చెల్లదు లేదా గడువు ముగిసింది. కొనసాగడానికి కొత్త లింక్ అడగండి.',
                    sign_in: 'సైన్ ఇన్',
                },
                errors: {
                    rate_limit: 'చాలా అభ్యర్థనలు. వేచి మళ్లీ ప్రయత్నించండి.',
                    server: 'అభ్యర్థన పూర్తి కాలేదు. మళ్లీ ప్రయత్నించండి.',
                },
            },
            errors: {
                first_name_required: 'మొదటి పేరు అవసరం.',
                last_name_required: 'చివరి పేరు అవసరం.',
                generic: 'ఏదో తప్పు జరిగింది.',
            },
        },

        dbml: {
            ref_format: {
                label: 'రిఫరెన్స్ శైలి',
                inline: 'ఇన్‌లైన్ రెఫ్‌లు',
                standard: 'స్టాండర్డ్ రెఫ్‌లు',
                show_inline: 'ఇన్‌లైన్ రెఫ్‌లు చూపించు',
                show_standard: 'స్టాండర్డ్ రెఫ్‌లు చూపించు',
                hint: 'ఎక్స్‌పోర్ట్ చేసిన DBML లో సంబంధాలు ఎలా వ్రాయబడతాయో ఎంచుకోండి.',
            },
        },

        merge_wizard: {
            title: 'విలీనం',
            description: 'పోల్చాల్సిన మూలం',
            source_label: 'మూలం',
            source_hint: 'ఫార్మాట్ స్వయంగా గుర్తించబడుతుంది.',
            choose_file: 'ఫైల్‌ను దిగుమతి చేయండి',
            change_file_aria: 'ఎంచుకున్న ఫైల్: {{name}}. మరో ఫైల్ ఎంచుకోండి.',
            analyzing: 'మూలం గుర్తించబడుతోంది…',
            detection: {
                unsupported_description: 'మర్జ్ కోసం ఈ ఫార్మాట్ మద్దతు లేదు.',
            },
            compare: 'పోల్చండి',
            comparing: 'పోలుస్తోంది…',
            cancel: 'రద్దు',
            applying: 'వర్తింపజేస్తోంది…',
            applied: 'విలీనం వర్తింపజేయబడింది',
            unavailable: 'విలీనం సేవ్ చేసిన రేఖాచిత్రాలకు అందుబాటులో ఉంటుంది.',
            include_deletions: {
                label: 'తొలగింపులను ప్రతిపాదించండి',
                description:
                    'పోల్చిన మూలంలో లేని అంశాలను రేఖాచిత్రం నుండి తీసివేయడానికి ప్రతిపాదించండి.',
                warning:
                    'పాక్షిక మూలం తనలో లేని అంశాల తొలగింపును ప్రతిపాదించవచ్చు.',
                warning_info_aria: 'పాక్షిక మూలంతో తొలగింపు సమాచారం',
            },
            errors: {
                unable_to_detect: 'ఈ మూలాన్ని గుర్తించలేకపోయాం.',
                unsupported_source: 'ఈ మూలం మద్దతు లేదు.',
                unsupported_file_extension: 'ఈ ఫైల్ రకం మద్దతు లేదు.',
                malformed_source: 'ఈ మూలాన్ని చదవలేకపోయాం.',
                invalid_diagram_json:
                    'డయాగ్రామ్ JSON చెల్లదు. ఫైల్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
                malformed_archive: 'ఈ ఆర్కైవ్‌ను చదవలేకపోయాం.',
                unreadable_file: 'ఎంచుకున్న ఫైల్‌ను చదవలేకపోయాం.',
                file_too_large: 'ఈ ఫైల్ చాలా పెద్దది.',
                malformed_diagram: 'ఈ మూలాన్ని పోల్చలేకపోయాం.',
                database_type_mismatch:
                    'ఈ మూలం రేఖాచిత్ర డేటాబేస్‌తో సరిపోలడం లేదు.',
                payload_too_large: 'పోలిక చాలా పెద్దది.',
                analysis_failed: 'పోలిక విఫలమైంది.',
                rate_limit: 'చాలా పోలికలు. కాసేపు తర్వాత మళ్లీ ప్రయత్నించండి.',
                unauthenticated: 'పోల్చడానికి సైన్ ఇన్ చేయండి.',
                forbidden: 'మీరు ఈ రేఖాచిత్రాన్ని పోల్చలేరు.',
                unexpected: 'పోలిక విఫలమైంది.',
                autosave_failed:
                    'పోలికకు ముందు రేఖాచిత్రాన్ని సేవ్ చేయలేకపోయాం.',
                stale_comparison: 'రేఖాచిత్రం మారింది. మళ్లీ పోల్చండి.',
                incomplete_selection: 'ఈ పోలిక పాతదైంది. మళ్లీ పోల్చండి.',
                project_unreadable: 'ఈ ప్రాజెక్ట్‌ను చదవలేకపోయాం.',
                invalid_resolution:
                    'కొనసాగించడానికి చెల్లుబాటు అయ్యే ఎంపికను ఎంచుకోండి.',
            },
            apply_errors: {
                malformed_diagram: 'విలీనాన్ని వర్తింపజేయలేకపోయాం.',
                database_type_mismatch:
                    'ఈ మూలం రేఖాచిత్రం డేటాబేస్‌తో సరిపోలదు.',
                payload_too_large: 'విలీనం చాలా పెద్దది.',
                unsupported_source: 'ఈ మూలానికి మద్దతు లేదు.',
                analysis_failed: 'విలీనం విఫలమైంది.',
                rate_limit:
                    'విలీన ప్రయత్నాలు చాలా ఎక్కువ. కాసేపు తర్వాత మళ్లీ ప్రయత్నించండి.',
                unauthenticated: 'విలీనం చేయడానికి సైన్ ఇన్ చేయండి.',
                forbidden: 'మీరు ఈ రేఖాచిత్రాన్ని విలీనం చేయలేరు.',
                unexpected: 'విలీనం విఫలమైంది.',
            },
            preview: {
                canvas_aria: 'స్కీమా మర్జ్ డయాగ్రామ్ ప్రివ్యూ',
            },
            result: {
                summary: 'విలీనం చేయడానికి ముందు మార్పులను సమీక్షించండి.',
                change_legend_aria: 'మార్పు చిహ్నాల వివరణ',
                change_legend_title: 'సూచికలు',
                operation_detail_aria: 'మార్పు వివరాలు',
                changes: 'మార్పులు',
                preview: 'ప్రివ్యూ',
                no_differences: 'తేడాలు కనుగొనబడలేదు',
                done: 'పూర్తి చేయండి',
                views_not_compared: 'ఈ మూల ఆకృతి వీక్షణలను నమ్మకంగా పోల్చలేదు.',
                analysis_error: 'ఈ పోలికను సమీక్షించలేకపోయాం.',
                empty_section: 'మార్పులు లేవు',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} లక్షణం మారింది',
                properties_changed_other: '{{count}} లక్షణాలు మారాయి',
                merge_one: '{{count}} మార్పును విలీనం చేయండి',
                merge_other: '{{count}} మార్పులను విలీనం చేయండి',
                select_change: 'మార్పును ఎంచుకోండి: {{description}}',
                select_all_section: '{{section}} మార్పులన్నీ ఎంచుకోండి',
                attribute_changed: '{{attribute}} మారింది',
                empty_value: 'ఏదీ లేదు',
                sections: {
                    table: 'పట్టికలు',
                    field: 'ఫీల్డ్‌లు',
                    relationship: 'సంబంధాలు',
                    index: 'సూచికలు',
                    check: 'CHECK నియంత్రణలు',
                    view: 'వీక్షణలు',
                },
                merge_disabled_empty:
                    'విలీనం చేయడానికి కనీసం ఒక మార్పును ఎంచుకోండి.',
                merge_disabled_conflict:
                    'విలీనం చేయడానికి ముందు ఎంచుకున్న వైరుధ్యాన్ని పరిష్కరించండి.',
                merge_disabled_conflicts_one:
                    'విలీనం చేయడానికి ముందు {{count}} వైరుధ్యాన్ని పరిష్కరించాలి.',
                merge_disabled_conflicts_other:
                    'విలీనం చేయడానికి ముందు {{count}} వైరుధ్యాలను పరిష్కరించాలి.',
                section_conflict: 'ఈ వర్గంలో పరిష్కరించాల్సిన వైరుధ్యం ఉంది.',
                pk_confirm_title: 'ప్రాథమిక కీ మార్పును నిర్ధారించండి',
                pk_confirm_description:
                    'ఈ విలీనం సంయుక్త ప్రాథమిక కీని తగ్గిస్తుంది మరియు పట్టిక ప్రత్యేకత నియమాలను మార్చవచ్చు.',
                pk_confirm_tables: 'ప్రభావిత పట్టికలు: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'తొలగింపులు ఆఫ్‌లో ఉన్నందున ఉన్న CHECK నియంత్రణ ఉంటుంది. ఇది స్వతంత్రమైతేనే ఈ జోడింపును ఎంచుకోండి.',
                    ambiguous_index_replacement:
                        'తొలగింపులు ఆఫ్‌లో ఉన్నందున ఉన్న సూచిక ఉంటుంది. ఇది స్వతంత్రమైతేనే ఈ జోడింపును ఎంచుకోండి.',
                    invalid_check:
                        'ఈ CHECK వ్యక్తీకరణ చెల్లదు మరియు వర్తింపజేయలేము.',
                    unresolved_check:
                        'ఈ నియంత్రణ ఉపయోగించే నిలువు వరుసలను నిర్ణయించలేకపోయాము.',
                    check_resource_limit:
                        'ఈ CHECK వ్యక్తీకరణ విశ్లేషించడానికి చాలా పెద్దది మరియు వర్తింపజేయలేము.',
                    surviving_check_requires_deletion:
                        'ఈ మార్పుకు CHECK నియంత్రణను తొలగించాలి.',
                    surviving_check_blocks_field_change:
                        'మిగిలిన CHECK నియంత్రణను తొలగించలేనందున ఈ మార్పు నిరోధించబడింది.',
                    unresolved_check_requires_deletion:
                        'ఈ మార్పుకు పరిష్కరించని CHECK నియంత్రణను తొలగించాలి.',
                    unresolved_check_blocks_field_change:
                        'పరిష్కరించని CHECK నియంత్రణ అనుకూలతను నిరూపించలేనందున ఈ మార్పు నిరోధించబడింది.',
                    unresolved_check_conflicts_with_field_change:
                        'ఈ చర్య ఎంచుకున్న మరో మార్పుతో అనుకూలంగా లేదు.',
                    mutual_field_check:
                        'ఈ కొత్త ఫీల్డ్ తనిఖీలు ఒకదానిపై ఒకటి ఆధారపడి ఉంటాయి మరియు రెండూ ఎంచుకోవాలి.',
                    blocked_prerequisite:
                        'ఈ మార్పు నిరోధించబడిన చర్యపై ఆధారపడి ఉంటుంది.',
                    composite_primary_key_reduction:
                        'ఈ మార్పు సంయుక్త ప్రాథమిక కీని తగ్గిస్తుంది.',
                    composite_primary_key_change:
                        'ఈ మార్పు సంయుక్త ప్రాథమిక కీని మారుస్తుంది.',
                    active_conflict:
                        'ఈ చర్య ఎంచుకున్న మరో మార్పుతో అనుకూలంగా లేదు.',
                    blocked: 'ఈ చర్యను వర్తింపజేయలేము.',
                },
                change: {
                    add: 'జోడించు',
                    modify: 'మార్చు',
                    rename: 'పేరు మార్చు',
                    delete: 'తొలగించు',
                },
                action_description: {
                    add: '{{label}} జోడించు',
                    modify: '{{label}} మార్చు',
                    rename: '{{from}}ను {{to}}గా పేరు మార్చు',
                    delete: '{{label}} తొలగించు',
                },
                entity: {
                    table: 'పట్టిక {{name}}',
                    view: 'వీక్షణ {{name}}',
                },
                cardinality: {
                    one: 'ఒకటి',
                    many: 'అనేకం',
                },
                attributes: {
                    type: 'రకం',
                    nullable: 'శూన్యం అనుమతి',
                    primaryKey: 'ప్రాథమిక కీ',
                    unique: 'ప్రత్యేకం',
                    increment: 'స్వయంచాలక పెరుగుదల',
                    isArray: 'అరే',
                    length: 'పొడవు',
                    precision: 'ఖచ్చితత్వం',
                    scale: 'స్కేల్',
                    default: 'డిఫాల్ట్ విలువ',
                    comment: 'వ్యాఖ్య',
                    check: 'తనిఖీ',
                    collation: 'కొలేషన్',
                    name: 'పేరు',
                    onDelete: 'తొలగించేటప్పుడు',
                    onUpdate: 'నవీకరించేటప్పుడు',
                    sourceCardinality: 'మూల కార్డినాలిటీ',
                    targetCardinality: 'లక్ష్య కార్డినాలిటీ',
                    materialized: 'మెటీరియలైజ్డ్',
                    indexes: 'ఇండెక్స్‌లు మారాయి',
                    checks: 'తనిఖీలు మారాయి',
                    dependencies: 'ఆధారాలు మారాయి',
                    sourceFields: 'మూల ఫీల్డ్‌లు మారాయి',
                    targetFields: 'లక్ష్య ఫీల్డ్‌లు మారాయి',
                },
            },
        },

        legal: {
            nav: {
                label: 'చట్టపరమైన సమాచారం',
                legal: 'చట్టపరమైన నోటీసు',
                privacy: 'గోప్యతా విధానం',
                terms: 'వినియోగ నిబంధనలు',
                source: 'సోర్స్ కోడ్',
                home: 'హోమ్',
            },
            last_updated: 'చివరి నవీకరణ: {{date}}',
            pages: {
                legal_title: 'FoxalDB చట్టపరమైన నోటీసు',
                privacy_title: 'FoxalDB గోప్యతా విధానం',
                terms_title: 'FoxalDB వినియోగ నిబంధనలు',
            },
        },

        language_select: {
            change_language: 'భాష మార్చు',
        },

        on: 'ఆన్',
        off: 'ఆఫ్',
    },
};

export const teMetadata: LanguageMetadata = {
    name: 'Telugu (India)',
    nativeName: 'తెలుగు (భారతదేశం)',
    code: 'te',
    countryCode: 'in',
};
