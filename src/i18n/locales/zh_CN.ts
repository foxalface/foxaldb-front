import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/zh_CN';
import { djangoExportNoteMessages } from '../django-export-notes/zh_CN';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/zh_CN';

export const zh_CN: LanguageTranslation = {
    translation: {
        validation: {
            required: '必填',
            required_fields: '请填写必填项。',
            invalid_fields: '有些字段需要您的注意。',
            invalid_email: '请输入有效的电子邮箱地址。',
            password_confirmation: '两次输入的密码不一致。',
            invalid: '请检查此字段。',
            too_short: '内容太短。',
            too_long: '内容太长。',
            already_used: '该内容已被使用。',
        },
        errors: {
            network: '网络出现问题。请检查连接后重试。',
            forbidden: '你没有权限执行此操作。',
            not_found: '找不到该内容。',
            server: '我们这边出了问题。请重试。',
            too_many_requests: '请求过多。请稍候再试。',
            unauthenticated: '请登录后继续。',
            session_expired: '会话已过期。请重新登录。',
            invalid_credentials: '电子邮箱或密码不正确。',
            generic: '出了点问题。请重试。',
        },
        toast: {
            close: '关闭',
        },
        canvas_toasts: {
            incompatible_fields_title: '字段类型不兼容',
            incompatible_fields_description: '只能在兼容的字段类型之间创建关系',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML 导出失败',
            generate_failed_description: '无法生成 DBML。',
            empty_field_names:
                '{{tables}} 中没有名称的字段已从 DBML 导出中排除。',
        },
        editor_sidebar: {
            tables: '表',
            refs: '引用',
            dependencies: '依赖关系',
            custom_types: '自定义类型',
            conversations: '对话',
            conversations_unread_aria: '对话中有 {{count}} 条未读消息',
            visuals: '视觉效果',
            activities: '活动',
            share: '分享',
            tags: '标签',
            filters: '筛选',
        },
        menu: {
            actions: {
                diagram: '图表',
                new: '新建...',
                open: '打开...',
                save: '保存',
                import: '导入数据库',
                export: '导出...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: '导出 SQL 语句',
                export_as: '导出为',
                merge: '合并...',
                delete_diagram: '删除',
            },
            edit: {
                edit: '编辑',
                undo: '撤销',
                redo: '重做',
                clear: '清空',
            },
            view: {
                view: '视图',
                show_sidebar: '展示侧边栏',
                hide_sidebar: '隐藏侧边栏',
                hide_cardinality: '隐藏基数',
                show_cardinality: '展示基数',
                show_field_attributes: '展示字段属性',
                hide_field_attributes: '隐藏字段属性',
                zoom_on_scroll: '滚动缩放',
                show_views: '数据库视图',
                theme: '主题',
                show_dependencies: '展示依赖',
                hide_dependencies: '隐藏依赖',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: '帮助',
                docs_website: '文档',
                join_discord: '在 Discord 上加入我们',
            },
        },

        delete_diagram_alert: {
            title: '删除关系图',
            description: '此操作无法撤销。这将永久删除该关系图。',
            description_online:
                '此图表将被删除，并可在 90 天内恢复。之后将被永久删除。',
            cancel: '取消',
            delete: '删除',
            delete_failed: '无法删除该图表。',
        },

        clear_diagram_alert: {
            title: '清除关系图',
            description: '此操作无法撤销。这将永久删除关系图中的所有数据。',
            cancel: '取消',
            clear: '清空',
        },

        diagram_save: {
            failed: '无法保存您的更改。',
            duplicate_tag_name: '已存在同名标签。',
            duplicate_saved_filter_name: '已有同名的已保存筛选。',
            stale_saved_filter: '此已保存筛选已被其他人更改。',
            invalid_saved_filter: '此已保存筛选无效。',
        },

        diagram_access: {
            removed: {
                title: '访问权限已移除',
                description: '您已无法访问此关系图。',
            },
            role_changed_viewer: {
                title: '选择您的数据库',
                description: '为您的新图表选择数据库系统。',
            },
            role_changed_editor: {
                title: 'Edit access granted',
                description:
                    'Your role on this diagram was changed to editor. You can edit again.',
            },
        },

        reorder_diagram_alert: {
            title: '自动排列关系图',
            description: '此操作将重新排列关系图中的所有表。是否要继续？',
            reorder: '自动排列',
            cancel: '取消',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: '复制失败',
                description: '不支持剪贴板',
            },
            failed: {
                title: '复制失败',
                description: '出现问题。请再试一次。',
            },
        },

        theme: {
            system: '系统',
            light: '浅色',
            dark: '深色',
        },

        zoom: {
            on: '启用',
            off: '禁用',
        },

        last_saved: '上次保存时间：',
        saved: '已保存',
        loading_diagram: '加载关系图...',
        deselect_all: '取消全选',
        select_all: '全选',
        delete: '删除',
        clear: '清空',
        show_more: '展开',
        show_less: '收起',
        copy_to_clipboard: '复制到剪切板',
        copied: '复制了！',

        tags: {
            title: '标签',
            assign: '分配标签',
            search: '搜索标签',
            no_results: '没有匹配的标签',
            create_tag: '创建标签',
            open_tags_panel: '打开标签面板',
            empty_state: {
                title: '没有标签',
                description: '标签用于标记表、视图、字段和关系，以便筛选图表。',
                search_description: '请尝试其他搜索词。',
            },
            create_dialog: {
                title: '创建标签',
                description: '标签名称在图表中必须唯一。',
                cancel: '取消',
                confirm_create: '创建',
                confirm_create_and_assign: '创建并分配',
                create_options: '更多创建选项',
            },
        },
        side_panel: {
            view_all_options: '查看所有选项...',
            search_placeholder: '搜索...',
            tags_section: {
                title: '标签',
                add_tag: '添加标签',
                search: '搜索标签',
                collapse: '全部折叠',
                clear: '清除筛选',
                no_results: '没有符合搜索的标签。',
                empty_state: {
                    title: '没有标签',
                    description:
                        '标签用来标记表、视图、字段和关系，以便筛选图。',
                },
                name_placeholder: '标签名称',
                save_name: '保存标签名称',
                empty_name: '请输入标签名称。',
                name_too_long: '标签名称最多 255 个字符。',
                duplicate_name: '已存在同名标签。',
                actions: '标签操作',
                rename: '重命名标签',
                delete: '删除标签',
                assignments: '分配',
                assignment_count_one: '1 个分配',
                assignment_count_other: '{{count}} 个分配',
                unused: '未使用',
                no_assignments: '没有分配',
                remove_assignment: '移除 {{name}} 的分配',
                locate: '定位 {{name}}',
                hidden: '{{name}} 已被当前筛选隐藏。',
                groups: {
                    tables: '表',
                    views: '视图',
                    fields: '字段',
                    relationships: '关系',
                },
                delete_dialog: {
                    title: '删除标签',
                    description:
                        '将删除标签“{{name}}”及其 {{count}} 个分配。使用该标签的筛选可能会改变。表、视图、字段和关系本身不会被删除。',
                    confirm: '删除标签',
                    cancel: '取消',
                },
            },
            filters_section: {
                title: '筛选',
                match_label: '匹配',
                match: {
                    any: '任一',
                    all: '全部',
                    none: '无',
                    any_hint: '至少一个所选标签',
                    all_hint: '每个所选标签',
                    none_hint: '不含所选标签',
                },
                summary: {
                    no_constraint: '没有标签约束',
                    selected: '已选择 {{count}} 个',
                },
                clear: '清除',
                empty: '此图中没有标签',
                tabs: {
                    schemas: '模式',
                },
                areas: {
                    no_constraint: '没有区域约束',
                    empty: '此图表中没有区域',
                    color: '区域颜色',
                },
                schemas: {
                    no_constraint: '没有模式约束',
                    empty: '此图表中没有模式',
                },
                query: {
                    empty: '无条件',
                    empty_state: {
                        title: '无筛选',
                        description: '添加条件或分组以开始',
                        add_condition: '添加条件',
                        add_group: '添加分组',
                    },
                    add: '添加',
                    add_condition: '条件',
                    add_group: '分组',
                    delete_all: '全部删除',
                    delete_condition: '删除条件',
                    delete_group: '删除分组',
                    remove: '删除',
                    status_active: '有效条件',
                    status_incomplete: '不完整条件未应用',
                    collapse_group: '折叠分组',
                    expand_group: '展开分组',
                    group_incomplete_warning: '此分组包含不完整条件',

                    group_operator: '分组运算符',
                    views_hidden:
                        '视图已被「视图」菜单隐藏。此筛选仍可针对视图，但在打开「数据库视图」之前，它们不会出现在画布上。',
                    too_complex: '此筛选过于复杂。请先简化再应用。',
                    target: {
                        label: '对象',
                        table: '表',
                        field: '字段',
                        relationship: '关系',
                        view: '视图',
                    },
                    property: {
                        label: '属性',
                        tag: '标签',
                        area: '区域',
                        schema: '模式',
                        name: '名称',
                    },
                    operator: {
                        label: '运算符',
                        is_any_of: '属于其中之一',
                        is_all_of: '包含全部',
                        is_none_of: '不属于其中任何一个',
                        contains: '包含',
                        does_not_contain: '不包含',
                        starts_with: '开头是',
                        ends_with: '结尾是',
                        is: '等于',
                        is_not: '不等于',
                    },
                    operator_group: {
                        and: '并且',
                        or: '或者',
                    },
                    value: {
                        label: '值',
                        tags: '标签',
                        areas: '区域',
                        schemas: '模式',
                        name_placeholder: '名称',
                        select: '选择',
                        summary_more: '{{name}} +{{count}}',
                        none: '选择值',
                        selected: '已选 {{count}} 项',
                        empty_options: '没有可选项',
                    },
                },
                saved: {
                    tab_editor: '编辑器',
                    tab_saved: '已保存',
                    custom_filter: '自定义筛选',
                    save: '保存',
                    save_as: '另存为',
                    save_menu: '更多保存操作',
                    saved_state: '已保存',
                    unsaved_changes: '未保存的更改',
                    invalid: '无效筛选',
                    invalid_tooltip: '此已保存筛选引用了已不存在的内容。',
                    missing_reference: '此条件引用了已不存在的内容。',
                    definition_changed: '共享的已保存筛选已更改。',
                    detached: '此已保存筛选已被删除。可以另存为新筛选。',
                    reload: '重新加载',
                    search_placeholder: '搜索筛选...',
                    empty_title: '没有已保存的筛选',
                    empty_description: '保存筛选后，可在此图中重复使用。',
                    no_results: '没有符合搜索的已保存筛选。',
                    clear_search: '清除',
                    active: '当前筛选',
                    actions: '{{name}} 的操作',
                    duplicate: '复制',
                    delete: '删除',
                    delete_title: '删除已保存筛选',
                    delete_description: '将删除已保存筛选“{{name}}”。',
                    cancel: '取消',
                    name_label: '筛选名称',
                    name_description: '为这个已保存筛选输入名称。',
                    create_title: '保存筛选',
                    save_as_title: '另存为',
                    empty_name: '请输入名称。',
                    duplicate_name: '已有同名的已保存筛选。',
                    name_too_long: '最多 255 个字符。',
                    unsaved_title: '未保存的更改',
                    unsaved_description: '当前筛选有尚未保存的更改。',
                    unsaved_confirm: '继续',
                    unsaved_cancel: '取消',
                },
            },
            tables_section: {
                tables: '表',
                add_table: '添加表',
                add_view: '添加视图',
                filter: '筛选',
                collapse: '全部折叠',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: '字段',
                    nullable: '可为空？',
                    primary_key: '主键',
                    indexes: '索引',
                    check_constraints: '检查约束',
                    comments: '注释',
                    no_comments: '空',
                    add_field: '添加字段',
                    add_index: '添加索引',
                    add_check: '添加检查',
                    index_select_fields: '选择字段',
                    no_types_found: '未找到类型',
                    field_name: '名称',
                    field_type: '类型',
                    field_actions: {
                        menu_title: '字段选项',
                        attributes: '属性',
                        title: '字段属性',
                        open_discussion: '打开对话',
                        unique: '唯一',
                        auto_increment: '自动递增',
                        comments: '注释',
                        no_comments: '空',
                        delete_field: '删除字段',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: '精度',
                        scale: '小数位',
                    },
                    index_actions: {
                        title: '索引属性',
                        name: '名称',
                        unique: '唯一',
                        index_type: '索引类型',
                        delete_index: '删除索引',
                    },
                    check_constraint_actions: {
                        title: '检查约束',
                        expression: '表达式',
                        delete: '删除检查约束',
                    },
                    table_actions: {
                        title: '表操作',
                        open_discussion: '打开对话',
                        change_schema: '更改模式',
                        add_field: '添加字段',
                        add_index: '添加索引',
                        duplicate_table: '复制表',
                        delete_table: '删除表',
                    },
                },
                empty_state: {
                    title: '没有表',
                    description: '新建表以开始',
                },
            },
            refs_section: {
                refs: '引用',
                filter: '筛选',
                clear: '清除筛选',
                no_results: '未找到符合筛选条件的引用。',
                collapse: '全部折叠',
                add_relationship: '添加关系',
                relationships: '关系',
                dependencies: '依赖关系',
                relationship: {
                    relationship: '关系',
                    primary: '主表',
                    foreign: '关联表',
                    cardinality: '基数',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: '删除',
                    switch_tables: '切换表',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: '操作',
                        open_discussion: '打开对话',
                        delete_relationship: '删除',
                    },
                },
                dependency: {
                    dependency: '依赖',
                    table: '表',
                    dependent_table: '依赖视图',
                    delete_dependency: '删除',
                    dependency_actions: {
                        title: '操作',
                        delete_dependency: '删除',
                    },
                },
                empty_state: {
                    title: '无关系',
                    description: '创建关系以开始',
                },
            },

            areas_section: {
                areas: '区域',
                add_area: '添加区域',
                filter: '筛选',
                clear: '清除筛选',
                no_results: '未找到符合筛选条件的区域。',

                area: {
                    area_actions: {
                        title: '区域操作',
                        edit_name: '编辑名称',
                        delete_area: '删除区域',
                    },
                },
                empty_state: {
                    title: '没有区域',
                    description: '创建区域以开始',
                },
            },

            visuals_section: {
                visuals: '视觉效果',
                tabs: {
                    areas: '区域',
                    notes: '笔记',
                },
            },

            notes_section: {
                filter: '筛选',
                add_note: '添加笔记',
                no_results: '未找到笔记',
                clear: '清除筛选',
                empty_state: {
                    title: '没有笔记',
                    description: '创建笔记以在画布上添加文本注释',
                },
                note: {
                    empty_note: '空笔记',
                    note_actions: {
                        title: '笔记操作',
                        edit_content: '编辑内容',
                        delete_note: '删除笔记',
                    },
                },
            },

            custom_types_section: {
                custom_types: '自定义类型',
                filter: '筛选',
                clear: '清除筛选',
                no_results: '未找到符合筛选条件的自定义类型。',
                new_type: '新类型',
                empty_state: {
                    title: '没有自定义类型',
                    description:
                        '当数据库中有可用的自定义类型时，它们将显示在这里',
                },
                custom_type: {
                    kind: '类型',
                    enum_values: '枚举值',
                    composite_fields: '字段',
                    no_fields: '未定义字段',
                    no_values: '没有定义枚举值',
                    field_name_placeholder: '字段名称',
                    field_type_placeholder: '选择类型',
                    add_field: '添加字段',
                    no_fields_tooltip: '此自定义类型未定义字段',
                    custom_type_actions: {
                        title: '操作',
                        highlight_fields: '高亮字段',
                        delete_custom_type: '删除',
                        clear_field_highlight: '清除高亮',
                    },
                    delete_custom_type: '删除类型',
                },
            },
            conversations_section: {
                title: '对话',
                tabs_label: '对话',
                tabs: {
                    active: '活跃',
                    archives: '已归档',
                },
                loading: '正在加载对话…',
                filter: '筛选',
                clear: '清除筛选',
                no_results_title: '无结果',
                no_results_description: '未找到符合筛选条件的对话。',

                type_filter: {
                    trigger: '类型',
                    label: '按类型筛选',
                    trigger_aria: '按对话类型筛选',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: '重试',
                dismiss: 'Dismiss',
                read_only: '只读',
                deleted_user: '已删除用户',
                unread: {
                    badge_aria: '{{count}} 条未读消息',
                },
                inactive: {
                    title: '对话 unavailable',
                    description:
                        '对话 are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: '暂无对话',
                    active_description: '创建对话以开始',
                    archives_title: 'No archived 对话',
                    archives_description:
                        'Archived 对话 will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load 对话',
                    load_description:
                        'Something went wrong while loading 对话. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: '打开对话',
                    start: '开始对话',
                    pending: '正在开始对话…',
                    diagram_name: '图表',
                    open_aria: '打开 {{name}} 的对话',
                    start_aria: '为 {{name}} 开始对话',
                    open_tooltip: '打开 {{name}} 的对话',
                    start_tooltip: '为 {{name}} 开始对话',
                    pending_tooltip: '正在为 {{name}} 开始对话…',
                    action_tooltip: '对话',
                    unavailable_description: '您无法在此图表上开始对话。',
                    errors: {
                        validation: '此目标不适用于对话。',
                        forbidden: '您没有权限开始此对话。',
                        not_found: '此目标在图表上已不存在。',
                        conflict: '暂时无法开始此对话。请重试。',
                        generic: '无法打开此对话。请重试。',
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
                    message_count: '{{count}} 条消息',
                    no_messages: '暂无消息',
                    last_activity: '最近活动',
                    open_aria: '打开 {{target}} 的对话',
                    focus_target_aria: '在图表中显示 {{target}}',
                    author_tooltip: '{{name}} 的最新消息',
                    author_missing_tooltip: '无作者信息',
                    actions: {
                        menu_aria: '对话选项',
                        open: '打开',
                        delete: '删除',
                    },
                    delete_dialog: {
                        title: '删除对话？',
                        description: '这将永久删除此对话及其所有消息。',
                        cancel: '取消',
                        confirm: '删除',
                        deleting: '正在删除…',
                        errors: {
                            delete_failed: '无法删除此对话。请重试。',
                            forbidden: '您没有删除此对话的权限。',
                            not_found: '此对话已不可用。',
                        },
                    },
                },
                detail: {
                    back: '返回',
                    back_aria: '返回对话列表',
                    loading: '正在加载消息…',
                    loading_more: '正在加载更早的消息…',
                    load_older: '加载更早的消息',
                    new_messages_badge_one: '1 条新消息',
                    new_messages_badge_other: '{{count}} 条新消息',
                    new_messages_badge_label_one: '新消息',
                    new_messages_badge_label_other: '新消息',
                    new_messages_badge_aria_one: '滚动到新消息',
                    new_messages_badge_aria_other: '滚动到 {{count}} 条新消息',
                    empty: {
                        title: '暂无消息',
                        description: '此对话没有任何消息。',
                    },
                    errors: {
                        load_title: '无法加载消息',
                        load_description: '加载消息时出错，请重试。',
                    },
                    archive_banner: {
                        title: '已归档的对话',
                        description: '此对话为只读。无法添加、编辑或删除消息。',
                    },
                    metadata: {
                        status_label: '状态',
                        status_active: '活跃',
                        status_archived: '已归档',
                        message_count_label: '消息数量',
                        message_count: '{{count}} 条消息',
                    },
                    message: {
                        edited: '（已编辑）',
                        edited_aria: '消息已编辑',
                        day_separator: {
                            today: '今天',
                            yesterday: '昨天',
                        },
                        actions: {
                            title: '消息操作',
                            edit: '编辑',
                            delete: '删除',
                        },
                        reactions: {
                            add_aria: '添加表情回应',
                            add_tooltip: '添加表情回应',
                            picker_loading: '正在加载表情选择器…',
                            picker_aria_label: '表情选择器',
                            picker_search_placeholder: '搜索表情…',
                            picker_empty: '未找到表情。',
                            chip_aria: '{{emoji}} 回应，{{count}}',
                            preview_and_others_one: '以及其他 {{count}} 人',
                            preview_and_others_other: '以及其他 {{count}} 人',
                            errors: {
                                generic: '无法更新回应。请重试。',
                                forbidden: '您无权对此消息作出回应。',
                                archived: '此对话已归档，回应为只读。',
                                not_found: '此消息已不可用。',
                                invalid_emoji: '此表情无效。',
                            },
                        },
                    },
                    composer: {
                        label: '消息',
                        placeholder: '撰写消息…',
                        submit: '发送',
                        submitting: '发送中…',
                        form_aria_label: '新对话消息',
                        keyboard_hint: '按 Enter 发送。Shift+Enter 换行。',
                        counter_aria_label: '已使用 {{count}} / {{max}} 个字符',
                        errors: {
                            empty: '请输入要发送的消息。',
                            too_long: '消息不能超过 2000 个字符。',
                            create_failed: '无法发送消息。请重试。',
                        },
                    },
                    edit: {
                        label: '消息',
                        form_aria_label: '编辑对话消息',
                        save: '保存',
                        saving: '保存中…',
                        cancel: '取消',
                        counter_aria_label: '已使用 {{count}} / {{max}} 个字符',
                        errors: {
                            empty: '请输入要保存的消息。',
                            too_long: '消息不能超过 2000 个字符。',
                            update_failed: '无法更新消息。请重试。',
                        },
                    },
                    delete_dialog: {
                        title: '删除消息',
                        description: '确定要删除此消息吗？此操作无法撤销。',
                        cancel: '取消',
                        confirm: '删除',
                        deleting: '删除中…',
                        errors: {
                            delete_failed: '无法删除此消息。请重试。',
                        },
                    },
                    mutation_errors: {
                        forbidden: '您无权更改此消息。',
                        archived: '此对话已归档，为只读状态。',
                        not_found: '此对话或消息已不可用。',
                    },
                },

                targets: {
                    diagram: '图表',
                    table: '表',
                    field: '字段',
                    relationship: '关系',
                    unknown: '对话',
                },
                target_labels: {
                    diagram: '图表',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: '已删除的表',
                    missing_field: '已删除的字段',
                    missing_relationship: '已删除的关系',
                    unknown: '对话',
                },
            },
            activities_section: {
                title: '活动',
                filter: '筛选',
                clear: '清除筛选',
                no_results: '没有与筛选条件匹配的活动。',
                loading: '正在加载活动…',
                retry: '重试',
                type_filter: {
                    trigger: '类型',
                    label: '按类型筛选',
                    trigger_aria: '按活动类型筛选',
                },
                types: {
                    diagram: '图表',
                    table: '表',
                    field: '字段',
                    relationship: '关系',
                    note: '备注',
                    area: '区域',
                    dependency: '依赖',
                },
                you: '你',
                unknown_user: '某人',
                empty_state: {
                    title: '暂无活动',
                    description: '开始编辑以查看最近的更改。',
                },
                errors: {
                    load_failed: '无法加载活动。',
                },
                actions: {
                    add_tables: '{{user}} 添加了表 {{table}}',
                    remove_tables: '{{user}} 删除了一个表',
                    add_field: '{{user}} 添加了字段 {{field}}',
                    remove_field: '{{user}} 删除了一个字段',
                    update_field: '{{user}} 更新了字段 {{field}}',
                    add_relationships: '{{user}} 添加了关系',
                    remove_relationships: '{{user}} 删除了关系',
                    update_relationship: '{{user}} 更新了关系',
                    add_notes: '{{user}} 添加了备注',
                    remove_notes: '{{user}} 删除了备注',
                    add_areas: '{{user}} 添加了区域',
                    remove_areas: '{{user}} 删除了区域',
                    add_dependencies: '{{user}} 添加了依赖',
                    remove_dependencies: '{{user}} 删除了依赖',
                    fallback: '{{user}} 更新了图表',
                },
            },
            share_section: {
                title: '分享',
                tabs_label: '分享选项',
                tabs: {
                    collaborators: '协作者',
                    public_link: '公开链接',
                },
                collaborators: {
                    description:
                        '邀请具有编辑者或查看者权限的协作者。他们必须已有 FoxalDB 账户。',
                    filter: '筛选',
                    clear: '清除筛选',
                    no_results_title: '无结果',
                    no_results_description: '没有符合筛选条件的协作者。',
                    role_filter: {
                        trigger: '角色',
                        label: '按角色筛选',
                        trigger_aria: '按协作者角色筛选',
                    },
                },
                public_link: {
                    title: '公开链接',
                    description: '与拥有链接的任何人分享只读快照。',
                    coming_soon: '即将推出。',
                },
                loading: '正在加载协作者…',
                retry: '重试',
                errors: {
                    load_failed: '无法加载协作者。',
                },
                member_actions: {
                    title: '协作者操作',
                    trigger_aria: '协作者操作',
                    role: '角色',
                    remove: '移除协作者',
                },
            },
        },

        toolbar: {
            zoom_in: '放大',
            zoom_out: '缩小',
            save: '保存',
            show_all: '展示全部',
            undo: '撤销',
            redo: '重做',
            reorder_diagram: '自动排列关系图',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: '突出显示重叠的表',
        },

        new_diagram_dialog: {
            database_selection: {
                title: '选择您的 DBMS',
                description: '为您的新图表选择数据库系统。',
                search_placeholder: '搜索数据库管理系统…',
                search_no_results: '没有与搜索匹配的数据库管理系统。',
                clear_search: '清除搜索',
                primary_group: '主要数据库',
                other_group: '其他数据库',
            },

            destination: {
                aria_label: '新图表的保存位置',
            },

            choose_creation_destination: {
                title: '将图表保存在哪里？',
                description:
                    '选择仅保留在此设备，还是同步到您的 FoxalDB 账户。',
                device_description: '仅保存在此浏览器。适合离线快速草稿。',
                online_description: '保存到账户；在其他设备登录后可用。',
                remember_choice: '下次记住我的选择',
                back: '返回',
                create: '创建图表',
                save_preference_error_title: '未能保存偏好',
                save_preference_error_description:
                    '图表已创建，但无法保存默认保存位置。可在设置中更改。',
            },

            choose_intent: {
                title: '您想做什么？',
                description: '为 {{database}} 创建新图表。',
                create_empty: '创建空白图表',
                create_empty_description: '从零开始，自行添加表。',
                import: '导入',
                import_description: '从文件、粘贴文本或您的数据库。',
                back: '返回',
            },

            choose_import_method: {
                title: '您想如何导入？',
                description: '为您的 {{database}} 图表选择来源。',
                from_file: '文件或粘贴文本',
                from_file_description: 'SQL、DBML、JSON、项目压缩包（.zip）。',
                from_database: '现有数据库',
                from_database_description: '在数据库中运行查询并粘贴结果。',
                back: '返回',
            },

            import_from_database: {
                title: '从现有数据库导入',
                description:
                    '当你没有 SQL 或 DBML 架构文件时使用此选项。在数据库中运行查询，然后将结果粘贴到下方。',
                database_edition: '数据库版本',
                edition_regular: '标准',
                run_query: '在数据库中运行此查询',
                client_sql: 'SQL',
                paste_result: '粘贴结果',
                paste_result_placeholder: '在此粘贴查询结果…',
                check_result: '检查结果',
                valid_result: '结果看起来有效。',
                invalid_result: '无法验证结果。请检查内容后重试。',
                truncated_result:
                    '结果可能被截断。请调整 SQL 客户端设置后重新运行查询。',
                waiting_for_result: '粘贴查询结果以继续。',
                unsupported_database: '此数据库类型不支持架构提取。',
                import_failed: '无法导入数据库架构。请检查结果后重试。',
                back: '返回',
                import: '导入',
            },

            import_schema: {
                title: '粘贴您的架构',
                textarea_label: '架构内容',
                source_placeholder: '粘贴 SQL、DBML 或 JSON，或拖放文件…',
                auto_detect_hint: '我们将自动检测格式。',
                or_divider: '或',
                choose_file: '选择文件',
                choose_file_or_project: '选择文件或项目',
                supported_formats_hint:
                    '支持：SQL、DBML、JSON、项目压缩包（.zip）',
                privacy_info: {
                    link_label: '更多信息…',
                    title: '隐私与支持格式',
                    intro_import:
                        '在选择文件之前，请先了解 FoxalDB 在导入时如何处理您的数据。',
                    intro_merge:
                        '在选择文件之前，请先了解 FoxalDB 在合并时如何处理您的数据。项目压缩包保留在您的设备上；仅将准备好的架构发送以进行比较。',
                    highlights: {
                        no_execution:
                            '导入仅使用静态分析，绝不会执行您的代码。',
                        no_full_upload: '完整的项目压缩包绝不会上传到服务器。',
                        filtered_files:
                            '仅保留与架构相关的文件；.env、vendor/、node_modules/ 和 tests/ 会被排除。',
                    },
                    simple_formats_title: 'SQL、DBML 和 JSON',
                    simple_formats_description:
                        '完全在浏览器中处理。最大文件大小：{{sizeMb}} MB。',
                    project_archives_title: '项目压缩包（.zip）',
                    project_archives_description:
                        '压缩包在本地打开，仅提取与架构相关的文件。最大压缩包大小：{{sizeMb}} MB。',
                    excluded_paths:
                        '永不包含：.env、vendor/、node_modules/、tests/ 及其他与架构无关的源文件。',
                    table: {
                        framework: '框架',
                        files: '分析的文件',
                        processing: '处理方式',
                        processing_local: '仅浏览器',
                        processing_remote: '服务器（需登录）',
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
                change_file_aria: '更改文件，当前：{{name}}',
                selected_file: '已选文件：{{name}}',
                back: '返回',
                import: '导入',
                mismatch: {
                    title: '此架构看起来像 {{detected}}，但您选择了 {{selected}}。',
                    description: '切换到检测到的数据库类型，或返回重新选择。',
                    switch: '切换到 {{database}}',
                    go_back: '返回',
                },
                ambiguous: {
                    title: '选择源 DBMS',
                    multiple_dbms_title: '检测到多个数据库管理系统',
                    selection_help_percentages:
                        '百分比表示每个数据库管理系统的 SQL 方言匹配指数。',
                    selection_help_recommended:
                        '星标表示推荐的数据库管理系统。',
                    selection_help_aria: '有关百分比和推荐的帮助',
                    confidence_explanation:
                        '百分比表示各 DBMS 与检测到的 SQL 方言的匹配指数。',
                    description:
                        '无法自动识别 SQL 方言。请确认此架构来自哪个 DBMS。',
                    choose_source: '选择源 DBMS',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}}（{{percent}}% 置信度，自动检测）',
                    recommended_tooltip: '推荐的数据库管理系统',
                    recommended_aria: '{{database}}，自动检测的 DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS 不匹配',
                        mismatch_description:
                            '文件显示为 {{detected}}，但您选择的是 {{selected}}。',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description: '请选择要用于此导入的选项。',
                        selection_help_percentages:
                            '百分比表示每个数据库管理系统的匹配指数。',
                        selection_help_recommended:
                            '星标表示文件中指示的数据库管理系统。',
                        selection_help_aria: '有关百分比和推荐的帮助',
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
                    dialect: '已检测到 {{database}}',
                    dbml: '已检测到 DBML',
                    metadata_json: '已检测到元数据 JSON',
                    diagram_json: '已检测到图表 JSON',
                    invalid_diagram_json: '无效的图表 JSON',
                    sql_ambiguous_title: '已检测到 SQL',
                    sql_ambiguous_description: '无法识别数据库。',
                    clickhouse_unsupported: '检测到 ClickHouse SQL',
                    unsupported: '不支持的格式',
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
                    analyzing_project: '正在分析项目压缩包…',
                    detected: '已检测到 {{framework}} 项目',
                    migrations_found_one: '找到 {{count}} 个迁移',
                    migrations_found_other: '找到 {{count}} 个迁移',
                    schema_files_found_one: '找到 {{count}} 个架构文件',
                    schema_files_found_other: '找到 {{count}} 个架构文件',
                    model_snapshots_found_one: '找到 {{count}} 个模型快照',
                    model_snapshots_found_other: '找到 {{count}} 个模型快照',
                    sql_migrations_found_one: '找到 {{count}} 个 SQL 迁移',
                    sql_migrations_found_other: '找到 {{count}} 个 SQL 迁移',
                    migrations_button_one: '找到 {{count}} 个迁移',
                    migrations_button_other: '找到 {{count}} 个迁移',
                    schema_files_button_one: '找到 {{count}} 个架构文件',
                    schema_files_button_other: '找到 {{count}} 个架构文件',
                    model_snapshots_button_one: '找到 {{count}} 个模型快照',
                    model_snapshots_button_other: '找到 {{count}} 个模型快照',
                    sql_migrations_button_one: '找到 {{count}} 个 SQL 迁移',
                    sql_migrations_button_other: '找到 {{count}} 个 SQL 迁移',
                    multiple_projects_title: '检测到多个数据库架构',
                    multiple_projects_description:
                        '此压缩包包含多个受支持的数据库项目。请选择要导入的项目。',
                    multiple_database_groups_title: '检测到多个数据库架构',
                    multiple_database_groups_description:
                        '此项目包含多个数据库架构。请选择要导入的架构。',
                    choose_database_group: '选择数据库架构',
                    group_recommended_aria: '推荐 {{label}}',
                    group_recommended_tooltip: '推荐架构',
                    choose_project: '选择项目',
                    unsupported_project: '不支持的项目压缩包',
                    unsupported_project_description:
                        '在此压缩包中未找到受支持的 Laravel、Prisma、Drizzle、Rails、Entity Framework Core 或 Django 数据库项目。',
                    project_root: '项目根目录：{{path}}',
                    sign_in_to_import_framework:
                        '导入功能可用后，请登录以导入 {{framework}} 项目。',
                    remote_processing_notice:
                        '导入功能可用后，将仅处理与架构相关的文件。',
                    remote_processing_scope:
                        '绝不会上传完整压缩包或无关源代码。',
                    remote_processing_security:
                        '分析是静态的，不会执行上传的代码。',
                },
                errors: {
                    unreadable_file: '无法读取所选文件。',
                    malformed_json: '无法解析 JSON 内容。',
                    unsupported: '此格式不支持架构导入。',
                    diagram_json: '图表 JSON 可通过图表文件选项导入。',
                    clickhouse_unsupported:
                        'ClickHouse 不支持 SQL DDL 导入。请使用 DBML 或从现有数据库导入。',
                    file_too_large: '所选文件大于 5 MB。',
                    archive_too_large: '所选项目压缩包大于 50 MB。',
                    archive_invalid: '所选文件不是有效的项目压缩包。',
                    unsupported_file_extension:
                        '仅支持 .sql、.dbml、.json 和 .zip 项目压缩包。',
                    import_failed: '无法导入架构。请检查内容后重试。',
                    invalid_diagram_json: '图表 JSON 无效。请检查文件后重试。',
                    invalid_diagram_json_hint: '请检查文件后重试。',
                    project_import: {
                        unauthenticated: '请登录以导入此项目框架。',
                        parser_unavailable:
                            '此项目框架目前无法导入。请稍后重试。',
                        unsafe_path: '此项目包中的文件路径不被允许。',
                        duplicate_path: '此项目包包含重复的文件路径。',
                        disallowed_file: '项目包包含所选框架不允许的文件。',
                        missing_evidence:
                            '项目包未包含所选框架所需的足够架构文件。',
                        bundle_too_many_files: '项目包包含过多文件。',
                        bundle_file_too_large: '项目包中的某个文件过大。',
                        bundle_total_too_large: '项目包总体过大。',
                        parse_failed: '无法解析项目架构。请检查归档后重试。',
                        network_failure:
                            '无法完成项目导入请求。请检查网络连接后重试。',
                        remote_failure:
                            '项目导入服务返回意外错误。请稍后重试。',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS 说明',
                    title: '说明',
                    step_1: '前往 工具 > 选项 > 查询结果 > SQL Server。',
                    // TODO: Add translations
                    step_2: '如果您使用“Result to Grid”功能，请将非 XML 数据的最大提取字符数更改为 9999999。',
                },
            },

            cancel: '取消',
            back: '上一步',
            empty_diagram: '空数据库',
            continue: '下一步',
            import: '导入',
        },

        share_diagram_dialog: {
            title: '共享图表',
            description: '为您的新图表选择数据库系统。',
            share_button: '共享',
            empty_members: '暂无协作者。',
            remove: '移除',
            roles: {
                owner: '所有者',
                editor: '编辑者',
                viewer: '查看者',
            },
            add_member: {
                title: '添加协作者',
                email_label: '电子邮件',
                email_placeholder: '电子邮件地址',
                add: '添加',
                adding: '正在添加…',
                cancel: '取消',
                success: '共享已更新。',
                helper: '已有 FoxalDB 账户的人会立即获得访问权限。否则，我们会为该邮箱创建邀请。角色可在共享面板中更改。',
            },
            invitations: {
                heading: '待处理邀请',
                pending: '待处理',
                expired: '已过期',
                expires: '于 {{date}} 过期',
                resend: '重新发送',
                resending: '正在重新发送…',
                renewed: '邀请已更新。',
                revoke: '撤销邀请',
                role_failed: '无法更改邀请角色。',
                resend_failed: '无法更新邀请。',
                resend_limited: '请稍后再重新发送此邀请。',
                revoke_failed: '无法撤销邀请。',
                load_failed: '无法加载邀请。',
            },
            errors: {
                load_failed: '无法加载协作者。',
                add_failed: '无法添加协作者。',
                role_failed: '无法更改协作者的角色。',
                remove_failed: '无法移除协作者。',
            },
        },

        diagram_invitation: {
            title: '图表邀请',
            loading: '正在加载邀请…',
            invited_by: '邀请人',
            diagram: '图表',
            role: '角色',
            sent_to: '发送至',
            expires: '到期时间',
            create_account: '创建账户',
            sign_in: '登录',
            back: '返回',
            wrong_account:
                '此邀请发送给 {{invitedEmail}}。你当前登录的是 {{currentEmail}}。',
            switch_account: '退出并切换账户',
            accept: '接受邀请',
            accepting: '正在接受…',
            accepted: '此邀请已被接受。',
            open_diagram: '打开图表',
            expired: '此邀请已过期。',
            revoked: '此邀请已被撤销。',
            invalid: '此邀请链接无效。',
            retry: '重试',
            generic_error: '出了点问题。请重试。',
        },

        diagram_role: {
            owner: '所有者',
            editor: '编辑者',
            viewer: '查看者',
        },

        editor_role: {
            view_only: '仅查看',
        },

        open_diagram_dialog: {
            title: '打开图表',
            description: '请从下方列表中选择要打开的图表。',
            tabs: {
                device: '此设备',
                online: '在线',
            },
            local_storage_indicator: {
                description: '此图表仅保存在此浏览器中。',
            },
            empty: {
                device: '此设备上没有图表。',
                online: '没有在线图表。',
                online_role_filter: '该角色没有在线图表。',
            },
            role_filter: {
                all: '所有角色',
                popover_title: '按角色筛选',
                filter_button_aria: '打开角色筛选',
                clear: '清除筛选',
            },
            guest_online_disabled: '登录以访问您的在线图表。',
            table_columns: {
                database: '数据库',
                name: '图表',
                role: '角色',
                created_at: '创建时间',
                last_modified: '修改时间',
                tables_count: '表',
                actions: '操作',
            },
            cancel: '取消',
            open: '打开',
            new_diagram: '新建图表',
            put_online: {
                label: '上线',
                copy: '复制',
                move: '移动',
                sign_in_required: '登录以将此图表上线',
            },
            errors: {
                put_online_failed: '无法将图表上线。',
                duplicate_failed: '无法复制图表。',
                copy_to_device_failed: '无法将图表复制到此设备。',
            },
            diagram_actions: {
                open: '打开',
                duplicate: '复制',
                copy_to_device: '复制到此设备',
                delete: '删除',
            },
        },

        export_wizard: {
            filter: {
                back: '返回',
                mode: {
                    none: '无筛选',
                    current: '当前筛选',
                    custom: '自定义筛选',
                    saved: '已保存筛选',
                },
                trigger: {
                    none: '导出筛选',
                    current: '编辑器当前筛选',
                    custom: '自定义导出筛选',
                    saved: '已保存筛选：{{name}}',
                    saved_missing: '已保存筛选不可用',
                },
                custom: {
                    use_draft: '使用此自定义筛选',
                },
                saved: {
                    search_placeholder: '搜索筛选…',
                    search_aria: '搜索已保存筛选',
                    empty: '尚无已保存筛选。',
                    invalid: '此已保存筛选对当前图表无效。',
                },
                block: {
                    custom_inactive: '请添加完整条件或选择其他筛选模式。',
                    current_inactive: '编辑器筛选为空。请选择其他导出筛选。',
                    saved_missing: '此已保存筛选已不可用。',
                    saved_invalid: '无法应用此已保存筛选。',
                    too_complex: '此筛选过于复杂，无法导出。',
                    invalid_references: '此筛选引用了缺失的图表项。',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one: '{{count}} 条 CHECK 约束未包含在此导出中',
                    trigger_aria_other:
                        '{{count}} 条 CHECK 约束未包含在此导出中',
                },
                tooltip: {
                    title_one: '{{count}} 条 CHECK 约束已排除',
                    title_other: '{{count}} 条 CHECK 约束已排除',
                    excluded_field_one: '此约束使用了被筛选排除的字段。',
                    excluded_field_other: '这些约束使用了被筛选排除的字段。',
                    unverified_one: '无法可靠识别此约束所使用的字段。',
                    unverified_other: '无法可靠识别这些约束所使用的字段。',
                    invalid_expression_one: '无法验证此约束。',
                    invalid_expression_other: '无法验证这些约束。',
                    local_policy: '本地图表在部分表导出时无法使用 CHECK 分析。',
                    service_unavailable:
                        '分析服务暂时不可用。未验证的约束已出于谨慎而排除。',
                    unsupported_dialect: '此数据库方言不支持 CHECK 分析。',
                    resource_limit:
                        '图表过大，无法分析。未验证的约束已被排除。',
                    show_details: '点击查看详情。',
                },
                popover: {
                    title_one: '已排除的 CHECK 约束（{{count}}）',
                    title_other: '已排除的 CHECK 约束（{{count}}）',
                    close_aria: '关闭 CHECK 排除详情',
                },
                detail: {
                    excluded_field_one: '被筛选排除的字段：{{field}}',
                    excluded_fields_other: '被筛选排除的字段：{{fields}}',
                    excluded_field_unknown: '此约束使用了被筛选排除的字段。',
                    unverified: '无法确定此约束的依赖关系。',
                    invalid_expression: '无法验证此约束。',
                    unsupported_dialect: '此数据库方言不支持 CHECK 分析。',
                    analysis_unavailable: '无法为此导出验证此约束。',
                    resource_limit: '由于图表超出分析限制，无法分析此约束。',
                },
            },
            title: '导出',
            description: '选择要导出图表的格式。',
            back: '返回',
            export: '导出',
            generated_files: {
                close_preview: '关闭预览',
                close_preview_aria: '关闭文件预览',
            },
            sql: {
                target_step: {
                    title: '导出 SQL',
                    description: '为您的 {{database}} 图表选择目标数据库。',
                    source_label: '源数据库：{{database}}',
                    same_dialect_description: '导出为 {{database}} DDL',
                    cross_dialect_description:
                        '从 {{source}} 转换为 {{target}}',
                },
                unsupported_source: {
                    title: '{{database}} 不支持 SQL 导出',
                    description:
                        'FoxalDB 不支持对此数据库类型进行确定性 SQL 导出。',
                },
                preview_step: {
                    title: 'SQL 预览',
                    description: '查看生成的 {{database}} 脚本。',
                    target_label: '目标：{{database}}',
                    generating: '正在生成 {{database}} SQL...',
                    download: '下载 SQL',
                    error: '无法生成 SQL。请重试。',
                    empty: '当前图表未生成 SQL。',
                },
            },
            sections: {
                database: '数据库',
                framework: '框架',
                portable: '架构',
                visual: '视觉',
            },
            targets: {
                unsupported_framework:
                    '{{framework}} 导出与图表的数据库管理系统不兼容',
                sql: {
                    title: 'SQL',
                    description: '当前图表的数据库 DDL 脚本',
                    description_generic: '数据库 DDL 脚本',
                },
                dbml: {
                    title: 'DBML',
                    description: '便携式 DBML 架构文件',
                    coming_soon:
                        '文件导出即将推出。可在侧边栏查看并复制 DBML。',
                },
                framework: {
                    coming_soon: '计划在未来的导出里程碑中提供。',
                },
                diagram_json: {
                    title: 'JSON',
                    description: '便携式 FoxalDB 图表文件',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel 迁移 ZIP 压缩包',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma 架构导出',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core 导出',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails 架构导出',
                },
                django: {
                    title: 'Django',
                    description: 'Django 6.1 即插即用应用导出',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 架构包导出',
                },
                png: {
                    title: 'PNG',
                    description: '光栅图像',
                },
                jpg: {
                    title: 'JPG',
                    description: '光栅图像',
                },
                svg: {
                    title: 'SVG',
                    description: '图表的 SVG 快照',
                },
            },
            dbml: {
                preview_step: {
                    description: '查看生成的 DBML 架构。',
                    generating: '正在生成 DBML...',
                    download: '下载 DBML',
                    error: '无法生成 DBML。请重试。',
                    empty: '当前图表未生成 DBML。',
                },
            },
            json: {
                download_step: {
                    description: '导出此图表的可移植副本。',
                    explanation:
                        '将导出完整图表。导入此文件会创建新图表，不会覆盖当前图表。',
                    filename_label: '文件名：{{filename}}',
                    download: '下载 JSON',
                    loading: '正在加载 JSON 预览...',
                    empty: '没有与当前导出筛选条件匹配的表或视图。',
                },
            },
            visual: {
                preview: {
                    title: '预览',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: '没有与当前导出筛选条件匹配的表或视图。',
                },
                options_step: {
                    description: '选择如何导出此 {{format}} 图片。',
                    explanation: '导出带实时预览的筛选后图表图片。',
                    show_views: '显示视图',
                    show_views_description:
                        '包含通过导出筛选条件的数据库视图。',
                    show_areas: '显示区域',
                    show_areas_description:
                        '在分组表周围绘制区域框。隐藏区域不会移动表。',
                    show_notes: '显示备注',
                    show_notes_description: '在导出的图片上包含图表备注。',

                    filename_label: '文件名：{{filename}}',
                    extent_label: '导出范围',
                    extent_diagram: '完整图表',
                    extent_diagram_description:
                        '包含当前渲染的完整图表，包括当前视图之外的表。',
                    extent_viewport: '当前视图',
                    extent_viewport_description: '仅导出画布上当前可见的内容。',
                    scale_label: '缩放',
                    scale_description:
                        '乘以导出分辨率。\n2x 会将像素宽度和高度加倍。',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: '包含背景图案',
                    pattern_description: '在背景中添加细微的网格图案。',
                    transparent: '透明背景',
                    transparent_description: '导出不带纯色背景的 PNG。',
                    svg_limitation:
                        '此 SVG 是供浏览器使用的图表快照，\n不是可完全编辑的矢量文件。',
                    svg_limitation_aria: '关于 SVG 导出限制',
                    export: '导出',
                    generating: '正在生成图片...',
                    error: '无法导出图片，请重试。',
                    error_canvas: '找不到可导出的图表画布。',
                    error_too_large:
                        '此图表过大，无法以 {{scale}} 导出。请降低缩放或改为导出当前视图。',
                    error_empty: '画布上没有可导出的内容。',
                },
            },
            prisma: {
                unsupported_database: '当前数据库类型不支持 Prisma 导出。',
                version_step: {
                    title: 'Prisma 版本',
                    description: '选择 schema.prisma 导出的 Prisma 主版本。',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: '推荐',
                    prisma_6: 'Prisma 6',
                    continue: '继续',
                },
                preview_step: {
                    description: '查看生成的 Prisma 架构。',
                    generating: '正在生成 Prisma 架构...',
                    download: '下载 schema.prisma',
                    generation_error: '无法生成 Prisma 架构。请重试。',
                    empty: '当前图表未生成 Prisma 架构。',
                    limitations: '限制',
                    errors: {
                        unsupported_database:
                            '此数据库类型不支持 Prisma 导出。',
                        empty_diagram: '图表没有可导出的表。',
                        invalid_primary_key: '某表的主键配置无效。',
                        unsupported_structural_field:
                            '主键或外键使用了不支持的字段类型。',
                        invalid_enum: '无法导出枚举定义。',
                    },
                    notes: {
                        view_skipped: '数据库视图不会导出到 Prisma 架构。',
                        schema_namespace_unsupported:
                            '此导出不会映射表架构/命名空间。',
                        unsupported_field_omitted: '已省略部分不支持的字段。',
                        unsupported_default_omitted:
                            '已省略部分不支持的默认值。',
                        unsupported_index_omitted: '已省略部分索引。',
                        relation_skipped: '无法导出某个关系。',
                        relation_degraded: '某个关系以降低保真度导出。',
                        composite_fk_unsupported: '不支持复合外键。',
                        many_to_many_label_only:
                            '没有联结表的多对多关系仅作为标签导出。',
                        set_null_omitted:
                            '在不支持的情况下省略了 ON DELETE SET NULL。',
                        enum_skipped: '无法导出枚举。',
                        composite_type_skipped: '无法导出复合类型。',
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
                unsupported_database: '当前数据库类型不支持 EF Core 导出。',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: '关于此 EF Core 导出',
                    export_info:
                        '此导出会生成 EF Core 10 (.NET 10) 模型项目。\n不包含迁移。\n请从导出的项目使用 EF Core CLI 在本地创建迁移。',
                    explanation:
                        '导出 EF Core 10（.NET 10）模型项目。数据库提供程序由当前图推断。不会生成迁移；你可以在导出的项目中于本地创建迁移。',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: '提供程序：{{provider}}',
                    migrations_not_generated:
                        '此次导出不包含迁移。请使用生成的项目，通过 EF Core CLI 在本地创建迁移。',
                    namespace: '命名空间',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        '生成项目的根 C# 命名空间。\n留空则由服务器根据图名称选择。',
                    namespace_help_aria: '命名空间帮助',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext 类名。\n留空则使用 AppDbContext。',
                    db_context_help_aria: 'DbContext 帮助',
                    export: '导出',
                    generating: '正在生成 EF Core 项目…',
                    error_rate_limited: '导出请求过多。请稍候再试。',
                    error_unexpected: '无法导出 EF Core 项目。请重试。',
                    error_semantic: '无法生成 EF Core 项目。',
                    error_unauthenticated: '需要登录才能导出 EF Core 项目。',
                    errors: {
                        empty_diagram: '图表没有可导出的表。',
                    },
                },
                result_step: {
                    description: '查看生成的 EF Core 项目。',
                    success: '已生成 EF Core 项目。',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: '提供程序：{{provider}}',
                    generated_files: '已生成文件（{{count}}）',
                    notes: '备注',
                    download_zip: '下载 ZIP',
                    error_unsafe_path: '导出包含不安全的文件路径，因此未下载。',
                    error_empty_files: '导出未包含任何文件。',
                },
            },
            rails: {
                unsupported_database: '当前数据库类型不支持 Rails 导出。',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: '关于此 Rails 导出',
                    export_info:
                        '此导出是 Rails 8.1 的当前架构基线，不是重建的迁移历史。请按生成的 README 将其应用到新的或现有的 Rails 应用。',
                    explanation:
                        '此导出是 Rails 8.1 的当前架构基线，不是重建的迁移历史。请按生成的 README 将其应用到新的或现有的 Rails 应用。',
                    rails_8_1: 'Rails 8.1',
                    provider_label: '提供程序：{{provider}}',
                    generating: '正在生成 Rails 包…',
                    success: '已生成 Rails 8.1 包。',
                    generated_files: '已生成文件（{{count}}）',
                    notes_heading: '说明',
                    notes: railsExportNoteMessages,
                    download_zip: '下载 ZIP',
                    retry: '重试',
                    error_semantic: '无法生成 Rails 包。',
                    error_unauthenticated: '需要登录才能导出 Rails 包。',
                    error_invalid_request:
                        '无法导出该图表。它可能无效或体积过大。',
                    error_rate_limited: '导出请求过多。请稍候再试。',
                    error_unexpected: '无法导出 Rails 包。请重试。',
                    error_unsafe_path: '导出包含不安全的文件路径，因此未下载。',
                    error_empty_files: '导出未包含任何文件。',
                    error_invalid_package: '生成的包无效，因此未下载。',
                    errors: {
                        empty_diagram: '图表没有可导出的表。',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django 导出目前支持 PostgreSQL、MySQL、MariaDB 和 SQLite。',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: '关于此 Django 导出',
                    export_info:
                        '此导出为可直接集成的 Django 应用（`foxaldb_models`）。0001_initial.py 是当前模式的初始迁移，而非重建的 Django 迁移历史。针对 Django 6.1.3 的运行时验证覆盖 SQLite、PostgreSQL、MySQL 和 MariaDB。',
                    explanation:
                        '此导出为可直接集成的 Django 应用（`foxaldb_models`）。0001_initial.py 是当前模式的初始迁移，而非重建的 Django 迁移历史。针对 Django 6.1.3 的运行时验证覆盖 SQLite、PostgreSQL、MySQL 和 MariaDB。',
                    django_version: 'Django {{version}}',
                    provider_label: '提供程序：{{provider}}',
                    package_type:
                        '包：可直接集成的 Django 应用（`foxaldb_models`）',
                    generating: '正在生成 Django 包…',
                    success: '已生成 Django 6.1 包。',
                    generated_files: '生成的文件（{{count}}）',
                    notes_heading: '说明',
                    warnings_heading: '警告 ({{count}})',
                    adaptations_heading_one: '技术适配',
                    adaptations_heading_other: '技术适配 ({{count}})',
                    path_label: '路径：{{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: '下载 ZIP',
                    retry: '重试',
                    error_semantic: '无法生成 Django 包。',
                    error_unauthenticated: '导出 Django 包需要登录。',
                    error_invalid_request: '无法导出图表。它可能无效或过大。',
                    error_rate_limited: '导出请求过多。请稍候再试。',
                    error_unexpected: '服务器上的 Django 导出失败。请重试。',
                    error_network: '无法连接到服务器。请检查网络后重试。',
                    error_unsafe_path: '导出包含不安全的文件路径，因此未下载。',
                    error_empty_files: '导出未包含任何文件。',
                    error_invalid_package: '生成的包无效，因此未下载。',
                    errors: {
                        unsupported_database:
                            '此数据库类型不支持 Django 导出。',
                        empty_diagram: '图表没有可导出的表。',
                        unsupported_structural_field:
                            '「{{path}}」上的主键字段无法在 Django 中表示。',
                        mysql_catalog_collision:
                            '移除 catalog 后，「{{path}}」的 MySQL catalog 发生冲突。',
                        mariadb_catalog_collision:
                            '移除 catalog 后，「{{path}}」的 MariaDB catalog 发生冲突。',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle 导出目前支持 PostgreSQL、MySQL、MariaDB 和 SQLite。',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: '关于此 Drizzle 导出',
                    export_info:
                        '此导出是 Drizzle 架构包。schema.ts 是事实来源。drizzle.config.ts 不含凭据（仅有 dialect、架构路径和输出目录）。不会重建 SQL 迁移历史。drizzle-kit 运行时校验覆盖 SQLite、PostgreSQL、MySQL 和 MariaDB。',
                    explanation:
                        '此导出是 Drizzle 架构包。schema.ts 是事实来源。drizzle.config.ts 不含凭据（仅有 dialect、架构路径和输出目录）。不会重建 SQL 迁移历史。drizzle-kit 运行时校验覆盖 SQLite、PostgreSQL、MySQL 和 MariaDB。',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: '提供程序：{{provider}}',
                    package_type:
                        '包：Drizzle 架构（schema.ts + drizzle.config.ts）',
                    generating: '正在生成 Drizzle 包…',
                    success: '已生成 Drizzle 包。',
                    generated_files: '生成的文件（{{count}}）',
                    notes_heading: '说明',
                    warnings_heading: '警告 ({{count}})',
                    adaptations_heading_one: '技术适配',
                    adaptations_heading_other: '技术适配 ({{count}})',
                    path_label: '路径：{{path}}',
                    unknown_note: '返回了一条额外的导出说明，无法本地化。',
                    notes: drizzleExportNoteMessages,
                    download_zip: '下载 ZIP',
                    retry: '重试',
                    error_semantic: '无法生成 Drizzle 包。',
                    error_unauthenticated: '导出 Drizzle 包需要登录。',
                    error_invalid_request: '无法导出图表。它可能无效或过大。',
                    error_rate_limited: '导出请求过多。请稍候再试。',
                    error_unexpected: '服务器上的 Drizzle 导出失败。请重试。',
                    error_network: '无法连接到服务器。请检查网络后重试。',
                    error_unsafe_path: '导出包含不安全的文件路径，因此未下载。',
                    error_empty_files: '导出未包含任何文件。',
                    error_invalid_package: '生成的包无效，因此未下载。',
                    errors: {
                        unsupported_database:
                            '此数据库类型不支持 Drizzle 导出。',
                        empty_diagram: '图表没有可导出的表。',
                        unsupported_structural_field:
                            '「{{path}}」上的主键或结构字段无法在 Drizzle 中表示。',
                        mysql_catalog_collision:
                            '多个 MySQL catalog 包含同一张物理表「{{path}}」，无法安全地展平为单个 Drizzle MySQL 架构。',
                        mariadb_catalog_collision:
                            '多个 MariaDB catalog 包含同一张物理表「{{path}}」，无法安全地展平为单个 Drizzle MariaDB 架构。',
                    },
                },
            },
            laravel: {
                options_step: {
                    description: '选择如何导出 Laravel 迁移。',
                    explanation:
                        '根据当前图表生成包含 Laravel 迁移文件的 ZIP。',
                    filename_label: '文件名：{{filename}}',
                    laravel_version: 'Laravel 版本',
                    version_recommended: '推荐',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy 版本',
                    legacy_warning_description:
                        '此 Laravel 版本不再接收安全修复。系统会检查迁移结构，但不再自动测试该版本上的执行。',
                    include_indexes: '包含表索引',
                    include_indexes_description:
                        '导出显式表索引定义。\n字段级唯一约束始终包含。',
                    include_foreign_keys: '包含外键',
                    include_foreign_keys_description:
                        '导出单独的外键迁移文件。',
                    export: '导出',
                    generating: '正在生成 Laravel 迁移...',
                    error: '无法导出 Laravel 迁移。请重试。',
                    error_unauthenticated: '需要登录才能导出 Laravel 迁移。',
                    error_forbidden: '您没有权限导出此图表。',
                    error_not_found: '找不到此图表。',
                    error_empty: '此图表没有可导出的表。',
                    error_invalid: '无法导出图表。请检查架构后重试。',
                    error_network: '无法连接到服务器。请检查网络后重试。',
                },
            },
        },

        export_dialog: {
            title: '导出',
            description: '选择导出图表的格式。',
            schema_code_section: '架构 / 代码',
            visual_section: '视觉',
            sql: {
                title: 'SQL',
                description: '当前图表的数据库 DDL 脚本',
                description_generic: '数据库 DDL 脚本',
            },
            dbml: {
                title: 'DBML',
                coming_soon: '文件导出即将推出。请在侧边栏查看并复制 DBML。',
            },
            diagram_json: {
                title: '图表 JSON',
                description: '可移植的 FoxalDB 图表文件',
            },
            laravel_migrations: {
                title: 'Laravel 迁移',
                description: 'Laravel 迁移 ZIP 压缩包',
            },
            png: {
                title: 'PNG',
                description: '光栅图像',
            },
            jpg: {
                title: 'JPG',
                description: '光栅图像',
            },
            svg: {
                title: 'SVG',
                description: '矢量图像',
            },
        },

        export_sql_dialog: {
            title: '导出 SQL 语句',
            description: '将您的图表模式导出为 {{databaseType}} 脚本。',
            close: '关闭',
            loading: {
                text: 'AI 正在为 {{databaseType}} 生成 SQL 语句...',
                description: '此操作最多需要 30 秒。',
            },
            error: {
                message: '生成 SQL 脚本时出错。请稍后再试。',
                description:
                    '随时使用您的 OPENAI_TOKEN，在<0>这里</0>查看手册。',
            },
        },

        create_relationship_dialog: {
            title: '创建关系',
            primary_table: '主表',
            primary_field: '主键字段',
            referenced_table: '被引用表',
            referenced_field: '被引用字段',
            primary_table_placeholder: '选择表',
            primary_field_placeholder: '选择字段',
            referenced_table_placeholder: '选择表',
            referenced_field_placeholder: '选择字段',
            no_tables_found: '未找到表',
            no_fields_found: '未找到字段',
            create: '创建',
            cancel: '取消',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: '此架构看起来像 {{detected}}，但此图表是 {{selected}}。',
                    description: '尚不支持跨数据库导入。',
                    cancel: '取消',
                },
                ambiguous: {
                    description:
                        '无法自动识别 SQL 方言。请确认如何为当前 {{selected}} 图表解释此架构。',
                },
            },
        },
        new_table_schema_dialog: {
            title: '选择模式',
            description: '当前显示多个模式。请选择一个用于新表。',
            cancel: '取消',
            confirm: '确认',
        },

        update_table_schema_dialog: {
            title: '更改模式',
            description: '更新表 "{{tableName}}" 的模式。',
            cancel: '取消',
            confirm: '更改',
        },

        create_table_schema_dialog: {
            title: '创建新模式',
            description: '尚未存在任何模式。创建您的第一个模式来组织您的表。',
            create: '创建',
            cancel: '取消',
        },
        entry_flow: {
            errors: {
                open_diagram_failed: '无法打开此图表。请检查网络连接后重试。',
                load_local_failed: '无法加载此设备上的图表。请重试。',
                load_remote_failed: '无法加载您的在线图表。请重试。',
                session_restore_failed: '无法恢复您的会话。请重试。',
            },
            recovery: {
                retry: '重试',
            },
        },
        export_diagram_dialog: {
            title: '导出关系图',
            description: '选择导出格式：',
            format_json: 'JSON',
            cancel: '取消',
            export: '导出',
            // TODO: translate
            error: {
                title: 'Error exporting diagram',
                description: '导出出错。请重试。',
            },
        },

        import_diagram_dialog: {
            title: '恢复图表',
            description:
                '上传图表备份 JSON 文件。将创建新图表，不会替换或合并到当前打开的图表。',
            cancel: '取消',
            import: '恢复',
            error: {
                title: '无法恢复图表',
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
            one_to_one: '一对一',
            one_to_many: '一对多',
            many_to_one: '多对一',
            many_to_many: '多对多',
        },

        canvas_context_menu: {
            new_table: '新建表',
            new_view: '新建视图',
            new_relationship: '新建关系',
            new_area: '新建区域',
            new_note: '新笔记',
        },

        table_node_context_menu: {
            edit_table: '编辑表',
            duplicate_table: '复制表',
            delete_table: '删除表',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: '移动到区域',
            no_area: '无区域',
        },

        snap_to_grid_tooltip: '对齐到网格（按住 {{key}}）',

        editing_conflict: {
            one: '{{name}} 也在编辑此项。',
            two: '{{name1}} 和 {{name2}} 也在编辑此项。',
            many: '{{name}} 和另外 {{count}} 人也在编辑此项。',
            fallback_name: '协作者',
            last_writer_wins: '更改未被锁定。最后保存的编辑生效。',
        },

        tool_tips: {
            double_click_to_edit: '双击编辑',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: '设计、可视化并分享你的数据库图表。',
                support: '直接在浏览器中开始，或登录以在线保存图表并协作。',
                guest_note: '没有账户时，图表会保留在此浏览器中。',
                online_diagram: '登录以打开此在线图表。',
            },
            dialog: {
                account_title: '账户',
                login_title: '登录 FoxalDB',
                register_title: '创建 FoxalDB 账户',
                account_description: '管理当前会话。',
                login_description: '登录以保存更多图表并保持同步。',
                register_description: '创建账户以保存更多图表。',
                checking_session: '正在检查会话...',
                continue_without_account: '免账号继续',
                back: '返回',
            },
            login: {
                title: '登录',
                email_label: '电子邮件',
                password_label: '密码',
                submit: '登录',
                submitting: '正在登录...',
                switch_to_register: '注册',
                forgot_password: '忘记密码？',
                no_account: '没有账户？',
            },
            password_visibility: {
                show: '显示密码',
                hide: '隐藏密码',
            },
            register: {
                title: '注册',
                first_name_label: '名',
                last_name_label: '姓',
                email_label: '电子邮件',
                password_label: '密码',
                password_confirmation_label: '确认密码',
                submit: '创建账户',
                submitting: '正在创建账户...',
                switch_to_login: '登录',
                already_have_account: '已有账户？',
                accept_terms:
                    '我接受<terms>使用条款</terms>，并确认已阅读<privacy>隐私政策</privacy>。',
                accept_terms_required: '创建账户前请接受使用条款。',
            },
            account: {
                signed_in_as: '已登录为',
                logout: '退出登录',
                back_to_editor: '返回编辑器',
            },
            settings: {
                title: '用户设置',
                description: '更新您的个人信息和密码。',
                change_password_heading: '更改密码',
                current_password_label: '当前密码',
                new_password_label: '新密码',
                password_confirmation_label: '确认新密码',
                first_name_label: '名',
                last_name_label: '姓',
                email_label: '电子邮箱',
                email_change_password_hint:
                    '更改电子邮箱需要输入当前密码。新地址需要验证后才能使用。',
                email_change_success_description:
                    '电子邮箱已更新。在使用需要已验证邮箱的功能之前，请先验证新地址。',
                submit: '保存更改',
                submitting: '保存中...',
                success_title: '个人资料已更新',
                success_description: '您的个人资料已保存。',
                diagram_creation: {
                    heading: '新建图表',
                    description:
                        '在已登录状态下创建图表时，FoxalDB 可使用默认保存位置或每次询问。',
                    ask_each_time: '每次询问我',
                    prefer_device: '默认：此设备（浏览器）',
                    prefer_online: '默认：我的 FoxalDB 账户（在线）',
                    saving: '正在保存偏好…',
                    reset_success_title: '偏好已更新',
                    reset_success_description: '下次创建图表时会询问保存位置。',
                    save_error_title: '无法保存偏好',
                    save_error_description: '无法更新偏好，请重试。',
                },
                danger_zone: {
                    title: '危险区域',
                    description:
                        '访问会立即停用。在线账户数据可在 90 天内恢复。之后将被永久删除。',
                    device_warning:
                        '仅保存在此设备上的图表不会在你关闭 FoxalDB 账户时被删除。',
                    delete_account: '删除账户',
                    confirm_title: '删除账户',
                    confirm_description:
                        '你的访问会立即结束。你可以在 90 天内恢复此账户及其符合条件的在线图表。之后账户将被永久删除。仅保存在此设备上的图表仍留在此浏览器中。',
                    current_password_label: '当前密码',
                    current_password_invalid: '当前密码不正确。',
                    submit: '删除账户',
                    submitting: '正在删除账户...',
                    failure: '无法删除你的账户。请重试。',
                },
            },
            account_recovery: {
                recoverable_description: '此地址关联着一个最近删除的账户。',
                recoverable_until: '此账户可恢复至 {{date}}。',
                restore_action: '恢复我的账户',
                requesting: '正在发送...',
                instructions_sent:
                    '如果此账户可以恢复，我们已向此电子邮件地址发送恢复说明。',
                unavailable: '此地址不能用于创建账户。',
                request_error: '无法发送恢复说明。请重试。',
                page_title: 'FoxalDB — 恢复账户',
                confirm_title: '恢复你的账户',
                confirm_description:
                    '恢复会重新启用你的账户，并找回符合条件的在线图表。之后你仍需要登录。',
                restoring: '正在恢复...',
                restored_title: '你的账户已恢复。',
                restored_description: '请使用现有密码登录以继续。',
                sign_in: '登录',
                invalid_title: '此恢复链接无效或已过期。',
                invalid_description: '请在注册页面重新请求恢复邮件。',
            },
            nav: {
                sign_in: '登录',
                logout: '退出登录',
                loading: '...',
                user_menu: '账户',
                settings: '设置',
                change_language: '语言',
            },
            pages: {
                login_title: 'FoxalDB — 登录',
                register_title: 'FoxalDB — 注册',
                checking_session: '正在检查会话…',
            },
            verify: {
                page_title: 'FoxalDB — 验证邮箱',
                title: '验证你的邮箱',
                description:
                    '使用 FoxalDB 在线功能前，请先确认邮箱地址。你仍保持登录，可以重发邮件或退出。',
                email_label: '邮箱',
                resend: '重新发送邮件',
                sending: '正在发送…',
                sent: '验证邮件已发送。',
                resend_failure: '无法发送验证邮件。请重试。',
                cooldown: '{{seconds}} 秒后可再次发送。',
                verified_title: '邮箱已验证',
                verified_description:
                    '你的邮箱已验证。可以使用 FoxalDB 在线功能。',
                verified_continue: '继续',
                invalid_title: '验证链接无效',
                invalid_description:
                    '此链接无效或已过期。如果仍处于登录状态，请重新请求邮件。',
                sign_in: '登录',
                logout: '退出',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — 忘记密码',
                    title: '忘记密码？',
                    description:
                        '请输入 FoxalDB 账户的电子邮件地址。如果账户存在，我们将发送重置链接。',
                    email_label: '电子邮件',
                    send: '发送重置链接',
                    sending: '发送中…',
                    sent: '如果该电子邮件存在账户，我们已发送重置链接。',
                    back_to_sign_in: '返回登录',
                },
                reset: {
                    page_title: 'FoxalDB — 重置密码',
                    title: '重置密码',
                    email_label: '电子邮件',
                    password_label: '新密码',
                    password_confirmation_label: '确认新密码',
                    submit: '重置密码',
                    submitting: '重置中…',
                    success_title: '密码已更新',
                    success_description: '您的密码已重置。请使用新密码登录。',
                    invalid_title: '链接无效',
                    invalid_description:
                        '此重置链接无效或已过期。请请求新的链接以继续。',
                    sign_in: '登录',
                },
                errors: {
                    rate_limit: '请求过多。请稍后再试。',
                    server: '无法完成此请求。请重试。',
                },
            },
            errors: {
                first_name_required: '名为必填项。',
                last_name_required: '姓为必填项。',
                generic: '出了点问题。',
            },
        },

        dbml: {
            ref_format: {
                label: '引用样式',
                inline: '内联引用',
                standard: '标准引用',
                show_inline: '显示内联引用',
                show_standard: '显示标准引用',
                hint: '选择导出 DBML 中关系的写法。',
            },
        },

        merge_wizard: {
            title: '合并',
            description: '要比较的来源',
            source_label: '来源',
            source_hint: '格式会自动识别。',
            choose_file: '导入文件',
            change_file_aria: '已选文件：{{name}}。另选一个文件。',
            analyzing: '正在识别来源…',
            detection: {
                unsupported_description: '此格式不支持合并。',
            },
            compare: '比较',
            comparing: '正在比较…',
            cancel: '取消',
            applying: '正在应用…',
            applied: '已应用合并',
            unavailable: '合并仅适用于已保存的图。',
            include_deletions: {
                label: '建议删除',
                description: '建议从图中移除比较来源中不存在的元素。',
                warning: '不完整的来源可能会建议删除它未包含的元素。',
                warning_info_aria: '关于部分来源删除的说明',
            },
            errors: {
                unable_to_detect: '无法识别此来源。',
                unsupported_source: '不支持此来源。',
                unsupported_file_extension: '不支持此文件类型。',
                malformed_source: '无法读取此来源。',
                invalid_diagram_json: '图表 JSON 无效。请检查文件后重试。',
                malformed_archive: '无法读取此压缩包。',
                unreadable_file: '无法读取所选文件。',
                file_too_large: '此文件太大。',
                malformed_diagram: '无法比较此来源。',
                database_type_mismatch: '此来源与图的数据库不一致。',
                payload_too_large: '比较内容太大。',
                analysis_failed: '比较失败。',
                rate_limit: '比较次数过多。请稍后再试。',
                unauthenticated: '请登录后再比较。',
                forbidden: '你不能比较此图。',
                unexpected: '比较失败。',
                autosave_failed: '比较前无法保存此图。',
                stale_comparison: '图已更改。请重新比较。',
                incomplete_selection: '这次比较已过期。请重新比较。',
                project_unreadable: '无法读取此项目。',
                invalid_resolution: '请选择有效选项以继续。',
            },
            apply_errors: {
                malformed_diagram: '无法应用合并。',
                database_type_mismatch: '此来源与图的数据库不匹配。',
                payload_too_large: '合并内容过大。',
                unsupported_source: '不支持此来源。',
                analysis_failed: '合并失败。',
                rate_limit: '合并尝试过多。请稍后再试。',
                unauthenticated: '请登录后再合并。',
                forbidden: '你不能合并此图。',
                unexpected: '合并失败。',
            },
            preview: {
                canvas_aria: '架构合并图表预览',
            },
            result: {
                summary: '合并前请检查这些更改。',
                change_legend_aria: '变更图标说明',
                change_legend_title: '图例',
                operation_detail_aria: '变更详情',
                changes: '变更',
                preview: '预览',
                no_differences: '未发现差异',
                done: '完成',
                views_not_compared: '此源格式无法可靠地比较视图。',
                analysis_error: '无法审阅此次比较。',
                empty_section: '无更改',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} 个属性已更改',
                properties_changed_other: '{{count}} 个属性已更改',
                merge_one: '合并 {{count}} 项更改',
                merge_other: '合并 {{count}} 项更改',
                select_change: '选择更改：{{description}}',
                select_all_section: '选择{{section}}的全部更改',
                attribute_changed: '{{attribute}}已更改',
                empty_value: '无',
                sections: {
                    table: '表',
                    field: '字段',
                    relationship: '关系',
                    index: '索引',
                    check: 'CHECK 约束',
                    view: '视图',
                },
                merge_disabled_empty: '请至少选择一项要合并的更改。',
                merge_disabled_conflict: '合并前请先解决所选冲突。',
                merge_disabled_conflicts_one:
                    '合并前必须解决 {{count}} 个冲突。',
                merge_disabled_conflicts_other:
                    '合并前必须解决 {{count}} 个冲突。',
                section_conflict: '此类别包含必须解决的冲突。',
                pk_confirm_title: '确认主键更改',
                pk_confirm_description:
                    '此次合并会缩小复合主键，并可能改变表的唯一性规则。',
                pk_confirm_tables: '受影响的表：{{tables}}。',
                warnings: {
                    ambiguous_check_replacement:
                        '由于删除已关闭，现有 CHECK 约束会保留。仅在该新增独立时才选择它。',
                    ambiguous_index_replacement:
                        '由于删除已关闭，现有索引会保留。仅在该新增独立时才选择它。',
                    invalid_check: '此 CHECK 表达式无效，无法应用。',
                    unresolved_check: '无法确定此约束使用的列。',
                    check_resource_limit:
                        '此 CHECK 表达式过大，无法分析，因此无法应用。',
                    surviving_check_requires_deletion:
                        '此更改需要删除一个 CHECK 约束。',
                    surviving_check_blocks_field_change:
                        '由于无法删除仍保留的 CHECK 约束，此更改已被阻止。',
                    unresolved_check_requires_deletion:
                        '此更改需要删除一个未解析的 CHECK 约束。',
                    unresolved_check_blocks_field_change:
                        '由于无法证明未解析的 CHECK 约束兼容，此更改已被阻止。',
                    unresolved_check_conflicts_with_field_change:
                        '此操作与另一项已选更改不兼容。',
                    mutual_field_check:
                        '这些新的字段检查相互依赖，必须同时选择。',
                    blocked_prerequisite: '此更改依赖于被阻止的操作。',
                    composite_primary_key_reduction: '此更改会缩小复合主键。',
                    composite_primary_key_change: '此更改会修改复合主键。',
                    active_conflict: '此操作与另一项已选更改不兼容。',
                    blocked: '此操作无法应用。',
                },
                change: {
                    add: '添加',
                    modify: '修改',
                    rename: '重命名',
                    delete: '删除',
                },
                action_description: {
                    add: '添加 {{label}}',
                    modify: '修改 {{label}}',
                    rename: '将 {{from}} 重命名为 {{to}}',
                    delete: '删除 {{label}}',
                },
                entity: {
                    table: '表 {{name}}',
                    view: '视图 {{name}}',
                },
                cardinality: {
                    one: '一',
                    many: '多',
                },
                attributes: {
                    type: '类型',
                    nullable: '可空',
                    primaryKey: '主键',
                    unique: '唯一',
                    increment: '自增',
                    isArray: '数组',
                    length: '长度',
                    precision: '精度',
                    scale: '小数位',
                    default: '默认值',
                    comment: '注释',
                    check: '检查',
                    collation: '排序规则',
                    name: '名称',
                    onDelete: '删除时',
                    onUpdate: '更新时',
                    sourceCardinality: '源基数',
                    targetCardinality: '目标基数',
                    materialized: '物化',
                    indexes: '索引已更改',
                    checks: '检查已更改',
                    dependencies: '依赖已更改',
                    sourceFields: '源字段已更改',
                    targetFields: '目标字段已更改',
                },
            },
        },

        legal: {
            nav: {
                label: '法律信息',
                legal: '法律声明',
                privacy: '隐私政策',
                terms: '使用条款',
                source: '源代码',
                home: '首页',
            },
            last_updated: '最近更新：{{date}}',
            pages: {
                legal_title: 'FoxalDB 法律声明',
                privacy_title: 'FoxalDB 隐私政策',
                terms_title: 'FoxalDB 使用条款',
            },
        },

        language_select: {
            change_language: '语言',
        },

        on: '开启',
        off: '关闭',
    },
};

export const zh_CNMetadata: LanguageMetadata = {
    name: 'Chinese (Simplified)',
    nativeName: '简体中文',
    code: 'zh_CN',
    countryCode: 'cn',
};
