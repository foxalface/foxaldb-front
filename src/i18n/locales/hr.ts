import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/hr';
import { djangoExportNoteMessages } from '../django-export-notes/hr';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/hr';

export const hr: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Obavezno',
            required_fields: 'Ispunite obavezna polja.',
            invalid_fields: 'Neka polja zahtijevaju vašu pažnju.',
            invalid_email: 'Unesite valjanu adresu e-pošte.',
            password_confirmation: 'Lozinke se ne podudaraju.',
            invalid: 'Provjerite ovo polje.',
            too_short: 'Ovo je prekratko.',
            too_long: 'Ovo je predugo.',
            already_used: 'Ovo se već koristi.',
        },
        errors: {
            network: 'Problem s mrežom. Provjerite vezu i pokušajte ponovno.',
            forbidden: 'Nemate dopuštenje za to.',
            not_found: 'To nismo mogli pronaći.',
            server: 'Nešto je pošlo po krivu na našoj strani. Pokušajte ponovno.',
            too_many_requests:
                'Previše zahtjeva. Pričekajte i pokušajte ponovno.',
            unauthenticated: 'Prijavite se za nastavak.',
            session_expired: 'Vaša je sesija istekla. Prijavite se ponovno.',
            invalid_credentials: 'E-pošta ili lozinka nisu točni.',
            generic: 'Nešto je pošlo po krivu. Pokušajte ponovno.',
        },
        toast: {
            close: 'Zatvori',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Vrste polja nisu kompatibilne',
            incompatible_fields_description:
                'Veze se mogu stvoriti samo između kompatibilnih vrsta polja',
        },
        dbml_toasts: {
            generate_failed_title: 'Izvoz DBML-a nije uspio',
            generate_failed_description: 'DBML nije bilo moguće generirati.',
            empty_field_names:
                'Polja bez naziva u {{tables}} izostavljena su iz izvoza DBML-a.',
        },
        editor_sidebar: {
            tables: 'Tablice',
            refs: 'Refs',
            dependencies: 'Ovisnosti',
            custom_types: 'Prilagođeni Tipovi',
            conversations: 'Razgovori',
            conversations_unread_aria:
                '{{count}} nepročitanih poruka u razgovorima',
            visuals: 'Vizuali',
            activities: 'Aktivnost',
            share: 'Dijeli',
            tags: 'Oznake',
            filters: 'Filtri',
        },
        menu: {
            actions: {
                diagram: 'Dijagram',
                new: 'Novi...',
                open: 'Otvori...',
                save: 'Spremi',
                import: 'Uvezi',
                export: 'Izvezi...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'Izvezi SQL',
                export_as: 'Izvezi kao',
                merge: 'Spoji...',
                delete_diagram: 'Izbriši',
            },
            edit: {
                edit: 'Uredi',
                undo: 'Poništi',
                redo: 'Ponovi',
                clear: 'Očisti',
            },
            view: {
                view: 'Prikaz',
                show_sidebar: 'Prikaži bočnu traku',
                hide_sidebar: 'Sakrij bočnu traku',
                hide_cardinality: 'Sakrij kardinalnost',
                show_cardinality: 'Prikaži kardinalnost',
                hide_field_attributes: 'Sakrij atribute polja',
                show_field_attributes: 'Prikaži atribute polja',
                zoom_on_scroll: 'Zumiranje pri skrolanju',
                show_views: 'Pogledi Baze Podataka',
                theme: 'Tema',
                show_dependencies: 'Prikaži ovisnosti',
                hide_dependencies: 'Sakrij ovisnosti',
                show_minimap: 'Prikaži mini kartu',
                hide_minimap: 'Sakrij mini kartu',
            },
            help: {
                help: 'Pomoć',
                docs_website: 'Dokumentacija',
                join_discord: 'Pridružite nam se na Discordu',
            },
        },

        delete_diagram_alert: {
            title: 'Izbriši dijagram',
            description:
                'Ova radnja se ne može poništiti. Dijagram će biti trajno izbrisan.',
            description_online:
                'Ovaj će dijagram biti obrisan i moći će se vratiti tijekom 90 dana. Nakon toga bit će trajno obrisan.',
            cancel: 'Odustani',
            delete: 'Izbriši',
            delete_failed: 'Dijagram nije moguće izbrisati.',
        },

        clear_diagram_alert: {
            title: 'Očisti dijagram',
            description:
                'Ova radnja se ne može poništiti. Ovo će trajno izbrisati sve podatke u dijagramu.',
            cancel: 'Odustani',
            clear: 'Očisti',
        },

        diagram_save: {
            failed: 'Promjene nije moguće spremiti.',
            duplicate_tag_name: 'Oznaka s tim nazivom već postoji.',
            duplicate_saved_filter_name:
                'Spremljeni filtar s tim nazivom već postoji.',
            stale_saved_filter:
                'Netko drugi je promijenio ovaj spremljeni filtar.',
            invalid_saved_filter: 'Ovaj spremljeni filtar nije valjan.',
        },

        diagram_access: {
            removed: {
                title: 'Pristup uklonjen',
                description: 'Više nemate pristup ovom dijagramu.',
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
            title: 'Automatski preuredi dijagram',
            description:
                'Ova radnja će preurediti sve tablice u dijagramu. Želite li nastaviti?',
            reorder: 'Automatski preuredi',
            cancel: 'Odustani',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Kopiranje neuspješno',
                description: 'Međuspremnik nije podržan.',
            },
            failed: {
                title: 'Kopiranje neuspješno',
                description: 'Nešto je pošlo po zlu. Molimo pokušajte ponovno.',
            },
        },

        theme: {
            system: 'Sustav',
            light: 'Svijetla',
            dark: 'Tamna',
        },

        zoom: {
            on: 'Uključeno',
            off: 'Isključeno',
        },

        last_saved: 'Zadnje spremljeno',
        saved: 'Spremljeno',
        loading_diagram: 'Učitavanje dijagrama...',
        deselect_all: 'Odznači sve',
        select_all: 'Označi sve',
        delete: 'Izbriši',
        clear: 'Očisti',
        show_more: 'Prikaži više',
        show_less: 'Prikaži manje',
        copy_to_clipboard: 'Kopiraj u međuspremnik',
        copied: 'Kopirano!',

        tags: {
            title: 'Oznake',
            assign: 'Dodijeli oznake',
            search: 'Traži oznaku',
            no_results: 'Nema odgovarajućih oznaka',
            create_tag: 'Stvori oznaku',
            open_tags_panel: 'Otvori ploču oznaka',
            empty_state: {
                title: 'Nema oznaka',
                description:
                    'Oznake označavaju tablice, poglede, polja i veze kako biste filtrirali dijagram.',
                search_description: 'Pokušajte s drugim pojmom pretrage.',
            },
            create_dialog: {
                title: 'Stvori oznaku',
                description:
                    'Nazivi oznaka moraju biti jedinstveni u dijagramu.',
                cancel: 'Odustani',
                confirm_create: 'Stvori',
                confirm_create_and_assign: 'Stvori i dodijeli',
                create_options: 'Dodatne opcije stvaranja',
            },
        },
        side_panel: {
            view_all_options: 'Prikaži sve opcije...',
            search_placeholder: 'Pretraži...',
            tags_section: {
                title: 'Oznake',
                add_tag: 'Dodaj oznaku',
                search: 'Traži oznaku',
                collapse: 'Sažmi sve',
                clear: 'Očisti filtar',
                no_results: 'Nijedna oznaka ne odgovara pretrazi.',
                empty_state: {
                    title: 'Nema oznaka',
                    description:
                        'Oznake označavaju tablice, poglede, polja i odnose kako biste filtrirali dijagram.',
                },
                name_placeholder: 'Naziv oznake',
                save_name: 'Spremi naziv oznake',
                empty_name: 'Unesite naziv oznake.',
                name_too_long: 'Nazivi oznaka mogu imati najviše 255 znakova.',
                duplicate_name: 'Oznaka s tim nazivom već postoji.',
                actions: 'Radnje oznake',
                rename: 'Preimenuj oznaku',
                delete: 'Izbriši oznaku',
                assignments: 'Dodjele',
                assignment_count_one: '1 dodjela',
                assignment_count_other: '{{count}} dodjela',
                unused: 'Nekorišteno',
                no_assignments: 'Nema dodjela',
                remove_assignment: 'Ukloni dodjelu s {{name}}',
                locate: 'Pronađi {{name}}',
                hidden: '{{name}} je skriven trenutačnim filtrima.',
                groups: {
                    tables: 'Tablice',
                    views: 'Pogledi',
                    fields: 'Polja',
                    relationships: 'Odnosi',
                },
                delete_dialog: {
                    title: 'Izbriši oznaku',
                    description:
                        'Oznaka "{{name}}" bit će izbrisana zajedno s {{count}} dodjela. Filtri koji koriste ovu oznaku mogu se promijeniti. Tablice, pogledi, polja i odnosi se ne brišu.',
                    confirm: 'Izbriši oznaku',
                    cancel: 'Odustani',
                },
            },
            filters_section: {
                title: 'Filtri',
                match_label: 'Podudaranje',
                match: {
                    any: 'Bilo koja',
                    all: 'Sve',
                    none: 'Nijedna',
                    any_hint: 'Barem jedna odabrana oznaka',
                    all_hint: 'Svaka odabrana oznaka',
                    none_hint: 'Nijedna od odabranih oznaka',
                },
                summary: {
                    no_constraint: 'Nema ograničenja oznaka',
                    selected: 'Odabrano: {{count}}',
                },
                clear: 'Očisti',
                empty: 'Na ovom dijagramu nema oznaka',
                tabs: {
                    schemas: 'Sheme',
                },
                areas: {
                    no_constraint: 'Nema ograničenja područja',
                    empty: 'Na ovom dijagramu nema područja',
                    color: 'Boja područja',
                },
                schemas: {
                    no_constraint: 'Nema ograničenja sheme',
                    empty: 'Na ovom dijagramu nema shema',
                },
                query: {
                    empty: 'Nema uvjeta',
                    empty_state: {
                        title: 'Nema filtara',
                        description: 'Dodajte uvjet ili grupu za početak',
                        add_condition: 'Dodaj uvjet',
                        add_group: 'Dodaj grupu',
                    },
                    add: 'Dodaj',
                    add_condition: 'Uvjet',
                    add_group: 'Grupa',
                    delete_all: 'Obriši sve',
                    delete_condition: 'Obriši uvjet',
                    delete_group: 'Obriši grupu',
                    remove: 'Ukloni',
                    status_active: 'Aktivni uvjet',
                    status_incomplete: 'Nepotpun uvjet nije primijenjen',
                    collapse_group: 'Sažmi grupu',
                    expand_group: 'Proširi grupu',
                    group_incomplete_warning:
                        'Ova grupa sadrži nepotpune uvjete',

                    group_operator: 'Operator grupe',
                    views_hidden:
                        'Pogledi su skriveni izbornikom Prikaz. Ovaj filtar i dalje može ciljati poglede, ali oni ostaju izvan platna dok se ne uključi Pogledi Baze Podataka.',
                    too_complex:
                        'Ovaj filtar je previše složen. Pojednostavnite ga prije primjene.',
                    target: {
                        label: 'Cilj',
                        table: 'Tablica',
                        field: 'Polje',
                        relationship: 'Veza',
                        view: 'Pogled',
                    },
                    property: {
                        label: 'Svojstvo',
                        tag: 'Oznaka',
                        area: 'Područje',
                        schema: 'Shema',
                        name: 'Naziv',
                    },
                    operator: {
                        label: 'Operator',
                        is_any_of: 'je bilo koji od',
                        is_all_of: 'je sve od',
                        is_none_of: 'nije nijedan od',
                        contains: 'sadrži',
                        does_not_contain: 'ne sadrži',
                        starts_with: 'počinje s',
                        ends_with: 'završava s',
                        is: 'je',
                        is_not: 'nije',
                    },
                    operator_group: {
                        and: 'I',
                        or: 'ILI',
                    },
                    value: {
                        label: 'Vrijednost',
                        tags: 'Oznake',
                        areas: 'Područja',
                        schemas: 'Sheme',
                        name_placeholder: 'Naziv',
                        select: 'Odaberi',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Odaberite vrijednosti',
                        selected: 'Odabrano: {{count}}',
                        empty_options: 'Nema što odabrati',
                    },
                },
                saved: {
                    tab_editor: 'Uređivač',
                    tab_saved: 'Spremljeni',
                    custom_filter: 'Prilagođeni filtar',
                    save: 'Spremi',
                    save_as: 'Spremi kao',
                    save_menu: 'Dodatne radnje spremanja',
                    saved_state: 'Spremljeno',
                    unsaved_changes: 'Nespremljene promjene',
                    invalid: 'Nevaljani filtar',
                    invalid_tooltip:
                        'Ovaj spremljeni filtar upućuje na nešto što više ne postoji.',
                    missing_reference:
                        'Ovaj uvjet upućuje na nešto što više ne postoji.',
                    definition_changed:
                        'Dijeljeni spremljeni filtar je promijenjen.',
                    detached:
                        'Ovaj spremljeni filtar je obrisan. Spremite ga kao novi filtar.',
                    reload: 'Učitaj ponovo',
                    search_placeholder: 'Pretraži filtre...',
                    empty_title: 'Nema spremljenih filtara',
                    empty_description:
                        'Spremite filtar da biste ga ponovo upotrijebili na ovom dijagramu.',
                    no_results:
                        'Nijedan spremljeni filtar ne odgovara pretrazi.',
                    clear_search: 'Očisti',
                    active: 'Aktivni filtar',
                    actions: 'Radnje za {{name}}',
                    duplicate: 'Dupliciraj',
                    delete: 'Izbriši',
                    delete_title: 'Izbriši spremljeni filtar',
                    delete_description:
                        'Spremljeni filtar "{{name}}" bit će izbrisan.',
                    cancel: 'Odustani',
                    name_label: 'Naziv filtra',
                    name_description:
                        'Odaberite naziv za ovaj spremljeni filtar.',
                    create_title: 'Spremi filtar',
                    save_as_title: 'Spremi kao',
                    empty_name: 'Unesite naziv.',
                    duplicate_name:
                        'Spremljeni filtar s tim nazivom već postoji.',
                    name_too_long: 'Koristite najviše 255 znakova.',
                    unsaved_title: 'Nespremljene promjene',
                    unsaved_description:
                        'Trenutni filtar ima promjene koje nisu spremljene.',
                    unsaved_confirm: 'Nastavi',
                    unsaved_cancel: 'Odustani',
                },
            },
            tables_section: {
                tables: 'Tablice',
                add_table: 'Dodaj tablicu',
                add_view: 'Dodaj Pogled',
                filter: 'Filtriraj',
                collapse: 'Sažmi sve',
                clear: 'Očisti filter',
                no_results:
                    'Nema pronađenih tablica koje odgovaraju vašem filteru.',
                show_list: 'Prikaži popis tablica',
                show_dbml: 'Prikaži DBML uređivač',

                table: {
                    fields: 'Polja',
                    nullable: 'Može biti null?',
                    primary_key: 'Primarni ključ',
                    indexes: 'Indeksi',
                    check_constraints: 'Provjerna ograničenja',
                    comments: 'Komentari',
                    no_comments: 'Nema komentara',
                    add_field: 'Dodaj polje',
                    add_index: 'Dodaj indeks',
                    add_check: 'Dodaj provjeru',
                    index_select_fields: 'Odaberi polja',
                    no_types_found: 'Nema pronađenih tipova',
                    field_name: 'Naziv',
                    field_type: 'Tip',
                    field_actions: {
                        menu_title: 'Opcije polja',
                        attributes: 'Atributi',
                        title: 'Atributi polja',
                        open_discussion: 'Otvori razgovor',
                        unique: 'Jedinstven',
                        auto_increment: 'Automatsko povećavanje',
                        character_length: 'Maksimalna dužina',
                        precision: 'Preciznost',
                        scale: 'Skala',
                        comments: 'Komentari',
                        no_comments: 'Nema komentara',
                        default_value: 'Zadana vrijednost',
                        no_default: 'Nema zadane vrijednosti',
                        delete_field: 'Izbriši polje',
                    },
                    index_actions: {
                        title: 'Atributi indeksa',
                        name: 'Naziv',
                        unique: 'Jedinstven',
                        index_type: 'Vrsta indeksa',
                        delete_index: 'Izbriši indeks',
                    },
                    check_constraint_actions: {
                        title: 'Provjerno ograničenje',
                        expression: 'Izraz',
                        delete: 'Obriši ograničenje',
                    },
                    table_actions: {
                        title: 'Radnje nad tablicom',
                        open_discussion: 'Otvori razgovor',
                        change_schema: 'Promijeni shemu',
                        add_field: 'Dodaj polje',
                        add_index: 'Dodaj indeks',
                        duplicate_table: 'Dupliciraj tablicu',
                        delete_table: 'Izbriši tablicu',
                    },
                },
                empty_state: {
                    title: 'Nema tablica',
                    description: 'Stvorite tablicu za početak',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Filtriraj',
                clear: 'Očisti filtar',
                no_results:
                    'Nije pronađena nijedna referenca koja odgovara vašem filtru.',
                collapse: 'Sažmi sve',
                add_relationship: 'Dodaj vezu',
                relationships: 'Veze',
                dependencies: 'Ovisnosti',
                relationship: {
                    relationship: 'Veza',
                    primary: 'Primarna tablica',
                    foreign: 'Povezana tablica',
                    cardinality: 'Kardinalnost',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Izbriši',
                    switch_tables: 'Zamijeni tablice',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Radnje',
                        open_discussion: 'Otvori razgovor',
                        delete_relationship: 'Izbriši',
                    },
                },
                dependency: {
                    dependency: 'Ovisnost',
                    table: 'Tablica',
                    dependent_table: 'Ovisni pogled',
                    delete_dependency: 'Izbriši',
                    dependency_actions: {
                        title: 'Radnje',
                        delete_dependency: 'Izbriši',
                    },
                },
                empty_state: {
                    title: 'Nema veze',
                    description: 'Stvorite vezu za početak',
                },
            },

            areas_section: {
                areas: 'Područja',
                add_area: 'Dodaj područje',
                filter: 'Filtriraj',
                clear: 'Očisti filter',
                no_results:
                    'Nema pronađenih područja koja odgovaraju vašem filteru.',

                area: {
                    area_actions: {
                        title: 'Radnje nad područjem',
                        edit_name: 'Uredi naziv',
                        delete_area: 'Izbriši područje',
                    },
                },
                empty_state: {
                    title: 'Nema područja',
                    description: 'Stvorite područje za početak',
                },
            },

            visuals_section: {
                visuals: 'Vizuali',
                tabs: {
                    areas: 'Područja',
                    notes: 'Bilješke',
                },
            },

            notes_section: {
                filter: 'Filtriraj',
                add_note: 'Dodaj Bilješku',
                no_results: 'Nije pronađena nijedna bilješka',
                clear: 'Očisti Filter',
                empty_state: {
                    title: 'Nema Bilješki',
                    description:
                        'Kreirajte bilješku za dodavanje tekstualnih napomena na platnu',
                },
                note: {
                    empty_note: 'Prazna bilješka',
                    note_actions: {
                        title: 'Akcije Bilješke',
                        edit_content: 'Uredi Sadržaj',
                        delete_note: 'Obriši Bilješku',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Prilagođeni tipovi',
                filter: 'Filtriraj',
                clear: 'Očisti filter',
                no_results:
                    'Nema pronađenih prilagođenih tipova koji odgovaraju vašem filteru.',
                new_type: 'Novi tip',
                empty_state: {
                    title: 'Nema prilagođenih tipova',
                    description:
                        'Prilagođeni tipovi će se pojaviti ovdje kada budu dostupni u vašoj bazi podataka',
                },
                custom_type: {
                    kind: 'Vrsta',
                    enum_values: 'Enum vrijednosti',
                    composite_fields: 'Polja',
                    no_fields: 'Nema definiranih polja',
                    no_values: 'Nema definiranih enum vrijednosti',
                    field_name_placeholder: 'Naziv polja',
                    field_type_placeholder: 'Odaberi tip',
                    add_field: 'Dodaj polje',
                    no_fields_tooltip:
                        'Nema definiranih polja za ovaj prilagođeni tip',
                    custom_type_actions: {
                        title: 'Radnje',
                        highlight_fields: 'Istakni polja',
                        clear_field_highlight: 'Ukloni isticanje',
                        delete_custom_type: 'Izbriši',
                    },
                    delete_custom_type: 'Izbriši tip',
                },
            },
            conversations_section: {
                title: 'Razgovori',
                tabs_label: 'Razgovori',
                tabs: {
                    active: 'Aktivni',
                    archives: 'Arhivirane',
                },
                loading: 'Učitavanje razgovora…',
                filter: 'Filtriraj',
                clear: 'Očisti filtar',
                no_results_title: 'Nema rezultata',
                no_results_description:
                    'Nema razgovora koji odgovaraju vašem filtru.',

                type_filter: {
                    trigger: 'Vrsta',
                    label: 'Filtriraj po vrsti',
                    trigger_aria: 'Filtriraj po vrsti razgovora',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'Pokušaj ponovno',
                dismiss: 'Dismiss',
                read_only: 'Samo za čitanje',
                deleted_user: 'Izbrisani korisnik',
                unread: {
                    badge_aria: '{{count}} nepročitanih poruka',
                },
                inactive: {
                    title: 'Razgovori unavailable',
                    description:
                        'Razgovori are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'Nema razgovora',
                    active_description: 'Stvorite razgovor za početak',
                    archives_title: 'No archived razgovori',
                    archives_description:
                        'Archived razgovori will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load razgovori',
                    load_description:
                        'Something went wrong while loading razgovori. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'Otvori razgovor',
                    start: 'Započni razgovor',
                    pending: 'Pokretanje razgovora…',
                    diagram_name: 'Dijagram',
                    open_aria: 'Otvori razgovor za {{name}}',
                    start_aria: 'Započni razgovor za {{name}}',
                    open_tooltip: 'Otvori razgovor za {{name}}',
                    start_tooltip: 'Započni razgovor za {{name}}',
                    pending_tooltip: 'Pokretanje razgovora za {{name}}…',
                    action_tooltip: 'Razgovor',
                    unavailable_description:
                        'Ne možete započeti razgovore na ovom dijagramu.',
                    errors: {
                        validation: 'Ovaj cilj nije valjan za razgovor.',
                        forbidden:
                            'Nemate dopuštenje za pokretanje ovog razgovora.',
                        not_found: 'Ovaj cilj više nije dostupan na dijagramu.',
                        conflict:
                            'Razgovor se trenutno nije mogao pokrenuti. Pokušajte ponovno.',
                        generic:
                            'Nije moguće otvoriti ovaj razgovor. Pokušajte ponovno.',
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
                    message_count: '{{count}} poruka',
                    no_messages: 'Još nema poruka',
                    last_activity: 'Zadnja aktivnost',
                    open_aria: 'Otvori razgovor za {{target}}',
                    focus_target_aria: 'Prikaži {{target}} na dijagramu',
                    author_tooltip: 'Zadnja poruka od {{name}}',
                    author_missing_tooltip: 'Nema informacija o autoru',
                    actions: {
                        menu_aria: 'Opcije razgovora',
                        open: 'Otvori',
                        delete: 'Izbriši',
                    },
                    delete_dialog: {
                        title: 'Izbrisati razgovor?',
                        description:
                            'Ovo će trajno izbrisati ovaj razgovor i sve njegove poruke.',
                        cancel: 'Odustani',
                        confirm: 'Izbriši',
                        deleting: 'Brisanje…',
                        errors: {
                            delete_failed:
                                'Nije moguće izbrisati ovaj razgovor. Pokušajte ponovno.',
                            forbidden:
                                'Nemate dopuštenje za brisanje ovog razgovora.',
                            not_found: 'Ovaj razgovor više nije dostupan.',
                        },
                    },
                },
                detail: {
                    back: 'Natrag',
                    back_aria: 'Natrag na popis razgovora',
                    loading: 'Učitavanje poruka…',
                    loading_more: 'Učitavanje starijih poruka…',
                    load_older: 'Učitaj starije poruke',
                    new_messages_badge_one: '1 nova poruka',
                    new_messages_badge_other: '{{count}} nove poruke',
                    new_messages_badge_label_one: 'nova poruka',
                    new_messages_badge_label_other: 'nove poruke',
                    new_messages_badge_aria_one: 'Idi na novu poruku',
                    new_messages_badge_aria_other:
                        'Idi na {{count}} nove poruke',
                    empty: {
                        title: 'Nema poruka',
                        description: 'Ovaj razgovor nema poruka.',
                    },
                    errors: {
                        load_title: 'Nije moguće učitati poruke',
                        load_description:
                            'Došlo je do pogreške pri učitavanju poruka. Pokušajte ponovno.',
                    },
                    archive_banner: {
                        title: 'Arhivirani razgovor',
                        description:
                            'Ovaj razgovor je samo za čitanje. Poruke se ne mogu dodavati, uređivati ni brisati.',
                    },
                    metadata: {
                        status_label: 'Status',
                        status_active: 'Aktivan',
                        status_archived: 'Arhiviran',
                        message_count_label: 'Broj poruka',
                        message_count: '{{count}} poruka',
                    },
                    message: {
                        edited: '(uređeno)',
                        edited_aria: 'Poruka je uređena',
                        day_separator: {
                            today: 'Danas',
                            yesterday: 'Jučer',
                        },
                        actions: {
                            title: 'Radnje poruke',
                            edit: 'Uredi',
                            delete: 'Izbriši',
                        },
                        reactions: {
                            add_aria: 'Dodaj reakciju',
                            add_tooltip: 'Dodaj reakciju',
                            picker_loading: 'Učitavanje birača emojija…',
                            picker_aria_label: 'Birač emojija',
                            picker_search_placeholder: 'Pretraži emoji…',
                            picker_empty: 'Nije pronađen nijedan emoji.',
                            chip_aria: 'Reakcija {{emoji}}, {{count}}',
                            preview_and_others_one: 'i još {{count}}',
                            preview_and_others_other: 'i još {{count}}',
                            errors: {
                                generic:
                                    'Reakciju nije moguće ažurirati. Pokušajte ponovno.',
                                forbidden:
                                    'Nemate dopuštenje reagirati na ovu poruku.',
                                archived:
                                    'Ovaj razgovor je arhiviran i reakcije su samo za čitanje.',
                                not_found: 'Ova poruka više nije dostupna.',
                                invalid_emoji: 'Ovaj emoji nije valjan.',
                            },
                        },
                    },
                    composer: {
                        label: 'Poruka',
                        placeholder: 'Napišite poruku…',
                        submit: 'Pošalji',
                        submitting: 'Slanje…',
                        form_aria_label: 'Nova poruka razgovora',
                        keyboard_hint:
                            'Pritisnite Enter za slanje. Shift+Enter za novi red.',
                        counter_aria_label:
                            '{{count}} od {{max}} znakova iskorišteno',
                        errors: {
                            empty: 'Unesite poruku za slanje.',
                            too_long: 'Poruke ne smiju premašiti 2000 znakova.',
                            create_failed:
                                'Poruka nije poslana. Pokušajte ponovno.',
                        },
                    },
                    edit: {
                        label: 'Poruka',
                        form_aria_label: 'Uredi poruku razgovora',
                        save: 'Spremi',
                        saving: 'Spremanje…',
                        cancel: 'Odustani',
                        counter_aria_label:
                            '{{count}} od {{max}} znakova iskorišteno',
                        errors: {
                            empty: 'Unesite poruku za spremanje.',
                            too_long: 'Poruke ne smiju premašiti 2000 znakova.',
                            update_failed:
                                'Poruka nije ažurirana. Pokušajte ponovno.',
                        },
                    },
                    delete_dialog: {
                        title: 'Izbriši poruku',
                        description:
                            'Jeste li sigurni da želite izbrisati ovu poruku? Ova radnja se ne može poništiti.',
                        cancel: 'Odustani',
                        confirm: 'Izbriši',
                        deleting: 'Brisanje…',
                        errors: {
                            delete_failed:
                                'Ova poruka nije izbrisana. Pokušajte ponovno.',
                        },
                    },
                    mutation_errors: {
                        forbidden: 'Nemate dopuštenje za promjenu ove poruke.',
                        archived:
                            'Ovaj razgovor je arhiviran i samo za čitanje.',
                        not_found:
                            'Ovaj razgovor ili poruka više nije dostupna.',
                    },
                },

                targets: {
                    diagram: 'Dijagram',
                    table: 'Tablica',
                    field: 'Polje',
                    relationship: 'Veza',
                    unknown: 'Razgovor',
                },
                target_labels: {
                    diagram: 'Dijagram',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Izbrisana tablica',
                    missing_field: 'Izbrisano polje',
                    missing_relationship: 'Izbrisana veza',
                    unknown: 'Razgovor',
                },
            },
            activities_section: {
                title: 'Aktivnost',
                filter: 'Filtriraj',
                clear: 'Očisti filtar',
                no_results:
                    'Nije pronađena aktivnost koja odgovara vašem filtru.',
                loading: 'Učitavanje aktivnosti…',
                retry: 'Pokušaj ponovno',
                type_filter: {
                    trigger: 'Vrsta',
                    label: 'Filtriraj po vrsti',
                    trigger_aria: 'Filtriraj po vrsti aktivnosti',
                },
                types: {
                    diagram: 'Dijagram',
                    table: 'Tablica',
                    field: 'Polje',
                    relationship: 'Veza',
                    note: 'Bilješka',
                    area: 'Područje',
                    dependency: 'Ovisnost',
                },
                you: 'Vi',
                unknown_user: 'Netko',
                empty_state: {
                    title: 'Još nema aktivnosti',
                    description:
                        'Započnite uređivanje da biste vidjeli nedavne promjene.',
                },
                errors: {
                    load_failed: 'Nije moguće učitati aktivnost.',
                },
                actions: {
                    add_tables: '{{user}} je dodao tablicu {{table}}',
                    remove_tables: '{{user}} je uklonio tablicu',
                    add_field: '{{user}} je dodao polje {{field}}',
                    remove_field: '{{user}} je uklonio polje',
                    update_field: '{{user}} je ažurirao polje {{field}}',
                    add_relationships: '{{user}} je dodao odnos',
                    remove_relationships: '{{user}} je uklonio odnos',
                    update_relationship: '{{user}} je ažurirao odnos',
                    add_notes: '{{user}} je dodao bilješku',
                    remove_notes: '{{user}} je uklonio bilješku',
                    add_areas: '{{user}} je dodao područje',
                    remove_areas: '{{user}} je uklonio područje',
                    add_dependencies: '{{user}} je dodao ovisnost',
                    remove_dependencies: '{{user}} je uklonio ovisnost',
                    fallback: '{{user}} je ažurirao dijagram',
                },
            },
            share_section: {
                title: 'Dijeli',
                tabs_label: 'Opcije dijeljenja',
                tabs: {
                    collaborators: 'Suradnici',
                    public_link: 'Javna poveznica',
                },
                collaborators: {
                    description:
                        'Pozovite suradnike s pristupom uređivača ili gledatelja. Već moraju imati FoxalDB račun.',
                    filter: 'Filtriraj',
                    clear: 'Očisti filtar',
                    no_results_title: 'Nema rezultata',
                    no_results_description:
                        'Nema suradnika koji odgovaraju vašem filtru.',
                    role_filter: {
                        trigger: 'Uloga',
                        label: 'Filtriraj po ulozi',
                        trigger_aria: 'Filtriraj po ulozi suradnika',
                    },
                },
                public_link: {
                    title: 'Javna poveznica',
                    description:
                        'Podijelite snimku dijagrama samo za čitanje s bilo kim tko ima poveznicu.',
                    coming_soon: 'Uskoro.',
                },
                loading: 'Učitavanje suradnika…',
                retry: 'Pokušaj ponovno',
                errors: {
                    load_failed: 'Suradnici se nisu mogli učitati.',
                },
                member_actions: {
                    title: 'Radnje suradnika',
                    trigger_aria: 'Radnje suradnika',
                    role: 'Uloga',
                    remove: 'Ukloni suradnika',
                },
            },
        },

        toolbar: {
            zoom_in: 'Uvećaj',
            zoom_out: 'Smanji',
            save: 'Spremi',
            show_all: 'Prikaži sve',
            undo: 'Poništi',
            redo: 'Ponovi',
            reorder_diagram: 'Automatski preuredi dijagram',
            highlight_overlapping_tables: 'Istakni preklapajuće tablice',
            clear_custom_type_highlight: 'Ukloni isticanje za "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Isticanje "{{typeName}}" - Kliknite za uklanjanje',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Odaberite svoj SGBD',
                description: 'Odaberite sustav baze podataka za novi dijagram.',
                search_placeholder:
                    'Pretraži sustave za upravljanje baze podataka…',
                search_no_results:
                    'Nijedan sustav za upravljanje baze podataka odgovara vašoj pretrazi.',
                clear_search: 'Očisti pretragu',
                primary_group: 'Primarne baze podataka',
                other_group: 'Ostale baze podataka',
            },

            destination: {
                aria_label: 'Gdje spremiti novi dijagram',
            },

            choose_creation_destination: {
                title: 'Gdje spremiti ovaj dijagram?',
                description:
                    'Odaberite želite li ga zadržati samo na ovom uređaju ili sinkronizirati s FoxalDB računom.',
                device_description:
                    'Spremljeno samo u ovom pregledniku. Dobro za brze skice izvan mreže.',
                online_description:
                    'Spremljeno na vaš račun i dostupno kad se prijavite na drugim uređajima.',
                remember_choice: 'Zapamti moj izbor za sljedeći put',
                back: 'Natrag',
                create: 'Stvori dijagram',
                save_preference_error_title: 'Postavka nije spremljena',
                save_preference_error_description:
                    'Dijagram je stvoren, ali zadano odredište nije bilo moguće spremiti. Možete to promijeniti u Postavkama.',
            },

            choose_intent: {
                title: 'Što želite učiniti?',
                description: 'Stvorite novi dijagram za {{database}}.',
                create_empty: 'Stvori prazan dijagram',
                create_empty_description:
                    'Krenite od nule dodavanjem vlastitih tablica.',
                import: 'Uvezi',
                import_description:
                    'Iz datoteke, zalijepljenog teksta ili vaše baze.',
                back: 'Natrag',
            },

            choose_import_method: {
                title: 'Kako želite uvesti?',
                description: 'Odaberite izvor za svoj {{database}} dijagram.',
                from_file: 'Datoteka ili zalijepljeni tekst',
                from_file_description:
                    'SQL, DBML, JSON, arhiva projekta (.zip).',
                from_database: 'Postojeća baza podataka',
                from_database_description:
                    'Pokrenite upit u bazi i zalijepite rezultat.',
                back: 'Natrag',
            },

            import_from_database: {
                title: 'Uvezi iz postojeće baze',
                description:
                    'Koristite ovo kada nemate SQL ili DBML datoteku sheme. Pokrenite upit u bazi, zatim zalijepite rezultat ispod.',
                database_edition: 'Izdanje baze',
                edition_regular: 'Standardno',
                run_query: 'Pokrenite ovaj upit u bazi',
                client_sql: 'SQL',
                paste_result: 'Zalijepite rezultat',
                paste_result_placeholder: 'Zalijepite rezultat upita ovdje…',
                check_result: 'Provjeri rezultat',
                valid_result: 'Rezultat izgleda valjano.',
                invalid_result:
                    'Rezultat nije mogao biti potvrđen. Provjerite sadržaj i pokušajte ponovno.',
                truncated_result:
                    'Rezultat je možda skraćen. Prilagodite postavke SQL klijenta i ponovno pokrenite upit.',
                waiting_for_result: 'Zalijepite rezultat upita za nastavak.',
                unsupported_database:
                    'Ekstrakcija sheme nije dostupna za ovu vrstu baze.',
                import_failed:
                    'Shema baze nije mogla biti uvezena. Provjerite rezultat i pokušajte ponovno.',
                back: 'Natrag',
                import: 'Uvezi',
            },

            import_schema: {
                title: 'Zalijepite svoju shemu',
                textarea_label: 'Sadržaj sheme',
                source_placeholder:
                    'Zalijepite SQL, DBML ili JSON ili ispustite datoteku…',
                auto_detect_hint: 'Format ćemo automatski prepoznati.',
                or_divider: 'ILI',
                choose_file: 'Odaberi datoteku',
                choose_file_or_project: 'Odaberite datoteku ili projekt',
                supported_formats_hint:
                    'Podržano: SQL, DBML, JSON, arhiva projekta (.zip)',
                privacy_info: {
                    link_label: 'Više informacija…',
                    title: 'Privatnost i podržani formati',
                    intro_import:
                        'Prije odabira datoteke, saznajte kako FoxalDB obrađuje vaše podatke tijekom uvoza.',
                    intro_merge:
                        'Prije odabira datoteke saznajte kako FoxalDB obrađuje vaše podatke pri spajanju. Arhivi projekata ostaju na vašem uređaju; za usporedbu šalje se samo pripremljena shema.',
                    highlights: {
                        no_execution:
                            'Uvoz koristi samo statičku analizu — vaš se kod nikada ne izvršava.',
                        no_full_upload:
                            'Potpune arhive projekta nikada se ne učitavaju na poslužitelj.',
                        filtered_files:
                            'Zadržavaju se samo datoteke relevantne za shemu; .env, vendor/, node_modules/ i tests/ su isključeni.',
                    },
                    simple_formats_title: 'SQL, DBML i JSON',
                    simple_formats_description:
                        'Obrađuje se u potpunosti u vašem pregledniku. Maksimalna veličina datoteke: {{sizeMb}} MB.',
                    project_archives_title: 'Arhive projekta (.zip)',
                    project_archives_description:
                        'Arhiva se otvara lokalno i izvlače se samo datoteke relevantne za shemu. Maksimalna veličina arhive: {{sizeMb}} MB.',
                    excluded_paths:
                        'Nikada nije uključeno: .env, vendor/, node_modules/, tests/ i druge izvorne datoteke koje nisu povezane sa shemom.',
                    table: {
                        framework: 'Framework',
                        files: 'Analizirane datoteke',
                        processing: 'Obrada',
                        processing_local: 'Samo preglednik',
                        processing_remote: 'Poslužitelj (potrebna prijava)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'Natrag',
                },
                change_file_aria: 'Promijeni datoteku, trenutno: {{name}}',
                selected_file: 'Odabrana datoteka: {{name}}',
                back: 'Natrag',
                import: 'Uvezi',
                mismatch: {
                    title: 'Ova shema izgleda kao {{detected}}, ali ste odabrali {{selected}}.',
                    description:
                        'Prebacite se na otkriveni tip baze ili se vratite da odaberete drugi.',
                    switch: 'Prebaci na {{database}}',
                    go_back: 'Natrag',
                },
                ambiguous: {
                    title: 'Odaberite izvorni DBMS',
                    multiple_dbms_title: 'Otkriveno je više SGBD-ova',
                    selection_help_percentages:
                        'Postoci pokazuju indeks podudarnosti SQL dijalekta za svaki SGBD.',
                    selection_help_recommended:
                        'Zvjezdica označava preporučeni SGBD.',
                    selection_help_aria: 'Pomoć o postocima i preporuci',
                    confidence_explanation:
                        'Postoci označavaju indeks podudarnosti SQL dijalekta za svaki DBMS.',
                    description:
                        'SQL dijalekt nije mogao biti automatski prepoznat. Potvrdite iz kojeg DBMS-a dolazi ova shema.',
                    choose_source: 'Odaberi izvorni DBMS',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% pouzdanosti, automatsko otkrivanje)',
                    recommended_tooltip: 'Preporučeni SGBD',
                    recommended_aria: '{{database}}, preporučeni SGBD',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'Nepodudarnost DBMS-a',
                        mismatch_description:
                            'Datoteka pokazuje {{detected}}, ali ste odabrali {{selected}}.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'Odaberite opciju koja će se primijeniti za ovaj uvoz.',
                        selection_help_percentages:
                            'Postoci pokazuju indeks podudarnosti za svaki SGBD.',
                        selection_help_recommended:
                            'Zvjezdica označava SGBD naveden u datoteci.',
                        selection_help_aria: 'Pomoć o postocima i preporuci',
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
                    dialect: '{{database}} prepoznat',
                    dbml: 'DBML prepoznat',
                    metadata_json: 'JSON metapodataka prepoznat',
                    diagram_json: 'JSON dijagrama prepoznat',
                    invalid_diagram_json: 'Nevažeći JSON dijagrama',
                    sql_ambiguous_title: 'SQL prepoznat',
                    sql_ambiguous_description:
                        'DBMS nije mogao biti automatski prepoznat.',
                    clickhouse_unsupported: 'Prepoznat je ClickHouse SQL',
                    unsupported: 'Nepodržani format',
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
                    analyzing_project: 'Analiza arhive projekta…',
                    detected: 'Otkriven je projekt {{framework}}',
                    migrations_found_one: 'Pronađena je {{count}} migracija',
                    migrations_found_other: 'Pronađeno je {{count}} migracija',
                    schema_files_found_one:
                        'Pronađena je {{count}} datoteka sheme',
                    schema_files_found_other:
                        'Pronađeno je {{count}} datoteka sheme',
                    model_snapshots_found_one:
                        'Pronađen je {{count}} snimak modela',
                    model_snapshots_found_other:
                        'Pronađeno je {{count}} snimaka modela',
                    sql_migrations_found_one:
                        'Pronađena je {{count}} SQL migracija',
                    sql_migrations_found_other:
                        'Pronađeno je {{count}} SQL migracija',
                    migrations_button_one: 'Pronađena je {{count}} migracija',
                    migrations_button_other: 'Pronađeno je {{count}} migracija',
                    schema_files_button_one:
                        'Pronađena je {{count}} datoteka sheme',
                    schema_files_button_other:
                        'Pronađeno je {{count}} datoteka sheme',
                    model_snapshots_button_one:
                        'Pronađen je {{count}} snimak modela',
                    model_snapshots_button_other:
                        'Pronađeno je {{count}} snimaka modela',
                    sql_migrations_button_one:
                        'Pronađena je {{count}} SQL migracija',
                    sql_migrations_button_other:
                        'Pronađeno je {{count}} SQL migracija',
                    multiple_projects_title:
                        'Otkriveno je više shema baza podataka',
                    multiple_projects_description:
                        'Ova arhiva sadrži više od jednog podržanog projekta baze podataka. Odaberite koji želite uvesti.',
                    multiple_database_groups_title:
                        'Otkriveno je više shema baze podataka',
                    multiple_database_groups_description:
                        'Ovaj projekt sadrži više shema baze podataka. Odaberite koju želite uvesti.',
                    choose_database_group: 'Odaberite shemu baze podataka',
                    group_recommended_aria: '{{label}} preporučeno',
                    group_recommended_tooltip: 'Preporučena shema',
                    choose_project: 'Odaberite projekt',
                    unsupported_project: 'Nepodržana arhiva projekta',
                    unsupported_project_description:
                        'U ovoj arhivi nije pronađen podržani Laravel, Prisma, Drizzle, Rails, Entity Framework Core ili Django projekt.',
                    project_root: 'Korijen projekta: {{path}}',
                    sign_in_to_import_framework:
                        'Prijavite se za uvoz {{framework}} projekata kada uvoz bude dostupan.',
                    remote_processing_notice:
                        'Kada uvoz bude dostupan, obrađivat će se samo datoteke relevantne za shemu.',
                    remote_processing_scope:
                        'Cijela arhiva i nevezani izvorni kod nikada se ne učitavaju.',
                    remote_processing_security:
                        'Analiza je statična i ne izvršava učitani kod.',
                },
                errors: {
                    unreadable_file:
                        'Odabrana datoteka nije mogla biti pročitana.',
                    malformed_json: 'JSON sadržaj nije mogao biti parsiran.',
                    unsupported: 'Ovaj format nije podržan za uvoz sheme.',
                    diagram_json:
                        'JSON dijagrama može se uvesti putem opcije datoteke dijagrama.',
                    clickhouse_unsupported:
                        'SQL DDL uvoz nije podržan za ClickHouse. Koristite DBML ili uvezite iz postojeće baze.',
                    file_too_large: 'Odabrana datoteka je veća od 5 MB.',
                    archive_too_large:
                        'Odabrana arhiva projekta veća je od 50 MB.',
                    archive_invalid:
                        'Odabrana datoteka nije valjana arhiva projekta.',
                    unsupported_file_extension:
                        'Podržane su samo .sql, .dbml, .json i .zip arhive projekata.',
                    import_failed:
                        'Shemu nije bilo moguće uvesti. Provjerite sadržaj i pokušajte ponovno.',
                    invalid_diagram_json:
                        'JSON dijagrama nije valjan. Provjerite datoteku i pokušajte ponovno.',
                    invalid_diagram_json_hint:
                        'Provjerite datoteku i pokušajte ponovno.',
                    project_import: {
                        unauthenticated:
                            'Prijavite se za uvoz ovog projektnog okvira.',
                        parser_unavailable:
                            'Ovaj projektni okvir trenutačno se ne može uvesti. Pokušajte ponovno kasnije.',
                        unsafe_path:
                            'Putanja datoteke u ovom projektnom paketu nije dopuštena.',
                        duplicate_path:
                            'Ovaj projektni paket sadrži duplicirane putanje datoteka.',
                        disallowed_file:
                            'Paket uključuje datoteku koja nije dopuštena za odabrani okvir.',
                        missing_evidence:
                            'Paket ne sadrži dovoljno datoteka sheme za odabrani okvir.',
                        bundle_too_many_files:
                            'Projektni paket sadrži previše datoteka.',
                        bundle_file_too_large:
                            'Jedna datoteka u projektnom paketu je prevelika.',
                        bundle_total_too_large:
                            'Projektni paket je ukupno prevelik.',
                        parse_failed:
                            'Shema projekta nije se mogla analizirati. Provjerite arhivu i pokušajte ponovno.',
                        network_failure:
                            'Zahtjev za uvoz projekta nije se mogao dovršiti. Provjerite vezu i pokušajte ponovno.',
                        remote_failure:
                            'Usluga uvoza projekta vratila je neočekivanu pogrešku. Pokušajte ponovno kasnije.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS upute',
                    title: 'Upute',
                    step_1: 'Idite na Tools > Options > Query Results > SQL Server.',
                    step_2: 'Ako koristite "Results to Grid," promijenite Maximum Characters Retrieved za Non-XML podatke (postavite na 9999999).',
                },
            },

            cancel: 'Odustani',
            back: 'Natrag',
            empty_diagram: 'Prazna baza podataka',
            continue: 'Nastavi',
            import: 'Uvezi',
        },

        share_diagram_dialog: {
            title: 'Podijeli dijagram',
            description:
                'Pozovite suradnike s pristupom uređivača ili gledatelja. Već moraju imati FoxalDB račun.',
            share_button: 'Podijeli',
            empty_members: 'Još nema suradnika.',
            remove: 'Ukloni',
            roles: {
                owner: 'Vlasnik',
                editor: 'Uređivač',
                viewer: 'Gledatelj',
            },
            add_member: {
                title: 'Dodaj suradnika',
                email_label: 'E-pošta',
                email_placeholder: 'Adresa e-pošte',
                add: 'Dodaj',
                adding: 'Dodavanje…',
                cancel: 'Odustani',
                success: 'Dijeljenje je ažurirano.',
                helper: 'Postojeći korisnici FoxalDB-a odmah dobivaju pristup. Inače stvaramo pozivnicu za ovu e-adresu. Uloge se mijenjaju na ploči dijeljenja.',
            },
            invitations: {
                heading: 'Pozivnice na čekanju',
                pending: 'Na čekanju',
                expired: 'Istekla',
                expires: 'Istječe {{date}}',
                resend: 'Pošalji ponovno',
                resending: 'Ponovno slanje…',
                renewed: 'Pozivnica je obnovljena.',
                revoke: 'Opozovi pozivnicu',
                role_failed: 'Uloga pozivnice nije promijenjena.',
                resend_failed: 'Pozivnica nije obnovljena.',
                resend_limited:
                    'Pričekajte prije ponovnog slanja ove pozivnice.',
                revoke_failed: 'Pozivnica nije opozvana.',
                load_failed: 'Pozivnice nije moguće učitati.',
            },
            errors: {
                load_failed: 'Suradnici se nisu mogli učitati.',
                add_failed: 'Suradnik nije mogao biti dodan.',
                role_failed: 'Uloga suradnika nije mogla biti promijenjena.',
                remove_failed: 'Suradnik nije mogao biti uklonjen.',
            },
        },

        diagram_invitation: {
            title: 'Pozivnica za dijagram',
            loading: 'Učitavanje pozivnice…',
            invited_by: 'Pozvao',
            diagram: 'Dijagram',
            role: 'Uloga',
            sent_to: 'Poslano na',
            expires: 'Istječe',
            create_account: 'Stvori račun',
            sign_in: 'Prijava',
            back: 'Natrag',
            wrong_account:
                'Ova pozivnica poslana je na {{invitedEmail}}. Prijavljeni ste kao {{currentEmail}}.',
            switch_account: 'Odjavi se i promijeni račun',
            accept: 'Prihvati pozivnicu',
            accepting: 'Prihvaćanje…',
            accepted: 'Ova pozivnica je već prihvaćena.',
            open_diagram: 'Otvori dijagram',
            expired: 'Ova pozivnica je istekla.',
            revoked: 'Ova pozivnica je opozvana.',
            invalid: 'Ova poveznica pozivnice nije valjana.',
            retry: 'Pokušaj ponovno',
            generic_error: 'Nešto je pošlo po krivu. Pokušajte ponovno.',
        },

        diagram_role: {
            owner: 'Vlasnik',
            editor: 'Uređivač',
            viewer: 'Gledatelj',
        },

        editor_role: {
            view_only: 'Samo pregled',
        },

        open_diagram_dialog: {
            title: 'Otvori dijagram',
            description: 'Odaberite dijagram za otvaranje s popisa u nastavku.',
            tabs: {
                device: 'Na ovom uređaju',
                online: 'Na mreži',
            },
            local_storage_indicator: {
                description:
                    'Ovaj dijagram pohranjen je samo u ovom pregledniku.',
            },
            empty: {
                device: 'Nema dijagrama na ovom uređaju.',
                online: 'Nema mrežnih dijagrama.',
                online_role_filter: 'Nema mrežnih dijagrama za ovu ulogu.',
            },
            role_filter: {
                all: 'Sve uloge',
                popover_title: 'Filtriraj po ulozi',
                filter_button_aria: 'Otvori filtar uloga',
                clear: 'Očisti filtar',
            },
            guest_online_disabled:
                'Prijavite se za pristup mrežnim dijagramima.',
            table_columns: {
                database: 'Baza podataka',
                name: 'Dijagram',
                role: 'Uloga',
                created_at: 'Stvoreno',
                last_modified: 'Izmijenjeno',
                tables_count: 'Tablice',
                actions: 'Radnje',
            },
            cancel: 'Odustani',
            open: 'Otvori',
            new_diagram: 'Novi dijagram',
            put_online: {
                label: 'Stavi na mrežu',
                copy: 'Kopiraj',
                move: 'Premjesti',
                sign_in_required:
                    'Prijavite se da biste stavili ovaj dijagram na mrežu',
            },
            errors: {
                put_online_failed: 'Nije moguće staviti dijagram na mrežu.',
                duplicate_failed: 'Nije moguće duplicirati dijagram.',
                copy_to_device_failed:
                    'Nije moguće kopirati dijagram na ovaj uređaj.',
            },
            diagram_actions: {
                open: 'Otvori',
                duplicate: 'Dupliciraj',
                copy_to_device: 'Kopiraj na ovaj uređaj',
                delete: 'Izbriši',
            },
        },

        export_wizard: {
            filter: {
                back: 'Natrag',
                mode: {
                    none: 'Bez filtra',
                    current: 'Trenutačni filtar',
                    custom: 'Prilagođeni filtar',
                    saved: 'Spremljeni filtar',
                },
                trigger: {
                    none: 'Filtar izvoza',
                    current: 'Trenutačni filtar uređivača',
                    custom: 'Prilagođeni filtar izvoza',
                    saved: 'Spremljeni filtar: {{name}}',
                    saved_missing: 'Spremljeni filtar nije dostupan',
                },
                custom: {
                    use_draft: 'Upotrijebi ovaj prilagođeni filtar',
                },
                saved: {
                    search_placeholder: 'Pretraži filtre…',
                    search_aria: 'Pretraži spremljene filtre',
                    empty: 'Još nema spremljenih filtara.',
                    invalid:
                        'Ovaj spremljeni filtar nije valjan za ovaj dijagram.',
                },
                block: {
                    custom_inactive:
                        'Dodajte potpuni uvjet ili odaberite drugi način filtriranja.',
                    current_inactive:
                        'Filtar uređivača je prazan. Odaberite drugi filtar izvoza.',
                    saved_missing: 'Ovaj spremljeni filtar više nije dostupan.',
                    saved_invalid:
                        'Ovaj spremljeni filtar se ne može primijeniti.',
                    too_complex: 'Ovaj filtar je previše složen za izvoz.',
                    invalid_references:
                        'Ovaj filtar upućuje na nedostajuće stavke dijagrama.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} CHECK ograničenje isključeno iz ovog izvoza',
                    trigger_aria_few:
                        '{{count}} CHECK ograničenja isključena iz ovog izvoza',
                    trigger_aria_other:
                        '{{count}} CHECK ograničenja isključeno iz ovog izvoza',
                },
                tooltip: {
                    title_one: '{{count}} CHECK ograničenje isključeno',
                    title_few: '{{count}} CHECK ograničenja isključena',
                    title_other: '{{count}} CHECK ograničenja isključeno',
                    excluded_field_one:
                        'Ovo ograničenje koristi polje isključeno filtrom.',
                    excluded_field_few:
                        'Ova ograničenja koriste polja isključena filtrom.',
                    excluded_field_other:
                        'Ova ograničenja koriste polja isključena filtrom.',
                    unverified_one:
                        'Polja koja koristi ovo ograničenje nisu se mogla pouzdano utvrditi.',
                    unverified_few:
                        'Polja koja koriste ova ograničenja nisu se mogla pouzdano utvrditi.',
                    unverified_other:
                        'Polja koja koriste ova ograničenja nisu se mogla pouzdano utvrditi.',
                    invalid_expression_one:
                        'Ovo ograničenje nije bilo moguće provjeriti.',
                    invalid_expression_few:
                        'Ova ograničenja nije bilo moguće provjeriti.',
                    invalid_expression_other:
                        'Ova ograničenja nije bilo moguće provjeriti.',
                    local_policy:
                        'CHECK analiza nije dostupna za lokalne dijagrame pri djelomičnom izvozu tablica.',
                    service_unavailable:
                        'Usluga analize privremeno nije dostupna. Neprovjerena ograničenja su izostavljena iz predostrožnosti.',
                    unsupported_dialect:
                        'CHECK analiza nije podržana za ovaj SQL dijalekt.',
                    resource_limit:
                        'Dijagram je bio prevelik za analizu. Neprovjerena ograničenja su izostavljena.',
                    show_details: 'Kliknite za detalje.',
                },
                popover: {
                    title_one: 'Isključeno CHECK ograničenje ({{count}})',
                    title_few: 'Isključena CHECK ograničenja ({{count}})',
                    title_other: 'Isključena CHECK ograničenja ({{count}})',
                    close_aria: 'Zatvori detalje isključenja CHECK-a',
                },
                detail: {
                    excluded_field_one: 'Polje isključeno filtrom: {{field}}',
                    excluded_fields_other:
                        'Polja isključena filtrom: {{fields}}',
                    excluded_field_unknown:
                        'Ovo ograničenje koristi polja isključena filtrom.',
                    unverified:
                        'Ovisnosti ovog ograničenja nisu se mogle utvrditi.',
                    invalid_expression:
                        'Ovo ograničenje nije bilo moguće provjeriti.',
                    unsupported_dialect:
                        'CHECK analiza nije podržana za ovaj SQL dijalekt.',
                    analysis_unavailable:
                        'Ovo ograničenje nije bilo moguće provjeriti za ovaj izvoz.',
                    resource_limit:
                        'Ovo ograničenje nije bilo moguće analizirati jer je dijagram premašio granice analize.',
                },
            },
            title: 'Izvoz',
            description: 'Odaberite format za izvoz dijagrama.',
            back: 'Natrag',
            export: 'Izvezi',
            generated_files: {
                close_preview: 'Zatvori pregled',
                close_preview_aria: 'Zatvori pregled datoteke',
            },
            sql: {
                target_step: {
                    title: 'Izvezi SQL',
                    description:
                        'Odaberite ciljnu bazu podataka za svoj {{database}} dijagram.',
                    source_label: 'Izvorna baza: {{database}}',
                    same_dialect_description: 'Izvezi kao {{database}} DDL',
                    cross_dialect_description:
                        'Pretvori iz {{source}} u {{target}}',
                },
                unsupported_source: {
                    title: 'SQL izvoz nije dostupan za {{database}}',
                    description:
                        'Deterministički SQL izvoz nije podržan za ovu vrstu baze podataka u FoxalDB-u.',
                },
                preview_step: {
                    title: 'SQL pregled',
                    description: 'Pregledajte generirani {{database}} skript.',
                    target_label: 'Cilj: {{database}}',
                    generating: 'Generiranje {{database}} SQL-a...',
                    download: 'Preuzmi SQL',
                    error: 'SQL nije mogao biti generiran. Pokušajte ponovno.',
                    empty: 'Za trenutni dijagram nije generiran SQL.',
                },
            },
            sections: {
                database: 'Baza podataka',
                framework: 'Framework',
                portable: 'Shema',
                visual: 'Vizualno',
            },
            targets: {
                unsupported_framework:
                    'Izvoz {{framework}} nije kompatibilan sa SGBD-om dijagrama',
                sql: {
                    title: 'SQL',
                    description:
                        'DDL skripta baze podataka za trenutni dijagram',
                    description_generic: 'DDL skripta baze podataka',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Prijenosna DBML datoteka sheme',
                    coming_soon:
                        'Izvoz datoteke uskoro. Pregledajte i kopirajte DBML na bočnoj ploči.',
                },
                framework: {
                    coming_soon: 'Planirano za buduću fazu izvoza.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Prijenosna FoxalDB datoteka dijagrama',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'ZIP arhiva Laravel migracija',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Izvoz Prisma sheme',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Izvoz Entity Framework Core',
                },
                rails: {
                    title: 'Rails',
                    description: 'Izvoz Ruby on Rails sheme',
                },
                django: {
                    title: 'Django',
                    description:
                        'Django 6.1 izvoz aplikacije spremne za ugradnju',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Izvoz Drizzle 0.45 paketa sheme',
                },
                png: {
                    title: 'PNG',
                    description: 'Raster slika',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Raster slika',
                },
                svg: {
                    title: 'SVG',
                    description: 'SVG snimka dijagrama',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Pregledajte generirani DBML shemu.',
                    generating: 'Generiranje DBML-a...',
                    download: 'Preuzmi DBML',
                    error: 'DBML nije mogao biti generiran. Pokušajte ponovno.',
                    empty: 'Za trenutni dijagram nije generiran DBML.',
                },
            },
            json: {
                download_step: {
                    description: 'Izvezite prenosivu kopiju ovog dijagrama.',
                    explanation:
                        'Izvozi se cijeli dijagram. Uvoz ove datoteke stvara novi dijagram; trenutni dijagram se ne prepisuje.',
                    filename_label: 'Naziv datoteke: {{filename}}',
                    download: 'Preuzmi JSON',
                    loading: 'Učitavanje JSON pregleda...',
                    empty: 'Nijedna tablica ili prikaz ne odgovara trenutačnom filtru izvoza.',
                },
            },
            visual: {
                preview: {
                    title: 'Pregled',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Nijedna tablica ili prikaz ne odgovara trenutačnom filtru izvoza.',
                },
                options_step: {
                    description: 'Odaberite kako izvesti ovu {{format}} sliku.',
                    explanation:
                        'Izvezite filtriranu sliku dijagrama s pregledom uživo.',
                    show_views: 'Prikaži poglede',
                    show_views_description:
                        'Uključite poglede baze podataka koji prolaze filtar izvoza.',
                    show_areas: 'Prikaži područja',
                    show_areas_description:
                        'Nacrtajte okvire područja oko grupiranih tablica. Skrivanje područja ne pomiče tablice.',
                    show_notes: 'Prikaži bilješke',
                    show_notes_description:
                        'Uključite bilješke dijagrama na izvezenoj slici.',

                    filename_label: 'Naziv datoteke: {{filename}}',
                    extent_label: 'Područje izvoza',
                    extent_diagram: 'Cijeli dijagram',
                    extent_diagram_description:
                        'Uključite cijeli trenutačno prikazani dijagram, uključujući tablice izvan trenutačnog prikaza.',
                    extent_viewport: 'Trenutačni prikaz',
                    extent_viewport_description:
                        'Izvezite samo ono što je trenutačno vidljivo na platnu.',
                    scale_label: 'Skala',
                    scale_description:
                        'Množi razlučivost izvoza.\n2x udvostručuje širinu i visinu u pikselima.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Uključi uzorak pozadine',
                    pattern_description:
                        'Dodajte blagi uzorak mreže na pozadinu.',
                    transparent: 'Prozirna pozadina',
                    transparent_description:
                        'Izvezite PNG bez jednobojne pozadine.',
                    svg_limitation:
                        'Ovaj SVG je snimka dijagrama za preglednik,\na ne potpuno urediva vektorska datoteka.',
                    svg_limitation_aria: 'O ograničenjima SVG izvoza',
                    export: 'Izvezi',
                    generating: 'Generiranje slike...',
                    error: 'Sliku nije moguće izvesti. Pokušajte ponovno.',
                    error_canvas: 'Nije pronađeno platno dijagrama za izvoz.',
                    error_too_large:
                        'Ovaj je dijagram prevelik za izvoz u {{scale}}. Smanjite skalu ili izvezite trenutačni prikaz.',
                    error_empty: 'Na platnu nema ničega za izvoz.',
                },
            },
            prisma: {
                unsupported_database:
                    'Prisma izvoz nije dostupan za trenutnu vrstu baze podataka.',
                version_step: {
                    title: 'Prisma verzija',
                    description:
                        'Odaberite glavnu Prisma verziju za izvoz schema.prisma.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Preporučeno',
                    prisma_6: 'Prisma 6',
                    continue: 'Nastavi',
                },
                preview_step: {
                    description: 'Pregledajte generiranu Prisma shemu.',
                    generating: 'Generiranje Prisma sheme...',
                    download: 'Preuzmi schema.prisma',
                    generation_error:
                        'Nije moguće generirati Prisma shemu. Pokušajte ponovno.',
                    empty: 'Za trenutni dijagram nije generirana Prisma shema.',
                    limitations: 'Ograničenja',
                    errors: {
                        unsupported_database:
                            'Prisma izvoz nije podržan za ovu vrstu baze podataka.',
                        empty_diagram: 'Dijagram nema tablice za izvoz.',
                        invalid_primary_key:
                            'Tablica ima nevažeću konfiguraciju primarnog ključa.',
                        unsupported_structural_field:
                            'Primarni ili strani ključ koristi nepodržani tip polja.',
                        invalid_enum:
                            'Definicija enuma nije mogla biti izvezena.',
                    },
                    notes: {
                        view_skipped:
                            'Pogledi baze podataka ne izvode se u Prisma sheme.',
                        schema_namespace_unsupported:
                            'Sheme/imena prostora tablica nisu mapirani u ovom izvozu.',
                        unsupported_field_omitted:
                            'Neka nepodržana polja su izostavljena.',
                        unsupported_default_omitted:
                            'Neke nepodržane zadane vrijednosti su izostavljene.',
                        unsupported_index_omitted:
                            'Neki indeksi su izostavljeni.',
                        relation_skipped: 'Odnos nije mogao biti izvezen.',
                        relation_degraded:
                            'Odnos je izvezen s smanjenom vjernosti.',
                        composite_fk_unsupported:
                            'Složeni strani ključevi nisu podržani.',
                        many_to_many_label_only:
                            'Odnosi više-prema-više bez spojne tablice izvode se samo kao oznaka.',
                        set_null_omitted:
                            'ON DELETE SET NULL je izostavljen gdje nije podržan.',
                        enum_skipped: 'Enum nije mogao biti izvezen.',
                        composite_type_skipped:
                            'Složeni tip nije mogao biti izvezen.',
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
                    'Izvoz EF Core nije dostupan za trenutačni tip baze podataka.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'O ovom EF Core izvozu',
                    export_info:
                        'Ovaj izvoz generira EF Core 10 (.NET 10) model projekt.\nMigracije nisu uključene.\nIzradite ih lokalno pomoću EF Core CLI iz izvezenog projekta.',
                    explanation:
                        'Izvezite modelni projekt EF Core 10 (.NET 10). Pružatelj baze podataka izvodi se iz trenutačnog dijagrama. Migracije se ne generiraju; možete ih lokalno stvoriti iz izvezenog projekta.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Pružatelj: {{provider}}',
                    migrations_not_generated:
                        'Ovaj izvoz ne uključuje migracije. Upotrijebite generirani projekt da biste lokalno stvorili migracije pomoću EF Core CLI-ja.',
                    namespace: 'Imenski prostor',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Korijenski C# imenski prostor za generirani projekt.\nOstavite prazno da poslužitelj odabere jedan iz naziva dijagrama.',
                    namespace_help_aria: 'Pomoć za namespace',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'Naziv klase DbContext.\nOstavite prazno da biste koristili AppDbContext.',
                    db_context_help_aria: 'Pomoć za DbContext',
                    export: 'Izvezi',
                    generating: 'Generiranje EF Core projekta…',
                    error_rate_limited:
                        'Previše zahtjeva za izvoz. Pričekajte trenutak i pokušajte ponovno.',
                    error_unexpected:
                        'Nije moguće izvesti EF Core projekt. Pokušajte ponovno.',
                    error_semantic: 'EF Core projekt nije moguće generirati.',
                    error_unauthenticated:
                        'Morate biti prijavljeni da biste izvezli EF Core projekte.',

                    errors: {
                        empty_diagram: 'Dijagram nema tablice za izvoz.',
                    },
                },
                result_step: {
                    description: 'Pregledajte generirani EF Core projekt.',
                    success: 'EF Core projekt je generiran.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Pružatelj: {{provider}}',
                    generated_files: 'Generirane datoteke ({{count}})',
                    notes: 'Napomene',
                    download_zip: 'Preuzmi ZIP',
                    error_unsafe_path:
                        'Izvoz sadrži nesigurnu putanju datoteke i nije preuzet.',
                    error_empty_files: 'Izvoz nije sadržavao nijednu datoteku.',
                },
            },
            rails: {
                unsupported_database:
                    'Izvoz u Rails nije dostupan za trenutačni tip baze podataka.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'O ovom Rails izvozu',
                    export_info:
                        'Ovaj izvoz je trenutačna osnovna shema za Rails 8.1, a ne rekonstruirana povijest migracija. Primijenite ga na novu ili postojeću Rails aplikaciju prema generiranom README-u.',
                    explanation:
                        'Ovaj izvoz je trenutačna osnovna shema za Rails 8.1, a ne rekonstruirana povijest migracija. Primijenite ga na novu ili postojeću Rails aplikaciju prema generiranom README-u.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Pružatelj: {{provider}}',
                    generating: 'Generiranje Rails paketa...',
                    success: 'Rails 8.1 paket je generiran.',
                    generated_files: 'Generirane datoteke ({{count}})',
                    notes_heading: 'Napomene',
                    notes: railsExportNoteMessages,
                    download_zip: 'Preuzmi ZIP',
                    retry: 'Pokušaj ponovno',
                    error_semantic: 'Rails paket nije bilo moguće generirati.',
                    error_unauthenticated:
                        'Morate biti prijavljeni da biste izvezli Rails pakete.',
                    error_invalid_request:
                        'Dijagram nije bilo moguće izvesti. Možda je nevažeći ili prevelik.',
                    error_rate_limited:
                        'Previše zahtjeva za izvoz. Pričekajte trenutak i pokušajte ponovno.',
                    error_unexpected:
                        'Rails paket nije bilo moguće izvesti. Pokušajte ponovno.',
                    error_unsafe_path:
                        'Izvoz sadrži nesigurnu putanju datoteke i nije preuzet.',
                    error_empty_files: 'Izvoz nije sadržavao nijednu datoteku.',
                    error_invalid_package:
                        'Generirani paket nije važeći i nije preuzet.',

                    errors: {
                        empty_diagram: 'Dijagram nema tablice za izvoz.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django izvoz trenutačno podržava PostgreSQL, MySQL, MariaDB i SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'O ovom Django izvozu',
                    export_info:
                        'Ovaj izvoz je Django aplikacija spremna za ugradnju (`foxaldb_models`). 0001_initial.py je početna migracija trenutačne sheme, a ne rekonstruirana Django povijest migracija. Provjera u izvođenju protiv Django 6.1.3 pokriva SQLite, PostgreSQL, MySQL i MariaDB.',
                    explanation:
                        'Ovaj izvoz je Django aplikacija spremna za ugradnju (`foxaldb_models`). 0001_initial.py je početna migracija trenutačne sheme, a ne rekonstruirana Django povijest migracija. Provjera u izvođenju protiv Django 6.1.3 pokriva SQLite, PostgreSQL, MySQL i MariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Pružatelj: {{provider}}',
                    package_type:
                        'Paket: Django aplikacija spremna za ugradnju (`foxaldb_models`)',
                    generating: 'Generiranje Django paketa…',
                    success: 'Django 6.1 paket generiran.',
                    generated_files: 'Generirane datoteke ({{count}})',
                    notes_heading: 'Napomene',
                    warnings_heading: 'Upozorenja ({{count}})',
                    adaptations_heading_one: 'Tehnička prilagodba',
                    adaptations_heading_other:
                        'Tehničke prilagodbe ({{count}})',
                    path_label: 'Put: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'Preuzmi ZIP',
                    retry: 'Pokušaj ponovno',
                    error_semantic: 'Django paket nije mogao biti generiran.',
                    error_unauthenticated:
                        'Morate biti prijavljeni da biste izvezli Django pakete.',
                    error_invalid_request:
                        'Dijagram nije mogao biti izvezen. Možda je nevažeći ili prevelik.',
                    error_rate_limited:
                        'Previše zahtjeva za izvoz. Pričekajte trenutak i pokušajte ponovno.',
                    error_unexpected:
                        'Django izvoz nije uspio na poslužitelju. Pokušajte ponovno.',
                    error_network:
                        'Poslužitelj nije dostupan. Provjerite vezu i pokušajte ponovno.',
                    error_unsafe_path:
                        'Izvoz sadrži nesigurnu putanju datoteke i nije preuzet.',
                    error_empty_files: 'Izvoz nije uključivao datoteke.',
                    error_invalid_package:
                        'Generirani paket nije važeći i nije preuzet.',
                    errors: {
                        unsupported_database:
                            'Django izvoz nije dostupan za ovu vrstu baze podataka.',
                        empty_diagram: 'Dijagram nema tablica za izvoz.',
                        unsupported_structural_field:
                            'Polje primarnog ključa na «{{path}}» ne može se predstaviti u Django.',
                        mysql_catalog_collision:
                            'MySQL katalozi se sudaraju nakon uklanjanja kataloga za «{{path}}».',
                        mariadb_catalog_collision:
                            'MariaDB katalozi se sudaraju nakon uklanjanja kataloga za «{{path}}».',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle izvoz trenutačno podržava PostgreSQL, MySQL, MariaDB i SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'O ovom Drizzle izvozu',
                    export_info:
                        'Ovaj izvoz je Drizzle paket sheme. schema.ts je izvor istine. drizzle.config.ts je bez vjerodajnica (samo dijalekt, put sheme i izlazni direktorij). Povijest SQL migracija se ne rekonstruira. Runtime provjera drizzle-kit pokriva SQLite, PostgreSQL, MySQL i MariaDB.',
                    explanation:
                        'Ovaj izvoz je Drizzle paket sheme. schema.ts je izvor istine. drizzle.config.ts je bez vjerodajnica (samo dijalekt, put sheme i izlazni direktorij). Povijest SQL migracija se ne rekonstruira. Runtime provjera drizzle-kit pokriva SQLite, PostgreSQL, MySQL i MariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Pružatelj: {{provider}}',
                    package_type:
                        'Paket: Drizzle shema (schema.ts + drizzle.config.ts)',
                    generating: 'Generiranje Drizzle paketa…',
                    success: 'Drizzle paket generiran.',
                    generated_files: 'Generirane datoteke ({{count}})',
                    notes_heading: 'Napomene',
                    warnings_heading: 'Upozorenja ({{count}})',
                    adaptations_heading_one: 'Tehnička prilagodba',
                    adaptations_heading_other:
                        'Tehničke prilagodbe ({{count}})',
                    path_label: 'Put: {{path}}',
                    unknown_note:
                        'Vraćena je dodatna napomena izvoza koja se nije mogla lokalizirati.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'Preuzmi ZIP',
                    retry: 'Pokušaj ponovno',
                    error_semantic: 'Drizzle paket nije mogao biti generiran.',
                    error_unauthenticated:
                        'Morate biti prijavljeni da biste izvezli Drizzle pakete.',
                    error_invalid_request:
                        'Dijagram se nije mogao izvesti. Možda je nevažeći ili prevelik.',
                    error_rate_limited:
                        'Previše zahtjeva za izvoz. Pričekajte trenutak pa pokušajte ponovno.',
                    error_unexpected:
                        'Drizzle izvoz nije uspio na poslužitelju. Pokušajte ponovno.',
                    error_network:
                        'Nije moguće dohvatiti poslužitelj. Provjerite vezu i pokušajte ponovno.',
                    error_unsafe_path:
                        'Izvoz sadrži nesiguran put datoteke i nije preuzet.',
                    error_empty_files: 'Izvoz nije sadržavao nijednu datoteku.',
                    error_invalid_package:
                        'Generirani paket nije valjan i nije preuzet.',
                    errors: {
                        unsupported_database:
                            'Drizzle izvoz nije dostupan za ovaj tip baze podataka.',
                        empty_diagram: 'Dijagram nema tablica za izvoz.',
                        unsupported_structural_field:
                            'Polje primarnog ključa ili strukturno polje na «{{path}}» ne može se prikazati u Drizzleu.',
                        mysql_catalog_collision:
                            'Više MySQL kataloga sadrži istu fizičku tablicu «{{path}}» i ne mogu se sigurno spljoštiti u jednu Drizzle MySQL shemu.',
                        mariadb_catalog_collision:
                            'Više MariaDB kataloga sadrži istu fizičku tablicu «{{path}}» i ne mogu se sigurno spljoštiti u jednu Drizzle MariaDB shemu.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description: 'Odaberite kako izvesti Laravel migracije.',
                    explanation:
                        'Generirajte ZIP datoteka Laravel migracija iz trenutačnog dijagrama.',
                    filename_label: 'Naziv datoteke: {{filename}}',
                    laravel_version: 'Laravel verzija',
                    version_recommended: 'Preporučeno',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy verzija',
                    legacy_warning_description:
                        'Ova Laravel verzija više ne prima sigurnosne ispravke. Struktura migracija se provjerava, ali njihovo izvršavanje na ovoj verziji više se ne testira automatski.',
                    include_indexes: 'Uključi indekse tablica',
                    include_indexes_description:
                        'Izvezi eksplicitne definicije indeksa.\nJedinstvena ograničenja na razini polja uvijek su uključena.',
                    include_foreign_keys: 'Uključi vanjske ključeve',
                    include_foreign_keys_description:
                        'Izvezi zasebne migracijske datoteke za vanjske ključeve.',
                    export: 'Izvezi',
                    generating: 'Generiranje Laravel migracija...',
                    error: 'Laravel migracije nisu se mogle izvesti. Pokušajte ponovno.',
                    error_unauthenticated:
                        'Morate biti prijavljeni da biste izvezli Laravel migracije.',
                    error_forbidden:
                        'Nemate dopuštenje za izvoz ovog dijagrama.',
                    error_not_found: 'Ovaj dijagram nije pronađen.',
                    error_empty: 'Ovaj dijagram nema tablica za izvoz.',
                    error_invalid:
                        'Dijagram se nije mogao izvesti. Provjerite shemu i pokušajte ponovno.',
                    error_network:
                        'Nije moguće dohvatiti poslužitelj. Provjerite vezu i pokušajte ponovno.',
                },
            },
        },

        export_dialog: {
            title: 'Izvezi',
            description: 'Odaberite format za izvoz dijagrama.',
            schema_code_section: 'Shema / Kod',
            visual_section: 'Vizualno',
            sql: {
                title: 'SQL',
                description: 'DDL skripta baze podataka za trenutni dijagram',
                description_generic: 'DDL skripta baze podataka',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'Izvoz datoteke uskoro. Pregledajte i kopirajte DBML na bočnoj ploči.',
            },
            diagram_json: {
                title: 'Dijagram JSON',
                description: 'Prijenosna FoxalDB datoteka dijagrama',
            },
            laravel_migrations: {
                title: 'Laravel migracije',
                description: 'ZIP arhiva Laravel migracija',
            },
            png: {
                title: 'PNG',
                description: 'Raster slika',
            },
            jpg: {
                title: 'JPG',
                description: 'Raster slika',
            },
            svg: {
                title: 'SVG',
                description: 'Vektorska slika',
            },
        },

        export_sql_dialog: {
            title: 'Izvezi SQL',
            description:
                'Izvezite shemu vašeg dijagrama u {{databaseType}} skriptu',
            close: 'Zatvori',
            loading: {
                text: 'AI generira SQL za {{databaseType}}...',
                description: 'Ovo bi trebalo potrajati do 30 sekundi.',
            },
            error: {
                message:
                    'Greška pri generiranju SQL skripte. Molimo pokušajte ponovno kasnije.',
                description:
                    'Slobodno koristite svoj OPENAI_TOKEN, pogledajte priručnik <0>ovdje</0>.',
            },
        },

        create_relationship_dialog: {
            title: 'Kreiraj vezu',
            primary_table: 'Primarna tablica',
            primary_field: 'Primarno polje',
            referenced_table: 'Referentna tablica',
            referenced_field: 'Referentno polje',
            primary_table_placeholder: 'Odaberi tablicu',
            primary_field_placeholder: 'Odaberi polje',
            referenced_table_placeholder: 'Odaberi tablicu',
            referenced_field_placeholder: 'Odaberi polje',
            no_tables_found: 'Nema pronađenih tablica',
            no_fields_found: 'Nema pronađenih polja',
            create: 'Kreiraj',
            cancel: 'Odustani',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Ova shema izgleda kao {{detected}}, ali ovaj dijagram je {{selected}}.',
                    description:
                        'Uvoz između različitih baza podataka još nije podržan.',
                    cancel: 'Odustani',
                },
                ambiguous: {
                    description:
                        'SQL dijalekt nije mogao biti automatski prepoznat. Potvrdite kako interpretirati ovu shemu za trenutni {{selected}} dijagram.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'Odaberi shemu',
            description:
                'Trenutno je prikazano više shema. Odaberite jednu za novu tablicu.',
            cancel: 'Odustani',
            confirm: 'Potvrdi',
        },

        update_table_schema_dialog: {
            title: 'Promijeni shemu',
            description: 'Ažuriraj shemu tablice "{{tableName}}"',
            cancel: 'Odustani',
            confirm: 'Promijeni',
        },

        create_table_schema_dialog: {
            title: 'Stvori novu shemu',
            description:
                'Još ne postoje sheme. Stvorite svoju prvu shemu za organiziranje tablica.',
            create: 'Stvori',
            cancel: 'Odustani',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Ovaj dijagram nije moguće otvoriti. Provjerite vezu i pokušajte ponovno.',
                load_local_failed:
                    'Dijagram na ovom uređaju nije moguće učitati. Pokušajte ponovno.',
                load_remote_failed:
                    'Vaši online dijagrami nisu učitani. Pokušajte ponovno.',
                session_restore_failed:
                    'Vaša sesija nije mogla biti vraćena. Pokušajte ponovno.',
            },
            recovery: {
                retry: 'Pokušaj ponovno',
            },
        },
        export_diagram_dialog: {
            title: 'Izvezi dijagram',
            description: 'Odaberite format za izvoz:',
            format_json: 'JSON',
            cancel: 'Odustani',
            export: 'Izvezi',
            error: {
                title: 'Greška pri izvozu dijagrama',
                description: 'Nešto je pošlo po zlu. Pokušajte ponovno.',
            },
        },

        import_diagram_dialog: {
            title: 'Vrati dijagram',
            description:
                'Učitajte JSON sigurnosnu kopiju dijagrama. Stvara novi dijagram; ne zamjenjuje niti spaja s otvorenim dijagramom.',
            cancel: 'Odustani',
            import: 'Vrati',
            error: {
                title: 'Dijagram nije moguće vratiti',
                description: '.',
            },
        },

        import_dbml_dialog: {
            example_title: 'Uvezi primjer DBML-a',
            title: 'Uvezi DBML',
            description: 'Uvezite shemu baze podataka iz DBML formata.',
            import: 'Uvezi',
            cancel: 'Odustani',
            skip_and_empty: 'Preskoči i isprazni',
            show_example: 'Prikaži primjer',
            error: {
                title: 'Greška pri uvozu DBML-a',
                description:
                    'Neuspješno parsiranje DBML-a. Molimo provjerite sintaksu.',
            },
        },
        relationship_type: {
            one_to_one: 'Jedan na jedan',
            one_to_many: 'Jedan na više',
            many_to_one: 'Više na jedan',
            many_to_many: 'Više na više',
        },

        canvas_context_menu: {
            new_table: 'Nova tablica',
            new_view: 'Novi Pogled',
            new_relationship: 'Nova veza',
            new_area: 'Novo područje',
            new_note: 'Nova Bilješka',
        },

        table_node_context_menu: {
            edit_table: 'Uredi tablicu',
            duplicate_table: 'Dupliciraj tablicu',
            delete_table: 'Izbriši tablicu',
            add_relationship: 'Dodaj vezu',
            move_to_area: 'Premjesti u područje',
            no_area: 'Bez područja',
        },

        snap_to_grid_tooltip: 'Priljepljivanje na mrežu (Drži {{key}})',

        editing_conflict: {
            one: '{{name}} također uređuje ovo.',
            two: '{{name1}} i {{name2}} također uređuju ovo.',
            many: '{{name}} i još {{count}} također uređuju ovo.',
            fallback_name: 'Suradnik',
            last_writer_wins:
                'Promjene nisu zaključane. Pobjeđuje posljednja spremljena izmjena.',
        },

        tool_tips: {
            double_click_to_edit: 'Dvostruki klik za uređivanje',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Osmislite, vizualizirajte i dijelite dijagrame baza podataka.',
                support:
                    'Započnite izravno u pregledniku ili se prijavite da biste dijagrame spremili online i surađivali.',
                guest_note: 'Bez računa dijagrami ostaju u ovom pregledniku.',
                online_diagram:
                    'Prijavite se da biste otvorili ovaj online dijagram.',
            },
            dialog: {
                account_title: 'Račun',
                login_title: 'Prijava u FoxalDB',
                register_title: 'Stvorite FoxalDB račun',
                account_description: 'Upravljajte trenutnom sesijom.',
                login_description:
                    'Prijavite se kako biste spremili više dijagrama i sinkronizirali ih.',
                register_description:
                    'Stvorite račun kako biste spremili više dijagrama.',
                checking_session: 'Provjera sesije...',
                continue_without_account: 'Nastavi bez računa',
                back: 'Natrag',
            },
            login: {
                title: 'Prijava',
                email_label: 'E-pošta',
                password_label: 'Lozinka',
                submit: 'Prijavi se',
                submitting: 'Prijava...',
                switch_to_register: 'Registracija',
                forgot_password: 'Zaboravili ste lozinku?',
                no_account: 'Nemate račun?',
            },
            password_visibility: {
                show: 'Prikaži lozinku',
                hide: 'Sakrij lozinku',
            },
            register: {
                title: 'Registracija',
                first_name_label: 'Ime',
                last_name_label: 'Prezime',
                email_label: 'E-pošta',
                password_label: 'Lozinka',
                password_confirmation_label: 'Potvrdite lozinku',
                submit: 'Stvori račun',
                submitting: 'Stvaranje računa...',
                switch_to_login: 'Prijava',
                already_have_account: 'Već imate račun?',
                accept_terms:
                    'Prihvaćam <terms>Uvjete korištenja</terms> i potvrđujem da sam pročitao <privacy>Pravila privatnosti</privacy>.',
                accept_terms_required:
                    'Prihvatite Uvjete korištenja da biste izradili račun.',
            },
            account: {
                signed_in_as: 'Prijavljeni kao',
                logout: 'Odjava',
                back_to_editor: 'Natrag u uređivač',
            },
            settings: {
                title: 'Korisničke postavke',
                description: 'Ažurirajte svoje osobne podatke i lozinku.',
                change_password_heading: 'Promijeni lozinku',
                current_password_label: 'Trenutna lozinka',
                new_password_label: 'Nova lozinka',
                password_confirmation_label: 'Potvrdite novu lozinku',
                first_name_label: 'Ime',
                last_name_label: 'Prezime',
                email_label: 'E-mail adresa',
                email_change_password_hint:
                    'Unesite trenutačnu lozinku da biste promijenili e-mail adresu. Novu adresu treba potvrditi.',
                email_change_success_description:
                    'E-mail adresa je ažurirana. Potvrdite novu adresu prije korištenja značajki koje traže potvrđenu adresu.',
                submit: 'Spremi',
                submitting: 'Spremanje...',
                success_title: 'Profil ažuriran',
                success_description: 'Vaš profil je spremljen.',
                diagram_creation: {
                    heading: 'Novi dijagrami',
                    description:
                        'Kada ste prijavljeni i stvarate dijagram, FoxalDB može upotrijebiti zadano mjesto spremanja ili pitati svaki put.',
                    ask_each_time: 'Pitaj me svaki put',
                    prefer_device: 'Zadano: ovaj uređaj (preglednik)',
                    prefer_online: 'Zadano: moj FoxalDB račun (online)',
                    saving: 'Spremanje postavke…',
                    reset_success_title: 'Postavka ažurirana',
                    reset_success_description:
                        'Pri sljedećem stvaranju dijagrama pitat ćemo vas gdje ga spremiti.',
                    save_error_title: 'Postavka nije spremljena',
                    save_error_description:
                        'Nije bilo moguće ažurirati postavku. Pokušajte ponovo.',
                },
                danger_zone: {
                    title: 'Opasna zona',
                    description:
                        'Pristup se odmah onemogućuje. Mrežni podaci računa mogu se vratiti tijekom 90 dana. Nakon toga trajno se brišu.',
                    device_warning:
                        'Dijagrami spremljeni samo na ovom uređaju ne brišu se kada zatvorite svoj FoxalDB račun.',
                    delete_account: 'Izbriši račun',
                    confirm_title: 'Izbriši račun',
                    confirm_description:
                        'Vaš pristup odmah prestaje. Ovaj račun i prikladne mrežne dijagrame možete vratiti tijekom 90 dana. Nakon toga račun se trajno briše. Dijagrami spremljeni samo na ovom uređaju ostaju u ovom pregledniku.',
                    current_password_label: 'Trenutačna lozinka',
                    current_password_invalid:
                        'Trenutačna lozinka nije ispravna.',
                    submit: 'Izbriši račun',
                    submitting: 'Brisanje računa...',
                    failure: 'Račun nije moguće izbrisati. Pokušajte ponovno.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Ova je adresa povezana s nedavno izbrisanim računom.',
                recoverable_until: 'Ovaj račun može se vratiti do {{date}}.',
                restore_action: 'Vrati moj račun',
                requesting: 'Slanje...',
                instructions_sent:
                    'Ako se ovaj račun može vratiti, poslali smo upute na ovu adresu e-pošte.',
                unavailable:
                    'Ova se adresa ne može upotrijebiti za stvaranje računa.',
                request_error:
                    'Upute za oporavak nije moguće poslati. Pokušajte ponovno.',
                page_title: 'FoxalDB — Vrati račun',
                confirm_title: 'Vratite svoj račun',
                confirm_description:
                    'Vraćanje ponovno aktivira račun i oporavlja prikladne mrežne dijagrame. Nakon toga se i dalje morate prijaviti.',
                restoring: 'Vraćanje...',
                restored_title: 'Vaš račun je vraćen.',
                restored_description:
                    'Prijavite se postojećom lozinkom da biste nastavili.',
                sign_in: 'Prijava',
                invalid_title:
                    'Ova poveznica za vraćanje nije valjana ili je istekla.',
                invalid_description:
                    'Zatražite novu poruku za vraćanje na stranici za registraciju.',
            },
            nav: {
                sign_in: 'Prijava',
                logout: 'Odjava',
                loading: '...',
                user_menu: 'Račun',
                settings: 'Postavke',
                change_language: 'Jezik',
            },
            pages: {
                login_title: 'FoxalDB — Prijava',
                register_title: 'FoxalDB — Registracija',
                checking_session: 'Provjera sesije…',
            },
            verify: {
                page_title: 'FoxalDB — Potvrda e-pošte',
                title: 'Potvrdite e-poštu',
                description:
                    'Potvrdite adresu e-pošte prije korištenja FoxalDB online značajki. Ostajete prijavljeni kako biste ponovno poslali poruku ili se odjavili.',
                email_label: 'E-pošta',
                resend: 'Ponovno pošalji e-poštu',
                sending: 'Slanje…',
                sent: 'Poruka za potvrdu je poslana.',
                resend_failure:
                    'Poruku za potvrdu nije moguće poslati. Pokušajte ponovno.',
                cooldown: 'Ponovno slanje moguće je za {{seconds}} sekundi.',
                verified_title: 'E-pošta je potvrđena',
                verified_description:
                    'Vaša je adresa potvrđena. Možete koristiti FoxalDB online značajke.',
                verified_continue: 'Nastavi',
                invalid_title: 'Poveznica za potvrdu nije valjana',
                invalid_description:
                    'Poveznica nije valjana ili je istekla. Zatražite novu poruku ako ste još prijavljeni.',
                sign_in: 'Prijava',
                logout: 'Odjava',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Zaboravljena lozinka',
                    title: 'Zaboravili ste lozinku?',
                    description:
                        'Unesite e-mail vašeg FoxalDB računa. Ako račun postoji, poslat ćemo poveznicu za reset.',
                    email_label: 'E-mail',
                    send: 'Pošalji poveznicu',
                    sending: 'Slanje…',
                    sent: 'Ako postoji račun za ovaj e-mail, poveznica za reset je poslana.',
                    back_to_sign_in: 'Natrag na prijavu',
                },
                reset: {
                    page_title: 'FoxalDB — Reset lozinke',
                    title: 'Resetirajte lozinku',
                    email_label: 'E-mail',
                    password_label: 'Nova lozinka',
                    password_confirmation_label: 'Potvrdite novu lozinku',
                    submit: 'Resetiraj lozinku',
                    submitting: 'Resetiranje…',
                    success_title: 'Lozinka ažurirana',
                    success_description:
                        'Lozinka je resetirana. Prijavite se novom lozinkom.',
                    invalid_title: 'Poveznica nije valjana',
                    invalid_description:
                        'Poveznica za reset nije valjana ili je istekla. Zatražite novu za nastavak.',
                    sign_in: 'Prijava',
                },
                errors: {
                    rate_limit:
                        'Previše zahtjeva. Pričekajte i pokušajte ponovno.',
                    server: 'Zahtjev nije dovršen. Pokušajte ponovno.',
                },
            },
            errors: {
                first_name_required: 'Ime je obavezno.',
                last_name_required: 'Prezime je obavezno.',
                generic: 'Nešto je pošlo po zlu.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Stil referenci',
                inline: 'Inline ref',
                standard: 'Standardne ref',
                show_inline: 'Prikaži inline ref',
                show_standard: 'Prikaži standardne ref',
                hint: 'Odaberite kako se odnosi pišu u izvezenom DBML-u.',
            },
        },

        merge_wizard: {
            title: 'Spoji',
            description: 'Izvor za usporedbu',
            source_label: 'Izvor',
            source_hint: 'Format se prepoznaje automatski.',
            choose_file: 'Uvezi datoteku',
            change_file_aria: 'Odabrana datoteka: {{name}}. Odaberite drugu.',
            analyzing: 'Prepoznavanje izvora…',
            detection: {
                unsupported_description:
                    'Ovaj format nije podržan za spajanje.',
            },
            compare: 'Usporedi',
            comparing: 'Uspoređivanje…',
            cancel: 'Odustani',
            applying: 'Primjenjuje se…',
            applied: 'Spajanje je primijenjeno',
            unavailable: 'Spajanje je dostupno za spremljene dijagrame.',
            include_deletions: {
                label: 'Predloži brisanja',
                description:
                    'Predloži uklanjanje s dijagrama elemenata kojih nema u uspoređenom izvoru.',
                warning:
                    'Djelomičan izvor može predložiti brisanje elemenata koje ne sadrži.',
                warning_info_aria:
                    'Informacije o brisanju s djelomičnim izvorom',
            },
            errors: {
                unable_to_detect: 'Ovaj izvor nije prepoznat.',
                unsupported_source: 'Ovaj izvor nije podržan.',
                unsupported_file_extension: 'Ova vrsta datoteke nije podržana.',
                malformed_source: 'Ovaj izvor nije moguće pročitati.',
                invalid_diagram_json:
                    'JSON dijagrama nije valjan. Provjerite datoteku i pokušajte ponovno.',
                malformed_archive: 'Ovu arhivu nije moguće pročitati.',
                unreadable_file: 'Odabranu datoteku nije moguće pročitati.',
                file_too_large: 'Ova datoteka je prevelika.',
                malformed_diagram: 'Ovaj izvor nije moguće usporediti.',
                database_type_mismatch:
                    'Ovaj izvor ne odgovara bazi dijagrama.',
                payload_too_large: 'Usporedba je prevelika.',
                analysis_failed: 'Usporedba nije uspjela.',
                rate_limit: 'Previše usporedbi. Pokušajte ponovno za trenutak.',
                unauthenticated: 'Prijavite se za usporedbu.',
                forbidden: 'Ne možete usporediti ovaj dijagram.',
                unexpected: 'Usporedba nije uspjela.',
                autosave_failed:
                    'Dijagram nije moguće spremiti prije usporedbe.',
                stale_comparison: 'Dijagram se promijenio. Usporedite ponovno.',
                incomplete_selection:
                    'Ova usporedba više ne vrijedi. Usporedite ponovno.',
                project_unreadable: 'Ovaj projekt nije moguće pročitati.',
                invalid_resolution: 'Odaberite valjanu opciju za nastavak.',
            },
            apply_errors: {
                malformed_diagram: 'Spajanje nije moguće primijeniti.',
                database_type_mismatch:
                    'Ovaj izvor ne odgovara bazi dijagrama.',
                payload_too_large: 'Spajanje je preveliko.',
                unsupported_source: 'Ovaj izvor nije podržan.',
                analysis_failed: 'Spajanje nije uspjelo.',
                rate_limit:
                    'Previše pokušaja spajanja. Pokušajte ponovno uskoro.',
                unauthenticated: 'Prijavite se za spajanje.',
                forbidden: 'Ne možete spojiti ovaj dijagram.',
                unexpected: 'Spajanje nije uspjelo.',
            },
            preview: {
                canvas_aria: 'Pregled dijagrama spajanja sheme',
            },
            result: {
                summary: 'Pregledajte promjene prije spajanja.',
                change_legend_aria: 'Legenda simbola promjena',
                change_legend_title: 'Legenda',
                operation_detail_aria: 'Detalji promjene',
                changes: 'Promjene',
                preview: 'Pregled',
                no_differences: 'Nema pronađenih razlika',
                done: 'Završi',
                views_not_compared:
                    'Ovaj oblik izvora ne omogućuje pouzdanu usporedbu pogleda.',
                analysis_error: 'Ovu usporedbu nije moguće pregledati.',
                empty_section: 'Nema promjena',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} svojstvo promijenjeno',
                properties_changed_other: '{{count}} svojstava promijenjeno',
                merge_one: 'Spoji {{count}} promjenu',
                merge_other: 'Spoji {{count}} promjena',
                select_change: 'Odaberi promjenu: {{description}}',
                select_all_section: 'Odaberi sve promjene u {{section}}',
                attribute_changed: '{{attribute}} promijenjeno',
                empty_value: 'ništa',
                sections: {
                    table: 'Tablice',
                    field: 'Polja',
                    relationship: 'Relacije',
                    index: 'Indeksi',
                    check: 'CHECK ograničenja',
                    view: 'Pogledi',
                },
                merge_disabled_empty:
                    'Odaberite barem jednu promjenu za spajanje.',
                merge_disabled_conflict:
                    'Riješite odabrani sukob prije spajanja.',
                merge_disabled_conflicts_one:
                    'Prije spajanja treba riješiti {{count}} sukob.',
                merge_disabled_conflicts_other:
                    'Prije spajanja treba riješiti {{count}} sukoba.',
                section_conflict:
                    'Ova kategorija sadrži sukob koji treba riješiti.',
                pk_confirm_title: 'Potvrdite promjenu primarnog ključa',
                pk_confirm_description:
                    'Ovo spajanje smanjuje složeni primarni ključ i može promijeniti pravila jedinstvenosti tablice.',
                pk_confirm_tables: 'Zahvaćene tablice: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'Postojeće CHECK ograničenje ostaje jer su brisanja isključena. Odaberite ovaj dodatak samo ako je neovisan.',
                    ambiguous_index_replacement:
                        'Postojeći indeks ostaje jer su brisanja isključena. Odaberite ovaj dodatak samo ako je neovisan.',
                    invalid_check:
                        'Ovaj CHECK izraz nije valjan i ne može se primijeniti.',
                    unresolved_check:
                        'Stupci koje ovo ograničenje koristi nisu se mogli odrediti.',
                    check_resource_limit:
                        'Ovaj CHECK izraz je prevelik za analizu i ne može se primijeniti.',
                    surviving_check_requires_deletion:
                        'Ova promjena zahtijeva brisanje CHECK ograničenja.',
                    surviving_check_blocks_field_change:
                        'Ova je promjena blokirana jer se preostalo CHECK ograničenje ne može ukloniti.',
                    unresolved_check_requires_deletion:
                        'Ova promjena zahtijeva brisanje nerazriješenog CHECK ograničenja.',
                    unresolved_check_blocks_field_change:
                        'Ova je promjena blokirana jer se kompatibilnost nerazriješenog CHECK ograničenja ne može dokazati.',
                    unresolved_check_conflicts_with_field_change:
                        'Ova je operacija nespojiva s drugom odabranom promjenom.',
                    mutual_field_check:
                        'Ove nove provjere polja ovise jedna o drugoj i obje moraju biti odabrane.',
                    blocked_prerequisite:
                        'Ova promjena ovisi o blokiranoj operaciji.',
                    composite_primary_key_reduction:
                        'Ova promjena smanjuje složeni primarni ključ.',
                    composite_primary_key_change:
                        'Ova promjena mijenja složeni primarni ključ.',
                    active_conflict:
                        'Ova je operacija nespojiva s drugom odabranom promjenom.',
                    blocked: 'Ova se operacija ne može primijeniti.',
                },
                change: {
                    add: 'Dodaj',
                    modify: 'Izmijeni',
                    rename: 'Preimenuj',
                    delete: 'Izbriši',
                },
                action_description: {
                    add: 'Dodaj {{label}}',
                    modify: 'Izmijeni {{label}}',
                    rename: 'Preimenuj {{from}} u {{to}}',
                    delete: 'Izbriši {{label}}',
                },
                entity: {
                    table: 'Tablica {{name}}',
                    view: 'Pogled {{name}}',
                },
                cardinality: {
                    one: 'jedan',
                    many: 'više',
                },
                attributes: {
                    type: 'Vrsta',
                    nullable: 'Dopušta null',
                    primaryKey: 'Primarni ključ',
                    unique: 'Jedinstveno',
                    increment: 'Automatski prirast',
                    isArray: 'Polje',
                    length: 'Duljina',
                    precision: 'Preciznost',
                    scale: 'Skala',
                    default: 'Zadana vrijednost',
                    comment: 'Komentar',
                    check: 'Provjera',
                    collation: 'Sortiranje',
                    name: 'Naziv',
                    onDelete: 'Pri brisanju',
                    onUpdate: 'Pri ažuriranju',
                    sourceCardinality: 'Kardinalnost izvora',
                    targetCardinality: 'Kardinalnost cilja',
                    materialized: 'Materijaliziran',
                    indexes: 'Indeksi promijenjeni',
                    checks: 'Provjere promijenjene',
                    dependencies: 'Ovisnosti promijenjene',
                    sourceFields: 'Izvorna polja promijenjena',
                    targetFields: 'Ciljna polja promijenjena',
                },
            },
        },

        legal: {
            nav: {
                label: 'Pravne informacije',
                legal: 'Pravna obavijest',
                privacy: 'Pravila privatnosti',
                terms: 'Uvjeti korištenja',
                source: 'Izvorni kod',
                home: 'Početna',
            },
            last_updated: 'Zadnje ažuriranje: {{date}}',
            pages: {
                legal_title: 'FoxalDB pravna obavijest',
                privacy_title: 'FoxalDB pravila privatnosti',
                terms_title: 'FoxalDB uvjeti korištenja',
            },
        },

        language_select: {
            change_language: 'Jezik',
        },

        on: 'Uključeno',
        off: 'Isključeno',
    },
};

export const hrMetadata: LanguageMetadata = {
    name: 'Croatian',
    nativeName: 'Hrvatski',
    code: 'hr',
    countryCode: 'hr',
};
