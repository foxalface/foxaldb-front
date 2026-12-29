import type { LanguageMetadata } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/en';
import { djangoExportNoteMessages } from '../django-export-notes/en';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/en';

export const en = {
    translation: {
        validation: {
            required: 'Required',
            required_fields: 'Please complete the required fields.',
            invalid_fields: 'Some fields need your attention.',
            invalid_email: 'Enter a valid email address.',
            password_confirmation: 'Passwords do not match.',
            invalid: 'Check this field.',
            too_short: 'This is too short.',
            too_long: 'This is too long.',
            already_used: 'This is already in use.',
        },
        errors: {
            network: 'Network problem. Check your connection and try again.',
            forbidden: 'You do not have permission to do that.',
            not_found: 'We could not find that.',
            server: 'Something went wrong on our side. Try again.',
            too_many_requests: 'Too many requests. Please wait and try again.',
            unauthenticated: 'Sign in to continue.',
            session_expired: 'Your session has expired. Sign in again.',
            invalid_credentials: 'The email or password is incorrect.',
            generic: 'Something went wrong. Try again.',
        },
        toast: {
            close: 'Close',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Field types are not compatible',
            incompatible_fields_description:
                'Relationships can only be created between compatible field types',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML export failed',
            generate_failed_description: 'The DBML could not be generated.',
            empty_field_names:
                'Some fields had empty names in {{tables}} and were left out of the DBML export.',
        },
        editor_sidebar: {
            tables: 'Tables',
            tags: 'Tags',
            refs: 'Refs',
            dependencies: 'Dependencies',
            custom_types: 'Custom Types',
            conversations: 'Conversations',
            conversations_unread_aria:
                '{{count}} unread messages in conversations',
            visuals: 'Visuals',
            activities: 'Activity',
            share: 'Share',
            filters: 'Filters',
        },
        menu: {
            actions: {
                diagram: 'Diagram',
                new: 'New...',
                open: 'Open...',
                save: 'Save',
                import: 'Import',
                export: 'Export...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'Export SQL',
                export_as: 'Export as',
                merge: 'Merge...',
                delete_diagram: 'Delete',
            },
            edit: {
                edit: 'Edit',
                undo: 'Undo',
                redo: 'Redo',
                clear: 'Clear',
            },
            view: {
                view: 'View',
                show_sidebar: 'Show Sidebar',
                hide_sidebar: 'Hide Sidebar',
                hide_cardinality: 'Hide Cardinality',
                show_cardinality: 'Show Cardinality',
                hide_field_attributes: 'Hide Field Attributes',
                show_field_attributes: 'Show Field Attributes',
                zoom_on_scroll: 'Zoom on Scroll',
                show_views: 'Database Views',
                theme: 'Theme',
                show_dependencies: 'Show Dependencies',
                hide_dependencies: 'Hide Dependencies',
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'Help',
                docs_website: 'Docs',
                join_discord: 'Join us on Discord',
            },
        },

        delete_diagram_alert: {
            title: 'Delete Diagram',
            description:
                'This action cannot be undone. This will permanently delete the diagram.',
            description_online:
                'This diagram will be deleted and can be recovered for 90 days. After that, it will be permanently deleted.',
            cancel: 'Cancel',
            delete: 'Delete',
            delete_failed: 'Could not delete the diagram.',
        },

        diagram_save: {
            failed: 'Could not save your changes.',
            duplicate_tag_name: 'A tag with this name already exists.',
            duplicate_saved_filter_name:
                'A saved filter with this name already exists.',
            stale_saved_filter:
                'This saved filter was changed by someone else.',
            invalid_saved_filter: 'This saved filter is invalid.',
        },

        clear_diagram_alert: {
            title: 'Clear Diagram',
            description:
                'This action cannot be undone. This will permanently delete all the data in the diagram.',
            cancel: 'Cancel',
            clear: 'Clear',
        },

        diagram_access: {
            removed: {
                title: 'Access removed',
                description: 'You no longer have access to this diagram.',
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
            title: 'Auto Arrange Diagram',
            description:
                'This action will rearrange all tables in the diagram. Do you want to continue?',
            reorder: 'Auto Arrange',
            cancel: 'Cancel',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Copy failed',
                description: 'Clipboard not supported.',
            },
            failed: {
                title: 'Copy failed',
                description: 'Something went wrong. Please try again.',
            },
        },

        theme: {
            system: 'System',
            light: 'Light',
            dark: 'Dark',
        },

        zoom: {
            on: 'On',
            off: 'Off',
        },

        last_saved: 'Last saved',
        saved: 'Saved',
        loading_diagram: 'Loading diagram...',
        deselect_all: 'Deselect All',
        select_all: 'Select All',
        delete: 'Delete',
        clear: 'Clear',
        show_more: 'Show More',
        show_less: 'Show Less',
        copy_to_clipboard: 'Copy to Clipboard',
        copied: 'Copied!',

        tags: {
            title: 'Tags',
            assign: 'Assign tags',
            search: 'Search tags',
            no_results: 'No matching tags',
            create_tag: 'Create tag',
            open_tags_panel: 'Open tags panel',
            empty_state: {
                title: 'No tags',
                description:
                    'Tags label tables, views, fields, and relationships so you can filter the diagram.',
                search_description: 'Try another search term.',
            },
            create_dialog: {
                title: 'Create tag',
                description: 'Tag names must be unique across the diagram.',
                cancel: 'Cancel',
                confirm_create: 'Create',
                confirm_create_and_assign: 'Create and assign',
                create_options: 'More create options',
            },
        },
        side_panel: {
            view_all_options: 'View all Options...',
            search_placeholder: 'Search...',
            tags_section: {
                title: 'Tags',
                add_tag: 'Add tag',
                search: 'Search tags',
                collapse: 'Collapse All',
                clear: 'Clear Filter',
                no_results: 'No tags found matching your filter.',
                empty_state: {
                    title: 'No tags',
                    description:
                        'Tags label tables, views, fields, and relationships so you can filter the diagram.',
                },
                name_placeholder: 'Tag name',
                save_name: 'Save tag name',
                empty_name: 'Enter a tag name.',
                name_too_long: 'Tag names can be at most 255 characters.',
                duplicate_name: 'A tag with this name already exists.',
                actions: 'Tag actions',
                rename: 'Rename tag',
                delete: 'Delete tag',
                assignments: 'Assignments',
                assignment_count_one: '1 assignment',
                assignment_count_other: '{{count}} assignments',
                unused: 'Unused',
                no_assignments: 'No assignments',
                remove_assignment: 'Remove assignment from {{name}}',
                locate: 'Locate {{name}}',
                hidden: '{{name}} is hidden by the current filters.',
                groups: {
                    tables: 'Tables',
                    views: 'Views',
                    fields: 'Fields',
                    relationships: 'Relationships',
                },
                delete_dialog: {
                    title: 'Delete tag',
                    description:
                        'The tag "{{name}}" will be deleted, along with {{count}} assignments. Filters that use this tag may change. Tables, views, fields, and relationships are not deleted.',
                    confirm: 'Delete tag',
                    cancel: 'Cancel',
                },
            },
            filters_section: {
                title: 'Filters',
                match_label: 'Match',
                match: {
                    any: 'Any',
                    all: 'All',
                    none: 'None',
                    any_hint: 'At least one selected tag',
                    all_hint: 'Every selected tag',
                    none_hint: 'None of the selected tags',
                },
                summary: {
                    no_constraint: 'No tag constraint',
                    selected: '{{count}} selected',
                },
                clear: 'Clear',
                empty: 'No tags on this diagram',
                tabs: {
                    schemas: 'Schemas',
                },
                areas: {
                    no_constraint: 'No area constraint',
                    empty: 'No areas on this diagram',
                    color: 'Area color',
                },
                schemas: {
                    no_constraint: 'No schema constraint',
                    empty: 'No schemas on this diagram',
                },
                query: {
                    empty: 'No conditions',
                    empty_state: {
                        title: 'No filters',
                        description:
                            'Add a condition or a group to get started',
                        add_condition: 'Add condition',
                        add_group: 'Add group',
                    },
                    add: 'Add',
                    add_condition: 'Condition',
                    add_group: 'Group',
                    delete_all: 'Delete all',
                    delete_condition: 'Delete condition',
                    delete_group: 'Delete group',
                    remove: 'Remove',
                    status_active: 'Active condition',
                    status_incomplete: 'Incomplete condition not applied',
                    collapse_group: 'Collapse group',
                    expand_group: 'Expand group',
                    group_incomplete_warning:
                        'This group contains incomplete conditions',
                    group_operator: 'Group operator',
                    views_hidden:
                        'Views are hidden by the View menu. This filter can still target views, but they stay off the canvas until Database Views is turned on.',
                    too_complex:
                        'This filter is too complex. Simplify it before it can be applied.',
                    target: {
                        label: 'Target',
                        table: 'Table',
                        field: 'Field',
                        relationship: 'Relationship',
                        view: 'View',
                    },
                    property: {
                        label: 'Property',
                        tag: 'Tag',
                        area: 'Area',
                        schema: 'Schema',
                        name: 'Name',
                    },
                    operator: {
                        label: 'Operator',
                        is_any_of: 'is any of',
                        is_all_of: 'is all of',
                        is_none_of: 'is none of',
                        contains: 'contains',
                        does_not_contain: 'does not contain',
                        starts_with: 'starts with',
                        ends_with: 'ends with',
                        is: 'is',
                        is_not: 'is not',
                    },
                    operator_group: {
                        and: 'AND',
                        or: 'OR',
                    },
                    value: {
                        label: 'Value',
                        tags: 'Tags',
                        areas: 'Areas',
                        schemas: 'Schemas',
                        name_placeholder: 'Name',
                        select: 'Select',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Choose values',
                        selected: '{{count}} selected',
                        empty_options: 'Nothing to choose',
                    },
                },
                saved: {
                    tab_editor: 'Editor',
                    tab_saved: 'Saved',
                    custom_filter: 'Custom filter',
                    save: 'Save',
                    save_as: 'Save as',
                    save_menu: 'More save actions',
                    saved_state: 'Saved',
                    unsaved_changes: 'Unsaved changes',
                    invalid: 'Invalid filter',
                    invalid_tooltip:
                        'This saved filter references something that no longer exists.',
                    missing_reference:
                        'This condition references something that no longer exists.',
                    definition_changed: 'The shared saved filter has changed.',
                    detached:
                        'This saved filter was deleted. Save it as a new filter.',
                    reload: 'Reload',
                    search_placeholder: 'Search filters...',
                    empty_title: 'No saved filters',
                    empty_description:
                        'Save a filter to reuse it on this diagram.',
                    no_results: 'No saved filters match this search.',
                    clear_search: 'Clear',
                    active: 'Active filter',
                    actions: 'Actions for {{name}}',
                    duplicate: 'Duplicate',
                    delete: 'Delete',
                    delete_title: 'Delete saved filter',
                    delete_description:
                        'The saved filter "{{name}}" will be deleted.',
                    cancel: 'Cancel',
                    name_label: 'Filter name',
                    name_description: 'Choose a name for this saved filter.',
                    create_title: 'Save filter',
                    save_as_title: 'Save as',
                    empty_name: 'Enter a name.',
                    duplicate_name:
                        'A saved filter with this name already exists.',
                    name_too_long: 'Use 255 characters or fewer.',
                    unsaved_title: 'Unsaved changes',
                    unsaved_description:
                        'The current filter has changes that have not been saved.',
                    unsaved_confirm: 'Continue',
                    unsaved_cancel: 'Cancel',
                },
            },
            tables_section: {
                tables: 'Tables',
                add_table: 'Add Table',
                add_view: 'Add View',
                filter: 'Filter',
                collapse: 'Collapse All',
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'Fields',
                    nullable: 'Nullable?',
                    primary_key: 'Primary Key',
                    indexes: 'Indexes',
                    check_constraints: 'Check Constraints',
                    comments: 'Comments',
                    no_comments: 'No comments',
                    add_field: 'Add Field',
                    add_index: 'Add Index',
                    add_check: 'Add Check',
                    index_select_fields: 'Select fields',
                    no_types_found: 'No types found',
                    field_name: 'Name',
                    field_type: 'Type',
                    field_actions: {
                        menu_title: 'Field options',
                        attributes: 'Attributes',
                        title: 'Field Attributes',
                        open_discussion: 'Open conversation',
                        unique: 'Unique',
                        auto_increment: 'Auto Increment',
                        character_length: 'Max Length',
                        precision: 'Precision',
                        scale: 'Scale',
                        comments: 'Comments',
                        no_comments: 'No comments',
                        default_value: 'Default Value',
                        no_default: 'No default',
                        delete_field: 'Delete Field',
                    },
                    index_actions: {
                        title: 'Index Attributes',
                        name: 'Name',
                        unique: 'Unique',
                        index_type: 'Index Type',
                        delete_index: 'Delete Index',
                    },
                    check_constraint_actions: {
                        title: 'Check Constraint',
                        expression: 'Expression',
                        delete: 'Delete Check Constraint',
                    },
                    table_actions: {
                        title: 'Table Actions',
                        open_discussion: 'Open conversation',
                        change_schema: 'Change Schema',
                        add_field: 'Add Field',
                        add_index: 'Add Index',
                        duplicate_table: 'Duplicate Table',
                        delete_table: 'Delete Table',
                    },
                },
                empty_state: {
                    title: 'No tables',
                    description: 'Create a table to get started',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Filter',
                clear: 'Clear Filter',
                no_results: 'No refs found matching your filter.',
                collapse: 'Collapse All',
                add_relationship: 'Add Relationship',
                relationships: 'Relationships',
                dependencies: 'Dependencies',
                relationship: {
                    relationship: 'Relationship',
                    primary: 'Primary Table',
                    foreign: 'Related Table',
                    cardinality: 'Cardinality',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Delete',
                    switch_tables: 'Switch Tables',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Actions',
                        open_discussion: 'Open conversation',
                        delete_relationship: 'Delete',
                    },
                },
                dependency: {
                    dependency: 'Dependency',
                    table: 'Table',
                    dependent_table: 'Dependent View',
                    delete_dependency: 'Delete',
                    dependency_actions: {
                        title: 'Actions',
                        delete_dependency: 'Delete',
                    },
                },
                empty_state: {
                    title: 'No relationships',
                    description: 'Create a relationship to get started',
                },
            },

            areas_section: {
                areas: 'Areas',
                add_area: 'Add Area',
                filter: 'Filter',
                clear: 'Clear Filter',
                no_results: 'No areas found matching your filter.',

                area: {
                    area_actions: {
                        title: 'Area Actions',
                        edit_name: 'Edit Name',
                        delete_area: 'Delete Area',
                    },
                },
                empty_state: {
                    title: 'No areas',
                    description: 'Create an area to get started',
                },
            },

            visuals_section: {
                visuals: 'Visuals',
                tabs: {
                    areas: 'Areas',
                    notes: 'Notes',
                },
            },

            notes_section: {
                filter: 'Filter',
                add_note: 'Add Note',
                no_results: 'No notes found',
                clear: 'Clear Filter',
                empty_state: {
                    title: 'No Notes',
                    description:
                        'Create a note to add text annotations on the canvas',
                },
                note: {
                    empty_note: 'Empty note',
                    note_actions: {
                        title: 'Note Actions',
                        edit_content: 'Edit Content',
                        delete_note: 'Delete Note',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Custom Types',
                filter: 'Filter',
                clear: 'Clear Filter',
                no_results: 'No custom types found matching your filter.',
                new_type: 'New Type',
                empty_state: {
                    title: 'No custom types',
                    description:
                        'Custom types will appear here when they are available in your database',
                },
                custom_type: {
                    kind: 'Kind',
                    enum_values: 'Enum Values',
                    composite_fields: 'Fields',
                    no_fields: 'No fields defined',
                    no_values: 'No enum values defined',
                    field_name_placeholder: 'Field name',
                    field_type_placeholder: 'Select type',
                    add_field: 'Add Field',
                    no_fields_tooltip: 'No fields defined for this custom type',
                    custom_type_actions: {
                        title: 'Actions',
                        highlight_fields: 'Highlight Fields',
                        clear_field_highlight: 'Clear Highlight',
                        delete_custom_type: 'Delete',
                    },
                    delete_custom_type: 'Delete Type',
                },
            },
            conversations_section: {
                title: 'Conversations',
                tabs_label: 'Conversation lists',
                tabs: {
                    active: 'Active',
                    archives: 'Archived',
                },
                loading: 'Loading conversations…',
                filter: 'Filter',
                clear: 'Clear Filter',
                no_results_title: 'No results',
                no_results_description:
                    'No conversations found matching your filter.',
                type_filter: {
                    trigger: 'Type',
                    label: 'Filter by type',
                    trigger_aria: 'Filter by conversation type',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'Retry',
                dismiss: 'Dismiss',
                read_only: 'Read-only',
                deleted_user: 'Deleted user',
                unread: {
                    badge_aria: '{{count}} unread messages',
                },
                inactive: {
                    title: 'Conversations unavailable',
                    description:
                        'Conversations are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'No conversation',
                    active_description: 'Create a conversation to get started',
                    archives_title: 'No archived conversations',
                    archives_description:
                        'Archived conversations will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load conversations',
                    load_description:
                        'Something went wrong while loading conversations. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'Open conversation',
                    start: 'Start conversation',
                    pending: 'Starting conversation…',
                    diagram_name: 'Diagram',
                    open_aria: 'Open conversation for {{name}}',
                    start_aria: 'Start conversation for {{name}}',
                    open_tooltip: 'Open conversation for {{name}}',
                    start_tooltip: 'Start conversation for {{name}}',
                    pending_tooltip: 'Starting conversation for {{name}}…',
                    action_tooltip: 'Conversation',
                    unavailable_description:
                        'You cannot start conversations on this diagram.',
                    errors: {
                        validation:
                            'This target is not valid for a conversation.',
                        forbidden:
                            'You do not have permission to start this conversation.',
                        not_found:
                            'This target is no longer available on the diagram.',
                        conflict:
                            'This conversation could not be started right now. Please try again.',
                        generic:
                            'Could not open this conversation. Please try again.',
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
                    message_count: '{{count}} messages',
                    no_messages: 'No messages yet',
                    last_activity: 'Last activity',
                    open_aria: 'Open conversation for {{target}}',
                    focus_target_aria: 'Show {{target}} on diagram',
                    author_tooltip: 'Last message by {{name}}',
                    author_missing_tooltip: 'No author information',
                    actions: {
                        menu_aria: 'Conversation options',
                        open: 'Open',
                        delete: 'Delete',
                    },
                    delete_dialog: {
                        title: 'Delete conversation?',
                        description:
                            'This will permanently delete this conversation and all of its messages.',
                        cancel: 'Cancel',
                        confirm: 'Delete',
                        deleting: 'Deleting…',
                        errors: {
                            delete_failed:
                                'Could not delete this conversation. Please try again.',
                            forbidden:
                                'You do not have permission to delete this conversation.',
                            not_found:
                                'This conversation is no longer available.',
                        },
                    },
                },
                detail: {
                    back: 'Back',
                    back_aria: 'Back to conversation list',
                    loading: 'Loading messages…',
                    loading_more: 'Loading older messages…',
                    load_older: 'Load older messages',
                    new_messages_badge_one: '1 new message',
                    new_messages_badge_other: '{{count}} new messages',
                    new_messages_badge_label_one: 'new message',
                    new_messages_badge_label_other: 'new messages',
                    new_messages_badge_aria_one: 'Scroll to 1 new message',
                    new_messages_badge_aria_other:
                        'Scroll to {{count}} new messages',
                    empty: {
                        title: 'No messages',
                        description:
                            'This conversation does not have any messages.',
                    },
                    errors: {
                        load_title: 'Could not load messages',
                        load_description:
                            'Something went wrong while loading messages. Please try again.',
                    },
                    archive_banner: {
                        title: 'Archived conversation',
                        description:
                            'This conversation is read-only. Messages cannot be added, edited, or deleted.',
                    },
                    metadata: {
                        status_label: 'Status',
                        status_active: 'Active',
                        status_archived: 'Archived',
                        message_count_label: 'Message count',
                        message_count: '{{count}} messages',
                    },
                    message: {
                        edited: '(edited)',
                        edited_aria: 'Message was edited',
                        day_separator: {
                            today: 'Today',
                            yesterday: 'Yesterday',
                        },
                        actions: {
                            title: 'Message actions',
                            edit: 'Edit',
                            delete: 'Delete',
                        },
                        reactions: {
                            add_aria: 'Add reaction',
                            add_tooltip: 'Add reaction',
                            picker_loading: 'Loading emoji picker…',
                            picker_aria_label: 'Emoji picker',
                            picker_search_placeholder: 'Search emoji…',
                            picker_empty: 'No emoji found.',
                            chip_aria: '{{emoji}} reaction, {{count}}',
                            preview_and_others_one: 'and {{count}} other',
                            preview_and_others_other: 'and {{count}} others',
                            errors: {
                                generic:
                                    'Could not update the reaction. Please try again.',
                                forbidden:
                                    'You are not allowed to react to this message.',
                                archived:
                                    'This conversation is archived and reactions are read-only.',
                                not_found:
                                    'This message is no longer available.',
                                invalid_emoji: 'This emoji is not valid.',
                            },
                        },
                    },
                    composer: {
                        label: 'Message',
                        placeholder: 'Write a message…',
                        submit: 'Send',
                        submitting: 'Sending…',
                        form_aria_label: 'New conversation message',
                        keyboard_hint:
                            'Press Enter to send. Shift+Enter adds a new line.',
                        counter_aria_label:
                            '{{count}} of {{max}} characters used',
                        errors: {
                            empty: 'Enter a message to send.',
                            too_long: 'Messages cannot exceed 2000 characters.',
                            create_failed:
                                'Could not send the message. Please try again.',
                        },
                    },
                    edit: {
                        label: 'Message',
                        form_aria_label: 'Edit conversation message',
                        save: 'Save',
                        saving: 'Saving…',
                        cancel: 'Cancel',
                        counter_aria_label:
                            '{{count}} of {{max}} characters used',
                        errors: {
                            empty: 'Enter a message to save.',
                            too_long: 'Messages cannot exceed 2000 characters.',
                            update_failed:
                                'Could not update the message. Please try again.',
                        },
                    },
                    delete_dialog: {
                        title: 'Delete message',
                        description:
                            'Are you sure you want to delete this message? This action cannot be undone.',
                        cancel: 'Cancel',
                        confirm: 'Delete',
                        deleting: 'Deleting…',
                        errors: {
                            delete_failed:
                                'Unable to delete this message. Please try again.',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'You do not have permission to change this message.',
                        archived:
                            'This conversation is archived and read-only.',
                        not_found:
                            'This conversation or message is no longer available.',
                    },
                },
                targets: {
                    diagram: 'Diagram',
                    table: 'Table',
                    field: 'Field',
                    relationship: 'Relationship',
                    unknown: 'Conversation',
                },
                target_labels: {
                    diagram: 'Diagram',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Deleted table',
                    missing_field: 'Deleted field',
                    missing_relationship: 'Deleted relationship',
                    unknown: 'Conversation',
                },
            },
            activities_section: {
                title: 'Activity',
                filter: 'Filter',
                clear: 'Clear Filter',
                no_results: 'No activity found matching your filter.',
                loading: 'Loading activity…',
                retry: 'Retry',
                type_filter: {
                    trigger: 'Type',
                    label: 'Filter by type',
                    trigger_aria: 'Filter by activity type',
                },
                types: {
                    diagram: 'Diagram',
                    table: 'Table',
                    field: 'Field',
                    relationship: 'Relationship',
                    note: 'Note',
                    area: 'Area',
                    dependency: 'Dependency',
                },
                you: 'You',
                unknown_user: 'Someone',
                empty_state: {
                    title: 'No activity yet',
                    description: 'Start editing to see recent changes.',
                },
                errors: {
                    load_failed: 'Could not load activity.',
                },
                actions: {
                    add_tables: '{{user}} added table {{table}}',
                    remove_tables: '{{user}} removed a table',
                    add_field: '{{user}} added field {{field}}',
                    remove_field: '{{user}} removed a field',
                    update_field: '{{user}} updated field {{field}}',
                    add_relationships: '{{user}} added a relationship',
                    remove_relationships: '{{user}} removed a relationship',
                    update_relationship: '{{user}} updated a relationship',
                    add_notes: '{{user}} added a note',
                    remove_notes: '{{user}} removed a note',
                    add_areas: '{{user}} added an area',
                    remove_areas: '{{user}} removed an area',
                    add_dependencies: '{{user}} added a dependency',
                    remove_dependencies: '{{user}} removed a dependency',
                    fallback: '{{user}} updated the diagram',
                },
            },
            share_section: {
                title: 'Share',
                tabs_label: 'Share options',
                tabs: {
                    collaborators: 'Collaborators',
                    public_link: 'Public link',
                },
                collaborators: {
                    description:
                        'Existing FoxalDB users get access immediately. Otherwise, an invitation is created for the email address.',
                    filter: 'Filter',
                    clear: 'Clear filter',
                    no_results_title: 'No results',
                    no_results_description:
                        'No collaborators found matching your filter.',
                    role_filter: {
                        trigger: 'Role',
                        label: 'Filter by role',
                        trigger_aria: 'Filter by collaborator role',
                    },
                },
                public_link: {
                    title: 'Public link',
                    description:
                        'Share a read-only snapshot of your diagram with anyone who has the link.',
                    coming_soon: 'Coming soon.',
                },
                loading: 'Loading collaborators…',
                retry: 'Retry',
                errors: {
                    load_failed: 'Could not load collaborators.',
                },
                member_actions: {
                    title: 'Collaborator actions',
                    trigger_aria: 'Collaborator actions',
                    role: 'Role',
                    remove: 'Remove collaborator',
                },
            },
        },

        toolbar: {
            zoom_in: 'Zoom In',
            zoom_out: 'Zoom Out',
            save: 'Save',
            show_all: 'Show All',
            undo: 'Undo',
            redo: 'Redo',
            reorder_diagram: 'Auto Arrange Diagram',
            highlight_overlapping_tables: 'Highlight Overlapping Tables',
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Choose your DBMS',
                description: 'Select the database system for your new diagram.',
                search_placeholder: 'Search database systems...',
                search_no_results: 'No database systems match your search.',
                clear_search: 'Clear search',
                primary_group: 'Primary databases',
                other_group: 'Other databases',
            },

            destination: {
                aria_label: 'Where to save the new diagram',
            },

            choose_creation_destination: {
                title: 'Where should this diagram be saved?',
                description:
                    'Choose whether to keep it on this device only or sync it to your FoxalDB account.',
                device_description:
                    'Stored in this browser only. Best for quick drafts offline.',
                online_description:
                    'Saved to your account and available when you sign in on other devices.',
                remember_choice: 'Remember my choice for next time',
                back: 'Back',
                create: 'Create diagram',
                save_preference_error_title: 'Preference not saved',
                save_preference_error_description:
                    'Your diagram was created, but we could not save the default destination. You can change this in Settings.',
            },

            choose_intent: {
                title: 'What would you like to do?',
                description: 'Create a new diagram for {{database}}.',
                create_empty: 'Create an empty diagram',
                create_empty_description:
                    'Start from scratch with tables you add yourself.',
                import: 'Import',
                import_description:
                    'From a file, pasted text, or your database.',
                back: 'Back',
            },

            choose_import_method: {
                title: 'How do you want to import?',
                description: 'Choose a source for your {{database}} diagram.',
                from_file: 'File or pasted text',
                from_file_description:
                    'SQL, DBML, JSON, or project archive (.zip).',
                from_database: 'Existing database',
                from_database_description:
                    'Run a query in your database and paste the result.',
                back: 'Back',
            },

            import_from_database: {
                title: 'Import from an existing database',
                description:
                    "Use this when you don't have a SQL or DBML schema file. Run the query in your database, then paste the result below.",
                database_edition: 'Database edition',
                edition_regular: 'Regular',
                run_query: 'Run this query in your database',
                client_sql: 'SQL',
                paste_result: 'Paste the result',
                paste_result_placeholder: 'Paste the query result here…',
                check_result: 'Check result',
                valid_result: 'Result looks valid.',
                invalid_result:
                    'The result could not be validated. Check the content and try again.',
                truncated_result:
                    'The result may be truncated. Adjust your SQL client settings and run the query again.',
                waiting_for_result: 'Paste the query result to continue.',
                unsupported_database:
                    'Schema extraction is not available for this database type.',
                import_failed:
                    'The database schema could not be imported. Check the result and try again.',
                back: 'Back',
                import: 'Import',
            },

            import_schema: {
                title: 'Paste your schema',
                textarea_label: 'Schema content',
                source_placeholder: 'Paste SQL, DBML, or JSON, or drop a file…',
                auto_detect_hint: "We'll detect the format automatically.",
                or_divider: 'OR',
                choose_file: 'Choose a file',
                choose_file_or_project: 'Choose a file or project',
                supported_formats_hint:
                    'Supported: SQL, DBML, JSON, project archive (.zip)',
                privacy_info: {
                    link_label: 'More information…',
                    title: 'Privacy and supported formats',
                    intro_import:
                        'Before you choose a file, here is how FoxalDB handles your data during import.',
                    intro_merge:
                        'Before you choose a file, here is how FoxalDB handles your data for merge. Project archives stay on your device; only the prepared schema is sent for comparison.',
                    highlights: {
                        no_execution:
                            'Imports use static analysis only — your code is never executed.',
                        no_full_upload:
                            'Full project archives are never uploaded to the server.',
                        filtered_files:
                            'Only schema-relevant files are kept; .env, vendor/, node_modules/, and tests/ are excluded.',
                    },
                    simple_formats_title: 'SQL, DBML, and JSON',
                    simple_formats_description:
                        'Processed entirely in your browser. Maximum file size: {{sizeMb}} MB.',
                    project_archives_title: 'Project archives (.zip)',
                    project_archives_description:
                        'The archive is opened locally and only schema-relevant files are extracted. Maximum archive size: {{sizeMb}} MB.',
                    excluded_paths:
                        'Never included: .env, vendor/, node_modules/, tests/, and other unrelated source files.',
                    table: {
                        framework: 'Framework',
                        files: 'Files analyzed',
                        processing: 'Processing',
                        processing_local: 'Browser only',
                        processing_remote: 'Server (sign-in required)',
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
                    back: 'Back',
                },
                change_file_aria: 'Change file, currently {{name}}',
                selected_file: 'Selected file: {{name}}',
                back: 'Back',
                import: 'Import',
                mismatch: {
                    title: 'This schema looks like {{detected}}, but you selected {{selected}}.',
                    description:
                        'Switch to the detected database type or go back to choose a different one.',
                    switch: 'Switch to {{database}}',
                    go_back: 'Go back',
                },
                ambiguous: {
                    title: 'Choose the source DBMS',
                    multiple_dbms_title: 'Multiple DBMS detected',
                    confidence_explanation:
                        'Percentages indicate the dialect match score for each DBMS.',
                    selection_help_percentages:
                        'Percentages indicate the SQL dialect match score for each DBMS.',
                    selection_help_recommended:
                        'The star marks the recommended DBMS.',
                    selection_help_aria:
                        'Help about percentages and recommendation',
                    description:
                        'We could not identify the SQL dialect automatically. Confirm which DBMS this schema came from.',
                    choose_source: 'Choose source DBMS',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% confidence, automatically detected)',
                    recommended_tooltip: 'Recommended DBMS',
                    recommended_aria: '{{database}}, recommended DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS mismatch',
                        mismatch_description:
                            'The file indicates {{detected}}, but you selected {{selected}}.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'Select which option to apply for this import.',
                        selection_help_percentages:
                            'Percentages indicate the match score for each DBMS.',
                        selection_help_recommended:
                            'The star marks the DBMS from the diagram file.',
                        selection_help_aria:
                            'Help about percentages and recommendation',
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
                    dialect: '{{database}} detected',
                    dbml: 'DBML detected',
                    metadata_json: 'Metadata JSON detected',
                    diagram_json: 'Diagram JSON detected',
                    invalid_diagram_json: 'Invalid diagram JSON',
                    sql_ambiguous_title: 'SQL detected',
                    sql_ambiguous_description:
                        'The DBMS could not be identified automatically.',
                    unsupported: 'Unsupported format',
                    clickhouse_unsupported: 'ClickHouse SQL detected',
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
                    analyzing_project: 'Analyzing project archive…',
                    detected: '{{framework}} project detected',
                    migrations_found_one: '{{count}} migration found',
                    migrations_found_other: '{{count}} migrations found',
                    schema_files_found_one: '{{count}} schema file found',
                    schema_files_found_other: '{{count}} schema files found',
                    model_snapshots_found_one: '{{count}} model snapshot found',
                    model_snapshots_found_other:
                        '{{count}} model snapshots found',
                    sql_migrations_found_one: '{{count}} SQL migration found',
                    sql_migrations_found_other:
                        '{{count}} SQL migrations found',
                    migrations_button_one: '{{count}} migration',
                    migrations_button_other: '{{count}} migrations',
                    schema_files_button_one: '{{count}} schema file',
                    schema_files_button_other: '{{count}} schema files',
                    model_snapshots_button_one: '{{count}} model snapshot',
                    model_snapshots_button_other: '{{count}} model snapshots',
                    sql_migrations_button_one: '{{count}} migration',
                    sql_migrations_button_other: '{{count}} migrations',
                    multiple_projects_title:
                        'Multiple database schemas detected',
                    multiple_projects_description:
                        'This archive contains more than one supported database project. Choose which one to import.',
                    multiple_database_groups_title:
                        'Several database schemas detected',
                    multiple_database_groups_description:
                        'This project contains multiple database schemas. Choose which one to import.',
                    choose_database_group: 'Choose database schema',
                    group_recommended_aria: '{{label}} recommended',
                    group_recommended_tooltip: 'Recommended schema',
                    choose_project: 'Choose project',
                    unsupported_project: 'Unsupported project archive',
                    unsupported_project_description:
                        'We could not find a supported Laravel, Prisma, Drizzle, Rails, Entity Framework Core, or Django database project in this archive.',
                    project_root: 'Project root: {{path}}',
                    sign_in_to_import_framework:
                        'Sign in to import {{framework}} projects when import becomes available.',
                    remote_processing_notice:
                        'When import is available, only schema-relevant files from this project will be processed.',
                    remote_processing_scope:
                        'The full archive and unrelated source files are never uploaded.',
                    remote_processing_security:
                        'Analysis is static and does not execute uploaded code.',
                },
                errors: {
                    unreadable_file: 'Could not read the selected file.',
                    malformed_json: 'The JSON content could not be parsed.',
                    unsupported:
                        'This format is not supported for schema import.',
                    diagram_json:
                        'Diagram JSON can be imported from the diagram file option instead.',
                    clickhouse_unsupported:
                        'SQL DDL import is not supported for ClickHouse. Use DBML or import from an existing database instead.',
                    file_too_large: 'The selected file is larger than 5 MB.',
                    archive_too_large:
                        'The selected project archive is larger than 50 MB.',
                    archive_invalid:
                        'The selected file is not a valid project archive.',
                    unsupported_file_extension:
                        'Only .sql, .dbml, .json, and .zip project archives are supported.',
                    import_failed:
                        'The schema could not be imported. Check the content and try again.',
                    invalid_diagram_json:
                        'The diagram JSON is invalid. Check the file and try again.',
                    invalid_diagram_json_hint: 'Check the file and try again.',
                    project_import: {
                        unauthenticated:
                            'Sign in to import this project framework.',
                        parser_unavailable:
                            'This project framework cannot be imported right now. Try again later.',
                        unsafe_path:
                            'A file path in this project bundle is not allowed.',
                        duplicate_path:
                            'This project bundle contains duplicate file paths.',
                        disallowed_file:
                            'This project bundle includes a file that is not allowed for the selected framework.',
                        missing_evidence:
                            'This project bundle does not include enough schema files for the selected framework.',
                        bundle_too_many_files:
                            'This project bundle contains too many files.',
                        bundle_file_too_large:
                            'A file in this project bundle is too large.',
                        bundle_total_too_large:
                            'This project bundle is too large overall.',
                        parse_failed:
                            'The project schema could not be parsed. Check the archive and try again.',
                        network_failure:
                            'The project import request could not be completed. Check your connection and try again.',
                        remote_failure:
                            'The project import service returned an unexpected error. Try again later.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS Instructions',
                    title: 'Instructions',
                    step_1: 'Go to Tools > Options > Query Results > SQL Server.',
                    step_2: 'If you\'re using "Results to Grid," change the Maximum Characters Retrieved for Non-XML data (set to 9999999).',
                },
            },

            cancel: 'Cancel',
            back: 'Back',
            empty_diagram: 'Empty database',
            continue: 'Continue',
            import: 'Import',
        },

        share_diagram_dialog: {
            title: 'Share diagram',
            description:
                'Existing FoxalDB users get access immediately. Otherwise, an invitation is created for the email address.',
            share_button: 'Share',
            empty_members: 'No collaborators yet.',
            remove: 'Remove',
            roles: {
                owner: 'Owner',
                editor: 'Editor',
                viewer: 'Viewer',
            },
            add_member: {
                title: 'Add collaborator',
                email_label: 'Email',
                email_placeholder: 'Email address',
                add: 'Add',
                adding: 'Adding...',
                cancel: 'Cancel',
                success: 'Sharing updated.',
                helper: 'Existing FoxalDB users get access immediately. Otherwise, we will create an invitation for this email address. Roles can be changed from the sharing panel.',
            },
            invitations: {
                heading: 'Pending invitations',
                pending: 'Pending',
                expired: 'Expired',
                expires: 'Expires {{date}}',
                resend: 'Resend',
                resending: 'Resending…',
                renewed: 'Invitation renewed.',
                revoke: 'Revoke invitation',
                role_failed: 'Could not update the invitation role.',
                resend_failed: 'Could not renew the invitation.',
                resend_limited: 'Please wait before resending this invitation.',
                revoke_failed: 'Could not revoke the invitation.',
                load_failed: 'Could not load invitations.',
            },
            errors: {
                load_failed: 'Could not load collaborators.',
                add_failed: 'Could not add collaborator.',
                role_failed: 'Could not update the collaborator role.',
                remove_failed: 'Could not remove the collaborator.',
            },
        },

        diagram_invitation: {
            title: 'Diagram invitation',
            loading: 'Loading invitation...',
            invited_by: 'Invited by',
            diagram: 'Diagram',
            role: 'Role',
            sent_to: 'Sent to',
            expires: 'Expires',
            create_account: 'Create account',
            sign_in: 'Sign in',
            back: 'Back',
            wrong_account:
                'This invitation was sent to {{invitedEmail}}. You are currently signed in as {{currentEmail}}.',
            switch_account: 'Sign out and switch account',
            accept: 'Accept invitation',
            accepting: 'Accepting...',
            accepted: 'This invitation has already been accepted.',
            open_diagram: 'Open diagram',
            expired: 'This invitation has expired.',
            revoked: 'This invitation has been revoked.',
            invalid: 'This invitation link is not valid.',
            retry: 'Try again',
            generic_error: 'Something went wrong. Please try again.',
        },

        diagram_role: {
            owner: 'Owner',
            editor: 'Editor',
            viewer: 'Viewer',
        },

        editor_role: {
            view_only: 'View only',
        },

        open_diagram_dialog: {
            title: 'Open diagram',
            description: 'Select a diagram to open from the list below.',
            tabs: {
                device: 'On this device',
                online: 'Online',
            },
            local_storage_indicator: {
                description: 'This diagram is stored only in this browser.',
            },
            empty: {
                device: 'No diagrams on this device.',
                online: 'No online diagrams.',
                online_role_filter: 'No online diagrams for this role.',
            },
            role_filter: {
                all: 'All roles',
                popover_title: 'Filter by role',
                filter_button_aria: 'Open role filter',
                clear: 'Clear filter',
            },
            guest_online_disabled: 'Sign in to access your online diagrams.',
            table_columns: {
                database: 'Database',
                name: 'Diagram',
                role: 'Role',
                created_at: 'Created',
                last_modified: 'Modified',
                tables_count: 'Tables',
                actions: 'Actions',
            },
            cancel: 'Cancel',
            open: 'Open',
            new_diagram: 'New diagram',
            put_online: {
                label: 'Put online',
                copy: 'Copy',
                move: 'Move',
                sign_in_required: 'Sign in to put this diagram online',
            },
            errors: {
                put_online_failed: 'Could not put the diagram online.',
                duplicate_failed: 'Could not duplicate the diagram.',
                copy_to_device_failed:
                    'Could not copy the diagram to this device.',
            },
            diagram_actions: {
                open: 'Open',
                duplicate: 'Duplicate',
                copy_to_device: 'Copy to this device',
                delete: 'Delete',
            },
        },

        export_wizard: {
            filter: {
                back: 'Back',
                mode: {
                    none: 'No filter',
                    current: 'Current filter',
                    custom: 'Custom filter',
                    saved: 'Saved filter',
                },
                trigger: {
                    none: 'Export filter',
                    current: 'Current editor filter',
                    custom: 'Custom export filter',
                    saved: 'Saved filter: {{name}}',
                    saved_missing: 'Saved filter unavailable',
                },
                custom: {
                    use_draft: 'Use this custom filter',
                },
                saved: {
                    search_placeholder: 'Search filters…',
                    search_aria: 'Search saved filters',
                    empty: 'No saved filters yet.',
                    invalid: 'This saved filter is invalid for this diagram.',
                },
                block: {
                    custom_inactive:
                        'Add a complete condition or choose another filter mode.',
                    current_inactive:
                        'The editor filter is empty. Choose another export filter.',
                    saved_missing: 'This saved filter is no longer available.',
                    saved_invalid: 'This saved filter cannot be applied.',
                    too_complex: 'This filter is too complex to export.',
                    invalid_references:
                        'This filter references missing diagram items.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} CHECK constraint excluded from this export',
                    trigger_aria_other:
                        '{{count}} CHECK constraints excluded from this export',
                },
                tooltip: {
                    title_one: '{{count}} CHECK constraint excluded',
                    title_other: '{{count}} CHECK constraints excluded',
                    excluded_field_one:
                        'This constraint uses a field excluded by the filter.',
                    excluded_field_other:
                        'These constraints use fields excluded by the filter.',
                    unverified_one:
                        'The fields used by this constraint could not be identified with certainty.',
                    unverified_other:
                        'The fields used by these constraints could not be identified with certainty.',
                    invalid_expression_one:
                        'This constraint could not be validated.',
                    invalid_expression_other:
                        'These constraints could not be validated.',
                    local_policy:
                        'CHECK analysis is unavailable for local diagrams on partial table exports.',
                    service_unavailable:
                        'The analysis service is temporarily unavailable. Unverified constraints were excluded as a precaution.',
                    unsupported_dialect:
                        'CHECK analysis is not supported for this database dialect.',
                    resource_limit:
                        'The diagram was too large to analyze. Unverified constraints were excluded.',
                    show_details: 'Click for details.',
                },
                popover: {
                    title_one: 'Excluded CHECK constraint ({{count}})',
                    title_other: 'Excluded CHECK constraints ({{count}})',
                    close_aria: 'Close CHECK omission details',
                },
                detail: {
                    excluded_field_one:
                        'Field excluded by the filter: {{field}}',
                    excluded_fields_other:
                        'Fields excluded by the filter: {{fields}}',
                    excluded_field_unknown:
                        'This constraint uses fields excluded by the filter.',
                    unverified:
                        'The dependencies of this constraint could not be determined.',
                    invalid_expression:
                        'This constraint could not be validated.',
                    unsupported_dialect:
                        'CHECK analysis is not supported for this database dialect.',
                    analysis_unavailable:
                        'This constraint could not be verified for this export.',
                    resource_limit:
                        'This constraint could not be analyzed because the diagram exceeded analysis limits.',
                },
            },
            title: 'Export',
            description: 'Choose a format to export your diagram.',
            back: 'Back',
            export: 'Export',
            generated_files: {
                close_preview: 'Close preview',
                close_preview_aria: 'Close file preview',
            },
            sections: {
                database: 'Database',
                framework: 'Framework',
                portable: 'Schema',
                visual: 'Visual',
            },
            targets: {
                unsupported_framework:
                    "Export {{framework}} incompatible with the diagram's database",
                sql: {
                    title: 'SQL',
                    description: 'Database DDL script for the current diagram',
                    description_generic: 'Database DDL script',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Portable DBML schema file',
                    coming_soon:
                        'File export coming soon. View and copy DBML in the sidebar.',
                },
                framework: {
                    coming_soon: 'Planned for a future Export milestone.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Portable FoxalDB diagram file',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel migration ZIP archive',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma schema export',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core export',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails schema export',
                },
                django: {
                    title: 'Django',
                    description: 'Django 6.1 drop-in app export',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 schema package export',
                },
                png: {
                    title: 'PNG',
                    description: 'Raster image',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Raster image',
                },
                svg: {
                    title: 'SVG',
                    description: 'SVG snapshot of the diagram',
                },
            },
            sql: {
                target_step: {
                    title: 'Export SQL',
                    description:
                        'Choose an export target for your {{database}} diagram.',
                    source_label: 'Source database: {{database}}',
                    same_dialect_description: 'Export as {{database}} DDL',
                    cross_dialect_description:
                        'Convert from {{source}} to {{target}}',
                },
                unsupported_source: {
                    title: 'SQL export is not available for {{database}}',
                    description:
                        'Deterministic SQL export is not supported for this database type in FoxalDB.',
                },
                preview_step: {
                    title: 'SQL preview',
                    description: 'Review the generated {{database}} script.',
                    target_label: 'Target: {{database}}',
                    generating: 'Generating {{database}} SQL...',
                    download: 'Download SQL',
                    error: 'Could not generate SQL. Please try again.',
                    empty: 'No SQL was generated for the current diagram.',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Review the generated DBML schema.',
                    generating: 'Generating DBML...',
                    download: 'Download DBML',
                    error: 'Could not generate DBML. Please try again.',
                    empty: 'No DBML was generated for the current diagram.',
                },
            },
            json: {
                download_step: {
                    description: 'Export a portable copy of this diagram.',
                    explanation:
                        'The full diagram is exported. Importing this file creates a new diagram; it does not overwrite the current one.',
                    filename_label: 'Filename: {{filename}}',
                    download: 'Download JSON',
                    loading: 'Loading JSON preview...',
                    empty: 'No tables or views match the current export filter.',
                },
            },
            visual: {
                preview: {
                    title: 'Preview',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'No tables or views match the current export filter.',
                },
                options_step: {
                    description: 'Choose how to export this {{format}} image.',
                    explanation:
                        'Export a filtered picture of the diagram with a live preview.',
                    show_views: 'Show views',
                    show_views_description:
                        'Include database views when they pass the export filter.',
                    show_areas: 'Show areas',
                    show_areas_description:
                        'Draw area frames around grouped tables. Hiding areas does not move tables.',
                    show_notes: 'Show notes',
                    show_notes_description:
                        'Include diagram notes on the exported image.',
                    filename_label: 'Filename: {{filename}}',
                    extent_label: 'Export area',
                    extent_diagram: 'Complete diagram',
                    extent_diagram_description:
                        'Include the whole currently rendered diagram, including tables outside the current view.',
                    extent_viewport: 'Current view',
                    extent_viewport_description:
                        'Export only what is currently shown on the canvas.',
                    scale_label: 'Scale',
                    scale_description:
                        'Multiply the export resolution.\n2x doubles the width and height in pixels.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Include background pattern',
                    pattern_description:
                        'Add a subtle grid pattern to the background.',
                    transparent: 'Transparent background',
                    transparent_description:
                        'Export PNG without a solid background color.',
                    svg_limitation:
                        'This SVG is a snapshot of the diagram for use in a browser.\nIt is not a fully editable vector file.',
                    svg_limitation_aria: 'About SVG export limitations',
                    export: 'Export',
                    generating: 'Generating image...',
                    error: 'Could not export the image. Please try again.',
                    error_canvas:
                        'Could not find the diagram canvas to export.',
                    error_too_large:
                        'This diagram is too large to export at {{scale}}. Lower the scale or export the current view.',
                    error_empty: 'There is nothing to export on the canvas.',
                },
            },
            prisma: {
                unsupported_database:
                    'Prisma export is not available for the current database type.',
                version_step: {
                    title: 'Prisma version',
                    description:
                        'Choose the Prisma major version for your schema.prisma export.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Recommended',
                    prisma_6: 'Prisma 6',
                    continue: 'Continue',
                },
                preview_step: {
                    description: 'Review the generated Prisma schema.',
                    generating: 'Generating Prisma schema...',
                    download: 'Download schema.prisma',
                    generation_error:
                        'Could not generate Prisma schema. Please try again.',
                    empty: 'No Prisma schema was generated for the current diagram.',
                    limitations: 'Limitations',
                    errors: {
                        unsupported_database:
                            'Prisma export is not supported for this database type.',
                        empty_diagram: 'The diagram has no exportable tables.',
                        invalid_primary_key:
                            'A table has an invalid primary key configuration.',
                        unsupported_structural_field:
                            'A primary key or foreign key uses an unsupported field type.',
                        invalid_enum:
                            'An enum definition could not be exported.',
                    },
                    notes: {
                        view_skipped:
                            'Database views are not exported to Prisma schemas.',
                        schema_namespace_unsupported:
                            'Table schemas/namespaces are not mapped in this export.',
                        unsupported_field_omitted:
                            'Some unsupported fields were omitted.',
                        unsupported_default_omitted:
                            'Some unsupported default values were omitted.',
                        unsupported_index_omitted: 'Some indexes were omitted.',
                        relation_skipped:
                            'A relationship could not be exported.',
                        relation_degraded:
                            'A relationship was exported with reduced fidelity.',
                        composite_fk_unsupported:
                            'Composite foreign keys are not supported.',
                        many_to_many_label_only:
                            'Many-to-many relationships without a join table are exported as label-only.',
                        set_null_omitted:
                            'ON DELETE SET NULL was omitted where unsupported.',
                        enum_skipped: 'An enum could not be exported.',
                        composite_type_skipped:
                            'A composite type could not be exported.',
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
                    'EF Core export is not available for the current database type.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'About this EF Core export',
                    export_info:
                        'This export generates an EF Core 10 (.NET 10) model project.\nMigrations are not included.\nCreate them locally with the EF Core CLI from the exported project.',
                    explanation:
                        'Export an EF Core 10 (.NET 10) model project. The database provider is inferred from the current diagram. Migrations are not generated; you can create them locally from the exported project.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Provider: {{provider}}',
                    migrations_not_generated:
                        'This export does not include migrations. Use the generated project to create migrations locally with the EF Core CLI.',
                    namespace: 'Namespace',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Root C# namespace for the generated project.\nLeave blank to let the server choose one from the diagram name.',
                    namespace_help_aria: 'Namespace help',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext class name.\nLeave blank to use AppDbContext.',
                    db_context_help_aria: 'DbContext help',
                    export: 'Export',
                    generating: 'Generating EF Core project...',
                    error_rate_limited:
                        'Too many export requests. Please wait a moment and try again.',
                    error_unexpected:
                        'Could not export the EF Core project. Please try again.',
                    error_semantic:
                        'The EF Core project could not be generated.',
                    error_unauthenticated:
                        'You need to be signed in to export EF Core projects.',

                    errors: {
                        empty_diagram: 'The diagram has no exportable tables.',
                    },
                },
                result_step: {
                    description: 'Review the generated EF Core project.',
                    success: 'EF Core project generated.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Provider: {{provider}}',
                    generated_files: 'Generated files ({{count}})',
                    notes: 'Notes',
                    download_zip: 'Download ZIP',
                    error_unsafe_path:
                        'The export contains an unsafe file path and was not downloaded.',
                    error_empty_files: 'The export did not include any files.',
                },
            },
            rails: {
                unsupported_database:
                    'Rails export is not available for the current database type.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'About this Rails export',
                    export_info:
                        'This export is a current-schema baseline for Rails 8.1, not a reconstructed migration history. Apply it to a new or existing Rails app as documented in the generated README.',
                    explanation:
                        'This export is a current-schema baseline for Rails 8.1, not a reconstructed migration history. Apply it to a new or existing Rails app as documented in the generated README.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Provider: {{provider}}',
                    generating: 'Generating Rails package...',
                    success: 'Rails 8.1 package generated.',
                    generated_files: 'Generated files ({{count}})',
                    notes_heading: 'Notes',
                    notes: railsExportNoteMessages,
                    download_zip: 'Download ZIP',
                    retry: 'Retry',
                    error_semantic: 'The Rails package could not be generated.',
                    error_unauthenticated:
                        'You need to be signed in to export Rails packages.',
                    error_invalid_request:
                        'The diagram could not be exported. It may be invalid or too large.',
                    error_rate_limited:
                        'Too many export requests. Please wait a moment and try again.',
                    error_unexpected:
                        'Could not export the Rails package. Please try again.',
                    error_unsafe_path:
                        'The export contains an unsafe file path and was not downloaded.',
                    error_empty_files: 'The export did not include any files.',
                    error_invalid_package:
                        'The generated package is invalid and was not downloaded.',

                    errors: {
                        empty_diagram: 'The diagram has no exportable tables.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django export currently supports PostgreSQL, MySQL, MariaDB, and SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'About this Django export',
                    export_info:
                        'This export is a drop-in Django app (`foxaldb_models`). 0001_initial.py is a current-schema baseline, not reconstructed Django migration history. Runtime validation against Django 6.1.3 covers SQLite, PostgreSQL, MySQL, and MariaDB.',
                    explanation:
                        'This export is a drop-in Django app (`foxaldb_models`). 0001_initial.py is a current-schema baseline, not reconstructed Django migration history. Runtime validation against Django 6.1.3 covers SQLite, PostgreSQL, MySQL, and MariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Provider: {{provider}}',
                    package_type:
                        'Package: drop-in Django app (`foxaldb_models`)',
                    generating: 'Generating Django package...',
                    success: 'Django 6.1 package generated.',
                    generated_files: 'Generated files ({{count}})',
                    notes_heading: 'Notes',
                    warnings_heading: 'Warnings ({{count}})',
                    adaptations_heading_one: 'Technical adaptation',
                    adaptations_heading_other:
                        'Technical adaptations ({{count}})',
                    path_label: 'Path: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'Download ZIP',
                    retry: 'Retry',
                    error_semantic:
                        'The Django package could not be generated.',
                    error_unauthenticated:
                        'You need to be signed in to export Django packages.',
                    error_invalid_request:
                        'The diagram could not be exported. It may be invalid or too large.',
                    error_rate_limited:
                        'Too many export requests. Please wait a moment and try again.',
                    error_unexpected:
                        'Django export failed on the server. Please try again.',
                    error_network:
                        'Unable to reach the server. Check your connection and try again.',
                    error_unsafe_path:
                        'The export contains an unsafe file path and was not downloaded.',
                    error_empty_files: 'The export did not include any files.',
                    error_invalid_package:
                        'The generated package is invalid and was not downloaded.',
                    errors: {
                        unsupported_database:
                            'Django export is not available for this database type.',
                        empty_diagram: 'The diagram has no exportable tables.',
                        unsupported_structural_field:
                            'A primary-key field on "{{path}}" cannot be represented in Django.',
                        mysql_catalog_collision:
                            'MySQL catalogs collide after catalog removal for "{{path}}".',
                        mariadb_catalog_collision:
                            'MariaDB catalogs collide after catalog removal for "{{path}}".',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle export currently supports PostgreSQL, MySQL, MariaDB, and SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'About this Drizzle export',
                    export_info:
                        'This export is a Drizzle schema package. schema.ts is the source of truth. drizzle.config.ts is credential-free (dialect, schema path, and output directory only). SQL migration history is not reconstructed. Runtime drizzle-kit validation covers SQLite, PostgreSQL, MySQL, and MariaDB.',
                    explanation:
                        'This export is a Drizzle schema package. schema.ts is the source of truth. drizzle.config.ts is credential-free (dialect, schema path, and output directory only). SQL migration history is not reconstructed. Runtime drizzle-kit validation covers SQLite, PostgreSQL, MySQL, and MariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Provider: {{provider}}',
                    package_type:
                        'Package: Drizzle schema (schema.ts + drizzle.config.ts)',
                    generating: 'Generating Drizzle package...',
                    success: 'Drizzle package generated.',
                    generated_files: 'Generated files ({{count}})',
                    notes_heading: 'Notes',
                    warnings_heading: 'Warnings ({{count}})',
                    adaptations_heading_one: 'Technical adaptation',
                    adaptations_heading_other:
                        'Technical adaptations ({{count}})',
                    path_label: 'Path: {{path}}',
                    unknown_note:
                        'An additional export note was returned and could not be localized.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'Download ZIP',
                    retry: 'Retry',
                    error_semantic:
                        'The Drizzle package could not be generated.',
                    error_unauthenticated:
                        'You need to be signed in to export Drizzle packages.',
                    error_invalid_request:
                        'The diagram could not be exported. It may be invalid or too large.',
                    error_rate_limited:
                        'Too many export requests. Please wait a moment and try again.',
                    error_unexpected:
                        'Drizzle export failed on the server. Please try again.',
                    error_network:
                        'Unable to reach the server. Check your connection and try again.',
                    error_unsafe_path:
                        'The export contains an unsafe file path and was not downloaded.',
                    error_empty_files: 'The export did not include any files.',
                    error_invalid_package:
                        'The generated package is invalid and was not downloaded.',
                    errors: {
                        unsupported_database:
                            'Drizzle export is not available for this database type.',
                        empty_diagram: 'The diagram has no exportable tables.',
                        unsupported_structural_field:
                            'A primary-key or structural field on "{{path}}" cannot be represented in Drizzle.',
                        mysql_catalog_collision:
                            'Multiple MySQL catalogs contain the same physical table "{{path}}" and cannot safely be flattened into one Drizzle MySQL schema.',
                        mariadb_catalog_collision:
                            'Multiple MariaDB catalogs contain the same physical table "{{path}}" and cannot safely be flattened into one Drizzle MariaDB schema.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description: 'Choose how to export Laravel migrations.',
                    explanation:
                        'Generate a ZIP of Laravel migration files from the current diagram.',
                    filename_label: 'Filename: {{filename}}',
                    laravel_version: 'Laravel version',
                    version_recommended: 'Recommended',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy version',
                    legacy_warning_description:
                        'This Laravel version no longer receives security fixes. Migration structure is checked, but execution on this version is no longer tested automatically.',
                    include_indexes: 'Include table indexes',
                    include_indexes_description:
                        'Export explicit table index definitions.\nField-level unique constraints are always included.',
                    include_foreign_keys: 'Include foreign keys',
                    include_foreign_keys_description:
                        'Export separate foreign key migration files.',
                    export: 'Export',
                    generating: 'Generating Laravel migrations...',
                    error: 'Could not export Laravel migrations. Please try again.',
                    error_unauthenticated:
                        'You need to be signed in to export Laravel migrations.',
                    error_forbidden:
                        'You do not have permission to export this diagram.',
                    error_not_found: 'This diagram could not be found.',
                    error_empty: 'This diagram has no exportable tables.',
                    error_invalid:
                        'The diagram could not be exported. Check the schema and try again.',
                    error_network:
                        'Could not reach the server. Check your connection and try again.',
                },
            },
        },

        export_dialog: {
            title: 'Export',
            description: 'Choose a format to export your diagram.',
            schema_code_section: 'Schema / Code',
            visual_section: 'Visual',
            sql: {
                title: 'SQL',
                description: 'Database DDL script for the current diagram',
                description_generic: 'Database DDL script',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'File export coming soon. View and copy DBML in the sidebar.',
            },
            diagram_json: {
                title: 'Diagram JSON',
                description: 'Portable FoxalDB diagram file',
            },
            laravel_migrations: {
                title: 'Laravel migrations',
                description: 'Laravel migration ZIP archive',
            },
            png: {
                title: 'PNG',
                description: 'Raster image',
            },
            jpg: {
                title: 'JPG',
                description: 'Raster image',
            },
            svg: {
                title: 'SVG',
                description: 'Vector image',
            },
        },

        export_sql_dialog: {
            title: 'Export SQL',
            description:
                'Export your diagram schema to {{databaseType}} script',
            close: 'Close',
            loading: {
                text: 'AI is generating SQL for {{databaseType}}...',
                description: 'This should take up to 30 seconds.',
            },
            error: {
                message: 'Error generating SQL script. Please try again later.',
                description:
                    'Feel free to use your OPENAI_TOKEN, see the manual <0>here</0>.',
            },
        },

        create_relationship_dialog: {
            title: 'Create Relationship',
            primary_table: 'Primary Table',
            primary_field: 'Primary Field',
            referenced_table: 'Referenced Table',
            referenced_field: 'Referenced Field',
            primary_table_placeholder: 'Select table',
            primary_field_placeholder: 'Select field',
            referenced_table_placeholder: 'Select table',
            referenced_field_placeholder: 'Select field',
            no_tables_found: 'No tables found',
            no_fields_found: 'No fields found',
            create: 'Create',
            cancel: 'Cancel',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'This schema looks like {{detected}}, but this diagram is {{selected}}.',
                    description: 'Cross-database import is not supported yet.',
                    cancel: 'Cancel',
                },
                ambiguous: {
                    description:
                        'We could not identify the SQL dialect automatically. Confirm how to interpret this schema for the current {{selected}} diagram.',
                },
            },
        },

        new_table_schema_dialog: {
            title: 'Select Schema',
            description:
                'Multiple schemas are currently displayed. Select one for the new table.',
            cancel: 'Cancel',
            confirm: 'Confirm',
        },

        update_table_schema_dialog: {
            title: 'Change Schema',
            description: 'Update table "{{tableName}}" schema',
            cancel: 'Cancel',
            confirm: 'Change',
        },

        create_table_schema_dialog: {
            title: 'Create New Schema',
            description:
                'No schemas exist yet. Create your first schema to organize your tables.',
            create: 'Create',
            cancel: 'Cancel',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Could not open this diagram. Check your connection and try again.',
                load_local_failed:
                    'Could not load the diagram on this device. Please try again.',
                load_remote_failed:
                    'Could not load your online diagrams. Please try again.',
                session_restore_failed:
                    'Could not restore your session. Please try again.',
            },
            recovery: {
                retry: 'Retry',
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
                description: 'Something went wrong. Please try again.',
            },
        },

        import_diagram_dialog: {
            title: 'Restore Diagram',
            description:
                'Upload a diagram backup JSON file. This creates a new diagram; it does not replace or merge into the diagram you have open.',
            cancel: 'Cancel',
            import: 'Restore',
            error: {
                title: 'Could not restore diagram',
                description: '.',
            },
        },

        import_dbml_dialog: {
            example_title: 'Import Example DBML',
            title: 'Import DBML',
            description: 'Import a database schema from DBML format.',
            import: 'Import',
            cancel: 'Cancel',
            skip_and_empty: 'Skip & Empty',
            show_example: 'Show Example',
            error: {
                title: 'Error importing DBML',
                description: 'Failed to parse DBML. Please check the syntax.',
            },
        },
        relationship_type: {
            one_to_one: 'One to One',
            one_to_many: 'One to Many',
            many_to_one: 'Many to One',
            many_to_many: 'Many to Many',
        },

        canvas_context_menu: {
            new_table: 'New Table',
            new_view: 'New View',
            new_relationship: 'New Relationship',
            new_area: 'New Area',
            new_note: 'New Note',
        },

        table_node_context_menu: {
            edit_table: 'Edit Table',
            duplicate_table: 'Duplicate Table',
            delete_table: 'Delete Table',
            add_relationship: 'Add Relationship',
            move_to_area: 'Move to Area',
            no_area: 'No Area',
        },

        snap_to_grid_tooltip: 'Snap to Grid (Hold {{key}})',

        editing_conflict: {
            one: '{{name}} is also editing this.',
            two: '{{name1}} and {{name2}} are also editing this.',
            many: '{{name}} and {{count}} others are also editing this.',
            fallback_name: 'Collaborator',
            last_writer_wins:
                "Changes aren't locked. The last saved edit wins.",
        },

        tool_tips: {
            double_click_to_edit: 'Double-click to edit',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Design, visualize, and share your database diagrams.',
                support:
                    'Start directly in your browser, or sign in to save diagrams online and collaborate.',
                guest_note:
                    'Without an account, diagrams stay in this browser.',
                online_diagram: 'Sign in to open this online diagram.',
            },
            dialog: {
                account_title: 'Account',
                login_title: 'Sign in to FoxalDB',
                register_title: 'Create a FoxalDB account',
                account_description: 'Manage your current session.',
                login_description:
                    'Sign in to save more diagrams and keep them synced.',
                register_description:
                    'Create an account to save more diagrams.',
                checking_session: 'Checking session...',
                continue_without_account: 'Continue without an account',
                back: 'Back',
            },
            login: {
                title: 'Log in',
                email_label: 'Email',
                password_label: 'Password',
                submit: 'Sign in',
                submitting: 'Signing in...',
                switch_to_register: 'Register',
                no_account: 'No account?',
                forgot_password: 'Forgot password?',
            },
            password_visibility: {
                show: 'Show password',
                hide: 'Hide password',
            },
            register: {
                title: 'Register',
                first_name_label: 'First name',
                last_name_label: 'Last name',
                email_label: 'Email',
                password_label: 'Password',
                password_confirmation_label: 'Confirm password',
                submit: 'Create account',
                submitting: 'Creating account...',
                switch_to_login: 'Log in',
                already_have_account: 'Already have an account?',
                accept_terms:
                    'I accept the <terms>Terms of Use</terms> and acknowledge that I have read the <privacy>Privacy Policy</privacy>.',
                accept_terms_required:
                    'Accept the Terms of Use to create an account.',
            },
            account: {
                signed_in_as: 'Signed in as',
                logout: 'Logout',
                back_to_editor: 'Back to editor',
            },
            settings: {
                title: 'User settings',
                description: 'Update your personal information and password.',
                change_password_heading: 'Change password',
                current_password_label: 'Current password',
                new_password_label: 'New password',
                password_confirmation_label: 'Confirm new password',
                first_name_label: 'First name',
                last_name_label: 'Last name',
                email_label: 'Email',
                email_change_password_hint:
                    'Enter your current password to change your email address. You will need to verify the new address.',
                email_change_success_description:
                    'Your email address was updated. Verify the new address before using features that require a verified email.',
                submit: 'Save changes',
                submitting: 'Saving...',
                success_title: 'Profile updated',
                success_description: 'Your profile has been saved.',
                diagram_creation: {
                    heading: 'New diagrams',
                    description:
                        'When you create a diagram while signed in, FoxalDB can use a default save location or ask you each time.',
                    ask_each_time: 'Ask me each time',
                    prefer_device: 'This device (browser) by default',
                    prefer_online: 'My FoxalDB account (online) by default',
                    saving: 'Saving preference…',
                    reset_success_title: 'Preference updated',
                    reset_success_description:
                        'You will be asked where to save the next time you create a diagram.',
                    save_error_title: 'Could not save preference',
                    save_error_description:
                        'We could not update your preference. Try again.',
                },
                danger_zone: {
                    title: 'Danger zone',
                    description:
                        'Access is disabled immediately. Online account data can be restored for 90 days. After that, it is permanently deleted.',
                    device_warning:
                        'Diagrams stored only on this device are not deleted when you close your FoxalDB account.',
                    delete_account: 'Delete account',
                    confirm_title: 'Delete account',
                    confirm_description:
                        'Your access ends immediately. You can restore this account and its eligible online diagrams for 90 days. After that, the account is permanently deleted. Diagrams stored only on this device stay in this browser.',
                    current_password_label: 'Current password',
                    current_password_invalid:
                        'The current password is incorrect.',
                    submit: 'Delete account',
                    submitting: 'Deleting account...',
                    failure: 'We could not delete your account. Try again.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'This address is associated with a recently deleted account.',
                recoverable_until:
                    'This account can be restored until {{date}}.',
                restore_action: 'Restore my account',
                requesting: 'Sending...',
                instructions_sent:
                    "If this account can be restored, we've sent recovery instructions to this email address.",
                unavailable:
                    'This address cannot be used to create an account.',
                request_error:
                    'We could not send recovery instructions. Try again.',
                page_title: 'FoxalDB — Restore account',
                confirm_title: 'Restore your account',
                confirm_description:
                    'Restoring reactivates your account and recovers eligible online diagrams. You will still need to sign in afterward.',
                restoring: 'Restoring...',
                restored_title: 'Your account has been restored.',
                restored_description:
                    'Sign in with your existing password to continue.',
                sign_in: 'Sign in',
                invalid_title:
                    'This restoration link is invalid or has expired.',
                invalid_description:
                    'Request a new restoration email from the registration page.',
            },
            nav: {
                sign_in: 'Sign in',
                logout: 'Logout',
                loading: '...',
                user_menu: 'Account',
                settings: 'Settings',
                change_language: 'Language',
            },
            pages: {
                login_title: 'FoxalDB — Log in',
                register_title: 'FoxalDB — Register',
                checking_session: 'Checking session…',
            },
            verify: {
                page_title: 'FoxalDB — Verify email',
                title: 'Verify your email',
                description:
                    'Confirm your email address before using FoxalDB Online features. Your account stays signed in so you can resend the email or log out.',
                email_label: 'Email',
                resend: 'Resend email',
                sending: 'Sending…',
                sent: 'Verification email sent.',
                resend_failure:
                    'Could not send the verification email. Try again.',
                cooldown: 'You can resend in {{seconds}} seconds.',
                verified_title: 'Email verified',
                verified_description:
                    'Your email address is verified. You can use FoxalDB Online features.',
                verified_continue: 'Continue',
                invalid_title: 'Verification link invalid',
                invalid_description:
                    'This verification link is invalid or has expired. Request a new email if you are still signed in.',
                sign_in: 'Sign in',
                logout: 'Log out',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Forgot password',
                    title: 'Forgot your password?',
                    description:
                        'Enter the email address for your FoxalDB account. If an account exists, we will send a reset link.',
                    email_label: 'Email',
                    send: 'Send reset link',
                    sending: 'Sending…',
                    sent: 'If an account exists for this email address, a reset link has been sent.',
                    back_to_sign_in: 'Back to Sign in',
                },
                reset: {
                    page_title: 'FoxalDB — Reset password',
                    title: 'Reset your password',
                    email_label: 'Email',
                    password_label: 'New password',
                    password_confirmation_label: 'Confirm new password',
                    submit: 'Reset password',
                    submitting: 'Resetting…',
                    success_title: 'Password updated',
                    success_description:
                        'Your password has been reset. Sign in with your new password.',
                    invalid_title: 'Reset link invalid',
                    invalid_description:
                        'This password reset link is invalid or has expired. Request a new link to continue.',
                    sign_in: 'Sign in',
                },
                errors: {
                    rate_limit: 'Too many requests. Please wait and try again.',
                    server: 'Could not complete this request. Try again.',
                },
            },
            errors: {
                first_name_required: 'First name is required.',
                last_name_required: 'Last name is required.',
                generic: 'Something went wrong.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Reference style',
                inline: 'Inline refs',
                standard: 'Standard refs',
                show_inline: 'Show inline refs',
                show_standard: 'Show standard refs',
                hint: 'Choose how relationships are written in the exported DBML.',
            },
        },

        merge_wizard: {
            title: 'Merge',
            description: 'Source to compare',
            source_label: 'Source',
            source_hint: 'Format is detected automatically.',
            choose_file: 'Import a file',
            change_file_aria: 'Selected file: {{name}}. Choose another.',
            analyzing: 'Detecting source…',
            detection: {
                unsupported_description:
                    'This format is not supported for merge.',
            },
            compare: 'Compare',
            comparing: 'Comparing…',
            cancel: 'Cancel',
            applying: 'Applying…',
            applied: 'Merge applied',
            unavailable: 'Merge is available for saved diagrams.',
            include_deletions: {
                label: 'Propose deletions',
                description:
                    'Propose removing from the diagram elements missing from the compared source.',
                warning:
                    'A partial source may propose deletions for elements it does not contain.',
                warning_info_aria: 'Partial source deletion information',
            },
            errors: {
                unable_to_detect: 'Could not detect this source.',
                unsupported_source: 'This source is not supported.',
                unsupported_file_extension: 'This file type is not supported.',
                malformed_source: 'This source could not be read.',
                invalid_diagram_json:
                    'The diagram JSON is invalid. Check the file and try again.',
                malformed_archive: 'This archive could not be read.',
                unreadable_file: 'Could not read the selected file.',
                file_too_large: 'This file is too large.',
                malformed_diagram: 'The source could not be compared.',
                database_type_mismatch:
                    'This source does not match the diagram database.',
                payload_too_large: 'The comparison is too large.',
                analysis_failed: 'Comparison failed.',
                rate_limit: 'Too many comparisons. Try again shortly.',
                unauthenticated: 'Sign in to compare.',
                forbidden: 'You cannot compare this diagram.',
                unexpected: 'Comparison failed.',
                autosave_failed: 'Could not save the diagram before comparing.',
                stale_comparison: 'Diagram changed. Compare again.',
                incomplete_selection:
                    'This comparison is out of date. Compare again.',
                project_unreadable: 'This project could not be read.',
                invalid_resolution: 'Choose a valid option to continue.',
            },
            apply_errors: {
                malformed_diagram: 'The merge could not be applied.',
                database_type_mismatch:
                    'This source does not match the diagram database.',
                payload_too_large: 'The merge is too large.',
                unsupported_source: 'This source is not supported.',
                analysis_failed: 'Merge failed.',
                rate_limit: 'Too many merge attempts. Try again shortly.',
                unauthenticated: 'Sign in to merge.',
                forbidden: 'You cannot merge this diagram.',
                unexpected: 'Merge failed.',
            },
            preview: {
                canvas_aria: 'Schema merge diagram preview',
            },
            result: {
                summary: 'Review the changes before merging.',
                change_legend_aria: 'Change icon legend',
                change_legend_title: 'Legend',
                operation_detail_aria: 'Change details',
                changes: 'Changes',
                preview: 'Preview',
                no_differences: 'No differences found',
                done: 'Done',
                views_not_compared:
                    'This source format does not support reliable view comparison.',
                analysis_error: 'This comparison could not be reviewed.',
                empty_section: 'No changes',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} property changed',
                properties_changed_other: '{{count}} properties changed',
                merge_one: 'Merge {{count}} change',
                merge_other: 'Merge {{count}} changes',
                select_change: 'Select change: {{description}}',
                select_all_section: 'Select all {{section}} changes',
                attribute_changed: '{{attribute}} changed',
                empty_value: 'none',
                sections: {
                    table: 'Tables',
                    field: 'Fields',
                    relationship: 'Relationships',
                    index: 'Indexes',
                    check: 'CHECK constraints',
                    view: 'Views',
                },
                merge_disabled_empty: 'Select at least one change to merge.',
                merge_disabled_conflict:
                    'Resolve the selected conflict before merging.',
                merge_disabled_conflicts_one:
                    '{{count}} conflict must be resolved before merging.',
                merge_disabled_conflicts_other:
                    '{{count}} conflicts must be resolved before merging.',
                section_conflict:
                    'This category contains a conflict that must be resolved.',
                pk_confirm_title: 'Confirm primary key change',
                pk_confirm_description:
                    'This merge reduces a composite primary key and may change the table uniqueness rules.',
                pk_confirm_tables: 'Affected tables: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'The existing CHECK remains because deletions are disabled. Select this addition only if it is independent.',
                    ambiguous_index_replacement:
                        'The existing index remains because deletions are disabled. Select this addition only if it is independent.',
                    invalid_check:
                        'This CHECK expression is invalid and cannot be applied.',
                    unresolved_check:
                        'The columns used by this constraint could not be determined.',
                    check_resource_limit:
                        'This CHECK expression is too large to analyze and cannot be applied.',
                    surviving_check_requires_deletion:
                        'This change requires deleting a CHECK constraint.',
                    surviving_check_blocks_field_change:
                        'This change is blocked because a surviving CHECK cannot be removed.',
                    unresolved_check_requires_deletion:
                        'This change requires deleting an unresolved CHECK constraint.',
                    unresolved_check_blocks_field_change:
                        'This change is blocked because an unresolved CHECK cannot be proven compatible.',
                    unresolved_check_conflicts_with_field_change:
                        'This operation is incompatible with another selected change.',
                    mutual_field_check:
                        'These new field checks depend on each other and must both be selected.',
                    blocked_prerequisite:
                        'This change depends on a blocked operation.',
                    composite_primary_key_reduction:
                        'This change reduces a composite primary key.',
                    composite_primary_key_change:
                        'This change modifies a composite primary key.',
                    active_conflict:
                        'This operation is incompatible with another selected change.',
                    blocked: 'This operation cannot be applied.',
                },
                change: {
                    add: 'Add',
                    modify: 'Modify',
                    rename: 'Rename',
                    delete: 'Delete',
                },
                action_description: {
                    add: 'Add {{label}}',
                    modify: 'Modify {{label}}',
                    rename: 'Rename {{from}} to {{to}}',
                    delete: 'Delete {{label}}',
                },
                entity: {
                    table: 'Table {{name}}',
                    view: 'View {{name}}',
                },
                cardinality: {
                    one: 'one',
                    many: 'many',
                },
                attributes: {
                    type: 'Type',
                    nullable: 'Nullable',
                    primaryKey: 'Primary key',
                    unique: 'Unique',
                    increment: 'Increment',
                    isArray: 'Array',
                    length: 'Length',
                    precision: 'Precision',
                    scale: 'Scale',
                    default: 'Default',
                    comment: 'Comment',
                    check: 'Check',
                    collation: 'Collation',
                    name: 'Name',
                    onDelete: 'On delete',
                    onUpdate: 'On update',
                    sourceCardinality: 'Source cardinality',
                    targetCardinality: 'Target cardinality',
                    materialized: 'Materialized',
                    indexes: 'Indexes changed',
                    checks: 'Checks changed',
                    dependencies: 'Dependencies changed',
                    sourceFields: 'Source fields changed',
                    targetFields: 'Target fields changed',
                },
            },
        },

        legal: {
            nav: {
                label: 'Legal information',
                legal: 'Legal notice',
                privacy: 'Privacy policy',
                terms: 'Terms of use',
                source: 'Source code',
                home: 'Home',
            },
            last_updated: 'Last updated: {{date}}',
            pages: {
                legal_title: 'FoxalDB legal notice',
                privacy_title: 'FoxalDB privacy policy',
                terms_title: 'FoxalDB terms of use',
            },
        },

        language_select: {
            change_language: 'Language',
        },

        on: 'On',
        off: 'Off',
    },
};

export const enMetadata: LanguageMetadata = {
    name: 'English (US)',
    nativeName: 'English (US)',
    code: 'en',
    countryCode: 'us',
};
