import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/de';
import { djangoExportNoteMessages } from '../django-export-notes/de';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/de';

export const de: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Erforderlich',
            required_fields: 'Bitte füllen Sie die Pflichtfelder aus.',
            invalid_fields: 'Einige Felder benötigen Ihre Aufmerksamkeit.',
            invalid_email: 'Geben Sie eine gültige E-Mail-Adresse ein.',
            password_confirmation: 'Die Passwörter stimmen nicht überein.',
            invalid: 'Prüfen Sie dieses Feld.',
            too_short: 'Das ist zu kurz.',
            too_long: 'Das ist zu lang.',
            already_used: 'Das wird bereits verwendet.',
        },
        errors: {
            network:
                'Netzwerkproblem. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
            forbidden: 'Sie haben keine Berechtigung dafür.',
            not_found: 'Das wurde nicht gefunden.',
            server: 'Auf unserer Seite ist ein Fehler aufgetreten. Versuchen Sie es erneut.',
            too_many_requests:
                'Zu viele Anfragen. Bitte warten Sie und versuchen Sie es erneut.',
            unauthenticated: 'Melden Sie sich an, um fortzufahren.',
            session_expired:
                'Ihre Sitzung ist abgelaufen. Melden Sie sich erneut an.',
            invalid_credentials:
                'Die E-Mail-Adresse oder das Passwort ist falsch.',
            generic: 'Etwas ist schiefgelaufen. Versuchen Sie es erneut.',
        },
        toast: {
            close: 'Schließen',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Die Feldtypen sind nicht kompatibel',
            incompatible_fields_description:
                'Beziehungen sind nur zwischen kompatiblen Feldtypen möglich',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML-Export fehlgeschlagen',
            generate_failed_description:
                'Das DBML konnte nicht erzeugt werden.',
            empty_field_names:
                'Felder ohne Namen in {{tables}} wurden aus dem DBML-Export ausgeschlossen.',
        },
        editor_sidebar: {
            tables: 'Tabellen',
            refs: 'Refs',
            dependencies: 'Abhängigkeiten',
            custom_types: 'Benutzerdefinierte Typen',
            conversations: 'Unterhaltungen',
            conversations_unread_aria:
                '{{count}} ungelesene Nachrichten in Konversationen',
            visuals: 'Darstellungen',
            activities: 'Aktivität',
            share: 'Teilen',
            tags: 'Tags',
            filters: 'Filter',
        },
        menu: {
            actions: {
                diagram: 'Diagramm',
                new: 'Neu...',
                open: 'Öffnen...',
                save: 'Speichern',
                import: 'Datenbank importieren',
                export: 'Exportieren...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQL exportieren',
                export_as: 'Exportieren als',
                merge: 'Zusammenführen...',
                delete_diagram: 'Löschen',
            },
            edit: {
                edit: 'Bearbeiten',
                undo: 'Rückgängig',
                redo: 'Wiederholen',
                clear: 'Leeren',
            },
            view: {
                view: 'Ansicht',
                show_sidebar: 'Seitenleiste anzeigen',
                hide_sidebar: 'Seitenleiste ausblenden',
                hide_cardinality: 'Kardinalität ausblenden',
                show_cardinality: 'Kardinalität anzeigen',
                hide_field_attributes: 'Feldattribute ausblenden',
                show_field_attributes: 'Feldattribute anzeigen',
                zoom_on_scroll: 'Zoom beim Scrollen',
                show_views: 'Datenbankansichten',
                theme: 'Stil',
                show_dependencies: 'Abhängigkeiten anzeigen',
                hide_dependencies: 'Abhängigkeiten ausblenden',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'Hilfe',
                docs_website: 'Dokumentation',
                join_discord: 'Auf Discord beitreten',
            },
        },

        delete_diagram_alert: {
            title: 'Diagramm löschen',
            description:
                'Diese Aktion kann nicht rückgängig gemacht werden. Das Diagramm wird dauerhaft gelöscht.',
            description_online:
                'Dieses Diagramm wird gelöscht und kann 90 Tage lang wiederhergestellt werden. Danach wird es dauerhaft gelöscht.',
            cancel: 'Abbrechen',
            delete: 'Löschen',
            delete_failed: 'Diagramm konnte nicht gelöscht werden.',
        },

        clear_diagram_alert: {
            title: 'Diagramm leeren',
            description:
                'Diese Aktion kann nicht rückgängig gemacht werden. Alle Daten im Diagramm werden dauerhaft gelöscht.',
            cancel: 'Abbrechen',
            clear: 'Leeren',
        },

        diagram_save: {
            failed: 'Änderungen konnten nicht gespeichert werden.',
            duplicate_tag_name:
                'Ein Tag mit diesem Namen ist bereits vorhanden.',
            duplicate_saved_filter_name:
                'Ein gespeicherter Filter mit diesem Namen existiert bereits.',
            stale_saved_filter:
                'Jemand anders hat diesen gespeicherten Filter geändert.',
            invalid_saved_filter: 'Dieser gespeicherte Filter ist ungültig.',
        },

        diagram_access: {
            removed: {
                title: 'Zugriff entfernt',
                description:
                    'Sie haben keinen Zugriff mehr auf dieses Diagramm.',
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
            title: 'Diagramm automatisch anordnen',
            description:
                'Diese Aktion wird alle Tabellen im Diagramm neu anordnen. Möchten Sie fortfahren?',
            reorder: 'Automatisch anordnen',
            cancel: 'Abbrechen',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Kopieren fehlgeschlagen',
                description: 'Zwischenablage nicht unterstützt',
            },
            failed: {
                title: 'Kopieren fehlgeschlagen',
                description:
                    'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
            },
        },

        theme: {
            system: 'System',
            light: 'Hell',
            dark: 'Dunkel',
        },

        zoom: {
            on: 'Ein',
            off: 'Aus',
        },

        last_saved: 'Zuletzt gespeichert',
        saved: 'Gespeichert',
        loading_diagram: 'Diagramm wird geladen...',
        deselect_all: 'Alles abwählen',
        select_all: 'Alles auswählen',
        delete: 'Löschen',
        clear: 'Leeren',
        show_more: 'Mehr anzeigen',
        show_less: 'Weniger anzeigen',
        copy_to_clipboard: 'In die Zwischenablage kopieren',
        copied: 'Kopiert!',

        tags: {
            title: 'Tags',
            assign: 'Tags zuweisen',
            search: 'Tag suchen',
            no_results: 'Keine passenden Tags',
            create_tag: 'Tag erstellen',
            open_tags_panel: 'Tags-Bereich öffnen',
            empty_state: {
                title: 'Keine Tags',
                description:
                    'Tags beschriften Tabellen, Views, Felder und Beziehungen, damit Sie das Diagramm filtern können.',
                search_description: 'Versuchen Sie einen anderen Suchbegriff.',
            },
            create_dialog: {
                title: 'Tag erstellen',
                description: 'Tag-Namen müssen im Diagramm eindeutig sein.',
                cancel: 'Abbrechen',
                confirm_create: 'Erstellen',
                confirm_create_and_assign: 'Erstellen und zuweisen',
                create_options: 'Weitere Erstelloptionen',
            },
        },
        side_panel: {
            view_all_options: 'Alle Optionen anzeigen...',
            search_placeholder: 'Suchen...',
            tags_section: {
                title: 'Tags',
                add_tag: 'Tag hinzufügen',
                search: 'Tag suchen',
                collapse: 'Alle einklappen',
                clear: 'Filter löschen',
                no_results: 'Keine Tags entsprechen Ihrer Suche.',
                empty_state: {
                    title: 'Keine Tags',
                    description:
                        'Tags kennzeichnen Tabellen, Ansichten, Felder und Beziehungen, damit Sie das Diagramm filtern können.',
                },
                name_placeholder: 'Tag-Name',
                save_name: 'Tag-Namen speichern',
                empty_name: 'Geben Sie einen Tag-Namen ein.',
                name_too_long:
                    'Tag-Namen dürfen höchstens 255 Zeichen lang sein.',
                duplicate_name:
                    'Ein Tag mit diesem Namen ist bereits vorhanden.',
                actions: 'Tag-Aktionen',
                rename: 'Tag umbenennen',
                delete: 'Tag löschen',
                assignments: 'Zuordnungen',
                assignment_count_one: '1 Zuordnung',
                assignment_count_other: '{{count}} Zuordnungen',
                unused: 'Ungenutzt',
                no_assignments: 'Keine Zuordnungen',
                remove_assignment: 'Zuordnung von {{name}} entfernen',
                locate: '{{name}} anzeigen',
                hidden: '{{name}} ist durch die aktuellen Filter ausgeblendet.',
                groups: {
                    tables: 'Tabellen',
                    views: 'Ansichten',
                    fields: 'Felder',
                    relationships: 'Beziehungen',
                },
                delete_dialog: {
                    title: 'Tag löschen',
                    description:
                        'Der Tag „{{name}}“ wird gelöscht, zusammen mit {{count}} Zuordnungen. Filter, die diesen Tag verwenden, können sich ändern. Tabellen, Ansichten, Felder und Beziehungen werden nicht gelöscht.',
                    confirm: 'Tag löschen',
                    cancel: 'Abbrechen',
                },
            },
            filters_section: {
                title: 'Filter',
                match_label: 'Übereinstimmung',
                match: {
                    any: 'Mindestens einer',
                    all: 'Alle',
                    none: 'Keiner',
                    any_hint: 'Mindestens ein ausgewählter Tag',
                    all_hint: 'Jeder ausgewählte Tag',
                    none_hint: 'Keiner der ausgewählten Tags',
                },
                summary: {
                    no_constraint: 'Keine Tag-Einschränkung',
                    selected: '{{count}} ausgewählt',
                },
                clear: 'Zurücksetzen',
                empty: 'Keine Tags in diesem Diagramm',
                tabs: {
                    schemas: 'Schemata',
                },
                areas: {
                    no_constraint: 'Keine Bereichseinschränkung',
                    empty: 'Keine Bereiche in diesem Diagramm',
                    color: 'Bereichsfarbe',
                },
                schemas: {
                    no_constraint: 'Keine Schemaeinschränkung',
                    empty: 'Keine Schemata in diesem Diagramm',
                },
                query: {
                    empty: 'Keine Bedingungen',
                    empty_state: {
                        title: 'Keine Filter',
                        description:
                            'Fügen Sie eine Bedingung oder Gruppe hinzu, um zu beginnen',
                        add_condition: 'Bedingung hinzufügen',
                        add_group: 'Gruppe hinzufügen',
                    },
                    add: 'Hinzufügen',
                    add_condition: 'Bedingung',
                    add_group: 'Gruppe',
                    delete_all: 'Alle löschen',
                    delete_condition: 'Bedingung löschen',
                    delete_group: 'Gruppe löschen',
                    remove: 'Löschen',
                    status_active: 'Aktive Bedingung',
                    status_incomplete:
                        'Unvollständige Bedingung nicht angewendet',
                    collapse_group: 'Gruppe einklappen',
                    expand_group: 'Gruppe ausklappen',
                    group_incomplete_warning:
                        'Diese Gruppe enthält unvollständige Bedingungen',

                    group_operator: 'Gruppenoperator',
                    views_hidden:
                        'Ansichten sind über das Menü Ansicht ausgeblendet. Dieser Filter kann Ansichten weiterhin auswählen, aber sie bleiben von der Zeichenfläche fern, bis Datenbankansichten aktiviert ist.',
                    too_complex:
                        'Dieser Filter ist zu komplex. Vereinfachen Sie ihn, bevor er angewendet wird.',
                    target: {
                        label: 'Ziel',
                        table: 'Tabelle',
                        field: 'Feld',
                        relationship: 'Beziehung',
                        view: 'Ansicht',
                    },
                    property: {
                        label: 'Eigenschaft',
                        tag: 'Tag',
                        area: 'Bereich',
                        schema: 'Schema',
                        name: 'Name',
                    },
                    operator: {
                        label: 'Operator',
                        is_any_of: 'ist eines von',
                        is_all_of: 'ist alle von',
                        is_none_of: 'ist keines von',
                        contains: 'enthält',
                        does_not_contain: 'enthält nicht',
                        starts_with: 'beginnt mit',
                        ends_with: 'endet mit',
                        is: 'ist',
                        is_not: 'ist nicht',
                    },
                    operator_group: {
                        and: 'UND',
                        or: 'ODER',
                    },
                    value: {
                        label: 'Wert',
                        tags: 'Tags',
                        areas: 'Bereiche',
                        schemas: 'Schemata',
                        name_placeholder: 'Name',
                        select: 'Auswählen',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Werte wählen',
                        selected: '{{count}} ausgewählt',
                        empty_options: 'Nichts auswählbar',
                    },
                },
                saved: {
                    tab_editor: 'Editor',
                    tab_saved: 'Gespeichert',
                    custom_filter: 'Benutzerdefinierter Filter',
                    save: 'Speichern',
                    save_as: 'Speichern unter',
                    save_menu: 'Weitere Speicheraktionen',
                    saved_state: 'Gespeichert',
                    unsaved_changes: 'Nicht gespeicherte Änderungen',
                    invalid: 'Ungültiger Filter',
                    invalid_tooltip:
                        'Dieser gespeicherte Filter verweist auf etwas, das nicht mehr existiert.',
                    missing_reference:
                        'Diese Bedingung verweist auf etwas, das nicht mehr existiert.',
                    definition_changed:
                        'Der gemeinsame gespeicherte Filter wurde geändert.',
                    detached:
                        'Dieser gespeicherte Filter wurde gelöscht. Speichere ihn als neuen Filter.',
                    reload: 'Neu laden',
                    search_placeholder: 'Filter suchen...',
                    empty_title: 'Keine gespeicherten Filter',
                    empty_description:
                        'Speichere einen Filter, um ihn in diesem Diagramm wiederzuverwenden.',
                    no_results:
                        'Kein gespeicherter Filter entspricht der Suche.',
                    clear_search: 'Zurücksetzen',
                    active: 'Aktiver Filter',
                    actions: 'Aktionen für {{name}}',
                    duplicate: 'Duplizieren',
                    delete: 'Löschen',
                    delete_title: 'Gespeicherten Filter löschen',
                    delete_description:
                        'Der gespeicherte Filter „{{name}}“ wird gelöscht.',
                    cancel: 'Abbrechen',
                    name_label: 'Filtername',
                    name_description:
                        'Wähle einen Namen für diesen gespeicherten Filter.',
                    create_title: 'Filter speichern',
                    save_as_title: 'Speichern unter',
                    empty_name: 'Gib einen Namen ein.',
                    duplicate_name:
                        'Ein gespeicherter Filter mit diesem Namen existiert bereits.',
                    name_too_long: 'Verwende höchstens 255 Zeichen.',
                    unsaved_title: 'Nicht gespeicherte Änderungen',
                    unsaved_description:
                        'Der aktuelle Filter enthält Änderungen, die nicht gespeichert wurden.',
                    unsaved_confirm: 'Fortfahren',
                    unsaved_cancel: 'Abbrechen',
                },
            },
            tables_section: {
                tables: 'Tabellen',
                add_table: 'Tabelle hinzufügen',
                add_view: 'Ansicht hinzufügen',
                filter: 'Filter',
                collapse: 'Alle einklappen',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'Felder',
                    nullable: 'Nullable?',
                    primary_key: 'Primärschlüssel',
                    indexes: 'Indizes',
                    check_constraints: 'Prüfbedingungen',
                    comments: 'Kommentare',
                    no_comments: 'Keine Kommentare',
                    add_field: 'Feld hinzufügen',
                    add_index: 'Index hinzufügen',
                    add_check: 'Prüfung hinzufügen',
                    index_select_fields: 'Felder auswählen',
                    no_types_found: 'Keine Datentypen gefunden',
                    field_name: 'Name',
                    field_type: 'Datentyp',
                    field_actions: {
                        menu_title: 'Feldoptionen',
                        attributes: 'Attribute',
                        title: 'Feldattribute',
                        open_discussion: 'Unterhaltung öffnen',
                        unique: 'Eindeutig',
                        auto_increment: 'Automatisch hochzählen',
                        comments: 'Kommentare',
                        no_comments: 'Keine Kommentare',
                        delete_field: 'Feld löschen',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'Präzision',
                        scale: 'Skalierung',
                    },
                    index_actions: {
                        title: 'Indexattribute',
                        name: 'Name',
                        unique: 'Eindeutig',
                        index_type: 'Indextyp',
                        delete_index: 'Index löschen',
                    },
                    check_constraint_actions: {
                        title: 'Prüfbedingung',
                        expression: 'Ausdruck',
                        delete: 'Prüfbedingung löschen',
                    },
                    table_actions: {
                        title: 'Tabellenaktionen',
                        open_discussion: 'Unterhaltung öffnen',
                        change_schema: 'Schema ändern',
                        add_field: 'Feld hinzufügen',
                        add_index: 'Index hinzufügen',
                        duplicate_table: 'Tabelle duplizieren',
                        delete_table: 'Tabelle löschen',
                    },
                },
                empty_state: {
                    title: 'Keine Tabellen',
                    description: 'Erstellen Sie eine Tabelle, um zu beginnen',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Filter',
                clear: 'Filter löschen',
                no_results:
                    'Keine Referenzen gefunden, die Ihrem Filter entsprechen.',
                collapse: 'Alle einklappen',
                add_relationship: 'Beziehung hinzufügen',
                relationships: 'Beziehungen',
                dependencies: 'Abhängigkeiten',
                relationship: {
                    relationship: 'Beziehung',
                    primary: 'Primäre Tabelle',
                    foreign: 'Verknüpfte Tabelle',
                    cardinality: 'Kardinalität',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Löschen',
                    switch_tables: 'Tabellen tauschen',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Aktionen',
                        open_discussion: 'Unterhaltung öffnen',
                        delete_relationship: 'Löschen',
                    },
                },
                dependency: {
                    dependency: 'Abhängigkeit',
                    table: 'Tabelle',
                    dependent_table: 'Abhängige Ansicht',
                    delete_dependency: 'Löschen',
                    dependency_actions: {
                        title: 'Aktionen',
                        delete_dependency: 'Löschen',
                    },
                },
                empty_state: {
                    title: 'Keine Beziehungen',
                    description: 'Erstellen Sie eine Beziehung, um zu beginnen',
                },
            },

            areas_section: {
                areas: 'Bereiche',
                add_area: 'Bereich hinzufügen',
                filter: 'Filter',
                clear: 'Filter löschen',
                no_results:
                    'Keine Bereiche gefunden, die Ihrem Filter entsprechen.',

                area: {
                    area_actions: {
                        title: 'Bereich-Aktionen',
                        edit_name: 'Name bearbeiten',
                        delete_area: 'Bereich löschen',
                    },
                },
                empty_state: {
                    title: 'Keine Bereiche',
                    description: 'Erstellen Sie einen Bereich, um zu beginnen',
                },
            },

            visuals_section: {
                visuals: 'Darstellungen',
                tabs: {
                    areas: 'Bereiche',
                    notes: 'Notizen',
                },
            },

            notes_section: {
                filter: 'Filter',
                add_note: 'Notiz hinzufügen',
                no_results: 'Keine Notizen gefunden',
                clear: 'Filter löschen',
                empty_state: {
                    title: 'Keine Notizen',
                    description:
                        'Erstellen Sie eine Notiz, um Textanmerkungen auf der Leinwand hinzuzufügen',
                },
                note: {
                    empty_note: 'Leere Notiz',
                    note_actions: {
                        title: 'Notiz-Aktionen',
                        edit_content: 'Inhalt bearbeiten',
                        delete_note: 'Notiz löschen',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Benutzerdefinierte Typen',
                filter: 'Filter',
                clear: 'Filter löschen',
                no_results:
                    'Keine benutzerdefinierten Typen gefunden, die Ihrem Filter entsprechen.',
                new_type: 'Neuer Typ',
                empty_state: {
                    title: 'Keine benutzerdefinierten Typen',
                    description:
                        'Benutzerdefinierte Typen werden hier angezeigt, wenn sie in Ihrer Datenbank verfügbar sind',
                },
                custom_type: {
                    kind: 'Art',
                    enum_values: 'Enum-Werte',
                    composite_fields: 'Felder',
                    no_fields: 'Keine Felder definiert',
                    no_values: 'Keine Enum-Werte definiert',
                    field_name_placeholder: 'Feldname',
                    field_type_placeholder: 'Typ auswählen',
                    add_field: 'Feld hinzufügen',
                    no_fields_tooltip:
                        'Keine Felder für diesen benutzerdefinierten Typ definiert',
                    custom_type_actions: {
                        title: 'Aktionen',
                        highlight_fields: 'Felder hervorheben',
                        delete_custom_type: 'Löschen',
                        clear_field_highlight: 'Hervorhebung entfernen',
                    },
                    delete_custom_type: 'Typ löschen',
                },
            },
            conversations_section: {
                title: 'Unterhaltungen',
                tabs_label: 'Unterhaltungslisten',
                tabs: {
                    active: 'Aktiv',
                    archives: 'Archivierte',
                },
                loading: 'Unterhaltungen werden geladen…',
                filter: 'Filtern',
                clear: 'Filter löschen',
                no_results_title: 'Keine Ergebnisse',
                no_results_description:
                    'Keine Unterhaltungen entsprechen Ihrem Filter.',

                type_filter: {
                    trigger: 'Typ',
                    label: 'Nach Typ filtern',
                    trigger_aria: 'Nach Unterhaltungstyp filtern',
                },
                loading_more: 'Weitere werden geladen…',
                load_more: 'Mehr laden',
                retry: 'Erneut versuchen',
                dismiss: 'Schließen',
                read_only: 'Nur Lesen',
                deleted_user: 'Gelöschter Benutzer',
                unread: {
                    badge_aria: '{{count}} ungelesene Nachrichten',
                },
                inactive: {
                    title: 'Unterhaltungen nicht verfügbar',
                    description:
                        'Unterhaltungen sind nur bei authentifizierten Cloud-Diagrammen verfügbar.',
                },
                empty: {
                    active_title: 'Keine Unterhaltung',
                    active_description:
                        'Erstellen Sie eine Unterhaltung, um zu beginnen',
                    archives_title: 'Keine archivierten Unterhaltungen',
                    archives_description:
                        'Archivierte Unterhaltungen erscheinen hier, wenn Sie einen Thread schließen.',
                },
                errors: {
                    load_title: 'Unterhaltungen konnten nicht geladen werden',
                    load_description:
                        'Beim Laden der Unterhaltungen ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.',
                },
                mutation_errors: {
                    generic:
                        'Die Unterhaltung konnte nicht aktualisiert werden. Bitte versuchen Sie es erneut.',
                },
                target_entry: {
                    open: 'Unterhaltung öffnen',
                    start: 'Unterhaltung starten',
                    pending: 'Unterhaltung wird gestartet…',
                    diagram_name: 'Diagramm',
                    open_aria: 'Unterhaltung für {{name}} öffnen',
                    start_aria: 'Unterhaltung für {{name}} starten',
                    open_tooltip: 'Unterhaltung für {{name}} öffnen',
                    start_tooltip: 'Unterhaltung für {{name}} starten',
                    pending_tooltip:
                        'Unterhaltung für {{name}} wird gestartet…',
                    action_tooltip: 'Konversation',
                    unavailable_description:
                        'Sie können auf diesem Diagramm keine Unterhaltungen starten.',
                    errors: {
                        validation:
                            'Dieses Ziel ist für eine Unterhaltung nicht gültig.',
                        forbidden:
                            'Sie haben keine Berechtigung, diese Unterhaltung zu starten.',
                        not_found:
                            'Dieses Ziel ist im Diagramm nicht mehr verfügbar.',
                        conflict:
                            'Diese Unterhaltung konnte gerade nicht gestartet werden. Bitte versuchen Sie es erneut.',
                        generic:
                            'Diese Unterhaltung konnte nicht geöffnet werden. Bitte versuchen Sie es erneut.',
                    },
                },
                actions: {
                    archive: 'Archivieren',
                    archiving: 'Archivierung…',
                    reopen: 'Wiedereröffnen',
                    reopening: 'Wird wiedereröffnet…',
                    archive_aria: 'Unterhaltung für {{target}} archivieren',
                    reopen_aria: 'Unterhaltung für {{target}} wiedereröffnen',
                },
                summary: {
                    message_count: '{{count}} Nachrichten',
                    no_messages: 'Noch keine Nachrichten',
                    last_activity: 'Letzte Aktivität',
                    open_aria: 'Unterhaltung für {{target}} öffnen',
                    focus_target_aria: '{{target}} im Diagramm anzeigen',
                    author_tooltip: 'Letzte Nachricht von {{name}}',
                    author_missing_tooltip: 'Keine Autoreninformationen',
                    actions: {
                        menu_aria: 'Unterhaltungsoptionen',
                        open: 'Öffnen',
                        delete: 'Löschen',
                    },
                    delete_dialog: {
                        title: 'Unterhaltung löschen?',
                        description:
                            'Dadurch werden diese Unterhaltung und alle ihre Nachrichten dauerhaft gelöscht.',
                        cancel: 'Abbrechen',
                        confirm: 'Löschen',
                        deleting: 'Wird gelöscht…',
                        errors: {
                            delete_failed:
                                'Diese Unterhaltung konnte nicht gelöscht werden. Bitte versuchen Sie es erneut.',
                            forbidden:
                                'Sie haben keine Berechtigung, diese Unterhaltung zu löschen.',
                            not_found:
                                'Diese Unterhaltung ist nicht mehr verfügbar.',
                        },
                    },
                },
                detail: {
                    back: 'Zurück',
                    back_aria: 'Zurück zur Unterhaltungsliste',
                    loading: 'Nachrichten werden geladen…',
                    loading_more: 'Ältere Nachrichten werden geladen…',
                    load_older: 'Ältere Nachrichten laden',
                    new_messages_badge_one: '1 neue Nachricht',
                    new_messages_badge_other: '{{count}} neue Nachrichten',
                    new_messages_badge_label_one: 'neue Nachricht',
                    new_messages_badge_label_other: 'neue Nachrichten',
                    new_messages_badge_aria_one: 'Zur neuen Nachricht springen',
                    new_messages_badge_aria_other:
                        'Zu {{count}} neuen Nachrichten springen',
                    empty: {
                        title: 'Keine Nachrichten',
                        description:
                            'Diese Unterhaltung enthält keine Nachrichten.',
                    },
                    errors: {
                        load_title: 'Nachrichten konnten nicht geladen werden',
                        load_description:
                            'Beim Laden der Nachrichten ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.',
                    },
                    archive_banner: {
                        title: 'Archivierte Unterhaltung',
                        description:
                            'Diese Unterhaltung ist schreibgeschützt. Nachrichten können nicht hinzugefügt, bearbeitet oder gelöscht werden.',
                    },
                    metadata: {
                        status_label: 'Status',
                        status_active: 'Aktiv',
                        status_archived: 'Archiviert',
                        message_count_label: 'Anzahl der Nachrichten',
                        message_count: '{{count}} Nachrichten',
                    },
                    message: {
                        edited: '(bearbeitet)',
                        edited_aria: 'Nachricht wurde bearbeitet',
                        day_separator: {
                            today: 'Heute',
                            yesterday: 'Gestern',
                        },
                        actions: {
                            title: 'Nachrichtenaktionen',
                            edit: 'Bearbeiten',
                            delete: 'Löschen',
                        },
                        reactions: {
                            add_aria: 'Reaktion hinzufügen',
                            add_tooltip: 'Reaktion hinzufügen',
                            picker_loading: 'Emoji-Auswahl wird geladen…',
                            picker_aria_label: 'Emoji-Auswahl',
                            picker_search_placeholder: 'Emoji suchen…',
                            picker_empty: 'Kein Emoji gefunden.',
                            chip_aria: 'Reaktion {{emoji}}, {{count}}',
                            preview_and_others_one: 'und {{count}} weiterer',
                            preview_and_others_other: 'und {{count}} weitere',
                            errors: {
                                generic:
                                    'Die Reaktion konnte nicht aktualisiert werden. Bitte versuchen Sie es erneut.',
                                forbidden:
                                    'Sie dürfen auf diese Nachricht nicht reagieren.',
                                archived:
                                    'Diese Unterhaltung ist archiviert und Reaktionen sind schreibgeschützt.',
                                not_found:
                                    'Diese Nachricht ist nicht mehr verfügbar.',
                                invalid_emoji: 'Dieses Emoji ist ungültig.',
                            },
                        },
                    },
                    composer: {
                        label: 'Nachricht',
                        placeholder: 'Nachricht schreiben…',
                        submit: 'Senden',
                        submitting: 'Wird gesendet…',
                        form_aria_label: 'Neue Konversationsnachricht',
                        keyboard_hint:
                            'Eingabetaste zum Senden. Umschalt+Eingabe für eine neue Zeile.',
                        counter_aria_label:
                            '{{count}} von {{max}} Zeichen verwendet',
                        errors: {
                            empty: 'Geben Sie eine Nachricht zum Senden ein.',
                            too_long:
                                'Nachrichten dürfen höchstens 2000 Zeichen haben.',
                            create_failed:
                                'Nachricht konnte nicht gesendet werden. Bitte erneut versuchen.',
                        },
                    },
                    edit: {
                        label: 'Nachricht',
                        form_aria_label: 'Konversationsnachricht bearbeiten',
                        save: 'Speichern',
                        saving: 'Wird gespeichert…',
                        cancel: 'Abbrechen',
                        counter_aria_label:
                            '{{count}} von {{max}} Zeichen verwendet',
                        errors: {
                            empty: 'Geben Sie eine Nachricht zum Speichern ein.',
                            too_long:
                                'Nachrichten dürfen höchstens 2000 Zeichen haben.',
                            update_failed:
                                'Nachricht konnte nicht aktualisiert werden. Bitte erneut versuchen.',
                        },
                    },
                    delete_dialog: {
                        title: 'Nachricht löschen',
                        description:
                            'Möchten Sie diese Nachricht wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.',
                        cancel: 'Abbrechen',
                        confirm: 'Löschen',
                        deleting: 'Wird gelöscht…',
                        errors: {
                            delete_failed:
                                'Diese Nachricht konnte nicht gelöscht werden. Bitte erneut versuchen.',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'Sie haben keine Berechtigung, diese Nachricht zu ändern.',
                        archived:
                            'Diese Konversation ist archiviert und schreibgeschützt.',
                        not_found:
                            'Diese Konversation oder Nachricht ist nicht mehr verfügbar.',
                    },
                },

                targets: {
                    diagram: 'Diagramm',
                    table: 'Tabelle',
                    field: 'Feld',
                    relationship: 'Beziehung',
                    unknown: 'Unterhaltung',
                },
                target_labels: {
                    diagram: 'Diagramm',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Gelöschte Tabelle',
                    missing_field: 'Gelöschtes Feld',
                    missing_relationship: 'Gelöschte Beziehung',
                    unknown: 'Unterhaltung',
                },
            },
            activities_section: {
                title: 'Aktivität',
                filter: 'Filtern',
                clear: 'Filter löschen',
                no_results: 'Keine Aktivität entspricht Ihrem Filter.',
                loading: 'Aktivität wird geladen…',
                retry: 'Erneut versuchen',
                type_filter: {
                    trigger: 'Typ',
                    label: 'Nach Typ filtern',
                    trigger_aria: 'Nach Aktivitätstyp filtern',
                },
                types: {
                    diagram: 'Diagramm',
                    table: 'Tabelle',
                    field: 'Feld',
                    relationship: 'Beziehung',
                    note: 'Notiz',
                    area: 'Bereich',
                    dependency: 'Abhängigkeit',
                },
                you: 'Sie',
                unknown_user: 'Jemand',
                empty_state: {
                    title: 'Noch keine Aktivität',
                    description:
                        'Beginnen Sie mit der Bearbeitung, um aktuelle Änderungen zu sehen.',
                },
                errors: {
                    load_failed: 'Aktivität konnte nicht geladen werden.',
                },
                actions: {
                    add_tables:
                        '{{user}} hat die Tabelle {{table}} hinzugefügt',
                    remove_tables: '{{user}} hat eine Tabelle entfernt',
                    add_field: '{{user}} hat das Feld {{field}} hinzugefügt',
                    remove_field: '{{user}} hat ein Feld entfernt',
                    update_field:
                        '{{user}} hat das Feld {{field}} aktualisiert',
                    add_relationships:
                        '{{user}} hat eine Beziehung hinzugefügt',
                    remove_relationships:
                        '{{user}} hat eine Beziehung entfernt',
                    update_relationship:
                        '{{user}} hat eine Beziehung aktualisiert',
                    add_notes: '{{user}} hat eine Notiz hinzugefügt',
                    remove_notes: '{{user}} hat eine Notiz entfernt',
                    add_areas: '{{user}} hat einen Bereich hinzugefügt',
                    remove_areas: '{{user}} hat einen Bereich entfernt',
                    add_dependencies:
                        '{{user}} hat eine Abhängigkeit hinzugefügt',
                    remove_dependencies:
                        '{{user}} hat eine Abhängigkeit entfernt',
                    fallback: '{{user}} hat das Diagramm aktualisiert',
                },
            },
            share_section: {
                title: 'Teilen',
                tabs_label: 'Freigabeoptionen',
                tabs: {
                    collaborators: 'Mitarbeitende',
                    public_link: 'Öffentlicher Link',
                },
                collaborators: {
                    description:
                        'Laden Sie Mitarbeitende mit Bearbeiter- oder Leserzugriff ein. Sie benötigen bereits ein FoxalDB-Konto.',
                    filter: 'Filtern',
                    clear: 'Filter löschen',
                    no_results_title: 'Keine Ergebnisse',
                    no_results_description:
                        'Keine Mitarbeitenden entsprechen Ihrem Filter.',
                    role_filter: {
                        trigger: 'Rolle',
                        label: 'Nach Rolle filtern',
                        trigger_aria: 'Nach Mitarbeitendenrolle filtern',
                    },
                },
                public_link: {
                    title: 'Öffentlicher Link',
                    description:
                        'Teilen Sie eine schreibgeschützte Momentaufnahme Ihres Diagramms mit allen, die den Link haben.',
                    coming_soon: 'Demnächst verfügbar.',
                },
                loading: 'Mitarbeitende werden geladen…',
                retry: 'Erneut versuchen',
                errors: {
                    load_failed: 'Mitarbeitende konnten nicht geladen werden.',
                },
                member_actions: {
                    title: 'Aktionen für Mitarbeitende',
                    trigger_aria: 'Aktionen für Mitarbeitende',
                    role: 'Rolle',
                    remove: 'Mitarbeitende entfernen',
                },
            },
        },

        toolbar: {
            zoom_in: 'Vergrößern',
            zoom_out: 'Verkleinern',
            save: 'Speichern',
            show_all: 'Alle anzeigen',
            undo: 'Rückgängig',
            redo: 'Wiederholen',
            reorder_diagram: 'Diagramm automatisch anordnen',

            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'Überlappende Tabellen hervorheben',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Wählen Sie Ihr DBMS',
                description:
                    'Wählen Sie das Datenbanksystem für Ihr neues Diagramm.',
                search_placeholder: 'Datenbankmanagementsystem suchen…',
                search_no_results:
                    'Kein Datenbankmanagementsystem entspricht Ihrer Suche.',
                clear_search: 'Suche löschen',
                primary_group: 'Primäre Datenbanken',
                other_group: 'Weitere Datenbanken',
            },

            destination: {
                aria_label: 'Speicherort für das neue Diagramm',
            },

            choose_creation_destination: {
                title: 'Wo soll dieses Diagramm gespeichert werden?',
                description:
                    'Wählen Sie, ob es nur auf diesem Gerät bleibt oder mit Ihrem FoxalDB-Konto synchronisiert wird.',
                device_description:
                    'Nur in diesem Browser gespeichert. Gut für schnelle Entwürfe offline.',
                online_description:
                    'In Ihrem Konto gespeichert und verfügbar, wenn Sie sich auf anderen Geräten anmelden.',
                remember_choice: 'Meine Auswahl für das nächste Mal merken',
                back: 'Zurück',
                create: 'Diagramm erstellen',
                save_preference_error_title: 'Einstellung nicht gespeichert',
                save_preference_error_description:
                    'Ihr Diagramm wurde erstellt, aber das Standardziel konnte nicht gespeichert werden. Sie können dies in den Einstellungen ändern.',
            },

            choose_intent: {
                title: 'Was möchten Sie tun?',
                description:
                    'Erstellen Sie ein neues Diagramm für {{database}}.',
                create_empty: 'Leeres Diagramm erstellen',
                create_empty_description:
                    'Beginnen Sie von Grund auf mit selbst hinzugefügten Tabellen.',
                import: 'Importieren',
                import_description:
                    'Aus einer Datei, eingefügtem Text oder Ihrer Datenbank.',
                back: 'Zurück',
            },

            choose_import_method: {
                title: 'Wie möchten Sie importieren?',
                description:
                    'Wählen Sie eine Quelle für Ihr {{database}}-Diagramm.',
                from_file: 'Datei oder eingefügter Text',
                from_file_description:
                    'SQL, DBML, JSON oder Projektarchiv (.zip).',
                from_database: 'Bestehende Datenbank',
                from_database_description:
                    'Führen Sie eine Abfrage in Ihrer Datenbank aus und fügen Sie das Ergebnis ein.',
                back: 'Zurück',
            },

            import_from_database: {
                title: 'Aus vorhandener Datenbank importieren',
                description:
                    'Verwenden Sie dies, wenn Sie keine SQL- oder DBML-Schemadatei haben. Führen Sie die Abfrage in Ihrer Datenbank aus und fügen Sie das Ergebnis unten ein.',
                database_edition: 'Datenbankedition',
                edition_regular: 'Standard',
                run_query: 'Führen Sie diese Abfrage in Ihrer Datenbank aus',
                client_sql: 'SQL',
                paste_result: 'Ergebnis einfügen',
                paste_result_placeholder: 'Abfrageergebnis hier einfügen…',
                check_result: 'Ergebnis prüfen',
                valid_result: 'Das Ergebnis sieht gültig aus.',
                invalid_result:
                    'Das Ergebnis konnte nicht validiert werden. Prüfen Sie den Inhalt und versuchen Sie es erneut.',
                truncated_result:
                    'Das Ergebnis scheint abgeschnitten zu sein. Passen Sie die SQL-Client-Einstellungen an und führen Sie die Abfrage erneut aus.',
                waiting_for_result:
                    'Fügen Sie das Abfrageergebnis ein, um fortzufahren.',
                unsupported_database:
                    'Schemaextraktion ist für diesen Datenbanktyp nicht verfügbar.',
                import_failed:
                    'Das Datenbankschema konnte nicht importiert werden. Prüfen Sie das Ergebnis und versuchen Sie es erneut.',
                back: 'Zurück',
                import: 'Importieren',
            },

            import_schema: {
                title: 'Schema einfügen',
                textarea_label: 'Schemainhalt',
                source_placeholder:
                    'SQL, DBML oder JSON einfügen oder eine Datei ablegen…',
                auto_detect_hint: 'Wir erkennen das Format automatisch.',
                or_divider: 'ODER',
                choose_file: 'Datei auswählen',
                choose_file_or_project: 'Datei oder Projekt auswählen',
                supported_formats_hint:
                    'Unterstützt: SQL, DBML, JSON, Projektarchiv (.zip)',
                privacy_info: {
                    link_label: 'Weitere Informationen…',
                    title: 'Datenschutz und unterstützte Formate',
                    intro_import:
                        'Bevor Sie eine Datei auswählen, erfahren Sie hier, wie FoxalDB Ihre Daten beim Import behandelt.',
                    intro_merge:
                        'Bevor Sie eine Datei auswählen, erfahren Sie hier, wie FoxalDB Ihre Daten für die Zusammenführung behandelt. Projektarchive bleiben auf Ihrem Gerät; nur das vorbereitete Schema wird zum Vergleich gesendet.',
                    highlights: {
                        no_execution:
                            'Importe nutzen nur statische Analyse — Ihr Code wird nie ausgeführt.',
                        no_full_upload:
                            'Vollständige Projektarchive werden nie auf den Server hochgeladen.',
                        filtered_files:
                            'Es werden nur schema-relevante Dateien behalten; .env, vendor/, node_modules/ und tests/ sind ausgeschlossen.',
                    },
                    simple_formats_title: 'SQL, DBML und JSON',
                    simple_formats_description:
                        'Vollständig in Ihrem Browser verarbeitet. Maximale Dateigröße: {{sizeMb}} MB.',
                    project_archives_title: 'Projektarchive (.zip)',
                    project_archives_description:
                        'Das Archiv wird lokal geöffnet und nur schema-relevante Dateien werden extrahiert. Maximale Archivgröße: {{sizeMb}} MB.',
                    excluded_paths:
                        'Nie enthalten: .env, vendor/, node_modules/, tests/ und andere nicht schema-relevante Quelldateien.',
                    table: {
                        framework: 'Framework',
                        files: 'Analysierte Dateien',
                        processing: 'Verarbeitung',
                        processing_local: 'Nur im Browser',
                        processing_remote: 'Server (Anmeldung erforderlich)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'Zurück',
                },
                change_file_aria: 'Datei ändern, aktuell {{name}}',
                selected_file: 'Ausgewählte Datei: {{name}}',
                back: 'Zurück',
                import: 'Importieren',
                mismatch: {
                    title: 'Dieses Schema sieht wie {{detected}} aus, aber Sie haben {{selected}} gewählt.',
                    description:
                        'Wechseln Sie zum erkannten Datenbanktyp oder gehen Sie zurück, um einen anderen zu wählen.',
                    switch: 'Zu {{database}} wechseln',
                    go_back: 'Zurück',
                },
                ambiguous: {
                    title: 'Quell-DBMS wählen',
                    multiple_dbms_title: 'Mehrere DBMS erkannt',
                    selection_help_percentages:
                        'Die Prozentsätze geben den Übereinstimmungsindex des SQL-Dialekts für jedes DBMS an.',
                    selection_help_recommended:
                        'Der Stern markiert das empfohlene DBMS.',
                    selection_help_aria:
                        'Hilfe zu Prozentsätzen und Empfehlung',
                    confidence_explanation:
                        'Die Prozentsätze geben den Übereinstimmungsindex mit dem erkannten SQL-Dialekt für jedes DBMS an.',
                    description:
                        'Der SQL-Dialekt konnte nicht automatisch erkannt werden. Bestätigen Sie, von welchem DBMS dieses Schema stammt.',
                    choose_source: 'Quell-DBMS wählen',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% Vertrauen, automatisch erkannt)',
                    recommended_tooltip: 'Empfohlenes DBMS',
                    recommended_aria: '{{database}}, empfohlenes DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Bereit, dieses Diagramm zu importieren.',
                        mismatch_title: 'DBMS-Konflikt',
                        mismatch_description:
                            'Die Datei zeigt {{detected}}, aber Sie haben {{selected}} gewählt.',
                        unsupported_existing:
                            'Diagramm-JSON stellt ein vollständiges Diagramm wieder her und kann nicht in das aktuelle Diagramm zusammengeführt werden.',
                    },
                    ambiguous: {
                        title: 'DBMS des Diagramms wählen',
                        description:
                            'Wählen Sie die Option, die für diesen Import angewendet werden soll.',
                        selection_help_percentages:
                            'Die Prozentsätze geben den Übereinstimmungsindex für jedes DBMS an.',
                        selection_help_recommended:
                            'Der Stern markiert das im Diagramm angegebene DBMS.',
                        selection_help_aria:
                            'Hilfe zu Prozentsätzen und Empfehlung',
                        choose_source: 'Diagramm-DBMS wählen',
                        candidate: '{{database}}',
                        candidate_with_confidence:
                            '{{database}} ({{percent}}%)',
                        candidate_recommended:
                            '{{database}} (aus Datei, empfohlen)',
                        confidence_badge: '{{percent}}%',
                        recommended_tooltip: 'DBMS aus der Diagrammdatei',
                        recommended_aria:
                            '{{database}}, DBMS aus der Diagrammdatei',
                    },
                },
                detection: {
                    dialect: '{{database}} erkannt',
                    dbml: 'DBML erkannt',
                    metadata_json: 'Metadaten-JSON erkannt',
                    diagram_json: 'Diagramm-JSON erkannt',
                    invalid_diagram_json: 'Ungültiges Diagramm-JSON',
                    sql_ambiguous_title: 'SQL erkannt',
                    sql_ambiguous_description:
                        'Das DBMS konnte nicht automatisch erkannt werden.',
                    clickhouse_unsupported: 'ClickHouse-SQL erkannt',
                    unsupported: 'Nicht unterstütztes Format',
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
                    analyzing_project: 'Projektarchiv wird analysiert…',
                    detected: '{{framework}}-Projekt erkannt',
                    migrations_found_one: '{{count}} Migration gefunden',
                    migrations_found_other: '{{count}} Migrationen gefunden',
                    schema_files_found_one: '{{count}} Schemadatei gefunden',
                    schema_files_found_other:
                        '{{count}} Schemadateien gefunden',
                    model_snapshots_found_one:
                        '{{count}} Modell-Snapshot gefunden',
                    model_snapshots_found_other:
                        '{{count}} Modell-Snapshots gefunden',
                    sql_migrations_found_one:
                        '{{count}} SQL-Migration gefunden',
                    sql_migrations_found_other:
                        '{{count}} SQL-Migrationen gefunden',
                    migrations_button_one: '{{count}} Migration',
                    migrations_button_other: '{{count}} Migrationen',
                    schema_files_button_one: '{{count}} Schemadatei',
                    schema_files_button_other: '{{count}} Schemadateien',
                    model_snapshots_button_one: '{{count}} Modell-Snapshot',
                    model_snapshots_button_other: '{{count}} Modell-Snapshots',
                    sql_migrations_button_one: '{{count}} Migration',
                    sql_migrations_button_other: '{{count}} Migrationen',
                    multiple_projects_title:
                        'Mehrere Datenbankschemata erkannt',
                    multiple_projects_description:
                        'Dieses Archiv enthält mehr als ein unterstütztes Datenbankprojekt. Wählen Sie aus, welches importiert werden soll.',
                    multiple_database_groups_title:
                        'Mehrere Datenbankschemata erkannt',
                    multiple_database_groups_description:
                        'Dieses Projekt enthält mehrere Datenbankschemata. Wählen Sie aus, welches importiert werden soll.',
                    choose_database_group: 'Datenbankschema auswählen',
                    group_recommended_aria: '{{label}} empfohlen',
                    group_recommended_tooltip: 'Empfohlenes Schema',
                    choose_project: 'Projekt auswählen',
                    unsupported_project: 'Nicht unterstütztes Projektarchiv',
                    unsupported_project_description:
                        'In diesem Archiv wurde kein unterstütztes Laravel-, Prisma-, Drizzle-, Rails-, Entity Framework Core- oder Django-Datenbankprojekt gefunden.',
                    project_root: 'Projektstamm: {{path}}',
                    sign_in_to_import_framework:
                        'Melden Sie sich an, um {{framework}}-Projekte zu importieren, sobald der Import verfügbar ist.',
                    remote_processing_notice:
                        'Sobald der Import verfügbar ist, werden nur schemarelevante Dateien verarbeitet.',
                    remote_processing_scope:
                        'Das vollständige Archiv und nicht relevante Quelldateien werden nie hochgeladen.',
                    remote_processing_security:
                        'Die Analyse ist statisch und führt hochgeladenen Code nicht aus.',
                },
                errors: {
                    unreadable_file:
                        'Die ausgewählte Datei konnte nicht gelesen werden.',
                    malformed_json:
                        'Der JSON-Inhalt konnte nicht analysiert werden.',
                    unsupported:
                        'Dieses Format wird für den Schemaimport nicht unterstützt.',
                    diagram_json:
                        'Diagramm-JSON kann über die Diagrammdatei-Option importiert werden.',
                    clickhouse_unsupported:
                        'SQL-DDL-Import wird für ClickHouse nicht unterstützt. Verwenden Sie DBML oder importieren Sie aus einer bestehenden Datenbank.',
                    file_too_large:
                        'Die ausgewählte Datei ist größer als 5 MB.',
                    archive_too_large:
                        'Das ausgewählte Projektarchiv ist größer als 50 MB.',
                    archive_invalid:
                        'Die ausgewählte Datei ist kein gültiges Projektarchiv.',
                    unsupported_file_extension:
                        'Nur .sql-, .dbml-, .json- und .zip-Projektarchive werden unterstützt.',
                    import_failed:
                        'Das Schema konnte nicht importiert werden. Prüfen Sie den Inhalt und versuchen Sie es erneut.',
                    invalid_diagram_json:
                        'Das Diagramm-JSON ist ungültig. Prüfen Sie die Datei und versuchen Sie es erneut.',
                    invalid_diagram_json_hint:
                        'Überprüfen Sie die Datei und versuchen Sie es erneut.',
                    project_import: {
                        unauthenticated:
                            'Melden Sie sich an, um dieses Projektframework zu importieren.',
                        parser_unavailable:
                            'Dieses Projektframework kann derzeit nicht importiert werden. Versuchen Sie es später erneut.',
                        unsafe_path:
                            'Ein Dateipfad in diesem Projektbundle ist nicht zulässig.',
                        duplicate_path:
                            'Dieses Projektbundle enthält doppelte Dateipfade.',
                        disallowed_file:
                            'Dieses Projektbundle enthält eine für das gewählte Framework nicht zulässige Datei.',
                        missing_evidence:
                            'Dieses Projektbundle enthält nicht genügend Schemadateien für das gewählte Framework.',
                        bundle_too_many_files:
                            'Dieses Projektbundle enthält zu viele Dateien.',
                        bundle_file_too_large:
                            'Eine Datei in diesem Projektbundle ist zu groß.',
                        bundle_total_too_large:
                            'Dieses Projektbundle ist insgesamt zu groß.',
                        parse_failed:
                            'Das Projektschema konnte nicht analysiert werden. Prüfen Sie das Archiv und versuchen Sie es erneut.',
                        network_failure:
                            'Die Importanfrage konnte nicht abgeschlossen werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
                        remote_failure:
                            'Der Importdienst hat einen unerwarteten Fehler zurückgegeben. Versuchen Sie es später erneut.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS Anweisungen',
                    title: 'Anweisungen',
                    step_1: 'Gehen Sie zu Tools > Optionen > Abfrageergebnisse > SQL Server.',
                    step_2: 'Wenn Sie "Ergebnisse in Raster" verwenden, ändern Sie die maximale Zeichenanzahl für Nicht-XML-Daten (auf 9999999 setzen).',
                },
            },

            cancel: 'Abbrechen',
            back: 'Zurück',
            // TODO: Translate
            empty_diagram: 'Leere Datenbank',
            continue: 'Weiter',
            import: 'Importieren',
        },

        share_diagram_dialog: {
            title: 'Diagramm teilen',
            description:
                'Laden Sie Mitarbeitende mit Bearbeiter- oder Leserzugriff ein. Sie benötigen bereits ein FoxalDB-Konto.',
            share_button: 'Teilen',
            empty_members: 'Noch keine Mitarbeitenden.',
            remove: 'Entfernen',
            roles: {
                owner: 'Eigentümer',
                editor: 'Bearbeiter',
                viewer: 'Leser',
            },
            add_member: {
                title: 'Mitarbeitenden hinzufügen',
                email_label: 'E-Mail',
                email_placeholder: 'E-Mail-Adresse',
                add: 'Hinzufügen',
                adding: 'Wird hinzugefügt…',
                cancel: 'Abbrechen',
                success: 'Freigabe aktualisiert.',
                helper: 'Bestehende FoxalDB-Nutzer erhalten sofort Zugriff. Andernfalls erstellen wir eine Einladung für diese E-Mail-Adresse. Rollen lassen sich im Freigabebereich ändern.',
            },
            invitations: {
                heading: 'Ausstehende Einladungen',
                pending: 'Ausstehend',
                expired: 'Abgelaufen',
                expires: 'Läuft ab am {{date}}',
                resend: 'Erneut senden',
                resending: 'Wird erneut gesendet…',
                renewed: 'Einladung erneuert.',
                revoke: 'Einladung widerrufen',
                role_failed:
                    'Die Rolle der Einladung konnte nicht geändert werden.',
                resend_failed: 'Die Einladung konnte nicht erneuert werden.',
                resend_limited:
                    'Bitte warten Sie, bevor Sie diese Einladung erneut senden.',
                revoke_failed: 'Die Einladung konnte nicht widerrufen werden.',
                load_failed: 'Einladungen konnten nicht geladen werden.',
            },
            errors: {
                load_failed: 'Mitarbeitende konnten nicht geladen werden.',
                add_failed: 'Mitarbeitende konnte nicht hinzugefügt werden.',
                role_failed:
                    'Die Rolle der Person konnte nicht geändert werden.',
                remove_failed: 'Die Person konnte nicht entfernt werden.',
            },
        },

        diagram_invitation: {
            title: 'Diagrammeinladung',
            loading: 'Einladung wird geladen…',
            invited_by: 'Eingeladen von',
            diagram: 'Diagramm',
            role: 'Rolle',
            sent_to: 'Gesendet an',
            expires: 'Läuft ab',
            create_account: 'Konto erstellen',
            sign_in: 'Anmelden',
            back: 'Zurück',
            wrong_account:
                'Diese Einladung wurde an {{invitedEmail}} gesendet. Sie sind als {{currentEmail}} angemeldet.',
            switch_account: 'Abmelden und Konto wechseln',
            accept: 'Einladung annehmen',
            accepting: 'Wird angenommen…',
            accepted: 'Diese Einladung wurde bereits angenommen.',
            open_diagram: 'Diagramm öffnen',
            expired: 'Diese Einladung ist abgelaufen.',
            revoked: 'Diese Einladung wurde widerrufen.',
            invalid: 'Dieser Einladungslink ist ungültig.',
            retry: 'Erneut versuchen',
            generic_error:
                'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
        },

        diagram_role: {
            owner: 'Inhaber',
            editor: 'Bearbeiter',
            viewer: 'Betrachter',
        },

        editor_role: {
            view_only: 'Nur Ansicht',
        },

        open_diagram_dialog: {
            title: 'Diagramm öffnen',
            description: 'Wählen Sie unten ein Diagramm zum Öffnen aus.',
            tabs: {
                device: 'Auf diesem Gerät',
                online: 'Online',
            },
            local_storage_indicator: {
                description:
                    'Dieses Diagramm ist nur in diesem Browser gespeichert.',
            },
            empty: {
                device: 'Keine Diagramme auf diesem Gerät.',
                online: 'Keine Online-Diagramme.',
                online_role_filter: 'Keine Online-Diagramme für diese Rolle.',
            },
            role_filter: {
                all: 'Alle Rollen',
                popover_title: 'Nach Rolle filtern',
                filter_button_aria: 'Rollenfilter öffnen',
                clear: 'Filter löschen',
            },
            guest_online_disabled:
                'Melden Sie sich an, um auf Ihre Online-Diagramme zuzugreifen.',
            table_columns: {
                database: 'Datenbank',
                name: 'Diagramm',
                role: 'Rolle',
                created_at: 'Erstellt',
                last_modified: 'Geändert',
                tables_count: 'Tabellen',
                actions: 'Aktionen',
            },
            cancel: 'Abbrechen',
            open: 'Öffnen',
            new_diagram: 'Neues Diagramm',
            put_online: {
                label: 'Online stellen',
                copy: 'Kopieren',
                move: 'Verschieben',
                sign_in_required:
                    'Melden Sie sich an, um dieses Diagramm online zu stellen',
            },
            errors: {
                put_online_failed:
                    'Diagramm konnte nicht online gestellt werden.',
                duplicate_failed: 'Diagramm konnte nicht dupliziert werden.',
                copy_to_device_failed:
                    'Diagramm konnte nicht auf dieses Gerät kopiert werden.',
            },
            diagram_actions: {
                open: 'Öffnen',
                duplicate: 'Duplizieren',
                copy_to_device: 'Auf dieses Gerät kopieren',
                delete: 'Löschen',
            },
        },

        export_wizard: {
            filter: {
                back: 'Zurück',
                mode: {
                    none: 'Kein Filter',
                    current: 'Aktueller Filter',
                    custom: 'Benutzerdefinierter Filter',
                    saved: 'Gespeicherter Filter',
                },
                trigger: {
                    none: 'Exportfilter',
                    current: 'Aktueller Editorfilter',
                    custom: 'Benutzerdefinierter Exportfilter',
                    saved: 'Gespeicherter Filter: {{name}}',
                    saved_missing: 'Gespeicherter Filter nicht verfügbar',
                },
                custom: {
                    use_draft: 'Diesen benutzerdefinierten Filter verwenden',
                },
                saved: {
                    search_placeholder: 'Filter suchen…',
                    search_aria: 'Gespeicherte Filter suchen',
                    empty: 'Noch keine gespeicherten Filter.',
                    invalid:
                        'Dieser gespeicherte Filter ist für dieses Diagramm ungültig.',
                },
                block: {
                    custom_inactive:
                        'Fügen Sie eine vollständige Bedingung hinzu oder wählen Sie einen anderen Filtermodus.',
                    current_inactive:
                        'Der Editorfilter ist leer. Wählen Sie einen anderen Exportfilter.',
                    saved_missing:
                        'Dieser gespeicherte Filter ist nicht mehr verfügbar.',
                    saved_invalid:
                        'Dieser gespeicherte Filter kann nicht angewendet werden.',
                    too_complex: 'Dieser Filter ist zu komplex für den Export.',
                    invalid_references:
                        'Dieser Filter verweist auf fehlende Diagrammelemente.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} vom Export ausgeschlossene CHECK-Constraint',
                    trigger_aria_other:
                        '{{count}} vom Export ausgeschlossene CHECK-Constraints',
                },
                tooltip: {
                    title_one: '{{count}} CHECK-Constraint ausgeschlossen',
                    title_other: '{{count}} CHECK-Constraints ausgeschlossen',
                    excluded_field_one:
                        'Diese Constraint verwendet ein durch den Filter ausgeschlossenes Feld.',
                    excluded_field_other:
                        'Diese Constraints verwenden durch den Filter ausgeschlossene Felder.',
                    unverified_one:
                        'Die von dieser Constraint verwendeten Felder konnten nicht sicher identifiziert werden.',
                    unverified_other:
                        'Die von diesen Constraints verwendeten Felder konnten nicht sicher identifiziert werden.',
                    invalid_expression_one:
                        'Diese Constraint konnte nicht validiert werden.',
                    invalid_expression_other:
                        'Diese Constraints konnten nicht validiert werden.',
                    local_policy:
                        'Die CHECK-Analyse ist für lokale Diagramme bei partiellen Tabellenexporten nicht verfügbar.',
                    service_unavailable:
                        'Der Analysedienst ist vorübergehend nicht verfügbar. Nicht verifizierte Constraints wurden vorsorglich ausgeschlossen.',
                    unsupported_dialect:
                        'Die CHECK-Analyse wird für diesen Datenbankdialekt nicht unterstützt.',
                    resource_limit:
                        'Das Diagramm war zu groß für die Analyse. Nicht verifizierte Constraints wurden ausgeschlossen.',
                    show_details: 'Klicken Sie für Details.',
                },
                popover: {
                    title_one: 'Ausgeschlossene CHECK-Constraint ({{count}})',
                    title_other:
                        'Ausgeschlossene CHECK-Constraints ({{count}})',
                    close_aria: 'Details zu CHECK-Ausschlüssen schließen',
                },
                detail: {
                    excluded_field_one:
                        'Durch den Filter ausgeschlossenes Feld: {{field}}',
                    excluded_fields_other:
                        'Durch den Filter ausgeschlossene Felder: {{fields}}',
                    excluded_field_unknown:
                        'Diese Constraint verwendet durch den Filter ausgeschlossene Felder.',
                    unverified:
                        'Die Abhängigkeiten dieser Constraint konnten nicht ermittelt werden.',
                    invalid_expression:
                        'Diese Constraint konnte nicht validiert werden.',
                    unsupported_dialect:
                        'Die CHECK-Analyse wird für diesen Datenbankdialekt nicht unterstützt.',
                    analysis_unavailable:
                        'Diese Constraint konnte für diesen Export nicht verifiziert werden.',
                    resource_limit:
                        'Diese Constraint konnte nicht analysiert werden, weil das Diagramm die Analysegrenzen überschreitet.',
                },
            },
            title: 'Exportieren',
            description:
                'Wählen Sie ein Format zum Exportieren Ihres Diagramms.',
            back: 'Zurück',
            export: 'Exportieren',
            generated_files: {
                close_preview: 'Vorschau schließen',
                close_preview_aria: 'Dateivorschau schließen',
            },
            sql: {
                target_step: {
                    title: 'SQL exportieren',
                    description:
                        'Wählen Sie eine Zieldatenbank für Ihr {{database}}-Diagramm.',
                    source_label: 'Quelldatenbank: {{database}}',
                    same_dialect_description:
                        'Als {{database}}-DDL exportieren',
                    cross_dialect_description:
                        'Von {{source}} nach {{target}} konvertieren',
                },
                unsupported_source: {
                    title: 'SQL-Export ist für {{database}} nicht verfügbar',
                    description:
                        'Deterministischer SQL-Export wird für diesen Datenbanktyp in FoxalDB nicht unterstützt.',
                },
                preview_step: {
                    title: 'SQL-Vorschau',
                    description:
                        'Überprüfen Sie das generierte {{database}}-Skript.',
                    target_label: 'Ziel: {{database}}',
                    generating: '{{database}}-SQL wird generiert...',
                    download: 'SQL herunterladen',
                    error: 'SQL konnte nicht generiert werden. Bitte versuchen Sie es erneut.',
                    empty: 'Für das aktuelle Diagramm wurde kein SQL generiert.',
                },
            },
            sections: {
                database: 'Datenbank',
                framework: 'Framework',
                portable: 'Schema',
                visual: 'Visuell',
            },
            targets: {
                unsupported_framework:
                    'Export {{framework}} nicht kompatibel mit der Datenbank des Diagramms',
                sql: {
                    title: 'SQL',
                    description:
                        'DDL-Skript der Datenbank für das aktuelle Diagramm',
                    description_generic: 'Datenbank-DDL-Skript',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Portable DBML-Schemadatei',
                    coming_soon:
                        'Dateiexport demnächst verfügbar. DBML in der Seitenleiste anzeigen und kopieren.',
                },
                framework: {
                    coming_soon:
                        'Für einen zukünftigen Export-Meilenstein geplant.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Portable FoxalDB-Diagrammdatei',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'ZIP-Archiv mit Laravel-Migrationen',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma-Schema-Export',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core-Export',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby-on-Rails-Schema-Export',
                },
                django: {
                    title: 'Django',
                    description: 'Django-6.1-App-Export zum direkten Einbinden',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle-0.45-Schema-Paketexport',
                },
                png: {
                    title: 'PNG',
                    description: 'Rasterbild',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Rasterbild',
                },
                svg: {
                    title: 'SVG',
                    description: 'SVG-Momentaufnahme des Diagramms',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Überprüfen Sie das generierte DBML-Schema.',
                    generating: 'DBML wird generiert...',
                    download: 'DBML herunterladen',
                    error: 'DBML konnte nicht generiert werden. Bitte versuchen Sie es erneut.',
                    empty: 'Für das aktuelle Diagramm wurde kein DBML generiert.',
                },
            },
            json: {
                download_step: {
                    description:
                        'Exportieren Sie eine portable Kopie dieses Diagramms.',
                    explanation:
                        'Das vollständige Diagramm wird exportiert. Das Importieren dieser Datei erstellt ein neues Diagramm; das aktuelle Diagramm wird nicht überschrieben.',
                    filename_label: 'Dateiname: {{filename}}',
                    download: 'JSON herunterladen',
                    loading: 'JSON-Vorschau wird geladen...',
                    empty: 'Keine Tabellen oder Ansichten entsprechen dem aktuellen Exportfilter.',
                },
            },
            visual: {
                preview: {
                    title: 'Vorschau',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Keine Tabellen oder Ansichten entsprechen dem aktuellen Exportfilter.',
                },
                options_step: {
                    description:
                        'Wählen Sie, wie dieses {{format}}-Bild exportiert werden soll.',
                    explanation:
                        'Exportieren Sie ein gefiltertes Diagrammbild mit Live-Vorschau.',
                    show_views: 'Ansichten anzeigen',
                    show_views_description:
                        'Datenbankansichten einbeziehen, wenn sie den Exportfilter erfüllen.',
                    show_areas: 'Bereiche anzeigen',
                    show_areas_description:
                        'Bereichsrahmen zeichnen. Ausblenden verschiebt Tabellen nicht.',
                    show_notes: 'Notizen anzeigen',
                    show_notes_description:
                        'Diagrammnotizen im exportierten Bild einbeziehen.',
                    filename_label: 'Dateiname: {{filename}}',
                    extent_label: 'Exportbereich',
                    extent_diagram: 'Vollständiges Diagramm',
                    extent_diagram_description:
                        'Das gesamte aktuell dargestellte Diagramm einschließen, auch Tabellen außerhalb der aktuellen Ansicht.',
                    extent_viewport: 'Aktuelle Ansicht',
                    extent_viewport_description:
                        'Nur das exportieren, was derzeit auf der Zeichenfläche sichtbar ist.',
                    scale_label: 'Skalierung',
                    scale_description:
                        'Multipliziert die Exportauflösung.\n2x verdoppelt Breite und Höhe in Pixeln.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Hintergrundmuster einschließen',
                    pattern_description:
                        'Ein dezentes Gittermuster zum Hintergrund hinzufügen.',
                    transparent: 'Transparenter Hintergrund',
                    transparent_description:
                        'PNG ohne einfarbigen Hintergrund exportieren.',
                    svg_limitation:
                        'Dieses SVG ist eine Browser-Momentaufnahme des Diagramms,\nkeine vollständig bearbeitbare Vektordatei.',
                    svg_limitation_aria: 'Hinweise zu SVG-Exportbeschränkungen',
                    export: 'Exportieren',
                    generating: 'Bild wird erzeugt...',
                    error: 'Das Bild konnte nicht exportiert werden. Bitte erneut versuchen.',
                    error_canvas:
                        'Die Diagramm-Zeichenfläche zum Exportieren wurde nicht gefunden.',
                    error_too_large:
                        'Dieses Diagramm ist zu groß für den Export mit {{scale}}. Verringern Sie die Skalierung oder exportieren Sie die aktuelle Ansicht.',
                    error_empty:
                        'Auf der Zeichenfläche gibt es nichts zu exportieren.',
                },
            },
            prisma: {
                unsupported_database:
                    'Prisma-Export ist für den aktuellen Datenbanktyp nicht verfügbar.',
                version_step: {
                    title: 'Prisma-Version',
                    description:
                        'Wählen Sie die Prisma-Hauptversion für Ihren schema.prisma-Export.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Empfohlen',
                    prisma_6: 'Prisma 6',
                    continue: 'Weiter',
                },
                preview_step: {
                    description: 'Überprüfen Sie das generierte Prisma-Schema.',
                    generating: 'Prisma-Schema wird generiert...',
                    download: 'schema.prisma herunterladen',
                    generation_error:
                        'Prisma-Schema konnte nicht generiert werden. Bitte erneut versuchen.',
                    empty: 'Für das aktuelle Diagramm wurde kein Prisma-Schema generiert.',
                    limitations: 'Einschränkungen',
                    errors: {
                        unsupported_database:
                            'Prisma-Export wird für diesen Datenbanktyp nicht unterstützt.',
                        empty_diagram:
                            'Das Diagramm enthält keine exportierbaren Tabellen.',
                        invalid_primary_key:
                            'Eine Tabelle hat eine ungültige Primärschlüsselkonfiguration.',
                        unsupported_structural_field:
                            'Ein Primär- oder Fremdschlüssel verwendet einen nicht unterstützten Feldtyp.',
                        invalid_enum:
                            'Eine Enum-Definition konnte nicht exportiert werden.',
                    },
                    notes: {
                        view_skipped:
                            'Datenbankansichten werden nicht in Prisma-Schemas exportiert.',
                        schema_namespace_unsupported:
                            'Tabellenschemata/Namespaces werden in diesem Export nicht abgebildet.',
                        unsupported_field_omitted:
                            'Einige nicht unterstützte Felder wurden ausgelassen.',
                        unsupported_default_omitted:
                            'Einige nicht unterstützte Standardwerte wurden ausgelassen.',
                        unsupported_index_omitted:
                            'Einige Indizes wurden ausgelassen.',
                        relation_skipped:
                            'Eine Beziehung konnte nicht exportiert werden.',
                        relation_degraded:
                            'Eine Beziehung wurde mit reduzierter Genauigkeit exportiert.',
                        composite_fk_unsupported:
                            'Zusammengesetzte Fremdschlüssel werden nicht unterstützt.',
                        many_to_many_label_only:
                            'N:M-Beziehungen ohne Verknüpfungstabelle werden nur als Beschriftung exportiert.',
                        set_null_omitted:
                            'ON DELETE SET NULL wurde ausgelassen, wo nicht unterstützt.',
                        enum_skipped:
                            'Ein Enum konnte nicht exportiert werden.',
                        composite_type_skipped:
                            'Ein zusammengesetzter Typ konnte nicht exportiert werden.',
                    },
                    notes_grouped: {
                        schema_namespace_unsupported:
                            'Tabellenschemata/Namespaces werden in diesem Export nicht abgebildet. ({{count}} Tabellen)',
                        relation_skipped:
                            'Einige Beziehungen konnten nicht exportiert werden. ({{count}})',
                        relation_degraded:
                            'Einige Beziehungen wurden mit reduzierter Genauigkeit exportiert. ({{count}})',
                        composite_fk_unsupported:
                            'Zusammengesetzte Fremdschlüssel werden nicht unterstützt. ({{count}})',
                        many_to_many_label_only:
                            'Many-to-Many-Beziehungen ohne Verknüpfungstabelle werden nur als Beschriftung exportiert. ({{count}})',
                        set_null_omitted:
                            'ON DELETE SET NULL wurde dort weggelassen, wo es nicht unterstützt wird. ({{count}})',
                        view_skipped:
                            'Datenbankansichten werden nicht in Prisma-Schemata exportiert. ({{count}})',
                        unsupported_field_omitted:
                            'Einige nicht unterstützte Felder wurden weggelassen. ({{count}})',
                        unsupported_default_omitted:
                            'Einige nicht unterstützte Standardwerte wurden weggelassen. ({{count}})',
                        unsupported_index_omitted:
                            'Einige Indizes wurden weggelassen. ({{count}})',
                        enum_skipped:
                            'Einige Enumerationen konnten nicht exportiert werden. ({{count}})',
                        composite_type_skipped:
                            'Einige zusammengesetzte Typen konnten nicht exportiert werden. ({{count}})',
                        with_count: '{{message}} ({{count}})',
                    },
                },
            },
            ef_core: {
                unsupported_database:
                    'Der EF-Core-Export ist für den aktuellen Datenbanktyp nicht verfügbar.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'Über diesen EF-Core-Export',
                    export_info:
                        'Dieser Export erzeugt ein EF-Core-10-Modellprojekt (.NET 10).\nMigrationen sind nicht enthalten.\nErstellen Sie sie lokal mit der EF-Core-CLI aus dem exportierten Projekt.',
                    explanation:
                        'Exportieren Sie ein EF-Core-10-Modellprojekt (.NET 10). Der Datenbankanbieter wird aus dem aktuellen Diagramm abgeleitet. Es werden keine Migrationen erzeugt; Sie können sie lokal aus dem exportierten Projekt erstellen.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Anbieter: {{provider}}',
                    migrations_not_generated:
                        'Dieser Export enthält keine Migrationen. Verwenden Sie das erzeugte Projekt, um Migrationen lokal mit der EF-Core-CLI zu erstellen.',
                    namespace: 'Namespace',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Wurzel-C#-Namespace für das erzeugte Projekt.\nLeer lassen, damit der Server einen Namen aus dem Diagrammnamen wählt.',
                    namespace_help_aria: 'Hilfe zum Namespace',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'Name der DbContext-Klasse.\nLeer lassen, um AppDbContext zu verwenden.',
                    db_context_help_aria: 'Hilfe zum DbContext',
                    export: 'Exportieren',
                    generating: 'EF-Core-Projekt wird erzeugt…',
                    error_rate_limited:
                        'Zu viele Exportanfragen. Bitte warten Sie einen Moment und versuchen Sie es erneut.',
                    error_unexpected:
                        'Das EF-Core-Projekt konnte nicht exportiert werden. Bitte versuchen Sie es erneut.',
                    error_semantic:
                        'Das EF-Core-Projekt konnte nicht erzeugt werden.',
                    error_unauthenticated:
                        'Sie müssen angemeldet sein, um EF-Core-Projekte zu exportieren.',

                    errors: {
                        empty_diagram:
                            'Das Diagramm enthält keine exportierbaren Tabellen.',
                    },
                },
                result_step: {
                    description:
                        'Überprüfen Sie das generierte EF Core-Projekt.',
                    success: 'EF-Core-Projekt erzeugt.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Anbieter: {{provider}}',
                    generated_files: 'Erzeugte Dateien ({{count}})',
                    notes: 'Hinweise',
                    download_zip: 'ZIP herunterladen',
                    error_unsafe_path:
                        'Der Export enthält einen unsicheren Dateipfad und wurde nicht heruntergeladen.',
                    error_empty_files: 'Der Export enthielt keine Dateien.',
                },
            },
            rails: {
                unsupported_database:
                    'Der Rails-Export ist für den aktuellen Datenbanktyp nicht verfügbar.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'Über diesen Rails-Export',
                    export_info:
                        'Dieser Export ist eine aktuelle Schema-Basis für Rails 8.1, keine rekonstruierte Migrationshistorie. Wenden Sie ihn gemäß der erzeugten README auf eine neue oder vorhandene Rails-App an.',
                    explanation:
                        'Dieser Export ist eine aktuelle Schema-Basis für Rails 8.1, keine rekonstruierte Migrationshistorie. Wenden Sie ihn gemäß der erzeugten README auf eine neue oder vorhandene Rails-App an.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Anbieter: {{provider}}',
                    generating: 'Rails-Paket wird erzeugt…',
                    success: 'Rails-8.1-Paket erzeugt.',
                    generated_files: 'Erzeugte Dateien ({{count}})',
                    notes_heading: 'Hinweise',
                    notes: railsExportNoteMessages,
                    download_zip: 'ZIP herunterladen',
                    retry: 'Erneut versuchen',
                    error_semantic:
                        'Das Rails-Paket konnte nicht erzeugt werden.',
                    error_unauthenticated:
                        'Sie müssen angemeldet sein, um Rails-Pakete zu exportieren.',
                    error_invalid_request:
                        'Das Diagramm konnte nicht exportiert werden. Es ist möglicherweise ungültig oder zu groß.',
                    error_rate_limited:
                        'Zu viele Exportanfragen. Bitte warten Sie einen Moment und versuchen Sie es erneut.',
                    error_unexpected:
                        'Das Rails-Paket konnte nicht exportiert werden. Bitte versuchen Sie es erneut.',
                    error_unsafe_path:
                        'Der Export enthält einen unsicheren Dateipfad und wurde nicht heruntergeladen.',
                    error_empty_files: 'Der Export enthielt keine Dateien.',
                    error_invalid_package:
                        'Das erzeugte Paket ist ungültig und wurde nicht heruntergeladen.',

                    errors: {
                        empty_diagram:
                            'Das Diagramm enthält keine exportierbaren Tabellen.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Der Django-Export unterstützt derzeit PostgreSQL, MySQL, MariaDB und SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'Über diesen Django-Export',
                    export_info:
                        'Dieser Export ist eine Django-App zum direkten Einbinden (`foxaldb_models`). 0001_initial.py ist eine Ausgangsmigration des aktuellen Schemas, keine rekonstruierte Django-Migrationshistorie. Die Laufzeitvalidierung gegen Django 6.1.3 deckt SQLite, PostgreSQL, MySQL und MariaDB ab.',
                    explanation:
                        'Dieser Export ist eine Django-App zum direkten Einbinden (`foxaldb_models`). 0001_initial.py ist eine Ausgangsmigration des aktuellen Schemas, keine rekonstruierte Django-Migrationshistorie. Die Laufzeitvalidierung gegen Django 6.1.3 deckt SQLite, PostgreSQL, MySQL und MariaDB ab.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Anbieter: {{provider}}',
                    package_type:
                        'Paket: Django-App zum direkten Einbinden (`foxaldb_models`)',
                    generating: 'Django-Paket wird erzeugt…',
                    success: 'Django-6.1-Paket erzeugt.',
                    generated_files: 'Erzeugte Dateien ({{count}})',
                    notes_heading: 'Hinweise',
                    warnings_heading: 'Warnungen ({{count}})',
                    adaptations_heading_one: 'Technische Anpassung',
                    adaptations_heading_other:
                        'Technische Anpassungen ({{count}})',
                    path_label: 'Pfad: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'ZIP herunterladen',
                    retry: 'Erneut versuchen',
                    error_semantic:
                        'Das Django-Paket konnte nicht erzeugt werden.',
                    error_unauthenticated:
                        'Sie müssen angemeldet sein, um Django-Pakete zu exportieren.',
                    error_invalid_request:
                        'Das Diagramm konnte nicht exportiert werden. Es ist möglicherweise ungültig oder zu groß.',
                    error_rate_limited:
                        'Zu viele Exportanfragen. Bitte warten Sie einen Moment und versuchen Sie es erneut.',
                    error_unexpected:
                        'Der Django-Export ist auf dem Server fehlgeschlagen. Bitte versuchen Sie es erneut.',
                    error_network:
                        'Der Server ist nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
                    error_unsafe_path:
                        'Der Export enthält einen unsicheren Dateipfad und wurde nicht heruntergeladen.',
                    error_empty_files: 'Der Export enthielt keine Dateien.',
                    error_invalid_package:
                        'Das erzeugte Paket ist ungültig und wurde nicht heruntergeladen.',
                    errors: {
                        unsupported_database:
                            'Der Django-Export ist für diesen Datenbanktyp nicht verfügbar.',
                        empty_diagram:
                            'Das Diagramm hat keine exportierbaren Tabellen.',
                        unsupported_structural_field:
                            'Ein Primärschlüsselfeld auf „{{path}}“ kann in Django nicht dargestellt werden.',
                        mysql_catalog_collision:
                            'MySQL-Kataloge kollidieren nach Entfernen des Katalogs für „{{path}}“.',
                        mariadb_catalog_collision:
                            'MariaDB-Kataloge kollidieren nach Entfernen des Katalogs für „{{path}}“.',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Der Drizzle-Export unterstützt derzeit PostgreSQL, MySQL, MariaDB und SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'Über diesen Drizzle-Export',
                    export_info:
                        'Dieser Export ist ein Drizzle-Schema-Paket. schema.ts ist die Quelle der Wahrheit. drizzle.config.ts ist ohne Zugangsdaten (nur Dialekt, Schema-Pfad und Ausgabeverzeichnis). Die SQL-Migrationshistorie wird nicht rekonstruiert. Die Laufzeitprüfung mit drizzle-kit deckt SQLite, PostgreSQL, MySQL und MariaDB ab.',
                    explanation:
                        'Dieser Export ist ein Drizzle-Schema-Paket. schema.ts ist die Quelle der Wahrheit. drizzle.config.ts ist ohne Zugangsdaten (nur Dialekt, Schema-Pfad und Ausgabeverzeichnis). Die SQL-Migrationshistorie wird nicht rekonstruiert. Die Laufzeitprüfung mit drizzle-kit deckt SQLite, PostgreSQL, MySQL und MariaDB ab.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Anbieter: {{provider}}',
                    package_type:
                        'Paket: Drizzle-Schema (schema.ts + drizzle.config.ts)',
                    generating: 'Drizzle-Paket wird erzeugt…',
                    success: 'Drizzle-Paket erzeugt.',
                    generated_files: 'Erzeugte Dateien ({{count}})',
                    notes_heading: 'Hinweise',
                    warnings_heading: 'Warnungen ({{count}})',
                    adaptations_heading_one: 'Technische Anpassung',
                    adaptations_heading_other:
                        'Technische Anpassungen ({{count}})',
                    path_label: 'Pfad: {{path}}',
                    unknown_note:
                        'Ein zusätzlicher Exporthinweis wurde zurückgegeben und konnte nicht lokalisiert werden.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'ZIP herunterladen',
                    retry: 'Erneut versuchen',
                    error_semantic:
                        'Das Drizzle-Paket konnte nicht erzeugt werden.',
                    error_unauthenticated:
                        'Sie müssen angemeldet sein, um Drizzle-Pakete zu exportieren.',
                    error_invalid_request:
                        'Das Diagramm konnte nicht exportiert werden. Es ist möglicherweise ungültig oder zu groß.',
                    error_rate_limited:
                        'Zu viele Exportanfragen. Bitte warten Sie einen Moment und versuchen Sie es erneut.',
                    error_unexpected:
                        'Der Drizzle-Export ist auf dem Server fehlgeschlagen. Bitte versuchen Sie es erneut.',
                    error_network:
                        'Der Server ist nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
                    error_unsafe_path:
                        'Der Export enthält einen unsicheren Dateipfad und wurde nicht heruntergeladen.',
                    error_empty_files: 'Der Export enthielt keine Dateien.',
                    error_invalid_package:
                        'Das erzeugte Paket ist ungültig und wurde nicht heruntergeladen.',
                    errors: {
                        unsupported_database:
                            'Der Drizzle-Export ist für diesen Datenbanktyp nicht verfügbar.',
                        empty_diagram:
                            'Das Diagramm hat keine exportierbaren Tabellen.',
                        unsupported_structural_field:
                            'Ein Primärschlüssel- oder Strukturfeld auf „{{path}}“ kann in Drizzle nicht dargestellt werden.',
                        mysql_catalog_collision:
                            'Mehrere MySQL-Kataloge enthalten dieselbe physische Tabelle „{{path}}“ und können nicht sicher zu einem Drizzle-MySQL-Schema zusammengeführt werden.',
                        mariadb_catalog_collision:
                            'Mehrere MariaDB-Kataloge enthalten dieselbe physische Tabelle „{{path}}“ und können nicht sicher zu einem Drizzle-MariaDB-Schema zusammengeführt werden.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Wählen Sie, wie Laravel-Migrationen exportiert werden sollen.',
                    explanation:
                        'Erzeugen Sie ein ZIP mit Laravel-Migrationsdateien aus dem aktuellen Diagramm.',
                    filename_label: 'Dateiname: {{filename}}',
                    laravel_version: 'Laravel-Version',
                    version_recommended: 'Empfohlen',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy-Version',
                    legacy_warning_description:
                        'Diese Laravel-Version erhält keine Sicherheitsupdates mehr. Die Struktur der Migrationen wird geprüft, die Ausführung auf dieser Version wird jedoch nicht mehr automatisch getestet.',
                    include_indexes: 'Tabellenindizes einschließen',
                    include_indexes_description:
                        'Explizite Tabellenindex-Definitionen exportieren.\nEindeutige Einschränkungen auf Feldebene werden immer einbezogen.',
                    include_foreign_keys: 'Fremdschlüssel einschließen',
                    include_foreign_keys_description:
                        'Separate Migrationsdateien für Fremdschlüssel exportieren.',
                    export: 'Exportieren',
                    generating: 'Laravel-Migrationen werden erzeugt...',
                    error: 'Laravel-Migrationen konnten nicht exportiert werden. Bitte erneut versuchen.',
                    error_unauthenticated:
                        'Sie müssen angemeldet sein, um Laravel-Migrationen zu exportieren.',
                    error_forbidden:
                        'Sie haben keine Berechtigung, dieses Diagramm zu exportieren.',
                    error_not_found: 'Dieses Diagramm wurde nicht gefunden.',
                    error_empty:
                        'Dieses Diagramm hat keine exportierbaren Tabellen.',
                    error_invalid:
                        'Das Diagramm konnte nicht exportiert werden. Prüfen Sie das Schema und versuchen Sie es erneut.',
                    error_network:
                        'Der Server war nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
                },
            },
        },

        export_dialog: {
            title: 'Exportieren',
            description:
                'Wählen Sie ein Format zum Exportieren Ihres Diagramms.',
            schema_code_section: 'Schema / Code',
            visual_section: 'Visuell',
            sql: {
                title: 'SQL',
                description:
                    'DDL-Skript der Datenbank für das aktuelle Diagramm',
                description_generic: 'Datenbank-DDL-Skript',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'Dateiexport folgt bald. DBML in der Seitenleiste anzeigen und kopieren.',
            },
            diagram_json: {
                title: 'Diagramm-JSON',
                description: 'Portable FoxalDB-Diagrammdatei',
            },
            laravel_migrations: {
                title: 'Laravel-Migrationen',
                description: 'ZIP-Archiv mit Laravel-Migrationen',
            },
            png: {
                title: 'PNG',
                description: 'Rasterbild',
            },
            jpg: {
                title: 'JPG',
                description: 'Rasterbild',
            },
            svg: {
                title: 'SVG',
                description: 'Vektorbild',
            },
        },

        export_sql_dialog: {
            title: 'SQL exportieren',
            description:
                'Exportieren Sie das Schema Ihres Diagramms in ein {{databaseType}} Skript',
            close: 'Schließen',
            loading: {
                text: 'Die KI generiert SQL für {{databaseType}}...',
                description: 'Dies sollte bis zu 30 Sekunden dauern.',
            },
            error: {
                message:
                    'Fehler beim Generieren des SQL-Skripts. Bitte versuchen Sie es später erneut.',
                description:
                    'Verwenden Sie Ihren OPENAI_TOKEN, siehe Anleitung <0>hier</0>.',
            },
        },

        create_relationship_dialog: {
            title: 'Beziehung erstellen',
            primary_table: 'Primäre Tabelle',
            primary_field: 'Primäres Feld',
            referenced_table: 'Referenzierte Tabelle',
            referenced_field: 'Referenziertes Feld',
            primary_table_placeholder: 'Tabelle auswählen',
            primary_field_placeholder: 'Feld auswählen',
            referenced_table_placeholder: 'Tabelle auswählen',
            referenced_field_placeholder: 'Feld auswählen',
            no_tables_found: 'Keine Tabellen gefunden',
            no_fields_found: 'Keine Felder gefunden',
            create: 'Erstellen',
            cancel: 'Abbrechen',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Dieses Schema sieht wie {{detected}} aus, aber dieses Diagramm ist {{selected}}.',
                    description:
                        'Import über verschiedene Datenbanken wird noch nicht unterstützt.',
                    cancel: 'Abbrechen',
                },
                ambiguous: {
                    description:
                        'Der SQL-Dialekt konnte nicht automatisch erkannt werden. Bestätigen Sie, wie dieses Schema für das aktuelle {{selected}}-Diagramm interpretiert werden soll.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'Schema auswählen',
            description:
                'Mehrere Schemas sind derzeit angezeigt. Wählen Sie eines für die neue Tabelle aus.',
            cancel: 'Abbrechen',
            confirm: 'Bestätigen',
        },

        update_table_schema_dialog: {
            title: 'Schema ändern',
            description: 'Schema der Tabelle "{{tableName}}" ändern',
            cancel: 'Abbrechen',
            confirm: 'Ändern',
        },
        create_table_schema_dialog: {
            title: 'Neues Schema erstellen',
            description:
                'Es existieren noch keine Schemas. Erstellen Sie Ihr erstes Schema, um Ihre Tabellen zu organisieren.',
            create: 'Erstellen',
            cancel: 'Abbrechen',
        },
        // TODO: Translate
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Dieses Diagramm konnte nicht geöffnet werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
                load_local_failed:
                    'Das Diagramm auf diesem Gerät konnte nicht geladen werden. Bitte erneut versuchen.',
                load_remote_failed:
                    'Ihre Online-Diagramme konnten nicht geladen werden. Bitte erneut versuchen.',
                session_restore_failed:
                    'Ihre Sitzung konnte nicht wiederhergestellt werden. Bitte erneut versuchen.',
            },
            recovery: {
                retry: 'Erneut versuchen',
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
                description:
                    'Beim Export ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.',
            },
        },
        import_diagram_dialog: {
            title: 'Diagramm wiederherstellen',
            description:
                'Laden Sie eine JSON-Sicherungsdatei des Diagramms hoch. Es wird ein neues Diagramm erstellt; das geöffnete Diagramm wird nicht ersetzt oder zusammengeführt.',
            cancel: 'Abbrechen',
            import: 'Wiederherstellen',
            error: {
                title: 'Diagramm konnte nicht wiederhergestellt werden',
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
            one_to_one: 'Ein zu Eins (1:1)',
            one_to_many: 'Ein zu Viele (1:n)',
            many_to_one: 'Viele zu Eins (n:1)',
            many_to_many: 'Viele zu Viele (n:m)',
        },

        canvas_context_menu: {
            new_table: 'Neue Tabelle',
            new_view: 'Neue Ansicht',
            new_relationship: 'Neue Beziehung',
            new_area: 'Neuer Bereich',
            new_note: 'Neue Notiz',
        },

        table_node_context_menu: {
            edit_table: 'Tabelle bearbeiten',
            duplicate_table: 'Tabelle duplizieren',
            delete_table: 'Tabelle löschen',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'In Bereich verschieben',
            no_area: 'Kein Bereich',
        },

        // TODO: Add translations
        snap_to_grid_tooltip: 'Snap to Grid (Hold {{key}})',

        editing_conflict: {
            one: '{{name}} bearbeitet dies ebenfalls.',
            two: '{{name1}} und {{name2}} bearbeiten dies ebenfalls.',
            many: '{{name}} und {{count}} weitere bearbeiten dies ebenfalls.',
            fallback_name: 'Kollaborator',
            last_writer_wins:
                'Änderungen sind nicht gesperrt. Die zuletzt gespeicherte Bearbeitung gewinnt.',
        },

        tool_tips: {
            double_click_to_edit: 'Doppelklicken zum Bearbeiten',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Entwerfen, visualisieren und teilen Sie Ihre Datenbankdiagramme.',
                support:
                    'Starten Sie direkt im Browser, oder melden Sie sich an, um Diagramme online zu speichern und zusammenzuarbeiten.',
                guest_note:
                    'Ohne Konto bleiben Ihre Diagramme in diesem Browser.',
                online_diagram:
                    'Melden Sie sich an, um dieses Online-Diagramm zu öffnen.',
            },
            dialog: {
                account_title: 'Konto',
                login_title: 'Bei FoxalDB anmelden',
                register_title: 'FoxalDB-Konto erstellen',
                account_description: 'Verwalten Sie Ihre aktuelle Sitzung.',
                login_description:
                    'Melden Sie sich an, um mehr Diagramme zu speichern und zu synchronisieren.',
                register_description:
                    'Erstellen Sie ein Konto, um mehr Diagramme zu speichern.',
                checking_session: 'Sitzung wird geprüft...',
                continue_without_account: 'Ohne Konto fortfahren',
                back: 'Zurück',
            },
            login: {
                title: 'Anmelden',
                email_label: 'E-Mail',
                password_label: 'Passwort',
                submit: 'Anmelden',
                submitting: 'Anmeldung...',
                switch_to_register: 'Registrieren',
                forgot_password: 'Passwort vergessen?',
                no_account: 'Noch kein Konto?',
            },
            password_visibility: {
                show: 'Passwort anzeigen',
                hide: 'Passwort verbergen',
            },
            register: {
                title: 'Registrieren',
                first_name_label: 'Vorname',
                last_name_label: 'Nachname',
                email_label: 'E-Mail',
                password_label: 'Passwort',
                password_confirmation_label: 'Passwort bestätigen',
                submit: 'Konto erstellen',
                submitting: 'Konto wird erstellt...',
                switch_to_login: 'Anmelden',
                already_have_account: 'Sie haben bereits ein Konto?',
                accept_terms:
                    'Ich akzeptiere die <terms>Nutzungsbedingungen</terms> und bestätige, dass ich die <privacy>Datenschutzerklärung</privacy> gelesen habe.',
                accept_terms_required:
                    'Akzeptieren Sie die Nutzungsbedingungen, um ein Konto zu erstellen.',
            },
            account: {
                signed_in_as: 'Angemeldet als',
                logout: 'Abmelden',
                back_to_editor: 'Zurück zum Editor',
            },
            settings: {
                title: 'Benutzereinstellungen',
                description:
                    'Aktualisieren Sie Ihre persönlichen Daten und Ihr Passwort.',
                change_password_heading: 'Passwort ändern',
                current_password_label: 'Aktuelles Passwort',
                new_password_label: 'Neues Passwort',
                password_confirmation_label: 'Neues Passwort bestätigen',
                first_name_label: 'Vorname',
                last_name_label: 'Nachname',
                email_label: 'E-Mail-Adresse',
                email_change_password_hint:
                    'Geben Sie Ihr aktuelles Passwort ein, um Ihre E-Mail-Adresse zu ändern. Die neue Adresse muss bestätigt werden.',
                email_change_success_description:
                    'Ihre E-Mail-Adresse wurde aktualisiert. Bestätigen Sie die neue Adresse, bevor Sie Funktionen nutzen, die eine bestätigte E-Mail erfordern.',
                submit: 'Speichern',
                submitting: 'Speichern...',
                success_title: 'Profil aktualisiert',
                success_description: 'Ihr Profil wurde gespeichert.',
                diagram_creation: {
                    heading: 'Neue Diagramme',
                    description:
                        'Wenn Sie angemeldet ein Diagramm erstellen, kann FoxalDB einen Standardspeicherort verwenden oder jedes Mal nachfragen.',
                    ask_each_time: 'Jedes Mal fragen',
                    prefer_device: 'Standard: Dieses Gerät (Browser)',
                    prefer_online: 'Standard: Mein FoxalDB-Konto (online)',
                    saving: 'Einstellung wird gespeichert…',
                    reset_success_title: 'Einstellung aktualisiert',
                    reset_success_description:
                        'Beim nächsten Erstellen eines Diagramms werden Sie erneut gefragt.',
                    save_error_title: 'Einstellung nicht gespeichert',
                    save_error_description:
                        'Die Einstellung konnte nicht aktualisiert werden. Bitte erneut versuchen.',
                },
                danger_zone: {
                    title: 'Gefahrenzone',
                    description:
                        'Der Zugriff wird sofort deaktiviert. Online-Kontodaten können 90 Tage lang wiederhergestellt werden. Danach werden sie endgültig gelöscht.',
                    device_warning:
                        'Diagramme, die nur auf diesem Gerät gespeichert sind, werden nicht gelöscht, wenn Sie Ihr FoxalDB-Konto schließen.',
                    delete_account: 'Konto löschen',
                    confirm_title: 'Konto löschen',
                    confirm_description:
                        'Ihr Zugriff endet sofort. Sie können dieses Konto und die zugehörigen Online-Diagramme 90 Tage lang wiederherstellen. Danach wird das Konto endgültig gelöscht. Diagramme, die nur auf diesem Gerät liegen, bleiben in diesem Browser.',
                    current_password_label: 'Aktuelles Passwort',
                    current_password_invalid:
                        'Das aktuelle Passwort ist falsch.',
                    submit: 'Konto löschen',
                    submitting: 'Konto wird gelöscht...',
                    failure:
                        'Das Konto konnte nicht gelöscht werden. Versuchen Sie es erneut.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Diese Adresse gehört zu einem kürzlich gelöschten Konto.',
                recoverable_until:
                    'Dieses Konto kann bis zum {{date}} wiederhergestellt werden.',
                restore_action: 'Mein Konto wiederherstellen',
                requesting: 'Wird gesendet...',
                instructions_sent:
                    'Wenn dieses Konto wiederhergestellt werden kann, haben wir Anweisungen an diese E-Mail-Adresse gesendet.',
                unavailable:
                    'Mit dieser Adresse kann kein Konto erstellt werden.',
                request_error:
                    'Die Wiederherstellungsanweisungen konnten nicht gesendet werden. Versuchen Sie es erneut.',
                page_title: 'FoxalDB — Konto wiederherstellen',
                confirm_title: 'Konto wiederherstellen',
                confirm_description:
                    'Die Wiederherstellung aktiviert Ihr Konto wieder und stellt geeignete Online-Diagramme wieder her. Danach müssen Sie sich anmelden.',
                restoring: 'Wird wiederhergestellt...',
                restored_title: 'Ihr Konto wurde wiederhergestellt.',
                restored_description:
                    'Melden Sie sich mit Ihrem bestehenden Passwort an, um fortzufahren.',
                sign_in: 'Anmelden',
                invalid_title:
                    'Dieser Wiederherstellungslink ist ungültig oder abgelaufen.',
                invalid_description:
                    'Fordern Sie auf der Registrierungsseite eine neue Wiederherstellungs-E-Mail an.',
            },
            nav: {
                sign_in: 'Anmelden',
                logout: 'Abmelden',
                loading: '...',
                user_menu: 'Konto',
                settings: 'Einstellungen',
                change_language: 'Sprache',
            },
            pages: {
                login_title: 'FoxalDB — Anmelden',
                register_title: 'FoxalDB — Registrieren',
                checking_session: 'Sitzung wird geprüft…',
            },
            verify: {
                page_title: 'FoxalDB — E-Mail bestätigen',
                title: 'E-Mail bestätigen',
                description:
                    'Bestätigen Sie Ihre E-Mail-Adresse, bevor Sie FoxalDB-Online-Funktionen nutzen. Sie bleiben angemeldet und können die E-Mail erneut senden oder sich abmelden.',
                email_label: 'E-Mail',
                resend: 'E-Mail erneut senden',
                sending: 'Wird gesendet…',
                sent: 'Bestätigungs-E-Mail gesendet.',
                resend_failure:
                    'Die Bestätigungs-E-Mail konnte nicht gesendet werden. Versuchen Sie es erneut.',
                cooldown: 'Erneutes Senden in {{seconds}} Sekunden möglich.',
                verified_title: 'E-Mail bestätigt',
                verified_description:
                    'Ihre E-Mail-Adresse ist bestätigt. Sie können die FoxalDB-Online-Funktionen nutzen.',
                verified_continue: 'Weiter',
                invalid_title: 'Bestätigungslink ungültig',
                invalid_description:
                    'Dieser Link ist ungültig oder abgelaufen. Fordern Sie eine neue E-Mail an, wenn Sie noch angemeldet sind.',
                sign_in: 'Anmelden',
                logout: 'Abmelden',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Passwort vergessen',
                    title: 'Passwort vergessen?',
                    description:
                        'Geben Sie die E-Mail-Adresse Ihres FoxalDB-Kontos ein. Wenn ein Konto existiert, senden wir einen Link zum Zurücksetzen.',
                    email_label: 'E-Mail',
                    send: 'Link senden',
                    sending: 'Wird gesendet…',
                    sent: 'Wenn ein Konto für diese E-Mail-Adresse existiert, wurde ein Link zum Zurücksetzen gesendet.',
                    back_to_sign_in: 'Zurück zur Anmeldung',
                },
                reset: {
                    page_title: 'FoxalDB — Passwort zurücksetzen',
                    title: 'Passwort zurücksetzen',
                    email_label: 'E-Mail',
                    password_label: 'Neues Passwort',
                    password_confirmation_label: 'Neues Passwort bestätigen',
                    submit: 'Passwort zurücksetzen',
                    submitting: 'Wird zurückgesetzt…',
                    success_title: 'Passwort aktualisiert',
                    success_description:
                        'Ihr Passwort wurde zurückgesetzt. Melden Sie sich mit Ihrem neuen Passwort an.',
                    invalid_title: 'Link ungültig',
                    invalid_description:
                        'Dieser Link zum Zurücksetzen ist ungültig oder abgelaufen. Fordern Sie einen neuen Link an.',
                    sign_in: 'Anmelden',
                },
                errors: {
                    rate_limit:
                        'Zu viele Anfragen. Bitte warten Sie und versuchen Sie es erneut.',
                    server: 'Anfrage konnte nicht abgeschlossen werden. Bitte erneut versuchen.',
                },
            },
            errors: {
                first_name_required: 'Der Vorname ist erforderlich.',
                last_name_required: 'Der Nachname ist erforderlich.',
                generic: 'Etwas ist schiefgelaufen.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Referenzstil',
                inline: 'Inline-Refs',
                standard: 'Standard-Refs',
                show_inline: 'Inline-Refs anzeigen',
                show_standard: 'Standard-Refs anzeigen',
                hint: 'Wählen Sie, wie Beziehungen im exportierten DBML geschrieben werden.',
            },
        },

        merge_wizard: {
            title: 'Zusammenführen',
            description: 'Quelle zum Vergleichen',
            source_label: 'Quelle',
            source_hint: 'Das Format wird automatisch erkannt.',
            choose_file: 'Datei importieren',
            change_file_aria:
                'Ausgewählte Datei: {{name}}. Andere Datei wählen.',
            analyzing: 'Quelle wird erkannt…',
            detection: {
                unsupported_description:
                    'Dieses Format wird für die Zusammenführung nicht unterstützt.',
            },
            compare: 'Vergleichen',
            comparing: 'Vergleich läuft…',
            cancel: 'Abbrechen',
            applying: 'Wird angewendet…',
            applied: 'Zusammenführung angewendet',
            unavailable:
                'Zusammenführen ist für gespeicherte Diagramme verfügbar.',
            include_deletions: {
                label: 'Löschungen vorschlagen',
                description:
                    'Vorschlagen, Elemente aus dem Diagramm zu entfernen, die in der verglichenen Quelle fehlen.',
                warning:
                    'Eine unvollständige Quelle kann Löschungen für Elemente vorschlagen, die sie nicht enthält.',
                warning_info_aria:
                    'Informationen zu Löschungen bei unvollständiger Quelle',
            },
            errors: {
                unable_to_detect: 'Diese Quelle konnte nicht erkannt werden.',
                unsupported_source: 'Diese Quelle wird nicht unterstützt.',
                unsupported_file_extension:
                    'Dieser Dateityp wird nicht unterstützt.',
                malformed_source: 'Diese Quelle konnte nicht gelesen werden.',
                invalid_diagram_json:
                    'Das Diagramm-JSON ist ungültig. Prüfen Sie die Datei und versuchen Sie es erneut.',
                malformed_archive: 'Dieses Archiv konnte nicht gelesen werden.',
                unreadable_file:
                    'Die ausgewählte Datei konnte nicht gelesen werden.',
                file_too_large: 'Diese Datei ist zu groß.',
                malformed_diagram:
                    'Diese Quelle konnte nicht verglichen werden.',
                database_type_mismatch:
                    'Diese Quelle passt nicht zur Datenbank des Diagramms.',
                payload_too_large: 'Der Vergleich ist zu groß.',
                analysis_failed: 'Vergleich fehlgeschlagen.',
                rate_limit: 'Zu viele Vergleiche. Bitte kurz warten.',
                unauthenticated: 'Melde dich an, um zu vergleichen.',
                forbidden: 'Du kannst dieses Diagramm nicht vergleichen.',
                unexpected: 'Vergleich fehlgeschlagen.',
                autosave_failed:
                    'Das Diagramm konnte vor dem Vergleich nicht gespeichert werden.',
                stale_comparison:
                    'Das Diagramm hat sich geändert. Erneut vergleichen.',
                incomplete_selection:
                    'Dieser Vergleich ist nicht mehr aktuell. Erneut vergleichen.',
                project_unreadable:
                    'Dieses Projekt konnte nicht gelesen werden.',
                invalid_resolution:
                    'Wähle eine gültige Option, um fortzufahren.',
            },
            apply_errors: {
                malformed_diagram:
                    'Die Zusammenführung konnte nicht angewendet werden.',
                database_type_mismatch:
                    'Diese Quelle passt nicht zur Datenbank des Diagramms.',
                payload_too_large: 'Die Zusammenführung ist zu groß.',
                unsupported_source: 'Diese Quelle wird nicht unterstützt.',
                analysis_failed: 'Zusammenführung fehlgeschlagen.',
                rate_limit: 'Zu viele Zusammenführungen. Bitte kurz warten.',
                unauthenticated: 'Melde dich an, um zusammenzuführen.',
                forbidden: 'Du kannst dieses Diagramm nicht zusammenführen.',
                unexpected: 'Zusammenführung fehlgeschlagen.',
            },
            preview: {
                canvas_aria: 'Vorschau des Schema-Merge-Diagramms',
            },
            result: {
                summary: 'Prüfe die Änderungen vor dem Zusammenführen.',
                change_legend_aria: 'Legende der Änderungssymbole',
                change_legend_title: 'Legende',
                operation_detail_aria: 'Änderungsdetails',
                changes: 'Änderungen',
                preview: 'Vorschau',
                no_differences: 'Keine Unterschiede gefunden',
                done: 'Fertig',
                views_not_compared:
                    'Dieses Quellformat erlaubt keinen verlässlichen Vergleich von Ansichten.',
                analysis_error: 'Dieser Vergleich konnte nicht geprüft werden.',
                empty_section: 'Keine Änderungen',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} Eigenschaft geändert',
                properties_changed_other: '{{count}} Eigenschaften geändert',
                merge_one: '{{count}} Änderung zusammenführen',
                merge_other: '{{count}} Änderungen zusammenführen',
                select_change: 'Änderung auswählen: {{description}}',
                select_all_section: 'Alle Änderungen in {{section}} auswählen',
                attribute_changed: '{{attribute}} geändert',
                empty_value: 'keine',
                sections: {
                    table: 'Tabellen',
                    field: 'Felder',
                    relationship: 'Beziehungen',
                    index: 'Indizes',
                    check: 'CHECK-Einschränkungen',
                    view: 'Ansichten',
                },
                merge_disabled_empty:
                    'Wählen Sie mindestens eine Änderung zum Zusammenführen.',
                merge_disabled_conflict:
                    'Lösen Sie den ausgewählten Konflikt vor dem Zusammenführen.',
                merge_disabled_conflicts_one:
                    '{{count}} Konflikt muss vor dem Zusammenführen gelöst werden.',
                merge_disabled_conflicts_other:
                    '{{count}} Konflikte müssen vor dem Zusammenführen gelöst werden.',
                section_conflict:
                    'Diese Kategorie enthält einen zu lösenden Konflikt.',
                pk_confirm_title: 'Änderung des Primärschlüssels bestätigen',
                pk_confirm_description:
                    'Diese Zusammenführung verkleinert einen zusammengesetzten Primärschlüssel und kann die Eindeutigkeitsregeln der Tabelle ändern.',
                pk_confirm_tables: 'Betroffene Tabellen: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'Die vorhandene CHECK-Einschränkung bleibt erhalten, weil Löschungen deaktiviert sind. Wählen Sie diese Ergänzung nur, wenn sie unabhängig ist.',
                    ambiguous_index_replacement:
                        'Der vorhandene Index bleibt erhalten, weil Löschungen deaktiviert sind. Wählen Sie diese Ergänzung nur, wenn sie unabhängig ist.',
                    invalid_check:
                        'Dieser CHECK-Ausdruck ist ungültig und kann nicht angewendet werden.',
                    unresolved_check:
                        'Die von dieser Einschränkung verwendeten Spalten konnten nicht ermittelt werden.',
                    check_resource_limit:
                        'Dieser CHECK-Ausdruck ist zu groß zur Analyse und kann nicht angewendet werden.',
                    surviving_check_requires_deletion:
                        'Diese Änderung erfordert das Löschen einer CHECK-Einschränkung.',
                    surviving_check_blocks_field_change:
                        'Diese Änderung ist blockiert, weil eine beibehaltene CHECK-Einschränkung nicht entfernt werden kann.',
                    unresolved_check_requires_deletion:
                        'Diese Änderung erfordert das Löschen einer nicht aufgelösten CHECK-Einschränkung.',
                    unresolved_check_blocks_field_change:
                        'Diese Änderung ist blockiert, weil eine nicht aufgelöste CHECK-Einschränkung nicht als kompatibel bestätigt werden kann.',
                    unresolved_check_conflicts_with_field_change:
                        'Dieser Vorgang ist mit einer anderen ausgewählten Änderung unvereinbar.',
                    mutual_field_check:
                        'Diese neuen Feldprüfungen hängen voneinander ab und müssen beide ausgewählt werden.',
                    blocked_prerequisite:
                        'Diese Änderung hängt von einem blockierten Vorgang ab.',
                    composite_primary_key_reduction:
                        'Diese Änderung verkleinert einen zusammengesetzten Primärschlüssel.',
                    composite_primary_key_change:
                        'Diese Änderung ändert einen zusammengesetzten Primärschlüssel.',
                    active_conflict:
                        'Dieser Vorgang ist mit einer anderen ausgewählten Änderung unvereinbar.',
                    blocked: 'Dieser Vorgang kann nicht angewendet werden.',
                },
                change: {
                    add: 'Hinzufügen',
                    modify: 'Ändern',
                    rename: 'Umbenennen',
                    delete: 'Löschen',
                },
                action_description: {
                    add: '{{label}} hinzufügen',
                    modify: '{{label}} ändern',
                    rename: '{{from}} in {{to}} umbenennen',
                    delete: '{{label}} löschen',
                },
                entity: {
                    table: 'Tabelle {{name}}',
                    view: 'Ansicht {{name}}',
                },
                cardinality: {
                    one: 'eins',
                    many: 'viele',
                },
                attributes: {
                    type: 'Typ',
                    nullable: 'Null zulassen',
                    primaryKey: 'Primärschlüssel',
                    unique: 'Eindeutig',
                    increment: 'Auto-Inkrement',
                    isArray: 'Array',
                    length: 'Länge',
                    precision: 'Genauigkeit',
                    scale: 'Skalierung',
                    default: 'Standardwert',
                    comment: 'Kommentar',
                    check: 'Prüfbedingung',
                    collation: 'Sortierung',
                    name: 'Name',
                    onDelete: 'Beim Löschen',
                    onUpdate: 'Beim Aktualisieren',
                    sourceCardinality: 'Quellkardinalität',
                    targetCardinality: 'Zielkardinalität',
                    materialized: 'Materialisiert',
                    indexes: 'Indizes geändert',
                    checks: 'Prüfbedingungen geändert',
                    dependencies: 'Abhängigkeiten geändert',
                    sourceFields: 'Quellspalten geändert',
                    targetFields: 'Zielspalten geändert',
                },
            },
        },

        legal: {
            nav: {
                label: 'Rechtliche Informationen',
                legal: 'Impressum',
                privacy: 'Datenschutzerklärung',
                terms: 'Nutzungsbedingungen',
                source: 'Quellcode',
                home: 'Startseite',
            },
            last_updated: 'Zuletzt aktualisiert: {{date}}',
            pages: {
                legal_title: 'FoxalDB Impressum',
                privacy_title: 'FoxalDB Datenschutzerklärung',
                terms_title: 'FoxalDB Nutzungsbedingungen',
            },
        },

        language_select: {
            change_language: 'Sprache',
        },

        on: 'Ein',
        off: 'Aus',
    },
};

export const deMetadata: LanguageMetadata = {
    name: 'German (Germany)',
    nativeName: 'Deutsch (Deutschland)',
    code: 'de',
    countryCode: 'de',
};
