import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/fr';
import { djangoExportNoteMessages } from '../django-export-notes/fr';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/fr';

export const fr: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Obligatoire',
            required_fields: 'Veuillez remplir les champs obligatoires.',
            invalid_fields: 'Certains champs nécessitent votre attention.',
            invalid_email: 'Saisissez une adresse e-mail valide.',
            password_confirmation: 'Les mots de passe ne correspondent pas.',
            invalid: 'Vérifiez ce champ.',
            too_short: 'C’est trop court.',
            too_long: 'C’est trop long.',
            already_used: 'Cette valeur est déjà utilisée.',
        },
        errors: {
            network:
                'Problème de réseau. Vérifiez votre connexion et réessayez.',
            forbidden: 'Vous n’avez pas l’autorisation de faire cela.',
            not_found: 'Nous n’avons pas trouvé cet élément.',
            server: 'Un problème est survenu de notre côté. Réessayez.',
            too_many_requests:
                'Trop de demandes. Veuillez patienter et réessayer.',
            unauthenticated: 'Connectez-vous pour continuer.',
            session_expired:
                'Votre session a expiré. Connectez-vous à nouveau.',
            invalid_credentials:
                'L’adresse e-mail ou le mot de passe est incorrect.',
            generic: 'Une erreur s’est produite. Réessayez.',
        },
        toast: {
            close: 'Fermer',
        },
        canvas_toasts: {
            incompatible_fields_title:
                'Les types de champs ne sont pas compatibles',
            incompatible_fields_description:
                'Une relation ne peut relier que des types de champs compatibles',
        },
        dbml_toasts: {
            generate_failed_title: 'L’export DBML a échoué',
            generate_failed_description: 'Le DBML n’a pas pu être généré.',
            empty_field_names:
                'Des champs sans nom dans {{tables}} ont été exclus de l’export DBML.',
        },
        editor_sidebar: {
            tables: 'Tables',
            tags: 'Tags',
            refs: 'Refs',
            dependencies: 'Dépendances',
            custom_types: 'Types Personnalisés',
            conversations: 'Conversations',
            conversations_unread_aria:
                '{{count}} messages non lus dans les conversations',
            visuals: 'Visuels',
            activities: 'Activité',
            share: 'Partage',
            filters: 'Filtres',
        },
        menu: {
            actions: {
                diagram: 'Diagramme',
                new: 'Nouveau...',
                open: 'Ouvrir...',
                save: 'Enregistrer',
                import: 'Importer',
                export: 'Exporter...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'Exporter SQL',
                export_as: 'Exporter en tant que',
                merge: 'Fusionner...',
                delete_diagram: 'Supprimer',
            },
            edit: {
                edit: 'Édition',
                undo: 'Annuler',
                redo: 'Rétablir',
                clear: 'Effacer',
            },
            view: {
                view: 'Affichage',
                show_sidebar: 'Afficher la Barre Latérale',
                hide_sidebar: 'Cacher la Barre Latérale',
                hide_cardinality: 'Cacher la Cardinalité',
                show_cardinality: 'Afficher la Cardinalité',
                hide_field_attributes: 'Masquer les Attributs de Champ',
                show_field_attributes: 'Afficher les Attributs de Champ',
                zoom_on_scroll: 'Zoom sur le Défilement',
                show_views: 'Vues de Base de Données',
                theme: 'Thème',
                show_dependencies: 'Afficher les Dépendances',
                hide_dependencies: 'Masquer les Dépendances',
                show_minimap: 'Afficher la Mini Carte',
                hide_minimap: 'Masquer la Mini Carte',
            },
            help: {
                help: 'Aide',
                docs_website: 'Documentation',
                join_discord: 'Rejoignez-nous sur Discord',
            },
        },

        delete_diagram_alert: {
            title: 'Supprimer le diagramme',
            description:
                'Cette action est irréversible. Cela supprimera définitivement le diagramme.',
            description_online:
                'Ce diagramme sera supprimé et pourra être récupéré pendant 90 jours. Passé ce délai, il sera supprimé définitivement.',
            cancel: 'Annuler',
            delete: 'Supprimer',
            delete_failed: 'Impossible de supprimer le diagramme.',
        },

        clear_diagram_alert: {
            title: 'Effacer le Diagramme',
            description:
                'Cette action est irréversible. Cela supprimera définitivement toutes les données dans le diagramme.',
            cancel: 'Annuler',
            clear: 'Effacer',
        },

        diagram_save: {
            failed: 'Impossible d’enregistrer vos modifications.',
            duplicate_tag_name: 'Un tag portant ce nom existe déjà.',
            duplicate_saved_filter_name:
                'Un filtre enregistré porte déjà ce nom.',
            stale_saved_filter:
                "Ce filtre enregistré a été modifié par quelqu'un d'autre.",
            invalid_saved_filter: 'Ce filtre enregistré est invalide.',
        },

        diagram_access: {
            removed: {
                title: 'Accès retiré',
                description: "Vous n'avez plus accès à ce diagramme.",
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
            title: 'Organiser Automatiquement le Diagramme',
            description:
                'Cette action réorganisera toutes les tables dans le diagramme. Voulez-vous continuer ?',
            reorder: 'Organiser Automatiquement',
            cancel: 'Annuler',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Échec de la copie',
                description: 'Presse-papiers non pris en charge',
            },
            failed: {
                title: 'Échec de la copie',
                description: 'Quelque chose a mal tourné. Veuillez réessayer.',
            },
        },

        theme: {
            system: 'Système',
            light: 'Clair',
            dark: 'Sombre',
        },

        zoom: {
            on: 'Activé',
            off: 'Désactivé',
        },

        last_saved: 'Dernière sauvegarde',
        saved: 'Enregistré',
        loading_diagram: 'Chargement du diagramme...',
        deselect_all: 'Tout désélectionner',
        select_all: 'Tout sélectionner',
        delete: 'Supprimer',
        clear: 'Effacer',
        show_more: 'Afficher Plus',
        show_less: 'Afficher Moins',
        copy_to_clipboard: 'Copier dans le presse-papiers',
        copied: 'Copié !',

        tags: {
            title: 'Tags',
            assign: 'Assigner des tags',
            search: 'Rechercher un tag',
            no_results: 'Aucun tag correspondant',
            create_tag: 'Créer un tag',
            open_tags_panel: 'Ouvrir le panneau des tags',
            empty_state: {
                title: 'Aucun tag',
                description:
                    'Les tags étiquettent tables, vues, champs et relations pour filtrer le diagramme.',
                search_description: 'Essayez un autre terme de recherche.',
            },
            create_dialog: {
                title: 'Créer un tag',
                description:
                    'Les noms de tag doivent être uniques dans le diagramme.',
                cancel: 'Annuler',
                confirm_create: 'Créer',
                confirm_create_and_assign: 'Créer et assigner',
                create_options: 'Autres options de création',
            },
        },
        side_panel: {
            view_all_options: 'Voir toutes les Options...',
            search_placeholder: 'Rechercher...',
            tags_section: {
                title: 'Tags',
                add_tag: 'Ajouter un tag',
                search: 'Rechercher un tag',
                collapse: 'Réduire Tout',
                clear: 'Effacer le Filtre',
                no_results: 'Aucun tag ne correspond à votre recherche.',
                empty_state: {
                    title: 'Aucun tag',
                    description:
                        'Les tags identifient des tables, des vues, des champs et des relations pour filtrer le diagramme.',
                },
                name_placeholder: 'Nom du tag',
                save_name: 'Enregistrer le nom du tag',
                empty_name: 'Saisissez un nom de tag.',
                name_too_long:
                    'Les noms de tag ne peuvent pas dépasser 255 caractères.',
                duplicate_name: 'Un tag portant ce nom existe déjà.',
                actions: 'Actions du tag',
                rename: 'Renommer le tag',
                delete: 'Supprimer le tag',
                assignments: 'Affectations',
                assignment_count_one: '1 affectation',
                assignment_count_other: '{{count}} affectations',
                unused: 'Inutilisé',
                no_assignments: 'Aucune affectation',
                remove_assignment: "Retirer l'affectation de {{name}}",
                locate: 'Localiser {{name}}',
                hidden: '{{name}} est masqué par les filtres actuels.',
                groups: {
                    tables: 'Tables',
                    views: 'Vues',
                    fields: 'Champs',
                    relationships: 'Relations',
                },
                delete_dialog: {
                    title: 'Supprimer le tag',
                    description:
                        'Le tag « {{name}} » sera supprimé, ainsi que toutes ses affectations ({{count}}). Les filtres qui utilisent ce tag peuvent changer. Les tables, vues, champs et relations ne sont pas supprimés.',
                    confirm: 'Supprimer le tag',
                    cancel: 'Annuler',
                },
            },
            filters_section: {
                title: 'Filtres',
                match_label: 'Correspondance',
                match: {
                    any: 'Au moins un',
                    all: 'Tous',
                    none: 'Aucun',
                    any_hint: 'Au moins un des tags sélectionnés',
                    all_hint: 'Tous les tags sélectionnés',
                    none_hint: 'Aucun des tags sélectionnés',
                },
                summary: {
                    no_constraint: 'Aucune contrainte de tag',
                    selected: '{{count}} sélectionné(s)',
                },
                clear: 'Effacer',
                empty: 'Aucun tag sur ce diagramme',
                tabs: {
                    schemas: 'Schémas',
                },
                areas: {
                    no_constraint: 'Aucune contrainte de zone',
                    empty: 'Aucune zone sur ce diagramme',
                    color: 'Couleur de la zone',
                },
                schemas: {
                    no_constraint: 'Aucune contrainte de schéma',
                    empty: 'Aucun schéma sur ce diagramme',
                },
                query: {
                    empty: 'Aucune condition',
                    empty_state: {
                        title: 'Aucun filtre',
                        description:
                            'Ajouter une condition ou un groupe pour commencer',
                        add_condition: 'Ajouter une condition',
                        add_group: 'Ajouter un groupe',
                    },
                    add: 'Ajouter',
                    add_condition: 'Condition',
                    add_group: 'Groupe',
                    delete_all: 'Tout supprimer',
                    delete_condition: 'Supprimer la condition',
                    delete_group: 'Supprimer le groupe',
                    remove: 'Supprimer',
                    status_active: 'Condition active',
                    status_incomplete: 'Condition incomplète non appliquée',
                    collapse_group: 'Replier le groupe',
                    expand_group: 'Déplier le groupe',
                    group_incomplete_warning:
                        'Ce groupe contient des conditions incomplètes',
                    group_operator: 'Opérateur du groupe',
                    views_hidden:
                        'Les vues sont masquées par le menu Affichage. Ce filtre peut toujours cibler des vues, mais elles restent hors du canevas tant que Vues de Base de Données est désactivé.',
                    too_complex:
                        'Ce filtre est trop complexe. Simplifiez-le avant de l’appliquer.',
                    target: {
                        label: 'Cible',
                        table: 'Table',
                        field: 'Champ',
                        relationship: 'Relation',
                        view: 'Vue',
                    },
                    property: {
                        label: 'Propriété',
                        tag: 'Tag',
                        area: 'Zone',
                        schema: 'Schéma',
                        name: 'Nom',
                    },
                    operator: {
                        label: 'Opérateur',
                        is_any_of: "est l'un de",
                        is_all_of: 'inclut tous',
                        is_none_of: "n'est aucun de",
                        contains: 'contient',
                        does_not_contain: 'ne contient pas',
                        starts_with: 'commence par',
                        ends_with: 'se termine par',
                        is: 'est',
                        is_not: "n'est pas",
                    },
                    operator_group: {
                        and: 'ET',
                        or: 'OU',
                    },
                    value: {
                        label: 'Valeur',
                        tags: 'Tags',
                        areas: 'Zones',
                        schemas: 'Schémas',
                        name_placeholder: 'Nom',
                        select: 'Sélectionner',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Choisir des valeurs',
                        selected: '{{count}} sélectionné(s)',
                        empty_options: 'Aucun choix',
                    },
                },
                saved: {
                    tab_editor: 'Éditeur',
                    tab_saved: 'Enregistrés',
                    custom_filter: 'Filtre personnalisé',
                    save: 'Enregistrer',
                    save_as: 'Enregistrer sous',
                    save_menu: "Autres actions d'enregistrement",
                    saved_state: 'Enregistré',
                    unsaved_changes: 'Modifications non enregistrées',
                    invalid: 'Filtre invalide',
                    invalid_tooltip:
                        "Ce filtre enregistré référence un élément qui n'existe plus.",
                    missing_reference:
                        "Cette condition référence un élément qui n'existe plus.",
                    definition_changed:
                        'Le filtre enregistré partagé a changé.',
                    detached:
                        'Ce filtre enregistré a été supprimé. Enregistrez-le comme un nouveau filtre.',
                    reload: 'Recharger',
                    search_placeholder: 'Rechercher un filtre...',
                    empty_title: 'Aucun filtre enregistré',
                    empty_description:
                        'Enregistrez un filtre pour le réutiliser sur ce diagramme.',
                    no_results:
                        'Aucun filtre enregistré ne correspond à cette recherche.',
                    clear_search: 'Effacer',
                    active: 'Filtre actif',
                    actions: 'Actions pour {{name}}',
                    duplicate: 'Dupliquer',
                    delete: 'Supprimer',
                    delete_title: 'Supprimer le filtre enregistré',
                    delete_description:
                        'Le filtre enregistré « {{name}} » sera supprimé.',
                    cancel: 'Annuler',
                    name_label: 'Nom du filtre',
                    name_description:
                        'Choisissez un nom pour ce filtre enregistré.',
                    create_title: 'Enregistrer le filtre',
                    save_as_title: 'Enregistrer sous',
                    empty_name: 'Saisissez un nom.',
                    duplicate_name: 'Un filtre enregistré porte déjà ce nom.',
                    name_too_long: 'Utilisez 255 caractères au maximum.',
                    unsaved_title: 'Modifications non enregistrées',
                    unsaved_description:
                        "Le filtre actuel contient des modifications qui n'ont pas été enregistrées.",
                    unsaved_confirm: 'Continuer',
                    unsaved_cancel: 'Annuler',
                },
            },
            tables_section: {
                tables: 'Tables',
                add_table: 'Ajouter une Table',
                add_view: 'Ajouter une Vue',
                filter: 'Filtrer',
                collapse: 'Réduire Tout',
                clear: 'Effacer le Filtre',
                no_results:
                    'Aucune table trouvée correspondant à votre filtre.',
                show_list: 'Afficher la Liste des Tableaux',
                show_dbml: "Afficher l'éditeur DBML",

                table: {
                    fields: 'Champs',
                    nullable: 'Nullable?',
                    primary_key: 'Clé Primaire',
                    indexes: 'Index',
                    check_constraints: 'Contraintes de vérification',
                    comments: 'Commentaires',
                    no_comments: 'Pas de commentaires',
                    add_field: 'Ajouter un Champ',
                    add_index: 'Ajouter un Index',
                    add_check: 'Ajouter une vérification',
                    index_select_fields: 'Sélectionner des champs',
                    no_types_found: 'Aucun type trouvé',
                    field_name: 'Nom',
                    field_type: 'Type',
                    field_actions: {
                        menu_title: 'Options du champ',
                        attributes: 'Attributs',
                        title: 'Attributs du Champ',
                        open_discussion: 'Ouvrir la conversation',
                        unique: 'Unique',
                        auto_increment: 'Auto-incrément',
                        comments: 'Commentaires',
                        no_comments: 'Pas de commentaires',
                        delete_field: 'Supprimer le Champ',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'Précision',
                        scale: 'Échelle',
                    },
                    index_actions: {
                        title: "Attributs de l'Index",
                        name: 'Nom',
                        unique: 'Unique',
                        index_type: "Type d'index",
                        delete_index: "Supprimer l'Index",
                    },
                    check_constraint_actions: {
                        title: 'Contrainte de vérification',
                        expression: 'Expression',
                        delete: 'Supprimer la contrainte',
                    },
                    table_actions: {
                        title: 'Actions de la Table',
                        open_discussion: 'Ouvrir la conversation',
                        add_field: 'Ajouter un Champ',
                        add_index: 'Ajouter un Index',
                        duplicate_table: 'Dupliquer la table',
                        delete_table: 'Supprimer la Table',
                        change_schema: 'Changer le Schéma',
                    },
                },
                empty_state: {
                    title: 'Aucune table',
                    description: 'Créez une table pour commencer',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Filtrer',
                clear: 'Effacer le filtre',
                no_results:
                    'Aucune référence trouvée correspondant à votre filtre.',
                collapse: 'Réduire Tout',
                add_relationship: 'Ajouter une Relation',
                relationships: 'Relations',
                dependencies: 'Dépendances',
                relationship: {
                    relationship: 'Relation',
                    primary: 'Table Principale',
                    foreign: 'Table Liée',
                    cardinality: 'Cardinalité',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Supprimer',
                    switch_tables: 'Inverser les tables',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Actions',
                        open_discussion: 'Ouvrir la conversation',
                        delete_relationship: 'Supprimer',
                    },
                },
                dependency: {
                    dependency: 'Dépendance',
                    table: 'Table',
                    dependent_table: 'Vue Dépendante',
                    delete_dependency: 'Supprimer',
                    dependency_actions: {
                        title: 'Actions',
                        delete_dependency: 'Supprimer',
                    },
                },
                empty_state: {
                    title: 'Aucune relation',
                    description: 'Créez une relation pour commencer',
                },
            },

            areas_section: {
                areas: 'Zones',
                add_area: 'Ajouter une Zone',
                filter: 'Filtrer',
                clear: 'Effacer le Filtre',
                no_results: 'Aucune zone trouvée correspondant à votre filtre.',

                area: {
                    area_actions: {
                        title: 'Actions de la Zone',
                        edit_name: 'Modifier le Nom',
                        delete_area: 'Supprimer la Zone',
                    },
                },
                empty_state: {
                    title: 'Aucune zone',
                    description: 'Créez une zone pour commencer',
                },
            },

            visuals_section: {
                visuals: 'Visuels',
                tabs: {
                    areas: 'Zones',
                    notes: 'Notes',
                },
            },

            notes_section: {
                filter: 'Filtrer',
                add_note: 'Ajouter une Note',
                no_results: 'Aucune note trouvée',
                clear: 'Effacer le Filtre',
                empty_state: {
                    title: 'Pas de Notes',
                    description:
                        'Créez une note pour ajouter des annotations de texte sur le canevas',
                },
                note: {
                    empty_note: 'Note vide',
                    note_actions: {
                        title: 'Actions de Note',
                        edit_content: 'Modifier le Contenu',
                        delete_note: 'Supprimer la Note',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Types Personnalisés',
                filter: 'Filtrer',
                clear: 'Effacer le Filtre',
                no_results:
                    'Aucun type personnalisé trouvé correspondant à votre filtre.',
                new_type: 'Nouveau Type',
                empty_state: {
                    title: 'Aucun type personnalisé',
                    description:
                        "Les types personnalisés apparaîtront ici lorsqu'ils seront disponibles dans votre base de données",
                },
                custom_type: {
                    kind: 'Type',
                    enum_values: 'Valeurs Enum',
                    composite_fields: 'Champs',
                    no_fields: 'Aucun champ défini',
                    no_values: "Aucune valeur d'énumération définie",
                    field_name_placeholder: 'Nom du champ',
                    field_type_placeholder: 'Sélectionner le type',
                    add_field: 'Ajouter un Champ',
                    no_fields_tooltip:
                        'Aucun champ défini pour ce type personnalisé',
                    custom_type_actions: {
                        title: 'Actions',
                        highlight_fields: 'Surligner les Champs',
                        delete_custom_type: 'Supprimer',
                        clear_field_highlight: 'Effacer le Surlignage',
                    },
                    delete_custom_type: 'Supprimer le Type',
                },
            },
            conversations_section: {
                title: 'Conversations',
                tabs_label: 'Listes de conversations',
                tabs: {
                    active: 'Actives',
                    archives: 'Archivées',
                },
                loading: 'Chargement des conversations…',
                filter: 'Filtrer',
                clear: 'Effacer le filtre',
                no_results_title: 'Aucun résultat',
                no_results_description:
                    'Aucune conversation correspondant à votre filtre.',

                type_filter: {
                    trigger: 'Type',
                    label: 'Filtrer par type',
                    trigger_aria: 'Filtrer par type de conversation',
                },
                loading_more: 'Chargement supplémentaire…',
                load_more: 'Charger plus',
                retry: 'Réessayer',
                dismiss: 'Fermer',
                read_only: 'Lecture seule',
                deleted_user: 'Utilisateur supprimé',
                unread: {
                    badge_aria: '{{count}} messages non lus',
                },
                inactive: {
                    title: 'Conversations indisponibles',
                    description:
                        'Les conversations sont disponibles uniquement sur les diagrammes cloud authentifiés.',
                },
                empty: {
                    active_title: 'Aucune conversation',
                    active_description: 'Créer une conversation pour commencer',
                    archives_title: 'Aucune conversation archivée',
                    archives_description:
                        'Les conversations archivées apparaîtront ici lorsque vous fermerez un fil.',
                },
                errors: {
                    load_title: 'Impossible de charger les conversations',
                    load_description:
                        'Une erreur s’est produite lors du chargement des conversations. Veuillez réessayer.',
                },
                mutation_errors: {
                    generic:
                        'Impossible de mettre à jour la conversation. Veuillez réessayer.',
                },
                target_entry: {
                    open: 'Ouvrir la conversation',
                    start: 'Démarrer une conversation',
                    pending: 'Démarrage de la conversation…',
                    diagram_name: 'Diagramme',
                    open_aria: 'Ouvrir la conversation pour {{name}}',
                    start_aria: 'Démarrer une conversation pour {{name}}',
                    open_tooltip: 'Ouvrir la conversation pour {{name}}',
                    start_tooltip: 'Démarrer une conversation pour {{name}}',
                    pending_tooltip:
                        'Démarrage de la conversation pour {{name}}…',
                    action_tooltip: 'Conversation',
                    unavailable_description:
                        'Vous ne pouvez pas démarrer de conversations sur ce diagramme.',
                    errors: {
                        validation:
                            'Cette cible n’est pas valide pour une conversation.',
                        forbidden:
                            'Vous n’avez pas l’autorisation de démarrer cette conversation.',
                        not_found:
                            'Cette cible n’est plus disponible sur le diagramme.',
                        conflict:
                            'Cette conversation n’a pas pu être démarrée. Veuillez réessayer.',
                        generic:
                            'Impossible d’ouvrir cette conversation. Veuillez réessayer.',
                    },
                },
                actions: {
                    archive: 'Archiver',
                    archiving: 'Archivage…',
                    reopen: 'Rouvrir',
                    reopening: 'Réouverture…',
                    archive_aria: 'Archiver la conversation pour {{target}}',
                    reopen_aria: 'Rouvrir la conversation pour {{target}}',
                },
                summary: {
                    message_count: '{{count}} messages',
                    no_messages: 'Aucun message pour l’instant',
                    last_activity: 'Dernière activité',
                    open_aria: 'Ouvrir la conversation pour {{target}}',
                    focus_target_aria: 'Afficher {{target}} sur le diagramme',
                    author_tooltip: 'Dernier message de {{name}}',
                    author_missing_tooltip: 'Aucune information sur l’auteur',
                    actions: {
                        menu_aria: 'Options de la conversation',
                        open: 'Ouvrir',
                        delete: 'Supprimer',
                    },
                    delete_dialog: {
                        title: 'Supprimer la conversation ?',
                        description:
                            'Cette action supprimera définitivement cette conversation et tous ses messages.',
                        cancel: 'Annuler',
                        confirm: 'Supprimer',
                        deleting: 'Suppression…',
                        errors: {
                            delete_failed:
                                'Impossible de supprimer cette conversation. Veuillez réessayer.',
                            forbidden:
                                'Vous n’avez pas la permission de supprimer cette conversation.',
                            not_found:
                                'Cette conversation n’est plus disponible.',
                        },
                    },
                },
                detail: {
                    back: 'Retour',
                    back_aria: 'Retour à la liste des conversations',
                    loading: 'Chargement des messages…',
                    loading_more: 'Chargement des messages plus anciens…',
                    load_older: 'Charger les messages plus anciens',
                    new_messages_badge_one: '1 nouveau message',
                    new_messages_badge_other: '{{count}} nouveaux messages',
                    new_messages_badge_label_one: 'nouveau message',
                    new_messages_badge_label_other: 'nouveaux messages',
                    new_messages_badge_aria_one: 'Aller au nouveau message',
                    new_messages_badge_aria_other:
                        'Aller aux {{count}} nouveaux messages',
                    empty: {
                        title: 'Aucun message',
                        description:
                            'Cette conversation ne contient aucun message.',
                    },
                    errors: {
                        load_title: 'Impossible de charger les messages',
                        load_description:
                            'Une erreur s’est produite lors du chargement des messages. Veuillez réessayer.',
                    },
                    archive_banner: {
                        title: 'Conversation archivée',
                        description:
                            'Cette conversation est en lecture seule. Les messages ne peuvent pas être ajoutés, modifiés ou supprimés.',
                    },
                    metadata: {
                        status_label: 'Statut',
                        status_active: 'Active',
                        status_archived: 'Archivée',
                        message_count_label: 'Nombre de messages',
                        message_count: '{{count}} messages',
                    },
                    message: {
                        edited: '(modifié)',
                        edited_aria: 'Message modifié',
                        day_separator: {
                            today: "Aujourd'hui",
                            yesterday: 'Hier',
                        },
                        actions: {
                            title: 'Actions du message',
                            edit: 'Modifier',
                            delete: 'Supprimer',
                        },
                        reactions: {
                            add_aria: 'Ajouter une réaction',
                            add_tooltip: 'Ajouter une réaction',
                            picker_loading: 'Chargement du sélecteur d’emoji…',
                            picker_aria_label: 'Sélecteur d’emoji',
                            picker_search_placeholder: 'Rechercher un emoji…',
                            picker_empty: 'Aucun emoji trouvé.',
                            chip_aria: 'Réaction {{emoji}}, {{count}}',
                            preview_and_others_one: 'et {{count}} autre',
                            preview_and_others_other: 'et {{count}} autres',
                            errors: {
                                generic:
                                    'Impossible de mettre à jour la réaction. Veuillez réessayer.',
                                forbidden:
                                    'Vous n’êtes pas autorisé à réagir à ce message.',
                                archived:
                                    'Cette conversation est archivée et les réactions sont en lecture seule.',
                                not_found: 'Ce message n’est plus disponible.',
                                invalid_emoji: 'Cet emoji n’est pas valide.',
                            },
                        },
                    },
                    composer: {
                        label: 'Message',
                        placeholder: 'Écrire un message…',
                        submit: 'Envoyer',
                        submitting: 'Envoi…',
                        form_aria_label: 'Nouveau message de conversation',
                        keyboard_hint:
                            'Appuyez sur Entrée pour envoyer. Maj+Entrée ajoute une nouvelle ligne.',
                        counter_aria_label:
                            '{{count}} sur {{max}} caractères utilisés',
                        errors: {
                            empty: 'Saisissez un message à envoyer.',
                            too_long:
                                'Les messages ne peuvent pas dépasser 2000 caractères.',
                            create_failed:
                                'Impossible d’envoyer le message. Veuillez réessayer.',
                        },
                    },
                    edit: {
                        label: 'Message',
                        form_aria_label: 'Modifier le message de conversation',
                        save: 'Enregistrer',
                        saving: 'Enregistrement…',
                        cancel: 'Annuler',
                        counter_aria_label:
                            '{{count}} sur {{max}} caractères utilisés',
                        errors: {
                            empty: 'Saisissez un message à enregistrer.',
                            too_long:
                                'Les messages ne peuvent pas dépasser 2000 caractères.',
                            update_failed:
                                'Impossible de mettre à jour le message. Veuillez réessayer.',
                        },
                    },
                    delete_dialog: {
                        title: 'Supprimer le message',
                        description:
                            'Voulez-vous vraiment supprimer ce message ? Cette action est irréversible.',
                        cancel: 'Annuler',
                        confirm: 'Supprimer',
                        deleting: 'Suppression…',
                        errors: {
                            delete_failed:
                                'Impossible de supprimer ce message. Veuillez réessayer.',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'Vous n’avez pas la permission de modifier ce message.',
                        archived:
                            'Cette conversation est archivée et en lecture seule.',
                        not_found:
                            'Cette conversation ou ce message n’est plus disponible.',
                    },
                },

                targets: {
                    diagram: 'Diagramme',
                    table: 'Table',
                    field: 'Champ',
                    relationship: 'Relation',
                    unknown: 'Conversation',
                },
                target_labels: {
                    diagram: 'Diagramme',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Table supprimée',
                    missing_field: 'Champ supprimé',
                    missing_relationship: 'Relation supprimée',
                    unknown: 'Conversation',
                },
            },
            activities_section: {
                title: 'Activité',
                filter: 'Filtrer',
                clear: 'Effacer le filtre',
                no_results: 'Aucune activité ne correspond à votre filtre.',
                loading: 'Chargement de l’activité…',
                retry: 'Réessayer',
                type_filter: {
                    trigger: 'Type',
                    label: 'Filtrer par type',
                    trigger_aria: 'Filtrer par type d’activité',
                },
                types: {
                    diagram: 'Diagramme',
                    table: 'Table',
                    field: 'Champ',
                    relationship: 'Relation',
                    note: 'Note',
                    area: 'Zone',
                    dependency: 'Dépendance',
                },
                you: 'Vous',
                unknown_user: 'Quelqu’un',
                empty_state: {
                    title: 'Aucune activité pour le moment',
                    description:
                        'Commencez à modifier le diagramme pour voir les changements récents.',
                },
                errors: {
                    load_failed: 'Impossible de charger l’activité.',
                },
                actions: {
                    add_tables: '{{user}} a ajouté la table {{table}}',
                    remove_tables: '{{user}} a supprimé une table',
                    add_field: '{{user}} a ajouté le champ {{field}}',
                    remove_field: '{{user}} a supprimé un champ',
                    update_field: '{{user}} a mis à jour le champ {{field}}',
                    add_relationships: '{{user}} a ajouté une relation',
                    remove_relationships: '{{user}} a supprimé une relation',
                    update_relationship: '{{user}} a mis à jour une relation',
                    add_notes: '{{user}} a ajouté une note',
                    remove_notes: '{{user}} a supprimé une note',
                    add_areas: '{{user}} a ajouté une zone',
                    remove_areas: '{{user}} a supprimé une zone',
                    add_dependencies: '{{user}} a ajouté une dépendance',
                    remove_dependencies: '{{user}} a supprimé une dépendance',
                    fallback: '{{user}} a mis à jour le diagramme',
                },
            },
            share_section: {
                title: 'Partage',
                tabs_label: 'Options de partage',
                tabs: {
                    collaborators: 'Collaborateurs',
                    public_link: 'Lien public',
                },
                collaborators: {
                    description:
                        'Invitez des collaborateurs avec un accès éditeur ou lecteur. Ils doivent déjà avoir un compte FoxalDB.',
                    filter: 'Filtrer',
                    clear: 'Effacer le filtre',
                    no_results_title: 'Aucun résultat',
                    no_results_description:
                        'Aucun collaborateur ne correspond à votre filtre.',
                    role_filter: {
                        trigger: 'Rôle',
                        label: 'Filtrer par rôle',
                        trigger_aria: 'Filtrer par rôle de collaborateur',
                    },
                },
                public_link: {
                    title: 'Lien public',
                    description:
                        'Partagez une copie en lecture seule de votre diagramme avec toute personne disposant du lien.',
                    coming_soon: 'Bientôt disponible.',
                },
                loading: 'Chargement des collaborateurs…',
                retry: 'Réessayer',
                errors: {
                    load_failed: 'Impossible de charger les collaborateurs.',
                },
                member_actions: {
                    title: 'Actions du collaborateur',
                    trigger_aria: 'Actions du collaborateur',
                    role: 'Rôle',
                    remove: 'Retirer le collaborateur',
                },
            },
        },

        toolbar: {
            zoom_in: 'Zoom Avant',
            zoom_out: 'Zoom Arrière',
            save: 'Enregistrer',
            show_all: 'Afficher Tout',
            undo: 'Annuler',
            redo: 'Rétablir',
            reorder_diagram: 'Organiser Automatiquement le Diagramme',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'Surligner les tables chevauchées',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Choisissez votre SGBD',
                description:
                    'Sélectionnez le système de base de données pour votre nouveau diagramme.',
                search_placeholder: 'Rechercher un SGBD…',
                search_no_results: 'Aucun SGBD correspond à votre recherche.',
                clear_search: 'Effacer la recherche',
                primary_group: 'Bases de données principales',
                other_group: 'Autres bases de données',
            },

            destination: {
                aria_label: 'Où enregistrer le nouveau diagramme',
            },

            choose_creation_destination: {
                title: 'Où enregistrer ce diagramme ?',
                description:
                    'Choisissez de le garder uniquement sur cet appareil ou de le synchroniser avec votre compte FoxalDB.',
                device_description:
                    'Stocké uniquement dans ce navigateur. Idéal pour des brouillons rapides hors ligne.',
                online_description:
                    "Enregistré sur votre compte et disponible lorsque vous vous connectez sur d'autres appareils.",
                remember_choice: 'Mémoriser mon choix pour la prochaine fois',
                back: 'Retour',
                create: 'Créer le diagramme',
                save_preference_error_title: 'Préférence non enregistrée',
                save_preference_error_description:
                    "Le diagramme a été créé, mais la destination par défaut n'a pas pu être enregistrée. Vous pouvez la modifier dans les paramètres.",
            },

            choose_intent: {
                title: 'Que souhaitez-vous faire ?',
                description: 'Créez un nouveau diagramme pour {{database}}.',
                create_empty: 'Créer un diagramme vide',
                create_empty_description:
                    'Partez de zéro en ajoutant vos propres tables.',
                import: 'Importer',
                import_description:
                    'Depuis un fichier, du texte collé ou votre base de données.',
                back: 'Retour',
            },

            choose_import_method: {
                title: 'Comment souhaitez-vous importer ?',
                description:
                    'Choisissez une source pour votre diagramme {{database}}.',
                from_file: 'Fichier ou texte collé',
                from_file_description:
                    'SQL, DBML, JSON ou archive de projet (.zip).',
                from_database: 'Base de données existante',
                from_database_description:
                    'Exécutez une requête dans votre base et collez le résultat.',
                back: 'Retour',
            },

            import_from_database: {
                title: 'Importer depuis une base existante',
                description:
                    "Utilisez cette option lorsque vous n'avez pas de fichier SQL ou DBML. Exécutez la requête dans votre base, puis collez le résultat ci-dessous.",
                database_edition: 'Édition de la base',
                edition_regular: 'Standard',
                run_query: 'Exécutez cette requête dans votre base',
                client_sql: 'SQL',
                paste_result: 'Collez le résultat',
                paste_result_placeholder:
                    'Collez le résultat de la requête ici…',
                check_result: 'Vérifier le résultat',
                valid_result: 'Le résultat semble valide.',
                invalid_result:
                    'Le résultat n’a pas pu être validé. Vérifiez le contenu et réessayez.',
                truncated_result:
                    'Le résultat semble tronqué. Ajustez les paramètres de votre client SQL et relancez la requête.',
                waiting_for_result:
                    'Collez le résultat de la requête pour continuer.',
                unsupported_database:
                    "L'extraction de schéma n'est pas disponible pour ce type de base.",
                import_failed:
                    "Le schéma n'a pas pu être importé. Vérifiez le résultat et réessayez.",
                back: 'Retour',
                import: 'Importer',
            },

            import_schema: {
                title: 'Collez votre schéma',
                textarea_label: 'Contenu du schéma',
                source_placeholder:
                    'Collez du SQL, du DBML, du JSON, ou déposez un fichier…',
                auto_detect_hint: 'Nous détecterons le format automatiquement.',
                or_divider: 'OU',
                choose_file: 'Choisir un fichier',
                choose_file_or_project: 'Choisir un fichier ou un projet',
                supported_formats_hint:
                    'Pris en charge : SQL, DBML, JSON, archive de projet (.zip)',
                privacy_info: {
                    link_label: 'Plus d’informations…',
                    title: 'Confidentialité et formats pris en charge',
                    intro_import:
                        'Avant de choisir un fichier, voici comment FoxalDB traite vos données lors de l’import.',
                    intro_merge:
                        'Avant de choisir un fichier, voici comment FoxalDB traite vos données pour la fusion. Les archives projet restent sur votre appareil ; seul le schéma préparé est envoyé pour la comparaison.',
                    highlights: {
                        no_execution:
                            'L’import repose sur une analyse statique — votre code n’est jamais exécuté.',
                        no_full_upload:
                            'L’archive complète du projet n’est jamais envoyée au serveur.',
                        filtered_files:
                            'Seuls les fichiers utiles au schéma sont conservés ; .env, vendor/, node_modules/ et tests/ sont exclus.',
                    },
                    simple_formats_title: 'SQL, DBML et JSON',
                    simple_formats_description:
                        'Traités entièrement dans votre navigateur. Taille maximale : {{sizeMb}} Mo.',
                    project_archives_title: 'Archives de projet (.zip)',
                    project_archives_description:
                        'L’archive est ouverte localement et seuls les fichiers utiles au schéma sont extraits. Taille maximale : {{sizeMb}} Mo.',
                    excluded_paths:
                        'Jamais inclus : .env, vendor/, node_modules/, tests/ et autres fichiers non liés au schéma.',
                    table: {
                        framework: 'Framework',
                        files: 'Fichiers analysés',
                        processing: 'Traitement',
                        processing_local: 'Navigateur uniquement',
                        processing_remote: 'Serveur (connexion requise)',
                    },
                    frameworks: {
                        laravel: {
                            files: 'database/migrations/*.php',
                        },
                        prisma: {
                            files: 'prisma/schema.prisma',
                        },
                        rails: {
                            files: 'db/schema.rb',
                        },
                        drizzle: {
                            files: 'drizzle/**/*.sql',
                        },
                        entity_framework_core: {
                            files: '*ModelSnapshot.cs',
                        },
                        django: {
                            files: '*/migrations/*.py',
                        },
                    },
                    back: 'Retour',
                },
                change_file_aria: 'Changer de fichier, actuellement {{name}}',
                selected_file: 'Fichier sélectionné : {{name}}',
                back: 'Retour',
                import: 'Importer',
                mismatch: {
                    title: 'Ce schéma ressemble à {{detected}}, mais vous avez sélectionné {{selected}}.',
                    description:
                        'Passez au type de base détecté ou revenez en arrière pour en choisir un autre.',
                    switch: 'Passer à {{database}}',
                    go_back: 'Retour',
                },
                ambiguous: {
                    title: 'Choisissez le SGBD source',
                    multiple_dbms_title: 'Plusieurs SGBD détectés',
                    confidence_explanation:
                        "Les pourcentages indiquent l'indice de correspondance du dialecte SQL pour chaque SGBD.",
                    selection_help_percentages:
                        "Les pourcentages indiquent l'indice de correspondance du dialecte SQL pour chaque SGBD.",
                    selection_help_recommended:
                        "L'étoile marque le SGBD recommandé.",
                    selection_help_aria:
                        'Aide sur les pourcentages et la recommandation',
                    description:
                        "Nous n'avons pas pu identifier automatiquement le dialecte SQL. Indiquez de quel SGBD provient ce schéma.",
                    choose_source: 'Choisir le SGBD source',
                    confidence_badge: '{{percent}} %',
                    candidate_with_confidence:
                        '{{database}} ({{percent}} % de confiance)',
                    candidate_recommended:
                        '{{database}} ({{percent}} % de confiance, détection automatique)',
                    recommended_tooltip: 'SGBD recommandé',
                    recommended_aria: '{{database}}, SGBD recommandé',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Prêt à importer ce diagramme.',
                        mismatch_title: 'Erreur de correspondance',
                        mismatch_description:
                            'Le fichier indique {{detected}}, mais vous aviez sélectionné {{selected}}.',
                        unsupported_existing:
                            'Le JSON de diagramme restaure un diagramme complet et ne peut pas être fusionné dans le diagramme actuel. Exportez ou créez un nouveau diagramme.',
                    },
                    ambiguous: {
                        title: 'Choisissez le SGBD du diagramme',
                        description:
                            "Sélectionnez l'option à appliquer pour cet import.",
                        selection_help_percentages:
                            "Les pourcentages indiquent l'indice de correspondance pour chaque SGBD.",
                        selection_help_recommended:
                            "L'étoile marque le SGBD indiqué dans le fichier.",
                        selection_help_aria:
                            'Aide sur les pourcentages et la recommandation',
                        choose_source: 'Choisir le SGBD du diagramme',
                        candidate: '{{database}}',
                        candidate_with_confidence:
                            '{{database}} ({{percent}} %)',
                        candidate_recommended:
                            '{{database}} (fichier, recommandé)',
                        confidence_badge: '{{percent}} %',
                        recommended_tooltip: 'SGBD indiqué dans le fichier',
                        recommended_aria:
                            '{{database}}, SGBD indiqué dans le fichier',
                    },
                },
                detection: {
                    dialect: '{{database}} détecté',
                    dbml: 'DBML détecté',
                    metadata_json: 'Métadonnées JSON détectées',
                    diagram_json: 'JSON de diagramme détecté',
                    invalid_diagram_json: 'JSON de diagramme invalide',
                    sql_ambiguous_title: 'SQL détecté',
                    sql_ambiguous_description:
                        "Le SGBD n'a pas pu être identifié automatiquement.",
                    clickhouse_unsupported: 'SQL ClickHouse détecté',
                    unsupported: 'Format non pris en charge',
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
                    analyzing_project: "Analyse de l'archive du projet…",
                    detected: 'Projet {{framework}} détecté',
                    migrations_found_one: '{{count}} migration trouvée',
                    migrations_found_other: '{{count}} migrations trouvées',
                    schema_files_found_one:
                        '{{count}} fichier de schéma trouvé',
                    schema_files_found_other:
                        '{{count}} fichiers de schéma trouvés',
                    model_snapshots_found_one:
                        '{{count}} snapshot de modèle trouvé',
                    model_snapshots_found_other:
                        '{{count}} snapshots de modèle trouvés',
                    sql_migrations_found_one: '{{count}} migration SQL trouvée',
                    sql_migrations_found_other:
                        '{{count}} migrations SQL trouvées',
                    migrations_button_one: '{{count}} migration',
                    migrations_button_other: '{{count}} migrations',
                    schema_files_button_one: '{{count}} fichier de schéma',
                    schema_files_button_other: '{{count}} fichiers de schéma',
                    model_snapshots_button_one: '{{count}} snapshot de modèle',
                    model_snapshots_button_other:
                        '{{count}} snapshots de modèle',
                    sql_migrations_button_one: '{{count}} migration',
                    sql_migrations_button_other: '{{count}} migrations',
                    multiple_projects_title:
                        'Plusieurs schémas de base de données détectés',
                    multiple_projects_description:
                        'Cette archive contient plusieurs projets de base de données pris en charge. Choisissez celui à importer.',
                    multiple_database_groups_title:
                        'Plusieurs schémas de base de données détectés',
                    multiple_database_groups_description:
                        'Ce projet contient plusieurs schémas de base de données. Choisissez celui à importer.',
                    choose_database_group:
                        'Choisir le schéma de base de données',
                    group_recommended_aria: '{{label}} recommandé',
                    group_recommended_tooltip: 'Schéma recommandé',
                    choose_project: 'Choisir le projet',
                    unsupported_project:
                        'Archive de projet non prise en charge',
                    unsupported_project_description:
                        'Aucun projet de base de données pris en charge (Laravel, Prisma, Drizzle, Rails, Entity Framework Core ou Django) n’a été trouvé dans cette archive.',
                    project_root: 'Racine du projet : {{path}}',
                    sign_in_to_import_framework:
                        'Connectez-vous pour importer des projets {{framework}} lorsque l’import sera disponible.',
                    remote_processing_notice:
                        'Lorsque l’import sera disponible, seuls les fichiers pertinents du schéma seront traités.',
                    remote_processing_scope:
                        'L’archive complète et le code source non pertinent ne sont jamais envoyés.',
                    remote_processing_security:
                        'L’analyse est statique et n’exécute pas le code importé.',
                },
                errors: {
                    unreadable_file:
                        'Impossible de lire le fichier sélectionné.',
                    malformed_json: "Le contenu JSON n'a pas pu être analysé.",
                    unsupported:
                        "Ce format n'est pas pris en charge pour l'import de schéma.",
                    diagram_json:
                        "Le JSON de diagramme peut être importé via l'option de fichier de diagramme.",
                    clickhouse_unsupported:
                        "L'import DDL SQL n'est pas pris en charge pour ClickHouse. Utilisez DBML ou importez depuis une base existante.",
                    file_too_large: 'Le fichier sélectionné dépasse 5 Mo.',
                    archive_too_large:
                        'L’archive de projet sélectionnée dépasse 50 Mo.',
                    archive_invalid:
                        'Le fichier sélectionné n’est pas une archive de projet valide.',
                    unsupported_file_extension:
                        'Seuls les fichiers .sql, .dbml, .json et les archives de projet .zip sont pris en charge.',
                    import_failed:
                        "Le schéma n'a pas pu être importé. Vérifiez le contenu et réessayez.",
                    invalid_diagram_json:
                        "Le JSON de diagramme n'est pas valide. Vérifiez le fichier et réessayez.",
                    invalid_diagram_json_hint:
                        'Vérifiez le fichier et réessayez.',
                    project_import: {
                        unauthenticated:
                            'Connectez-vous pour importer ce type de projet.',
                        parser_unavailable:
                            'Ce framework de projet ne peut pas être importé pour le moment. Réessayez plus tard.',
                        unsafe_path:
                            "Un chemin de fichier de ce bundle de projet n'est pas autorisé.",
                        duplicate_path:
                            'Ce bundle de projet contient des chemins de fichier en double.',
                        disallowed_file:
                            'Ce bundle inclut un fichier non autorisé pour le framework sélectionné.',
                        missing_evidence:
                            'Ce bundle ne contient pas assez de fichiers de schéma pour le framework sélectionné.',
                        bundle_too_many_files:
                            'Ce bundle de projet contient trop de fichiers.',
                        bundle_file_too_large:
                            'Un fichier de ce bundle de projet est trop volumineux.',
                        bundle_total_too_large:
                            'Ce bundle de projet est trop volumineux au total.',
                        parse_failed:
                            "Le schéma du projet n'a pas pu être analysé. Vérifiez l'archive et réessayez.",
                        network_failure:
                            "La requête d'import de projet n'a pas pu aboutir. Vérifiez votre connexion et réessayez.",
                        remote_failure:
                            "Le service d'import de projet a renvoyé une erreur inattendue. Réessayez plus tard.",
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'Instructions SSMS',
                    title: 'Instructions',
                    step_1: 'Allez dans Outils > Options > Résultats des Requêtes > SQL Server.',
                    step_2: 'Si vous utilisez "Résultats en Grille", changez le nombre maximum de caractères récupérés pour les données non-XML (définir à 9999999).',
                },
            },

            cancel: 'Annuler',
            back: 'Retour',
            empty_diagram: 'Base de données vide',
            continue: 'Continuer',
            import: 'Importer',
        },

        share_diagram_dialog: {
            title: 'Partager le diagramme',
            description:
                'Invitez des collaborateurs avec un accès éditeur ou lecteur. Ils doivent déjà avoir un compte FoxalDB.',
            share_button: 'Partager',
            empty_members: 'Aucun collaborateur pour l’instant.',
            remove: 'Supprimer',
            roles: {
                owner: 'Propriétaire',
                editor: 'Éditeur',
                viewer: 'Lecteur',
            },
            add_member: {
                title: 'Ajouter un collaborateur',
                email_label: 'E-mail',
                email_placeholder: 'Adresse e-mail',
                add: 'Ajouter',
                adding: 'Ajout en cours…',
                cancel: 'Annuler',
                success: 'Partage mis à jour.',
                helper: "Les personnes qui ont déjà un compte FoxalDB obtiennent l'accès immédiatement. Sinon, une invitation est créée pour cette adresse e-mail. Les rôles se modifient depuis le panneau de partage.",
            },
            invitations: {
                heading: 'Invitations en attente',
                pending: 'En attente',
                expired: 'Expirée',
                expires: 'Expire le {{date}}',
                resend: 'Renvoyer',
                resending: 'Renvoi…',
                renewed: 'Invitation renouvelée.',
                revoke: "Révoquer l'invitation",
                role_failed: "Impossible de modifier le rôle de l'invitation.",
                resend_failed: "Impossible de renouveler l'invitation.",
                resend_limited:
                    'Veuillez patienter avant de renvoyer cette invitation.',
                revoke_failed: "Impossible de révoquer l'invitation.",
                load_failed: 'Impossible de charger les invitations.',
            },
            errors: {
                load_failed: 'Impossible de charger les collaborateurs.',
                add_failed: 'Impossible d’ajouter le collaborateur.',
                role_failed:
                    'Le rôle du collaborateur n’a pas pu être modifié.',
                remove_failed: 'Le collaborateur n’a pas pu être retiré.',
            },
        },

        diagram_invitation: {
            title: 'Invitation à un diagramme',
            loading: 'Chargement de l’invitation…',
            invited_by: 'Invité par',
            diagram: 'Diagramme',
            role: 'Rôle',
            sent_to: 'Envoyée à',
            expires: 'Expire le',
            create_account: 'Créer un compte',
            sign_in: 'Se connecter',
            back: 'Retour',
            wrong_account:
                'Cette invitation a été envoyée à {{invitedEmail}}. Vous êtes connecté en tant que {{currentEmail}}.',
            switch_account: 'Se déconnecter et changer de compte',
            accept: 'Accepter l’invitation',
            accepting: 'Acceptation…',
            accepted: 'Cette invitation a déjà été acceptée.',
            open_diagram: 'Ouvrir le diagramme',
            expired: 'Cette invitation a expiré.',
            revoked: 'Cette invitation a été révoquée.',
            invalid: 'Ce lien d’invitation n’est pas valide.',
            retry: 'Réessayer',
            generic_error: 'Une erreur s’est produite. Veuillez réessayer.',
        },

        diagram_role: {
            owner: 'Propriétaire',
            editor: 'Éditeur',
            viewer: 'Lecteur',
        },

        editor_role: {
            view_only: 'Lecture seule',
        },

        open_diagram_dialog: {
            title: 'Ouvrir un diagramme',
            description:
                'Sélectionnez un diagramme à ouvrir dans la liste ci-dessous.',
            tabs: {
                device: 'Sur cet appareil',
                online: 'En ligne',
            },
            local_storage_indicator: {
                description:
                    'Ce diagramme est enregistré uniquement dans ce navigateur.',
            },
            empty: {
                device: 'Aucun diagramme sur cet appareil.',
                online: 'Aucun diagramme en ligne.',
                online_role_filter: 'Aucun diagramme en ligne pour ce rôle.',
            },
            role_filter: {
                all: 'Tous les rôles',
                popover_title: 'Filtrer par rôle',
                filter_button_aria: 'Ouvrir le filtre par rôle',
                clear: 'Effacer le filtre',
            },
            guest_online_disabled:
                'Connectez-vous pour accéder à vos diagrammes en ligne.',
            table_columns: {
                database: 'SGBD',
                name: 'Diagramme',
                role: 'Rôle',
                created_at: 'Créé le',
                last_modified: 'Modifié le',
                tables_count: 'Tables',
                actions: 'Actions',
            },
            cancel: 'Annuler',
            open: 'Ouvrir',
            new_diagram: 'Nouveau diagramme',
            put_online: {
                label: 'Mettre en ligne',
                copy: 'Copier',
                move: 'Déplacer',
                sign_in_required:
                    'Connectez-vous pour mettre ce diagramme en ligne',
            },
            errors: {
                put_online_failed:
                    'Impossible de mettre le diagramme en ligne.',
                duplicate_failed: 'Impossible de dupliquer le diagramme.',
                copy_to_device_failed:
                    'Impossible de copier le diagramme sur cet appareil.',
            },
            diagram_actions: {
                open: 'Ouvrir',
                duplicate: 'Dupliquer',
                copy_to_device: 'Copier sur cet appareil',
                delete: 'Supprimer',
            },
        },

        export_wizard: {
            filter: {
                back: 'Retour',
                mode: {
                    none: 'Aucun filtre',
                    current: 'Filtre actuel',
                    custom: 'Filtre personnalisé',
                    saved: 'Filtre enregistré',
                },
                trigger: {
                    none: "Filtre d'export",
                    current: "Filtre actuel de l'éditeur",
                    custom: "Filtre d'export personnalisé",
                    saved: 'Filtre enregistré : {{name}}',
                    saved_missing: 'Filtre enregistré indisponible',
                },
                custom: {
                    use_draft: 'Utiliser ce filtre personnalisé',
                },
                saved: {
                    search_placeholder: 'Rechercher un filtre…',
                    search_aria: 'Rechercher un filtre enregistré',
                    empty: 'Aucun filtre enregistré.',
                    invalid:
                        'Ce filtre enregistré est invalide pour ce diagramme.',
                },
                block: {
                    custom_inactive:
                        'Ajoutez une condition complète ou choisissez un autre mode de filtre.',
                    current_inactive:
                        "Le filtre de l'éditeur est vide. Choisissez un autre filtre d'export.",
                    saved_missing:
                        "Ce filtre enregistré n'est plus disponible.",
                    saved_invalid:
                        'Ce filtre enregistré ne peut pas être appliqué.',
                    too_complex:
                        'Ce filtre est trop complexe pour être exporté.',
                    invalid_references:
                        'Ce filtre fait référence à des éléments manquants.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} contrainte CHECK exclue de cet export',
                    trigger_aria_other:
                        '{{count}} contraintes CHECK exclues de cet export',
                },
                tooltip: {
                    title_one: '{{count}} contrainte CHECK exclue',
                    title_other: '{{count}} contraintes CHECK exclues',
                    excluded_field_one:
                        'Cette contrainte utilise un champ exclu par le filtre.',
                    excluded_field_other:
                        'Ces contraintes utilisent des champs exclus par le filtre.',
                    unverified_one:
                        'Les champs utilisés par cette contrainte n’ont pas pu être identifiés avec certitude.',
                    unverified_other:
                        'Les champs utilisés par ces contraintes n’ont pas pu être identifiés avec certitude.',
                    invalid_expression_one:
                        'Cette contrainte n’a pas pu être validée.',
                    invalid_expression_other:
                        'Ces contraintes n’ont pas pu être validées.',
                    local_policy:
                        'L’analyse des contraintes des tables partiellement exportées est indisponible pour les diagrammes locaux.',
                    service_unavailable:
                        'Le service d’analyse est temporairement indisponible. Les contraintes non vérifiées ont été exclues par précaution.',
                    unsupported_dialect:
                        'L’analyse CHECK n’est pas prise en charge pour ce dialecte SQL.',
                    resource_limit:
                        'Le diagramme était trop volumineux pour être analysé. Les contraintes non vérifiées ont été exclues.',
                    show_details: 'Cliquez pour afficher les détails.',
                },
                popover: {
                    title_one: 'Contrainte CHECK exclue ({{count}})',
                    title_other: 'Contraintes CHECK exclues ({{count}})',
                    close_aria: 'Fermer le détail des exclusions CHECK',
                },
                detail: {
                    excluded_field_one: 'Champ exclu par le filtre : {{field}}',
                    excluded_fields_other:
                        'Champs exclus par le filtre : {{fields}}',
                    excluded_field_unknown:
                        'Cette contrainte utilise des champs exclus par le filtre.',
                    unverified:
                        'Les dépendances de cette contrainte n’ont pas pu être déterminées.',
                    invalid_expression:
                        'Cette contrainte n’a pas pu être validée.',
                    unsupported_dialect:
                        'L’analyse CHECK n’est pas prise en charge pour ce dialecte SQL.',
                    analysis_unavailable:
                        'Cette contrainte n’a pas pu être vérifiée pour cet export.',
                    resource_limit:
                        'Cette contrainte n’a pas pu être analysée car le diagramme dépasse les limites d’analyse.',
                },
            },
            title: 'Exporter',
            description: 'Choisissez un format pour exporter votre diagramme.',
            back: 'Retour',
            export: 'Exporter',
            generated_files: {
                close_preview: "Fermer l'aperçu",
                close_preview_aria: "Fermer l'aperçu du fichier",
            },
            sql: {
                target_step: {
                    title: 'Exporter SQL',
                    description:
                        'Choisissez une cible d’export pour votre diagramme {{database}}.',
                    source_label: 'Base source : {{database}}',
                    same_dialect_description: 'Exporter en DDL {{database}}',
                    cross_dialect_description:
                        'Convertir de {{source}} vers {{target}}',
                },
                unsupported_source: {
                    title: "L'export SQL n'est pas disponible pour {{database}}",
                    description:
                        "L'export SQL déterministe n'est pas pris en charge pour ce type de base de données dans FoxalDB.",
                },
                preview_step: {
                    title: 'Aperçu SQL',
                    description: 'Vérifiez le script {{database}} généré.',
                    target_label: 'Cible : {{database}}',
                    generating: 'Génération du SQL {{database}}...',
                    download: 'Télécharger le SQL',
                    error: 'Impossible de générer le SQL. Veuillez réessayer.',
                    empty: "Aucun SQL n'a été généré pour le diagramme actuel.",
                },
            },
            sections: {
                database: 'Base de données',
                framework: 'Framework',
                portable: 'Schéma',
                visual: 'Visuel',
            },
            targets: {
                unsupported_framework:
                    'Export {{framework}} incompatible avec le SGBD du diagramme',
                sql: {
                    title: 'SQL',
                    description:
                        'Script DDL de la base pour le diagramme actuel',
                    description_generic: 'Script DDL de base de données',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Fichier de schéma DBML portable',
                    coming_soon:
                        'Export de fichier bientôt disponible. Consultez et copiez le DBML dans le panneau latéral.',
                },
                framework: {
                    coming_soon: 'Prévu pour une future étape d’export.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Fichier de diagramme FoxalDB portable',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Archive ZIP de migrations Laravel',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Export de schéma Prisma',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Export Entity Framework Core',
                },
                rails: {
                    title: 'Rails',
                    description: 'Export de schéma Ruby on Rails',
                },
                django: {
                    title: 'Django',
                    description:
                        'Export d’application Django 6.1 prête à intégrer',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Export de paquet de schéma Drizzle 0.45',
                },
                png: {
                    title: 'PNG',
                    description: 'Image raster',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Image raster',
                },
                svg: {
                    title: 'SVG',
                    description: 'Instantané SVG du diagramme',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Vérifiez le schéma DBML généré.',
                    generating: 'Génération du DBML...',
                    download: 'Télécharger le DBML',
                    error: 'Impossible de générer le DBML. Veuillez réessayer.',
                    empty: "Aucun DBML n'a été généré pour le diagramme actuel.",
                },
            },
            json: {
                download_step: {
                    description: 'Exportez une copie portable de ce diagramme.',
                    explanation:
                        'Le diagramme complet est exporté. Importer ce fichier crée un nouveau diagramme ; il n’écrase pas le diagramme actuel.',
                    filename_label: 'Nom du fichier : {{filename}}',
                    download: 'Télécharger le JSON',
                    loading: 'Chargement de l’aperçu JSON…',
                    empty: 'Aucune table ni vue ne correspond au filtre d’export actuel.',
                },
            },
            visual: {
                preview: {
                    title: 'Aperçu',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Aucune table ni vue ne correspond au filtre d’export actuel.',
                },
                options_step: {
                    description:
                        'Choisissez comment exporter cette image {{format}}.',
                    explanation:
                        'Exportez une image filtrée du diagramme avec un aperçu en direct.',
                    show_views: 'Afficher les vues',
                    show_views_description:
                        'Inclure les vues de base de données qui passent le filtre d’export.',
                    show_areas: 'Afficher les zones',
                    show_areas_description:
                        'Dessiner les cadres de zone. Masquer une zone ne déplace pas les tables.',
                    show_notes: 'Afficher les notes',
                    show_notes_description:
                        'Inclure les notes du diagramme sur l’image exportée.',
                    filename_label: 'Nom du fichier : {{filename}}',
                    extent_label: 'Zone d’export',
                    extent_diagram: 'Diagramme complet',
                    extent_diagram_description:
                        'Inclure tout le diagramme actuellement affiché, y compris les tables hors de la vue actuelle.',
                    extent_viewport: 'Vue actuelle',
                    extent_viewport_description:
                        'Exporter uniquement ce qui est actuellement visible sur le canevas.',
                    scale_label: 'Échelle',
                    scale_description:
                        'Multiplie la résolution d’export.\n2x double la largeur et la hauteur en pixels.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Inclure le motif d’arrière-plan',
                    pattern_description:
                        'Ajouter un léger motif de grille à l’arrière-plan.',
                    transparent: 'Arrière-plan transparent',
                    transparent_description:
                        'Exporter le PNG sans couleur d’arrière-plan unie.',
                    svg_limitation:
                        'Ce SVG est un instantané du diagramme destiné au navigateur.\nCe n’est pas un fichier vectoriel pleinement éditable.',
                    svg_limitation_aria: 'À propos des limites de l’export SVG',
                    export: 'Exporter',
                    generating: 'Génération de l’image...',
                    error: 'Impossible d’exporter l’image. Veuillez réessayer.',
                    error_canvas:
                        'Impossible de trouver le canevas du diagramme à exporter.',
                    error_too_large:
                        'Ce diagramme est trop grand pour être exporté en {{scale}}. Réduisez l’échelle ou exportez la vue actuelle.',
                    error_empty: 'Il n’y a rien à exporter sur le canevas.',
                },
            },
            prisma: {
                unsupported_database:
                    "L'export Prisma n'est pas disponible pour le type de base de données actuel.",
                version_step: {
                    title: 'Version Prisma',
                    description:
                        'Choisissez la version majeure de Prisma pour votre export schema.prisma.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Recommandé',
                    prisma_6: 'Prisma 6',
                    continue: 'Continuer',
                },
                preview_step: {
                    description: 'Vérifiez le schéma Prisma généré.',
                    generating: 'Génération du schéma Prisma...',
                    download: 'Télécharger schema.prisma',
                    generation_error:
                        'Impossible de générer le schéma Prisma. Veuillez réessayer.',
                    empty: "Aucun schéma Prisma n'a été généré pour le diagramme actuel.",
                    limitations: 'Limitations',
                    errors: {
                        unsupported_database:
                            "L'export Prisma n'est pas pris en charge pour ce type de base de données.",
                        empty_diagram:
                            "Le diagramme n'a pas de tables exportables.",
                        invalid_primary_key:
                            'Une table a une configuration de clé primaire invalide.',
                        unsupported_structural_field:
                            'Une clé primaire ou étrangère utilise un type de champ non pris en charge.',
                        invalid_enum:
                            "Une définition d'énumération n'a pas pu être exportée.",
                    },
                    notes: {
                        view_skipped:
                            'Les vues de base de données ne sont pas exportées vers les schémas Prisma.',
                        schema_namespace_unsupported:
                            'Les schémas/espaces de noms de tables ne sont pas mappés dans cet export.',
                        unsupported_field_omitted:
                            'Certains champs non pris en charge ont été omis.',
                        unsupported_default_omitted:
                            'Certaines valeurs par défaut non prises en charge ont été omises.',
                        unsupported_index_omitted:
                            'Certains index ont été omis.',
                        relation_skipped:
                            "Une relation n'a pas pu être exportée.",
                        relation_degraded:
                            'Une relation a été exportée avec une fidélité réduite.',
                        composite_fk_unsupported:
                            'Les clés étrangères composites ne sont pas prises en charge.',
                        many_to_many_label_only:
                            'Les relations plusieurs-à-plusieurs sans table de jointure sont exportées en libellé uniquement.',
                        set_null_omitted:
                            'ON DELETE SET NULL a été omis lorsque non pris en charge.',
                        enum_skipped:
                            "Une énumération n'a pas pu être exportée.",
                        composite_type_skipped:
                            "Un type composite n'a pas pu être exporté.",
                    },
                    notes_grouped: {
                        schema_namespace_unsupported:
                            'Les schémas/namespaces de table ne sont pas mappés dans cet export. ({{count}} tables)',
                        relation_skipped:
                            "Certaines relations n'ont pas pu être exportées. ({{count}})",
                        relation_degraded:
                            'Certaines relations ont été exportées avec une fidélité réduite. ({{count}})',
                        composite_fk_unsupported:
                            'Les clés étrangères composites ne sont pas prises en charge. ({{count}})',
                        many_to_many_label_only:
                            'Les relations plusieurs-à-plusieurs sans table de jointure sont exportées en libellé uniquement. ({{count}})',
                        set_null_omitted:
                            'ON DELETE SET NULL a été omis lorsque non pris en charge. ({{count}})',
                        view_skipped:
                            'Les vues de base de données ne sont pas exportées vers les schémas Prisma. ({{count}})',
                        unsupported_field_omitted:
                            'Certains champs non pris en charge ont été omis. ({{count}})',
                        unsupported_default_omitted:
                            'Certaines valeurs par défaut non prises en charge ont été omises. ({{count}})',
                        unsupported_index_omitted:
                            'Certains index ont été omis. ({{count}})',
                        enum_skipped:
                            "Certaines énumérations n'ont pas pu être exportées. ({{count}})",
                        composite_type_skipped:
                            "Certains types composites n'ont pas pu être exportés. ({{count}})",
                        with_count: '{{message}} ({{count}})',
                    },
                },
            },
            ef_core: {
                unsupported_database:
                    "L'export EF Core n'est pas disponible pour le type de base de données actuel.",
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'À propos de cet export EF Core',
                    export_info:
                        'Cet export génère un projet modèle EF Core 10 (.NET 10).\nLes migrations ne sont pas incluses.\nCréez-les localement avec la CLI EF Core à partir du projet exporté.',
                    explanation:
                        'Exportez un projet modèle EF Core 10 (.NET 10). Le fournisseur de base de données est déduit du diagramme actuel. Les migrations ne sont pas générées ; vous pourrez les créer localement à partir du projet exporté.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Fournisseur : {{provider}}',
                    migrations_not_generated:
                        'Cet export n’inclut pas de migrations. Utilisez le projet généré pour créer des migrations localement avec l’interface CLI d’EF Core.',
                    namespace: 'Espace de noms',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Espace de noms C# racine du projet généré.\nLaissez vide pour laisser le serveur en choisir un à partir du nom du diagramme.',
                    namespace_help_aria: 'Aide sur l’espace de noms',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'Nom de la classe DbContext.\nLaissez vide pour utiliser AppDbContext.',
                    db_context_help_aria: 'Aide sur le DbContext',
                    export: 'Exporter',
                    generating: 'Génération du projet EF Core…',
                    error_rate_limited:
                        'Trop de demandes d’export. Veuillez patienter un instant puis réessayer.',
                    error_unexpected:
                        'Impossible d’exporter le projet EF Core. Veuillez réessayer.',
                    error_semantic: 'Le projet EF Core n’a pas pu être généré.',
                    error_unauthenticated:
                        'Vous devez être connecté pour exporter des projets EF Core.',

                    errors: {
                        empty_diagram:
                            'Le diagramme n’a aucune table exportable.',
                    },
                },
                result_step: {
                    description: 'Vérifiez le projet EF Core généré.',
                    success: 'Projet EF Core généré.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Fournisseur : {{provider}}',
                    generated_files: 'Fichiers générés ({{count}})',
                    notes: 'Remarques',
                    download_zip: 'Télécharger le ZIP',
                    error_unsafe_path:
                        'L’export contient un chemin de fichier non sûr et n’a pas été téléchargé.',
                    error_empty_files: 'L’export n’incluait aucun fichier.',
                },
            },
            rails: {
                unsupported_database:
                    'L’export Rails n’est pas disponible pour le type de base de données actuel.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'À propos de cet export Rails',
                    export_info:
                        'Cet export est une base du schéma actuel pour Rails 8.1, et non un historique de migrations reconstitué. Appliquez-le à une application Rails nouvelle ou existante comme indiqué dans le README généré.',
                    explanation:
                        'Cet export est une base du schéma actuel pour Rails 8.1, et non un historique de migrations reconstitué. Appliquez-le à une application Rails nouvelle ou existante comme indiqué dans le README généré.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Fournisseur : {{provider}}',
                    generating: 'Génération du paquet Rails…',
                    success: 'Paquet Rails 8.1 généré.',
                    generated_files: 'Fichiers générés ({{count}})',
                    notes_heading: 'Remarques',
                    notes: railsExportNoteMessages,
                    download_zip: 'Télécharger le ZIP',
                    retry: 'Réessayer',
                    error_semantic: 'Le paquet Rails n’a pas pu être généré.',
                    error_unauthenticated:
                        'Vous devez être connecté pour exporter des paquets Rails.',
                    error_invalid_request:
                        'Le diagramme n’a pas pu être exporté. Il est peut-être invalide ou trop volumineux.',
                    error_rate_limited:
                        'Trop de demandes d’export. Veuillez patienter un instant puis réessayer.',
                    error_unexpected:
                        'Impossible d’exporter le paquet Rails. Veuillez réessayer.',
                    error_unsafe_path:
                        'L’export contient un chemin de fichier non sûr et n’a pas été téléchargé.',
                    error_empty_files: 'L’export n’incluait aucun fichier.',
                    error_invalid_package:
                        'Le paquet généré est invalide et n’a pas été téléchargé.',

                    errors: {
                        empty_diagram:
                            'Le diagramme n’a aucune table exportable.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'L’export Django prend actuellement en charge PostgreSQL, MySQL, MariaDB et SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'À propos de cet export Django',
                    export_info:
                        'Cet export produit une application Django prête à intégrer à un projet existant (`foxaldb_models`). Le fichier 0001_initial.py est une migration initiale représentant l’état actuel du schéma ; il ne reconstitue pas l’historique des migrations Django. La validation à l’exécution contre Django 6.1.3 couvre SQLite, PostgreSQL, MySQL et MariaDB.',
                    explanation:
                        'Cet export produit une application Django prête à intégrer à un projet existant (`foxaldb_models`). Le fichier 0001_initial.py est une migration initiale représentant l’état actuel du schéma ; il ne reconstitue pas l’historique des migrations Django. La validation à l’exécution contre Django 6.1.3 couvre SQLite, PostgreSQL, MySQL et MariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Fournisseur : {{provider}}',
                    package_type:
                        'Paquet : application Django prête à intégrer (`foxaldb_models`)',
                    generating: 'Génération du paquet Django…',
                    success: 'Paquet Django 6.1 généré.',
                    generated_files: 'Fichiers générés ({{count}})',
                    notes_heading: 'Remarques',
                    warnings_heading: 'Avertissements ({{count}})',
                    adaptations_heading_one: 'Adaptation technique',
                    adaptations_heading_other:
                        'Adaptations techniques ({{count}})',
                    path_label: 'Chemin : {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'Télécharger le ZIP',
                    retry: 'Réessayer',
                    error_semantic: 'Le paquet Django n’a pas pu être généré.',
                    error_unauthenticated:
                        'Vous devez être connecté pour exporter des paquets Django.',
                    error_invalid_request:
                        'Le diagramme n’a pas pu être exporté. Il est peut-être invalide ou trop volumineux.',
                    error_rate_limited:
                        'Trop de demandes d’export. Veuillez patienter un instant puis réessayer.',
                    error_unexpected:
                        'L’export Django a échoué sur le serveur. Veuillez réessayer.',
                    error_network:
                        'Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.',
                    error_unsafe_path:
                        'L’export contient un chemin de fichier non sûr et n’a pas été téléchargé.',
                    error_empty_files: 'L’export n’incluait aucun fichier.',
                    error_invalid_package:
                        'Le paquet généré est invalide et n’a pas été téléchargé.',
                    errors: {
                        unsupported_database:
                            'L’export Django n’est pas disponible pour ce type de base de données.',
                        empty_diagram:
                            'Le diagramme n’a aucune table exportable.',
                        unsupported_structural_field:
                            'Un champ de clé primaire sur « {{path}} » ne peut pas être représenté dans Django.',
                        mysql_catalog_collision:
                            'Les catalogues MySQL entrent en collision après suppression du catalogue pour « {{path}} ».',
                        mariadb_catalog_collision:
                            'Les catalogues MariaDB entrent en collision après suppression du catalogue pour « {{path}} ».',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'L’export Drizzle prend actuellement en charge PostgreSQL, MySQL, MariaDB et SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'À propos de cet export Drizzle',
                    export_info:
                        'Cet export est un paquet de schéma Drizzle. schema.ts est la source de vérité. drizzle.config.ts est sans identifiants (dialecte, chemin du schéma et répertoire de sortie uniquement). L’historique des migrations SQL n’est pas reconstitué. La validation drizzle-kit à l’exécution couvre SQLite, PostgreSQL, MySQL et MariaDB.',
                    explanation:
                        'Cet export est un paquet de schéma Drizzle. schema.ts est la source de vérité. drizzle.config.ts est sans identifiants (dialecte, chemin du schéma et répertoire de sortie uniquement). L’historique des migrations SQL n’est pas reconstitué. La validation drizzle-kit à l’exécution couvre SQLite, PostgreSQL, MySQL et MariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Fournisseur : {{provider}}',
                    package_type:
                        'Paquet : schéma Drizzle (schema.ts + drizzle.config.ts)',
                    generating: 'Génération du paquet Drizzle…',
                    success: 'Paquet Drizzle généré.',
                    generated_files: 'Fichiers générés ({{count}})',
                    notes_heading: 'Remarques',
                    warnings_heading: 'Avertissements ({{count}})',
                    adaptations_heading_one: 'Adaptation technique',
                    adaptations_heading_other:
                        'Adaptations techniques ({{count}})',
                    path_label: 'Chemin : {{path}}',
                    unknown_note:
                        'Une note d’export supplémentaire a été renvoyée et n’a pas pu être localisée.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'Télécharger le ZIP',
                    retry: 'Réessayer',
                    error_semantic: 'Le paquet Drizzle n’a pas pu être généré.',
                    error_unauthenticated:
                        'Vous devez être connecté pour exporter des paquets Drizzle.',
                    error_invalid_request:
                        'Le diagramme n’a pas pu être exporté. Il est peut-être invalide ou trop volumineux.',
                    error_rate_limited:
                        'Trop de demandes d’export. Veuillez patienter un instant puis réessayer.',
                    error_unexpected:
                        'L’export Drizzle a échoué sur le serveur. Veuillez réessayer.',
                    error_network:
                        'Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.',
                    error_unsafe_path:
                        'L’export contient un chemin de fichier non sûr et n’a pas été téléchargé.',
                    error_empty_files: 'L’export n’incluait aucun fichier.',
                    error_invalid_package:
                        'Le paquet généré est invalide et n’a pas été téléchargé.',
                    errors: {
                        unsupported_database:
                            'L’export Drizzle n’est pas disponible pour ce type de base de données.',
                        empty_diagram:
                            'Le diagramme n’a aucune table exportable.',
                        unsupported_structural_field:
                            'Un champ de clé primaire ou structurel sur « {{path}} » ne peut pas être représenté dans Drizzle.',
                        mysql_catalog_collision:
                            'Plusieurs catalogues MySQL contiennent la même table physique « {{path}} » et ne peuvent pas être aplatis de façon sûre en un seul schéma Drizzle MySQL.',
                        mariadb_catalog_collision:
                            'Plusieurs catalogues MariaDB contiennent la même table physique « {{path}} » et ne peuvent pas être aplatis de façon sûre en un seul schéma Drizzle MariaDB.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Choisissez comment exporter les migrations Laravel.',
                    explanation:
                        'Générez une archive ZIP de fichiers de migration Laravel à partir du diagramme actuel.',
                    filename_label: 'Nom du fichier : {{filename}}',
                    laravel_version: 'Version de Laravel',
                    version_recommended: 'Recommandée',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Version Legacy',
                    legacy_warning_description:
                        'Cette version de Laravel ne reçoit plus de correctifs de sécurité. La structure des migrations est vérifiée, mais leur exécution sur cette version n’est plus testée automatiquement.',
                    include_indexes: 'Inclure les index de table',
                    include_indexes_description:
                        'Exporter les définitions d’index explicites.\nLes contraintes d’unicité au niveau des champs sont toujours incluses.',
                    include_foreign_keys: 'Inclure les clés étrangères',
                    include_foreign_keys_description:
                        'Exporter des fichiers de migration distincts pour les clés étrangères.',
                    export: 'Exporter',
                    generating: 'Génération des migrations Laravel...',
                    error: 'Impossible d’exporter les migrations Laravel. Veuillez réessayer.',
                    error_unauthenticated:
                        'Vous devez être connecté pour exporter les migrations Laravel.',
                    error_forbidden:
                        'Vous n’avez pas l’autorisation d’exporter ce diagramme.',
                    error_not_found: 'Ce diagramme est introuvable.',
                    error_empty: 'Ce diagramme n’a aucune table exportable.',
                    error_invalid:
                        'Le diagramme n’a pas pu être exporté. Vérifiez le schéma et réessayez.',
                    error_network:
                        'Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.',
                },
            },
        },

        export_dialog: {
            title: 'Exporter',
            description: 'Choisissez un format pour exporter votre diagramme.',
            schema_code_section: 'Schéma / Code',
            visual_section: 'Visuel',
            sql: {
                title: 'SQL',
                description: 'Script DDL de la base pour le diagramme actuel',
                description_generic: 'Script DDL de base de données',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'Export de fichier bientôt disponible. Consultez et copiez le DBML dans le panneau latéral.',
            },
            diagram_json: {
                title: 'Diagramme JSON',
                description: 'Fichier de diagramme FoxalDB portable',
            },
            laravel_migrations: {
                title: 'Migrations Laravel',
                description: 'Archive ZIP de migrations Laravel',
            },
            png: {
                title: 'PNG',
                description: 'Image raster',
            },
            jpg: {
                title: 'JPG',
                description: 'Image raster',
            },
            svg: {
                title: 'SVG',
                description: 'Image vectorielle',
            },
        },

        export_sql_dialog: {
            title: 'Exporter SQL',
            description:
                'Exportez le schéma de votre diagramme en script {{databaseType}}',
            close: 'Fermer',
            loading: {
                text: "L'IA génère un SQL pour {{databaseType}}...",
                description: "Cela devrait prendre jusqu'à 30 secondes.",
            },
            error: {
                message:
                    'Erreur lors de la génération du script SQL. Veuillez réessayer plus tard.',
                description:
                    "N'hésitez pas à utiliser votre OPENAI_TOKEN, voir le manuel <0>ici</0>.",
            },
        },

        new_table_schema_dialog: {
            title: 'Sélectionner un Schéma',
            description:
                'Plusieurs schémas sont actuellement affichés. Sélectionnez-en un pour la nouvelle table.',
            cancel: 'Annuler',
            confirm: 'Confirmer',
        },

        update_table_schema_dialog: {
            title: 'Modifier le Schéma',
            description: 'Mettre à jour le schéma de la table "{{tableName}}"',
            cancel: 'Annuler',
            confirm: 'Modifier',
        },
        create_table_schema_dialog: {
            title: 'Créer un Nouveau Schéma',
            description:
                "Aucun schéma n'existe encore. Créez votre premier schéma pour organiser vos tables.",
            create: 'Créer',
            cancel: 'Annuler',
        },

        create_relationship_dialog: {
            title: 'Créer une Relation',
            primary_table: 'Table Principale',
            primary_field: 'Champ Principal',
            referenced_table: 'Table Référencée',
            referenced_field: 'Champ Référencé',
            primary_table_placeholder: 'Sélectionner une table',
            primary_field_placeholder: 'Sélectionner un champ',
            referenced_table_placeholder: 'Sélectionner une table',
            referenced_field_placeholder: 'Sélectionner un champ',
            no_tables_found: 'Aucune table trouvée',
            no_fields_found: 'Aucun champ trouvé',
            create: 'Créer',
            cancel: 'Annuler',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Ce schéma ressemble à {{detected}}, mais ce diagramme est {{selected}}.',
                    description:
                        "L'import entre bases de données différentes n'est pas encore pris en charge.",
                    cancel: 'Annuler',
                },
                ambiguous: {
                    description:
                        "Nous n'avons pas pu identifier automatiquement le dialecte SQL. Indiquez comment interpréter ce schéma pour le diagramme {{selected}} actuel.",
                },
            },
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Impossible d’ouvrir ce diagramme. Vérifiez votre connexion et réessayez.',
                load_local_failed:
                    'Impossible de charger le diagramme sur cet appareil. Veuillez réessayer.',
                load_remote_failed:
                    'Impossible de charger vos diagrammes en ligne. Veuillez réessayer.',
                session_restore_failed:
                    'Impossible de restaurer votre session. Veuillez réessayer.',
            },
            recovery: {
                retry: 'Réessayer',
            },
        },
        export_diagram_dialog: {
            title: 'Exporter le Diagramme',
            description: "Sélectionner le format d'exportation :",
            format_json: 'JSON',
            cancel: 'Annuler',
            export: 'Exporter',
            error: {
                title: "Erreur lors de l'exportation du diagramme",
                description: "Une erreur s'est produite. Veuillez réessayer.",
            },
        },
        import_diagram_dialog: {
            title: 'Restaurer le diagramme',
            description:
                'Importez une sauvegarde JSON du diagramme. Cela crée un nouveau diagramme ; cela ne remplace pas et ne fusionne pas avec le diagramme ouvert.',
            cancel: 'Annuler',
            import: 'Restaurer',
            error: {
                title: 'Impossible de restaurer le diagramme',
                description: '.',
            },
        },
        import_dbml_dialog: {
            example_title: "Exemple d'importation DBML",
            title: 'Import DBML',
            description:
                'Importer un schéma de base de données à partir du format DBML.',
            import: 'Importer',
            cancel: 'Annuler',
            skip_and_empty: 'Passer et vider',
            show_example: 'Afficher un exemple',
            error: {
                title: 'Erreur',
                description:
                    "Erreur d'analyse du DBML. Veuillez vérifier la syntaxe.",
            },
        },
        relationship_type: {
            one_to_one: 'Un à Un',
            one_to_many: 'Un à Plusieurs',
            many_to_one: 'Plusieurs à Un',
            many_to_many: 'Plusieurs à Plusieurs',
        },

        canvas_context_menu: {
            new_table: 'Nouvelle Table',
            new_view: 'Nouvelle Vue',
            new_relationship: 'Nouvelle Relation',
            new_area: 'Nouvelle Zone',
            new_note: 'Nouvelle Note',
        },

        table_node_context_menu: {
            edit_table: 'Éditer la Table',
            duplicate_table: 'Dupliquer la table',
            delete_table: 'Supprimer la Table',
            add_relationship: 'Ajouter une Relation',
            move_to_area: 'Déplacer vers une Zone',
            no_area: 'Aucune Zone',
        },

        snap_to_grid_tooltip:
            'Aligner sur la grille (maintenir la touche {{key}})',

        editing_conflict: {
            one: '{{name}} est également en train de modifier ceci.',
            two: '{{name1}} et {{name2}} sont également en train de modifier ceci.',
            many: '{{name}} et {{count}} autres sont également en train de modifier ceci.',
            fallback_name: 'Collaborateur',
            last_writer_wins:
                "Les modifications ne sont pas verrouillées. La dernière modification enregistrée l'emporte.",
        },

        tool_tips: {
            double_click_to_edit: 'Double-cliquez pour modifier',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Concevez, visualisez et partagez vos schémas de base de données.',
                support:
                    'Commencez directement dans votre navigateur, ou connectez-vous pour enregistrer vos diagrammes en ligne et collaborer.',
                guest_note:
                    'Sans compte, vos diagrammes restent dans ce navigateur.',
                online_diagram:
                    'Connectez-vous pour ouvrir ce diagramme en ligne.',
            },
            dialog: {
                account_title: 'Compte',
                login_title: 'Se connecter à FoxalDB',
                register_title: 'Créer un compte FoxalDB',
                account_description: 'Gérez votre session actuelle.',
                login_description:
                    'Connectez-vous pour enregistrer plus de diagrammes et les synchroniser.',
                register_description:
                    'Créez un compte pour enregistrer plus de diagrammes.',
                checking_session: 'Vérification de la session...',
                continue_without_account: 'Continuer sans compte',
                back: 'Retour',
            },
            login: {
                title: 'Connexion',
                email_label: 'E-mail',
                password_label: 'Mot de passe',
                submit: 'Se connecter',
                submitting: 'Connexion...',
                switch_to_register: "S'inscrire",
                forgot_password: 'Mot de passe oublié ?',
                no_account: 'Pas de compte ?',
            },
            password_visibility: {
                show: 'Afficher le mot de passe',
                hide: 'Masquer le mot de passe',
            },
            register: {
                title: 'Inscription',
                first_name_label: 'Prénom',
                last_name_label: 'Nom',
                email_label: 'E-mail',
                password_label: 'Mot de passe',
                password_confirmation_label: 'Confirmer le mot de passe',
                submit: 'Créer un compte',
                submitting: 'Création du compte...',
                switch_to_login: 'Se connecter',
                already_have_account: 'Vous avez déjà un compte ?',
                accept_terms:
                    'J’accepte les <terms>Conditions générales d’utilisation</terms> et reconnais avoir pris connaissance de la <privacy>Politique de confidentialité</privacy>.',
                accept_terms_required:
                    'Acceptez les Conditions générales d’utilisation pour créer un compte.',
            },
            account: {
                signed_in_as: 'Connecté en tant que',
                logout: 'Déconnexion',
                back_to_editor: "Retour à l'éditeur",
            },
            settings: {
                title: 'Paramètres utilisateur',
                description:
                    'Modifiez vos informations personnelles et votre mot de passe.',
                change_password_heading: 'Changer le mot de passe',
                current_password_label: 'Mot de passe actuel',
                new_password_label: 'Nouveau mot de passe',
                password_confirmation_label:
                    'Confirmer le nouveau mot de passe',
                first_name_label: 'Prénom',
                last_name_label: 'Nom',
                email_label: 'Adresse e-mail',
                email_change_password_hint:
                    'Saisissez votre mot de passe actuel pour changer votre adresse e-mail. Vous devrez confirmer la nouvelle adresse.',
                email_change_success_description:
                    'Votre adresse e-mail a été mise à jour. Confirmez la nouvelle adresse avant d’utiliser les fonctions qui exigent une adresse vérifiée.',
                submit: 'Enregistrer',
                submitting: 'Enregistrement...',
                success_title: 'Profil mis à jour',
                success_description: 'Votre profil a été enregistré.',
                diagram_creation: {
                    heading: 'Nouveaux diagrammes',
                    description:
                        'Lorsque vous créez un diagramme connecté, FoxalDB peut utiliser un emplacement par défaut ou vous demander à chaque fois.',
                    ask_each_time: 'Me demander à chaque fois',
                    prefer_device: 'Cet appareil (navigateur) par défaut',
                    prefer_online: 'Mon compte FoxalDB (en ligne) par défaut',
                    saving: 'Enregistrement…',
                    reset_success_title: 'Préférence mise à jour',
                    reset_success_description:
                        'On vous demandera où enregistrer lors de la prochaine création de diagramme.',
                    save_error_title: "Impossible d'enregistrer la préférence",
                    save_error_description:
                        'Impossible de mettre à jour la préférence. Réessayez.',
                },
                danger_zone: {
                    title: 'Zone de danger',
                    description:
                        "L'accès est désactivé immédiatement. Les données en ligne du compte peuvent être restaurées pendant 90 jours. Passé ce délai, elles sont supprimées définitivement.",
                    device_warning:
                        'Les diagrammes enregistrés uniquement sur cet appareil ne sont pas supprimés lorsque vous fermez votre compte FoxalDB.',
                    delete_account: 'Supprimer le compte',
                    confirm_title: 'Supprimer le compte',
                    confirm_description:
                        'Votre accès prend fin immédiatement. Vous pouvez restaurer ce compte et ses diagrammes en ligne éligibles pendant 90 jours. Ensuite, le compte est supprimé définitivement. Les diagrammes enregistrés uniquement sur cet appareil restent dans ce navigateur.',
                    current_password_label: 'Mot de passe actuel',
                    current_password_invalid:
                        'Le mot de passe actuel est incorrect.',
                    submit: 'Supprimer le compte',
                    submitting: 'Suppression du compte...',
                    failure: 'Impossible de supprimer le compte. Réessayez.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Cette adresse est associée à un compte récemment supprimé.',
                recoverable_until:
                    "Ce compte peut être restauré jusqu'au {{date}}.",
                restore_action: 'Restaurer mon compte',
                requesting: 'Envoi...',
                instructions_sent:
                    'Si ce compte peut être restauré, nous avons envoyé les instructions de récupération à cette adresse e-mail.',
                unavailable:
                    'Cette adresse ne peut pas servir à créer un compte.',
                request_error:
                    "Impossible d'envoyer les instructions de récupération. Réessayez.",
                page_title: 'FoxalDB — Restaurer le compte',
                confirm_title: 'Restaurer votre compte',
                confirm_description:
                    'La restauration réactive le compte et récupère les diagrammes en ligne éligibles. Vous devrez ensuite vous connecter.',
                restoring: 'Restauration...',
                restored_title: 'Votre compte a été restauré.',
                restored_description:
                    'Connectez-vous avec votre mot de passe existant pour continuer.',
                sign_in: 'Se connecter',
                invalid_title:
                    'Ce lien de restauration est invalide ou a expiré.',
                invalid_description:
                    "Demandez un nouvel e-mail de restauration depuis la page d'inscription.",
            },
            nav: {
                sign_in: 'Se connecter',
                logout: 'Déconnexion',
                loading: '...',
                user_menu: 'Compte',
                settings: 'Paramètres',
                change_language: 'Langue',
            },
            pages: {
                login_title: 'FoxalDB — Connexion',
                register_title: 'FoxalDB — Inscription',
                checking_session: 'Vérification de la session…',
            },
            verify: {
                page_title: 'FoxalDB — Vérifier l’e-mail',
                title: 'Vérifiez votre e-mail',
                description:
                    'Confirmez votre adresse e-mail avant d’utiliser les fonctions en ligne de FoxalDB. Vous restez connecté pour renvoyer le message ou vous déconnecter.',
                email_label: 'E-mail',
                resend: 'Renvoyer l’e-mail',
                sending: 'Envoi…',
                sent: 'E-mail de vérification envoyé.',
                resend_failure:
                    'Impossible d’envoyer l’e-mail de vérification. Réessayez.',
                cooldown: 'Vous pourrez renvoyer dans {{seconds}} secondes.',
                verified_title: 'E-mail vérifié',
                verified_description:
                    'Votre adresse e-mail est vérifiée. Vous pouvez utiliser les fonctions en ligne de FoxalDB.',
                verified_continue: 'Continuer',
                invalid_title: 'Lien de vérification invalide',
                invalid_description:
                    'Ce lien est invalide ou a expiré. Demandez un nouvel e-mail si vous êtes encore connecté.',
                sign_in: 'Se connecter',
                logout: 'Se déconnecter',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Mot de passe oublié',
                    title: 'Mot de passe oublié ?',
                    description:
                        "Saisissez l'adresse e-mail de votre compte FoxalDB. Si un compte existe, nous enverrons un lien de réinitialisation.",
                    email_label: 'E-mail',
                    send: 'Envoyer le lien',
                    sending: 'Envoi…',
                    sent: 'Si un compte existe pour cette adresse e-mail, un lien de réinitialisation a été envoyé.',
                    back_to_sign_in: 'Retour à la connexion',
                },
                reset: {
                    page_title: 'FoxalDB — Réinitialiser le mot de passe',
                    title: 'Réinitialiser votre mot de passe',
                    email_label: 'E-mail',
                    password_label: 'Nouveau mot de passe',
                    password_confirmation_label:
                        'Confirmer le nouveau mot de passe',
                    submit: 'Réinitialiser le mot de passe',
                    submitting: 'Réinitialisation…',
                    success_title: 'Mot de passe mis à jour',
                    success_description:
                        'Votre mot de passe a été réinitialisé. Connectez-vous avec votre nouveau mot de passe.',
                    invalid_title: 'Lien de réinitialisation invalide',
                    invalid_description:
                        'Ce lien de réinitialisation est invalide ou a expiré. Demandez un nouveau lien pour continuer.',
                    sign_in: 'Se connecter',
                },
                errors: {
                    rate_limit:
                        'Trop de requêtes. Veuillez patienter puis réessayer.',
                    server: 'Impossible de terminer cette requête. Réessayez.',
                },
            },
            errors: {
                first_name_required: 'Le prénom est obligatoire.',
                last_name_required: 'Le nom est obligatoire.',
                generic: 'Une erreur est survenue.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Style des références',
                inline: 'Références inline',
                standard: 'Références standard',
                show_inline: 'Afficher les références inline',
                show_standard: 'Afficher les références standard',
                hint: 'Choisissez comment les relations sont écrites dans le DBML exporté.',
            },
        },

        merge_wizard: {
            title: 'Fusionner',
            description: 'Source à comparer',
            source_label: 'Source',
            source_hint: 'Le format est détecté automatiquement.',
            choose_file: 'Importer un fichier',
            change_file_aria:
                'Fichier sélectionné : {{name}}. En choisir un autre.',
            analyzing: 'Détection de la source…',
            detection: {
                unsupported_description:
                    "Ce format n'est pas pris en charge pour la fusion.",
            },
            compare: 'Comparer',
            comparing: 'Comparaison…',
            cancel: 'Annuler',
            applying: 'Application…',
            applied: 'Fusion appliquée',
            unavailable:
                'La fusion est disponible pour les diagrammes enregistrés.',
            include_deletions: {
                label: 'Proposer les suppressions',
                description:
                    'Proposer de retirer du diagramme les éléments absents de la source comparée.',
                warning:
                    'Une source partielle peut proposer la suppression d’éléments qu’elle ne contient pas.',
                warning_info_aria:
                    'Informations sur les suppressions avec source partielle',
            },
            errors: {
                unable_to_detect: 'Impossible de reconnaître cette source.',
                unsupported_source: 'Cette source n’est pas prise en charge.',
                unsupported_file_extension:
                    'Ce type de fichier n’est pas pris en charge.',
                malformed_source: 'Cette source est illisible.',
                invalid_diagram_json:
                    "Le JSON de diagramme n'est pas valide. Vérifiez le fichier et réessayez.",
                malformed_archive: 'Cette archive est illisible.',
                unreadable_file: 'Impossible de lire le fichier sélectionné.',
                file_too_large: 'Ce fichier est trop volumineux.',
                malformed_diagram: 'Impossible de comparer cette source.',
                database_type_mismatch:
                    'Cette source ne correspond pas à la base du diagramme.',
                payload_too_large: 'La comparaison est trop volumineuse.',
                analysis_failed: 'La comparaison a échoué.',
                rate_limit: 'Trop de comparaisons. Réessayez dans un instant.',
                unauthenticated: 'Connectez-vous pour comparer.',
                forbidden: 'Vous ne pouvez pas comparer ce diagramme.',
                unexpected: 'La comparaison a échoué.',
                autosave_failed:
                    'Impossible d’enregistrer le diagramme avant la comparaison.',
                stale_comparison: 'Le diagramme a changé. Comparez à nouveau.',
                incomplete_selection:
                    'Cette comparaison n’est plus à jour. Comparez à nouveau.',
                project_unreadable: 'Impossible de lire ce projet.',
                invalid_resolution:
                    'Choisissez une option valide pour continuer.',
            },
            apply_errors: {
                malformed_diagram: 'Impossible d’appliquer la fusion.',
                database_type_mismatch:
                    'Cette source ne correspond pas à la base du diagramme.',
                payload_too_large: 'La fusion est trop volumineuse.',
                unsupported_source: 'Cette source n’est pas prise en charge.',
                analysis_failed: 'La fusion a échoué.',
                rate_limit:
                    'Trop de tentatives de fusion. Réessayez dans un instant.',
                unauthenticated: 'Connectez-vous pour fusionner.',
                forbidden: 'Vous ne pouvez pas fusionner ce diagramme.',
                unexpected: 'La fusion a échoué.',
            },
            preview: {
                canvas_aria: 'Aperçu du diagramme de fusion de schéma',
            },
            result: {
                summary: 'Vérifiez les modifications avant de fusionner.',
                change_legend_aria: 'Légende des icônes de modification',
                change_legend_title: 'Légendes',
                operation_detail_aria: 'Détails de la modification',
                changes: 'Modifications',
                preview: 'Aperçu',
                no_differences: 'Aucune différence trouvée',
                done: 'Terminer',
                views_not_compared:
                    'Ce format de source ne permet pas une comparaison fiable des vues.',
                analysis_error: 'Impossible d’examiner cette comparaison.',
                empty_section: 'Aucune modification',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} propriété modifiée',
                properties_changed_other: '{{count}} propriétés modifiées',
                merge_one: 'Fusionner {{count}} modification',
                merge_other: 'Fusionner {{count}} modifications',
                select_change: 'Sélectionner la modification : {{description}}',
                select_all_section:
                    'Sélectionner toutes les modifications ({{section}})',
                attribute_changed: '{{attribute}} modifié',
                empty_value: 'aucune',
                sections: {
                    table: 'Tables',
                    field: 'Champs',
                    relationship: 'Relations',
                    index: 'Index',
                    check: 'Contraintes CHECK',
                    view: 'Vues',
                },
                merge_disabled_empty:
                    'Sélectionnez au moins une modification à fusionner.',
                merge_disabled_conflict:
                    'Résolvez le conflit sélectionné avant de fusionner.',
                merge_disabled_conflicts_one:
                    '{{count}} conflit doit être résolu avant de pouvoir fusionner.',
                merge_disabled_conflicts_other:
                    '{{count}} conflits doivent être résolus avant de pouvoir fusionner.',
                section_conflict:
                    'Cette catégorie contient un conflit à résoudre.',
                pk_confirm_title: 'Confirmer le changement de clé primaire',
                pk_confirm_description:
                    'Cette fusion réduit une clé primaire composite et peut modifier les règles d’unicité de la table.',
                pk_confirm_tables: 'Tables concernées : {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'La contrainte CHECK existante est conservée car les suppressions sont désactivées. Sélectionnez cet ajout seulement s’il est indépendant.',
                    ambiguous_index_replacement:
                        'L’index existant est conservé car les suppressions sont désactivées. Sélectionnez cet ajout seulement s’il est indépendant.',
                    invalid_check:
                        'Cette expression CHECK est invalide et ne peut pas être appliquée.',
                    unresolved_check:
                        'Les colonnes utilisées par cette contrainte n’ont pas pu être déterminées.',
                    check_resource_limit:
                        'Cette expression CHECK est trop volumineuse pour être analysée et ne peut pas être appliquée.',
                    surviving_check_requires_deletion:
                        'Cette modification nécessite la suppression d’une contrainte CHECK.',
                    surviving_check_blocks_field_change:
                        'Cette modification est bloquée car une contrainte CHECK conservée ne peut pas être supprimée.',
                    unresolved_check_requires_deletion:
                        'Cette modification nécessite la suppression d’une contrainte CHECK non résolue.',
                    unresolved_check_blocks_field_change:
                        'Cette modification est bloquée car une contrainte CHECK non résolue ne peut pas être prouvée compatible.',
                    unresolved_check_conflicts_with_field_change:
                        'Cette opération est incompatible avec une autre modification sélectionnée.',
                    mutual_field_check:
                        'Ces nouvelles contraintes de champ dépendent l’une de l’autre et doivent toutes deux être sélectionnées.',
                    blocked_prerequisite:
                        'Cette modification dépend d’une opération bloquée.',
                    composite_primary_key_reduction:
                        'Cette modification réduit une clé primaire composite.',
                    composite_primary_key_change:
                        'Cette modification modifie une clé primaire composite.',
                    active_conflict:
                        'Cette opération est incompatible avec une autre modification sélectionnée.',
                    blocked: 'Cette opération ne peut pas être appliquée.',
                },
                change: {
                    add: 'Ajouter',
                    modify: 'Modifier',
                    rename: 'Renommer',
                    delete: 'Supprimer',
                },
                action_description: {
                    add: 'Ajouter {{label}}',
                    modify: 'Modifier {{label}}',
                    rename: 'Renommer {{from}} en {{to}}',
                    delete: 'Supprimer {{label}}',
                },
                entity: {
                    table: 'Table {{name}}',
                    view: 'Vue {{name}}',
                },
                cardinality: {
                    one: 'un',
                    many: 'plusieurs',
                },
                attributes: {
                    type: 'Type',
                    nullable: 'Null autorisé',
                    primaryKey: 'Clé primaire',
                    unique: 'Unique',
                    increment: 'Auto-incrément',
                    isArray: 'Tableau',
                    length: 'Longueur',
                    precision: 'Précision',
                    scale: 'Échelle',
                    default: 'Valeur par défaut',
                    comment: 'Commentaire',
                    check: 'Contrainte de vérification',
                    collation: 'Classement',
                    name: 'Nom',
                    onDelete: 'En cas de suppression',
                    onUpdate: 'En cas de mise à jour',
                    sourceCardinality: 'Cardinalité source',
                    targetCardinality: 'Cardinalité cible',
                    materialized: 'Matérialisée',
                    indexes: 'Index modifiés',
                    checks: 'Contraintes de vérification modifiées',
                    dependencies: 'Dépendances modifiées',
                    sourceFields: 'Colonnes source modifiées',
                    targetFields: 'Colonnes cible modifiées',
                },
            },
        },

        legal: {
            nav: {
                label: 'Informations légales',
                legal: 'Mentions légales',
                privacy: 'Politique de confidentialité',
                terms: 'Conditions générales d’utilisation',
                source: 'Code source',
                home: 'Accueil',
            },
            last_updated: 'Dernière mise à jour : {{date}}',
            pages: {
                legal_title: 'FoxalDB mentions légales',
                privacy_title: 'FoxalDB politique de confidentialité',
                terms_title: 'FoxalDB conditions d’utilisation',
            },
        },

        language_select: {
            change_language: 'Langue',
        },

        on: 'Activé',
        off: 'Désactivé',
    },
};

export const frMetadata: LanguageMetadata = {
    name: 'French (France)',
    nativeName: 'Français (France)',
    code: 'fr',
    countryCode: 'fr',
};
