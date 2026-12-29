import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/ja';
import { djangoExportNoteMessages } from '../django-export-notes/ja';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/ja';

export const ja: LanguageTranslation = {
    translation: {
        validation: {
            required: '必須',
            required_fields: '必須項目を入力してください。',
            invalid_fields: '確認が必要な項目があります。',
            invalid_email: '有効なメールアドレスを入力してください。',
            password_confirmation: 'パスワードが一致しません。',
            invalid: 'この項目を確認してください。',
            too_short: '短すぎます。',
            too_long: '長すぎます。',
            already_used: 'これはすでに使われています。',
        },
        errors: {
            network:
                'ネットワークの問題です。接続を確認して、もう一度お試しください。',
            forbidden: 'これを行う権限がありません。',
            not_found: '見つかりませんでした。',
            server: 'こちら側で問題が発生しました。もう一度お試しください。',
            too_many_requests:
                'リクエストが多すぎます。しばらく待ってからもう一度お試しください。',
            unauthenticated: '続けるにはサインインしてください。',
            session_expired:
                'セッションの有効期限が切れました。もう一度サインインしてください。',
            invalid_credentials:
                'メールアドレスまたはパスワードが正しくありません。',
            generic: '問題が発生しました。もう一度お試しください。',
        },
        toast: {
            close: '閉じる',
        },
        canvas_toasts: {
            incompatible_fields_title: 'フィールドの型に互換性がありません',
            incompatible_fields_description:
                'リレーションは互換性のあるフィールド型の間でのみ作成できます',
        },
        dbml_toasts: {
            generate_failed_title: 'DBMLのエクスポートに失敗しました',
            generate_failed_description: 'DBMLを生成できませんでした。',
            empty_field_names:
                '{{tables}} の名前のないフィールドは DBML エクスポートから除外されました。',
        },
        editor_sidebar: {
            tables: 'テーブル',
            refs: '参照',
            dependencies: '依存関係',
            custom_types: 'カスタムタイプ',
            conversations: '会話',
            conversations_unread_aria: '会話の未読メッセージ {{count}} 件',
            visuals: 'ビジュアル',
            activities: 'アクティビティ',
            share: '共有',
            tags: 'タグ',
            filters: 'フィルター',
        },
        menu: {
            actions: {
                diagram: 'ダイアグラム',
                new: '新規...',
                open: '開く...',
                save: '保存',
                import: 'データベースをインポート',
                export: 'エクスポート...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQLをエクスポート',
                export_as: '形式を指定してエクスポート',
                merge: 'マージ...',
                delete_diagram: '削除',
            },
            edit: {
                edit: '編集',
                undo: '元に戻す',
                redo: 'やり直し',
                clear: 'クリア',
            },
            view: {
                view: '表示',
                show_sidebar: 'サイドバーを表示',
                hide_sidebar: 'サイドバーを非表示',
                hide_cardinality: 'カーディナリティを非表示',
                show_cardinality: 'カーディナリティを表示',
                hide_field_attributes: 'フィールド属性を非表示',
                show_field_attributes: 'フィールド属性を表示',
                zoom_on_scroll: 'スクロールでズーム',
                show_views: 'データベースビュー',
                theme: 'テーマ',
                // TODO: Translate
                show_dependencies: 'Show Dependencies',
                hide_dependencies: 'Hide Dependencies',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'ヘルプ',
                docs_website: 'ドキュメント',
                join_discord: 'Discordに参加',
            },
        },

        delete_diagram_alert: {
            title: 'ダイアグラムを削除',
            description:
                'この操作は元に戻せません。ダイアグラムは完全に削除されます。',
            description_online:
                'このダイアグラムは削除され、90日間は復元できます。その後、完全に削除されます。',
            cancel: 'キャンセル',
            delete: '削除',
            delete_failed: 'ダイアグラムを削除できませんでした。',
        },

        clear_diagram_alert: {
            title: 'ダイアグラムをクリア',
            description:
                'この操作は元に戻せません。これによりダイアグラム内のすべてのデータが永久に削除されます。',
            cancel: 'キャンセル',
            clear: 'クリア',
        },

        diagram_save: {
            failed: '変更を保存できませんでした。',
            duplicate_tag_name: 'この名前のタグは既に存在します。',
            duplicate_saved_filter_name:
                '同じ名前の保存済みフィルターが既にあります。',
            stale_saved_filter:
                'この保存済みフィルターは他の人によって変更されました。',
            invalid_saved_filter: 'この保存済みフィルターは無効です。',
        },

        diagram_access: {
            removed: {
                title: 'アクセスが削除されました',
                description: 'このダイアグラムにアクセスできなくなりました。',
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
            title: 'ダイアグラムを自動配置',
            description:
                'この操作によりダイアグラム内のすべてのテーブルが再配置されます。続行しますか？',
            reorder: '自動配置',
            cancel: 'キャンセル',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'コピー失敗',
                description: 'クリップボードがサポートされていません',
            },
            failed: {
                title: 'コピー失敗',
                description:
                    '何かがうまくいきませんでした。もう一度お試しください。',
            },
        },

        theme: {
            system: 'システム',
            light: 'ライト',
            dark: 'ダーク',
        },

        zoom: {
            on: 'オン',
            off: 'オフ',
        },

        last_saved: '最後に保存された',
        saved: '保存されました',
        loading_diagram: 'ダイアグラムを読み込み中...',
        deselect_all: 'すべての選択を解除',
        select_all: 'すべてを選択',
        delete: '削除',
        clear: 'クリア',
        show_more: 'さらに表示',
        show_less: '表示を減らす',
        // TODO: Translate
        copy_to_clipboard: 'Copy to Clipboard',
        copied: 'Copied!',

        tags: {
            title: 'タグ',
            assign: 'タグを割り当て',
            search: 'タグを検索',
            no_results: '一致するタグがありません',
            create_tag: 'タグを作成',
            open_tags_panel: 'タグパネルを開く',
            empty_state: {
                title: 'タグはありません',
                description:
                    'タグでテーブル、ビュー、フィールド、リレーションシップにラベルを付け、図をフィルターできます。',
                search_description: '別の検索語を試してください。',
            },
            create_dialog: {
                title: 'タグを作成',
                description: 'タグ名は図内で一意である必要があります。',
                cancel: 'キャンセル',
                confirm_create: '作成',
                confirm_create_and_assign: '作成して割り当て',
                create_options: 'その他の作成オプション',
            },
        },
        side_panel: {
            view_all_options: 'すべてのオプションを表示...',
            search_placeholder: '検索...',
            tags_section: {
                title: 'タグ',
                add_tag: 'タグを追加',
                search: 'タグを検索',
                collapse: 'すべて折りたたむ',
                clear: 'フィルターをクリア',
                no_results: '検索に一致するタグがありません。',
                empty_state: {
                    title: 'タグはありません',
                    description:
                        'タグはテーブル、ビュー、フィールド、リレーションに付けて、図を絞り込むために使います。',
                },
                name_placeholder: 'タグ名',
                save_name: 'タグ名を保存',
                empty_name: 'タグ名を入力してください。',
                name_too_long: 'タグ名は255文字以内にしてください。',
                duplicate_name: 'この名前のタグは既に存在します。',
                actions: 'タグの操作',
                rename: 'タグ名を変更',
                delete: 'タグを削除',
                assignments: '割り当て',
                assignment_count_one: '1 件の割り当て',
                assignment_count_other: '{{count}} 件の割り当て',
                unused: '未使用',
                no_assignments: '割り当てはありません',
                remove_assignment: '{{name}} の割り当てを外す',
                locate: '{{name}} を表示',
                hidden: '{{name}} は現在のフィルターで非表示です。',
                groups: {
                    tables: 'テーブル',
                    views: 'ビュー',
                    fields: 'フィールド',
                    relationships: 'リレーション',
                },
                delete_dialog: {
                    title: 'タグを削除',
                    description:
                        'タグ「{{name}}」と {{count}} 件の割り当てを削除します。このタグを使うフィルターは変わることがあります。テーブル、ビュー、フィールド、リレーション自体は削除されません。',
                    confirm: 'タグを削除',
                    cancel: 'キャンセル',
                },
            },
            filters_section: {
                title: 'フィルター',
                match_label: '一致',
                match: {
                    any: 'いずれか',
                    all: 'すべて',
                    none: 'なし',
                    any_hint: '選択したタグの少なくとも1つ',
                    all_hint: '選択したすべてのタグ',
                    none_hint: '選択したタグを含まない',
                },
                summary: {
                    no_constraint: 'タグの条件はありません',
                    selected: '{{count}} 件選択',
                },
                clear: 'クリア',
                empty: 'この図にタグはありません',
                tabs: {
                    schemas: 'スキーマ',
                },
                areas: {
                    no_constraint: 'エリアの制約なし',
                    empty: 'この図にエリアはありません',
                    color: 'エリアの色',
                },
                schemas: {
                    no_constraint: 'スキーマの制約なし',
                    empty: 'この図にスキーマはありません',
                },
                query: {
                    empty: '条件なし',
                    empty_state: {
                        title: 'フィルターなし',
                        description:
                            '開始するには条件またはグループを追加してください',
                        add_condition: '条件を追加',
                        add_group: 'グループを追加',
                    },
                    add: '追加',
                    add_condition: '条件',
                    add_group: 'グループ',
                    delete_all: 'すべて削除',
                    delete_condition: '条件を削除',
                    delete_group: 'グループを削除',
                    remove: '削除',
                    status_active: '有効な条件',
                    status_incomplete: '不完全な条件は未適用',
                    collapse_group: 'グループを折りたたむ',
                    expand_group: 'グループを展開',
                    group_incomplete_warning:
                        'このグループには不完全な条件が含まれています',

                    group_operator: 'グループの演算子',
                    views_hidden:
                        'ビューは表示メニューで非表示です。このフィルタはビューを条件にできますが、データベースビューをオンにするまでキャンバスには出ません。',
                    too_complex:
                        'このフィルタは複雑すぎます。適用する前に単純化してください。',
                    target: {
                        label: '対象',
                        table: 'テーブル',
                        field: 'フィールド',
                        relationship: 'リレーション',
                        view: 'ビュー',
                    },
                    property: {
                        label: 'プロパティ',
                        tag: 'タグ',
                        area: 'エリア',
                        schema: 'スキーマ',
                        name: '名前',
                    },
                    operator: {
                        label: '演算子',
                        is_any_of: 'いずれかを含む',
                        is_all_of: 'すべてを含む',
                        is_none_of: 'いずれも含まない',
                        contains: 'を含む',
                        does_not_contain: 'を含まない',
                        starts_with: 'で始まる',
                        ends_with: 'で終わる',
                        is: 'と一致',
                        is_not: 'と一致しない',
                    },
                    operator_group: {
                        and: 'かつ',
                        or: 'または',
                    },
                    value: {
                        label: '値',
                        tags: 'タグ',
                        areas: 'エリア',
                        schemas: 'スキーマ',
                        name_placeholder: '名前',
                        select: '選択',
                        summary_more: '{{name}} +{{count}}',
                        none: '値を選択',
                        selected: '{{count}} 件選択',
                        empty_options: '選択肢がありません',
                    },
                },
                saved: {
                    tab_editor: 'エディター',
                    tab_saved: '保存済み',
                    custom_filter: 'カスタムフィルター',
                    save: '保存',
                    save_as: '名前を付けて保存',
                    save_menu: 'その他の保存操作',
                    saved_state: '保存済み',
                    unsaved_changes: '未保存の変更',
                    invalid: '無効なフィルター',
                    invalid_tooltip:
                        'この保存済みフィルターは、存在しないものを参照しています。',
                    missing_reference:
                        'この条件は、存在しないものを参照しています。',
                    definition_changed:
                        '共有の保存済みフィルターが変更されました。',
                    detached:
                        'この保存済みフィルターは削除されました。新しいフィルターとして保存できます。',
                    reload: '再読み込み',
                    search_placeholder: 'フィルターを検索...',
                    empty_title: '保存済みフィルターはありません',
                    empty_description:
                        'フィルターを保存すると、この図で再利用できます。',
                    no_results:
                        '検索に一致する保存済みフィルターはありません。',
                    clear_search: 'クリア',
                    active: '適用中のフィルター',
                    actions: '{{name}} の操作',
                    duplicate: '複製',
                    delete: '削除',
                    delete_title: '保存済みフィルターを削除',
                    delete_description:
                        '保存済みフィルター「{{name}}」を削除します。',
                    cancel: 'キャンセル',
                    name_label: 'フィルター名',
                    name_description:
                        'この保存済みフィルターの名前を入力します。',
                    create_title: 'フィルターを保存',
                    save_as_title: '名前を付けて保存',
                    empty_name: '名前を入力してください。',
                    duplicate_name:
                        '同じ名前の保存済みフィルターが既にあります。',
                    name_too_long: '255文字以内にしてください。',
                    unsaved_title: '未保存の変更',
                    unsaved_description:
                        '現在のフィルターには、まだ保存されていない変更があります。',
                    unsaved_confirm: '続行',
                    unsaved_cancel: 'キャンセル',
                },
            },
            tables_section: {
                tables: 'テーブル',
                add_table: 'テーブルを追加',
                add_view: 'ビューを追加',
                filter: 'フィルタ',
                collapse: 'すべて折りたたむ',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'フィールド',
                    nullable: 'NULL可能?',
                    primary_key: '主キー',
                    indexes: 'インデックス',
                    check_constraints: 'チェック制約',
                    comments: 'コメント',
                    no_comments: 'コメントがありません',
                    add_field: 'フィールドを追加',
                    add_index: 'インデックスを追加',
                    add_check: 'チェックを追加',
                    index_select_fields: 'フィールドを選択',
                    no_types_found: 'タイプが見つかりません',
                    field_name: '名前',
                    field_type: 'タイプ',
                    field_actions: {
                        menu_title: 'フィールドのオプション',
                        attributes: '属性',
                        title: 'フィールド属性',
                        open_discussion: '会話を開く',
                        unique: 'ユニーク',
                        auto_increment: 'オートインクリメント',
                        comments: 'コメント',
                        no_comments: 'コメントがありません',
                        delete_field: 'フィールドを削除',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: '精度',
                        scale: '小数点以下桁数',
                    },
                    index_actions: {
                        title: 'インデックス属性',
                        name: '名前',
                        unique: 'ユニーク',
                        index_type: 'インデックスタイプ',
                        delete_index: 'インデックスを削除',
                    },
                    check_constraint_actions: {
                        title: 'チェック制約',
                        expression: '式',
                        delete: 'チェック制約を削除',
                    },
                    table_actions: {
                        title: 'テーブル操作',
                        open_discussion: '会話を開く',
                        change_schema: 'スキーマを変更',
                        add_field: 'フィールドを追加',
                        add_index: 'インデックスを追加',
                        duplicate_table: 'テーブルを複製',
                        delete_table: 'テーブルを削除',
                    },
                },
                empty_state: {
                    title: 'テーブルがありません',
                    description: 'テーブルを作成して開始してください',
                },
            },
            refs_section: {
                refs: '参照',
                filter: 'フィルタ',
                clear: 'フィルターをクリア',
                no_results: 'フィルターに一致する参照が見つかりません。',
                collapse: 'すべて折りたたむ',
                add_relationship: 'リレーションシップを追加',
                relationships: 'リレーションシップ',
                dependencies: '依存関係',
                relationship: {
                    relationship: 'リレーションシップ',
                    primary: '主テーブル',
                    foreign: '関連テーブル',
                    cardinality: 'カーディナリティ',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: '削除',
                    switch_tables: 'テーブルを入れ替え',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: '操作',
                        open_discussion: '会話を開く',
                        delete_relationship: '削除',
                    },
                },
                dependency: {
                    dependency: '依存関係',
                    table: 'テーブル',
                    dependent_table: '依存ビュー',
                    delete_dependency: '削除',
                    dependency_actions: {
                        title: '操作',
                        delete_dependency: '削除',
                    },
                },
                empty_state: {
                    title: 'リレーションシップがありません',
                    description:
                        '開始するためにリレーションシップを作成してください',
                },
            },

            areas_section: {
                areas: 'エリア',
                add_area: 'エリアを追加',
                filter: 'フィルタ',
                clear: 'フィルタをクリア',
                no_results: 'フィルタに一致するエリアが見つかりません。',

                area: {
                    area_actions: {
                        title: 'エリア操作',
                        edit_name: '名前を編集',
                        delete_area: 'エリアを削除',
                    },
                },
                empty_state: {
                    title: 'エリアがありません',
                    description: 'エリアを作成して開始してください',
                },
            },

            visuals_section: {
                visuals: 'ビジュアル',
                tabs: {
                    areas: 'エリア',
                    notes: 'ノート',
                },
            },

            notes_section: {
                filter: 'フィルター',
                add_note: 'ノートを追加',
                no_results: 'ノートが見つかりません',
                clear: 'フィルターをクリア',
                empty_state: {
                    title: 'ノートがありません',
                    description:
                        'キャンバス上にテキスト注釈を追加するためのノートを作成',
                },
                note: {
                    empty_note: '空のノート',
                    note_actions: {
                        title: 'ノートアクション',
                        edit_content: 'コンテンツを編集',
                        delete_note: 'ノートを削除',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'カスタム型',
                filter: 'フィルタ',
                clear: 'フィルタをクリア',
                no_results: 'フィルタに一致するカスタム型が見つかりません。',
                new_type: '新しい型',
                empty_state: {
                    title: 'カスタム型がありません',
                    description:
                        'データベースで利用可能になると、カスタム型がここに表示されます',
                },
                custom_type: {
                    kind: '種類',
                    enum_values: '列挙値',
                    composite_fields: 'フィールド',
                    no_fields: 'フィールドが定義されていません',
                    no_values: '列挙値が定義されていません',
                    field_name_placeholder: 'フィールド名',
                    field_type_placeholder: '型を選択',
                    add_field: 'フィールドを追加',
                    no_fields_tooltip:
                        'このカスタム型にはフィールドが定義されていません',
                    custom_type_actions: {
                        title: '操作',
                        highlight_fields: 'フィールドをハイライト',
                        delete_custom_type: '削除',
                        clear_field_highlight: 'ハイライトを解除',
                    },
                    delete_custom_type: '型を削除',
                },
            },
            conversations_section: {
                title: '会話',
                tabs_label: '会話',
                tabs: {
                    active: 'アクティブ',
                    archives: 'アーカイブ済み',
                },
                loading: '会話を読み込み中…',
                filter: 'フィルター',
                clear: 'フィルターをクリア',
                no_results_title: '結果がありません',
                no_results_description:
                    'フィルターに一致する会話が見つかりません。',

                type_filter: {
                    trigger: 'タイプ',
                    label: 'タイプで絞り込む',
                    trigger_aria: '会話タイプで絞り込む',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: '再試行',
                dismiss: 'Dismiss',
                read_only: '読み取り専用',
                deleted_user: '削除されたユーザー',
                unread: {
                    badge_aria: '未読メッセージ {{count}} 件',
                },
                inactive: {
                    title: '会話 unavailable',
                    description:
                        '会話 are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: '会話がありません',
                    active_description: '会話を作成して始めましょう',
                    archives_title: 'No archived 会話',
                    archives_description:
                        'Archived 会話 will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load 会話',
                    load_description:
                        'Something went wrong while loading 会話. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: '会話を開く',
                    start: '会話を開始',
                    pending: '会話を開始しています…',
                    diagram_name: 'ダイアグラム',
                    open_aria: '{{name}} の会話を開く',
                    start_aria: '{{name}} の会話を開始',
                    open_tooltip: '{{name}} の会話を開く',
                    start_tooltip: '{{name}} の会話を開始',
                    pending_tooltip: '{{name}} の会話を開始しています…',
                    action_tooltip: '会話',
                    unavailable_description:
                        'このダイアグラムでは会話を開始できません。',
                    errors: {
                        validation: 'このターゲットは会話に使用できません。',
                        forbidden: 'この会話を開始する権限がありません。',
                        not_found:
                            'このターゲットはダイアグラム上に存在しません。',
                        conflict:
                            '会話を開始できませんでした。もう一度お試しください。',
                        generic:
                            '会話を開けませんでした。もう一度お試しください。',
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
                    message_count: '{{count}} 件のメッセージ',
                    no_messages: 'メッセージはまだありません',
                    last_activity: '最終アクティビティ',
                    open_aria: '{{target}} の会話を開く',
                    focus_target_aria: 'ダイアグラムで {{target}} を表示',
                    author_tooltip: '{{name}} の最新メッセージ',
                    author_missing_tooltip: '作成者情報がありません',
                    actions: {
                        menu_aria: '会話のオプション',
                        open: '開く',
                        delete: '削除',
                    },
                    delete_dialog: {
                        title: '会話を削除しますか？',
                        description:
                            'この会話とすべてのメッセージが完全に削除されます。',
                        cancel: 'キャンセル',
                        confirm: '削除',
                        deleting: '削除中…',
                        errors: {
                            delete_failed:
                                'この会話を削除できませんでした。もう一度お試しください。',
                            forbidden: 'この会話を削除する権限がありません。',
                            not_found: 'この会話は利用できなくなりました。',
                        },
                    },
                },
                detail: {
                    back: '戻る',
                    back_aria: '会話一覧に戻る',
                    loading: 'メッセージを読み込み中…',
                    loading_more: '古いメッセージを読み込み中…',
                    load_older: '古いメッセージを読み込む',
                    new_messages_badge_one: '新しいメッセージ 1 件',
                    new_messages_badge_other: '新しいメッセージ {{count}} 件',
                    new_messages_badge_label_one: '新しいメッセージ',
                    new_messages_badge_label_other: '新しいメッセージ',
                    new_messages_badge_aria_one: '新しいメッセージへ移動',
                    new_messages_badge_aria_other:
                        '新しいメッセージ {{count}} 件へ移動',
                    empty: {
                        title: 'メッセージなし',
                        description: 'この会話にはメッセージがありません。',
                    },
                    errors: {
                        load_title: 'メッセージを読み込めませんでした',
                        load_description:
                            'メッセージの読み込み中に問題が発生しました。もう一度お試しください。',
                    },
                    archive_banner: {
                        title: 'アーカイブされた会話',
                        description:
                            'この会話は読み取り専用です。メッセージの追加、編集、削除はできません。',
                    },
                    metadata: {
                        status_label: 'ステータス',
                        status_active: 'アクティブ',
                        status_archived: 'アーカイブ済み',
                        message_count_label: 'メッセージ数',
                        message_count: '{{count}} 件のメッセージ',
                    },
                    message: {
                        edited: '（編集済み）',
                        edited_aria: 'メッセージは編集されました',
                        day_separator: {
                            today: '今日',
                            yesterday: '昨日',
                        },
                        actions: {
                            title: 'メッセージの操作',
                            edit: '編集',
                            delete: '削除',
                        },
                        reactions: {
                            add_aria: 'リアクションを追加',
                            add_tooltip: 'リアクションを追加',
                            picker_loading: '絵文字ピッカーを読み込み中…',
                            picker_aria_label: '絵文字ピッカー',
                            picker_search_placeholder: '絵文字を検索…',
                            picker_empty: '絵文字が見つかりません。',
                            chip_aria: '{{emoji}} のリアクション、{{count}}',
                            preview_and_others_one: '他 {{count}} 人',
                            preview_and_others_other: '他 {{count}} 人',
                            errors: {
                                generic:
                                    'リアクションを更新できませんでした。もう一度お試しください。',
                                forbidden:
                                    'このメッセージにリアクションする権限がありません。',
                                archived:
                                    'この会話はアーカイブされており、リアクションは読み取り専用です。',
                                not_found:
                                    'このメッセージは利用できなくなりました。',
                                invalid_emoji: 'この絵文字は無効です。',
                            },
                        },
                    },
                    composer: {
                        label: 'メッセージ',
                        placeholder: 'メッセージを入力…',
                        submit: '送信',
                        submitting: '送信中…',
                        form_aria_label: '新しい会話メッセージ',
                        keyboard_hint: 'Enter で送信。Shift+Enter で改行。',
                        counter_aria_label: '{{count}} / {{max}} 文字を使用',
                        errors: {
                            empty: '送信するメッセージを入力してください。',
                            too_long: 'メッセージは2000文字を超えられません。',
                            create_failed:
                                'メッセージを送信できませんでした。もう一度お試しください。',
                        },
                    },
                    edit: {
                        label: 'メッセージ',
                        form_aria_label: '会話メッセージを編集',
                        save: '保存',
                        saving: '保存中…',
                        cancel: 'キャンセル',
                        counter_aria_label: '{{count}} / {{max}} 文字を使用',
                        errors: {
                            empty: '保存するメッセージを入力してください。',
                            too_long: 'メッセージは2000文字を超えられません。',
                            update_failed:
                                'メッセージを更新できませんでした。もう一度お試しください。',
                        },
                    },
                    delete_dialog: {
                        title: 'メッセージを削除',
                        description:
                            'このメッセージを削除してもよろしいですか？この操作は元に戻せません。',
                        cancel: 'キャンセル',
                        confirm: '削除',
                        deleting: '削除中…',
                        errors: {
                            delete_failed:
                                'このメッセージを削除できませんでした。もう一度お試しください。',
                        },
                    },
                    mutation_errors: {
                        forbidden: 'このメッセージを変更する権限がありません。',
                        archived:
                            'この会話はアーカイブされており、読み取り専用です。',
                        not_found:
                            'この会話またはメッセージは利用できなくなりました。',
                    },
                },

                targets: {
                    diagram: 'ダイアグラム',
                    table: 'テーブル',
                    field: 'フィールド',
                    relationship: 'リレーションシップ',
                    unknown: '会話',
                },
                target_labels: {
                    diagram: 'ダイアグラム',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: '削除されたテーブル',
                    missing_field: '削除されたフィールド',
                    missing_relationship: '削除されたリレーションシップ',
                    unknown: '会話',
                },
            },
            activities_section: {
                title: 'アクティビティ',
                filter: 'フィルター',
                clear: 'フィルターをクリア',
                no_results: 'フィルターに一致するアクティビティはありません。',
                loading: 'アクティビティを読み込み中…',
                retry: '再試行',
                type_filter: {
                    trigger: 'タイプ',
                    label: 'タイプで絞り込む',
                    trigger_aria: 'アクティビティのタイプで絞り込む',
                },
                types: {
                    diagram: 'ダイアグラム',
                    table: 'テーブル',
                    field: 'フィールド',
                    relationship: 'リレーションシップ',
                    note: 'ノート',
                    area: 'エリア',
                    dependency: '依存関係',
                },
                you: 'あなた',
                unknown_user: '誰か',
                empty_state: {
                    title: 'まだアクティビティはありません',
                    description: '編集を開始すると、最近の変更が表示されます。',
                },
                errors: {
                    load_failed: 'アクティビティを読み込めませんでした。',
                },
                actions: {
                    add_tables: '{{user}} がテーブル {{table}} を追加しました',
                    remove_tables: '{{user}} がテーブルを削除しました',
                    add_field: '{{user}} がフィールド {{field}} を追加しました',
                    remove_field: '{{user}} がフィールドを削除しました',
                    update_field:
                        '{{user}} がフィールド {{field}} を更新しました',
                    add_relationships:
                        '{{user}} がリレーションシップを追加しました',
                    remove_relationships:
                        '{{user}} がリレーションシップを削除しました',
                    update_relationship:
                        '{{user}} がリレーションシップを更新しました',
                    add_notes: '{{user}} がノートを追加しました',
                    remove_notes: '{{user}} がノートを削除しました',
                    add_areas: '{{user}} がエリアを追加しました',
                    remove_areas: '{{user}} がエリアを削除しました',
                    add_dependencies: '{{user}} が依存関係を追加しました',
                    remove_dependencies: '{{user}} が依存関係を削除しました',
                    fallback: '{{user}} がダイアグラムを更新しました',
                },
            },
            share_section: {
                title: '共有',
                tabs_label: '共有オプション',
                tabs: {
                    collaborators: '共同編集者',
                    public_link: '公開リンク',
                },
                collaborators: {
                    description:
                        '編集者または閲覧者として共同編集者を招待します。FoxalDB アカウントが必要です。',
                    filter: 'フィルター',
                    clear: 'フィルターをクリア',
                    no_results_title: '結果なし',
                    no_results_description:
                        'フィルターに一致する共同編集者がいません。',
                    role_filter: {
                        trigger: '役割',
                        label: '役割でフィルター',
                        trigger_aria: '共同編集者の役割でフィルター',
                    },
                },
                public_link: {
                    title: '公開リンク',
                    description:
                        'リンクを持つ誰でも読み取り専用のスナップショットを共有できます。',
                    coming_soon: '近日公開。',
                },
                loading: '共同編集者を読み込み中…',
                retry: '再試行',
                errors: {
                    load_failed: '共同編集者を読み込めませんでした。',
                },
                member_actions: {
                    title: '共同編集者の操作',
                    trigger_aria: '共同編集者の操作',
                    role: 'ロール',
                    remove: '共同編集者を削除',
                },
            },
        },

        toolbar: {
            zoom_in: 'ズームイン',
            zoom_out: 'ズームアウト',
            save: '保存',
            show_all: 'すべて表示',
            undo: '元に戻す',
            redo: 'やり直し',
            reorder_diagram: 'ダイアグラムを自動配置',
            // TODO: Translate
            highlight_overlapping_tables: 'Highlight Overlapping Tables',
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                '「{{typeName}}」をハイライト中 - クリックで解除',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'DBMS を選択',
                description:
                    '新しいダイアグラムのデータベースシステムを選択してください。',
                search_placeholder: 'データベース管理システムを検索…',
                search_no_results:
                    '検索に一致するデータベース管理システムはありません。',
                clear_search: '検索をクリア',
                primary_group: '主要なデータベース',
                other_group: 'その他のデータベース',
            },

            destination: {
                aria_label: '新しいダイアグラムの保存先',
            },

            choose_creation_destination: {
                title: 'このダイアグラムはどこに保存しますか？',
                description:
                    'このデバイスのみに保持するか、FoxalDB アカウントに同期するかを選びます。',
                device_description:
                    'このブラウザーにのみ保存。オフラインでの素早い下書き向けです。',
                online_description:
                    'アカウントに保存され、他のデバイスでサインインすると利用できます。',
                remember_choice: '次回もこの選択を覚えておく',
                back: '戻る',
                create: 'ダイアグラムを作成',
                save_preference_error_title: '設定を保存できませんでした',
                save_preference_error_description:
                    'ダイアグラムは作成できましたが、既定の保存先を保存できませんでした。設定から変更できます。',
            },

            choose_intent: {
                title: '何をしますか？',
                description: '{{database}} の新しいダイアグラムを作成します。',
                create_empty: '空のダイアグラムを作成',
                create_empty_description:
                    '自分でテーブルを追加してゼロから始めます。',
                import: 'インポート',
                import_description:
                    'ファイル、貼り付けたテキスト、またはデータベースから。',
                back: '戻る',
            },

            choose_import_method: {
                title: 'どのようにインポートしますか？',
                description:
                    '{{database}} ダイアグラムのソースを選択してください。',
                from_file: 'ファイルまたは貼り付けたテキスト',
                from_file_description:
                    'SQL、DBML、JSON、プロジェクトアーカイブ（.zip）。',
                from_database: '既存のデータベース',
                from_database_description:
                    'データベースでクエリを実行し、結果を貼り付けます。',
                back: '戻る',
            },

            import_from_database: {
                title: '既存のデータベースからインポート',
                description:
                    'SQL または DBML のスキーマファイルがない場合に使用します。データベースでクエリを実行し、結果を下に貼り付けてください。',
                database_edition: 'データベース版',
                edition_regular: '標準',
                run_query: 'データベースでこのクエリを実行',
                client_sql: 'SQL',
                paste_result: '結果を貼り付け',
                paste_result_placeholder: 'クエリ結果をここに貼り付け…',
                check_result: '結果を確認',
                valid_result: '結果は有効です。',
                invalid_result:
                    '結果を検証できませんでした。内容を確認して再試行してください。',
                truncated_result:
                    '結果が切り詰められている可能性があります。SQL クライアントの設定を調整してクエリを再実行してください。',
                waiting_for_result:
                    '続行するにはクエリ結果を貼り付けてください。',
                unsupported_database:
                    'このデータベース種別ではスキーマ抽出は利用できません。',
                import_failed:
                    'データベーススキーマをインポートできませんでした。結果を確認して再試行してください。',
                back: '戻る',
                import: 'インポート',
            },

            import_schema: {
                title: 'スキーマを貼り付け',
                textarea_label: 'スキーマの内容',
                source_placeholder:
                    'SQL、DBML、JSON を貼り付けるか、ファイルをドロップしてください…',
                auto_detect_hint: '形式は自動的に検出されます。',
                or_divider: 'または',
                choose_file: 'ファイルを選択',
                choose_file_or_project: 'ファイルまたはプロジェクトを選択',
                supported_formats_hint:
                    '対応形式: SQL、DBML、JSON、プロジェクトアーカイブ（.zip）',
                privacy_info: {
                    link_label: '詳細情報…',
                    title: 'プライバシーと対応形式',
                    intro_import:
                        'ファイルを選択する前に、インポート時に FoxalDB がデータをどのように扱うかをご確認ください。',
                    intro_merge:
                        'ファイルを選択する前に、マージ時に FoxalDB がデータをどのように扱うかをご確認ください。プロジェクトアーカイブは端末に残り、比較には準備済みスキーマのみが送信されます。',
                    highlights: {
                        no_execution:
                            'インポートは静的解析のみを使用します。コードは実行されません。',
                        no_full_upload:
                            'プロジェクトアーカイブ全体がサーバーにアップロードされることはありません。',
                        filtered_files:
                            'スキーマに関連するファイルのみが保持されます。.env、vendor/、node_modules/、tests/ は除外されます。',
                    },
                    simple_formats_title: 'SQL、DBML、JSON',
                    simple_formats_description:
                        'ブラウザ内で完全に処理されます。最大ファイルサイズ: {{sizeMb}} MB。',
                    project_archives_title: 'プロジェクトアーカイブ（.zip）',
                    project_archives_description:
                        'アーカイブはローカルで開かれ、スキーマに関連するファイルのみが抽出されます。最大アーカイブサイズ: {{sizeMb}} MB。',
                    excluded_paths:
                        '含まれないもの: .env、vendor/、node_modules/、tests/ およびスキーマに関係のないその他のソースファイル。',
                    table: {
                        framework: 'フレームワーク',
                        files: '分析対象ファイル',
                        processing: '処理',
                        processing_local: 'ブラウザのみ',
                        processing_remote: 'サーバー（サインインが必要）',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: '戻る',
                },
                change_file_aria: 'ファイルを変更、現在: {{name}}',
                selected_file: '選択したファイル: {{name}}',
                back: '戻る',
                import: 'インポート',
                mismatch: {
                    title: 'このスキーマは {{detected}} のようですが、{{selected}} を選択しています。',
                    description:
                        '検出されたデータベース種別に切り替えるか、戻って別のものを選んでください。',
                    switch: '{{database}} に切り替え',
                    go_back: '戻る',
                },
                ambiguous: {
                    title: 'ソース DBMS を選択',
                    multiple_dbms_title: '複数のDBMSが検出されました',
                    selection_help_percentages:
                        'パーセンテージは各DBMSのSQL方言の一致度を示します。',
                    selection_help_recommended:
                        '星印は推奨されるDBMSを示します。',
                    selection_help_aria: 'パーセンテージと推奨に関するヘルプ',
                    confidence_explanation:
                        'パーセンテージは、各 DBMS の検出された SQL 方言との一致度を示します。',
                    description:
                        'SQL 方言を自動的に特定できませんでした。このスキーマの元 DBMS を確認してください。',
                    choose_source: 'ソース DBMS を選択',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}}（信頼度 {{percent}}%、自動検出）',
                    recommended_tooltip: '推奨DBMS',
                    recommended_aria: '{{database}}、自動検出された DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS の不一致',
                        mismatch_description:
                            'ファイルは {{detected}} を示していますが、{{selected}} を選択していました。',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'このインポートに適用するオプションを選択してください。',
                        selection_help_percentages:
                            'パーセンテージは各DBMSの一致度を示します。',
                        selection_help_recommended:
                            '星印はファイルに記載されたDBMSを示します。',
                        selection_help_aria:
                            'パーセンテージと推奨に関するヘルプ',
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
                    dialect: '{{database}} を検出',
                    dbml: 'DBML を検出',
                    metadata_json: 'メタデータ JSON を検出',
                    diagram_json: 'ダイアグラム JSON を検出',
                    invalid_diagram_json: '無効なダイアグラム JSON',
                    sql_ambiguous_title: 'SQL を検出',
                    sql_ambiguous_description:
                        'DBMS を自動的に特定できませんでした。',
                    clickhouse_unsupported: 'ClickHouse SQL を検出',
                    unsupported: 'サポートされていない形式',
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
                        'プロジェクトアーカイブを解析しています…',
                    detected: '{{framework}} プロジェクトを検出しました',
                    migrations_found_one:
                        'マイグレーションを {{count}} 件見つけました',
                    migrations_found_other:
                        'マイグレーションを {{count}} 件見つけました',
                    schema_files_found_one:
                        'スキーマファイルを {{count}} 件見つけました',
                    schema_files_found_other:
                        'スキーマファイルを {{count}} 件見つけました',
                    model_snapshots_found_one:
                        'モデルスナップショットを {{count}} 件見つけました',
                    model_snapshots_found_other:
                        'モデルスナップショットを {{count}} 件見つけました',
                    sql_migrations_found_one:
                        'SQL マイグレーションを {{count}} 件見つけました',
                    sql_migrations_found_other:
                        'SQL マイグレーションを {{count}} 件見つけました',
                    migrations_button_one:
                        'マイグレーションを {{count}} 件見つけました',
                    migrations_button_other:
                        'マイグレーションを {{count}} 件見つけました',
                    schema_files_button_one:
                        'スキーマファイルを {{count}} 件見つけました',
                    schema_files_button_other:
                        'スキーマファイルを {{count}} 件見つけました',
                    model_snapshots_button_one:
                        'モデルスナップショットを {{count}} 件見つけました',
                    model_snapshots_button_other:
                        'モデルスナップショットを {{count}} 件見つけました',
                    sql_migrations_button_one:
                        'SQL マイグレーションを {{count}} 件見つけました',
                    sql_migrations_button_other:
                        'SQL マイグレーションを {{count}} 件見つけました',
                    multiple_projects_title:
                        '複数のデータベーススキーマを検出しました',
                    multiple_projects_description:
                        'このアーカイブには複数の対応データベースプロジェクトが含まれています。インポートするものを選択してください。',
                    multiple_database_groups_title:
                        '複数のデータベーススキーマが検出されました',
                    multiple_database_groups_description:
                        'このプロジェクトには複数のデータベーススキーマが含まれています。インポートするスキーマを選択してください。',
                    choose_database_group: 'データベーススキーマを選択',
                    group_recommended_aria: '{{label}} を推奨',
                    group_recommended_tooltip: '推奨スキーマ',
                    choose_project: 'プロジェクトを選択',
                    unsupported_project:
                        'サポートされていないプロジェクトアーカイブ',
                    unsupported_project_description:
                        'このアーカイブ内に Laravel、Prisma、Drizzle、Rails、Entity Framework Core、Django の対応データベースプロジェクトが見つかりませんでした。',
                    project_root: 'プロジェクトルート: {{path}}',
                    sign_in_to_import_framework:
                        'インポートが利用可能になったら {{framework}} プロジェクトをインポートするにはサインインしてください。',
                    remote_processing_notice:
                        'インポートが利用可能になったら、スキーマ関連ファイルのみが処理されます。',
                    remote_processing_scope:
                        'アーカイブ全体や無関係なソースファイルはアップロードされません。',
                    remote_processing_security:
                        '解析は静的で、アップロードされたコードは実行しません。',
                },
                errors: {
                    unreadable_file: '選択したファイルを読み取れませんでした。',
                    malformed_json: 'JSON コンテンツを解析できませんでした。',
                    unsupported:
                        'この形式はスキーマのインポートに対応していません。',
                    diagram_json:
                        'ダイアグラム JSON はダイアグラムファイルのオプションからインポートできます。',
                    clickhouse_unsupported:
                        'ClickHouse では SQL DDL のインポートはサポートされていません。DBML を使うか、既存のデータベースからインポートしてください。',
                    file_too_large: '選択したファイルは 5 MB を超えています。',
                    archive_too_large:
                        '選択したプロジェクトアーカイブは 50 MB を超えています。',
                    archive_invalid:
                        '選択したファイルは有効なプロジェクトアーカイブではありません。',
                    unsupported_file_extension:
                        '.sql、.dbml、.json、および .zip プロジェクトアーカイブのみサポートされています。',
                    import_failed:
                        'スキーマをインポートできませんでした。内容を確認して再試行してください。',
                    invalid_diagram_json:
                        'ダイアグラム JSON が無効です。ファイルを確認して再度お試しください。',
                    invalid_diagram_json_hint:
                        'ファイルを確認して、もう一度お試しください。',
                    project_import: {
                        unauthenticated:
                            'このプロジェクトフレームワークをインポートするにはサインインしてください。',
                        parser_unavailable:
                            'このプロジェクトフレームワークは現在インポートできません。後でもう一度お試しください。',
                        unsafe_path:
                            'このプロジェクトバンドルに許可されないファイルパスがあります。',
                        duplicate_path:
                            'このプロジェクトバンドルに重複したファイルパスがあります。',
                        disallowed_file:
                            '選択したフレームワークで許可されないファイルがバンドルに含まれています。',
                        missing_evidence:
                            '選択したフレームワークに必要なスキーマファイルがバンドルに十分含まれていません。',
                        bundle_too_many_files:
                            'プロジェクトバンドルのファイル数が多すぎます。',
                        bundle_file_too_large:
                            'プロジェクトバンドル内のファイルが大きすぎます。',
                        bundle_total_too_large:
                            'プロジェクトバンドルの合計サイズが大きすぎます。',
                        parse_failed:
                            'プロジェクトスキーマを解析できませんでした。アーカイブを確認して再試行してください。',
                        network_failure:
                            'プロジェクトのインポート要求を完了できませんでした。接続を確認して再試行してください。',
                        remote_failure:
                            'プロジェクトインポートサービスが予期しないエラーを返しました。後でもう一度お試しください。',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMSの手順',
                    title: '手順',
                    step_1: 'ツール > オプション > クエリ結果 > SQL Serverに移動します。',
                    step_2: '「グリッドへの結果」を使用している場合、XML以外のデータの最大取得文字数を変更してください（9999999に設定）。',
                },
            },

            cancel: 'キャンセル',
            back: '戻る',
            // TODO: Translate
            empty_diagram: '空のデータベース',
            continue: '続行',
            import: 'インポート',
        },

        share_diagram_dialog: {
            title: 'ダイアグラムを共有',
            description:
                '編集者または閲覧者アクセスで共同編集者を招待します。FoxalDBアカウントが必要です。',
            share_button: '共有',
            empty_members: '共同編集者はまだいません。',
            remove: '削除',
            roles: {
                owner: 'オーナー',
                editor: '編集者',
                viewer: '閲覧者',
            },
            add_member: {
                title: '共同編集者を追加',
                email_label: 'メール',
                email_placeholder: 'メールアドレス',
                add: '追加',
                adding: '追加中…',
                cancel: 'キャンセル',
                success: '共有を更新しました。',
                helper: 'すでに FoxalDB アカウントがある人はすぐにアクセスできます。ない場合は、このメールアドレス宛の招待を作成します。ロールは共有パネルから変更できます。',
            },
            invitations: {
                heading: '保留中の招待',
                pending: '保留中',
                expired: '期限切れ',
                expires: '{{date}} に期限切れ',
                resend: '再送',
                resending: '再送しています…',
                renewed: '招待を更新しました。',
                revoke: '招待を取り消す',
                role_failed: '招待のロールを変更できませんでした。',
                resend_failed: '招待を更新できませんでした。',
                resend_limited:
                    'この招待を再送する前にしばらくお待ちください。',
                revoke_failed: '招待を取り消せませんでした。',
                load_failed: '招待を読み込めませんでした。',
            },
            errors: {
                load_failed: '共同編集者を読み込めませんでした。',
                add_failed: '共同編集者を追加できませんでした。',
                role_failed: '共同編集者の役割を変更できませんでした。',
                remove_failed: '共同編集者を削除できませんでした。',
            },
        },

        diagram_invitation: {
            title: 'ダイアグラムへの招待',
            loading: '招待を読み込んでいます…',
            invited_by: '招待者',
            diagram: 'ダイアグラム',
            role: '役割',
            sent_to: '送信先',
            expires: '有効期限',
            create_account: 'アカウントを作成',
            sign_in: 'ログイン',
            back: '戻る',
            wrong_account:
                'この招待は {{invitedEmail}} 宛です。現在 {{currentEmail}} でログインしています。',
            switch_account: 'ログアウトしてアカウントを切り替える',
            accept: '招待を承諾',
            accepting: '承諾しています…',
            accepted: 'この招待はすでに承諾されています。',
            open_diagram: 'ダイアグラムを開く',
            expired: 'この招待の有効期限が切れています。',
            revoked: 'この招待は取り消されました。',
            invalid: 'この招待リンクは無効です。',
            retry: '再試行',
            generic_error: '問題が発生しました。もう一度お試しください。',
        },

        diagram_role: {
            owner: '所有者',
            editor: '編集者',
            viewer: '閲覧者',
        },

        editor_role: {
            view_only: '閲覧のみ',
        },

        open_diagram_dialog: {
            title: 'ダイアグラムを開く',
            description: '下の一覧から開くダイアグラムを選択してください。',
            tabs: {
                device: 'このデバイス',
                online: 'オンライン',
            },
            local_storage_indicator: {
                description:
                    'このダイアグラムはこのブラウザにのみ保存されます。',
            },
            empty: {
                device: 'このデバイスにダイアグラムはありません。',
                online: 'オンラインのダイアグラムはありません。',
                online_role_filter:
                    'この役割のオンラインダイアグラムはありません。',
            },
            role_filter: {
                all: 'すべての役割',
                popover_title: '役割で絞り込み',
                filter_button_aria: '役割フィルターを開く',
                clear: 'フィルターを解除',
            },
            guest_online_disabled:
                'オンラインのダイアグラムにアクセスするにはサインインしてください。',
            table_columns: {
                database: 'データベース',
                name: 'ダイアグラム',
                role: '役割',
                created_at: '作成日',
                last_modified: '更新日',
                tables_count: 'テーブル',
                actions: '操作',
            },
            cancel: 'キャンセル',
            open: '開く',
            new_diagram: '新しいダイアグラム',
            put_online: {
                label: 'オンラインにする',
                copy: 'コピー',
                move: '移動',
                sign_in_required:
                    'このダイアグラムをオンラインにするにはサインインしてください',
            },
            errors: {
                put_online_failed:
                    'ダイアグラムをオンラインにできませんでした。',
                duplicate_failed: 'ダイアグラムを複製できませんでした。',
                copy_to_device_failed:
                    'ダイアグラムをこの端末にコピーできませんでした。',
            },
            diagram_actions: {
                open: '開く',
                duplicate: '複製',
                copy_to_device: 'この端末にコピー',
                delete: '削除',
            },
        },

        export_wizard: {
            filter: {
                back: '戻る',
                mode: {
                    none: 'フィルターなし',
                    current: '現在のフィルター',
                    custom: 'カスタムフィルター',
                    saved: '保存済みフィルター',
                },
                trigger: {
                    none: 'エクスポートフィルター',
                    current: 'エディターの現在のフィルター',
                    custom: 'カスタムエクスポートフィルター',
                    saved: '保存済みフィルター: {{name}}',
                    saved_missing: '保存済みフィルターを利用できません',
                },
                custom: {
                    use_draft: 'このカスタムフィルターを使用',
                },
                saved: {
                    search_placeholder: 'フィルターを検索…',
                    search_aria: '保存済みフィルターを検索',
                    empty: '保存済みフィルターはまだありません。',
                    invalid: 'この保存済みフィルターはこの図では無効です。',
                },
                block: {
                    custom_inactive:
                        '完全な条件を追加するか、別のフィルターモードを選んでください。',
                    current_inactive:
                        'エディターフィルターが空です。別のエクスポートフィルターを選んでください。',
                    saved_missing:
                        'この保存済みフィルターは利用できなくなりました。',
                    saved_invalid: 'この保存済みフィルターは適用できません。',
                    too_complex:
                        'このフィルターはエクスポートには複雑すぎます。',
                    invalid_references:
                        'このフィルターは存在しない図要素を参照しています。',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        'このエクスポートから除外された CHECK 制約が {{count}} 件あります',
                    trigger_aria_other:
                        'このエクスポートから除外された CHECK 制約が {{count}} 件あります',
                },
                tooltip: {
                    title_one: '除外された CHECK 制約が {{count}} 件',
                    title_other: '除外された CHECK 制約が {{count}} 件',
                    excluded_field_one:
                        'この制約は、フィルターで除外されたフィールドを使用しています。',
                    excluded_field_other:
                        'これらの制約は、フィルターで除外されたフィールドを使用しています。',
                    unverified_one:
                        'この制約で使用されるフィールドを確実に特定できませんでした。',
                    unverified_other:
                        'これらの制約で使用されるフィールドを確実に特定できませんでした。',
                    invalid_expression_one: 'この制約を検証できませんでした。',
                    invalid_expression_other:
                        'これらの制約を検証できませんでした。',
                    local_policy:
                        'ローカル図の一部テーブルエクスポートでは CHECK 分析を利用できません。',
                    service_unavailable:
                        '分析サービスは一時的に利用できません。未検証の制約は安全のため除外されました。',
                    unsupported_dialect:
                        'このデータベース方言では CHECK 分析はサポートされていません。',
                    resource_limit:
                        '図が大きすぎるため分析できませんでした。未検証の制約は除外されました。',
                    show_details: 'クリックして詳細を表示',
                },
                popover: {
                    title_one: '除外された CHECK 制約 ({{count}})',
                    title_other: '除外された CHECK 制約 ({{count}})',
                    close_aria: 'CHECK 除外の詳細を閉じる',
                },
                detail: {
                    excluded_field_one:
                        'フィルターで除外されたフィールド: {{field}}',
                    excluded_fields_other:
                        'フィルターで除外されたフィールド: {{fields}}',
                    excluded_field_unknown:
                        'この制約は、フィルターで除外されたフィールドを使用しています。',
                    unverified: 'この制約の依存関係を特定できませんでした。',
                    invalid_expression: 'この制約を検証できませんでした。',
                    unsupported_dialect:
                        'このデータベース方言では CHECK 分析はサポートされていません。',
                    analysis_unavailable:
                        'このエクスポートではこの制約を検証できませんでした。',
                    resource_limit:
                        '図が分析上限を超えたため、この制約を分析できませんでした。',
                },
            },
            title: 'エクスポート',
            description: 'ダイアグラムのエクスポート形式を選択してください。',
            back: '戻る',
            export: '書き出す',
            generated_files: {
                close_preview: 'プレビューを閉じる',
                close_preview_aria: 'ファイルプレビューを閉じる',
            },
            sql: {
                target_step: {
                    title: 'SQLをエクスポート',
                    description:
                        '{{database}} ダイアグラムのターゲットデータベースを選択してください。',
                    source_label: 'ソースデータベース: {{database}}',
                    same_dialect_description:
                        '{{database}} DDLとしてエクスポート',
                    cross_dialect_description:
                        '{{source}} から {{target}} に変換',
                },
                unsupported_source: {
                    title: '{{database}} のSQLエクスポートは利用できません',
                    description:
                        'FoxalDBではこのデータベースタイプの決定論的SQLエクスポートはサポートされていません。',
                },
                preview_step: {
                    title: 'SQLプレビュー',
                    description:
                        '生成された {{database}} スクリプトを確認してください。',
                    target_label: 'ターゲット: {{database}}',
                    generating: '{{database}} SQLを生成中...',
                    download: 'SQLをダウンロード',
                    error: 'SQLを生成できませんでした。もう一度お試しください。',
                    empty: '現在のダイアグラム用のSQLは生成されませんでした。',
                },
            },
            sections: {
                database: 'データベース',
                framework: 'フレームワーク',
                portable: 'スキーマ',
                visual: 'ビジュアル',
            },
            targets: {
                unsupported_framework:
                    '{{framework}}のエクスポートは図のデータベースと互換性がありません',
                sql: {
                    title: 'SQL',
                    description:
                        '現在のダイアグラムのデータベース DDL スクリプト',
                    description_generic: 'データベース DDL スクリプト',
                },
                dbml: {
                    title: 'DBML',
                    description: 'ポータブル DBML スキーマファイル',
                    coming_soon:
                        'ファイルエクスポートは近日公開予定。サイドパネルで DBML を表示・コピーできます。',
                },
                framework: {
                    coming_soon:
                        '将来のエクスポートマイルストーンで提供予定です。',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'ポータブル FoxalDB ダイアグラムファイル',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel マイグレーション ZIP アーカイブ',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma スキーマのエクスポート',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core のエクスポート',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails スキーマのエクスポート',
                },
                django: {
                    title: 'Django',
                    description:
                        'Django 6.1 そのまま組み込めるアプリのエクスポート',
                },
                drizzle: {
                    title: 'Drizzle',
                    description:
                        'Drizzle 0.45 スキーマパッケージのエクスポート',
                },
                png: {
                    title: 'PNG',
                    description: 'ラスター画像',
                },
                jpg: {
                    title: 'JPG',
                    description: 'ラスター画像',
                },
                svg: {
                    title: 'SVG',
                    description: 'ダイアグラムの SVG スナップショット',
                },
            },
            dbml: {
                preview_step: {
                    description: '生成された DBML スキーマを確認してください。',
                    generating: 'DBMLを生成中...',
                    download: 'DBMLをダウンロード',
                    error: 'DBMLを生成できませんでした。もう一度お試しください。',
                    empty: '現在のダイアグラム用のDBMLは生成されませんでした。',
                },
            },
            json: {
                download_step: {
                    description:
                        'このダイアグラムのポータブルなコピーをエクスポートします。',
                    explanation:
                        'ダイアグラム全体がエクスポートされます。このファイルをインポートすると新しいダイアグラムが作成され、現在のダイアグラムは上書きされません。',
                    filename_label: 'ファイル名: {{filename}}',
                    download: 'JSONをダウンロード',
                    loading: 'JSONプレビューを読み込み中...',
                    empty: '現在のエクスポート フィルターに一致するテーブルまたはビューがありません。',
                },
            },
            visual: {
                preview: {
                    title: 'プレビュー',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: '現在のエクスポート フィルターに一致するテーブルまたはビューがありません。',
                },
                options_step: {
                    description:
                        'この {{format}} 画像の書き出し方法を選択してください。',
                    explanation:
                        'ライブプレビュー付きでフィルター済みのダイアグラム画像を書き出します。',
                    show_views: 'ビューを表示',
                    show_views_description:
                        'エクスポート フィルターを通過するデータベース ビューを含めます。',
                    show_areas: 'エリアを表示',
                    show_areas_description:
                        'グループ化されたテーブルの周りにエリア枠を描画します。エリアを非表示にしてもテーブルは移動しません。',
                    show_notes: 'メモを表示',
                    show_notes_description:
                        '書き出す画像にダイアグラムのメモを含めます。',

                    filename_label: 'ファイル名: {{filename}}',
                    extent_label: '書き出し範囲',
                    extent_diagram: 'ダイアグラム全体',
                    extent_diagram_description:
                        '現在の表示外のテーブルを含め、描画中のダイアグラム全体を含めます。',
                    extent_viewport: '現在の表示',
                    extent_viewport_description:
                        'キャンバスに現在表示されている内容だけを書き出します。',
                    scale_label: '倍率',
                    scale_description:
                        '書き出し解像度の倍率です。\n2x はピクセル幅と高さを2倍にします。',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: '背景パターンを含める',
                    pattern_description:
                        '背景に控えめなグリッドパターンを追加します。',
                    transparent: '透明な背景',
                    transparent_description:
                        '単色の背景なしで PNG を書き出します。',
                    svg_limitation:
                        'この SVG はブラウザ向けのダイアグラムのスナップショットであり、\n完全に編集可能なベクターファイルではありません。',
                    svg_limitation_aria: 'SVG 書き出しの制限について',
                    export: '書き出す',
                    generating: '画像を生成しています...',
                    error: '画像を書き出せませんでした。もう一度お試しください。',
                    error_canvas:
                        '書き出すダイアグラムのキャンバスが見つかりません。',
                    error_too_large:
                        'このダイアグラムは {{scale}} では大きすぎて書き出せません。倍率を下げるか、現在の表示を書き出してください。',
                    error_empty: 'キャンバスに書き出すものがありません。',
                },
            },
            prisma: {
                unsupported_database:
                    '現在のデータベース種別では Prisma の書き出しは利用できません。',
                version_step: {
                    title: 'Prisma バージョン',
                    description:
                        'schema.prisma 書き出し用の Prisma メジャーバージョンを選択してください。',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: '推奨',
                    prisma_6: 'Prisma 6',
                    continue: '続行',
                },
                preview_step: {
                    description:
                        '生成された Prisma スキーマを確認してください。',
                    generating: 'Prisma スキーマを生成しています...',
                    download: 'schema.prisma をダウンロード',
                    generation_error:
                        'Prisma スキーマを生成できませんでした。もう一度お試しください。',
                    empty: '現在のダイアグラム用の Prisma スキーマは生成されませんでした。',
                    limitations: '制限',
                    errors: {
                        unsupported_database:
                            'このデータベース種別では Prisma の書き出しはサポートされていません。',
                        empty_diagram:
                            'ダイアグラムに書き出し可能なテーブルがありません。',
                        invalid_primary_key: 'テーブルの主キー設定が無効です。',
                        unsupported_structural_field:
                            '主キーまたは外部キーにサポートされていないフィールド型が使用されています。',
                        invalid_enum: '列挙型定義を書き出せませんでした。',
                    },
                    notes: {
                        view_skipped:
                            'データベースビューは Prisma スキーマに書き出されません。',
                        schema_namespace_unsupported:
                            'この書き出しではテーブルスキーマ/名前空間はマッピングされません。',
                        unsupported_field_omitted:
                            'サポートされていない一部のフィールドは省略されました。',
                        unsupported_default_omitted:
                            'サポートされていない一部のデフォルト値は省略されました。',
                        unsupported_index_omitted:
                            '一部のインデックスは省略されました。',
                        relation_skipped:
                            'リレーションを書き出せませんでした。',
                        relation_degraded:
                            'リレーションは精度を下げて書き出されました。',
                        composite_fk_unsupported:
                            '複合外部キーはサポートされていません。',
                        many_to_many_label_only:
                            '結合テーブルのない多対多リレーションはラベルのみで書き出されます。',
                        set_null_omitted:
                            'サポートされない箇所では ON DELETE SET NULL は省略されました。',
                        enum_skipped: '列挙型を書き出せませんでした。',
                        composite_type_skipped:
                            '複合型を書き出せませんでした。',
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
                    '現在のデータベース種類では EF Core エクスポートは利用できません。',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'この EF Core エクスポートについて',
                    export_info:
                        'このエクスポートは EF Core 10 (.NET 10) のモデル プロジェクトを生成します。\nマイグレーションは含まれません。\nエクスポートしたプロジェクトから EF Core CLI でローカルに作成してください。',
                    explanation:
                        'EF Core 10（.NET 10）のモデルプロジェクトをエクスポートします。データベースプロバイダーは現在のダイアグラムから推定されます。マイグレーションは生成されません。エクスポートしたプロジェクトからローカルで作成できます。',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'プロバイダー: {{provider}}',
                    migrations_not_generated:
                        'このエクスポートにはマイグレーションは含まれません。生成されたプロジェクトを使い、EF Core CLI でローカルにマイグレーションを作成してください。',
                    namespace: '名前空間',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        '生成プロジェクトのルート C# 名前空間です。\n空欄にすると、サーバーがダイアグラム名から選択します。',
                    namespace_help_aria: '名前空間のヘルプ',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext クラス名です。\n空欄にすると AppDbContext が使われます。',
                    db_context_help_aria: 'DbContext のヘルプ',
                    export: 'エクスポート',
                    generating: 'EF Core プロジェクトを生成しています…',
                    error_rate_limited:
                        'エクスポート要求が多すぎます。しばらく待ってから再試行してください。',
                    error_unexpected:
                        'EF Core プロジェクトをエクスポートできませんでした。もう一度お試しください。',
                    error_semantic:
                        'EF Core プロジェクトを生成できませんでした。',
                    error_unauthenticated:
                        'EF Core プロジェクトをエクスポートするにはサインインが必要です。',

                    errors: {
                        empty_diagram:
                            'ダイアグラムに書き出し可能なテーブルがありません。',
                    },
                },
                result_step: {
                    description:
                        '生成された EF Core プロジェクトを確認してください。',
                    success: 'EF Core プロジェクトを生成しました。',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'プロバイダー: {{provider}}',
                    generated_files: '生成されたファイル（{{count}}）',
                    notes: 'メモ',
                    download_zip: 'ZIP をダウンロード',
                    error_unsafe_path:
                        'エクスポートに安全でないファイルパスが含まれているため、ダウンロードしませんでした。',
                    error_empty_files:
                        'エクスポートにファイルが含まれていませんでした。',
                },
            },
            rails: {
                unsupported_database:
                    '現在のデータベース種類では Rails エクスポートを利用できません。',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'この Rails エクスポートについて',
                    export_info:
                        'このエクスポートは Rails 8.1 向けの現在スキーマのベースラインであり、再構築されたマイグレーション履歴ではありません。生成された README の手順に従い、新規または既存の Rails アプリに適用してください。',
                    explanation:
                        'このエクスポートは Rails 8.1 向けの現在スキーマのベースラインであり、再構築されたマイグレーション履歴ではありません。生成された README の手順に従い、新規または既存の Rails アプリに適用してください。',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'プロバイダー: {{provider}}',
                    generating: 'Rails パッケージを生成しています...',
                    success: 'Rails 8.1 パッケージを生成しました。',
                    generated_files: '生成ファイル ({{count}})',
                    notes_heading: '注意事項',
                    notes: railsExportNoteMessages,
                    download_zip: 'ZIP をダウンロード',
                    retry: '再試行',
                    error_semantic: 'Rails パッケージを生成できませんでした。',
                    error_unauthenticated:
                        'Rails パッケージをエクスポートするにはサインインが必要です。',
                    error_invalid_request:
                        'ダイアグラムをエクスポートできませんでした。無効か、サイズが大きすぎる可能性があります。',
                    error_rate_limited:
                        'エクスポート要求が多すぎます。しばらく待ってから再試行してください。',
                    error_unexpected:
                        'Rails パッケージをエクスポートできませんでした。もう一度お試しください。',
                    error_unsafe_path:
                        'エクスポートに安全でないファイルパスが含まれているため、ダウンロードしませんでした。',
                    error_empty_files:
                        'エクスポートにファイルが含まれていませんでした。',
                    error_invalid_package:
                        '生成されたパッケージは無効なため、ダウンロードしませんでした。',

                    errors: {
                        empty_diagram:
                            'ダイアグラムに書き出し可能なテーブルがありません。',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django エクスポートは現在 PostgreSQL、MySQL、MariaDB、SQLite をサポートしています。',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'この Django エクスポートについて',
                    export_info:
                        'このエクスポートはそのまま組み込める Django アプリ（`foxaldb_models`）です。0001_initial.py は現在のスキーマの初期マイグレーションであり、Django マイグレーション履歴の再構築ではありません。Django 6.1.3 に対する実行時検証は SQLite、PostgreSQL、MySQL、MariaDB を対象に実施済みです。',
                    explanation:
                        'このエクスポートはそのまま組み込める Django アプリ（`foxaldb_models`）です。0001_initial.py は現在のスキーマの初期マイグレーションであり、Django マイグレーション履歴の再構築ではありません。Django 6.1.3 に対する実行時検証は SQLite、PostgreSQL、MySQL、MariaDB を対象に実施済みです。',
                    django_version: 'Django {{version}}',
                    provider_label: 'プロバイダー: {{provider}}',
                    package_type:
                        'パッケージ: そのまま組み込める Django アプリ（`foxaldb_models`）',
                    generating: 'Django パッケージを生成しています…',
                    success: 'Django 6.1 パッケージを生成しました。',
                    generated_files: '生成されたファイル（{{count}}）',
                    notes_heading: 'メモ',
                    warnings_heading: '警告 ({{count}})',
                    adaptations_heading_one: '技術的な適応',
                    adaptations_heading_other: '技術的な適応 ({{count}})',
                    path_label: 'パス: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'ZIP をダウンロード',
                    retry: '再試行',
                    error_semantic: 'Django パッケージを生成できませんでした。',
                    error_unauthenticated:
                        'Django パッケージをエクスポートするにはサインインが必要です。',
                    error_invalid_request:
                        'ダイアグラムをエクスポートできませんでした。無効または大きすぎる可能性があります。',
                    error_rate_limited:
                        'エクスポート要求が多すぎます。しばらく待ってから再試行してください。',
                    error_unexpected:
                        'サーバー上で Django エクスポートに失敗しました。もう一度お試しください。',
                    error_network:
                        'サーバーに接続できません。接続を確認してもう一度お試しください。',
                    error_unsafe_path:
                        'エクスポートに安全でないファイルパスが含まれているため、ダウンロードされませんでした。',
                    error_empty_files:
                        'エクスポートにファイルが含まれていませんでした。',
                    error_invalid_package:
                        '生成されたパッケージは無効なため、ダウンロードしませんでした。',
                    errors: {
                        unsupported_database:
                            'このデータベースタイプでは Django エクスポートは利用できません。',
                        empty_diagram:
                            'ダイアグラムにエクスポート可能なテーブルがありません。',
                        unsupported_structural_field:
                            '「{{path}}」の主キーフィールドは Django で表現できません。',
                        mysql_catalog_collision:
                            '「{{path}}」の catalog 削除後に MySQL catalog が衝突します。',
                        mariadb_catalog_collision:
                            '「{{path}}」の catalog 削除後に MariaDB catalog が衝突します。',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle エクスポートは現在 PostgreSQL、MySQL、MariaDB、SQLite をサポートしています。',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'この Drizzle エクスポートについて',
                    export_info:
                        'このエクスポートは Drizzle スキーマパッケージです。schema.ts が信頼できる情報源です。drizzle.config.ts は認証情報なしです（dialect、スキーマパス、出力ディレクトリのみ）。SQL マイグレーション履歴は再構築されません。drizzle-kit の実行時検証は SQLite、PostgreSQL、MySQL、MariaDB を対象に実施済みです。',
                    explanation:
                        'このエクスポートは Drizzle スキーマパッケージです。schema.ts が信頼できる情報源です。drizzle.config.ts は認証情報なしです（dialect、スキーマパス、出力ディレクトリのみ）。SQL マイグレーション履歴は再構築されません。drizzle-kit の実行時検証は SQLite、PostgreSQL、MySQL、MariaDB を対象に実施済みです。',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'プロバイダー: {{provider}}',
                    package_type:
                        'パッケージ: Drizzle スキーマ（schema.ts + drizzle.config.ts）',
                    generating: 'Drizzle パッケージを生成しています…',
                    success: 'Drizzle パッケージを生成しました。',
                    generated_files: '生成されたファイル（{{count}}）',
                    notes_heading: 'メモ',
                    warnings_heading: '警告 ({{count}})',
                    adaptations_heading_one: '技術的な適応',
                    adaptations_heading_other: '技術的な適応 ({{count}})',
                    path_label: 'パス: {{path}}',
                    unknown_note:
                        '追加のエクスポートメモが返されましたが、ローカライズできませんでした。',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'ZIP をダウンロード',
                    retry: '再試行',
                    error_semantic:
                        'Drizzle パッケージを生成できませんでした。',
                    error_unauthenticated:
                        'Drizzle パッケージをエクスポートするにはサインインが必要です。',
                    error_invalid_request:
                        'ダイアグラムをエクスポートできませんでした。無効または大きすぎる可能性があります。',
                    error_rate_limited:
                        'エクスポート要求が多すぎます。しばらく待ってから再試行してください。',
                    error_unexpected:
                        'サーバー上で Drizzle エクスポートに失敗しました。もう一度お試しください。',
                    error_network:
                        'サーバーに接続できません。接続を確認してもう一度お試しください。',
                    error_unsafe_path:
                        'エクスポートに安全でないファイルパスが含まれているため、ダウンロードされませんでした。',
                    error_empty_files:
                        'エクスポートにファイルが含まれていませんでした。',
                    error_invalid_package:
                        '生成されたパッケージは無効なため、ダウンロードしませんでした。',
                    errors: {
                        unsupported_database:
                            'このデータベースタイプでは Drizzle エクスポートは利用できません。',
                        empty_diagram:
                            'ダイアグラムにエクスポート可能なテーブルがありません。',
                        unsupported_structural_field:
                            '「{{path}}」上の主キーまたは構造フィールドは Drizzle で表現できません。',
                        mysql_catalog_collision:
                            '複数の MySQL catalog が同じ物理テーブル「{{path}}」を含んでおり、1 つの Drizzle MySQL スキーマに安全に平坦化できません。',
                        mariadb_catalog_collision:
                            '複数の MariaDB catalog が同じ物理テーブル「{{path}}」を含んでおり、1 つの Drizzle MariaDB スキーマに安全に平坦化できません。',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Laravelマイグレーションの書き出し方法を選択します。',
                    explanation:
                        '現在のダイアグラムからLaravelマイグレーションファイルのZIPを生成します。',
                    filename_label: 'ファイル名: {{filename}}',
                    laravel_version: 'Laravelバージョン',
                    version_recommended: '推奨',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacyバージョン',
                    legacy_warning_description:
                        'このLaravelバージョンには、今後セキュリティ修正が提供されません。マイグレーションの構造は確認されますが、このバージョンでの実行は自動テストされなくなりました。',
                    include_indexes: 'テーブルインデックスを含める',
                    include_indexes_description:
                        '明示的なテーブルインデックス定義を書き出します。\nフィールドレベルのユニーク制約は常に含まれます。',
                    include_foreign_keys: '外部キーを含める',
                    include_foreign_keys_description:
                        '外部キー用のマイグレーションファイルを別に書き出します。',
                    export: '書き出す',
                    generating: 'Laravelマイグレーションを生成しています...',
                    error: 'Laravelマイグレーションを書き出せませんでした。もう一度お試しください。',
                    error_unauthenticated:
                        'Laravelマイグレーションを書き出すにはサインインが必要です。',
                    error_forbidden:
                        'このダイアグラムを書き出す権限がありません。',
                    error_not_found: 'このダイアグラムが見つかりませんでした。',
                    error_empty:
                        'このダイアグラムには書き出せるテーブルがありません。',
                    error_invalid:
                        'ダイアグラムを書き出せませんでした。スキーマを確認してもう一度お試しください。',
                    error_network:
                        'サーバーに接続できませんでした。接続を確認してもう一度お試しください。',
                },
            },
        },

        export_dialog: {
            title: 'エクスポート',
            description: 'ダイアグラムのエクスポート形式を選択してください。',
            schema_code_section: 'スキーマ / コード',
            visual_section: 'ビジュアル',
            sql: {
                title: 'SQL',
                description:
                    '現在のダイアグラム用のデータベース DDL スクリプト',
                description_generic: 'データベース DDL スクリプト',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'ファイルエクスポートは近日対応予定です。サイドパネルで DBML を表示・コピーできます。',
            },
            diagram_json: {
                title: 'ダイアグラム JSON',
                description: 'ポータブルな FoxalDB ダイアグラムファイル',
            },
            laravel_migrations: {
                title: 'Laravel マイグレーション',
                description: 'Laravel マイグレーション ZIP ファイル',
            },
            png: {
                title: 'PNG',
                description: 'ラスター画像',
            },
            jpg: {
                title: 'JPG',
                description: 'ラスター画像',
            },
            svg: {
                title: 'SVG',
                description: 'ベクター画像',
            },
        },

        export_sql_dialog: {
            title: 'SQLをエクスポート',
            description:
                'ダイアグラムスキーマを{{databaseType}}スクリプトにエクスポート',
            close: '閉じる',
            loading: {
                text: 'AIが{{databaseType}}のSQLを生成中...',
                description: 'これには最大30秒かかります。',
            },
            error: {
                message:
                    'SQLスクリプトの生成中にエラーが発生しました。後でもう一度試すか、。',
                description:
                    'OPENAI_TOKENを自由に使用して、マニュアルを<0>こちら</0>で確認してください。',
            },
        },

        create_relationship_dialog: {
            title: 'リレーションシップを作成',
            primary_table: '主テーブル',
            primary_field: '主フィールド',
            referenced_table: '参照テーブル',
            referenced_field: '参照フィールド',
            primary_table_placeholder: 'テーブルを選択',
            primary_field_placeholder: 'フィールドを選択',
            referenced_table_placeholder: 'テーブルを選択',
            referenced_field_placeholder: 'フィールドを選択',
            no_tables_found: 'テーブルが見つかりません',
            no_fields_found: 'フィールドが見つかりません',
            create: '作成',
            cancel: 'キャンセル',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'このスキーマは {{detected}} のようですが、このダイアグラムは {{selected}} です。',
                    description:
                        '異なるデータベース間のインポートはまだサポートされていません。',
                    cancel: 'キャンセル',
                },
                ambiguous: {
                    description:
                        'SQL 方言を自動識別できませんでした。現在の {{selected}} ダイアグラム向けにこのスキーマをどう解釈するか確認してください。',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'スキーマを選択',
            description:
                '現在、複数のスキーマが表示されています。新しいテーブル用に1つを選択してください。',
            cancel: 'キャンセル',
            confirm: '確認',
        },

        update_table_schema_dialog: {
            title: 'スキーマを変更',
            description: 'テーブル「{{tableName}}」のスキーマを更新',
            cancel: 'キャンセル',
            confirm: '変更',
        },

        create_table_schema_dialog: {
            title: '新しいスキーマを作成',
            description:
                'スキーマがまだ存在しません。テーブルを整理するために最初のスキーマを作成してください。',
            create: '作成',
            cancel: 'キャンセル',
        },
        // TODO: Translate
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'このダイアグラムを開けませんでした。接続を確認して再試行してください。',
                load_local_failed:
                    'このデバイスのダイアグラムを読み込めませんでした。もう一度お試しください。',
                load_remote_failed:
                    'オンラインダイアグラムを読み込めませんでした。もう一度お試しください。',
                session_restore_failed:
                    'セッションを復元できませんでした。もう一度お試しください。',
            },
            recovery: {
                retry: '再試行',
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
                description: 'エラーが発生しました。もう一度お試しください。',
            },
        },
        import_diagram_dialog: {
            title: 'ダイアグラムを復元',
            description:
                'ダイアグラムのバックアップ JSON をアップロードします。新しいダイアグラムを作成し、開いているダイアグラムを置き換えたりマージしたりしません。',
            cancel: 'キャンセル',
            import: '復元',
            error: {
                title: 'ダイアグラムを復元できませんでした',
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
            one_to_one: '1対1',
            one_to_many: '1対多',
            many_to_one: '多対1',
            many_to_many: '多対多',
        },

        canvas_context_menu: {
            new_table: '新しいテーブル',
            new_view: '新しいビュー',
            new_relationship: '新しいリレーションシップ',
            new_area: '新しいエリア',
            new_note: '新しいメモ',
        },

        table_node_context_menu: {
            edit_table: 'テーブルを編集',
            duplicate_table: 'テーブルを複製',
            delete_table: 'テーブルを削除',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'エリアに移動',
            no_area: 'エリアなし',
        },

        // TODO: Add translations
        snap_to_grid_tooltip: 'Snap to Grid (Hold {{key}})',

        editing_conflict: {
            one: '{{name}}もこれを編集しています。',
            two: '{{name1}}と{{name2}}もこれを編集しています。',
            many: '{{name}}と他{{count}}人もこれを編集しています。',
            fallback_name: '共同編集者',
            last_writer_wins:
                '変更はロックされていません。最後に保存された編集が優先されます。',
        },

        tool_tips: {
            double_click_to_edit: 'ダブルクリックして編集',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'データベースの図を設計し、可視化し、共有できます。',
                support:
                    'ブラウザですぐに始めるか、サインインして図をオンラインに保存し、共同で作業できます。',
                guest_note:
                    'アカウントがない場合、図はこのブラウザに残ります。',
                online_diagram:
                    'このオンラインの図を開くにはサインインしてください。',
            },
            dialog: {
                account_title: 'アカウント',
                login_title: 'FoxalDBにサインイン',
                register_title: 'FoxalDBアカウントを作成',
                account_description: '現在のセッションを管理します。',
                login_description:
                    'サインインして、より多くのダイアグラムを保存し同期しましょう。',
                register_description:
                    'アカウントを作成して、より多くのダイアグラムを保存しましょう。',
                checking_session: 'セッションを確認中...',
                continue_without_account: 'アカウントなしで続行',
                back: '戻る',
            },
            login: {
                title: 'ログイン',
                email_label: 'メールアドレス',
                password_label: 'パスワード',
                submit: 'サインイン',
                submitting: 'サインイン中...',
                switch_to_register: '登録',
                forgot_password: 'パスワードをお忘れですか？',
                no_account: 'アカウントをお持ちでないですか？',
            },
            password_visibility: {
                show: 'パスワードを表示',
                hide: 'パスワードを非表示',
            },
            register: {
                title: '登録',
                first_name_label: '名',
                last_name_label: '姓',
                email_label: 'メールアドレス',
                password_label: 'パスワード',
                password_confirmation_label: 'パスワードの確認',
                submit: 'アカウントを作成',
                submitting: 'アカウントを作成中...',
                switch_to_login: 'ログイン',
                already_have_account: 'すでにアカウントをお持ちですか？',
                accept_terms:
                    '<terms>利用規約</terms>に同意し、<privacy>プライバシーポリシー</privacy>を確認しました。',
                accept_terms_required:
                    'アカウントを作成するには利用規約に同意してください。',
            },
            account: {
                signed_in_as: 'ログイン中',
                logout: 'ログアウト',
                back_to_editor: 'エディターに戻る',
            },
            settings: {
                title: 'ユーザー設定',
                description: '個人情報とパスワードを更新します。',
                change_password_heading: 'パスワードを変更',
                current_password_label: '現在のパスワード',
                new_password_label: '新しいパスワード',
                password_confirmation_label: '新しいパスワードを確認',
                first_name_label: '名',
                last_name_label: '姓',
                email_label: 'メールアドレス',
                email_change_password_hint:
                    'メールアドレスを変更するには、現在のパスワードを入力してください。新しいアドレスの確認が必要です。',
                email_change_success_description:
                    'メールアドレスを更新しました。確認が必要な機能を使う前に、新しいアドレスを確認してください。',
                submit: '変更を保存',
                submitting: '保存中...',
                success_title: 'プロフィールを更新しました',
                success_description: 'プロフィールを保存しました。',
                diagram_creation: {
                    heading: '新しいダイアグラム',
                    description:
                        'サインイン中にダイアグラムを作成するとき、FoxalDB は既定の保存場所を使うか、毎回確認できます。',
                    ask_each_time: '毎回確認する',
                    prefer_device: '既定：このデバイス（ブラウザー）',
                    prefer_online: '既定：FoxalDB アカウント（オンライン）',
                    saving: '設定を保存しています…',
                    reset_success_title: '設定を更新しました',
                    reset_success_description:
                        '次にダイアグラムを作成するとき、保存先を聞きます。',
                    save_error_title: '設定を保存できませんでした',
                    save_error_description:
                        '設定を更新できませんでした。もう一度お試しください。',
                },
                danger_zone: {
                    title: '危険ゾーン',
                    description:
                        'アクセスはすぐに無効になります。オンラインのアカウントデータは90日間復元できます。その後は完全に削除されます。',
                    device_warning:
                        'このデバイスだけに保存されている図は、FoxalDBアカウントを閉じても削除されません。',
                    delete_account: 'アカウントを削除',
                    confirm_title: 'アカウントを削除',
                    confirm_description:
                        'アクセスはすぐに終了します。このアカウントと対象のオンライン図は90日間復元できます。その後、アカウントは完全に削除されます。このデバイスだけに保存されている図は、このブラウザーに残ります。',
                    current_password_label: '現在のパスワード',
                    current_password_invalid:
                        '現在のパスワードが正しくありません。',
                    submit: 'アカウントを削除',
                    submitting: 'アカウントを削除しています...',
                    failure:
                        'アカウントを削除できませんでした。もう一度お試しください。',
                },
            },
            account_recovery: {
                recoverable_description:
                    'このアドレスは、最近削除されたアカウントに関連付けられています。',
                recoverable_until: 'このアカウントは{{date}}まで復元できます。',
                restore_action: 'アカウントを復元',
                requesting: '送信しています...',
                instructions_sent:
                    'このアカウントを復元できる場合は、復旧手順をこのメールアドレスに送信しました。',
                unavailable: 'このアドレスではアカウントを作成できません。',
                request_error:
                    '復旧手順を送信できませんでした。もう一度お試しください。',
                page_title: 'FoxalDB — アカウントを復元',
                confirm_title: 'アカウントを復元',
                confirm_description:
                    '復元するとアカウントが再び有効になり、対象のオンライン図が戻ります。その後、サインインが必要です。',
                restoring: '復元しています...',
                restored_title: 'アカウントが復元されました。',
                restored_description:
                    '続けるには、現在のパスワードでサインインしてください。',
                sign_in: 'サインイン',
                invalid_title:
                    'この復元リンクは無効か、有効期限が切れています。',
                invalid_description:
                    '登録ページから新しい復元メールを依頼してください。',
            },
            nav: {
                sign_in: 'サインイン',
                logout: 'ログアウト',
                loading: '...',
                user_menu: 'アカウント',
                settings: '設定',
                change_language: '言語',
            },
            pages: {
                login_title: 'FoxalDB — ログイン',
                register_title: 'FoxalDB — 登録',
                checking_session: 'セッションを確認中…',
            },
            verify: {
                page_title: 'FoxalDB — メール確認',
                title: 'メールアドレスを確認',
                description:
                    'FoxalDBのオンライン機能を使う前にメールアドレスを確認してください。再送またはログアウトできるよう、サインインしたままです。',
                email_label: 'メール',
                resend: 'メールを再送',
                sending: '送信中…',
                sent: '確認メールを送信しました。',
                resend_failure:
                    '確認メールを送信できませんでした。もう一度お試しください。',
                cooldown: '{{seconds}}秒後に再送できます。',
                verified_title: 'メールを確認しました',
                verified_description:
                    'メールアドレスは確認済みです。FoxalDBのオンライン機能を使えます。',
                verified_continue: '続ける',
                invalid_title: '確認リンクが無効です',
                invalid_description:
                    'このリンクは無効か、期限が切れています。サインイン中なら新しいメールを依頼してください。',
                sign_in: 'サインイン',
                logout: 'ログアウト',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — パスワードをお忘れの方',
                    title: 'パスワードをお忘れですか？',
                    description:
                        'FoxalDBアカウントのメールアドレスを入力してください。アカウントが存在する場合、リセットリンクを送信します。',
                    email_label: 'メール',
                    send: 'リンクを送信',
                    sending: '送信中…',
                    sent: 'このメールアドレスにアカウントが存在する場合、リセットリンクを送信しました。',
                    back_to_sign_in: 'サインインに戻る',
                },
                reset: {
                    page_title: 'FoxalDB — パスワードのリセット',
                    title: 'パスワードをリセット',
                    email_label: 'メール',
                    password_label: '新しいパスワード',
                    password_confirmation_label: '新しいパスワード（確認）',
                    submit: 'パスワードをリセット',
                    submitting: 'リセット中…',
                    success_title: 'パスワードを更新しました',
                    success_description:
                        'パスワードをリセットしました。新しいパスワードでサインインしてください。',
                    invalid_title: 'リンクが無効です',
                    invalid_description:
                        'このリセットリンクは無効か期限切れです。新しいリンクをリクエストしてください。',
                    sign_in: 'サインイン',
                },
                errors: {
                    rate_limit:
                        'リクエストが多すぎます。しばらく待ってから再試行してください。',
                    server: 'リクエストを完了できませんでした。もう一度お試しください。',
                },
            },
            errors: {
                first_name_required: '名は必須です。',
                last_name_required: '姓は必須です。',
                generic: '問題が発生しました。',
            },
        },

        dbml: {
            ref_format: {
                label: '参照スタイル',
                inline: 'インライン参照',
                standard: '標準参照',
                show_inline: 'インライン参照を表示',
                show_standard: '標準参照を表示',
                hint: 'エクスポートする DBML でリレーションをどの形式で書くか選択します。',
            },
        },

        merge_wizard: {
            title: 'マージ',
            description: '比較するソース',
            source_label: 'ソース',
            source_hint: '形式は自動で判定されます。',
            choose_file: 'ファイルを取り込む',
            change_file_aria:
                '選択中のファイル: {{name}}。別のファイルを選ぶ。',
            analyzing: 'ソースを判定しています…',
            detection: {
                unsupported_description: 'この形式はマージに対応していません。',
            },
            compare: '比較',
            comparing: '比較しています…',
            cancel: 'キャンセル',
            applying: '適用しています…',
            applied: 'マージを適用しました',
            unavailable: 'マージは保存済みの図で使えます。',
            include_deletions: {
                label: '削除を提案する',
                description:
                    '比較したソースにない要素を図から削除するよう提案します。',
                warning:
                    '部分的なソースは、含まれない要素の削除を提案することがあります。',
                warning_info_aria: '部分的なソースでの削除についての情報',
            },
            errors: {
                unable_to_detect: 'このソースを判定できませんでした。',
                unsupported_source: 'このソースはサポートされていません。',
                unsupported_file_extension:
                    'このファイル形式はサポートされていません。',
                malformed_source: 'このソースを読み取れませんでした。',
                invalid_diagram_json:
                    'ダイアグラム JSON が無効です。ファイルを確認して再度お試しください。',
                malformed_archive: 'このアーカイブを読み取れませんでした。',
                unreadable_file: '選択したファイルを読み取れませんでした。',
                file_too_large: 'このファイルは大きすぎます。',
                malformed_diagram: 'このソースを比較できませんでした。',
                database_type_mismatch:
                    'このソースは図のデータベースと一致しません。',
                payload_too_large: '比較データが大きすぎます。',
                analysis_failed: '比較に失敗しました。',
                rate_limit:
                    '比較が多すぎます。しばらくしてから再試行してください。',
                unauthenticated: '比較するにはサインインしてください。',
                forbidden: 'この図は比較できません。',
                unexpected: '比較に失敗しました。',
                autosave_failed: '比較の前に図を保存できませんでした。',
                stale_comparison:
                    '図が変更されました。もう一度比較してください。',
                incomplete_selection:
                    'この比較は最新ではありません。もう一度比較してください。',
                project_unreadable: 'このプロジェクトを読み取れませんでした。',
                invalid_resolution: '続けるには有効な選択肢を選んでください。',
            },
            apply_errors: {
                malformed_diagram: 'マージを適用できませんでした。',
                database_type_mismatch:
                    'このソースは図のデータベースと一致しません。',
                payload_too_large: 'マージが大きすぎます。',
                unsupported_source: 'このソースはサポートされていません。',
                analysis_failed: 'マージに失敗しました。',
                rate_limit:
                    'マージの試行が多すぎます。しばらくしてから再試行してください。',
                unauthenticated: 'マージするにはサインインしてください。',
                forbidden: 'この図をマージできません。',
                unexpected: 'マージに失敗しました。',
            },
            preview: {
                canvas_aria: 'スキーママージ図のプレビュー',
            },
            result: {
                summary: 'マージする前に変更内容を確認します。',
                change_legend_aria: '変更アイコンの説明',
                change_legend_title: '凡例',
                operation_detail_aria: '変更の詳細',
                changes: '変更',
                preview: 'プレビュー',
                no_differences: '差分はありません',
                done: '完了',
                views_not_compared:
                    'このソース形式ではビューを確実に比較できません。',
                analysis_error: 'この比較を確認できませんでした。',
                empty_section: '変更なし',
                counter: '{{selected}} / {{total}}',
                properties_changed_one:
                    '{{count}} 件のプロパティが変更されました',
                properties_changed_other:
                    '{{count}} 件のプロパティが変更されました',
                merge_one: '{{count}} 件の変更をマージ',
                merge_other: '{{count}} 件の変更をマージ',
                select_change: '変更を選択: {{description}}',
                select_all_section: '{{section}}の変更をすべて選択',
                attribute_changed: '{{attribute}}が変更されました',
                empty_value: 'なし',
                sections: {
                    table: 'テーブル',
                    field: 'フィールド',
                    relationship: 'リレーション',
                    index: 'インデックス',
                    check: 'CHECK 制約',
                    view: 'ビュー',
                },
                merge_disabled_empty:
                    'マージする変更を少なくとも 1 つ選択してください。',
                merge_disabled_conflict:
                    'マージする前に選択中の競合を解消してください。',
                merge_disabled_conflicts_one:
                    'マージする前に {{count}} 件の競合を解消する必要があります。',
                merge_disabled_conflicts_other:
                    'マージする前に {{count}} 件の競合を解消する必要があります。',
                section_conflict:
                    'このカテゴリには解消が必要な競合があります。',
                pk_confirm_title: '主キーの変更を確認',
                pk_confirm_description:
                    'このマージは複合主キーを縮小し、テーブルの一意性ルールを変える可能性があります。',
                pk_confirm_tables: '対象テーブル: {{tables}}。',
                warnings: {
                    ambiguous_check_replacement:
                        '削除が無効なため、既存の CHECK 制約は残ります。独立した追加である場合のみ選択してください。',
                    ambiguous_index_replacement:
                        '削除が無効なため、既存のインデックスは残ります。独立した追加である場合のみ選択してください。',
                    invalid_check: 'この CHECK 式は無効なため適用できません。',
                    unresolved_check:
                        'この制約が使用する列を特定できませんでした。',
                    check_resource_limit:
                        'この CHECK 式は大きすぎて解析できず、適用できません。',
                    surviving_check_requires_deletion:
                        'この変更には CHECK 制約の削除が必要です。',
                    surviving_check_blocks_field_change:
                        '残っている CHECK 制約を削除できないため、この変更はブロックされています。',
                    unresolved_check_requires_deletion:
                        'この変更には未解決の CHECK 制約の削除が必要です。',
                    unresolved_check_blocks_field_change:
                        '未解決の CHECK 制約の互換性を確認できないため、この変更はブロックされています。',
                    unresolved_check_conflicts_with_field_change:
                        'この操作は選択中の別の変更と両立しません。',
                    mutual_field_check:
                        'これらの新しいフィールド検査は相互に依存しており、両方を選択する必要があります。',
                    blocked_prerequisite:
                        'この変更はブロックされた操作に依存しています。',
                    composite_primary_key_reduction:
                        'この変更は複合主キーを縮小します。',
                    composite_primary_key_change:
                        'この変更は複合主キーを変更します。',
                    active_conflict:
                        'この操作は選択中の別の変更と両立しません。',
                    blocked: 'この操作は適用できません。',
                },
                change: {
                    add: '追加',
                    modify: '変更',
                    rename: '名前変更',
                    delete: '削除',
                },
                action_description: {
                    add: '{{label}}を追加',
                    modify: '{{label}}を変更',
                    rename: '{{from}}を{{to}}に名前変更',
                    delete: '{{label}}を削除',
                },
                entity: {
                    table: 'テーブル {{name}}',
                    view: 'ビュー {{name}}',
                },
                cardinality: {
                    one: '1',
                    many: '多',
                },
                attributes: {
                    type: '型',
                    nullable: 'NULL 可',
                    primaryKey: '主キー',
                    unique: '一意',
                    increment: '自動増分',
                    isArray: '配列',
                    length: '長さ',
                    precision: '精度',
                    scale: 'スケール',
                    default: '既定値',
                    comment: 'コメント',
                    check: 'チェック',
                    collation: '照合順序',
                    name: '名前',
                    onDelete: '削除時',
                    onUpdate: '更新時',
                    sourceCardinality: '参照元の多重度',
                    targetCardinality: '参照先の多重度',
                    materialized: 'マテリアライズド',
                    indexes: 'インデックスが変更されました',
                    checks: 'チェックが変更されました',
                    dependencies: '依存関係が変更されました',
                    sourceFields: '参照元の列が変更されました',
                    targetFields: '参照先の列が変更されました',
                },
            },
        },

        legal: {
            nav: {
                label: '法的情報',
                legal: '法的通知',
                privacy: 'プライバシーポリシー',
                terms: '利用規約',
                source: 'ソースコード',
                home: 'ホーム',
            },
            last_updated: '最終更新: {{date}}',
            pages: {
                legal_title: 'FoxalDB 法的通知',
                privacy_title: 'FoxalDB プライバシーポリシー',
                terms_title: 'FoxalDB 利用規約',
            },
        },

        language_select: {
            change_language: '言語',
        },

        on: 'オン',
        off: 'オフ',
    },
};

export const jaMetadata: LanguageMetadata = {
    name: 'Japanese',
    nativeName: '日本語',
    code: 'ja',
    countryCode: 'jp',
};
