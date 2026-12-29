import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/zh_TW';
import { djangoExportNoteMessages } from '../django-export-notes/zh_TW';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/zh_TW';

export const zh_TW: LanguageTranslation = {
    translation: {
        validation: {
            required: '必填',
            required_fields: '請填寫必填欄位。',
            invalid_fields: '有些欄位需要您的注意。',
            invalid_email: '請輸入有效的電子郵件地址。',
            password_confirmation: '密碼不相符。',
            invalid: '請檢查此欄位。',
            too_short: '內容太短。',
            too_long: '內容太長。',
            already_used: '此內容已被使用。',
        },
        errors: {
            network: '網路發生問題。請檢查連線後再試一次。',
            forbidden: '你沒有權限執行此操作。',
            not_found: '找不到該內容。',
            server: '我們這邊發生問題。請再試一次。',
            too_many_requests: '要求過多。請稍後再試。',
            unauthenticated: '請登入後繼續。',
            session_expired: '工作階段已過期。請重新登入。',
            invalid_credentials: '電子郵件或密碼不正確。',
            generic: '發生問題。請再試一次。',
        },
        toast: {
            close: '關閉',
        },
        canvas_toasts: {
            incompatible_fields_title: '欄位類型不相容',
            incompatible_fields_description: '只能在相容的欄位類型之間建立關聯',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML 匯出失敗',
            generate_failed_description: '無法產生 DBML。',
            empty_field_names:
                '{{tables}} 中沒有名稱的欄位已從 DBML 匯出中排除。',
        },
        editor_sidebar: {
            tables: '表格',
            refs: 'Refs',
            dependencies: '相依性',
            custom_types: '自定義類型',
            conversations: '對話',
            conversations_unread_aria: '對話中有 {{count}} 則未讀訊息',
            visuals: '視覺效果',
            activities: '活動',
            share: '分享',
            tags: '標籤',
            filters: '篩選',
        },
        menu: {
            actions: {
                diagram: '圖表',
                new: '新增...',
                open: '開啟...',
                save: '儲存',
                import: '匯入資料庫',
                export: '匯出...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: '匯出 SQL',
                export_as: '匯出為特定格式',
                merge: '合併...',
                delete_diagram: '刪除',
            },
            edit: {
                edit: '編輯',
                undo: '復原',
                redo: '重做',
                clear: '清除',
            },
            view: {
                view: '檢視',
                show_sidebar: '顯示側邊欄',
                hide_sidebar: '隱藏側邊欄',
                hide_cardinality: '隱藏基數',
                show_cardinality: '顯示基數',
                hide_field_attributes: '隱藏欄位屬性',
                show_field_attributes: '顯示欄位屬性',
                zoom_on_scroll: '滾動縮放',
                show_views: '資料庫檢視',
                theme: '主題',
                show_dependencies: '顯示相依性',
                hide_dependencies: '隱藏相依性',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: '幫助',
                docs_website: '文件',
                join_discord: '加入 Discord',
            },
        },

        delete_diagram_alert: {
            title: '刪除圖表',
            description: '此操作無法復原，圖表將被永久刪除。',
            description_online:
                '此圖表將被刪除，並可在 90 天內還原。之後將被永久刪除。',
            cancel: '取消',
            delete: '刪除',
            delete_failed: '無法刪除此圖表。',
        },

        clear_diagram_alert: {
            title: '清除圖表',
            description: '此操作無法復原，圖表中的所有資料將被永久刪除。',
            cancel: '取消',
            clear: '清除',
        },

        diagram_save: {
            failed: '無法儲存您的變更。',
            duplicate_tag_name: '已經有相同名稱的標籤。',
            duplicate_saved_filter_name: '已經有相同名稱的已儲存篩選。',
            stale_saved_filter: '這個已儲存篩選已被其他人變更。',
            invalid_saved_filter: '這個已儲存篩選無效。',
        },

        diagram_access: {
            removed: {
                title: '已移除存取權限',
                description: '您已無法存取此圖表。',
            },
            role_changed_viewer: {
                title: '選擇您的資料庫',
                description: '為您的新圖表選擇資料庫系統。',
            },
            role_changed_editor: {
                title: 'Edit access granted',
                description:
                    'Your role on this diagram was changed to editor. You can edit again.',
            },
        },

        reorder_diagram_alert: {
            title: '自動排列圖表',
            description: '此操作將重新排列圖表中的所有表格。是否繼續？',
            reorder: '自動排列',
            cancel: '取消',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: '複製失敗',
                description: '不支援剪貼簿',
            },
            failed: {
                title: '複製失敗',
                description: '出現問題。請再試一次。',
            },
        },

        theme: {
            system: '系統',
            light: '淺色',
            dark: '深色',
        },

        zoom: {
            on: '開啟',
            off: '關閉',
        },

        last_saved: '上次儲存於',
        saved: '已儲存',
        loading_diagram: '正在載入圖表...',
        deselect_all: '取消所有選取',
        select_all: '全選',
        delete: '刪除',
        clear: '清除',
        show_more: '顯示更多',
        show_less: '顯示較少',
        copy_to_clipboard: '複製到剪貼簿',
        copied: '已複製！',

        tags: {
            title: '標籤',
            assign: '指派標籤',
            search: '搜尋標籤',
            no_results: '沒有相符的標籤',
            create_tag: '建立標籤',
            open_tags_panel: '開啟標籤面板',
            empty_state: {
                title: '沒有標籤',
                description:
                    '標籤可標記資料表、檢視、欄位與關聯，以便篩選圖表。',
                search_description: '請嘗試其他搜尋字詞。',
            },
            create_dialog: {
                title: '建立標籤',
                description: '標籤名稱在圖表中必須唯一。',
                cancel: '取消',
                confirm_create: '建立',
                confirm_create_and_assign: '建立並指派',
                create_options: '更多建立選項',
            },
        },
        side_panel: {
            view_all_options: '顯示所有選項...',
            search_placeholder: '搜尋...',
            tags_section: {
                title: '標籤',
                add_tag: '新增標籤',
                search: '搜尋標籤',
                collapse: '全部摺疊',
                clear: '清除篩選',
                no_results: '沒有符合搜尋的標籤。',
                empty_state: {
                    title: '沒有標籤',
                    description:
                        '標籤用來標記資料表、檢視、欄位和關聯，以便篩選圖表。',
                },
                name_placeholder: '標籤名稱',
                save_name: '儲存標籤名稱',
                empty_name: '請輸入標籤名稱。',
                name_too_long: '標籤名稱最多 255 個字元。',
                duplicate_name: '已經有相同名稱的標籤。',
                actions: '標籤動作',
                rename: '重新命名標籤',
                delete: '刪除標籤',
                assignments: '指派',
                assignment_count_one: '1 個指派',
                assignment_count_other: '{{count}} 個指派',
                unused: '未使用',
                no_assignments: '沒有指派',
                remove_assignment: '移除 {{name}} 的指派',
                locate: '定位 {{name}}',
                hidden: '{{name}} 已被目前的篩選隱藏。',
                groups: {
                    tables: '資料表',
                    views: '檢視',
                    fields: '欄位',
                    relationships: '關聯',
                },
                delete_dialog: {
                    title: '刪除標籤',
                    description:
                        '將刪除標籤「{{name}}」及其 {{count}} 個指派。使用此標籤的篩選可能會改變。資料表、檢視、欄位和關聯本身不會被刪除。',
                    confirm: '刪除標籤',
                    cancel: '取消',
                },
            },
            filters_section: {
                title: '篩選',
                match_label: '比對',
                match: {
                    any: '任一',
                    all: '全部',
                    none: '無',
                    any_hint: '至少一個所選標籤',
                    all_hint: '每一個所選標籤',
                    none_hint: '不含所選標籤',
                },
                summary: {
                    no_constraint: '沒有標籤條件',
                    selected: '已選取 {{count}} 個',
                },
                clear: '清除',
                empty: '此圖中沒有標籤',
                tabs: {
                    schemas: '綱要',
                },
                areas: {
                    no_constraint: '沒有區域約束',
                    empty: '此圖表中沒有區域',
                    color: '區域顏色',
                },
                schemas: {
                    no_constraint: '沒有綱要約束',
                    empty: '此圖表中沒有綱要',
                },
                query: {
                    empty: '無條件',
                    empty_state: {
                        title: '無篩選',
                        description: '新增條件或群組以開始',
                        add_condition: '新增條件',
                        add_group: '新增群組',
                    },
                    add: '新增',
                    add_condition: '條件',
                    add_group: '群組',
                    delete_all: '全部刪除',
                    delete_condition: '刪除條件',
                    delete_group: '刪除群組',
                    remove: '移除',
                    status_active: '有效條件',
                    status_incomplete: '不完整條件未套用',
                    collapse_group: '折疊群組',
                    expand_group: '展開群組',
                    group_incomplete_warning: '此群組包含不完整條件',

                    group_operator: '群組運算子',
                    views_hidden:
                        '檢視已被「檢視」選單隱藏。此篩選仍可針對檢視，但在開啟「資料庫檢視」之前，它們不會出現在畫布上。',
                    too_complex: '此篩選過於複雜。請先簡化再套用。',
                    target: {
                        label: '對象',
                        table: '資料表',
                        field: '欄位',
                        relationship: '關聯',
                        view: '檢視',
                    },
                    property: {
                        label: '屬性',
                        tag: '標籤',
                        area: '區域',
                        schema: '綱要',
                        name: '名稱',
                    },
                    operator: {
                        label: '運算子',
                        is_any_of: '屬於其中之一',
                        is_all_of: '包含全部',
                        is_none_of: '不屬於其中任何一個',
                        contains: '包含',
                        does_not_contain: '不包含',
                        starts_with: '開頭是',
                        ends_with: '結尾是',
                        is: '等於',
                        is_not: '不等於',
                    },
                    operator_group: {
                        and: '並且',
                        or: '或者',
                    },
                    value: {
                        label: '值',
                        tags: '標籤',
                        areas: '區域',
                        schemas: '綱要',
                        name_placeholder: '名稱',
                        select: '選擇',
                        summary_more: '{{name}} +{{count}}',
                        none: '選擇值',
                        selected: '已選 {{count}} 項',
                        empty_options: '沒有可選項',
                    },
                },
                saved: {
                    tab_editor: '編輯器',
                    tab_saved: '已儲存',
                    custom_filter: '自訂篩選',
                    save: '儲存',
                    save_as: '另存新檔',
                    save_menu: '更多儲存動作',
                    saved_state: '已儲存',
                    unsaved_changes: '未儲存的變更',
                    invalid: '無效的篩選',
                    invalid_tooltip: '這個已儲存篩選參照了已不存在的項目。',
                    missing_reference: '這個條件參照了已不存在的項目。',
                    definition_changed: '共用的已儲存篩選已變更。',
                    detached: '這個已儲存篩選已刪除。可以另存為新的篩選。',
                    reload: '重新載入',
                    search_placeholder: '搜尋篩選...',
                    empty_title: '沒有已儲存的篩選',
                    empty_description: '儲存篩選後，就能在這張圖中重複使用。',
                    no_results: '沒有符合搜尋的已儲存篩選。',
                    clear_search: '清除',
                    active: '使用中的篩選',
                    actions: '{{name}} 的動作',
                    duplicate: '複製',
                    delete: '刪除',
                    delete_title: '刪除已儲存篩選',
                    delete_description: '將刪除已儲存篩選「{{name}}」。',
                    cancel: '取消',
                    name_label: '篩選名稱',
                    name_description: '為這個已儲存篩選輸入名稱。',
                    create_title: '儲存篩選',
                    save_as_title: '另存新檔',
                    empty_name: '請輸入名稱。',
                    duplicate_name: '已經有相同名稱的已儲存篩選。',
                    name_too_long: '最多 255 個字元。',
                    unsaved_title: '未儲存的變更',
                    unsaved_description: '目前的篩選有尚未儲存的變更。',
                    unsaved_confirm: '繼續',
                    unsaved_cancel: '取消',
                },
            },
            tables_section: {
                tables: '表格',
                add_table: '新增表格',
                add_view: '新增檢視',
                filter: '篩選',
                collapse: '全部摺疊',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: '欄位',
                    nullable: '可為 NULL?',
                    primary_key: '主鍵',
                    indexes: '索引',
                    check_constraints: '檢查約束',
                    comments: '註解',
                    no_comments: '無註解',
                    add_field: '新增欄位',
                    add_index: '新增索引',
                    add_check: '新增檢查',
                    index_select_fields: '選擇欄位',
                    no_types_found: '未找到類型',
                    field_name: '名稱',
                    field_type: '類型',
                    field_actions: {
                        menu_title: '欄位選項',
                        attributes: '屬性',
                        title: '欄位屬性',
                        open_discussion: '開啟對話',
                        unique: '唯一',
                        auto_increment: '自動遞增',
                        comments: '註解',
                        no_comments: '無註解',
                        delete_field: '刪除欄位',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: '精度',
                        scale: '小數位',
                    },
                    index_actions: {
                        title: '索引屬性',
                        name: '名稱',
                        unique: '唯一',
                        index_type: '索引類型',
                        delete_index: '刪除索引',
                    },
                    check_constraint_actions: {
                        title: '檢查約束',
                        expression: '運算式',
                        delete: '刪除檢查約束',
                    },
                    table_actions: {
                        title: '表格操作',
                        open_discussion: '開啟對話',
                        change_schema: '變更 Schema',
                        add_field: '新增欄位',
                        add_index: '新增索引',
                        duplicate_table: '複製表格',
                        delete_table: '刪除表格',
                    },
                },
                empty_state: {
                    title: '尚無表格',
                    description: '請新增表格以開始',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: '篩選',
                clear: '清除篩選',
                no_results: '未找到符合篩選條件的引用。',
                collapse: '全部摺疊',
                add_relationship: '新增關聯',
                relationships: '關聯',
                dependencies: '相依性',
                relationship: {
                    relationship: '關聯',
                    primary: '主表格',
                    foreign: '關聯表格',
                    cardinality: '基數',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: '刪除',
                    switch_tables: '切換表格',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: '操作',
                        open_discussion: '開啟對話',
                        delete_relationship: '刪除',
                    },
                },
                dependency: {
                    dependency: '相依性',
                    table: '表格',
                    dependent_table: '相依檢視',
                    delete_dependency: '刪除',
                    dependency_actions: {
                        title: '操作',
                        delete_dependency: '刪除',
                    },
                },
                empty_state: {
                    title: '尚無關聯',
                    description: '請建立關聯以開始',
                },
            },

            areas_section: {
                areas: '區域',
                add_area: '新增區域',
                filter: '篩選',
                clear: '清除篩選',
                no_results: '未找到符合篩選條件的區域。',

                area: {
                    area_actions: {
                        title: '區域操作',
                        edit_name: '編輯名稱',
                        delete_area: '刪除區域',
                    },
                },
                empty_state: {
                    title: '沒有區域',
                    description: '建立區域以開始',
                },
            },

            visuals_section: {
                visuals: '視覺效果',
                tabs: {
                    areas: '區域',
                    notes: '筆記',
                },
            },

            notes_section: {
                filter: '篩選',
                add_note: '新增筆記',
                no_results: '未找到筆記',
                clear: '清除篩選',
                empty_state: {
                    title: '沒有筆記',
                    description: '建立筆記以在畫布上新增文字註解',
                },
                note: {
                    empty_note: '空白筆記',
                    note_actions: {
                        title: '筆記操作',
                        edit_content: '編輯內容',
                        delete_note: '刪除筆記',
                    },
                },
            },

            custom_types_section: {
                custom_types: '自訂類型',
                filter: '篩選',
                clear: '清除篩選',
                no_results: '未找到符合篩選條件的自訂類型。',
                new_type: '新類型',
                empty_state: {
                    title: '沒有自訂類型',
                    description:
                        '當資料庫中有可用的自訂類型時，它們將顯示在這裡',
                },
                custom_type: {
                    kind: '類型',
                    enum_values: '列舉值',
                    composite_fields: '欄位',
                    no_fields: '未定義欄位',
                    no_values: '沒有定義列舉值',
                    field_name_placeholder: '欄位名稱',
                    field_type_placeholder: '選擇類型',
                    add_field: '新增欄位',
                    no_fields_tooltip: '此自訂類型未定義欄位',
                    custom_type_actions: {
                        title: '操作',
                        highlight_fields: '突出顯示欄位',
                        delete_custom_type: '刪除',
                        clear_field_highlight: '清除突出顯示',
                    },
                    delete_custom_type: '刪除類型',
                },
            },
            conversations_section: {
                title: '對話',
                tabs_label: '對話',
                tabs: {
                    active: '使用中',
                    archives: '已封存',
                },
                loading: '正在載入對話…',
                filter: '篩選',
                clear: '清除篩選',
                no_results_title: '沒有結果',
                no_results_description: '找不到符合篩選條件的對話。',

                type_filter: {
                    trigger: '類型',
                    label: '依類型篩選',
                    trigger_aria: '依對話類型篩選',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: '重試',
                dismiss: 'Dismiss',
                read_only: '唯讀',
                deleted_user: '已刪除的使用者',
                unread: {
                    badge_aria: '{{count}} 則未讀訊息',
                },
                inactive: {
                    title: '對話 unavailable',
                    description:
                        '對話 are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: '尚無對話',
                    active_description: '建立對話以開始',
                    archives_title: 'No archived 對話',
                    archives_description:
                        'Archived 對話 will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load 對話',
                    load_description:
                        'Something went wrong while loading 對話. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: '開啟對話',
                    start: '開始對話',
                    pending: '正在開始對話…',
                    diagram_name: '圖表',
                    open_aria: '開啟 {{name}} 的對話',
                    start_aria: '為 {{name}} 開始對話',
                    open_tooltip: '開啟 {{name}} 的對話',
                    start_tooltip: '為 {{name}} 開始對話',
                    pending_tooltip: '正在為 {{name}} 開始對話…',
                    action_tooltip: '對話',
                    unavailable_description: '您無法在此圖表上開始對話。',
                    errors: {
                        validation: '此目標不適用於對話。',
                        forbidden: '您沒有權限開始此對話。',
                        not_found: '此目標在圖表上已不存在。',
                        conflict: '暫時無法開始此對話。請再試一次。',
                        generic: '無法開啟此對話。請再試一次。',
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
                    message_count: '{{count}} 則訊息',
                    no_messages: '尚無訊息',
                    last_activity: '最近活動',
                    open_aria: '開啟 {{target}} 的對話',
                    focus_target_aria: '在圖表中顯示 {{target}}',
                    author_tooltip: '{{name}} 的最新訊息',
                    author_missing_tooltip: '無作者資訊',
                    actions: {
                        menu_aria: '對話選項',
                        open: '開啟',
                        delete: '刪除',
                    },
                    delete_dialog: {
                        title: '刪除對話？',
                        description: '這將永久刪除此對話及其所有訊息。',
                        cancel: '取消',
                        confirm: '刪除',
                        deleting: '正在刪除…',
                        errors: {
                            delete_failed: '無法刪除此對話。請再試一次。',
                            forbidden: '您沒有刪除此對話的權限。',
                            not_found: '此對話已無法使用。',
                        },
                    },
                },
                detail: {
                    back: '返回',
                    back_aria: '返回對話列表',
                    loading: '正在載入訊息…',
                    loading_more: '正在載入較早的訊息…',
                    load_older: '載入較早的訊息',
                    new_messages_badge_one: '1 則新訊息',
                    new_messages_badge_other: '{{count}} 則新訊息',
                    new_messages_badge_label_one: '新訊息',
                    new_messages_badge_label_other: '新訊息',
                    new_messages_badge_aria_one: '捲動至新訊息',
                    new_messages_badge_aria_other: '捲動至 {{count}} 則新訊息',
                    empty: {
                        title: '尚無訊息',
                        description: '此對話沒有任何訊息。',
                    },
                    errors: {
                        load_title: '無法載入訊息',
                        load_description: '載入訊息時發生錯誤，請再試一次。',
                    },
                    archive_banner: {
                        title: '已封存的對話',
                        description: '此對話為唯讀。無法新增、編輯或刪除訊息。',
                    },
                    metadata: {
                        status_label: '狀態',
                        status_active: '使用中',
                        status_archived: '已封存',
                        message_count_label: '訊息數量',
                        message_count: '{{count}} 則訊息',
                    },
                    message: {
                        edited: '（已編輯）',
                        edited_aria: '訊息已編輯',
                        day_separator: {
                            today: '今天',
                            yesterday: '昨天',
                        },
                        actions: {
                            title: '訊息操作',
                            edit: '編輯',
                            delete: '刪除',
                        },
                        reactions: {
                            add_aria: '新增表情回應',
                            add_tooltip: '新增表情回應',
                            picker_loading: '正在載入表情選擇器…',
                            picker_aria_label: '表情選擇器',
                            picker_search_placeholder: '搜尋表情…',
                            picker_empty: '找不到表情。',
                            chip_aria: '{{emoji}} 回應，{{count}}',
                            preview_and_others_one: '以及其他 {{count}} 人',
                            preview_and_others_other: '以及其他 {{count}} 人',
                            errors: {
                                generic: '無法更新回應。請再試一次。',
                                forbidden: '您沒有權限回應此訊息。',
                                archived: '此對話已封存，回應為唯讀。',
                                not_found: '此訊息已無法使用。',
                                invalid_emoji: '此表情無效。',
                            },
                        },
                    },
                    composer: {
                        label: '訊息',
                        placeholder: '撰寫訊息…',
                        submit: '傳送',
                        submitting: '傳送中…',
                        form_aria_label: '新對話訊息',
                        keyboard_hint: '按 Enter 傳送。Shift+Enter 換行。',
                        counter_aria_label: '已使用 {{count}} / {{max}} 個字元',
                        errors: {
                            empty: '請輸入要傳送的訊息。',
                            too_long: '訊息不能超過 2000 個字元。',
                            create_failed: '無法傳送訊息。請再試一次。',
                        },
                    },
                    edit: {
                        label: '訊息',
                        form_aria_label: '編輯對話訊息',
                        save: '儲存',
                        saving: '儲存中…',
                        cancel: '取消',
                        counter_aria_label: '已使用 {{count}} / {{max}} 個字元',
                        errors: {
                            empty: '請輸入要儲存的訊息。',
                            too_long: '訊息不能超過 2000 個字元。',
                            update_failed: '無法更新訊息。請再試一次。',
                        },
                    },
                    delete_dialog: {
                        title: '刪除訊息',
                        description: '確定要刪除此訊息嗎？此動作無法復原。',
                        cancel: '取消',
                        confirm: '刪除',
                        deleting: '刪除中…',
                        errors: {
                            delete_failed: '無法刪除此訊息。請再試一次。',
                        },
                    },
                    mutation_errors: {
                        forbidden: '您沒有權限變更此訊息。',
                        archived: '此對話已封存，為唯讀狀態。',
                        not_found: '此對話或訊息已不可用。',
                    },
                },

                targets: {
                    diagram: '圖表',
                    table: '資料表',
                    field: '欄位',
                    relationship: '關聯',
                    unknown: '對話',
                },
                target_labels: {
                    diagram: '圖表',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: '已刪除的資料表',
                    missing_field: '已刪除的欄位',
                    missing_relationship: '已刪除的關聯',
                    unknown: '對話',
                },
            },
            activities_section: {
                title: '活動',
                filter: '篩選',
                clear: '清除篩選',
                no_results: '沒有符合篩選條件的活動。',
                loading: '正在載入活動…',
                retry: '重試',
                type_filter: {
                    trigger: '類型',
                    label: '依類型篩選',
                    trigger_aria: '依活動類型篩選',
                },
                types: {
                    diagram: '圖表',
                    table: '資料表',
                    field: '欄位',
                    relationship: '關聯',
                    note: '備註',
                    area: '區域',
                    dependency: '相依性',
                },
                you: '你',
                unknown_user: '某人',
                empty_state: {
                    title: '尚無活動',
                    description: '開始編輯以查看最近的變更。',
                },
                errors: {
                    load_failed: '無法載入活動。',
                },
                actions: {
                    add_tables: '{{user}} 新增了資料表 {{table}}',
                    remove_tables: '{{user}} 刪除了資料表',
                    add_field: '{{user}} 新增了欄位 {{field}}',
                    remove_field: '{{user}} 刪除了欄位',
                    update_field: '{{user}} 更新了欄位 {{field}}',
                    add_relationships: '{{user}} 新增了關聯',
                    remove_relationships: '{{user}} 刪除了關聯',
                    update_relationship: '{{user}} 更新了關聯',
                    add_notes: '{{user}} 新增了備註',
                    remove_notes: '{{user}} 刪除了備註',
                    add_areas: '{{user}} 新增了區域',
                    remove_areas: '{{user}} 刪除了區域',
                    add_dependencies: '{{user}} 新增了相依性',
                    remove_dependencies: '{{user}} 刪除了相依性',
                    fallback: '{{user}} 更新了圖表',
                },
            },
            share_section: {
                title: '分享',
                tabs_label: '分享選項',
                tabs: {
                    collaborators: '協作者',
                    public_link: '公開連結',
                },
                collaborators: {
                    description:
                        '邀請具有編輯者或檢視者權限的協作者。他們必須已有 FoxalDB 帳戶。',
                    filter: '篩選',
                    clear: '清除篩選',
                    no_results_title: '無結果',
                    no_results_description: '沒有符合篩選條件的協作者。',
                    role_filter: {
                        trigger: '角色',
                        label: '依角色篩選',
                        trigger_aria: '依協作者角色篩選',
                    },
                },
                public_link: {
                    title: '公開連結',
                    description: '與擁有連結的任何人分享唯讀快照。',
                    coming_soon: '即將推出。',
                },
                loading: '正在載入協作者…',
                retry: '重試',
                errors: {
                    load_failed: '無法載入協作者。',
                },
                member_actions: {
                    title: '協作者操作',
                    trigger_aria: '協作者操作',
                    role: '角色',
                    remove: '移除協作者',
                },
            },
        },

        toolbar: {
            zoom_in: '放大',
            zoom_out: '縮小',
            save: '儲存',
            show_all: '顯示全部',
            undo: '復原',
            redo: '重做',
            reorder_diagram: '自動排列圖表',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: '突出顯示重疊表格',
        },

        new_diagram_dialog: {
            database_selection: {
                title: '選擇您的 DBMS',
                description: '為您的新圖表選擇資料庫系統。',
                search_placeholder: '搜尋資料庫管理系統…',
                search_no_results: '沒有符合搜尋條件的資料庫管理系統。',
                clear_search: '清除搜尋',
                primary_group: '主要資料庫',
                other_group: '其他資料庫',
            },

            destination: {
                aria_label: '新圖表的儲存位置',
            },

            choose_creation_destination: {
                title: '要將圖表儲存在哪裡？',
                description: '選擇只保留在此裝置，或同步到您的 FoxalDB 帳戶。',
                device_description: '僅儲存在此瀏覽器。適合離線快速草稿。',
                online_description: '儲存到帳戶；在其他裝置登入後即可使用。',
                remember_choice: '下次記住我的選擇',
                back: '返回',
                create: '建立圖表',
                save_preference_error_title: '無法儲存偏好設定',
                save_preference_error_description:
                    '圖表已建立，但無法儲存預設儲存位置。可在設定中變更。',
            },

            choose_intent: {
                title: '您想做什麼？',
                description: '為 {{database}} 建立新圖表。',
                create_empty: '建立空白圖表',
                create_empty_description: '從零開始，自行新增資料表。',
                import: '匯入',
                import_description: '從檔案、貼上的文字或您的資料庫。',
                back: '返回',
            },

            choose_import_method: {
                title: '您想如何匯入？',
                description: '為您的 {{database}} 圖表選擇來源。',
                from_file: '檔案或貼上的文字',
                from_file_description: 'SQL、DBML、JSON、專案壓縮檔（.zip）。',
                from_database: '現有資料庫',
                from_database_description: '在資料庫中執行查詢並貼上結果。',
                back: '返回',
            },

            import_from_database: {
                title: '從現有資料庫匯入',
                description:
                    '當您沒有 SQL 或 DBML 結構描述檔時使用此選項。在資料庫中執行查詢，然後將結果貼到下方。',
                database_edition: '資料庫版本',
                edition_regular: '標準',
                run_query: '在資料庫中執行此查詢',
                client_sql: 'SQL',
                paste_result: '貼上結果',
                paste_result_placeholder: '在此貼上查詢結果…',
                check_result: '檢查結果',
                valid_result: '結果看起來有效。',
                invalid_result: '無法驗證結果。請檢查內容後再試一次。',
                truncated_result:
                    '結果可能已被截斷。請調整 SQL 用戶端設定後重新執行查詢。',
                waiting_for_result: '貼上查詢結果以繼續。',
                unsupported_database: '此資料庫類型不支援結構描述擷取。',
                import_failed: '無法匯入資料庫結構描述。請檢查結果後再試一次。',
                back: '返回',
                import: '匯入',
            },

            import_schema: {
                title: '貼上您的結構描述',
                textarea_label: '結構描述內容',
                source_placeholder: '貼上 SQL、DBML 或 JSON，或拖放檔案…',
                auto_detect_hint: '我們會自動偵測格式。',
                or_divider: '或',
                choose_file: '選擇檔案',
                choose_file_or_project: '選擇檔案或專案',
                supported_formats_hint:
                    '支援：SQL、DBML、JSON、專案壓縮檔（.zip）',
                privacy_info: {
                    link_label: '更多資訊…',
                    title: '隱私與支援格式',
                    intro_import:
                        '在選擇檔案之前，請先了解 FoxalDB 在匯入時如何處理您的資料。',
                    intro_merge:
                        '在選擇檔案之前，請先了解 FoxalDB 在合併時如何處理您的資料。專案壓縮檔保留在您的裝置上；僅將準備好的結構描述傳送以進行比較。',
                    highlights: {
                        no_execution:
                            '匯入僅使用靜態分析，絕不會執行您的程式碼。',
                        no_full_upload: '完整的專案壓縮檔絕不會上傳到伺服器。',
                        filtered_files:
                            '僅保留與結構描述相關的檔案；.env、vendor/、node_modules/ 和 tests/ 會被排除。',
                    },
                    simple_formats_title: 'SQL、DBML 和 JSON',
                    simple_formats_description:
                        '完全在瀏覽器中處理。最大檔案大小：{{sizeMb}} MB。',
                    project_archives_title: '專案壓縮檔（.zip）',
                    project_archives_description:
                        '壓縮檔在本地開啟，僅擷取與結構描述相關的檔案。最大壓縮檔大小：{{sizeMb}} MB。',
                    excluded_paths:
                        '永不包含：.env、vendor/、node_modules/、tests/ 及其他與結構描述無關的來源檔案。',
                    table: {
                        framework: '框架',
                        files: '分析的檔案',
                        processing: '處理方式',
                        processing_local: '僅瀏覽器',
                        processing_remote: '伺服器（需登入）',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: '返回',
                },
                change_file_aria: '變更檔案，目前：{{name}}',
                selected_file: '已選檔案：{{name}}',
                back: '返回',
                import: '匯入',
                mismatch: {
                    title: '此結構描述看起來像 {{detected}}，但您選擇了 {{selected}}。',
                    description: '切換到偵測到的資料庫類型，或返回重新選擇。',
                    switch: '切換到 {{database}}',
                    go_back: '返回',
                },
                ambiguous: {
                    title: '選擇來源 DBMS',
                    multiple_dbms_title: '偵測到多個資料庫管理系統',
                    selection_help_percentages:
                        '百分比表示每個資料庫管理系統的 SQL 方言比對指數。',
                    selection_help_recommended:
                        '星號標示建議的資料庫管理系統。',
                    selection_help_aria: '百分比與建議說明',
                    confidence_explanation:
                        '百分比表示各 DBMS 與偵測到的 SQL 方言的匹配指數。',
                    description:
                        '無法自動識別 SQL 方言。請確認此結構描述來自哪個 DBMS。',
                    choose_source: '選擇來源 DBMS',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}}（{{percent}}% 置信度，自動偵測）',
                    recommended_tooltip: '建議的資料庫管理系統',
                    recommended_aria: '{{database}}，自動偵測的 DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS 不相符',
                        mismatch_description:
                            '檔案顯示為 {{detected}}，但您選擇的是 {{selected}}。',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description: '請選擇要用於此匯入的選項。',
                        selection_help_percentages:
                            '百分比表示每個資料庫管理系統的比對指數。',
                        selection_help_recommended:
                            '星號標示檔案中指明的資料庫管理系統。',
                        selection_help_aria: '百分比與建議說明',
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
                    dialect: '已偵測到 {{database}}',
                    dbml: '已偵測到 DBML',
                    metadata_json: '已偵測到中繼資料 JSON',
                    diagram_json: '已偵測到圖表 JSON',
                    invalid_diagram_json: '無效的圖表 JSON',
                    sql_ambiguous_title: '已偵測到 SQL',
                    sql_ambiguous_description: '無法識別資料庫。',
                    clickhouse_unsupported: '已偵測到 ClickHouse SQL',
                    unsupported: '不支援的格式',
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
                    analyzing_project: '正在分析專案壓縮檔…',
                    detected: '已偵測到 {{framework}} 專案',
                    migrations_found_one: '找到 {{count}} 個遷移',
                    migrations_found_other: '找到 {{count}} 個遷移',
                    schema_files_found_one: '找到 {{count}} 個結構描述檔',
                    schema_files_found_other: '找到 {{count}} 個結構描述檔',
                    model_snapshots_found_one: '找到 {{count}} 個模型快照',
                    model_snapshots_found_other: '找到 {{count}} 個模型快照',
                    sql_migrations_found_one: '找到 {{count}} 個 SQL 遷移',
                    sql_migrations_found_other: '找到 {{count}} 個 SQL 遷移',
                    migrations_button_one: '找到 {{count}} 個遷移',
                    migrations_button_other: '找到 {{count}} 個遷移',
                    schema_files_button_one: '找到 {{count}} 個結構描述檔',
                    schema_files_button_other: '找到 {{count}} 個結構描述檔',
                    model_snapshots_button_one: '找到 {{count}} 個模型快照',
                    model_snapshots_button_other: '找到 {{count}} 個模型快照',
                    sql_migrations_button_one: '找到 {{count}} 個 SQL 遷移',
                    sql_migrations_button_other: '找到 {{count}} 個 SQL 遷移',
                    multiple_projects_title: '偵測到多個資料庫結構描述',
                    multiple_projects_description:
                        '此壓縮檔包含多個支援的資料庫專案。請選擇要匯入的專案。',
                    multiple_database_groups_title: '偵測到多個資料庫結構',
                    multiple_database_groups_description:
                        '此專案包含多個資料庫結構。請選擇要匯入的結構。',
                    choose_database_group: '選擇資料庫結構',
                    group_recommended_aria: '推薦 {{label}}',
                    group_recommended_tooltip: '推薦結構',
                    choose_project: '選擇專案',
                    unsupported_project: '不支援的專案壓縮檔',
                    unsupported_project_description:
                        '在此壓縮檔中找不到支援的 Laravel、Prisma、Drizzle、Rails、Entity Framework Core 或 Django 資料庫專案。',
                    project_root: '專案根目錄：{{path}}',
                    sign_in_to_import_framework:
                        '匯入功能可用後，請登入以匯入 {{framework}} 專案。',
                    remote_processing_notice:
                        '匯入功能可用後，將僅處理與結構描述相關的檔案。',
                    remote_processing_scope:
                        '絕不會上傳完整壓縮檔或無關的原始碼。',
                    remote_processing_security:
                        '分析為靜態，不會執行上傳的程式碼。',
                },
                errors: {
                    unreadable_file: '無法讀取所選檔案。',
                    malformed_json: '無法解析 JSON 內容。',
                    unsupported: '此格式不支援結構描述匯入。',
                    diagram_json: '圖表 JSON 可透過圖表檔案選項匯入。',
                    clickhouse_unsupported:
                        'ClickHouse 不支援 SQL DDL 匯入。請使用 DBML 或從現有資料庫匯入。',
                    file_too_large: '所選檔案大於 5 MB。',
                    archive_too_large: '所選專案壓縮檔大於 50 MB。',
                    archive_invalid: '所選檔案不是有效的專案壓縮檔。',
                    unsupported_file_extension:
                        '僅支援 .sql、.dbml、.json 和 .zip 專案壓縮檔。',
                    import_failed: '無法匯入結構描述。請檢查內容後再試一次。',
                    invalid_diagram_json: '圖表 JSON 無效。請檢查檔案後重試。',
                    invalid_diagram_json_hint: '請檢查檔案後再試一次。',
                    project_import: {
                        unauthenticated: '請登入以匯入此專案框架。',
                        parser_unavailable:
                            '此專案框架目前無法匯入。請稍後再試。',
                        unsafe_path: '此專案套件中的檔案路徑不被允許。',
                        duplicate_path: '此專案套件包含重複的檔案路徑。',
                        disallowed_file: '套件包含所選框架不允許的檔案。',
                        missing_evidence:
                            '套件未包含所選框架所需的足夠結構描述檔。',
                        bundle_too_many_files: '專案套件包含過多檔案。',
                        bundle_file_too_large: '專案套件中的某個檔案過大。',
                        bundle_total_too_large: '專案套件總體過大。',
                        parse_failed:
                            '無法解析專案結構描述。請檢查封存後再試。',
                        network_failure:
                            '無法完成專案匯入要求。請檢查連線後再試。',
                        remote_failure:
                            '專案匯入服務傳回意外錯誤。請稍後再試。',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS 操作步驟',
                    title: '操作步驟',
                    step_1: '導航至 工具 > 選項 > 查詢結果 > SQL Server。',
                    step_2: '若使用「結果至網格」，請更改非 XML 資料的最大取得字元數（設定為 9999999）。',
                },
            },

            cancel: '取消',
            back: '返回',
            empty_diagram: '空資料庫',
            continue: '繼續',
            import: '匯入',
        },

        share_diagram_dialog: {
            title: '分享圖表',
            description: '為您的新圖表選擇資料庫系統。',
            share_button: '分享',
            empty_members: '尚無協作者。',
            remove: '移除',
            roles: {
                owner: '擁有者',
                editor: '編輯者',
                viewer: '檢視者',
            },
            add_member: {
                title: '新增協作者',
                email_label: '電子郵件',
                email_placeholder: '電子郵件地址',
                add: '新增',
                adding: '新增中…',
                cancel: '取消',
                success: '共用已更新。',
                helper: '已有 FoxalDB 帳戶的人會立即取得存取權。否則，我們會為這個電子郵件建立邀請。角色可在共用面板中變更。',
            },
            invitations: {
                heading: '待處理邀請',
                pending: '待處理',
                expired: '已過期',
                expires: '於 {{date}} 到期',
                resend: '重新傳送',
                resending: '正在重新傳送…',
                renewed: '邀請已更新。',
                revoke: '撤銷邀請',
                role_failed: '無法變更邀請角色。',
                resend_failed: '無法更新邀請。',
                resend_limited: '請稍後再重新傳送此邀請。',
                revoke_failed: '無法撤銷邀請。',
                load_failed: '無法載入邀請。',
            },
            errors: {
                load_failed: '無法載入協作者。',
                add_failed: '無法新增協作者。',
                role_failed: '無法變更協作者的角色。',
                remove_failed: '無法移除協作者。',
            },
        },

        diagram_invitation: {
            title: '圖表邀請',
            loading: '正在載入邀請…',
            invited_by: '邀請人',
            diagram: '圖表',
            role: '角色',
            sent_to: '寄送至',
            expires: '到期時間',
            create_account: '建立帳戶',
            sign_in: '登入',
            back: '返回',
            wrong_account:
                '此邀請是寄給 {{invitedEmail}} 的。你目前以 {{currentEmail}} 登入。',
            switch_account: '登出並切換帳戶',
            accept: '接受邀請',
            accepting: '正在接受…',
            accepted: '此邀請已被接受。',
            open_diagram: '開啟圖表',
            expired: '此邀請已過期。',
            revoked: '此邀請已被撤銷。',
            invalid: '此邀請連結無效。',
            retry: '再試一次',
            generic_error: '發生問題。請再試一次。',
        },

        diagram_role: {
            owner: '擁有者',
            editor: '編輯者',
            viewer: '檢視者',
        },

        editor_role: {
            view_only: '僅檢視',
        },

        open_diagram_dialog: {
            title: '開啟圖表',
            description: '請從下方清單中選擇要開啟的圖表。',
            tabs: {
                device: '此裝置',
                online: '線上',
            },
            local_storage_indicator: {
                description: '此圖表僅儲存在此瀏覽器中。',
            },
            empty: {
                device: '此裝置上沒有圖表。',
                online: '沒有線上圖表。',
                online_role_filter: '此角色沒有線上圖表。',
            },
            role_filter: {
                all: '所有角色',
                popover_title: '依角色篩選',
                filter_button_aria: '開啟角色篩選',
                clear: '清除篩選',
            },
            guest_online_disabled: '登入以存取您的線上圖表。',
            table_columns: {
                database: '資料庫',
                name: '圖表',
                role: '角色',
                created_at: '建立時間',
                last_modified: '修改時間',
                tables_count: '資料表',
                actions: '操作',
            },
            cancel: '取消',
            open: '開啟',
            new_diagram: '新增圖表',
            put_online: {
                label: '上線',
                copy: '複製',
                move: '移動',
                sign_in_required: '登入以將此圖表上線',
            },
            errors: {
                put_online_failed: '無法將圖表上線。',
                duplicate_failed: '無法複製圖表。',
                copy_to_device_failed: '無法將圖表複製到此裝置。',
            },
            diagram_actions: {
                open: '開啟',
                duplicate: '複製',
                copy_to_device: '複製到此裝置',
                delete: '刪除',
            },
        },

        export_wizard: {
            filter: {
                back: '返回',
                mode: {
                    none: '無篩選',
                    current: '目前篩選',
                    custom: '自訂篩選',
                    saved: '已儲存篩選',
                },
                trigger: {
                    none: '匯出篩選',
                    current: '編輯器目前篩選',
                    custom: '自訂匯出篩選',
                    saved: '已儲存篩選：{{name}}',
                    saved_missing: '已儲存篩選不可用',
                },
                custom: {
                    use_draft: '使用此自訂篩選',
                },
                saved: {
                    search_placeholder: '搜尋篩選…',
                    search_aria: '搜尋已儲存篩選',
                    empty: '尚無已儲存篩選。',
                    invalid: '此已儲存篩選對目前圖表無效。',
                },
                block: {
                    custom_inactive: '請新增完整條件或選擇其他篩選模式。',
                    current_inactive: '編輯器篩選為空。請選擇其他匯出篩選。',
                    saved_missing: '此已儲存篩選已不可用。',
                    saved_invalid: '無法套用此已儲存篩選。',
                    too_complex: '此篩選過於複雜，無法匯出。',
                    invalid_references: '此篩選參照了缺失的圖表項目。',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} 條 CHECK 條件約束未包含在此匯出中',
                    trigger_aria_other:
                        '{{count}} 條 CHECK 條件約束未包含在此匯出中',
                },
                tooltip: {
                    title_one: '{{count}} 條 CHECK 條件約束已排除',
                    title_other: '{{count}} 條 CHECK 條件約束已排除',
                    excluded_field_one: '此條件約束使用了被篩選排除的欄位。',
                    excluded_field_other:
                        '這些條件約束使用了被篩選排除的欄位。',
                    unverified_one: '無法可靠識別此條件約束所使用的欄位。',
                    unverified_other: '無法可靠識別這些條件約束所使用的欄位。',
                    invalid_expression_one: '無法驗證此條件約束。',
                    invalid_expression_other: '無法驗證這些條件約束。',
                    local_policy:
                        '本機圖表在部分資料表匯出時無法使用 CHECK 分析。',
                    service_unavailable:
                        '分析服務暫時無法使用。未驗證的條件約束已出於謹慎而排除。',
                    unsupported_dialect: '此資料庫方言不支援 CHECK 分析。',
                    resource_limit:
                        '圖表過大，無法分析。未驗證的條件約束已被排除。',
                    show_details: '點一下以查看詳細資料。',
                },
                popover: {
                    title_one: '已排除的 CHECK 條件約束（{{count}}）',
                    title_other: '已排除的 CHECK 條件約束（{{count}}）',
                    close_aria: '關閉 CHECK 排除詳細資料',
                },
                detail: {
                    excluded_field_one: '被篩選排除的欄位：{{field}}',
                    excluded_fields_other: '被篩選排除的欄位：{{fields}}',
                    excluded_field_unknown:
                        '此條件約束使用了被篩選排除的欄位。',
                    unverified: '無法判斷此條件約束的相依性。',
                    invalid_expression: '無法驗證此條件約束。',
                    unsupported_dialect: '此資料庫方言不支援 CHECK 分析。',
                    analysis_unavailable: '無法為此匯出驗證此條件約束。',
                    resource_limit:
                        '由於圖表超出分析限制，無法分析此條件約束。',
                },
            },
            title: '匯出',
            description: '選擇要匯出圖表的格式。',
            back: '返回',
            export: '匯出',
            generated_files: {
                close_preview: '關閉預覽',
                close_preview_aria: '關閉檔案預覽',
            },
            sql: {
                target_step: {
                    title: '匯出 SQL',
                    description: '為您的 {{database}} 圖表選擇目標資料庫。',
                    source_label: '來源資料庫：{{database}}',
                    same_dialect_description: '匯出為 {{database}} DDL',
                    cross_dialect_description:
                        '從 {{source}} 轉換為 {{target}}',
                },
                unsupported_source: {
                    title: '{{database}} 不支援 SQL 匯出',
                    description:
                        'FoxalDB 不支援此資料庫類型的確定性 SQL 匯出。',
                },
                preview_step: {
                    title: 'SQL 預覽',
                    description: '檢視產生的 {{database}} 腳本。',
                    target_label: '目標：{{database}}',
                    generating: '正在產生 {{database}} SQL...',
                    download: '下載 SQL',
                    error: '無法產生 SQL。請再試一次。',
                    empty: '目前圖表未產生 SQL。',
                },
            },
            sections: {
                database: '資料庫',
                framework: '框架',
                portable: '架構',
                visual: '視覺',
            },
            targets: {
                unsupported_framework:
                    '{{framework}} 匯出與圖表的資料庫管理系統不相容',
                sql: {
                    title: 'SQL',
                    description: '目前圖表的資料庫 DDL 腳本',
                    description_generic: '資料庫 DDL 腳本',
                },
                dbml: {
                    title: 'DBML',
                    description: '可攜式 DBML 架構檔案',
                    coming_soon:
                        '檔案匯出即將推出。可在側邊面板查看並複製 DBML。',
                },
                framework: {
                    coming_soon: '計劃在未來的匯出里程碑中提供。',
                },
                diagram_json: {
                    title: 'JSON',
                    description: '可攜式 FoxalDB 圖表檔案',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel 遷移 ZIP 壓縮檔',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma 架構匯出',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core 匯出',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails 架構匯出',
                },
                django: {
                    title: 'Django',
                    description: 'Django 6.1 即插即用應用程式匯出',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 架構套件匯出',
                },
                png: {
                    title: 'PNG',
                    description: '光柵影像',
                },
                jpg: {
                    title: 'JPG',
                    description: '光柵影像',
                },
                svg: {
                    title: 'SVG',
                    description: '圖表的 SVG 快照',
                },
            },
            dbml: {
                preview_step: {
                    description: '檢視產生的 DBML 架構。',
                    generating: '正在產生 DBML...',
                    download: '下載 DBML',
                    error: '無法產生 DBML。請再試一次。',
                    empty: '目前圖表未產生 DBML。',
                },
            },
            json: {
                download_step: {
                    description: '匯出此圖表的可攜式複本。',
                    explanation:
                        '將匯出完整圖表。匯入此檔案會建立新圖表，不會覆寫目前的圖表。',
                    filename_label: '檔案名稱：{{filename}}',
                    download: '下載 JSON',
                    loading: '正在載入 JSON 預覽...',
                    empty: '沒有符合目前匯出篩選條件的資料表或檢視。',
                },
            },
            visual: {
                preview: {
                    title: '預覽',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: '沒有符合目前匯出篩選條件的資料表或檢視。',
                },
                options_step: {
                    description: '選擇如何匯出此 {{format}} 圖片。',
                    explanation: '匯出含即時預覽的篩選後圖表圖片。',
                    show_views: '顯示檢視',
                    show_views_description:
                        '包含通過匯出篩選條件的資料庫檢視。',
                    show_areas: '顯示區域',
                    show_areas_description:
                        '在群組資料表周圍繪製區域框。隱藏區域不會移動資料表。',
                    show_notes: '顯示備註',
                    show_notes_description: '在匯出的圖片上包含圖表備註。',

                    filename_label: '檔案名稱：{{filename}}',
                    extent_label: '匯出範圍',
                    extent_diagram: '完整圖表',
                    extent_diagram_description:
                        '包含目前繪製的完整圖表，包括目前檢視以外的資料表。',
                    extent_viewport: '目前檢視',
                    extent_viewport_description: '僅匯出畫布上目前可見的內容。',
                    scale_label: '縮放',
                    scale_description:
                        '乘以匯出解析度。\n2x 會將像素寬度與高度加倍。',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: '包含背景圖案',
                    pattern_description: '在背景中加入細微的網格圖案。',
                    transparent: '透明背景',
                    transparent_description: '匯出不含純色背景的 PNG。',
                    svg_limitation:
                        '此 SVG 是供瀏覽器使用的圖表快照，\n不是可完全編輯的向量檔。',
                    svg_limitation_aria: '關於 SVG 匯出限制',
                    export: '匯出',
                    generating: '正在產生圖片...',
                    error: '無法匯出圖片，請再試一次。',
                    error_canvas: '找不到可匯出的圖表畫布。',
                    error_too_large:
                        '此圖表過大，無法以 {{scale}} 匯出。請降低縮放或改為匯出目前檢視。',
                    error_empty: '畫布上沒有可匯出的內容。',
                },
            },
            prisma: {
                unsupported_database: '目前資料庫類型不支援 Prisma 匯出。',
                version_step: {
                    title: 'Prisma 版本',
                    description: '選擇 schema.prisma 匯出的 Prisma 主要版本。',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: '建議',
                    prisma_6: 'Prisma 6',
                    continue: '繼續',
                },
                preview_step: {
                    description: '檢視產生的 Prisma 結構描述。',
                    generating: '正在產生 Prisma 結構描述...',
                    download: '下載 schema.prisma',
                    generation_error: '無法產生 Prisma 結構描述。請再試一次。',
                    empty: '目前圖表未產生 Prisma 結構描述。',
                    limitations: '限制',
                    errors: {
                        unsupported_database:
                            '此資料庫類型不支援 Prisma 匯出。',
                        empty_diagram: '圖表沒有可匯出的資料表。',
                        invalid_primary_key: '某個資料表的主鍵設定無效。',
                        unsupported_structural_field:
                            '主鍵或外鍵使用了不支援的欄位類型。',
                        invalid_enum: '無法匯出列舉定義。',
                    },
                    notes: {
                        view_skipped: '資料庫檢視不會匯出到 Prisma 結構描述。',
                        schema_namespace_unsupported:
                            '此匯出不會對應資料表結構描述/命名空間。',
                        unsupported_field_omitted: '已省略部分不支援的欄位。',
                        unsupported_default_omitted:
                            '已省略部分不支援的預設值。',
                        unsupported_index_omitted: '已省略部分索引。',
                        relation_skipped: '無法匯出某個關聯。',
                        relation_degraded: '某個關聯以降低保真度匯出。',
                        composite_fk_unsupported: '不支援複合外鍵。',
                        many_to_many_label_only:
                            '沒有聯結表的多對多關聯僅作為標籤匯出。',
                        set_null_omitted:
                            '在不支援的情況下省略了 ON DELETE SET NULL。',
                        enum_skipped: '無法匯出列舉。',
                        composite_type_skipped: '無法匯出複合類型。',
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
                unsupported_database: '目前的資料庫類型無法使用 EF Core 匯出。',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: '關於此 EF Core 匯出',
                    export_info:
                        '此匯出會產生 EF Core 10 (.NET 10) 模型專案。\n不包含遷移。\n請從匯出的專案使用 EF Core CLI 在本機建立遷移。',
                    explanation:
                        '匯出 EF Core 10（.NET 10）模型專案。資料庫提供者會依目前圖表推斷。不會產生遷移；你可以從匯出的專案在本機建立遷移。',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: '提供者：{{provider}}',
                    migrations_not_generated:
                        '此次匯出不包含遷移。請使用產生的專案，透過 EF Core CLI 在本機建立遷移。',
                    namespace: '命名空間',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        '產生專案的根 C# 命名空間。\n留空則由伺服器依圖表名稱選擇。',
                    namespace_help_aria: '命名空間說明',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext 類別名稱。\n留空則使用 AppDbContext。',
                    db_context_help_aria: 'DbContext 說明',
                    export: '匯出',
                    generating: '正在產生 EF Core 專案…',
                    error_rate_limited: '匯出要求過多。請稍候再試。',
                    error_unexpected: '無法匯出 EF Core 專案。請再試一次。',
                    error_semantic: '無法產生 EF Core 專案。',
                    error_unauthenticated: '必須登入才能匯出 EF Core 專案。',
                    errors: {
                        empty_diagram: '圖表沒有可匯出的資料表。',
                    },
                },
                result_step: {
                    description: '檢視產生的 EF Core 專案。',
                    success: '已產生 EF Core 專案。',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: '提供者：{{provider}}',
                    generated_files: '已產生檔案（{{count}}）',
                    notes: '備註',
                    download_zip: '下載 ZIP',
                    error_unsafe_path: '匯出包含不安全的檔案路徑，因此未下載。',
                    error_empty_files: '匯出未包含任何檔案。',
                },
            },
            rails: {
                unsupported_database: '目前的資料庫類型不支援 Rails 匯出。',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: '關於此 Rails 匯出',
                    export_info:
                        '此匯出是 Rails 8.1 的目前架構基準，不是重建的遷移歷史。請依照產生的 README，套用到新的或既有的 Rails 應用程式。',
                    explanation:
                        '此匯出是 Rails 8.1 的目前架構基準，不是重建的遷移歷史。請依照產生的 README，套用到新的或既有的 Rails 應用程式。',
                    rails_8_1: 'Rails 8.1',
                    provider_label: '提供者：{{provider}}',
                    generating: '正在產生 Rails 套件…',
                    success: '已產生 Rails 8.1 套件。',
                    generated_files: '已產生檔案（{{count}}）',
                    notes_heading: '備註',
                    notes: railsExportNoteMessages,
                    download_zip: '下載 ZIP',
                    retry: '重試',
                    error_semantic: '無法產生 Rails 套件。',
                    error_unauthenticated: '必須登入才能匯出 Rails 套件。',
                    error_invalid_request: '無法匯出此圖表。它可能無效或過大。',
                    error_rate_limited: '匯出要求過多。請稍候再試。',
                    error_unexpected: '無法匯出 Rails 套件。請再試一次。',
                    error_unsafe_path: '匯出包含不安全的檔案路徑，因此未下載。',
                    error_empty_files: '匯出未包含任何檔案。',
                    error_invalid_package: '產生的套件無效，因此未下載。',
                    errors: {
                        empty_diagram: '圖表沒有可匯出的資料表。',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django 匯出目前支援 PostgreSQL、MySQL、MariaDB 和 SQLite。',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: '關於此 Django 匯出',
                    export_info:
                        '此匯出為可直接整合的 Django 應用程式（`foxaldb_models`）。0001_initial.py 是目前結構描述的初始移轉，而非重建的 Django 移轉歷史。針對 Django 6.1.3 的執行階段驗證涵蓋 SQLite、PostgreSQL、MySQL 與 MariaDB。',
                    explanation:
                        '此匯出為可直接整合的 Django 應用程式（`foxaldb_models`）。0001_initial.py 是目前結構描述的初始移轉，而非重建的 Django 移轉歷史。針對 Django 6.1.3 的執行階段驗證涵蓋 SQLite、PostgreSQL、MySQL 與 MariaDB。',
                    django_version: 'Django {{version}}',
                    provider_label: '提供者：{{provider}}',
                    package_type:
                        '套件：可直接整合的 Django 應用程式（`foxaldb_models`）',
                    generating: '正在產生 Django 套件…',
                    success: '已產生 Django 6.1 套件。',
                    generated_files: '產生的檔案（{{count}}）',
                    notes_heading: '備註',
                    warnings_heading: '警告 ({{count}})',
                    adaptations_heading_one: '技術適配',
                    adaptations_heading_other: '技術適配 ({{count}})',
                    path_label: '路徑：{{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: '下載 ZIP',
                    retry: '重試',
                    error_semantic: '無法產生 Django 套件。',
                    error_unauthenticated: '匯出 Django 套件需要登入。',
                    error_invalid_request: '無法匯出圖表。它可能無效或過大。',
                    error_rate_limited: '匯出要求過多。請稍候再試。',
                    error_unexpected: '伺服器上的 Django 匯出失敗。請重試。',
                    error_network: '無法連線到伺服器。請檢查連線後重試。',
                    error_unsafe_path: '匯出包含不安全的檔案路徑，因此未下載。',
                    error_empty_files: '匯出未包含任何檔案。',
                    error_invalid_package: '產生的套件無效，因此未下載。',
                    errors: {
                        unsupported_database:
                            '此資料庫類型不支援 Django 匯出。',
                        empty_diagram: '圖表沒有可匯出的資料表。',
                        unsupported_structural_field:
                            '「{{path}}」上的主鍵欄位無法在 Django 中表示。',
                        mysql_catalog_collision:
                            '移除 catalog 後，「{{path}}」的 MySQL catalog 發生衝突。',
                        mariadb_catalog_collision:
                            '移除 catalog 後，「{{path}}」的 MariaDB catalog 發生衝突。',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle 匯出目前支援 PostgreSQL、MySQL、MariaDB 和 SQLite。',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: '關於此 Drizzle 匯出',
                    export_info:
                        '此匯出是 Drizzle 架構套件。schema.ts 是真實來源。drizzle.config.ts 不含憑證（僅有 dialect、架構路徑與輸出目錄）。不會重建 SQL 遷移歷史。drizzle-kit 執行階段驗證涵蓋 SQLite、PostgreSQL、MySQL 與 MariaDB。',
                    explanation:
                        '此匯出是 Drizzle 架構套件。schema.ts 是真實來源。drizzle.config.ts 不含憑證（僅有 dialect、架構路徑與輸出目錄）。不會重建 SQL 遷移歷史。drizzle-kit 執行階段驗證涵蓋 SQLite、PostgreSQL、MySQL 與 MariaDB。',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: '提供者：{{provider}}',
                    package_type:
                        '套件：Drizzle 架構（schema.ts + drizzle.config.ts）',
                    generating: '正在產生 Drizzle 套件…',
                    success: '已產生 Drizzle 套件。',
                    generated_files: '產生的檔案（{{count}}）',
                    notes_heading: '備註',
                    warnings_heading: '警告 ({{count}})',
                    adaptations_heading_one: '技術適配',
                    adaptations_heading_other: '技術適配 ({{count}})',
                    path_label: '路徑：{{path}}',
                    unknown_note: '傳回了額外的匯出備註，無法本地化。',
                    notes: drizzleExportNoteMessages,
                    download_zip: '下載 ZIP',
                    retry: '重試',
                    error_semantic: '無法產生 Drizzle 套件。',
                    error_unauthenticated: '匯出 Drizzle 套件需要登入。',
                    error_invalid_request: '無法匯出圖表。它可能無效或過大。',
                    error_rate_limited: '匯出要求過多。請稍候再試。',
                    error_unexpected: '伺服器上的 Drizzle 匯出失敗。請重試。',
                    error_network: '無法連線到伺服器。請檢查連線後重試。',
                    error_unsafe_path: '匯出包含不安全的檔案路徑，因此未下載。',
                    error_empty_files: '匯出未包含任何檔案。',
                    error_invalid_package: '產生的套件無效，因此未下載。',
                    errors: {
                        unsupported_database:
                            '此資料庫類型不支援 Drizzle 匯出。',
                        empty_diagram: '圖表沒有可匯出的資料表。',
                        unsupported_structural_field:
                            '「{{path}}」上的主鍵或結構欄位無法在 Drizzle 中表示。',
                        mysql_catalog_collision:
                            '多個 MySQL catalog 包含同一張實體資料表「{{path}}」，無法安全地展平為單一 Drizzle MySQL 架構。',
                        mariadb_catalog_collision:
                            '多個 MariaDB catalog 包含同一張實體資料表「{{path}}」，無法安全地展平為單一 Drizzle MariaDB 架構。',
                    },
                },
            },
            laravel: {
                options_step: {
                    description: '選擇如何匯出 Laravel 遷移。',
                    explanation: '從目前圖表產生包含 Laravel 遷移檔案的 ZIP。',
                    filename_label: '檔案名稱：{{filename}}',
                    laravel_version: 'Laravel 版本',
                    version_recommended: '建議',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy 版本',
                    legacy_warning_description:
                        '此 Laravel 版本不再接收安全性修正。系統會檢查遷移結構，但不再自動測試此版本上的執行。',
                    include_indexes: '包含資料表索引',
                    include_indexes_description:
                        '匯出明確的資料表索引定義。\n欄位層級的唯一約束一律會包含。',
                    include_foreign_keys: '包含外鍵',
                    include_foreign_keys_description:
                        '匯出獨立的外鍵遷移檔案。',
                    export: '匯出',
                    generating: '正在產生 Laravel 遷移...',
                    error: '無法匯出 Laravel 遷移。請再試一次。',
                    error_unauthenticated: '必須登入才能匯出 Laravel 遷移。',
                    error_forbidden: '您沒有權限匯出此圖表。',
                    error_not_found: '找不到此圖表。',
                    error_empty: '此圖表沒有可匯出的資料表。',
                    error_invalid: '無法匯出圖表。請檢查架構後再試。',
                    error_network: '無法連線到伺服器。請檢查網路後再試。',
                },
            },
        },

        export_dialog: {
            title: '匯出',
            description: '選擇匯出圖表的格式。',
            schema_code_section: '架構 / 程式碼',
            visual_section: '視覺',
            sql: {
                title: 'SQL',
                description: '目前圖表的資料庫 DDL 腳本',
                description_generic: '資料庫 DDL 腳本',
            },
            dbml: {
                title: 'DBML',
                coming_soon: '檔案匯出即將推出。請在側邊面板查看並複製 DBML。',
            },
            diagram_json: {
                title: '圖表 JSON',
                description: '可移植的 FoxalDB 圖表檔案',
            },
            laravel_migrations: {
                title: 'Laravel 遷移',
                description: 'Laravel 遷移 ZIP 壓縮檔',
            },
            png: {
                title: 'PNG',
                description: '點陣圖像',
            },
            jpg: {
                title: 'JPG',
                description: '點陣圖像',
            },
            svg: {
                title: 'SVG',
                description: '向量圖像',
            },
        },

        export_sql_dialog: {
            title: '匯出 SQL',
            description: '將圖表 Schema 匯出為 {{databaseType}} 格式的腳本',
            close: '關閉',
            loading: {
                text: 'AI 正在生成 {{databaseType}} 的 SQL...',
                description: '最多需要 30 秒。',
            },
            error: {
                message: '生成 SQL 腳本時發生錯誤。請稍後再試。',
                description:
                    '可以自由使用 OPENAI_TOKEN，詳細說明可參考<0>此處</0>。',
            },
        },

        create_relationship_dialog: {
            title: '新增關聯',
            primary_table: '主表格',
            primary_field: '主欄位',
            referenced_table: '參照表格',
            referenced_field: '參照欄位',
            primary_table_placeholder: '選擇表格',
            primary_field_placeholder: '選擇欄位',
            referenced_table_placeholder: '選擇表格',
            referenced_field_placeholder: '選擇欄位',
            no_tables_found: '未找到表格',
            no_fields_found: '未找到欄位',
            create: '建立',
            cancel: '取消',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: '此結構描述看起來像 {{detected}}，但此圖表是 {{selected}}。',
                    description: '尚不支援跨資料庫匯入。',
                    cancel: '取消',
                },
                ambiguous: {
                    description:
                        '無法自動識別 SQL 方言。請確認如何為目前的 {{selected}} 圖表解讀此結構描述。',
                },
            },
        },
        new_table_schema_dialog: {
            title: '選擇 Schema',
            description: '目前顯示多個 Schema，請為新表格選擇一個。',
            cancel: '取消',
            confirm: '確認',
        },

        update_table_schema_dialog: {
            title: '變更 Schema',
            description: '更新表格「{{tableName}}」的 Schema',
            cancel: '取消',
            confirm: '變更',
        },

        create_table_schema_dialog: {
            title: '建立新 Schema',
            description:
                '尚未存在任何 Schema。建立您的第一個 Schema 來組織您的表格。',
            create: '建立',
            cancel: '取消',
        },
        entry_flow: {
            errors: {
                open_diagram_failed: '無法開啟此圖表。請檢查連線後再試一次。',
                load_local_failed: '無法載入此裝置上的圖表。請再試一次。',
                load_remote_failed: '無法載入您的線上圖表。請再試一次。',
                session_restore_failed: '無法還原您的工作階段。請再試一次。',
            },
            recovery: {
                retry: '重試',
            },
        },
        export_diagram_dialog: {
            title: '匯出圖表',
            description: '選擇匯出格式：',
            format_json: 'JSON',
            cancel: '取消',
            export: '匯出',
            // TODO: Translate
            error: {
                title: 'Error exporting diagram',
                description: '匯出時發生錯誤。請再試一次。',
            },
        },

        import_diagram_dialog: {
            title: '還原圖表',
            description:
                '上傳圖表備份 JSON 檔案。會建立新圖表，不會取代或合併到目前開啟的圖表。',
            cancel: '取消',
            import: '還原',
            error: {
                title: '無法還原圖表',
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
            one_to_one: '一對一',
            one_to_many: '一對多',
            many_to_one: '多對一',
            many_to_many: '多對多',
        },

        canvas_context_menu: {
            new_table: '新建表格',
            new_view: '新檢視',
            new_relationship: '新建關聯',
            new_area: '新區域',
            new_note: '新筆記',
        },

        table_node_context_menu: {
            edit_table: '編輯表格',
            duplicate_table: '複製表格',
            delete_table: '刪除表格',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: '移動到區域',
            no_area: '無區域',
        },

        snap_to_grid_tooltip: '對齊網格（按住 {{key}}）',

        editing_conflict: {
            one: '{{name}} 也在編輯此項目。',
            two: '{{name1}} 和 {{name2}} 也在編輯此項目。',
            many: '{{name}} 和另外 {{count}} 人也在編輯此項目。',
            fallback_name: '協作者',
            last_writer_wins: '變更未被鎖定。最後儲存的編輯生效。',
        },

        tool_tips: {
            double_click_to_edit: '雙擊以編輯',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: '設計、視覺化並分享你的資料庫圖表。',
                support: '直接在瀏覽器中開始，或登入以線上儲存圖表並協作。',
                guest_note: '沒有帳戶時，圖表會留在此瀏覽器中。',
                online_diagram: '登入以開啟此線上圖表。',
            },
            dialog: {
                account_title: '帳戶',
                login_title: '登入 FoxalDB',
                register_title: '建立 FoxalDB 帳戶',
                account_description: '管理目前的工作階段。',
                login_description: '登入以儲存更多圖表並保持同步。',
                register_description: '建立帳戶以儲存更多圖表。',
                checking_session: '正在檢查工作階段...',
                continue_without_account: '免帳號繼續',
                back: '返回',
            },
            login: {
                title: '登入',
                email_label: '電子郵件',
                password_label: '密碼',
                submit: '登入',
                submitting: '正在登入...',
                switch_to_register: '註冊',
                forgot_password: '忘記密碼？',
                no_account: '沒有帳戶？',
            },
            password_visibility: {
                show: '顯示密碼',
                hide: '隱藏密碼',
            },
            register: {
                title: '註冊',
                first_name_label: '名字',
                last_name_label: '姓氏',
                email_label: '電子郵件',
                password_label: '密碼',
                password_confirmation_label: '確認密碼',
                submit: '建立帳戶',
                submitting: '正在建立帳戶...',
                switch_to_login: '登入',
                already_have_account: '已有帳戶？',
                accept_terms:
                    '我接受<terms>使用條款</terms>，並確認已閱讀<privacy>隱私權政策</privacy>。',
                accept_terms_required: '建立帳戶前請接受使用條款。',
            },
            account: {
                signed_in_as: '已登入為',
                logout: '登出',
                back_to_editor: '返回編輯器',
            },
            settings: {
                title: '使用者設定',
                description: '更新您的個人資訊與密碼。',
                change_password_heading: '變更密碼',
                current_password_label: '目前密碼',
                new_password_label: '新密碼',
                password_confirmation_label: '確認新密碼',
                first_name_label: '名字',
                last_name_label: '姓氏',
                email_label: '電子郵件地址',
                email_change_password_hint:
                    '變更電子郵件地址需要輸入目前的密碼。新地址必須完成驗證。',
                email_change_success_description:
                    '電子郵件地址已更新。使用需要已驗證電子郵件的功能前，請先驗證新地址。',
                submit: '儲存變更',
                submitting: '儲存中...',
                success_title: '個人資料已更新',
                success_description: '您的個人資料已儲存。',
                diagram_creation: {
                    heading: '新增圖表',
                    description:
                        '在已登入狀態下建立圖表時，FoxalDB 可使用預設儲存位置或每次詢問。',
                    ask_each_time: '每次詢問我',
                    prefer_device: '預設：此裝置（瀏覽器）',
                    prefer_online: '預設：我的 FoxalDB 帳戶（線上）',
                    saving: '正在儲存偏好設定…',
                    reset_success_title: '偏好設定已更新',
                    reset_success_description: '下次建立圖表時會詢問儲存位置。',
                    save_error_title: '無法儲存偏好設定',
                    save_error_description: '無法更新偏好設定，請再試一次。',
                },
                danger_zone: {
                    title: '危險區域',
                    description:
                        '存取會立即停用。線上帳戶資料可在 90 天內還原。之後會永久刪除。',
                    device_warning:
                        '只儲存在這部裝置上的圖表，不會在你關閉 FoxalDB 帳戶時被刪除。',
                    delete_account: '刪除帳戶',
                    confirm_title: '刪除帳戶',
                    confirm_description:
                        '你的存取會立即結束。你可以在 90 天內還原此帳戶及其符合條件的線上圖表。之後帳戶會永久刪除。只儲存在這部裝置上的圖表仍會留在此瀏覽器中。',
                    current_password_label: '目前密碼',
                    current_password_invalid: '目前密碼不正確。',
                    submit: '刪除帳戶',
                    submitting: '正在刪除帳戶...',
                    failure: '無法刪除你的帳戶。請再試一次。',
                },
            },
            account_recovery: {
                recoverable_description: '此地址與最近刪除的帳戶相關。',
                recoverable_until: '此帳戶可還原至 {{date}}。',
                restore_action: '還原我的帳戶',
                requesting: '正在傳送...',
                instructions_sent:
                    '如果此帳戶可以還原，我們已將還原說明傳送到這個電子郵件地址。',
                unavailable: '此地址無法用來建立帳戶。',
                request_error: '無法傳送還原說明。請再試一次。',
                page_title: 'FoxalDB — 還原帳戶',
                confirm_title: '還原你的帳戶',
                confirm_description:
                    '還原會重新啟用你的帳戶，並找回符合條件的線上圖表。之後你仍需要登入。',
                restoring: '正在還原...',
                restored_title: '你的帳戶已還原。',
                restored_description: '請使用現有密碼登入以繼續。',
                sign_in: '登入',
                invalid_title: '此還原連結無效或已過期。',
                invalid_description: '請在註冊頁面重新要求還原郵件。',
            },
            nav: {
                sign_in: '登入',
                logout: '登出',
                loading: '...',
                user_menu: '帳戶',
                settings: '設定',
                change_language: '語言',
            },
            pages: {
                login_title: 'FoxalDB — 登入',
                register_title: 'FoxalDB — 註冊',
                checking_session: '正在檢查工作階段…',
            },
            verify: {
                page_title: 'FoxalDB — 驗證電子郵件',
                title: '驗證你的電子郵件',
                description:
                    '使用 FoxalDB 線上功能前，請先確認電子郵件地址。你仍保持登入，可以重寄信件或登出。',
                email_label: '電子郵件',
                resend: '重新寄送',
                sending: '正在寄送…',
                sent: '已寄出驗證信。',
                resend_failure: '無法寄出驗證信。請再試一次。',
                cooldown: '{{seconds}} 秒後可以再次寄送。',
                verified_title: '電子郵件已驗證',
                verified_description:
                    '你的電子郵件已驗證。可以使用 FoxalDB 線上功能。',
                verified_continue: '繼續',
                invalid_title: '驗證連結無效',
                invalid_description:
                    '此連結無效或已過期。若仍登入，請重新要求信件。',
                sign_in: '登入',
                logout: '登出',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — 忘記密碼',
                    title: '忘記密碼？',
                    description:
                        '請輸入 FoxalDB 帳戶的電子郵件地址。若帳戶存在，我們會傳送重設連結。',
                    email_label: '電子郵件',
                    send: '傳送重設連結',
                    sending: '傳送中…',
                    sent: '若此電子郵件有對應帳戶，我們已傳送重設連結。',
                    back_to_sign_in: '返回登入',
                },
                reset: {
                    page_title: 'FoxalDB — 重設密碼',
                    title: '重設密碼',
                    email_label: '電子郵件',
                    password_label: '新密碼',
                    password_confirmation_label: '確認新密碼',
                    submit: '重設密碼',
                    submitting: '重設中…',
                    success_title: '密碼已更新',
                    success_description: '您的密碼已重設。請使用新密碼登入。',
                    invalid_title: '連結無效',
                    invalid_description:
                        '此重設連結無效或已過期。請申請新的連結以繼續。',
                    sign_in: '登入',
                },
                errors: {
                    rate_limit: '請求過多。請稍後再試。',
                    server: '無法完成此請求。請重試。',
                },
            },
            errors: {
                first_name_required: '名字為必填項。',
                last_name_required: '姓氏為必填項。',
                generic: '發生錯誤。',
            },
        },

        dbml: {
            ref_format: {
                label: '參考樣式',
                inline: '內嵌參考',
                standard: '標準參考',
                show_inline: '顯示內嵌參考',
                show_standard: '顯示標準參考',
                hint: '選擇匯出的 DBML 中關聯的寫法。',
            },
        },

        merge_wizard: {
            title: '合併',
            description: '要比較的來源',
            source_label: '來源',
            source_hint: '格式會自動辨識。',
            choose_file: '匯入檔案',
            change_file_aria: '已選檔案：{{name}}。另選一個檔案。',
            analyzing: '正在辨識來源…',
            detection: {
                unsupported_description: '此格式不支援合併。',
            },
            compare: '比較',
            comparing: '正在比較…',
            cancel: '取消',
            applying: '正在套用…',
            applied: '已套用合併',
            unavailable: '合併僅適用於已儲存的圖。',
            include_deletions: {
                label: '建議刪除',
                description: '建議從圖中移除比較來源中不存在的元素。',
                warning: '不完整的來源可能會建議刪除它未包含的元素。',
                warning_info_aria: '關於部分來源刪除的說明',
            },
            errors: {
                unable_to_detect: '無法辨識此來源。',
                unsupported_source: '不支援此來源。',
                unsupported_file_extension: '不支援此檔案類型。',
                malformed_source: '無法讀取此來源。',
                invalid_diagram_json: '圖表 JSON 無效。請檢查檔案後重試。',
                malformed_archive: '無法讀取此壓縮檔。',
                unreadable_file: '無法讀取所選檔案。',
                file_too_large: '此檔案太大。',
                malformed_diagram: '無法比較此來源。',
                database_type_mismatch: '此來源與圖的資料庫不一致。',
                payload_too_large: '比較內容太大。',
                analysis_failed: '比較失敗。',
                rate_limit: '比較次數過多。請稍後再試。',
                unauthenticated: '請登入後再比較。',
                forbidden: '你不能比較此圖。',
                unexpected: '比較失敗。',
                autosave_failed: '比較前無法儲存此圖。',
                stale_comparison: '圖已變更。請重新比較。',
                incomplete_selection: '這次比較已過期。請重新比較。',
                project_unreadable: '無法讀取此專案。',
                invalid_resolution: '請選擇有效選項以繼續。',
            },
            apply_errors: {
                malformed_diagram: '無法套用合併。',
                database_type_mismatch: '此來源與圖的資料庫不符。',
                payload_too_large: '合併內容過大。',
                unsupported_source: '不支援此來源。',
                analysis_failed: '合併失敗。',
                rate_limit: '合併嘗試過多。請稍後再試。',
                unauthenticated: '請登入後再合併。',
                forbidden: '你無法合併此圖。',
                unexpected: '合併失敗。',
            },
            preview: {
                canvas_aria: '架構合併圖表預覽',
            },
            result: {
                summary: '合併前請檢查這些變更。',
                change_legend_aria: '變更圖示說明',
                change_legend_title: '圖例',
                operation_detail_aria: '變更詳情',
                changes: '變更',
                preview: '預覽',
                no_differences: '未發現差異',
                done: '完成',
                views_not_compared: '此來源格式無法可靠地比較檢視。',
                analysis_error: '無法檢視這次比較。',
                empty_section: '沒有變更',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '已變更 {{count}} 個屬性',
                properties_changed_other: '已變更 {{count}} 個屬性',
                merge_one: '合併 {{count}} 項變更',
                merge_other: '合併 {{count}} 項變更',
                select_change: '選取變更：{{description}}',
                select_all_section: '選取{{section}}的所有變更',
                attribute_changed: '{{attribute}}已變更',
                empty_value: '無',
                sections: {
                    table: '資料表',
                    field: '欄位',
                    relationship: '關聯',
                    index: '索引',
                    check: 'CHECK 條件約束',
                    view: '檢視',
                },
                merge_disabled_empty: '請至少選擇一項要合併的變更。',
                merge_disabled_conflict: '合併前請先解決所選衝突。',
                merge_disabled_conflicts_one:
                    '合併前必須解決 {{count}} 個衝突。',
                merge_disabled_conflicts_other:
                    '合併前必須解決 {{count}} 個衝突。',
                section_conflict: '此類別包含必須解決的衝突。',
                pk_confirm_title: '確認主鍵變更',
                pk_confirm_description:
                    '此次合併會縮小複合主鍵，並可能改變資料表的唯一性規則。',
                pk_confirm_tables: '受影響的資料表：{{tables}}。',
                warnings: {
                    ambiguous_check_replacement:
                        '由於刪除已關閉，現有 CHECK 條件約束會保留。僅在該新增獨立時才選擇它。',
                    ambiguous_index_replacement:
                        '由於刪除已關閉，現有索引會保留。僅在該新增獨立時才選擇它。',
                    invalid_check: '此 CHECK 運算式無效，無法套用。',
                    unresolved_check: '無法判斷此條件約束使用的欄位。',
                    check_resource_limit:
                        '此 CHECK 運算式過大，無法分析，因此無法套用。',
                    surviving_check_requires_deletion:
                        '此變更需要刪除一個 CHECK 條件約束。',
                    surviving_check_blocks_field_change:
                        '由於無法刪除仍保留的 CHECK 條件約束，此變更已被封鎖。',
                    unresolved_check_requires_deletion:
                        '此變更需要刪除一個未解析的 CHECK 條件約束。',
                    unresolved_check_blocks_field_change:
                        '由於無法證明未解析的 CHECK 條件約束相容，此變更已被封鎖。',
                    unresolved_check_conflicts_with_field_change:
                        '此操作與另一項已選變更不相容。',
                    mutual_field_check:
                        '這些新的欄位檢查互相依賴，必須同時選取。',
                    blocked_prerequisite: '此變更依賴被封鎖的操作。',
                    composite_primary_key_reduction: '此變更會縮小複合主鍵。',
                    composite_primary_key_change: '此變更會修改複合主鍵。',
                    active_conflict: '此操作與另一項已選變更不相容。',
                    blocked: '此操作無法套用。',
                },
                change: {
                    add: '新增',
                    modify: '修改',
                    rename: '重新命名',
                    delete: '刪除',
                },
                action_description: {
                    add: '新增 {{label}}',
                    modify: '修改 {{label}}',
                    rename: '將 {{from}} 重新命名為 {{to}}',
                    delete: '刪除 {{label}}',
                },
                entity: {
                    table: '資料表 {{name}}',
                    view: '檢視 {{name}}',
                },
                cardinality: {
                    one: '一',
                    many: '多',
                },
                attributes: {
                    type: '類型',
                    nullable: '可為空值',
                    primaryKey: '主鍵',
                    unique: '唯一',
                    increment: '自動遞增',
                    isArray: '陣列',
                    length: '長度',
                    precision: '精確度',
                    scale: '小數位數',
                    default: '預設值',
                    comment: '註解',
                    check: '檢查',
                    collation: '定序',
                    name: '名稱',
                    onDelete: '刪除時',
                    onUpdate: '更新時',
                    sourceCardinality: '來源基數',
                    targetCardinality: '目標基數',
                    materialized: '具體化',
                    indexes: '索引已變更',
                    checks: '檢查已變更',
                    dependencies: '相依性已變更',
                    sourceFields: '來源欄位已變更',
                    targetFields: '目標欄位已變更',
                },
            },
        },

        legal: {
            nav: {
                label: '法律資訊',
                legal: '法律聲明',
                privacy: '隱私權政策',
                terms: '使用條款',
                source: '原始碼',
                home: '首頁',
            },
            last_updated: '最近更新：{{date}}',
            pages: {
                legal_title: 'FoxalDB 法律聲明',
                privacy_title: 'FoxalDB 隱私權政策',
                terms_title: 'FoxalDB 使用條款',
            },
        },

        language_select: {
            change_language: '變更語言',
        },

        on: '開啟',
        off: '關閉',
    },
};

export const zh_TWMetadata: LanguageMetadata = {
    name: 'Chinese (Traditional)',
    nativeName: '繁體中文',
    code: 'zh_TW',
    countryCode: 'tw',
};
