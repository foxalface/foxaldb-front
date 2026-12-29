import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/gu';
import { djangoExportNoteMessages } from '../django-export-notes/gu';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/gu';

export const gu: LanguageTranslation = {
    translation: {
        validation: {
            required: 'જરૂરી',
            required_fields: 'કૃપા કરીને જરૂરી ક્ષેત્રો પૂર્ણ કરો.',
            invalid_fields: 'કેટલાક ક્ષેત્રો પર તમારું ધ્યાન જરૂરી છે.',
            invalid_email: 'માન્ય ઇમેઇલ સરનામું દાખલ કરો.',
            password_confirmation: 'પાસવર્ડ મેળ ખાતા નથી.',
            invalid: 'આ ક્ષેત્ર તપાસો.',
            too_short: 'આ ખૂબ ટૂંકું છે.',
            too_long: 'આ ખૂબ લાંબું છે.',
            already_used: 'આ પહેલેથી ઉપયોગમાં છે.',
        },
        errors: {
            network: 'નેટવર્ક સમસ્યા. તમારું કનેક્શન તપાસીને ફરી પ્રયાસ કરો.',
            forbidden: 'તમને આ કરવાની પરવાનગી નથી.',
            not_found: 'અમે તે શોધી શક્યા નહીં.',
            server: 'અમારી બાજુએ કંઈક ખોટું થયું. ફરી પ્રયાસ કરો.',
            too_many_requests:
                'ઘણી વધુ વિનંતીઓ. કૃપા કરીને રાહ જુઓ અને ફરી પ્રયાસ કરો.',
            unauthenticated: 'આગળ વધવા સાઇન ઇન કરો.',
            session_expired: 'તમારું સત્ર સમાપ્ત થયું છે. ફરી સાઇન ઇન કરો.',
            invalid_credentials: 'ઈમેલ અથવા પાસવર્ડ ખોટો છે.',
            generic: 'કંઈક ખોટું થયું. ફરી પ્રયાસ કરો.',
        },
        toast: {
            close: 'બંધ કરો',
        },
        canvas_toasts: {
            incompatible_fields_title: 'ફીલ્ડ પ્રકારો સુસંગત નથી',
            incompatible_fields_description:
                'સંબંધ ફક્ત સુસંગત ફીલ્ડ પ્રકારો વચ્ચે જ બનાવી શકાય',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML નિકાસ નિષ્ફળ રહી',
            generate_failed_description: 'DBML બનાવી શકાયું નહીં.',
            empty_field_names:
                '{{tables}}માં નામ વગરના ફીલ્ડ DBML નિકાસમાંથી બાકાત રહ્યા.',
        },
        editor_sidebar: {
            tables: 'ટેબલો',
            refs: 'રેફ્સ',
            dependencies: 'નિર્ભરતાઓ',
            custom_types: 'કસ્ટમ ટાઇપ',
            conversations: 'વાતચીત',
            conversations_unread_aria:
                'વાતચીતમાં {{count}} વાંચ્યા વગરના સંદેશા',
            visuals: 'Visuals',
            activities: 'પ્રવૃત્તિ',
            share: 'શેર કરો',
            tags: 'ટૅગ',
            filters: 'ફિલ્ટર',
        },
        menu: {
            actions: {
                diagram: 'ડાયાગ્રામ',
                new: 'નવું...',
                open: 'ખોલો...',
                save: 'સાચવો',
                import: 'ડેટાબેસ આયાત કરો',
                export: 'નિકાસ કરો...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQL નિકાસ કરો',
                export_as: 'રૂપે નિકાસ કરો',
                merge: 'મર્જ...',
                delete_diagram: 'કાઢી નાખો',
            },
            edit: {
                edit: 'ફેરફાર',
                undo: 'અનડુ',
                redo: 'રીડુ',
                clear: 'સાફ કરો',
            },
            view: {
                view: 'જુઓ',
                show_sidebar: 'સાઇડબાર બતાવો',
                hide_sidebar: 'સાઇડબાર છુપાવો',
                hide_cardinality: 'કાર્ડિનાલિટી છુપાવો',
                show_cardinality: 'કાર્ડિનાલિટી બતાવો',
                hide_field_attributes: 'ફીલ્ડ અટ્રિબ્યુટ્સ છુપાવો',
                show_field_attributes: 'ફીલ્ડ અટ્રિબ્યુટ્સ બતાવો',
                zoom_on_scroll: 'સ્ક્રોલ પર ઝૂમ કરો',
                show_views: 'ડેટાબેઝ વ્યૂઝ',
                theme: 'થિમ',
                show_dependencies: 'નિર્ભરતાઓ બતાવો',
                hide_dependencies: 'નિર્ભરતાઓ છુપાવો',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },

            help: {
                help: 'મદદ',
                docs_website: 'દસ્તાવેજીકરણ',
                join_discord: 'અમારા Discordમાં જોડાઓ',
            },
        },

        delete_diagram_alert: {
            title: 'ડાયાગ્રામ કાઢી નાખો',
            description:
                'આ ક્રિયા પરત નહીં લઈ શકાય. આ ડાયાગ્રામ કાયમ માટે કાઢી નાખશે.',
            description_online:
                'આ ડાયાગ્રામ કાઢી નાખવામાં આવશે અને ૯૦ દિવસ સુધી પાછો મેળવી શકાશે. ત્યારબાદ તે કાયમ માટે કાઢી નાખવામાં આવશે.',
            cancel: 'રદ કરો',
            delete: 'કાઢી નાખો',
            delete_failed: 'ડાયગ્રામ કાઢી શકાયું નહીં.',
        },

        clear_diagram_alert: {
            title: 'ડાયાગ્રામ સાફ કરો',
            description:
                'આ ક્રિયા પરત નહીં લઇ શકાય. આ ડાયાગ્રામમાં બધા ડેટા કાયમ માટે કાઢી નાખશે.',
            cancel: 'રદ કરો',
            clear: 'સાફ કરો',
        },

        diagram_save: {
            failed: 'તમારા ફેરફારો સાચવી શકાયા નહીં.',
            duplicate_tag_name: 'આ નામનો ટૅગ પહેલેથી છે.',
            duplicate_saved_filter_name: 'આ નામનું સાચવેલું ફિલ્ટર પહેલેથી છે.',
            stale_saved_filter: 'બીજા કોઈએ આ સાચવેલું ફિલ્ટર બદલ્યું.',
            invalid_saved_filter: 'આ સાચવેલું ફિલ્ટર અમાન્ય છે.',
        },

        diagram_access: {
            removed: {
                title: 'ઍક્સેસ દૂર કરવામાં આવી',
                description: 'તમને આ ડાયાગ્રામની વધુ ઍક્સેસ નથી.',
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
            title: 'ડાયાગ્રામ ઑટોમેટિક ગોઠવો',
            description:
                'આ ક્રિયા ડાયાગ્રામમાં બધી ટેબલ્સને ફરીથી વ્યવસ્થિત કરશે. શું તમે ચાલુ રાખવા માંગો છો?',
            reorder: 'ઑટોમેટિક ગોઠવો',
            cancel: 'રદ કરો',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'નકલ નિષ્ફળ',
                description: 'ક્લિપબોર્ડ આધારિત નથી',
            },
            failed: {
                title: 'નકલ નિષ્ફળ',
                description: 'કંઈક ખોટું થયું છે. કૃપા કરીને ફરી પ્રયાસ કરો.',
            },
        },

        theme: {
            system: 'સિસ્ટમ',
            light: 'હલકો',
            dark: 'ઘાટો',
        },

        zoom: {
            on: 'ચાલુ',
            off: 'બંધ',
        },

        last_saved: 'છેલ્લે સાચવ્યું',
        saved: 'સાચવ્યું',
        loading_diagram: 'ડાયાગ્રામ લોડ થઈ રહ્યું છે...',
        deselect_all: 'બધાને ડીસેલેક્ટ કરો',
        select_all: 'બધા પસંદ કરો',
        delete: 'કાઢી નાખો',
        clear: 'સાફ કરો',
        show_more: 'વધુ બતાવો',
        show_less: 'ઓછું બતાવો',
        copy_to_clipboard: 'ક્લિપબોર્ડમાં નકલ કરો',
        copied: 'નકલ થયું!',

        tags: {
            title: 'ટૅગ',
            assign: 'ટૅગ સોંપો',
            search: 'ટૅગ શોધો',
            no_results: 'કોઈ મેળ ખાતો ટૅગ નથી',
            create_tag: 'ટૅગ બનાવો',
            open_tags_panel: 'ટૅગ પેનલ ખોલો',
            empty_state: {
                title: 'કોઈ ટૅગ નથી',
                description:
                    'ટૅગ ટેબલ, વ્યૂ, ફીલ્ડ અને સંબંધોને લેબલ કરે છે જેથી તમે ડાયાગ્રામ ફિલ્ટર કરી શકો.',
                search_description: 'બીજો શોધ શબ્દ અજમાવો.',
            },
            create_dialog: {
                title: 'ટૅગ બનાવો',
                description: 'ટૅગના નામ ડાયાગ્રામમાં અનન્ય હોવા જોઈએ.',
                cancel: 'રદ કરો',
                confirm_create: 'બનાવો',
                confirm_create_and_assign: 'બનાવો અને સોંપો',
                create_options: 'વધુ બનાવટ વિકલ્પો',
            },
        },
        side_panel: {
            view_all_options: 'બધા વિકલ્પો જુઓ...',
            search_placeholder: 'શોધો...',
            tags_section: {
                title: 'ટૅગ',
                add_tag: 'ટૅગ ઉમેરો',
                search: 'ટૅગ શોધો',
                collapse: 'બધું સંકોચો',
                clear: 'ફિલ્ટર સાફ કરો',
                no_results: 'તમારી શોધ સાથે કોઈ ટૅગ મેળ ખાતો નથી.',
                empty_state: {
                    title: 'કોઈ ટૅગ નથી',
                    description:
                        'ટૅગ કોષ્ટકો, વ્યૂ, ફીલ્ડ અને સંબંધોને ચિહ્નિત કરે છે જેથી આકૃતિ ફિલ્ટર કરી શકાય.',
                },
                name_placeholder: 'ટૅગનું નામ',
                save_name: 'ટૅગનું નામ સાચવો',
                empty_name: 'ટૅગનું નામ લખો.',
                name_too_long: 'ટૅગ નામ વધુમાં વધુ ૨૫૫ અક્ષરોના હોઈ શકે.',
                duplicate_name: 'આ નામનો ટૅગ પહેલેથી છે.',
                actions: 'ટૅગ ક્રિયાઓ',
                rename: 'ટૅગનું નામ બદલો',
                delete: 'ટૅગ કાઢી નાખો',
                assignments: 'સોંપણીઓ',
                assignment_count_one: '1 સોંપણી',
                assignment_count_other: '{{count}} સોંપણીઓ',
                unused: 'વણવપરાયેલ',
                no_assignments: 'કોઈ સોંપણી નથી',
                remove_assignment: '{{name}}ની સોંપણી દૂર કરો',
                locate: '{{name}} શોધો',
                hidden: '{{name}} વર્તમાન ફિલ્ટરથી છુપાયેલ છે.',
                groups: {
                    tables: 'કોષ્ટકો',
                    views: 'વ્યૂ',
                    fields: 'ફીલ્ડ',
                    relationships: 'સંબંધો',
                },
                delete_dialog: {
                    title: 'ટૅગ કાઢી નાખો',
                    description:
                        '"{{name}}" ટૅગ {{count}} સોંપણીઓ સાથે કાઢી નાખવામાં આવશે. આ ટૅગ વાપરતા ફિલ્ટર બદલાઈ શકે છે. કોષ્ટકો, વ્યૂ, ફીલ્ડ અને સંબંધો કાઢી નાખવામાં આવતા નથી.',
                    confirm: 'ટૅગ કાઢી નાખો',
                    cancel: 'રદ કરો',
                },
            },
            filters_section: {
                title: 'ફિલ્ટર',
                match_label: 'મેળ',
                match: {
                    any: 'કોઈપણ',
                    all: 'બધા',
                    none: 'એકપણ નહીં',
                    any_hint: 'પસંદ કરેલા ટૅગમાંથી ઓછામાં ઓછો એક',
                    all_hint: 'પસંદ કરેલો દરેક ટૅગ',
                    none_hint: 'પસંદ કરેલા ટૅગમાંથી એકપણ નહીં',
                },
                summary: {
                    no_constraint: 'ટૅગની કોઈ મર્યાદા નથી',
                    selected: '{{count}} પસંદ',
                },
                clear: 'સાફ કરો',
                empty: 'આ આકૃતિમાં કોઈ ટૅગ નથી',
                tabs: {
                    schemas: 'સ્કીમા',
                },
                areas: {
                    no_constraint: 'કોઈ વિસ્તાર મર્યાદા નથી',
                    empty: 'આ આકૃતિમાં કોઈ વિસ્તાર નથી',
                    color: 'વિસ્તારનો રંગ',
                },
                schemas: {
                    no_constraint: 'કોઈ સ્કીમા મર્યાદા નથી',
                    empty: 'આ આકૃતિમાં કોઈ સ્કીમા નથી',
                },
                query: {
                    empty: 'કોઈ શરત નથી',
                    empty_state: {
                        title: 'કોઈ ફિલ્ટર નથી',
                        description: 'શરૂ કરવા માટે શરત અથવા જૂથ ઉમેરો',
                        add_condition: 'શરત ઉમેરો',
                        add_group: 'જૂથ ઉમેરો',
                    },
                    add: 'ઉમેરો',
                    add_condition: 'શરત',
                    add_group: 'જૂથ',
                    delete_all: 'બધું હટાવો',
                    delete_condition: 'શરત હટાવો',
                    delete_group: 'જૂથ હટાવો',
                    remove: 'દૂર કરો',
                    status_active: 'સક્રિય શરત',
                    status_incomplete: 'અધૂરી શરત લાગુ નથી',
                    collapse_group: 'જૂથ સંકુચિત કરો',
                    expand_group: 'જૂથ વિસ્તૃત કરો',
                    group_incomplete_warning: 'આ જૂથમાં અધૂરી શરતો છે',

                    group_operator: 'જૂથ ઑપરેટર',
                    views_hidden:
                        'વ્યૂ જુઓ મેનુથી છુપાયેલા છે. આ ફિલ્ટર વ્યૂને લક્ષ્ય બનાવી શકે છે, પણ ડેટાબેઝ વ્યૂઝ ચાલુ ન થાય ત્યાં સુધી તે કેનવાસ પર દેખાતા નથી.',
                    too_complex:
                        'આ ફિલ્ટર ખૂબ જટિલ છે. લાગુ કરતા પહેલાં તેને સરળ બનાવો.',
                    target: {
                        label: 'લક્ષ્ય',
                        table: 'ટેબલ',
                        field: 'ફીલ્ડ',
                        relationship: 'સંબંધ',
                        view: 'વ્યૂ',
                    },
                    property: {
                        label: 'ગુણધર્મ',
                        tag: 'ટૅગ',
                        area: 'વિસ્તાર',
                        schema: 'સ્કીમા',
                        name: 'નામ',
                    },
                    operator: {
                        label: 'ઑપરેટર',
                        is_any_of: 'આમાંથી કોઈ',
                        is_all_of: 'આ બધા',
                        is_none_of: 'આમાંથી કોઈ નહીં',
                        contains: 'સમાવે છે',
                        does_not_contain: 'સમાવતું નથી',
                        starts_with: 'થી શરૂ',
                        ends_with: 'થી અંત',
                        is: 'છે',
                        is_not: 'નથી',
                    },
                    operator_group: {
                        and: 'અને',
                        or: 'અથવા',
                    },
                    value: {
                        label: 'મૂલ્ય',
                        tags: 'ટૅગ',
                        areas: 'વિસ્તારો',
                        schemas: 'સ્કીમા',
                        name_placeholder: 'નામ',
                        select: 'પસંદ કરો',
                        summary_more: '{{name}} +{{count}}',
                        none: 'મૂલ્ય પસંદ કરો',
                        selected: '{{count}} પસંદ',
                        empty_options: 'પસંદ કરવા માટે કંઈ નથી',
                    },
                },
                saved: {
                    tab_editor: 'સંપાદક',
                    tab_saved: 'સાચવેલા',
                    custom_filter: 'કસ્ટમ ફિલ્ટર',
                    save: 'સાચવો',
                    save_as: 'આ રૂપે સાચવો',
                    save_menu: 'વધુ સાચવવાની ક્રિયાઓ',
                    saved_state: 'સાચવેલું',
                    unsaved_changes: 'ન સાચવેલા ફેરફારો',
                    invalid: 'અમાન્ય ફિલ્ટર',
                    invalid_tooltip:
                        'આ સાચવેલું ફિલ્ટર એવી વસ્તુનો સંદર્ભ આપે છે જે હવે નથી.',
                    missing_reference:
                        'આ શરત એવી વસ્તુનો સંદર્ભ આપે છે જે હવે નથી.',
                    definition_changed:
                        'શેર કરેલું સાચવેલું ફિલ્ટર બદલાયું છે.',
                    detached:
                        'આ સાચવેલું ફિલ્ટર કાઢી નાખ્યું હતું. તેને નવા ફિલ્ટર તરીકે સાચવો.',
                    reload: 'ફરી લોડ કરો',
                    search_placeholder: 'ફિલ્ટર શોધો...',
                    empty_title: 'કોઈ સાચવેલું ફિલ્ટર નથી',
                    empty_description:
                        'આ આકૃતિમાં ફરી વાપરવા માટે ફિલ્ટર સાચવો.',
                    no_results: 'આ શોધ સાથે કોઈ સાચવેલું ફિલ્ટર મેળ ખાતું નથી.',
                    clear_search: 'સાફ કરો',
                    active: 'સક્રિય ફિલ્ટર',
                    actions: '{{name}} માટેની ક્રિયાઓ',
                    duplicate: 'નકલ',
                    delete: 'કાઢી નાખો',
                    delete_title: 'સાચવેલું ફિલ્ટર કાઢી નાખો',
                    delete_description:
                        'સાચવેલું ફિલ્ટર "{{name}}" કાઢી નાખવામાં આવશે.',
                    cancel: 'રદ કરો',
                    name_label: 'ફિલ્ટરનું નામ',
                    name_description: 'આ સાચવેલા ફિલ્ટર માટે નામ પસંદ કરો.',
                    create_title: 'ફિલ્ટર સાચવો',
                    save_as_title: 'આ રૂપે સાચવો',
                    empty_name: 'નામ દાખલ કરો.',
                    duplicate_name: 'આ નામનું સાચવેલું ફિલ્ટર પહેલેથી છે.',
                    name_too_long: 'વધુમાં વધુ 255 અક્ષરો વાપરો.',
                    unsaved_title: 'ન સાચવેલા ફેરફારો',
                    unsaved_description:
                        'વર્તમાન ફિલ્ટરમાં ન સાચવેલા ફેરફારો છે.',
                    unsaved_confirm: 'ચાલુ રાખો',
                    unsaved_cancel: 'રદ કરો',
                },
            },
            tables_section: {
                tables: 'ટેબલ્સ',
                add_table: 'ટેબલ ઉમેરો',
                add_view: 'વ્યૂ ઉમેરો',
                filter: 'ફિલ્ટર',
                collapse: 'બધાને સકુચિત કરો',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'ફીલ્ડ્સ',
                    //TODO translate
                    nullable: 'Nullable?',
                    primary_key: 'પ્રાથમિક કી',
                    indexes: 'ઈન્ડેક્સ',
                    check_constraints: 'ચકાસણી નિયંત્રણો',
                    comments: 'ટિપ્પણીઓ',
                    no_comments: 'કોઈ ટિપ્પણીઓ નથી',
                    add_field: 'ફીલ્ડ ઉમેરો',
                    add_index: 'ઈન્ડેક્સ ઉમેરો',
                    add_check: 'ચકાસણી ઉમેરો',
                    index_select_fields: 'ફીલ્ડ્સ પસંદ કરો',
                    no_types_found: 'કોઈ પ્રકાર મળ્યા નથી',
                    field_name: 'નામ',
                    field_type: 'પ્રકાર',
                    field_actions: {
                        menu_title: 'ફીલ્ડ વિકલ્પો',
                        attributes: 'લક્ષણો',
                        title: 'ફીલ્ડ લક્ષણો',
                        open_discussion: 'વાતચીત ખોલો',
                        unique: 'અદ્વિતીય',
                        auto_increment: 'ઑટો ઇન્ક્રિમેન્ટ',
                        comments: 'ટિપ્પણીઓ',
                        no_comments: 'કોઈ ટિપ્પણીઓ નથી',
                        delete_field: 'ફીલ્ડ કાઢી નાખો',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'ચોકસાઈ',
                        scale: 'માપ',
                    },
                    index_actions: {
                        title: 'ઇન્ડેક્સ લક્ષણો',
                        name: 'નામ',
                        unique: 'અદ્વિતીય',
                        index_type: 'ઇન્ડેક્સ પ્રકાર',
                        delete_index: 'ઇન્ડેક્સ કાઢી નાખો',
                    },
                    check_constraint_actions: {
                        title: 'ચકાસણી નિયંત્રણ',
                        expression: 'અભિવ્યક્તિ',
                        delete: 'નિયંત્રણ કાઢી નાખો',
                    },
                    table_actions: {
                        title: 'ટેબલ ક્રિયાઓ',
                        open_discussion: 'વાતચીત ખોલો',
                        change_schema: 'સ્કીમા બદલો',
                        add_field: 'ફીલ્ડ ઉમેરો',
                        add_index: 'ઇન્ડેક્સ ઉમેરો',
                        duplicate_table: 'ટેબલની નકલ કરો',
                        delete_table: 'ટેબલ કાઢી નાખો',
                    },
                },
                empty_state: {
                    title: 'કોઈ ટેબલ્સ નથી',
                    description: 'શરૂ કરવા માટે એક ટેબલ બનાવો',
                },
            },
            refs_section: {
                refs: 'રેફ્સ',
                filter: 'ફિલ્ટર',
                clear: 'ફિલ્ટર સાફ કરો',
                no_results: 'તમારા ફિલ્ટર સાથે મેળ ખાતા કોઈ સંદર્ભ મળ્યા નથી.',
                collapse: 'બધાને સકુચિત કરો',
                add_relationship: 'સંબંધ ઉમેરો',
                relationships: 'સંબંધો',
                dependencies: 'નિર્ભરતાઓ',
                relationship: {
                    relationship: 'સંબંધ',
                    primary: 'પ્રાથમિક ટેબલ',
                    foreign: 'સંબંધિત ટેબલ',
                    cardinality: 'કાર્ડિનાલિટી',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'કાઢી નાખો',
                    switch_tables: 'ટેબલ બદલો',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'ક્રિયાઓ',
                        open_discussion: 'વાતચીત ખોલો',
                        delete_relationship: 'કાઢી નાખો',
                    },
                },
                dependency: {
                    dependency: 'નિર્ભરતા',
                    table: 'ટેબલ',
                    dependent_table: 'નિર્ભરશીલ વ્યૂ',
                    delete_dependency: 'કાઢી નાખો',
                    dependency_actions: {
                        title: 'ક્રિયાઓ',
                        delete_dependency: 'કાઢી નાખો',
                    },
                },
                empty_state: {
                    title: 'કોઈ સંબંધો નથી',
                    description: 'શરૂ કરવા માટે એક સંબંધ બનાવો',
                },
            },

            areas_section: {
                areas: 'વિસ્તારો',
                add_area: 'વિસ્તાર ઉમેરો',
                filter: 'ફિલ્ટર',
                clear: 'ફિલ્ટર સાફ કરો',
                no_results: 'તમારા ફિલ્ટરને અનુરૂપ કોઈ વિસ્તાર મળ્યો નથી.',

                area: {
                    area_actions: {
                        title: 'વિસ્તાર ક્રિયાઓ',
                        edit_name: 'નામ સંપાદિત કરો',
                        delete_area: 'વિસ્તાર કાઢી નાખો',
                    },
                },
                empty_state: {
                    title: 'કોઈ વિસ્તાર નથી',
                    description: 'શરૂ કરવા માટે વિસ્તાર બનાવો',
                },
            },

            visuals_section: {
                visuals: 'Visuals',
                tabs: {
                    areas: 'વિસ્તારો',
                    notes: 'નોંધો',
                },
            },

            notes_section: {
                filter: 'ફિલ્ટર',
                add_note: 'નોંધ ઉમેરો',
                no_results: 'કોઈ નોંધો મળી નથી',
                clear: 'ફિલ્ટર સાફ કરો',
                empty_state: {
                    title: 'કોઈ નોંધો નથી',
                    description:
                        'કેનવાસ પર ટેક્સ્ટ એનોટેશન ઉમેરવા માટે નોંધ બનાવો',
                },
                note: {
                    empty_note: 'ખાલી નોંધ',
                    note_actions: {
                        title: 'નોંધ ક્રિયાઓ',
                        edit_content: 'સામગ્રી સંપાદિત કરો',
                        delete_note: 'નોંધ કાઢી નાખો',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'કસ્ટમ પ્રકાર',
                filter: 'ફિલ્ટર',
                clear: 'ફિલ્ટર સાફ કરો',
                no_results: 'તમારા ફિલ્ટરને અનુરૂપ કોઈ કસ્ટમ પ્રકાર મળ્યો નથી.',
                new_type: 'નવો પ્રકાર',
                empty_state: {
                    title: 'કોઈ કસ્ટમ પ્રકાર નથી',
                    description:
                        'જ્યારે તમારા ડેટાબેસમાં ઉપલબ્ધ હશે ત્યારે કસ્ટમ પ્રકાર અહીં દેખાશે',
                },
                custom_type: {
                    kind: 'પ્રકાર',
                    enum_values: 'Enum મૂલ્યો',
                    composite_fields: 'ફીલ્ડ્સ',
                    no_fields: 'કોઈ ફીલ્ડ વ્યાખ્યાયિત નથી',
                    no_values: 'કોઈ enum મૂલ્યો વ્યાખ્યાયિત નથી',
                    field_name_placeholder: 'ફીલ્ડનું નામ',
                    field_type_placeholder: 'પ્રકાર પસંદ કરો',
                    add_field: 'ફીલ્ડ ઉમેરો',
                    no_fields_tooltip:
                        'આ કસ્ટમ પ્રકાર માટે કોઈ ફીલ્ડ વ્યાખ્યાયિત નથી',
                    custom_type_actions: {
                        title: 'ક્રિયાઓ',
                        highlight_fields: 'ફીલ્ડ્સ હાઇલાઇટ કરો',
                        delete_custom_type: 'કાઢી નાખો',
                        clear_field_highlight: 'હાઇલાઇટ કાઢો',
                    },
                    delete_custom_type: 'પ્રકાર કાઢી નાખો',
                },
            },
            conversations_section: {
                title: 'વાતચીત',
                tabs_label: 'વાતચીત',
                tabs: {
                    active: 'સક્રિય',
                    archives: 'આર્કાઇવ કરેલી',
                },
                loading: 'વાતચીત લોડ થઈ રહી છે…',
                filter: 'ફિલ્ટર',
                clear: 'ફિલ્ટર સાફ કરો',
                no_results_title: 'કોઈ પરિણામ નથી',
                no_results_description:
                    'તમારા ફિલ્ટર સાથે મેળ ખાતી કોઈ વાતચીત મળી નથી.',

                type_filter: {
                    trigger: 'પ્રકાર',
                    label: 'પ્રકાર દ્વારા ફિલ્ટર',
                    trigger_aria: 'વાતચીત પ્રકાર દ્વારા ફિલ્ટર',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'ફરી પ્રયાસ કરો',
                dismiss: 'Dismiss',
                read_only: 'માત્ર વાંચવા યોગ્ય',
                deleted_user: 'કાઢી નાખેલો વપરાશકર્તા',
                unread: {
                    badge_aria: '{{count}} વાંચ્યા વગરના સંદેશા',
                },
                inactive: {
                    title: 'વાતચીત unavailable',
                    description:
                        'વાતચીત are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'કોઈ વાતચીત નથી',
                    active_description: 'શરૂ કરવા માટે વાતચીત બનાવો',
                    archives_title: 'No archived વાતચીત',
                    archives_description:
                        'Archived વાતચીત will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load વાતચીત',
                    load_description:
                        'Something went wrong while loading વાતચીત. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'વાતચીત ખોલો',
                    start: 'વાતચીત શરૂ કરો',
                    pending: 'વાતચીત શરૂ થઈ રહી છે…',
                    diagram_name: 'ડાયાગ્રામ',
                    open_aria: '{{name}} માટે વાતચીત ખોલો',
                    start_aria: '{{name}} માટે વાતચીત શરૂ કરો',
                    open_tooltip: '{{name}} માટે વાતચીત ખોલો',
                    start_tooltip: '{{name}} માટે વાતચીત શરૂ કરો',
                    pending_tooltip: '{{name}} માટે વાતચીત શરૂ થઈ રહી છે…',
                    action_tooltip: 'વાતચીત',
                    unavailable_description:
                        'તમે આ ડાયાગ્રામ પર વાતચીત શરૂ કરી શકતા નથી.',
                    errors: {
                        validation: 'આ લક્ષ્ય વાતચીત માટે માન્ય નથી.',
                        forbidden: 'તમને આ વાતચીત શરૂ કરવાની પરવાનગી નથી.',
                        not_found: 'આ લક્ષ્ય ડાયાગ્રામ પર હવે ઉપલબ્ધ નથી.',
                        conflict:
                            'હમણાં આ વાતચીત શરૂ થઈ શકી નથી. ફરી પ્રયાસ કરો.',
                        generic: 'આ વાતચીત ખોલી શકાઈ નથી. ફરી પ્રયાસ કરો.',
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
                    message_count: '{{count}} સંદેશા',
                    no_messages: 'હજી સંદેશા નથી',
                    last_activity: 'છેલ્લી પ્રવૃત્તિ',
                    open_aria: '{{target}} માટે વાતચીત ખોલો',
                    focus_target_aria: 'આલેખ પર {{target}} બતાવો',
                    author_tooltip: '{{name}} નો છેલ્લો સંદેશ',
                    author_missing_tooltip: 'લેખકની માહિતી નથી',
                    actions: {
                        menu_aria: 'વાતચીત વિકલ્પો',
                        open: 'ખોલો',
                        delete: 'કાઢી નાખો',
                    },
                    delete_dialog: {
                        title: 'વાતચીત કાઢી નાખીએ?',
                        description:
                            'આ વાતચીત અને તેના બધા સંદેશાઓ કાયમી રીતે કાઢી નાખશે.',
                        cancel: 'રદ કરો',
                        confirm: 'કાઢી નાખો',
                        deleting: 'કાઢી નાખી રહ્યાં છીએ…',
                        errors: {
                            delete_failed:
                                'આ વાતચીત કાઢી શકાઈ નથી. કૃપા કરીને ફરી પ્રયાસ કરો.',
                            forbidden: 'તમને આ વાતચીત કાઢવાની પરવાનગી નથી.',
                            not_found: 'આ વાતચીત હવે ઉપલબ્ધ નથી.',
                        },
                    },
                },
                detail: {
                    back: 'પાછા',
                    back_aria: 'વાતચીતની સૂચિ પર પાછા જાઓ',
                    loading: 'સંદેશાઓ લોડ થઈ રહ્યા છે…',
                    loading_more: 'જૂના સંદેશાઓ લોડ થઈ રહ્યા છે…',
                    load_older: 'જૂના સંદેશાઓ લોડ કરો',
                    new_messages_badge_one: '1 નવો સંદેશ',
                    new_messages_badge_other: '{{count}} નવા સંદેશાઓ',
                    new_messages_badge_label_one: 'નવો સંદેશ',
                    new_messages_badge_label_other: 'નવા સંદેશાઓ',
                    new_messages_badge_aria_one: 'નવા સંદેશ પર જાઓ',
                    new_messages_badge_aria_other:
                        '{{count}} નવા સંદેશાઓ પર જાઓ',
                    empty: {
                        title: 'કોઈ સંદેશ નથી',
                        description: 'આ વાતચીતમાં કોઈ સંદેશ નથી.',
                    },
                    errors: {
                        load_title: 'સંદેશાઓ લોડ કરી શકાયા નહીં',
                        load_description:
                            'સંદેશાઓ લોડ કરતી વખતે સમસ્યા આવી. કૃપા કરીને ફરી પ્રયાસ કરો.',
                    },
                    archive_banner: {
                        title: 'આર્કાઇવ કરેલી વાતચીત',
                        description:
                            'આ વાતચીત ફક્ત વાંચવા માટે છે. સંદેશાઓ ઉમેરી, સંપાદિત અથવા કાઢી શકાતા નથી.',
                    },
                    metadata: {
                        status_label: 'સ્થિતિ',
                        status_active: 'સક્રિય',
                        status_archived: 'આર્કાઇવ કરેલી',
                        message_count_label: 'સંદેશોની સંખ્યા',
                        message_count: '{{count}} સંદેશાઓ',
                    },
                    message: {
                        edited: '(સંપાદિત)',
                        edited_aria: 'સંદેશ સંપાદિત કરવામાં આવ્યો',
                        day_separator: {
                            today: 'આજે',
                            yesterday: 'ગઈકાલે',
                        },
                        actions: {
                            title: 'સંદેશ ક્રિયાઓ',
                            edit: 'સંપાદિત કરો',
                            delete: 'કાઢી નાખો',
                        },
                        reactions: {
                            add_aria: 'પ્રતિક્રિયા ઉમેરો',
                            add_tooltip: 'પ્રતિક્રિયા ઉમેરો',
                            picker_loading: 'ઇમોજી પિકર લોડ થઈ રહ્યું છે…',
                            picker_aria_label: 'ઇમોજી પિકર',
                            picker_search_placeholder: 'ઇમોજી શોધો…',
                            picker_empty: 'કોઈ ઇમોજી મળ્યું નથી.',
                            chip_aria: '{{emoji}} પ્રતિક્રિયા, {{count}}',
                            preview_and_others_one: 'અને વધુ {{count}}',
                            preview_and_others_other: 'અને વધુ {{count}}',
                            errors: {
                                generic:
                                    'પ્રતિક્રિયા અપડેટ કરી શકાઈ નથી. કૃપા કરીને ફરી પ્રયાસ કરો.',
                                forbidden:
                                    'તમને આ સંદેશ પર પ્રતિક્રિયા આપવાની પરવાનગી નથી.',
                                archived:
                                    'આ વાતચીત આર્કાઇવ થયેલી છે અને પ્રતિક્રિયાઓ માત્ર વાંચવા યોગ્ય છે.',
                                not_found: 'આ સંદેશ હવે ઉપલબ્ધ નથી.',
                                invalid_emoji: 'આ ઇમોજી માન્ય નથી.',
                            },
                        },
                    },
                    composer: {
                        label: 'સંદેશ',
                        placeholder: 'સંદેશ લખો…',
                        submit: 'મોકલો',
                        submitting: 'મોકલી રહ્યા છીએ…',
                        form_aria_label: 'નવો વાર્તાલાપ સંદેશ',
                        keyboard_hint:
                            'મોકલવા માટે Enter દબાવો. નવી લાઇન માટે Shift+Enter.',
                        counter_aria_label: '{{count}} / {{max}} અક્ષરો વપરાયા',
                        errors: {
                            empty: 'મોકલવા માટે સંદેશ દાખલ કરો.',
                            too_long: 'સંદેશ 2000 અક્ષરથી વધુ ન હોઈ શકે.',
                            create_failed:
                                'સંદેશ મોકલી શકાયો નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
                        },
                    },
                    edit: {
                        label: 'સંદેશ',
                        form_aria_label: 'વાર્તાલાપ સંદેશ સંપાદિત કરો',
                        save: 'સાચવો',
                        saving: 'સાચવી રહ્યા છીએ…',
                        cancel: 'રદ કરો',
                        counter_aria_label: '{{count}} / {{max}} અક્ષરો વપરાયા',
                        errors: {
                            empty: 'સાચવવા માટે સંદેશ દાખલ કરો.',
                            too_long: 'સંદેશ 2000 અક્ષરથી વધુ ન હોઈ શકે.',
                            update_failed:
                                'સંદેશ અપડેટ થઈ શક્યો નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
                        },
                    },
                    delete_dialog: {
                        title: 'સંદેશ કાઢી નાખો',
                        description:
                            'શું તમે ખરેખર આ સંદેશ કાઢી નાખવા માંગો છો? આ ક્રિયા પૂર્વવત્ થઈ શકશે નહીં.',
                        cancel: 'રદ કરો',
                        confirm: 'કાઢી નાખો',
                        deleting: 'કાઢી નાખી રહ્યા છીએ…',
                        errors: {
                            delete_failed:
                                'આ સંદેશ કાઢી શકાયો નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
                        },
                    },
                    mutation_errors: {
                        forbidden: 'તમને આ સંદેશ બદલવાની પરવાનગી નથી.',
                        archived:
                            'આ વાર્તાલાપ સંગ્રહિત છે અને ફક્ત વાંચવા યોગ્ય છે.',
                        not_found: 'આ વાર્તાલાપ અથવા સંદેશ હવે ઉપલબ્ધ નથી.',
                    },
                },

                targets: {
                    diagram: 'આકૃતિ',
                    table: 'કોષ્ટક',
                    field: 'ફીલ્ડ',
                    relationship: 'સંબંધ',
                    unknown: 'વાતચીત',
                },
                target_labels: {
                    diagram: 'આકૃતિ',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'કાઢી નાખેલું કોષ્ટક',
                    missing_field: 'કાઢી નાખેલું ફીલ્ડ',
                    missing_relationship: 'કાઢી નાખેલો સંબંધ',
                    unknown: 'વાતચીત',
                },
            },
            activities_section: {
                title: 'પ્રવૃત્તિ',
                filter: 'ફિલ્ટર',
                clear: 'ફિલ્ટર સાફ કરો',
                no_results: 'તમારા ફિલ્ટર સાથે મેળ ખાતી કોઈ પ્રવૃત્તિ મળી નથી.',
                loading: 'પ્રવૃત્તિ લોડ થઈ રહી છે…',
                retry: 'ફરી પ્રયાસ કરો',
                type_filter: {
                    trigger: 'પ્રકાર',
                    label: 'પ્રકાર દ્વારા ફિલ્ટર કરો',
                    trigger_aria: 'પ્રવૃત્તિ પ્રકાર દ્વારા ફિલ્ટર કરો',
                },
                types: {
                    diagram: 'આકૃતિ',
                    table: 'કોષ્ટક',
                    field: 'ફીલ્ડ',
                    relationship: 'સંબંધ',
                    note: 'નોંધ',
                    area: 'વિસ્તાર',
                    dependency: 'આધાર',
                },
                you: 'તમે',
                unknown_user: 'કોઈક',
                empty_state: {
                    title: 'હજી સુધી કોઈ પ્રવૃત્તિ નથી',
                    description: 'તાજેતરના ફેરફારો જોવા માટે સંપાદન શરૂ કરો.',
                },
                errors: {
                    load_failed: 'પ્રવૃત્તિ લોડ કરી શકાઈ નથી.',
                },
                actions: {
                    add_tables: '{{user}} એ ટેબલ {{table}} ઉમેર્યું',
                    remove_tables: '{{user}} એ એક ટેબલ દૂર કર્યું',
                    add_field: '{{user}} એ ફીલ્ડ {{field}} ઉમેર્યું',
                    remove_field: '{{user}} એ એક ફીલ્ડ દૂર કર્યું',
                    update_field: '{{user}} એ ફીલ્ડ {{field}} અપડેટ કર્યું',
                    add_relationships: '{{user}} એ સંબંધ ઉમેર્યો',
                    remove_relationships: '{{user}} એ સંબંધ દૂર કર્યો',
                    update_relationship: '{{user}} એ સંબંધ અપડેટ કર્યો',
                    add_notes: '{{user}} એ નોંધ ઉમેરી',
                    remove_notes: '{{user}} એ નોંધ દૂર કરી',
                    add_areas: '{{user}} એ વિસ્તાર ઉમેર્યો',
                    remove_areas: '{{user}} એ વિસ્તાર દૂર કર્યો',
                    add_dependencies: '{{user}} એ આધાર ઉમેર્યો',
                    remove_dependencies: '{{user}} એ આધાર દૂર કર્યો',
                    fallback: '{{user}} એ ડાયાગ્રામ અપડેટ કર્યું',
                },
            },
            share_section: {
                title: 'શેર કરો',
                tabs_label: 'શેર વિકલ્પો',
                tabs: {
                    collaborators: 'સહયોગીઓ',
                    public_link: 'જાહેર લિંક',
                },
                collaborators: {
                    description:
                        'સંપાદક અથવા દર્શક ઍક્સેસ સાથે સહયોગીઓને આમંત્રિત કરો. તેમની પાસે પહેલેથી FoxalDB એકાઉન્ટ હોવું જોઈએ.',
                    filter: 'ફિલ્ટર',
                    clear: 'ફિલ્ટર સાફ કરો',
                    no_results_title: 'કોઈ પરિણામ નથી',
                    no_results_description:
                        'તમારા ફિલ્ટર સાથે મેળ ખાતા કોઈ સહયોગી નથી.',
                    role_filter: {
                        trigger: 'ભૂમિકા',
                        label: 'ભૂમિકા દ્વારા ફિલ્ટર',
                        trigger_aria: 'સહયોગીની ભૂમિકા દ્વારા ફિલ્ટર',
                    },
                },
                public_link: {
                    title: 'જાહેર લિંક',
                    description:
                        'લિંક ધરાવતા કોઈપણ સાથે તમારા ડાયાગ્રામનો ફક્ત-વાંચવા યોગ્ય સ્નેપશોટ શેર કરો.',
                    coming_soon: 'ટૂંક સમયમાં.',
                },
                loading: 'સહયોગીઓ લોડ થઈ રહ્યા છે…',
                retry: 'ફરી પ્રયાસ કરો',
                errors: {
                    load_failed: 'સહયોગીઓ લોડ કરી શકાયા નહીં.',
                },
                member_actions: {
                    title: 'સહયોગી ક્રિયાઓ',
                    trigger_aria: 'સહયોગી ક્રિયાઓ',
                    role: 'ભૂમિકા',
                    remove: 'સહયોગી દૂર કરો',
                },
            },
        },

        toolbar: {
            zoom_in: 'ઝૂમ ઇન',
            zoom_out: 'ઝૂમ આઉટ',
            save: 'સાચવો',
            show_all: 'બધું બતાવો',
            undo: 'અનડુ',
            redo: 'રીડુ',
            reorder_diagram: 'ડાયાગ્રામ ઑટોમેટિક ગોઠવો',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'ઓવરલેપ કરતો ટેબલ હાઇલાઇટ કરો',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'તમારું DBMS પસંદ કરો',
                description:
                    'તમારા નવા ડાયાગ્રામ માટે ડેટાબેઝ સિસ્ટમ પસંદ કરો.',
                search_placeholder: 'ડેટાબેઝ મેનેજમેન્ટ સિસ્ટમ શોધો…',
                search_no_results:
                    'તમારી શોધ સાથે કોઈ ડેટાબેઝ મેનેજમેન્ટ સિસ્ટમ મેળ ખાતી નથી.',
                clear_search: 'શોધ સાફ કરો',
                primary_group: 'પ્રાથમિક ડેટાબેઝ',
                other_group: 'અન્ય ડેટાબેઝ',
            },

            destination: {
                aria_label: 'નવું ડાયાગ્રામ ક્યાં સાચવવું',
            },

            choose_creation_destination: {
                title: 'આ આકૃતિ ક્યાં સાચવવી છે?',
                description:
                    'તે ફક્ત આ ઉપકરણ પર રાખવી કે FoxalDB એકાઉન્ટ સાથે સમન્વયિત કરવી તે પસંદ કરો।',
                device_description:
                    'ફક્ત આ બ્રાઉઝરમાં સાચવેલી. ઝડપી ઑફલાઇન મસૌદા માટે સારી.',
                online_description:
                    'તમારા એકાઉન્ટમાં સાચવાયેલી; અન્ય ઉપકરણો પર સાઇન ઇન કરતી વખતે ઉપલબ્ધ.',
                remember_choice: 'આગલી વાર મારી પસંદગી યાદ રાખો',
                back: 'પાછા',
                create: 'આકૃતિ બનાવો',
                save_preference_error_title: 'પસંદગી સાચવાઈ નથી',
                save_preference_error_description:
                    'આકૃતિ બનાવાઈ, પરંતુ ડિફોલ્ટ ગંતવ્ય સાચવી શકાયું નહીં. સેટિંગ્સમાં બદલી શકો છો.',
            },

            choose_intent: {
                title: 'તમે શું કરવા માંગો છો?',
                description: '{{database}} માટે નવું ડાયાગ્રામ બનાવો.',
                create_empty: 'ખાલી ડાયાગ્રામ બનાવો',
                create_empty_description: 'પોતે ટેબલ ઉમેરીને શૂન્યથી શરૂ કરો.',
                import: 'આયાત કરો',
                import_description:
                    'ફાઇલ, પેસ્ટ કરેલ ટેક્સ્ટ અથવા તમારા ડેટાબેઝથી.',
                back: 'પાછા',
            },

            choose_import_method: {
                title: 'તમે કેવી રીતે આયાત કરવા માંગો છો?',
                description:
                    'તમારા {{database}} ડાયાગ્રામ માટે સ્રોત પસંદ કરો.',
                from_file: 'ફાઇલ અથવા પેસ્ટ કરેલ ટેક્સ્ટ',
                from_file_description:
                    'SQL, DBML, JSON, પ્રોજેક્ટ આર્કાઇવ (.zip).',
                from_database: 'હાલની ડેટાબેઝ',
                from_database_description:
                    'તમારી ડેટાબેઝમાં ક્વેરી ચલાવો અને પરિણામ પેસ્ટ કરો.',
                back: 'પાછા',
            },

            import_from_database: {
                title: 'હાલની ડેટાબેઝમાંથી આયાત કરો',
                description:
                    'જ્યારે તમારી પાસે SQL અથવા DBML સ્કીમા ફાઇલ ન હોય ત્યારે આનો ઉપયોગ કરો. તમારી ડેટાબેઝમાં ક્વેરી ચલાવો, પછી નીચે પરિણામ પેસ્ટ કરો.',
                database_edition: 'ડેટાબેઝ આવૃત્તિ',
                edition_regular: 'નિયમિત',
                run_query: 'તમારી ડેટાબેઝમાં આ ક્વેરી ચલાવો',
                client_sql: 'SQL',
                paste_result: 'પરિણામ પેસ્ટ કરો',
                paste_result_placeholder: 'ક્વેરીનું પરિણામ અહીં પેસ્ટ કરો…',
                check_result: 'પરિણામ તપાસો',
                valid_result: 'પરિણામ માન્ય લાગે છે.',
                invalid_result:
                    'પરિણામ માન્ય કરી શકાયું નથી. સામગ્રી તપાસો અને ફરી પ્રયાસ કરો.',
                truncated_result:
                    'પરિણામ કટાયેલું હોઈ શકે છે. SQL ક્લાયંટ સેટિંગ્સ સમાયોજિત કરી ક્વેરી ફરી ચલાવો.',
                waiting_for_result: 'ચાલુ રાખવા ક્વેરીનું પરિણામ પેસ્ટ કરો.',
                unsupported_database:
                    'આ ડેટાબેઝ પ્રકાર માટે સ્કીમા એક્સટ્રેક્શન ઉપલબ્ધ નથી.',
                import_failed:
                    'ડેટાબેઝ સ્કીમા આયાત કરી શકાઈ નથી. પરિણામ તપાસો અને ફરી પ્રયાસ કરો.',
                back: 'પાછા',
                import: 'આયાત કરો',
            },

            import_schema: {
                title: 'તમારું સ્કીમા પેસ્ટ કરો',
                textarea_label: 'સ્કીમા સામગ્રી',
                source_placeholder:
                    'SQL, DBML અથવા JSON પેસ્ટ કરો, અથવા ફાઇલ ડ્રોપ કરો…',
                auto_detect_hint: 'અમે ફોર્મેટ આપમેળે શોધીશું.',
                or_divider: 'અથવા',
                choose_file: 'ફાઇલ પસંદ કરો',
                choose_file_or_project: 'ફાઇલ અથવા પ્રોજેક્ટ પસંદ કરો',
                supported_formats_hint:
                    'સમર્થિત: SQL, DBML, JSON, પ્રોજેક્ટ આર્કાઇવ (.zip)',
                privacy_info: {
                    link_label: 'વધુ માહિતી…',
                    title: 'ગોપનીયતા અને સમર્થિત ફોર્મેટ',
                    intro_import:
                        'ફાઇલ પસંદ કરતા પહેલાં, આયાત દરમિયાન FoxalDB તમારા ડેટાને કેવી રીતે હેન્ડલ કરે છે તે જાણો.',
                    intro_merge:
                        'ફાઇલ પસંદ કરતા પહેલાં, મર્જ માટે FoxalDB તમારા ડેટાને કેવી રીતે હેન્ડલ કરે છે તે જાણો. પ્રોજેક્ટ આર્કાઇવ તમારા ઉપકરણ પર રહે છે; તુલના માટે ફક્ત તૈયાર સ્કીમા મોકલવામાં આવે છે.',
                    highlights: {
                        no_execution:
                            'આયાત માત્ર સ્થિર વિશ્લેષણનો ઉપયોગ કરે છે — તમારો કોડ ક્યારેય ચલાવવામાં આવતો નથી.',
                        no_full_upload:
                            'સંપૂર્ણ પ્રોજેક્ટ આર્કાઇવ ક્યારેય સર્વર પર અપલોડ થતા નથી.',
                        filtered_files:
                            'માત્ર સ્કીમા-સંબંધિત ફાઇલો રાખવામાં આવે છે; .env, vendor/, node_modules/ અને tests/ બાકાત રાખવામાં આવે છે.',
                    },
                    simple_formats_title: 'SQL, DBML અને JSON',
                    simple_formats_description:
                        'સંપૂર્ણપણે તમારા બ્રાઉઝરમાં પ્રોસેસ થાય છે. મહત્તમ ફાઇલ સાઇઝ: {{sizeMb}} MB.',
                    project_archives_title: 'પ્રોજેક્ટ આર્કાઇવ (.zip)',
                    project_archives_description:
                        'આર્કાઇવ સ્થાનિક રીતે ખોલવામાં આવે છે અને માત્ર સ્કીમા-સંબંધિત ફાઇલો કાઢવામાં આવે છે. મહત્તમ આર્કાઇવ સાઇઝ: {{sizeMb}} MB.',
                    excluded_paths:
                        'ક્યારેય સામેલ નથી: .env, vendor/, node_modules/, tests/ અને અન્ય ગેર-સ્કીમા સોર્સ ફાઇલો.',
                    table: {
                        framework: 'ફ્રેમવર્ક',
                        files: 'વિશ્લેષિત ફાઇલો',
                        processing: 'પ્રોસેસિંગ',
                        processing_local: 'માત્ર બ્રાઉઝર',
                        processing_remote: 'સર્વર (સાઇન-ઇન જરૂરી)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'પાછા',
                },
                change_file_aria: 'ફાઇલ બદલો, હાલમાં: {{name}}',
                selected_file: 'પસંદ કરેલી ફાઇલ: {{name}}',
                back: 'પાછા',
                import: 'આયાત કરો',
                mismatch: {
                    title: 'આ સ્કીમા {{detected}} જેવું લાગે છે, પરંતુ તમે {{selected}} પસંદ કર્યું છે.',
                    description:
                        'શોધાયેલ ડેટાબેસ પ્રકાર પર સ્વિચ કરો અથવા બીજું પસંદ કરવા પાછા જાઓ.',
                    switch: '{{database}} પર સ્વિચ કરો',
                    go_back: 'પાછા',
                },
                ambiguous: {
                    title: 'સ્ત્રોત DBMS પસંદ કરો',
                    multiple_dbms_title: 'બહુવિધ DBMS શોધાયા',
                    selection_help_percentages:
                        'ટકાવારી દરેક DBMS માટે SQL બોલી મેળ ઇન્ડેક્સ દર્શાવે છે.',
                    selection_help_recommended:
                        'તારો ભલામણ કરેલ DBMS દર્શાવે છે.',
                    selection_help_aria: 'ટકાવારી અને ભલામણ વિશે મદદ',
                    confidence_explanation:
                        'ટકાવારી દરેક DBMS માટે શોધાયેલ SQL બોલી સાથે સંગતિ સૂચક દર્શાવે છે.',
                    description:
                        'SQL બોલી આપમેળે ઓળખાઈ શકી નહીં. આ સ્કીમા કયા DBMS માંથી આવ્યું છે તે પુષ્ટિ કરો.',
                    choose_source: 'સ્ત્રોત DBMS પસંદ કરો',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% વિશ્વાસ, આપમેળે શોધ)',
                    recommended_tooltip: 'ભલામણ કરેલ DBMS',
                    recommended_aria: '{{database}}, ભલામણ કરેલ DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS અસંગતિ',
                        mismatch_description:
                            'ફાઇલ {{detected}} દર્શાવે છે, પરંતુ તમે {{selected}} પસંદ કર્યું હતું.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description: 'આ આયાત માટે લાગુ કરવાનો વિકલ્પ પસંદ કરો.',
                        selection_help_percentages:
                            'ટકાવારી દરેક DBMS માટે મેળ ઇન્ડેક્સ દર્શાવે છે.',
                        selection_help_recommended:
                            'તારો ફાઇલમાં દર્શાવેલ DBMS દર્શાવે છે.',
                        selection_help_aria: 'ટકાવારી અને ભલામણ વિશે મદદ',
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
                    dialect: '{{database}} શોધાયું',
                    dbml: 'DBML શોધાયું',
                    metadata_json: 'મેટાડેટા JSON શોધાયું',
                    diagram_json: 'ડાયાગ્રામ JSON શોધાયું',
                    invalid_diagram_json: 'અમાન્ય ડાયાગ્રામ JSON',
                    sql_ambiguous_title: 'SQL શોધાયું',
                    sql_ambiguous_description: 'ડેટાબેઝ ઓળખી શકાયું નહીં.',
                    clickhouse_unsupported: 'ClickHouse SQL શોધાયું',
                    unsupported: 'અસમર્થિત ફોર્મેટ',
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
                        'પ્રોજેક્ટ આર્કાઇવનું વિશ્લેષણ થઈ રહ્યું છે…',
                    detected: '{{framework}} પ્રોજેક્ટ શોધાયો',
                    migrations_found_one: '{{count}} માઇગ્રેશન મળ્યું',
                    migrations_found_other: '{{count}} માઇગ્રેશન મળ્યા',
                    schema_files_found_one: '{{count}} સ્કીમા ફાઇલ મળી',
                    schema_files_found_other: '{{count}} સ્કીમા ફાઇલો મળી',
                    model_snapshots_found_one:
                        '{{count}} મોડેલ સ્નેપશોટ મળ્યું',
                    model_snapshots_found_other:
                        '{{count}} મોડેલ સ્નેપશોટ મળ્યા',
                    sql_migrations_found_one: '{{count}} SQL માઇગ્રેશન મળ્યું',
                    sql_migrations_found_other: '{{count}} SQL માઇગ્રેશન મળ્યા',
                    migrations_button_one: '{{count}} માઇગ્રેશન',
                    migrations_button_other: '{{count}} માઇગ્રેશન',
                    schema_files_button_one: '{{count}} સ્કીમા ફાઇલ મળી',
                    schema_files_button_other: '{{count}} સ્કીમા ફાઇલો મળી',
                    model_snapshots_button_one: '{{count}} મોડેલ સ્નેપશોટ',
                    model_snapshots_button_other: '{{count}} મોડેલ સ્નેપશોટ',
                    sql_migrations_button_one: '{{count}} માઇગ્રેશન',
                    sql_migrations_button_other: '{{count}} માઇગ્રેશન',
                    multiple_projects_title: 'બહુવિધ ડેટાબેસ સ્કીમા શોધાયા',
                    multiple_projects_description:
                        'આ આર્કાઇવમાં એકથી વધુ સમર્થિત ડેટાબેસ પ્રોજેક્ટ છે. કયું આયાત કરવું તે પસંદ કરો.',
                    multiple_database_groups_title:
                        'બહુવિધ ડેટાબેઝ સ્કીમા મળ્યા',
                    multiple_database_groups_description:
                        'આ પ્રોજેક્ટમાં બહુવિધ ડેટાબેઝ સ્કીમા છે. આયાત કરવા માટે એક પસંદ કરો.',
                    choose_database_group: 'ડેટાબેઝ સ્કીમા પસંદ કરો',
                    group_recommended_aria: '{{label}} ભલામણ કરેલ',
                    group_recommended_tooltip: 'ભલામણ કરેલ સ્કીમા',
                    choose_project: 'પ્રોજેક્ટ પસંદ કરો',
                    unsupported_project: 'અસમર્થિત પ્રોજેક્ટ આર્કાઇવ',
                    unsupported_project_description:
                        'આ આર્કાઇવમાં Laravel, Prisma, Drizzle, Rails, Entity Framework Core અથવા Django ડેટાબેસ પ્રોજેક્ટ મળ્યો નથી.',
                    project_root: 'પ્રોજેક્ટ રૂટ: {{path}}',
                    sign_in_to_import_framework:
                        'આયાત ઉપલબ્ધ થાય ત્યારે {{framework}} પ્રોજેક્ટ આયાત કરવા સાઇન ઇન કરો.',
                    remote_processing_notice:
                        'આયાત ઉપલબ્ધ થાય ત્યારે ફક્ત સ્કીમા-સંબંધિત ફાઇલો પ્રક્રિયા થશે.',
                    remote_processing_scope:
                        'સંપૂર્ણ આર્કાઇવ અથવા અસંબંધિત સોર્સ ફાઇલો ક્યારેય અપલોડ થતી નથી.',
                    remote_processing_security:
                        'વિશ્લેષણ સ્થિર છે અને અપલોડ કરેલો કોડ ચલાવતું નથી.',
                },
                errors: {
                    unreadable_file: 'પસંદ કરેલી ફાઇલ વાંચી શકાઈ નહીં.',
                    malformed_json: 'JSON સામગ્રી પાર્સ કરી શકાઈ નહીં.',
                    unsupported: 'સ્કીમા આયાત માટે આ ફોર્મેટ સમર્થિત નથી.',
                    diagram_json:
                        'ડાયાગ્રામ JSON ને ડાયાગ્રામ ફાઇલ વિકલ્પથી આયાત કરી શકાય છે.',
                    clickhouse_unsupported:
                        'ClickHouse માટે SQL DDL આયાત સમર્થિત નથી. DBML વાપરો અથવા હાલની ડેટાબેસમાંથી આયાત કરો.',
                    file_too_large: 'પસંદ કરેલી ફાઇલ 5 MB કરતાં મોટી છે.',
                    archive_too_large:
                        'પસંદ કરેલ પ્રોજેક્ટ આર્કાઇવ 50 MB કરતાં મોટું છે.',
                    archive_invalid:
                        'પસંદ કરેલી ફાઇલ માન્ય પ્રોજેક્ટ આર્કાઇવ નથી.',
                    unsupported_file_extension:
                        'ફક્ત .sql, .dbml, .json અને .zip પ્રોજેક્ટ આર્કાઇવ સમર્થિત છે.',
                    import_failed:
                        'સ્કીમા આયાત થઈ શક્યું નહીં. સામગ્રી તપાસીને ફરી પ્રયાસ કરો.',
                    invalid_diagram_json:
                        'ડાયાગ્રામ JSON અમાન્ય છે. ફાઇલ તપાસીને ફરી પ્રયાસ કરો.',
                    invalid_diagram_json_hint: 'ફાઇલ તપાસો અને ફરી પ્રયાસ કરો.',
                    project_import: {
                        unauthenticated:
                            'આ પ્રોજેક્ટ ફ્રેમવર્ક આયાત કરવા સાઇન ઇન કરો.',
                        parser_unavailable:
                            'આ પ્રોજેક્ટ ફ્રેમવર્ક હમણાં આયાત કરી શકાતું નથી. પછી ફરી પ્રયાસ કરો.',
                        unsafe_path: 'પ્રોજેક્ટ બંડલમાં ફાઇલ પાથ મંજૂર નથી.',
                        duplicate_path:
                            'આ પ્રોજેક્ટ બંડલમાં ડુપ્લિકેટ ફાઇલ પાથ છે.',
                        disallowed_file:
                            'પસંદ કરેલા ફ્રેમવર્ક માટે બંડલમાં મંજૂર ન હોય તેવી ફાઇલ છે.',
                        missing_evidence:
                            'પસંદ કરેલા ફ્રેમવર્ક માટે બંડલમાં પૂરતી સ્કીમા ફાઇલો નથી.',
                        bundle_too_many_files:
                            'પ્રોજેક્ટ બંડલમાં ઘણી બધી ફાઇલો છે.',
                        bundle_file_too_large: 'બંડલની એક ફાઇલ ખૂબ મોટી છે.',
                        bundle_total_too_large:
                            'પ્રોજેક્ટ બંડલ કુલ મળીને ખૂબ મોટું છે.',
                        parse_failed:
                            'પ્રોજેક્ટ સ્કીમા વિશ્લેષણ કરી શકાઈ નથી. આર્કાઇવ તપાસો અને ફરી પ્રયાસ કરો.',
                        network_failure:
                            'પ્રોજેક્ટ આયાત વિનંતી પૂર્ણ થઈ શકી નથી. કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.',
                        remote_failure:
                            'પ્રોજેક્ટ આયાત સેવાએ અનપેક્ષિત ભૂલ આપી. પછી ફરી પ્રયાસ કરો.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS સૂચનાઓ',
                    title: 'સૂચનાઓ',
                    step_1: 'ટૂલ્સ > વિકલ્પો > ક્વેરી પરિણામો > SQL સર્વર પર જાઓ.',
                    step_2: 'જો તમે "ગ્રિડમાં પરિણામો" નો ઉપયોગ કરી રહ્યા છો, તો નોન-XML ડેટા માટે મહત્તમ અક્ષરો મેળવવું (9999999 પર સેટ કરો).',
                },
            },

            cancel: 'રદ કરો',
            back: 'પાછા',
            empty_diagram: 'ખાલી ડેટાબેસ',
            continue: 'ચાલુ રાખો',
            import: 'આયાત કરો',
        },

        share_diagram_dialog: {
            title: 'ડાયાગ્રામ શેર કરો',
            description:
                'સંપાદક અથવા દર્શક ઍક્સેસ સાથે સહયોગીઓને આમંત્રિત કરો. તેમની પાસે પહેલેથી FoxalDB એકાઉન્ટ હોવું જોઈએ.',
            share_button: 'શેર કરો',
            empty_members: 'હજી સુધી કોઈ સહયોગી નથી.',
            remove: 'દૂર કરો',
            roles: {
                owner: 'માલિક',
                editor: 'સંપાદક',
                viewer: 'દર્શક',
            },
            add_member: {
                title: 'સહયોગી ઉમેરો',
                email_label: 'ઈમેલ',
                email_placeholder: 'ઈમેલ સરનામું',
                add: 'ઉમેરો',
                adding: 'ઉમેરાઈ રહ્યું છે…',
                cancel: 'રદ કરો',
                success: 'શેરિંગ અપડેટ થયું.',
                helper: 'જેમની પાસે પહેલેથી FoxalDB ખાતું છે તેમને તરત ઍક્સેસ મળે છે. નહીં તો આ ઈમેલ માટે આમંત્રણ બનશે. ભૂમિકા શેરિંગ પેનલમાંથી બદલી શકાય છે.',
            },
            invitations: {
                heading: 'બાકી આમંત્રણો',
                pending: 'બાકી',
                expired: 'સમાપ્ત',
                expires: '{{date}} ના રોજ સમાપ્ત',
                resend: 'ફરી મોકલો',
                resending: 'ફરી મોકલાઈ રહ્યું છે…',
                renewed: 'આમંત્રણ નવીકરાયું.',
                revoke: 'આમંત્રણ રદ કરો',
                role_failed: 'આમંત્રણની ભૂમિકા બદલી શકાઈ નહીં.',
                resend_failed: 'આમંત્રણ નવીકરી શકાયું નહીં.',
                resend_limited: 'આ આમંત્રણ ફરી મોકલતા પહેલાં રાહ જુઓ.',
                revoke_failed: 'આમંત્રણ રદ થઈ શક્યું નહીં.',
                load_failed: 'આમંત્રણો લોડ થઈ શક્યા નહીં.',
            },
            errors: {
                load_failed: 'સહયોગીઓ લોડ કરી શકાયા નહીં.',
                add_failed: 'સહયોગી ઉમેરી શકાયો નહીં.',
                role_failed: 'સહયોગીની ભૂમિકા બદલી શકાઈ નહીં.',
                remove_failed: 'સહયોગીને દૂર કરી શકાયો નહીં.',
            },
        },

        diagram_invitation: {
            title: 'આકૃતિ આમંત્રણ',
            loading: 'આમંત્રણ લોડ થઈ રહ્યું છે…',
            invited_by: 'આમંત્રણ આપનાર',
            diagram: 'આકૃતિ',
            role: 'ભૂમિકા',
            sent_to: 'મોકલ્યું',
            expires: 'સમાપ્તિ',
            create_account: 'ખાતું બનાવો',
            sign_in: 'સાઇન ઇન',
            back: 'પાછળ',
            wrong_account:
                'આ આમંત્રણ {{invitedEmail}} ને મોકલાયું છે. તમે {{currentEmail}} તરીકે સાઇન ઇન છો.',
            switch_account: 'સાઇન આઉટ કરીને ખાતું બદલો',
            accept: 'આમંત્રણ સ્વીકારો',
            accepting: 'સ્વીકારી રહ્યા છીએ…',
            accepted: 'આ આમંત્રણ પહેલેથી સ્વીકારાયું છે.',
            open_diagram: 'આકૃતિ ખોલો',
            expired: 'આ આમંત્રણ સમાપ્ત થઈ ગયું છે.',
            revoked: 'આ આમંત્રણ રદ કરાયું છે.',
            invalid: 'આ આમંત્રણ લિંક માન્ય નથી.',
            retry: 'ફરી પ્રયાસ કરો',
            generic_error: 'કંઈક ખોટું થયું. ફરી પ્રયાસ કરો.',
        },

        diagram_role: {
            owner: 'માલિક',
            editor: 'સંપાદક',
            viewer: 'દર્શક',
        },

        editor_role: {
            view_only: 'ફક્ત જુઓ',
        },

        open_diagram_dialog: {
            title: 'ડાયાગ્રામ ખોલો',
            description: 'નીચેની યાદીમાંથી ખોલવા માટે ડાયાગ્રામ પસંદ કરો.',
            tabs: {
                device: 'આ ઉપકરણ પર',
                online: 'ઓનલાઇન',
            },
            local_storage_indicator: {
                description: 'આ ડાયાગ્રામ ફક્ત આ બ્રાઉઝરમાં સંગ્રહિત છે.',
            },
            empty: {
                device: 'આ ઉપકરણ પર કોઈ ડાયાગ્રામ નથી.',
                online: 'કોઈ ઓનલાઇન ડાયાગ્રામ નથી.',
                online_role_filter: 'આ ભૂમિકા માટે કોઈ ઓનલાઇન ડાયાગ્રામ નથી.',
            },
            role_filter: {
                all: 'બધી ભૂમિકાઓ',
                popover_title: 'ભૂમિકા દ્વારા ફિલ્ટર',
                filter_button_aria: 'ભૂમિકા ફિલ્ટર ખોલો',
                clear: 'ફિલ્ટર સાફ કરો',
            },
            guest_online_disabled:
                'તમારા ઓનલાઇન ડાયાગ્રામ ઍક્સેસ કરવા સાઇન ઇન કરો.',
            table_columns: {
                database: 'ડેટાબેસ',
                name: 'ડાયાગ્રામ',
                role: 'ભૂમિકા',
                created_at: 'બનાવ્યું',
                last_modified: 'બદલાયું',
                tables_count: 'ટેબલ',
                actions: 'ક્રિયાઓ',
            },
            cancel: 'રદ કરો',
            open: 'ખોલો',
            new_diagram: 'નવું ડાયાગ્રામ',
            put_online: {
                label: 'ઓનલાઇન મૂકો',
                copy: 'કૉપિ',
                move: 'ખસેડો',
                sign_in_required: 'આ ડાયાગ્રામ ઓનલાઇન મૂકવા સાઇન ઇન કરો',
            },
            errors: {
                put_online_failed: 'ડાયાગ્રામ ઓનલાઇન મૂકી શકાયું નહીં.',
                duplicate_failed: 'ડાયાગ્રામની નકલ થઈ શકી નહીં.',
                copy_to_device_failed:
                    'ડાયાગ્રામ આ ઉપકરણ પર કૉપિ થઈ શક્યો નહીં.',
            },
            diagram_actions: {
                open: 'ખોલો',
                duplicate: 'નકલ',
                copy_to_device: 'આ ઉપકરણ પર કૉપિ કરો',
                delete: 'કાઢી નાખો',
            },
        },

        export_wizard: {
            filter: {
                back: 'પાછા',
                mode: {
                    none: 'ફિલ્ટર નહીં',
                    current: 'વર્તમાન ફિલ્ટર',
                    custom: 'કસ્ટમ ફિલ્ટર',
                    saved: 'સાચવેલો ફિલ્ટર',
                },
                trigger: {
                    none: 'નિકાસ ફિલ્ટર',
                    current: 'સંપાદકનો વર્તમાન ફિલ્ટર',
                    custom: 'કસ્ટમ નિકાસ ફિલ્ટર',
                    saved: 'સાચવેલો ફિલ્ટર: {{name}}',
                    saved_missing: 'સાચવેલો ફિલ્ટર ઉપલબ્ધ નથી',
                },
                custom: {
                    use_draft: 'આ કસ્ટમ ફિલ્ટર વાપરો',
                },
                saved: {
                    search_placeholder: 'ફિલ્ટર શોધો…',
                    search_aria: 'સાચવેલા ફિલ્ટર શોધો',
                    empty: 'હજી સુધી કોઈ સાચવેલો ફિલ્ટર નથી.',
                    invalid: 'આ સાચવેલો ફિલ્ટર આ આકૃતિ માટે અમાન્ય છે.',
                },
                block: {
                    custom_inactive:
                        'સંપૂર્ણ શરત ઉમેરો અથવા બીજી ફિલ્ટર પદ્ધતિ પસંદ કરો.',
                    current_inactive:
                        'સંપાદક ફિલ્ટર ખાલી છે. બીજો નિકાસ ફિલ્ટર પસંદ કરો.',
                    saved_missing: 'આ સાચવેલો ફિલ્ટર હવે ઉપલબ્ધ નથી.',
                    saved_invalid: 'આ સાચવેલો ફિલ્ટર લાગુ કરી શકાતો નથી.',
                    too_complex: 'આ ફિલ્ટર નિકાસ માટે ખૂબ જટિલ છે.',
                    invalid_references:
                        'આ ફિલ્ટર આકૃતિમાં ખૂટતી વસ્તુઓનો સંદર્ભ આપે છે.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        'આ નિકાસમાંથી {{count}} CHECK બંધન બાકાત રાખવામાં આવ્યું',
                    trigger_aria_other:
                        'આ નિકાસમાંથી {{count}} CHECK બંધનો બાકાત રાખવામાં આવ્યા',
                },
                tooltip: {
                    title_one: '{{count}} CHECK બંધન બાકાત રાખવામાં આવ્યું',
                    title_other: '{{count}} CHECK બંધનો બાકાત રાખવામાં આવ્યા',
                    excluded_field_one:
                        'આ બંધન ફિલ્ટર દ્વારા બાકાત રાખેલ ક્ષેત્રનો ઉપયોગ કરે છે.',
                    excluded_field_other:
                        'આ બંધનો ફિલ્ટર દ્વારા બાકાત રાખેલા ક્ષેત્રોનો ઉપયોગ કરે છે.',
                    unverified_one:
                        'આ બંધનમાં ઉપયોગમાં લેવાયેલા ક્ષેત્રો નિશ્ચિતપણે ઓળખી શકાયા નહીં.',
                    unverified_other:
                        'આ બંધનોમાં ઉપયોગમાં લેવાયેલા ક્ષેત્રો નિશ્ચિતપણે ઓળખી શકાયા નહીં.',
                    invalid_expression_one: 'આ બંધનની માન્યતા તપાસી શકાઈ નહીં.',
                    invalid_expression_other:
                        'આ બંધનોની માન્યતા તપાસી શકાઈ નહીં.',
                    local_policy:
                        'આંશિક ટેબલ નિકાસ માટે સ્થાનિક આકૃતિઓ પર CHECK વિશ્લેષણ ઉપલબ્ધ નથી.',
                    service_unavailable:
                        'વિશ્લેષણ સેવા અસ્થાયી રૂપે અનુપલબ્ધ છે. ચકાસાયેલ ન હોય તેવા બંધનો સાવચેતીથી બાકાત રાખવામાં આવ્યા.',
                    unsupported_dialect:
                        'આ ડેટાબેસ બોલી માટે CHECK વિશ્લેષણ સમર્થિત નથી.',
                    resource_limit:
                        'આકૃતિ વિશ્લેષણ માટે ખૂબ મોટી હતી. ચકાસાયેલ ન હોય તેવા બંધનો બાકાત રાખવામાં આવ્યા.',
                    show_details: 'વિગતો માટે ક્લિક કરો.',
                },
                popover: {
                    title_one: 'બાકાત CHECK બંધન ({{count}})',
                    title_other: 'બાકાત CHECK બંધનો ({{count}})',
                    close_aria: 'CHECK બાકાત વિગતો બંધ કરો',
                },
                detail: {
                    excluded_field_one:
                        'ફિલ્ટર દ્વારા બાકાત ક્ષેત્ર: {{field}}',
                    excluded_fields_other:
                        'ફિલ્ટર દ્વારા બાકાત ક્ષેત્રો: {{fields}}',
                    excluded_field_unknown:
                        'આ બંધન ફિલ્ટર દ્વારા બાકાત રાખેલા ક્ષેત્રોનો ઉપયોગ કરે છે.',
                    unverified: 'આ બંધનની નિર્ભરતાઓ નક્કી કરી શકાઈ નહીં.',
                    invalid_expression: 'આ બંધનની માન્યતા તપાસી શકાઈ નહીં.',
                    unsupported_dialect:
                        'આ ડેટાબેસ બોલી માટે CHECK વિશ્લેષણ સમર્થિત નથી.',
                    analysis_unavailable:
                        'આ નિકાસ માટે આ બંધનની ચકાસણી થઈ શકી નહીં.',
                    resource_limit:
                        'આકૃતિએ વિશ્લેષણ મર્યાદા ઓળંગી હોવાથી આ બંધનનું વિશ્લેષણ થઈ શક્યું નહીં.',
                },
            },
            title: 'નિકાસ',
            description:
                'તમારું ડાયાગ્રામ નિકાસ કરવા માટે એક ફોર્મેટ પસંદ કરો.',
            back: 'પાછા',
            export: 'નિકાસ',
            generated_files: {
                close_preview: 'પૂર્વાવલોકન બંધ કરો',
                close_preview_aria: 'ફાઇલ પૂર્વાવલોકન બંધ કરો',
            },
            sql: {
                target_step: {
                    title: 'SQL એક્સપોર્ટ',
                    description:
                        'તમારા {{database}} ડાયાગ્રામ માટે ટાર્ગેટ ડેટાબેસ પસંદ કરો.',
                    source_label: 'સોર્સ ડેટાબેસ: {{database}}',
                    same_dialect_description:
                        '{{database}} DDL તરીકે એક્સપોર્ટ',
                    cross_dialect_description:
                        '{{source}} થી {{target}} માં રૂપાંતર',
                },
                unsupported_source: {
                    title: '{{database}} માટે SQL એક્સપોર્ટ ઉપલબ્ધ નથી',
                    description:
                        'FoxalDB માં આ ડેટાબેસ પ્રકાર માટે નિશ્ચિત SQL એક્સપોર્ટ સપોર્ટેડ નથી.',
                },
                preview_step: {
                    title: 'SQL પ્રિવ્યૂ',
                    description: 'જનરેટ થયેલ {{database}} સ્ક્રિપ્ટ તપાસો.',
                    target_label: 'ટાર્ગેટ: {{database}}',
                    generating: '{{database}} SQL જનરેટ થઈ રહ્યું છે...',
                    download: 'SQL ડાઉનલોડ',
                    error: 'SQL જનરેટ કરી શકાયું નહીં. ફરી પ્રયાસ કરો.',
                    empty: 'વર્તમાન ડાયાગ્રામ માટે કોઈ SQL જનરેટ થયું નથી.',
                },
            },
            sections: {
                database: 'ડેટાબેસ',
                framework: 'ફ્રેમવર્ક',
                portable: 'સ્કીમા',
                visual: 'વિઝ્યુઅલ',
            },
            targets: {
                unsupported_framework:
                    '{{framework}} નિકાસ ડાયાગ્રામના ડેટાબેઝ મેનેજમેન્ટ સિસ્ટમ સાથે અસંગત છે',
                sql: {
                    title: 'SQL',
                    description: 'વર્તમાન ડાયાગ્રામ માટે ડેટાબેસ DDL સ્ક્રિપ્ટ',
                    description_generic: 'ડેટાબેસ DDL સ્ક્રિપ્ટ',
                },
                dbml: {
                    title: 'DBML',
                    description: 'પોર્ટેબલ DBML સ્કીમા ફાઇલ',
                    coming_soon:
                        'ફાઇલ નિકાસ ટૂંક સમયમાં. સાઇડ પેનલમાં DBML જુઓ અને કૉપી કરો.',
                },
                framework: {
                    coming_soon: 'ભવિષ્યના નિકાસ માઇલસ્ટોન માટે યોજના બનાવેલી.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'પોર્ટેબલ FoxalDB ડાયાગ્રામ ફાઇલ',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel માઇગ્રેશન ZIP આર્કાઇવ',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma સ્કીમા નિકાસ',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core નિકાસ',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails સ્કીમા નિકાસ',
                },
                django: {
                    title: 'Django',
                    description: 'Django 6.1 તરત એકીકૃત થઈ શકે તેવી એપ નિકાસ',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 સ્કીમા પેકેજ નિકાસ',
                },
                png: {
                    title: 'PNG',
                    description: 'રાસ્ટર છબી',
                },
                jpg: {
                    title: 'JPG',
                    description: 'રાસ્ટર છબી',
                },
                svg: {
                    title: 'SVG',
                    description: 'ડાયાગ્રામનો SVG સ્નેપશોટ',
                },
            },
            dbml: {
                preview_step: {
                    description: 'જનરેટ થયેલ DBML સ્કીમા તપાસો.',
                    generating: 'DBML જનરેટ થઈ રહ્યું છે...',
                    download: 'DBML ડાઉનલોડ',
                    error: 'DBML જનરેટ કરી શકાયું નહીં. ફરી પ્રયાસ કરો.',
                    empty: 'વર્તમાન ડાયાગ્રામ માટે કોઈ DBML જનરેટ થયું નથી.',
                },
            },
            json: {
                download_step: {
                    description: 'આ ડાયાગ્રામની પોર્ટેબલ નકલ નિકાસ કરો.',
                    explanation:
                        'સંપૂર્ણ ડાયાગ્રામ નિકાસ થાય છે. આ ફાઇલ આયાત કરવાથી નવું ડાયાગ્રામ બને છે; વર્તમાન ડાયાગ્રામ ઓવરરાઇટ થતું નથી.',
                    filename_label: 'ફાઇલનું નામ: {{filename}}',
                    download: 'JSON ડાઉનલોડ',
                    loading: 'JSON પૂર્વાવલોકન લોડ થઈ રહ્યું છે...',
                    empty: 'વર્તમાન એક્સપોર્ટ ફિલ્ટર સાથે કોઈ ટેબલ અથવા વ્યૂ મેળ ખાતું નથી.',
                },
            },
            visual: {
                preview: {
                    title: 'પૂર્વાવલોકન',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'વર્તમાન એક્સપોર્ટ ફિલ્ટર સાથે કોઈ ટેબલ અથવા વ્યૂ મેળ ખાતું નથી.',
                },
                options_step: {
                    description:
                        'આ {{format}} છબી કેવી રીતે નિકાસ કરવી તે પસંદ કરો.',
                    explanation:
                        'લાઇવ પૂર્વાવલોકન સાથે ફિલ્ટર કરેલ ડાયાગ્રામની છબી નિકાસ કરો.',
                    show_views: 'વ્યૂ બતાવો',
                    show_views_description:
                        'એક્સપોર્ટ ફિલ્ટર પાસ થતા ડેટાબેસ વ્યૂ શામેલ કરો.',
                    show_areas: 'વિસ્તારો બતાવો',
                    show_areas_description:
                        'જૂથબદ્ધ ટેબલની આસપાસ વિસ્તાર ફ્રેમ દોરો. વિસ્તાર છુપાવવાથી ટેબલ ખસતી નથી.',
                    show_notes: 'નોંધો બતાવો',
                    show_notes_description:
                        'નિકાસ કરેલ છબી પર ડાયાગ્રામ નોંધો શામેલ કરો.',

                    filename_label: 'ફાઇલનું નામ: {{filename}}',
                    extent_label: 'નિકાસ વિસ્તાર',
                    extent_diagram: 'સંપૂર્ણ ડાયાગ્રામ',
                    extent_diagram_description:
                        'વર્તમાન વ્યૂની બહારના ટેબલ સહિત હાલમાં રેન્ડર થયેલ આખો ડાયાગ્રામ સમાવો.',
                    extent_viewport: 'વર્તમાન વ્યૂ',
                    extent_viewport_description:
                        'કેનવાસ પર હાલમાં દેખાતું હોય તે જ નિકાસ કરો.',
                    scale_label: 'સ્કેલ',
                    scale_description:
                        'એક્સપોર્ટ રિઝોલ્યુશન ગુણાકાર કરો.\n2x પિક્સેલમાં પહોળાઈ અને ઊંચાઈ બમણી કરે છે.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'પૃષ્ઠભૂમિ પેટર્ન સમાવો',
                    pattern_description:
                        'પૃષ્ઠભૂમિમાં હળવી ગ્રિડ પેટર્ન ઉમેરો.',
                    transparent: 'પારદર્શક પૃષ્ઠભૂમિ',
                    transparent_description:
                        'ઘન પૃષ્ઠભૂમિ રંગ વગર PNG નિકાસ કરો.',
                    svg_limitation:
                        'આ SVG બ્રાઉઝર માટે ડાયાગ્રામનો સ્નેપશોટ છે,\nસંપૂર્ણ રીતે સંપાદનયોગ્ય વેક્ટર ફાઇલ નથી.',
                    svg_limitation_aria: 'SVG નિકાસ મર્યાદાઓ વિશે',
                    export: 'નિકાસ',
                    generating: 'છબી બનાવી રહ્યા છીએ...',
                    error: 'છબી નિકાસ થઈ શકી નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
                    error_canvas: 'નિકાસ કરવા માટે ડાયાગ્રામ કેનવાસ મળ્યો નથી.',
                    error_too_large:
                        'આ ડાયાગ્રામ {{scale}} પર નિકાસ કરવા માટે ખૂબ મોટો છે. સ્કેલ ઘટાડો અથવા વર્તમાન વ્યૂ નિકાસ કરો.',
                    error_empty: 'કેનવાસ પર નિકાસ કરવા માટે કંઈ નથી.',
                },
            },
            prisma: {
                unsupported_database:
                    'વર્તમાન ડેટાબેઝ પ્રકાર માટે Prisma નિકાસ ઉપલબ્ધ નથી.',
                version_step: {
                    title: 'Prisma સંસ્કરણ',
                    description:
                        'તમારી schema.prisma નિકાસ માટે Prisma મુખ્ય સંસ્કરણ પસંદ કરો.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'ભલામણ કરેલ',
                    prisma_6: 'Prisma 6',
                    continue: 'ચાલુ રાખો',
                },
                preview_step: {
                    description: 'બનાવેલ Prisma સ્કીમા સમીક્ષા કરો.',
                    generating: 'Prisma સ્કીમા બનાવી રહ્યા છીએ...',
                    download: 'schema.prisma ડાઉનલોડ કરો',
                    generation_error:
                        'Prisma સ્કીમા બનાવી શકાઈ નહીં. ફરી પ્રયાસ કરો.',
                    empty: 'વર્તમાન ડાયાગ્રામ માટે કોઈ Prisma સ્કીમા બનાવાઈ નહીં.',
                    limitations: 'મર્યાદાઓ',
                    errors: {
                        unsupported_database:
                            'આ ડેટાબેઝ પ્રકાર માટે Prisma નિકાસ સમર્થિત નથી.',
                        empty_diagram:
                            'ડાયાગ્રામમાં નિકાસ કરવા યોગ્ય કોઈ ટેબલ નથી.',
                        invalid_primary_key:
                            'એક ટેબલની પ્રાથમિક કી કોન્ફિગરેશન અમાન્ય છે.',
                        unsupported_structural_field:
                            'પ્રાથમિક અથવા વિદેશી કી unsupported ફીલ્ડ પ્રકાર વાપરે છે.',
                        invalid_enum: 'enum વ્યાખ્યા નિકાસ કરી શકાઈ નહીં.',
                    },
                    notes: {
                        view_skipped:
                            'ડેટાબેઝ વ્યૂ Prisma સ્કીમામાં નિકાસ થતા નથી.',
                        schema_namespace_unsupported:
                            'આ નિકાસમાં ટેબલ સ્કીમા/નેમસ્પેસ મેપ થતા નથી.',
                        unsupported_field_omitted:
                            'કેટલાક unsupported ફીલ્ડ છોડી દેવાયા.',
                        unsupported_default_omitted:
                            'કેટલાક unsupported ડિફોલ્ટ મૂલ્યો છોડી દેવાયા.',
                        unsupported_index_omitted:
                            'કેટલાક ઇન્ડેક્સ છોડી દેવાયા.',
                        relation_skipped: 'એક સંબંધ નિકાસ કરી શકાયો નહીં.',
                        relation_degraded:
                            'એક સંબંધ ઓછી ચોકસાઈ સાથે નિકાસ થયો.',
                        composite_fk_unsupported:
                            'સંયુક્ત વિદેશી કી સમર્થિત નથી.',
                        many_to_many_label_only:
                            'જોડાણ ટેબલ વિનાના અન્ય-થી-અન્ય સંબંધો ફક્ત લેબલ તરીકે નિકાસ થાય છે.',
                        set_null_omitted:
                            'અસમર્થિત સ્થાનોમાં ON DELETE SET NULL છોડી દેવાયું.',
                        enum_skipped: 'enum નિકાસ કરી શકાયો નહીં.',
                        composite_type_skipped:
                            'સંયુક્ત પ્રકાર નિકાસ કરી શકાયો નહીં.',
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
                    'વર્તમાન ડેટાબેઝ પ્રકાર માટે EF Core નિકાસ ઉપલબ્ધ નથી.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'આ EF Core એક્સપોર્ટ વિશે',
                    export_info:
                        'આ એક્સપોર્ટ EF Core 10 (.NET 10) મોડેલ પ્રોજેક્ટ બનાવે છે.\nમાઇગ્રેશન સામેલ નથી.\nએક્સપોર્ટ કરેલા પ્રોજેક્ટથી EF Core CLI વડે સ્થાનિક રીતે બનાવો.',
                    explanation:
                        'EF Core 10 (.NET 10) મોડલ પ્રોજેક્ટ નિકાસ કરો. ડેટાબેઝ પ્રદાતા વર્તમાન આકૃતિમાંથી નક્કી થાય છે. માઇગ્રેશન બનતાં નથી; નિકાસ કરેલા પ્રોજેક્ટમાંથી તમે તેને સ્થાનિક રીતે બનાવી શકો છો.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'પ્રદાતા: {{provider}}',
                    migrations_not_generated:
                        'આ નિકાસમાં માઇગ્રેશન શામેલ નથી. EF Core CLI વડે સ્થાનિક રીતે માઇગ્રેશન બનાવવા માટે બનાવેલ પ્રોજેક્ટ વાપરો.',
                    namespace: 'નેમસ્પેસ',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'બનાવેલ પ્રોજેક્ટનું મૂળ C# નેમસ્પેસ.\nસર્વર આકૃતિના નામમાંથી પસંદ કરે તે માટે ખાલી રાખો.',
                    namespace_help_aria: 'નેઇમસ્પેસ મદદ',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext વર્ગનું નામ.\nAppDbContext વાપરવા માટે ખાલી રાખો.',
                    db_context_help_aria: 'DbContext મદદ',
                    export: 'નિકાસ કરો',
                    generating: 'EF Core પ્રોજેક્ટ બની રહ્યો છે...',
                    error_rate_limited:
                        'ઘણી બધી નિકાસ વિનંતીઓ. કૃપા કરીને થોડી રાહ જોઈને ફરી પ્રયાસ કરો.',
                    error_unexpected:
                        'EF Core પ્રોજેક્ટ નિકાસ થઈ શક્યો નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
                    error_semantic: 'EF Core પ્રોજેક્ટ બની શક્યો નહીં.',
                    error_unauthenticated:
                        'EF Core પ્રોજેક્ટ નિકાસ કરવા માટે તમારે સાઇન ઇન હોવું જરૂરી છે.',

                    errors: {
                        empty_diagram:
                            'ડાયાગ્રામમાં નિકાસ કરવા યોગ્ય કોઈ ટેબલ નથી.',
                    },
                },
                result_step: {
                    description: 'જનરેટ થયેલ EF Core પ્રોજેક્ટની સમીક્ષા કરો.',
                    success: 'EF Core પ્રોજેક્ટ બની ગયો.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'પ્રદાતા: {{provider}}',
                    generated_files: 'બનાવેલી ફાઇલો ({{count}})',
                    notes: 'નોંધો',
                    download_zip: 'ZIP ડાઉનલોડ કરો',
                    error_unsafe_path:
                        'નિકાસમાં અસુરક્ષિત ફાઇલ પાથ છે અને તે ડાઉનલોડ થયો નથી.',
                    error_empty_files: 'નિકાસમાં કોઈ ફાઇલ નહોતી.',
                },
            },
            rails: {
                unsupported_database:
                    'વર્તમાન ડેટાબેઝ પ્રકાર માટે Rails નિકાસ ઉપલબ્ધ નથી.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'આ Rails એક્સપોર્ટ વિશે',
                    export_info:
                        'આ નિકાસ Rails 8.1 માટે વર્તમાન સ્કીમાનો આધાર છે, પુનઃનિર્મિત માઇગ્રેશન ઇતિહાસ નથી. જનરેટ થયેલ README મુજબ તેને નવી અથવા હાલની Rails એપ પર લાગુ કરો.',
                    explanation:
                        'આ નિકાસ Rails 8.1 માટે વર્તમાન સ્કીમાનો આધાર છે, પુનઃનિર્મિત માઇગ્રેશન ઇતિહાસ નથી. જનરેટ થયેલ README મુજબ તેને નવી અથવા હાલની Rails એપ પર લાગુ કરો.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'પ્રદાતા: {{provider}}',
                    generating: 'Rails પેકેજ જનરેટ થઈ રહ્યું છે...',
                    success: 'Rails 8.1 પેકેજ જનરેટ થયું.',
                    generated_files: 'જનરેટ થયેલી ફાઇલો ({{count}})',
                    notes_heading: 'નોંધો',
                    notes: railsExportNoteMessages,
                    download_zip: 'ZIP ડાઉનલોડ કરો',
                    retry: 'ફરી પ્રયાસ કરો',
                    error_semantic: 'Rails પેકેજ જનરેટ કરી શકાયું નહીં.',
                    error_unauthenticated:
                        'Rails પેકેજ નિકાસ કરવા માટે સાઇન ઇન કરવું જરૂરી છે.',
                    error_invalid_request:
                        'ડાયાગ્રામ નિકાસ કરી શકાયો નહીં. તે અમાન્ય અથવા ખૂબ મોટો હોઈ શકે છે.',
                    error_rate_limited:
                        'ખૂબ વધુ નિકાસ વિનંતીઓ. કૃપા કરીને થોડી રાહ જોઈને ફરી પ્રયાસ કરો.',
                    error_unexpected:
                        'Rails પેકેજ નિકાસ કરી શકાયું નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
                    error_unsafe_path:
                        'નિકાસમાં અસુરક્ષિત ફાઇલ પાથ છે તેથી તે ડાઉનલોડ થયું નહીં.',
                    error_empty_files: 'નિકાસમાં કોઈ ફાઇલ નહોતી.',
                    error_invalid_package:
                        'જનરેટ થયેલ પેકેજ અમાન્ય છે તેથી તે ડાઉનલોડ થયું નહીં.',

                    errors: {
                        empty_diagram:
                            'ડાયાગ્રામમાં નિકાસ કરવા યોગ્ય કોઈ ટેબલ નથી.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django નિકાસ હાલમાં PostgreSQL, MySQL, MariaDB અને SQLiteને સપોર્ટ કરે છે.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'આ Django એક્સપોર્ટ વિશે',
                    export_info:
                        'આ નિકાસ તરત એકીકૃત થઈ શકે તેવી Django એપ (`foxaldb_models`) છે. 0001_initial.py વર્તમાન schemaની પ્રારંભિક migration છે, પુનર્નિર્મિત Django migration history નથી. Django 6.1.3 સામે runtime validation SQLite, PostgreSQL, MySQL અને MariaDB આવરી લે છે.',
                    explanation:
                        'આ નિકાસ તરત એકીકૃત થઈ શકે તેવી Django એપ (`foxaldb_models`) છે. 0001_initial.py વર્તમાન schemaની પ્રારંભિક migration છે, પુનર્નિર્મિત Django migration history નથી. Django 6.1.3 સામે runtime validation SQLite, PostgreSQL, MySQL અને MariaDB આવરી લે છે.',
                    django_version: 'Django {{version}}',
                    provider_label: 'પ્રદાતા: {{provider}}',
                    package_type:
                        'પેકેજ: તરત એકીકૃત થઈ શકે તેવી Django એપ (`foxaldb_models`)',
                    generating: 'Django પેકેજ જનરેટ થઈ રહ્યું છે…',
                    success: 'Django 6.1 પેકેજ જનરેટ થયું.',
                    generated_files: 'જનરેટ થયેલ ફાઇલો ({{count}})',
                    notes_heading: 'નોંધો',
                    warnings_heading: 'ચેતવણીઓ ({{count}})',
                    adaptations_heading_one: 'તકનીકી અનુકૂલન',
                    adaptations_heading_other: 'તકનીકી અનુકૂલનો ({{count}})',
                    path_label: 'પથ: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'ZIP ડાઉનલોડ કરો',
                    retry: 'ફરી પ્રયાસ કરો',
                    error_semantic: 'Django પેકેજ જનરેટ થઈ શક્યું નહીં.',
                    error_unauthenticated:
                        'Django પેકેજ નિકાસ કરવા સાઇન ઇન કરવું જરૂરી છે.',
                    error_invalid_request:
                        'ડાયાગ્રામ નિકાસ થઈ શક્યું નહીં. તે અમાન્ય અથવા ખૂબ મોટું હોઈ શકે છે.',
                    error_rate_limited:
                        'ઘણા બધા નિકાસ અનુરોધ. થોડી રાહ જુઓ અને ફરી પ્રયાસ કરો.',
                    error_unexpected:
                        'સર્વર પર Django નિકાસ નિષ્ફળ થયું. કૃપા કરીને ફરી પ્રયાસ કરો.',
                    error_network:
                        'સર્વર સુધી પહોંચી શકાયું નહીં. તમારું કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.',
                    error_unsafe_path:
                        'નિકાસમાં અસુરક્ષિત ફાઇલ path છે અને ડાઉનલોડ થયું નહીં.',
                    error_empty_files: 'નિકાસમાં કોઈ ફાઇલ શામેલ નહોતી.',
                    error_invalid_package:
                        'જનરેટ થયેલ પેકેજ અમાન્ય છે તેથી ડાઉનલોડ થયું નહીં.',
                    errors: {
                        unsupported_database:
                            'આ ડેટાબેઝ પ્રકાર માટે Django નિકાસ ઉપલબ્ધ નથી.',
                        empty_diagram: 'ડાયાગ્રામમાં નિકાસ યોગ્ય ટેબલ નથી.',
                        unsupported_structural_field:
                            '«{{path}}» પર primary-key field Djangoમાં represent થઈ શકતું નથી.',
                        mysql_catalog_collision:
                            '«{{path}}» માટે catalog દૂર કર્યા પછી MySQL catalogs collide થાય છે.',
                        mariadb_catalog_collision:
                            '«{{path}}» માટે catalog દૂર કર્યા પછી MariaDB catalogs collide થાય છે.',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle નિકાસ હાલમાં PostgreSQL, MySQL, MariaDB અને SQLiteને સમર્થન આપે છે.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'આ Drizzle એક્સપોર્ટ વિશે',
                    export_info:
                        'આ નિકાસ Drizzle સ્કીમા પેકેજ છે. schema.ts સત્યનો સ્ત્રોત છે. drizzle.config.ts ક્રેડેન્શિયલ-મુક્ત છે (માત્ર dialect, સ્કીમા પથ અને આઉટપુટ ડિરેક્ટરી). SQL માઇગ્રેશન ઇતિહાસ પુનઃનિર્મિત થતો નથી. drizzle-kit રનટાઇમ ચકાસણી SQLite, PostgreSQL, MySQL અને MariaDB આવરી લે છે.',
                    explanation:
                        'આ નિકાસ Drizzle સ્કીમા પેકેજ છે. schema.ts સત્યનો સ્ત્રોત છે. drizzle.config.ts ક્રેડેન્શિયલ-મુક્ત છે (માત્ર dialect, સ્કીમા પથ અને આઉટપુટ ડિરેક્ટરી). SQL માઇગ્રેશન ઇતિહાસ પુનઃનિર્મિત થતો નથી. drizzle-kit રનટાઇમ ચકાસણી SQLite, PostgreSQL, MySQL અને MariaDB આવરી લે છે.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'પ્રદાતા: {{provider}}',
                    package_type:
                        'પેકેજ: Drizzle સ્કીમા (schema.ts + drizzle.config.ts)',
                    generating: 'Drizzle પેકેજ જનરેટ થઈ રહ્યું છે…',
                    success: 'Drizzle પેકેજ જનરેટ થયું.',
                    generated_files: 'જનરેટ થયેલ ફાઇલો ({{count}})',
                    notes_heading: 'નોંધો',
                    warnings_heading: 'ચેતવણીઓ ({{count}})',
                    adaptations_heading_one: 'તકનીકી અનુકૂલન',
                    adaptations_heading_other: 'તકનીકી અનુકૂલનો ({{count}})',
                    path_label: 'પથ: {{path}}',
                    unknown_note:
                        'વધારાની નિકાસ નોંધ પરત આવી અને તેને સ્થાનિકીકરણ કરી શકાઈ નહીં.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'ZIP ડાઉનલોડ કરો',
                    retry: 'ફરી પ્રયાસ કરો',
                    error_semantic: 'Drizzle પેકેજ જનરેટ થઈ શક્યું નહીં.',
                    error_unauthenticated:
                        'Drizzle પેકેજ નિકાસ કરવા સાઇન ઇન કરવું જરૂરી છે.',
                    error_invalid_request:
                        'ડાયાગ્રામ નિકાસ થઈ શક્યો નહીં. તે અમાન્ય અથવા ખૂબ મોટો હોઈ શકે.',
                    error_rate_limited:
                        'ઘણી નિકાસ વિનંતીઓ. થોડી રાહ જુઓ અને ફરી પ્રયાસ કરો.',
                    error_unexpected:
                        'સર્વર પર Drizzle નિકાસ નિષ્ફળ થઈ. કૃપા કરી ફરી પ્રયાસ કરો.',
                    error_network:
                        'સર્વર સુધી પહોંચી શકાયું નહીં. કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.',
                    error_unsafe_path:
                        'નિકાસમાં અસુરક્ષિત ફાઇલ પથ છે અને ડાઉનલોડ થયું નહીં.',
                    error_empty_files: 'નિકાસમાં કોઈ ફાઇલ નહોતી.',
                    error_invalid_package:
                        'જનરેટ થયેલ પેકેજ અમાન્ય છે અને ડાઉનલોડ થયું નહીં.',
                    errors: {
                        unsupported_database:
                            'આ ડેટાબેઝ પ્રકાર માટે Drizzle નિકાસ ઉપલબ્ધ નથી.',
                        empty_diagram: 'ડાયાગ્રામમાં નિકાસ યોગ્ય ટેબલ નથી.',
                        unsupported_structural_field:
                            '«{{path}}» પર પ્રાથમિક-કી અથવા માળખાકીય ફીલ્ડને Drizzleમાં રજૂ કરી શકાતું નથી.',
                        mysql_catalog_collision:
                            'ઘણા MySQL catalogમાં એક જ ભૌતિક ટેબલ «{{path}}» છે અને તેમને એક Drizzle MySQL સ્કીમામાં સુરક્ષિત રીતે સપાટ કરી શકાતા નથી.',
                        mariadb_catalog_collision:
                            'ઘણા MariaDB catalogમાં એક જ ભૌતિક ટેબલ «{{path}}» છે અને તેમને એક Drizzle MariaDB સ્કીમામાં સુરક્ષિત રીતે સપાટ કરી શકાતા નથી.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Laravel માઇગ્રેશન કેવી રીતે નિકાસ કરવી તે પસંદ કરો.',
                    explanation:
                        'વર્તમાન ડાયાગ્રામમાંથી Laravel માઇગ્રેશન ફાઇલોની ZIP બનાવો.',
                    filename_label: 'ફાઇલનું નામ: {{filename}}',
                    laravel_version: 'Laravel સંસ્કરણ',
                    version_recommended: 'ભલામણ કરેલ',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy સંસ્કરણ',
                    legacy_warning_description:
                        'આ Laravel સંસ્કરણ હવે સુરક્ષા સુધારા મેળવતું નથી. માઇગ્રેશનની રચના તપાસવામાં આવે છે, પરંતુ આ સંસ્કરણ પર તેનું અમલીકરણ હવે આપમેળે ચકાસવામાં આવતું નથી.',
                    include_indexes: 'ટેબલ ઇન્ડેક્સ શામેલ કરો',
                    include_indexes_description:
                        'સ્પષ્ટ ટેબલ ઇન્ડેક્સ વ્યાખ્યાઓ નિકાસ કરો.\nફીલ્ડ-સ્તરની યુનિક અવરોધો હંમેશાં શામેલ રહે છે.',
                    include_foreign_keys: 'વિદેશી કીઓ શામેલ કરો',
                    include_foreign_keys_description:
                        'વિદેશી કીઓ માટે અલગ માઇગ્રેશન ફાઇલો નિકાસ કરો.',
                    export: 'નિકાસ કરો',
                    generating: 'Laravel માઇગ્રેશન બની રહ્યાં છે...',
                    error: 'Laravel માઇગ્રેશન નિકાસ થઈ શક્યાં નહીં. ફરી પ્રયાસ કરો.',
                    error_unauthenticated:
                        'Laravel માઇગ્રેશન નિકાસ કરવા સાઇન ઇન જરૂરી છે.',
                    error_forbidden: 'આ ડાયાગ્રામ નિકાસ કરવાની પરવાનગી નથી.',
                    error_not_found: 'આ ડાયાગ્રામ મળ્યો નથી.',
                    error_empty: 'આ ડાયાગ્રામમાં નિકાસયોગ્ય ટેબલ નથી.',
                    error_invalid:
                        'ડાયાગ્રામ નિકાસ થઈ શક્યો નહીં. સ્કીમા તપાસીને ફરી પ્રયાસ કરો.',
                    error_network:
                        'સર્વર સુધી પહોંચી શકાયું નહીં. કનેક્શન તપાસીને ફરી પ્રયાસ કરો.',
                },
            },
        },

        export_dialog: {
            title: 'નિકાસ',
            description: 'તમારું ડાયાગ્રામ નિકાસ કરવા માટે ફોર્મેટ પસંદ કરો.',
            schema_code_section: 'સ્કીમા / કોડ',
            visual_section: 'વિઝ્યુઅલ',
            sql: {
                title: 'SQL',
                description: 'વર્તમાન ડાયાગ્રામ માટે ડેટાબેસ DDL સ્ક્રિપ્ટ',
                description_generic: 'ડેટાબેસ DDL સ્ક્રિપ્ટ',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'ફાઇલ નિકાસ ટૂંક સમયમાં. સાઇડબારમાં DBML જુઓ અને કોપી કરો.',
            },
            diagram_json: {
                title: 'ડાયાગ્રામ JSON',
                description: 'પોર્ટેબલ FoxalDB ડાયાગ્રામ ફાઇલ',
            },
            laravel_migrations: {
                title: 'Laravel માઇગ્રેશન',
                description: 'Laravel માઇગ્રેશન ZIP આર્કાઇવ',
            },
            png: {
                title: 'PNG',
                description: 'રાસ્ટર છબી',
            },
            jpg: {
                title: 'JPG',
                description: 'રાસ્ટર છબી',
            },
            svg: {
                title: 'SVG',
                description: 'વેક્ટર છબી',
            },
        },

        export_sql_dialog: {
            title: 'SQL નિકાસ કરો',
            description:
                '{{databaseType}} સ્ક્રિપ્ટ માટે તમારું ડાયાગ્રામ સ્કીમા નિકાસ કરો',
            close: 'બંધ કરો',
            loading: {
                text: '{{databaseType}} માટે AI SQL બનાવી રહ્યું છે...',
                description: 'તેને 30 સેકંડ સુધીનો સમય લાગી શકે છે.',
            },
            error: {
                message:
                    'SQL સ્ક્રિપ્ટ જનરેટ કરવા દરમિયાન ભૂલ થઈ. કૃપા કરીને પછીથી ફરી પ્રયત્ન કરો.',
                description:
                    'તમારા OPENAI_TOKEN નો ઉપયોગ કરવા માટે મફત અનુભવો, મેન્યુઅલ <0>અહીં જુઓ</0>.',
            },
        },

        create_relationship_dialog: {
            title: 'સંબંધ બનાવો',
            primary_table: 'પ્રાથમિક ટેબલ',
            primary_field: 'પ્રાથમિક ફીલ્ડ',
            referenced_table: 'સંદર્ભિત ટેબલ',
            referenced_field: 'સંદર્ભિત ફીલ્ડ',
            primary_table_placeholder: 'ટેબલ પસંદ કરો',
            primary_field_placeholder: 'ફીલ્ડ પસંદ કરો',
            referenced_table_placeholder: 'ટેબલ પસંદ કરો',
            referenced_field_placeholder: 'ફીલ્ડ પસંદ કરો',
            no_tables_found: 'કોઈ ટેબલ મળી નથી',
            no_fields_found: 'કોઈ ફીલ્ડ મળી નથી',
            create: 'બનાવો',
            cancel: 'રદ કરો',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'આ સ્કીમા {{detected}} જેવી લાગે છે, પરંતુ આ ડાયાગ્રામ {{selected}} છે.',
                    description: 'ક્રોસ-ડેટાબેઝ આયાત હજુ સપોર્ટેડ નથી.',
                    cancel: 'રદ કરો',
                },
                ambiguous: {
                    description:
                        'SQL ડાયલેક્ટ આપમેળે ઓળખી શકાયો નહીં. વર્તમાન {{selected}} ડાયાગ્રામ માટે આ સ્કીમાની અર્થઘટન કેવી રીતે કરવી તેની પુષ્ટિ કરો.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'સ્કીમા પસંદ કરો',
            description:
                'વર્તમાનમાં ઘણા સ્કીમા દર્શાવવામાં આવે છે. નવું ટેબલ માટે એક પસંદ કરો.',
            cancel: 'રદ કરો',
            confirm: 'ખાતરી કરો',
        },

        update_table_schema_dialog: {
            title: 'સ્કીમા બદલો',
            description: 'ટેબલ "{{tableName}}" માટે સ્કીમા અપડેટ કરો',
            cancel: 'રદ કરો',
            confirm: 'બદલો',
        },

        create_table_schema_dialog: {
            title: 'નવું સ્કીમા બનાવો',
            description:
                'હજી સુધી કોઈ સ્કીમા અસ્તિત્વમાં નથી. તમારા ટેબલ્સ ને વ્યવસ્થિત કરવા માટે તમારું પહેલું સ્કીમા બનાવો.',
            create: 'બનાવો',
            cancel: 'રદ કરો',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'આ આલેખ ખોલી શકાયો નહીં. તમારું કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.',
                load_local_failed:
                    'આ ઉપકરણ પર આલેખ લોડ થઈ શક્યો નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
                load_remote_failed:
                    'તમારા ઑનલાઇન આલેખ લોડ થઈ શક્યા નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
                session_restore_failed:
                    'તમારું સત્ર પુનઃસ્થાપિત થઈ શક્યું નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
            },
            recovery: {
                retry: 'ફરી પ્રયાસ કરો',
            },
        },
        export_diagram_dialog: {
            title: 'ડાયાગ્રામ નિકાસ કરો',
            description: 'નિકાસ માટે ફોર્મેટ પસંદ કરો:',
            format_json: 'JSON',
            cancel: 'રદ કરો',
            export: 'નિકાસ કરો',
            error: {
                title: 'ડાયાગ્રામ નિકાસમાં ભૂલ',
                description: 'કશુક તો ખોટું થયું. કૃપા કરીને ફરી પ્રયાસ કરો.',
            },
        },

        import_diagram_dialog: {
            title: 'ડાયગ્રામ પુનઃસ્થાપિત કરો',
            description:
                'ડાયગ્રામ બેકઅપ JSON ફાઇલ અપલોડ કરો. આ નવું ડાયગ્રામ બનાવે છે; ખુલ્લા ડાયગ્રામને બદલતું અથવા મર્જ કરતું નથી.',
            cancel: 'રદ કરો',
            import: 'પુનઃસ્થાપિત કરો',
            error: {
                title: 'ડાયગ્રામ પુનઃસ્થાપિત કરી શકાયું નહીં',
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
            one_to_one: 'એકથી એક',
            one_to_many: 'એકથી ઘણા',
            many_to_one: 'ઘણા થી એક',
            many_to_many: 'ઘણાથી ઘણા',
        },

        canvas_context_menu: {
            new_table: 'નવું ટેબલ',
            new_view: 'નવું વ્યૂ',
            new_relationship: 'નવો સંબંધ',
            // TODO: Translate
            new_area: 'નવો વિસ્તાર',
            new_note: 'નવી નોંધ',
        },

        table_node_context_menu: {
            edit_table: 'ટેબલ સંપાદિત કરો',
            duplicate_table: 'ટેબલની નકલ કરો',
            delete_table: 'ટેબલ કાઢી નાખો',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'વિસ્તારમાં ખસેડો',
            no_area: 'કોઈ વિસ્તાર નહીં',
        },

        snap_to_grid_tooltip: 'ગ્રિડ પર સ્નેપ કરો (જમાવટ {{key}})',

        editing_conflict: {
            one: '{{name}} આ પણ સંપાદિત કરી રહ્યા છે.',
            two: '{{name1}} અને {{name2}} આ પણ સંપાદિત કરી રહ્યા છે.',
            many: '{{name}} અને વધુ {{count}} આ પણ સંપાદિત કરી રહ્યા છે.',
            fallback_name: 'સહયોગી',
            last_writer_wins:
                'ફેરફારો લૉક નથી. છેલ્લું સાચવેલું સંપાદન જીતે છે.',
        },

        tool_tips: {
            double_click_to_edit: 'સંપાદિત કરવા માટે ડબલ-ક્લિક કરો',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'તમારા ડેટાબેઝ ડાયાગ્રામ ડિઝાઇન કરો, જુઓ અને શેર કરો.',
                support:
                    'સીધા બ્રાઉઝરમાં શરૂ કરો, અથવા ઑનલાઇન સાચવવા અને સહયોગ કરવા સાઇન ઇન કરો.',
                guest_note:
                    'એકાઉન્ટ વગર તમારા ડાયાગ્રામ આ બ્રાઉઝરમાં જ રહે છે.',
                online_diagram: 'આ ઑનલાઇન ડાયાગ્રામ ખોલવા સાઇન ઇન કરો.',
            },
            dialog: {
                account_title: 'એકાઉન્ટ',
                login_title: 'FoxalDB માં સાઇન ઇન કરો',
                register_title: 'FoxalDB એકાઉન્ટ બનાવો',
                account_description: 'તમારા વર્તમાન સત્રનું સંચાલન કરો.',
                login_description:
                    'વધુ ડાયાગ્રામ સાચવવા અને સિંક કરવા માટે સાઇન ઇન કરો.',
                register_description:
                    'વધુ ડાયાગ્રામ સાચવવા માટે એકાઉન્ટ બનાવો.',
                checking_session: 'સત્ર તપાસી રહ્યા છીએ...',
                continue_without_account: 'એકાઉન્ટ વગર ચાલુ રાખો',
                back: 'પાછળ',
            },
            login: {
                title: 'લૉગ ઇન',
                email_label: 'ઇમેઇલ',
                password_label: 'પાસવર્ડ',
                submit: 'સાઇન ઇન',
                submitting: 'સાઇન ઇન થઈ રહ્યું છે...',
                switch_to_register: 'નોંધણી',
                forgot_password: 'પાસવર્ડ ભૂલી ગયા?',
                no_account: 'એકાઉન્ટ નથી?',
            },
            password_visibility: {
                show: 'પાસવર્ડ બતાવો',
                hide: 'પાસવર્ડ છુપાવો',
            },
            register: {
                title: 'નોંધણી',
                first_name_label: 'પ્રથમ નામ',
                last_name_label: 'અટક',
                email_label: 'ઇમેઇલ',
                password_label: 'પાસવર્ડ',
                password_confirmation_label: 'પાસવર્ડની પુષ્ટિ કરો',
                submit: 'એકાઉન્ટ બનાવો',
                submitting: 'એકાઉન્ટ બનાવી રહ્યા છીએ...',
                switch_to_login: 'લૉગ ઇન',
                already_have_account: 'પહેલેથી એકાઉન્ટ છે?',
                accept_terms:
                    'હું <terms>ઉપયોગની શરતો</terms> સ્વીકારું છું અને પુષ્ટિ કરું છું કે મેં <privacy>ગોપનીયતા નીતિ</privacy> વાંચી છે.',
                accept_terms_required:
                    'એકાઉન્ટ બનાવવા માટે ઉપયોગની શરતો સ્વીકારો.',
            },
            account: {
                signed_in_as: 'આ રૂપે સાઇન ઇન',
                logout: 'લૉગ આઉટ',
                back_to_editor: 'એડિટર પર પાછા જાઓ',
            },
            settings: {
                title: 'વપરાશકર્તા સેટિંગ્સ',
                description: 'તમારી વ્યક્તિગત માહિતી અને પાસવર્ડ અપડેટ કરો.',
                change_password_heading: 'પાસવર્ડ બદલો',
                current_password_label: 'વર્તમાન પાસવર્ડ',
                new_password_label: 'નવો પાસવર્ડ',
                password_confirmation_label: 'નવા પાસવર્ડની પુષ્ટિ કરો',
                first_name_label: 'પ્રથમ નામ',
                last_name_label: 'અટક',
                email_label: 'ઇમેઇલ સરનામું',
                email_change_password_hint:
                    'ઇમેઇલ સરનામું બદલવા વર્તમાન પાસવર્ડ દાખલ કરો. નવા સરનામાની ચકાસણી કરવી પડશે.',
                email_change_success_description:
                    'ઇમેઇલ સરનામું અપડેટ થયું. ચકાસેલ ઇમેઇલ જરૂરી હોય તેવી સુવિધાઓ પહેલાં નવું સરનામું ચકાસો.',
                submit: 'ફેરફારો સાચવો',
                submitting: 'સાચવી રહ્યા છીએ...',
                success_title: 'પ્રોફાઇલ અપડેટ થઈ',
                success_description: 'તમારી પ્રોફાઇલ સાચવવામાં આવી.',
                diagram_creation: {
                    heading: 'નવી આકૃતિઓ',
                    description:
                        'સાઇન ઇન હોય ત્યારે આકૃતિ બનાવતી વખતે FoxalDB ડિફોલ્ટ સ્થાન વાપરી શકે અથવા દર વખતે પૂછી શકે.',
                    ask_each_time: 'દર વખતે મને પૂછો',
                    prefer_device: 'ડિફોલ્ટ: આ ઉપકરણ (બ્રાઉઝર)',
                    prefer_online: 'ડિફોલ્ટ: મારું FoxalDB એકાઉન્ટ (ઓનલાઇન)',
                    saving: 'પસંદગી સાચવી રહ્યા છીએ…',
                    reset_success_title: 'પસંદગી અપડેટ થઈ',
                    reset_success_description:
                        'આગલી વખતે આકૃતિ બનાવતી વખતે ક્યાં સાચવવું તે પૂછાશે.',
                    save_error_title: 'પસંદગી સાચવી શકાઈ નહીં',
                    save_error_description:
                        'પસંદગી અપડેટ કરી શક્યાં નહીં. ફરી પ્રયાસ કરો.',
                },
                danger_zone: {
                    title: 'જોખમી વિસ્તાર',
                    description:
                        'ઍક્સેસ તરત બંધ થાય છે. ઑનલાઇન ખાતાનો ડેટા 90 દિવસ સુધી પુનઃસ્થાપિત કરી શકાય છે. ત્યારબાદ તે કાયમ માટે કાઢી નાખવામાં આવે છે.',
                    device_warning:
                        'ફક્ત આ ઉપકરણ પર સંગ્રહિત આકૃતિઓ તમે FoxalDB ખાતું બંધ કરો ત્યારે કાઢી નાખવામાં આવતી નથી.',
                    delete_account: 'ખાતું કાઢી નાખો',
                    confirm_title: 'ખાતું કાઢી નાખો',
                    confirm_description:
                        'તમારી ઍક્સેસ તરત સમાપ્ત થાય છે. આ ખાતું અને લાયક ઑનલાઇન આકૃતિઓ 90 દિવસ સુધી પુનઃસ્થાપિત કરી શકાય છે. ત્યારબાદ ખાતું કાયમ માટે કાઢી નાખવામાં આવે છે. ફક્ત આ ઉપકરણ પર સંગ્રહિત આકૃતિઓ આ બ્રાઉઝરમાં રહે છે.',
                    current_password_label: 'વર્તમાન પાસવર્ડ',
                    current_password_invalid: 'વર્તમાન પાસવર્ડ ખોટો છે.',
                    submit: 'ખાતું કાઢી નાખો',
                    submitting: 'ખાતું કાઢી નાખવામાં આવે છે...',
                    failure: 'ખાતું કાઢી શકાયું નહીં. ફરી પ્રયાસ કરો.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'આ સરનામું તાજેતરમાં કાઢી નાખેલા ખાતા સાથે સંકળાયેલું છે.',
                recoverable_until:
                    'આ ખાતું {{date}} સુધી પુનઃસ્થાપિત કરી શકાય છે.',
                restore_action: 'મારું ખાતું પુનઃસ્થાપિત કરો',
                requesting: 'મોકલાઈ રહ્યું છે...',
                instructions_sent:
                    'જો આ ખાતું પુનઃસ્થાપિત થઈ શકે, તો અમે આ ઇમેઇલ સરનામે સૂચનાઓ મોકલી છે.',
                unavailable: 'આ સરનામાથી ખાતું બનાવી શકાતું નથી.',
                request_error:
                    'પુનઃસ્થાપન સૂચનાઓ મોકલી શકાઈ નહીં. ફરી પ્રયાસ કરો.',
                page_title: 'FoxalDB — ખાતું પુનઃસ્થાપિત કરો',
                confirm_title: 'તમારું ખાતું પુનઃસ્થાપિત કરો',
                confirm_description:
                    'પુનઃસ્થાપન ખાતું ફરીથી સક્રિય કરે છે અને લાયક ઑનલાઇન આકૃતિઓ પાછી લાવે છે. ત્યારબાદ પણ તમારે સાઇન ઇન કરવું પડશે.',
                restoring: 'પુનઃસ્થાપિત થઈ રહ્યું છે...',
                restored_title: 'તમારું ખાતું પુનઃસ્થાપિત થયું છે.',
                restored_description:
                    'આગળ વધવા માટે તમારા વર્તમાન પાસવર્ડથી સાઇન ઇન કરો.',
                sign_in: 'સાઇન ઇન',
                invalid_title:
                    'આ પુનઃસ્થાપન લિંક અમાન્ય છે અથવા સમયસમાપ્ત થઈ ગઈ છે.',
                invalid_description:
                    'નોંધણી પૃષ્ઠ પરથી નવો પુનઃસ્થાપન ઇમેઇલ માંગો.',
            },
            nav: {
                sign_in: 'સાઇન ઇન',
                logout: 'લૉગ આઉટ',
                loading: '...',
                user_menu: 'એકાઉન્ટ',
                settings: 'સેટિંગ્સ',
                change_language: 'ભાષા',
            },
            pages: {
                login_title: 'FoxalDB — લૉગ ઇન',
                register_title: 'FoxalDB — નોંધણી',
                checking_session: 'સત્ર તપાસી રહ્યા છીએ…',
            },
            verify: {
                page_title: 'FoxalDB — ઇમેઇલ ચકાસો',
                title: 'તમારું ઇમેઇલ ચકાસો',
                description:
                    'FoxalDBની ઑનલાઇન સુવિધાઓ વાપરતા પહેલાં ઇમેઇલ પુષ્ટિ કરો. ફરી મોકલવા અથવા લૉગ આઉટ કરવા તમે સાઇન ઇન રહો છો.',
                email_label: 'ઇમેઇલ',
                resend: 'ઇમેઇલ ફરી મોકલો',
                sending: 'મોકલાઈ રહ્યો છે…',
                sent: 'ચકાસણી ઇમેઇલ મોકલાયો.',
                resend_failure:
                    'ચકાસણી ઇમેઇલ મોકલી શકાયો નહીં. ફરી પ્રયાસ કરો.',
                cooldown: '{{seconds}} સેકન્ડ પછી ફરી મોકલી શકાશે.',
                verified_title: 'ઇમેઇલ ચકાસાયું',
                verified_description:
                    'તમારું ઇમેઇલ ચકાસાયું છે. હવે FoxalDBની ઑનલાઇન સુવિધાઓ વાપરી શકો છો.',
                verified_continue: 'ચાલુ રાખો',
                invalid_title: 'ચકાસણી લિંક અમાન્ય',
                invalid_description:
                    'આ લિંક અમાન્ય છે અથવા સમયમર્યાદા પૂરી થઈ છે. સાઇન ઇન હો તો નવો ઇમેઇલ માંગો.',
                sign_in: 'સાઇન ઇન',
                logout: 'લૉગ આઉટ',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — પાસવર્ડ ભૂલી ગયા',
                    title: 'પાસવર્ડ ભૂલી ગયા?',
                    description:
                        'તમારા FoxalDB એકાઉન્ટનો ઇમેઇલ દાખલ કરો. એકાઉન્ટ હોય તો રીસેટ લિંક મોકલીશું.',
                    email_label: 'ઇમેઇલ',
                    send: 'લિંક મોકલો',
                    sending: 'મોકલી રહ્યાં છીએ…',
                    sent: 'આ ઇમેઇલ માટે એકાઉન્ટ હોય તો રીસેટ લિંક મોકલાઈ છે.',
                    back_to_sign_in: 'સાઇન ઇન પર પાછા',
                },
                reset: {
                    page_title: 'FoxalDB — પાસવર્ડ રીસેટ',
                    title: 'પાસવર્ડ રીસેટ કરો',
                    email_label: 'ઇમેઇલ',
                    password_label: 'નવો પાસવર્ડ',
                    password_confirmation_label: 'નવા પાસવર્ડની પુષ્ટિ',
                    submit: 'પાસવર્ડ રીસેટ',
                    submitting: 'રીસેટ થઈ રહ્યું છે…',
                    success_title: 'પાસવર્ડ અપડેટ થયો',
                    success_description:
                        'તમારો પાસવર્ડ રીસેટ થયો. નવા પાસવર્ડથી સાઇન ઇન કરો.',
                    invalid_title: 'લિંક અમાન્ય',
                    invalid_description:
                        'રીસેટ લિંક અમાન્ય અથવા સમાપ્ત. ચાલુ રાખવા નવી લિંક માગો.',
                    sign_in: 'સાઇન ઇન',
                },
                errors: {
                    rate_limit: 'ઘણી વિનંતીઓ. રાહ જુઓ અને ફરી પ્રયાસ કરો.',
                    server: 'વિનંતી પૂર્ણ થઈ શકી નહીં. ફરી પ્રયાસ કરો.',
                },
            },
            errors: {
                first_name_required: 'પ્રથમ નામ જરૂરી છે.',
                last_name_required: 'અટક જરૂરી છે.',
                generic: 'કંઈક ખોટું થયું.',
            },
        },

        dbml: {
            ref_format: {
                label: 'રેફરન્સ શૈલી',
                inline: 'ઇનલાઇન રેફ',
                standard: 'સ્ટાન્ડર્ડ રેફ',
                show_inline: 'ઇનલાઇન રેફ બતાવો',
                show_standard: 'સ્ટાન્ડર્ડ રેફ બતાવો',
                hint: 'એક્સપોર્ટ કરેલ DBML માં સંબંધો કેવી રીતે લખાય તે પસંદ કરો.',
            },
        },

        merge_wizard: {
            title: 'મર્જ',
            description: 'સરખામણી માટેનો સ્રોત',
            source_label: 'સ્રોત',
            source_hint: 'ફોર્મેટ આપમેળે ઓળખાય છે.',
            choose_file: 'ફાઇલ આયાત કરો',
            change_file_aria: 'પસંદ કરેલી ફાઇલ: {{name}}. બીજી ફાઇલ પસંદ કરો.',
            analyzing: 'સ્રોત ઓળખાઈ રહ્યો છે…',
            detection: {
                unsupported_description: 'મર્જ માટે આ ફોર્મેટ સમર્થિત નથી.',
            },
            compare: 'સરખામણી',
            comparing: 'સરખામણી થઈ રહી છે…',
            cancel: 'રદ કરો',
            applying: 'લાગુ કરી રહ્યા છીએ…',
            applied: 'મર્જ લાગુ થયું',
            unavailable: 'મર્જ સાચવેલા આકૃતિઓ માટે ઉપલબ્ધ છે.',
            include_deletions: {
                label: 'કાઢી નાખવાનું સૂચવો',
                description:
                    'સરખાવેલ સ્રોતમાં ન હોય તેવા ઘટકો આકૃતિમાંથી દૂર કરવાનું સૂચવો.',
                warning:
                    'અપૂર્ણ સ્રોત એવા ઘટકો કાઢી નાખવાનું સૂચવી શકે છે જે તેમાં નથી.',
                warning_info_aria: 'આંશિક સ્રોત સાથે કાઢી નાખવાની માહિતી',
            },
            errors: {
                unable_to_detect: 'આ સ્રોત ઓળખી શકાયો નહીં.',
                unsupported_source: 'આ સ્રોત સમર્થિત નથી.',
                unsupported_file_extension: 'આ ફાઇલ પ્રકાર સમર્થિત નથી.',
                malformed_source: 'આ સ્રોત વાંચી શકાયો નહીં.',
                invalid_diagram_json:
                    'ડાયાગ્રામ JSON અમાન્ય છે. ફાઇલ તપાસીને ફરી પ્રયાસ કરો.',
                malformed_archive: 'આ આર્કાઇવ વાંચી શકાયું નહીં.',
                unreadable_file: 'પસંદ કરેલી ફાઇલ વાંચી શકાઈ નહીં.',
                file_too_large: 'આ ફાઇલ ખૂબ મોટી છે.',
                malformed_diagram: 'આ સ્રોતની સરખામણી થઈ શકી નહીં.',
                database_type_mismatch:
                    'આ સ્રોત આકૃતિના ડેટાબેઝ સાથે મેળ ખાતો નથી.',
                payload_too_large: 'સરખામણી ખૂબ મોટી છે.',
                analysis_failed: 'સરખામણી નિષ્ફળ રહી.',
                rate_limit: 'ઘણી સરખામણીઓ. થોડી વાર પછી ફરી પ્રયાસ કરો.',
                unauthenticated: 'સરખામણી કરવા સાઇન ઇન કરો.',
                forbidden: 'તમે આ આકૃતિની સરખામણી કરી શકતા નથી.',
                unexpected: 'સરખામણી નિષ્ફળ રહી.',
                autosave_failed: 'સરખામણી પહેલાં આકૃતિ સાચવી શકાઈ નહીં.',
                stale_comparison: 'આકૃતિ બદલાઈ ગઈ. ફરી સરખામણી કરો.',
                incomplete_selection:
                    'આ સરખામણી જૂની થઈ ગઈ છે. ફરી સરખામણી કરો.',
                project_unreadable: 'આ પ્રોજેક્ટ વાંચી શકાયો નહીં.',
                invalid_resolution: 'આગળ વધવા માન્ય વિકલ્પ પસંદ કરો.',
            },
            apply_errors: {
                malformed_diagram: 'મર્જ લાગુ કરી શકાયું નહીં.',
                database_type_mismatch:
                    'આ સ્ત્રોત આકૃતિના ડેટાબેઝ સાથે મેળ ખાતો નથી.',
                payload_too_large: 'મર્જ ખૂબ મોટું છે.',
                unsupported_source: 'આ સ્ત્રોત સમર્થિત નથી.',
                analysis_failed: 'મર્જ નિષ્ફળ રહ્યું.',
                rate_limit: 'મર્જના ઘણા પ્રયાસો. થોડી વાર પછી ફરી પ્રયાસ કરો.',
                unauthenticated: 'મર્જ કરવા સાઇન ઇન કરો.',
                forbidden: 'તમે આ આકૃતિ મર્જ કરી શકતા નથી.',
                unexpected: 'મર્જ નિષ્ફળ રહ્યું.',
            },
            preview: {
                canvas_aria: 'સ્કીમા મર્જ ડાયાગ્રામ પૂર્વાવલોકન',
            },
            result: {
                summary: 'મર્જ કરતા પહેલાં ફેરફારો તપાસો.',
                change_legend_aria: 'ફેરફારના ચિહ્નોની માહિતી',
                change_legend_title: 'સંકેતો',
                operation_detail_aria: 'ફેરફારની વિગતો',
                changes: 'ફેરફારો',
                preview: 'પૂર્વાવલોકન',
                no_differences: 'કોઈ તફાવત મળ્યો નથી',
                done: 'પૂર્ણ કરો',
                views_not_compared:
                    'આ સ્રોત ફોર્મેટ વ્યૂની વિશ્વસનીય તુલના કરી શકતું નથી.',
                analysis_error: 'આ તુલના તપાસી શકાઈ નથી.',
                empty_section: 'કોઈ ફેરફાર નથી',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} ગુણધર્મ બદલાયો',
                properties_changed_other: '{{count}} ગુણધર્મો બદલાયા',
                merge_one: '{{count}} ફેરફાર મર્જ કરો',
                merge_other: '{{count}} ફેરફારો મર્જ કરો',
                select_change: 'ફેરફાર પસંદ કરો: {{description}}',
                select_all_section: '{{section}}ના બધા ફેરફારો પસંદ કરો',
                attribute_changed: '{{attribute}} બદલાયું',
                empty_value: 'કંઈ નહીં',
                sections: {
                    table: 'કોષ્ટકો',
                    field: 'ક્ષેત્રો',
                    relationship: 'સંબંધો',
                    index: 'ઇન્ડેક્સ',
                    check: 'CHECK નિયંત્રણો',
                    view: 'દૃશ્યો',
                },
                merge_disabled_empty:
                    'મર્જ કરવા માટે ઓછામાં ઓછો એક ફેરફાર પસંદ કરો.',
                merge_disabled_conflict:
                    'મર્જ કરતા પહેલાં પસંદ કરેલો વિરોધ ઉકેલો.',
                merge_disabled_conflicts_one:
                    'મર્જ કરતા પહેલાં {{count}} વિરોધ ઉકેલવો પડશે.',
                merge_disabled_conflicts_other:
                    'મર્જ કરતા પહેલાં {{count}} વિરોધ ઉકેલવા પડશે.',
                section_conflict: 'આ શ્રેણીમાં ઉકેલવાનો વિરોધ છે.',
                pk_confirm_title: 'પ્રાથમિક કી ફેરફારની પુષ્ટિ કરો',
                pk_confirm_description:
                    'આ મર્જ સંયુક્ત પ્રાથમિક કી ઘટાડે છે અને કોષ્ટકના અનન્યતા નિયમો બદલી શકે છે.',
                pk_confirm_tables: 'અસરગ્રસ્ત કોષ્ટકો: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'કાઢી નાખવાનું બંધ હોવાથી હાલની CHECK મર્યાદા રહે છે. આ ઉમેરો ફક્ત ત્યારે પસંદ કરો જો તે સ્વતંત્ર હોય.',
                    ambiguous_index_replacement:
                        'કાઢી નાખવાનું બંધ હોવાથી હાલનો ઇન્ડેક્સ રહે છે. આ ઉમેરો ફક્ત ત્યારે પસંદ કરો જો તે સ્વતંત્ર હોય.',
                    invalid_check:
                        'આ CHECK અભિવ્યક્તિ અમાન્ય છે અને લાગુ કરી શકાતી નથી.',
                    unresolved_check:
                        'આ નિયંત્રણ વાપરે છે તે કૉલમ નક્કી થઈ શક્યા નથી.',
                    check_resource_limit:
                        'આ CHECK અભિવ્યક્તિ વિશ્લેષણ માટે ખૂબ મોટી છે અને લાગુ કરી શકાતી નથી.',
                    surviving_check_requires_deletion:
                        'આ ફેરફાર માટે CHECK નિયંત્રણ કાઢી નાખવું પડશે.',
                    surviving_check_blocks_field_change:
                        'બાકી રહેલું CHECK નિયંત્રણ કાઢી શકાતું નથી તેથી આ ફેરફાર અવરોધિત છે.',
                    unresolved_check_requires_deletion:
                        'આ ફેરફાર માટે અનિર્ધારિત CHECK નિયંત્રણ કાઢી નાખવું પડશે.',
                    unresolved_check_blocks_field_change:
                        'અનિર્ધારિત CHECK નિયંત્રણની સુસંગતતા સાબિત થઈ શકતી નથી તેથી આ ફેરફાર અવરોધિત છે.',
                    unresolved_check_conflicts_with_field_change:
                        'આ ક્રિયા અન્ય પસંદ કરેલા ફેરફાર સાથે અસંગત છે.',
                    mutual_field_check:
                        'આ નવી ફીલ્ડ તપાસો એકબીજા પર આધારિત છે અને બંને પસંદ કરવી પડશે.',
                    blocked_prerequisite:
                        'આ ફેરફાર અવરોધિત ક્રિયા પર આધારિત છે.',
                    composite_primary_key_reduction:
                        'આ ફેરફાર સંયુક્ત પ્રાથમિક કી ઘટાડે છે.',
                    composite_primary_key_change:
                        'આ ફેરફાર સંયુક્ત પ્રાથમિક કી બદલે છે.',
                    active_conflict:
                        'આ ક્રિયા અન્ય પસંદ કરેલા ફેરફાર સાથે અસંગત છે.',
                    blocked: 'આ ક્રિયા લાગુ કરી શકાતી નથી.',
                },
                change: {
                    add: 'ઉમેરો',
                    modify: 'બદલો',
                    rename: 'નામ બદલો',
                    delete: 'કાઢી નાખો',
                },
                action_description: {
                    add: '{{label}} ઉમેરો',
                    modify: '{{label}} બદલો',
                    rename: '{{from}}નું નામ {{to}} કરો',
                    delete: '{{label}} કાઢી નાખો',
                },
                entity: {
                    table: 'કોષ્ટક {{name}}',
                    view: 'દૃશ્ય {{name}}',
                },
                cardinality: {
                    one: 'એક',
                    many: 'ઘણા',
                },
                attributes: {
                    type: 'પ્રકાર',
                    nullable: 'નલ માન્ય',
                    primaryKey: 'પ્રાથમિક કી',
                    unique: 'અનન્ય',
                    increment: 'સ્વતઃ વધારો',
                    isArray: 'એરે',
                    length: 'લંબાઈ',
                    precision: 'ચોકસાઈ',
                    scale: 'સ્કેલ',
                    default: 'મૂળભૂત મૂલ્ય',
                    comment: 'ટિપ્પણી',
                    check: 'ચકાસણી',
                    collation: 'કોલેશન',
                    name: 'નામ',
                    onDelete: 'કાઢી નાખતી વખતે',
                    onUpdate: 'અપડેટ વખતે',
                    sourceCardinality: 'સ્રોત કાર્ડિનાલિટી',
                    targetCardinality: 'લક્ષ્ય કાર્ડિનાલિટી',
                    materialized: 'મટીરિયલાઇઝ્ડ',
                    indexes: 'ઇન્ડેક્સ બદલાયા',
                    checks: 'ચકાસણીઓ બદલાઈ',
                    dependencies: 'નિર્ભરતા બદલાઈ',
                    sourceFields: 'સ્રોત ક્ષેત્રો બદલાયા',
                    targetFields: 'લક્ષ્ય ક્ષેત્રો બદલાયા',
                },
            },
        },

        legal: {
            nav: {
                label: 'કાનૂની માહિતી',
                legal: 'કાનૂની સૂચના',
                privacy: 'ગોપનીયતા નીતિ',
                terms: 'ઉપયોગની શરતો',
                source: 'સોર્સ કોડ',
                home: 'હોમ',
            },
            last_updated: 'છેલ્લું અપડેટ: {{date}}',
            pages: {
                legal_title: 'FoxalDB કાનૂની સૂચના',
                privacy_title: 'FoxalDB ગોપનીયતા નીતિ',
                terms_title: 'FoxalDB ઉપયોગની શરતો',
            },
        },

        language_select: {
            change_language: 'ભાષા બદલો',
        },

        on: 'ચાલુ',
        off: 'બંધ',
    },
};

export const guMetadata: LanguageMetadata = {
    name: 'Gujarati (India)',
    nativeName: 'ગુજરાતી (ભારત)',
    code: 'gu',
    countryCode: 'in',
};
