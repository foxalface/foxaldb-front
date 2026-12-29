import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/ru';
import { djangoExportNoteMessages } from '../django-export-notes/ru';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/ru';

export const ru: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Обязательно',
            required_fields: 'Заполните обязательные поля.',
            invalid_fields: 'Некоторые поля требуют внимания.',
            invalid_email: 'Введите действительный адрес электронной почты.',
            password_confirmation: 'Пароли не совпадают.',
            invalid: 'Проверьте это поле.',
            too_short: 'Слишком коротко.',
            too_long: 'Слишком длинно.',
            already_used: 'Это значение уже используется.',
        },
        errors: {
            network:
                'Проблема с сетью. Проверьте подключение и попробуйте снова.',
            forbidden: 'У вас нет разрешения на это действие.',
            not_found: 'Не удалось это найти.',
            server: 'На нашей стороне произошла ошибка. Попробуйте снова.',
            too_many_requests:
                'Слишком много запросов. Подождите и попробуйте снова.',
            unauthenticated: 'Войдите, чтобы продолжить.',
            session_expired: 'Сеанс истёк. Войдите снова.',
            invalid_credentials: 'Электронная почта или пароль неверны.',
            generic: 'Что-то пошло не так. Попробуйте снова.',
        },
        toast: {
            close: 'Закрыть',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Типы полей несовместимы',
            incompatible_fields_description:
                'Связи можно создавать только между совместимыми типами полей',
        },
        dbml_toasts: {
            generate_failed_title: 'Не удалось экспортировать DBML',
            generate_failed_description: 'Не удалось сформировать DBML.',
            empty_field_names:
                'Поля без имени в {{tables}} исключены из экспорта DBML.',
        },
        editor_sidebar: {
            tables: 'Таблицы',
            refs: 'Ссылки',
            dependencies: 'Зависимости',
            custom_types: 'Пользовательские типы',
            conversations: 'Беседы',
            conversations_unread_aria:
                '{{count}} непрочитанных сообщений в обсуждениях',
            visuals: 'Визуальные элементы',
            activities: 'Активность',
            share: 'Поделиться',
            tags: 'Теги',
            filters: 'Фильтры',
        },
        menu: {
            actions: {
                diagram: 'Диаграмма',
                new: 'Новая...',
                open: 'Открыть...',
                save: 'Сохранить',
                import: 'Импортировать базу данных',
                export: 'Экспортировать...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'Экспорт SQL',
                export_as: 'Экспортировать как',
                merge: 'Объединить...',
                delete_diagram: 'Удалить',
            },
            edit: {
                edit: 'Изменение',
                undo: 'Отменить',
                redo: 'Вернуть',
                clear: 'Очистить',
            },
            view: {
                view: 'Вид',
                show_sidebar: 'Показать боковую панель',
                hide_sidebar: 'Скрыть боковую панель',
                hide_cardinality: 'Скрыть виды связи',
                show_cardinality: 'Показать виды связи',
                show_field_attributes: 'Показать атрибуты поля',
                hide_field_attributes: 'Скрыть атрибуты поля',
                zoom_on_scroll: 'Увеличение при прокрутке',
                show_views: 'Представления базы данных',
                theme: 'Тема',
                show_dependencies: 'Показать зависимости',
                hide_dependencies: 'Скрыть зависимости',
                show_minimap: 'Показать мини-карту',
                hide_minimap: 'Скрыть мини-карту',
            },
            help: {
                help: 'Помощь',
                docs_website: 'Документация',
                join_discord: 'Присоединиться к сообществу в Discord',
            },
        },

        delete_diagram_alert: {
            title: 'Удалить диаграмму',
            description:
                'Это действие нельзя отменить. Диаграмма будет удалена навсегда.',
            description_online:
                'Эта диаграмма будет удалена, и её можно будет восстановить в течение 90 дней. После этого она будет удалена безвозвратно.',
            cancel: 'Отменить',
            delete: 'Удалить',
            delete_failed: 'Не удалось удалить диаграмму.',
        },

        clear_diagram_alert: {
            title: 'Очистить диаграмму',
            description:
                'Это действие нельзя отменить. Это навсегда удалит все данные в диаграмме.',
            cancel: 'Отменить',
            clear: 'Очистить',
        },

        diagram_save: {
            failed: 'Не удалось сохранить изменения.',
            duplicate_tag_name: 'Тег с таким именем уже существует.',
            duplicate_saved_filter_name:
                'Сохранённый фильтр с таким именем уже есть.',
            stale_saved_filter:
                'Этот сохранённый фильтр изменил кто-то другой.',
            invalid_saved_filter: 'Этот сохранённый фильтр недействителен.',
        },

        diagram_access: {
            removed: {
                title: 'Доступ удалён',
                description: 'У вас больше нет доступа к этой диаграмме.',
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
            title: 'Автоматическая расстановка диаграммы',
            description:
                'Это действие переставит все таблицы на диаграмме. Хотите продолжить?',
            reorder: 'Автоматическая расстановка',
            cancel: 'Отменить',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Ошибка копирования',
                description: 'Буфер обмена не поддерживается',
            },
            failed: {
                title: 'Ошибка копирования',
                description:
                    'Что-то пошло не так. Пожалуйста, попробуйте еще раз.',
            },
        },

        theme: {
            system: 'Системная',
            light: 'Светлая',
            dark: 'Темная',
        },

        zoom: {
            on: 'Включено',
            off: 'Выключено',
        },

        last_saved: 'Последнее сохранение',
        saved: 'Сохранено',
        loading_diagram: 'Загрузка диаграммы...',
        deselect_all: 'Отменить выбор всех',
        select_all: 'Выбрать все',
        delete: 'Удалить',
        clear: 'Очистить',
        show_more: 'Показать больше',
        show_less: 'Показать меньше',

        tags: {
            title: 'Теги',
            assign: 'Назначить теги',
            search: 'Найти тег',
            no_results: 'Нет подходящих тегов',
            create_tag: 'Создать тег',
            open_tags_panel: 'Открыть панель тегов',
            empty_state: {
                title: 'Нет тегов',
                description:
                    'Теги помечают таблицы, представления, поля и связи, чтобы фильтровать диаграмму.',
                search_description: 'Попробуйте другой поисковый запрос.',
            },
            create_dialog: {
                title: 'Создать тег',
                description: 'Имена тегов должны быть уникальными в диаграмме.',
                cancel: 'Отмена',
                confirm_create: 'Создать',
                confirm_create_and_assign: 'Создать и назначить',
                create_options: 'Другие параметры создания',
            },
        },
        side_panel: {
            view_all_options: 'Просмотреть все варианты...',
            search_placeholder: 'Поиск...',
            tags_section: {
                title: 'Теги',
                add_tag: 'Добавить тег',
                search: 'Найти тег',
                collapse: 'Свернуть все',
                clear: 'Очистить фильтр',
                no_results: 'Нет тегов, соответствующих поиску.',
                empty_state: {
                    title: 'Нет тегов',
                    description:
                        'Теги помечают таблицы, представления, поля и связи, чтобы фильтровать диаграмму.',
                },
                name_placeholder: 'Имя тега',
                save_name: 'Сохранить имя тега',
                empty_name: 'Введите имя тега.',
                name_too_long:
                    'Имена тегов могут содержать не более 255 символов.',
                duplicate_name: 'Тег с таким именем уже существует.',
                actions: 'Действия с тегом',
                rename: 'Переименовать тег',
                delete: 'Удалить тег',
                assignments: 'Назначения',
                assignment_count_one: '1 назначение',
                assignment_count_other: '{{count}} назначений',
                unused: 'Не используется',
                no_assignments: 'Нет назначений',
                remove_assignment: 'Снять назначение с {{name}}',
                locate: 'Показать {{name}}',
                hidden: '{{name}} скрыт текущими фильтрами.',
                groups: {
                    tables: 'Таблицы',
                    views: 'Представления',
                    fields: 'Поля',
                    relationships: 'Связи',
                },
                delete_dialog: {
                    title: 'Удалить тег',
                    description:
                        'Тег «{{name}}» будет удалён вместе с {{count}} назначениями. Фильтры, использующие этот тег, могут измениться. Таблицы, представления, поля и связи не удаляются.',
                    confirm: 'Удалить тег',
                    cancel: 'Отмена',
                },
            },
            filters_section: {
                title: 'Фильтры',
                match_label: 'Совпадение',
                match: {
                    any: 'Любой',
                    all: 'Все',
                    none: 'Ни один',
                    any_hint: 'Хотя бы один выбранный тег',
                    all_hint: 'Каждый выбранный тег',
                    none_hint: 'Ни один из выбранных тегов',
                },
                summary: {
                    no_constraint: 'Нет ограничения по тегам',
                    selected: 'Выбрано: {{count}}',
                },
                clear: 'Очистить',
                empty: 'В этой диаграмме нет тегов',
                tabs: {
                    schemas: 'Схемы',
                },
                areas: {
                    no_constraint: 'Нет ограничения по областям',
                    empty: 'На этой диаграмме нет областей',
                    color: 'Цвет области',
                },
                schemas: {
                    no_constraint: 'Нет ограничения по схемам',
                    empty: 'На этой диаграмме нет схем',
                },
                query: {
                    empty: 'Нет условий',
                    empty_state: {
                        title: 'Нет фильтров',
                        description:
                            'Добавьте условие или группу, чтобы начать',
                        add_condition: 'Добавить условие',
                        add_group: 'Добавить группу',
                    },
                    add: 'Добавить',
                    add_condition: 'Условие',
                    add_group: 'Группа',
                    delete_all: 'Удалить всё',
                    delete_condition: 'Удалить условие',
                    delete_group: 'Удалить группу',
                    remove: 'Удалить',
                    status_active: 'Активное условие',
                    status_incomplete: 'Неполное условие не применяется',
                    collapse_group: 'Свернуть группу',
                    expand_group: 'Развернуть группу',
                    group_incomplete_warning:
                        'В этой группе есть неполные условия',

                    group_operator: 'Оператор группы',
                    views_hidden:
                        'Представления скрыты меню Вид. Этот фильтр по-прежнему может выбирать представления, но они остаются вне холста, пока не включены Представления базы данных.',
                    too_complex:
                        'Этот фильтр слишком сложный. Упростите его, прежде чем применять.',
                    target: {
                        label: 'Объект',
                        table: 'Таблица',
                        field: 'Поле',
                        relationship: 'Связь',
                        view: 'Представление',
                    },
                    property: {
                        label: 'Свойство',
                        tag: 'Тег',
                        area: 'Область',
                        schema: 'Схема',
                        name: 'Имя',
                    },
                    operator: {
                        label: 'Оператор',
                        is_any_of: 'любой из',
                        is_all_of: 'все из',
                        is_none_of: 'ни один из',
                        contains: 'содержит',
                        does_not_contain: 'не содержит',
                        starts_with: 'начинается с',
                        ends_with: 'заканчивается на',
                        is: 'равно',
                        is_not: 'не равно',
                    },
                    operator_group: {
                        and: 'И',
                        or: 'ИЛИ',
                    },
                    value: {
                        label: 'Значение',
                        tags: 'Теги',
                        areas: 'Области',
                        schemas: 'Схемы',
                        name_placeholder: 'Имя',
                        select: 'Выбрать',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Выберите значения',
                        selected: 'Выбрано: {{count}}',
                        empty_options: 'Нечего выбирать',
                    },
                },
                saved: {
                    tab_editor: 'Редактор',
                    tab_saved: 'Сохранённые',
                    custom_filter: 'Пользовательский фильтр',
                    save: 'Сохранить',
                    save_as: 'Сохранить как',
                    save_menu: 'Другие действия сохранения',
                    saved_state: 'Сохранено',
                    unsaved_changes: 'Несохранённые изменения',
                    invalid: 'Недействительный фильтр',
                    invalid_tooltip:
                        'Этот сохранённый фильтр ссылается на то, чего больше нет.',
                    missing_reference:
                        'Это условие ссылается на то, чего больше нет.',
                    definition_changed: 'Общий сохранённый фильтр изменился.',
                    detached:
                        'Этот сохранённый фильтр удалён. Сохраните его как новый.',
                    reload: 'Обновить',
                    search_placeholder: 'Поиск фильтров...',
                    empty_title: 'Нет сохранённых фильтров',
                    empty_description:
                        'Сохраните фильтр, чтобы использовать его на этой диаграмме.',
                    no_results: 'Нет сохранённых фильтров по этому запросу.',
                    clear_search: 'Очистить',
                    active: 'Активный фильтр',
                    actions: 'Действия для {{name}}',
                    duplicate: 'Дублировать',
                    delete: 'Удалить',
                    delete_title: 'Удалить сохранённый фильтр',
                    delete_description:
                        'Сохранённый фильтр «{{name}}» будет удалён.',
                    cancel: 'Отмена',
                    name_label: 'Имя фильтра',
                    name_description:
                        'Выберите имя для этого сохранённого фильтра.',
                    create_title: 'Сохранить фильтр',
                    save_as_title: 'Сохранить как',
                    empty_name: 'Введите имя.',
                    duplicate_name:
                        'Сохранённый фильтр с таким именем уже есть.',
                    name_too_long: 'Не больше 255 символов.',
                    unsaved_title: 'Несохранённые изменения',
                    unsaved_description:
                        'В текущем фильтре есть несохранённые изменения.',
                    unsaved_confirm: 'Продолжить',
                    unsaved_cancel: 'Отмена',
                },
            },
            tables_section: {
                tables: 'Таблицы',
                add_table: 'Добавить таблицу',
                add_view: 'Добавить представление',
                filter: 'Фильтр',
                collapse: 'Свернуть все',
                clear: 'Очистить фильтр',

                no_results:
                    'Таблицы не найдены, соответствующие вашему фильтру.',
                show_list: 'Переключиться на список таблиц',
                show_dbml: 'Переключиться на редактор DBML',

                table: {
                    fields: 'Поля',
                    nullable: 'Может быть NULL?',
                    primary_key: 'Первичный ключ',
                    indexes: 'Индексы',
                    check_constraints: 'Проверочные ограничения',
                    comments: 'Комментарии',
                    no_comments: 'Нет комментария',
                    add_field: 'Добавить поле',
                    add_index: 'Добавить индекс',
                    add_check: 'Добавить проверку',
                    index_select_fields: 'Выберите поля',
                    no_types_found: 'Типы не найдены',
                    field_name: 'Имя',
                    field_type: 'Тип',
                    field_actions: {
                        menu_title: 'Параметры поля',
                        attributes: 'Атрибуты',
                        title: 'Атрибуты поля',
                        open_discussion: 'Открыть беседу',
                        unique: 'Уникальный',
                        auto_increment: 'Автоинкремент',
                        comments: 'Комментарии',
                        no_comments: 'Нет комментария',
                        delete_field: 'Удалить поле',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        character_length: 'Макс. длина',
                        precision: 'Точность',
                        scale: 'Масштаб',
                    },
                    index_actions: {
                        title: 'Атрибуты индекса',
                        name: 'Имя',
                        unique: 'Уникальный',
                        index_type: 'Тип индекса',
                        delete_index: 'Удалить индекс',
                    },
                    check_constraint_actions: {
                        title: 'Проверочное ограничение',
                        expression: 'Выражение',
                        delete: 'Удалить ограничение',
                    },
                    table_actions: {
                        title: 'Действия',
                        open_discussion: 'Открыть беседу',
                        change_schema: 'Изменить схему',
                        add_field: 'Добавить поле',
                        add_index: 'Добавить индекс',
                        duplicate_table: 'Дублировать таблицу',
                        delete_table: 'Удалить таблицу',
                    },
                },
                empty_state: {
                    title: 'Нет таблиц',
                    description: 'Создайте таблицу, чтобы начать',
                },
            },
            refs_section: {
                refs: 'Ссылки',
                filter: 'Фильтр',
                clear: 'Сбросить фильтр',
                no_results:
                    'Не найдено ссылок, соответствующих вашему фильтру.',
                collapse: 'Свернуть все',
                add_relationship: 'Добавить отношение',
                relationships: 'Отношения',
                dependencies: 'Зависимости',
                relationship: {
                    relationship: 'Отношение',
                    primary: 'Основная таблица',
                    foreign: 'Связанная таблица',
                    cardinality: 'Тип множественной связи',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Удалить',
                    switch_tables: 'Поменять таблицы',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Действия',
                        open_discussion: 'Открыть беседу',
                        delete_relationship: 'Удалить',
                    },
                },
                dependency: {
                    dependency: 'Зависимость',
                    table: 'Таблица',
                    dependent_table: 'Зависимое представление',
                    delete_dependency: 'Удалить',
                    dependency_actions: {
                        title: 'Действия',
                        delete_dependency: 'Удалить',
                    },
                },
                empty_state: {
                    title: 'Нет отношений',
                    description: 'Создайте отношение, чтобы начать',
                },
            },

            areas_section: {
                areas: 'Области',
                add_area: 'Добавить область',
                filter: 'Фильтр',
                clear: 'Очистить фильтр',

                no_results:
                    'Области не найдены, соответствующие вашему фильтру.',

                area: {
                    area_actions: {
                        title: 'Действия',
                        edit_name: 'Изменить название',
                        delete_area: 'Удалить область',
                    },
                },
                empty_state: {
                    title: 'Нет областей',
                    description: 'Создайте область, чтобы начать',
                },
            },

            visuals_section: {
                visuals: 'Визуальные элементы',
                tabs: {
                    areas: 'Области',
                    notes: 'Заметки',
                },
            },

            notes_section: {
                filter: 'Фильтр',
                add_note: 'Добавить Заметку',
                no_results: 'Заметки не найдены',
                clear: 'Очистить Фильтр',
                empty_state: {
                    title: 'Нет Заметок',
                    description:
                        'Создайте заметку, чтобы добавить текстовые аннотации на холсте',
                },
                note: {
                    empty_note: 'Пустая заметка',
                    note_actions: {
                        title: 'Действия с Заметкой',
                        edit_content: 'Редактировать Содержимое',
                        delete_note: 'Удалить Заметку',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Пользовательские типы',
                filter: 'Фильтр',
                clear: 'Очистить фильтр',
                no_results:
                    'Не найдено пользовательских типов, соответствующих фильтру.',
                new_type: 'Новый тип',
                empty_state: {
                    title: 'Нет пользовательских типов',
                    description:
                        'Пользовательские типы появятся здесь, когда будут доступны в вашей базе данных',
                },
                custom_type: {
                    kind: 'Вид',
                    enum_values: 'Значения перечисления',
                    composite_fields: 'Поля',
                    no_fields: 'Поля не определены',
                    no_values: 'Значения перечисления не определены',
                    field_name_placeholder: 'Имя поля',
                    field_type_placeholder: 'Выберите тип',
                    add_field: 'Добавить поле',
                    no_fields_tooltip:
                        'Для этого пользовательского типа поля не определены',
                    custom_type_actions: {
                        title: 'Действия',
                        highlight_fields: 'Выделить поля',
                        delete_custom_type: 'Удалить',
                        clear_field_highlight: 'Снять выделение',
                    },
                    delete_custom_type: 'Удалить тип',
                },
            },
            conversations_section: {
                title: 'Беседы',
                tabs_label: 'Беседы',
                tabs: {
                    active: 'Активные',
                    archives: 'Архивные',
                },
                loading: 'Загрузка бесед…',
                filter: 'Фильтр',
                clear: 'Очистить фильтр',
                no_results_title: 'Нет результатов',
                no_results_description:
                    'Не найдено бесед, соответствующих вашему фильтру.',

                type_filter: {
                    trigger: 'Тип',
                    label: 'Фильтр по типу',
                    trigger_aria: 'Фильтровать по типу беседы',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'Повторить',
                dismiss: 'Dismiss',
                read_only: 'Только чтение',
                deleted_user: 'Удалённый пользователь',
                unread: {
                    badge_aria: '{{count}} непрочитанных сообщений',
                },
                inactive: {
                    title: 'Беседы unavailable',
                    description:
                        'Беседы are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'Нет беседы',
                    active_description: 'Создайте беседу, чтобы начать',
                    archives_title: 'No archived беседы',
                    archives_description:
                        'Archived беседы will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load беседы',
                    load_description:
                        'Something went wrong while loading беседы. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'Открыть беседу',
                    start: 'Начать беседу',
                    pending: 'Запуск беседы…',
                    diagram_name: 'Диаграмма',
                    open_aria: 'Открыть беседу для {{name}}',
                    start_aria: 'Начать беседу для {{name}}',
                    open_tooltip: 'Открыть беседу для {{name}}',
                    start_tooltip: 'Начать беседу для {{name}}',
                    pending_tooltip: 'Запуск беседы для {{name}}…',
                    action_tooltip: 'Беседа',
                    unavailable_description:
                        'Вы не можете начинать беседы на этой диаграмме.',
                    errors: {
                        validation: 'Эта цель недопустима для беседы.',
                        forbidden: 'У вас нет разрешения начать эту беседу.',
                        not_found: 'Эта цель больше недоступна на диаграмме.',
                        conflict:
                            'Не удалось начать беседу. Попробуйте ещё раз.',
                        generic:
                            'Не удалось открыть беседу. Попробуйте ещё раз.',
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
                    message_count: '{{count}} сообщений',
                    no_messages: 'Сообщений пока нет',
                    last_activity: 'Последняя активность',
                    open_aria: 'Открыть беседу для {{target}}',
                    focus_target_aria: 'Показать {{target}} на диаграмме',
                    author_tooltip: 'Последнее сообщение от {{name}}',
                    author_missing_tooltip: 'Нет информации об авторе',
                    actions: {
                        menu_aria: 'Параметры беседы',
                        open: 'Открыть',
                        delete: 'Удалить',
                    },
                    delete_dialog: {
                        title: 'Удалить беседу?',
                        description:
                            'Это навсегда удалит эту беседу и все её сообщения.',
                        cancel: 'Отмена',
                        confirm: 'Удалить',
                        deleting: 'Удаление…',
                        errors: {
                            delete_failed:
                                'Не удалось удалить эту беседу. Повторите попытку.',
                            forbidden:
                                'У вас нет прав на удаление этой беседы.',
                            not_found: 'Эта беседа больше недоступна.',
                        },
                    },
                },
                detail: {
                    back: 'Назад',
                    back_aria: 'Вернуться к списку бесед',
                    loading: 'Загрузка сообщений…',
                    loading_more: 'Загрузка более старых сообщений…',
                    load_older: 'Загрузить более старые сообщения',
                    new_messages_badge_one: '1 новое сообщение',
                    new_messages_badge_other: '{{count}} новых сообщений',
                    new_messages_badge_label_one: 'новое сообщение',
                    new_messages_badge_label_other: 'новых сообщений',
                    new_messages_badge_aria_one: 'Перейти к новому сообщению',
                    new_messages_badge_aria_other:
                        'Перейти к {{count}} новым сообщениям',
                    empty: {
                        title: 'Нет сообщений',
                        description: 'В этой беседе нет сообщений.',
                    },
                    errors: {
                        load_title: 'Не удалось загрузить сообщения',
                        load_description:
                            'При загрузке сообщений произошла ошибка. Попробуйте снова.',
                    },
                    archive_banner: {
                        title: 'Архивная беседа',
                        description:
                            'Эта беседа доступна только для чтения. Сообщения нельзя добавлять, редактировать или удалять.',
                    },
                    metadata: {
                        status_label: 'Статус',
                        status_active: 'Активная',
                        status_archived: 'Архивная',
                        message_count_label: 'Количество сообщений',
                        message_count: '{{count}} сообщений',
                    },
                    message: {
                        edited: '(изменено)',
                        edited_aria: 'Сообщение было изменено',
                        day_separator: {
                            today: 'Сегодня',
                            yesterday: 'Вчера',
                        },
                        actions: {
                            title: 'Действия с сообщением',
                            edit: 'Редактировать',
                            delete: 'Удалить',
                        },
                        reactions: {
                            add_aria: 'Добавить реакцию',
                            add_tooltip: 'Добавить реакцию',
                            picker_loading: 'Загрузка выбора эмодзи…',
                            picker_aria_label: 'Выбор эмодзи',
                            picker_search_placeholder: 'Поиск эмодзи…',
                            picker_empty: 'Эмодзи не найдены.',
                            chip_aria: 'Реакция {{emoji}}, {{count}}',
                            preview_and_others_one: 'и ещё {{count}}',
                            preview_and_others_other: 'и ещё {{count}}',
                            errors: {
                                generic:
                                    'Не удалось обновить реакцию. Попробуйте снова.',
                                forbidden:
                                    'Вам не разрешено реагировать на это сообщение.',
                                archived:
                                    'Эта беседа архивирована, реакции доступны только для просмотра.',
                                not_found: 'Это сообщение больше недоступно.',
                                invalid_emoji: 'Это эмодзи недействительно.',
                            },
                        },
                    },
                    composer: {
                        label: 'Сообщение',
                        placeholder: 'Напишите сообщение…',
                        submit: 'Отправить',
                        submitting: 'Отправка…',
                        form_aria_label: 'Новое сообщение в беседе',
                        keyboard_hint:
                            'Enter — отправить. Shift+Enter — новая строка.',
                        counter_aria_label:
                            'Использовано {{count}} из {{max}} символов',
                        errors: {
                            empty: 'Введите сообщение для отправки.',
                            too_long:
                                'Сообщения не могут превышать 2000 символов.',
                            create_failed:
                                'Не удалось отправить сообщение. Попробуйте снова.',
                        },
                    },
                    edit: {
                        label: 'Сообщение',
                        form_aria_label: 'Редактировать сообщение беседы',
                        save: 'Сохранить',
                        saving: 'Сохранение…',
                        cancel: 'Отмена',
                        counter_aria_label:
                            'Использовано {{count}} из {{max}} символов',
                        errors: {
                            empty: 'Введите сообщение для сохранения.',
                            too_long:
                                'Сообщения не могут превышать 2000 символов.',
                            update_failed:
                                'Не удалось обновить сообщение. Попробуйте снова.',
                        },
                    },
                    delete_dialog: {
                        title: 'Удалить сообщение',
                        description:
                            'Вы уверены, что хотите удалить это сообщение? Это действие нельзя отменить.',
                        cancel: 'Отмена',
                        confirm: 'Удалить',
                        deleting: 'Удаление…',
                        errors: {
                            delete_failed:
                                'Не удалось удалить это сообщение. Попробуйте снова.',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'У вас нет прав на изменение этого сообщения.',
                        archived:
                            'Эта беседа архивирована и доступна только для чтения.',
                        not_found:
                            'Эта беседа или сообщение больше недоступны.',
                    },
                },

                targets: {
                    diagram: 'Диаграмма',
                    table: 'Таблица',
                    field: 'Поле',
                    relationship: 'Связь',
                    unknown: 'Беседа',
                },
                target_labels: {
                    diagram: 'Диаграмма',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Удалённая таблица',
                    missing_field: 'Удалённое поле',
                    missing_relationship: 'Удалённая связь',
                    unknown: 'Беседа',
                },
            },
            activities_section: {
                title: 'Активность',
                filter: 'Фильтр',
                clear: 'Очистить фильтр',
                no_results: 'Активность, соответствующая фильтру, не найдена.',
                loading: 'Загрузка активности…',
                retry: 'Повторить',
                type_filter: {
                    trigger: 'Тип',
                    label: 'Фильтр по типу',
                    trigger_aria: 'Фильтр по типу активности',
                },
                types: {
                    diagram: 'Диаграмма',
                    table: 'Таблица',
                    field: 'Поле',
                    relationship: 'Связь',
                    note: 'Заметка',
                    area: 'Область',
                    dependency: 'Зависимость',
                },
                you: 'Вы',
                unknown_user: 'Кто-то',
                empty_state: {
                    title: 'Пока нет активности',
                    description:
                        'Начните редактирование, чтобы увидеть последние изменения.',
                },
                errors: {
                    load_failed: 'Не удалось загрузить активность.',
                },
                actions: {
                    add_tables: '{{user}} добавил(а) таблицу {{table}}',
                    remove_tables: '{{user}} удалил(а) таблицу',
                    add_field: '{{user}} добавил(а) поле {{field}}',
                    remove_field: '{{user}} удалил(а) поле',
                    update_field: '{{user}} обновил(а) поле {{field}}',
                    add_relationships: '{{user}} добавил(а) связь',
                    remove_relationships: '{{user}} удалил(а) связь',
                    update_relationship: '{{user}} обновил(а) связь',
                    add_notes: '{{user}} добавил(а) заметку',
                    remove_notes: '{{user}} удалил(а) заметку',
                    add_areas: '{{user}} добавил(а) область',
                    remove_areas: '{{user}} удалил(а) область',
                    add_dependencies: '{{user}} добавил(а) зависимость',
                    remove_dependencies: '{{user}} удалил(а) зависимость',
                    fallback: '{{user}} обновил(а) диаграмму',
                },
            },
            share_section: {
                title: 'Поделиться',
                tabs_label: 'Параметры доступа',
                tabs: {
                    collaborators: 'Участники',
                    public_link: 'Публичная ссылка',
                },
                collaborators: {
                    description:
                        'Пригласите участников с правами редактора или зрителя. У них уже должен быть аккаунт FoxalDB.',
                    filter: 'Фильтр',
                    clear: 'Сбросить фильтр',
                    no_results_title: 'Нет результатов',
                    no_results_description:
                        'Нет участников, соответствующих фильтру.',
                    role_filter: {
                        trigger: 'Роль',
                        label: 'Фильтр по роли',
                        trigger_aria: 'Фильтр по роли участника',
                    },
                },
                public_link: {
                    title: 'Публичная ссылка',
                    description:
                        'Поделитесь снимком диаграммы только для чтения с любым, у кого есть ссылка.',
                    coming_soon: 'Скоро.',
                },
                loading: 'Загрузка участников…',
                retry: 'Повторить',
                errors: {
                    load_failed: 'Не удалось загрузить участников.',
                },
                member_actions: {
                    title: 'Действия с участником',
                    trigger_aria: 'Действия с участником',
                    role: 'Роль',
                    remove: 'Удалить участника',
                },
            },
        },

        toolbar: {
            zoom_in: 'Увеличить масштаб',
            zoom_out: 'Уменьшить масштаб',
            save: 'Сохранить',
            show_all: 'Показать все',
            undo: 'Отменить',
            redo: 'Вернуть',
            reorder_diagram: 'Автоматическая расстановка диаграммы',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'Выделение перекрывающихся таблиц',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Выберите СУБД',
                description: 'Выберите систему баз данных для новой диаграммы.',
                search_placeholder: 'Поиск систем управления базами данных…',
                search_no_results:
                    'Ни одна система управления базами данных не соответствует вашему запросу.',
                clear_search: 'Очистить поиск',
                primary_group: 'Основные базы данных',
                other_group: 'Другие базы данных',
            },

            destination: {
                aria_label: 'Куда сохранить новую диаграмму',
            },

            choose_creation_destination: {
                title: 'Где сохранить эту диаграмму?',
                description:
                    'Выберите: только на этом устройстве или синхронизировать с аккаунтом FoxalDB.',
                device_description:
                    'Только в этом браузере. Удобно для быстрых черновиков офлайн.',
                online_description:
                    'Сохраняется в аккаунте и доступна при входе с других устройств.',
                remember_choice: 'Запомнить выбор в следующий раз',
                back: 'Назад',
                create: 'Создать диаграмму',
                save_preference_error_title: 'Настройка не сохранена',
                save_preference_error_description:
                    'Диаграмма создана, но сохранить место по умолчанию не удалось. Измените это в настройках.',
            },

            choose_intent: {
                title: 'Что вы хотите сделать?',
                description: 'Создайте новую диаграмму для {{database}}.',
                create_empty: 'Создать пустую диаграмму',
                create_empty_description:
                    'Начните с нуля, добавляя таблицы самостоятельно.',
                import: 'Импорт',
                import_description:
                    'Из файла, вставленного текста или вашей базы данных.',
                back: 'Назад',
            },

            choose_import_method: {
                title: 'Как вы хотите импортировать?',
                description: 'Выберите источник для диаграммы {{database}}.',
                from_file: 'Файл или вставленный текст',
                from_file_description: 'SQL, DBML, JSON, архив проекта (.zip).',
                from_database: 'Существующая база данных',
                from_database_description:
                    'Выполните запрос в базе и вставьте результат.',
                back: 'Назад',
            },

            import_from_database: {
                title: 'Импорт из существующей базы',
                description:
                    'Используйте, если у вас нет файла схемы SQL или DBML. Выполните запрос в базе и вставьте результат ниже.',
                database_edition: 'Редакция СУБД',
                edition_regular: 'Обычная',
                run_query: 'Выполните этот запрос в базе',
                client_sql: 'SQL',
                paste_result: 'Вставьте результат',
                paste_result_placeholder: 'Вставьте результат запроса сюда…',
                check_result: 'Проверить результат',
                valid_result: 'Результат выглядит корректным.',
                invalid_result:
                    'Не удалось проверить результат. Проверьте содержимое и повторите попытку.',
                truncated_result:
                    'Результат может быть обрезан. Настройте клиент SQL и выполните запрос снова.',
                waiting_for_result:
                    'Вставьте результат запроса, чтобы продолжить.',
                unsupported_database:
                    'Извлечение схемы недоступно для этого типа базы.',
                import_failed:
                    'Не удалось импортировать схему базы. Проверьте результат и повторите попытку.',
                back: 'Назад',
                import: 'Импорт',
            },

            import_schema: {
                title: 'Вставьте схему',
                textarea_label: 'Содержимое схемы',
                source_placeholder:
                    'Вставьте SQL, DBML или JSON или перетащите файл…',
                auto_detect_hint: 'Мы автоматически определим формат.',
                or_divider: 'ИЛИ',
                choose_file: 'Выбрать файл',
                choose_file_or_project: 'Выберите файл или проект',
                supported_formats_hint:
                    'Поддерживается: SQL, DBML, JSON, архив проекта (.zip)',
                privacy_info: {
                    link_label: 'Подробнее…',
                    title: 'Конфиденциальность и поддерживаемые форматы',
                    intro_import:
                        'Перед выбором файла узнайте, как FoxalDB обрабатывает ваши данные при импорте.',
                    intro_merge:
                        'Перед выбором файла узнайте, как FoxalDB обрабатывает ваши данные при слиянии. Архивы проектов остаются на устройстве; для сравнения отправляется только подготовленная схема.',
                    highlights: {
                        no_execution:
                            'Импорт использует только статический анализ — ваш код никогда не выполняется.',
                        no_full_upload:
                            'Полные архивы проекта никогда не загружаются на сервер.',
                        filtered_files:
                            'Сохраняются только файлы, относящиеся к схеме; .env, vendor/, node_modules/ и tests/ исключаются.',
                    },
                    simple_formats_title: 'SQL, DBML и JSON',
                    simple_formats_description:
                        'Обрабатываются полностью в вашем браузере. Максимальный размер файла: {{sizeMb}} МБ.',
                    project_archives_title: 'Архивы проекта (.zip)',
                    project_archives_description:
                        'Архив открывается локально, извлекаются только файлы, относящиеся к схеме. Максимальный размер архива: {{sizeMb}} МБ.',
                    excluded_paths:
                        'Никогда не включаются: .env, vendor/, node_modules/, tests/ и другие исходные файлы, не связанные со схемой.',
                    table: {
                        framework: 'Фреймворк',
                        files: 'Анализируемые файлы',
                        processing: 'Обработка',
                        processing_local: 'Только браузер',
                        processing_remote: 'Сервер (требуется вход)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'Назад',
                },
                change_file_aria: 'Изменить файл, сейчас: {{name}}',
                selected_file: 'Выбранный файл: {{name}}',
                back: 'Назад',
                import: 'Импорт',
                mismatch: {
                    title: 'Эта схема похожа на {{detected}}, но вы выбрали {{selected}}.',
                    description:
                        'Переключитесь на обнаруженный тип базы данных или вернитесь, чтобы выбрать другой.',
                    switch: 'Переключиться на {{database}}',
                    go_back: 'Назад',
                },
                ambiguous: {
                    title: 'Выберите исходную СУБД',
                    multiple_dbms_title: 'Обнаружено несколько СУБД',
                    selection_help_percentages:
                        'Проценты показывают индекс соответствия SQL-диалекта для каждой СУБД.',
                    selection_help_recommended:
                        'Звезда отмечает рекомендуемую СУБД.',
                    selection_help_aria: 'Справка о процентах и рекомендации',
                    confidence_explanation:
                        'Проценты показывают индекс соответствия обнаруженному диалекту SQL для каждой СУБД.',
                    description:
                        'Не удалось автоматически определить диалект SQL. Подтвердите, из какой СУБД пришла эта схема.',
                    choose_source: 'Выбрать исходную СУБД',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% уверенности, автоматическое определение)',
                    recommended_tooltip: 'Рекомендуемая СУБД',
                    recommended_aria: '{{database}}, рекомендуемая СУБД',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'Несоответствие СУБД',
                        mismatch_description:
                            'Файл указывает на {{detected}}, но вы выбрали {{selected}}.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'Выберите вариант, который будет применён для этого импорта.',
                        selection_help_percentages:
                            'Проценты показывают индекс соответствия для каждой СУБД.',
                        selection_help_recommended:
                            'Звезда отмечает СУБД, указанную в файле.',
                        selection_help_aria:
                            'Справка о процентах и рекомендации',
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
                    dialect: 'Обнаружен {{database}}',
                    dbml: 'Обнаружен DBML',
                    metadata_json: 'Обнаружены метаданные JSON',
                    diagram_json: 'Обнаружен JSON диаграммы',
                    invalid_diagram_json: 'Недопустимый JSON диаграммы',
                    sql_ambiguous_title: 'Обнаружен SQL',
                    sql_ambiguous_description:
                        'СУБД не удалось определить автоматически.',
                    clickhouse_unsupported: 'Обнаружен SQL ClickHouse',
                    unsupported: 'Неподдерживаемый формат',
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
                    analyzing_project: 'Анализ архива проекта…',
                    detected: 'Обнаружен проект {{framework}}',
                    migrations_found_one: 'Найдена {{count}} миграция',
                    migrations_found_other: 'Найдено {{count}} миграций',
                    schema_files_found_one: 'Найден {{count}} файл схемы',
                    schema_files_found_other: 'Найдено {{count}} файлов схемы',
                    model_snapshots_found_one: 'Найден {{count}} снимок модели',
                    model_snapshots_found_other:
                        'Найдено {{count}} снимков модели',
                    sql_migrations_found_one: 'Найдена {{count}} SQL-миграция',
                    sql_migrations_found_other:
                        'Найдено {{count}} SQL-миграций',
                    migrations_button_one: 'Найдена {{count}} миграция',
                    migrations_button_other: 'Найдено {{count}} миграций',
                    schema_files_button_one: 'Найден {{count}} файл схемы',
                    schema_files_button_other: 'Найдено {{count}} файлов схемы',
                    model_snapshots_button_one:
                        'Найден {{count}} снимок модели',
                    model_snapshots_button_other:
                        'Найдено {{count}} снимков модели',
                    sql_migrations_button_one: 'Найдена {{count}} SQL-миграция',
                    sql_migrations_button_other:
                        'Найдено {{count}} SQL-миграций',
                    multiple_projects_title:
                        'Обнаружено несколько схем баз данных',
                    multiple_projects_description:
                        'Этот архив содержит более одного поддерживаемого проекта базы данных. Выберите, какой импортировать.',
                    multiple_database_groups_title:
                        'Обнаружено несколько схем базы данных',
                    multiple_database_groups_description:
                        'Этот проект содержит несколько схем базы данных. Выберите, какую импортировать.',
                    choose_database_group: 'Выберите схему базы данных',
                    group_recommended_aria: 'Рекомендуется {{label}}',
                    group_recommended_tooltip: 'Рекомендуемая схема',
                    choose_project: 'Выберите проект',
                    unsupported_project: 'Неподдерживаемый архив проекта',
                    unsupported_project_description:
                        'В этом архиве не найден поддерживаемый проект Laravel, Prisma, Drizzle, Rails, Entity Framework Core или Django.',
                    project_root: 'Корень проекта: {{path}}',
                    sign_in_to_import_framework:
                        'Войдите, чтобы импортировать проекты {{framework}}, когда импорт станет доступен.',
                    remote_processing_notice:
                        'Когда импорт станет доступен, будут обрабатываться только файлы, относящиеся к схеме.',
                    remote_processing_scope:
                        'Полный архив и несвязанный исходный код никогда не загружаются.',
                    remote_processing_security:
                        'Анализ статический и не выполняет загруженный код.',
                },
                errors: {
                    unreadable_file: 'Не удалось прочитать выбранный файл.',
                    malformed_json: 'Не удалось разобрать содержимое JSON.',
                    unsupported:
                        'Этот формат не поддерживается для импорта схемы.',
                    diagram_json:
                        'JSON диаграммы можно импортировать через опцию файла диаграммы.',
                    clickhouse_unsupported:
                        'Импорт SQL DDL не поддерживается для ClickHouse. Используйте DBML или импортируйте из существующей базы данных.',
                    file_too_large: 'Выбранный файл больше 5 МБ.',
                    archive_too_large: 'Выбранный архив проекта больше 50 МБ.',
                    archive_invalid:
                        'Выбранный файл не является допустимым архивом проекта.',
                    unsupported_file_extension:
                        'Поддерживаются только файлы .sql, .dbml, .json и архивы проектов .zip.',
                    import_failed:
                        'Не удалось импортировать схему. Проверьте содержимое и попробуйте снова.',
                    invalid_diagram_json:
                        'JSON диаграммы недействителен. Проверьте файл и повторите попытку.',
                    invalid_diagram_json_hint:
                        'Проверьте файл и повторите попытку.',
                    project_import: {
                        unauthenticated:
                            'Войдите, чтобы импортировать этот фреймворк проекта.',
                        parser_unavailable:
                            'Этот фреймворк проекта сейчас нельзя импортировать. Повторите попытку позже.',
                        unsafe_path:
                            'Путь к файлу в этом пакете проекта не разрешён.',
                        duplicate_path:
                            'В этом пакете проекта есть дублирующиеся пути к файлам.',
                        disallowed_file:
                            'Пакет содержит файл, не разрешённый для выбранного фреймворка.',
                        missing_evidence:
                            'В пакете недостаточно файлов схемы для выбранного фреймворка.',
                        bundle_too_many_files:
                            'В пакете проекта слишком много файлов.',
                        bundle_file_too_large:
                            'Один из файлов пакета проекта слишком большой.',
                        bundle_total_too_large:
                            'Пакет проекта слишком большой в сумме.',
                        parse_failed:
                            'Не удалось разобрать схему проекта. Проверьте архив и повторите попытку.',
                        network_failure:
                            'Не удалось выполнить запрос импорта проекта. Проверьте соединение и повторите попытку.',
                        remote_failure:
                            'Сервис импорта проекта вернул непредвиденную ошибку. Повторите попытку позже.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS Инструкции',
                    title: 'Инструкции',
                    step_1: 'Откройте в меню пункты Инструменты > Параметры > Результаты запроса > SQL Сервер.',
                    step_2: 'Если вы используете "Результат в сетке," измените Максимальное количество извлекаемых символов для данных, отличных от XML (установите на 9999999).',
                },
            },

            cancel: 'Отменить',
            back: 'Назад',
            empty_diagram: 'Пустая база данных',
            continue: 'Продолжить',
            import: 'Импорт',
        },

        share_diagram_dialog: {
            title: 'Поделиться диаграммой',
            description:
                'Пригласите участников с правами редактора или читателя. У них уже должна быть учётная запись FoxalDB.',
            share_button: 'Поделиться',
            empty_members: 'Пока нет участников.',
            remove: 'Удалить',
            roles: {
                owner: 'Владелец',
                editor: 'Редактор',
                viewer: 'Наблюдатель',
            },
            add_member: {
                title: 'Добавить участника',
                email_label: 'Эл. почта',
                email_placeholder: 'Адрес эл. почты',
                add: 'Добавить',
                adding: 'Добавление…',
                cancel: 'Отмена',
                success: 'Доступ обновлён.',
                helper: 'Если у человека уже есть аккаунт FoxalDB, доступ открывается сразу. Иначе мы создадим приглашение на этот адрес. Роли меняются на панели доступа.',
            },
            invitations: {
                heading: 'Ожидающие приглашения',
                pending: 'Ожидает',
                expired: 'Истекло',
                expires: 'Истекает {{date}}',
                resend: 'Отправить снова',
                resending: 'Отправка…',
                renewed: 'Приглашение обновлено.',
                revoke: 'Отозвать приглашение',
                role_failed: 'Не удалось изменить роль приглашения.',
                resend_failed: 'Не удалось обновить приглашение.',
                resend_limited:
                    'Подождите, прежде чем отправлять это приглашение снова.',
                revoke_failed: 'Не удалось отозвать приглашение.',
                load_failed: 'Не удалось загрузить приглашения.',
            },
            errors: {
                load_failed: 'Не удалось загрузить участников.',
                add_failed: 'Не удалось добавить участника.',
                role_failed: 'Не удалось изменить роль участника.',
                remove_failed: 'Не удалось удалить участника.',
            },
        },

        diagram_invitation: {
            title: 'Приглашение к диаграмме',
            loading: 'Загрузка приглашения…',
            invited_by: 'Пригласил',
            diagram: 'Диаграмма',
            role: 'Роль',
            sent_to: 'Отправлено',
            expires: 'Истекает',
            create_account: 'Создать аккаунт',
            sign_in: 'Войти',
            back: 'Назад',
            wrong_account:
                'Это приглашение отправлено на {{invitedEmail}}. Вы вошли как {{currentEmail}}.',
            switch_account: 'Выйти и сменить аккаунт',
            accept: 'Принять приглашение',
            accepting: 'Принятие…',
            accepted: 'Это приглашение уже принято.',
            open_diagram: 'Открыть диаграмму',
            expired: 'Срок этого приглашения истёк.',
            revoked: 'Это приглашение отозвано.',
            invalid: 'Эта ссылка приглашения недействительна.',
            retry: 'Повторить',
            generic_error: 'Что-то пошло не так. Попробуйте ещё раз.',
        },

        diagram_role: {
            owner: 'Владелец',
            editor: 'Редактор',
            viewer: 'Наблюдатель',
        },

        editor_role: {
            view_only: 'Только просмотр',
        },

        open_diagram_dialog: {
            title: 'Открыть диаграмму',
            description: 'Выберите диаграмму для открытия из списка ниже.',
            tabs: {
                device: 'На этом устройстве',
                online: 'В сети',
            },
            local_storage_indicator: {
                description: 'Эта диаграмма сохранена только в этом браузере.',
            },
            empty: {
                device: 'На этом устройстве нет диаграмм.',
                online: 'Нет диаграмм в сети.',
                online_role_filter: 'Нет диаграмм в сети для этой роли.',
            },
            role_filter: {
                all: 'Все роли',
                popover_title: 'Фильтр по роли',
                filter_button_aria: 'Открыть фильтр ролей',
                clear: 'Сбросить фильтр',
            },
            guest_online_disabled:
                'Войдите, чтобы получить доступ к диаграммам в сети.',
            table_columns: {
                database: 'СУБД',
                name: 'Диаграмма',
                role: 'Роль',
                created_at: 'Создано',
                last_modified: 'Изменено',
                tables_count: 'Таблицы',
                actions: 'Действия',
            },
            cancel: 'Отмена',
            open: 'Открыть',
            new_diagram: 'Новая диаграмма',
            put_online: {
                label: 'Выложить в сеть',
                copy: 'Копировать',
                move: 'Переместить',
                sign_in_required:
                    'Войдите, чтобы выложить эту диаграмму в сеть',
            },
            errors: {
                put_online_failed: 'Не удалось выложить диаграмму в сеть.',
                duplicate_failed: 'Не удалось дублировать диаграмму.',
                copy_to_device_failed:
                    'Не удалось скопировать диаграмму на это устройство.',
            },
            diagram_actions: {
                open: 'Открыть',
                duplicate: 'Дублировать',
                copy_to_device: 'Копировать на это устройство',
                delete: 'Удалить',
            },
        },

        export_wizard: {
            filter: {
                back: 'Назад',
                mode: {
                    none: 'Без фильтра',
                    current: 'Текущий фильтр',
                    custom: 'Пользовательский фильтр',
                    saved: 'Сохранённый фильтр',
                },
                trigger: {
                    none: 'Фильтр экспорта',
                    current: 'Текущий фильтр редактора',
                    custom: 'Пользовательский фильтр экспорта',
                    saved: 'Сохранённый фильтр: {{name}}',
                    saved_missing: 'Сохранённый фильтр недоступен',
                },
                custom: {
                    use_draft: 'Использовать этот фильтр',
                },
                saved: {
                    search_placeholder: 'Поиск фильтров…',
                    search_aria: 'Поиск сохранённых фильтров',
                    empty: 'Сохранённых фильтров пока нет.',
                    invalid:
                        'Этот сохранённый фильтр недействителен для этой диаграммы.',
                },
                block: {
                    custom_inactive:
                        'Добавьте полное условие или выберите другой режим фильтра.',
                    current_inactive:
                        'Фильтр редактора пуст. Выберите другой фильтр экспорта.',
                    saved_missing: 'Этот сохранённый фильтр больше недоступен.',
                    saved_invalid: 'Этот сохранённый фильтр нельзя применить.',
                    too_complex: 'Этот фильтр слишком сложен для экспорта.',
                    invalid_references:
                        'Этот фильтр ссылается на отсутствующие элементы диаграммы.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} ограничение CHECK исключено из этого экспорта',
                    trigger_aria_few:
                        '{{count}} ограничения CHECK исключены из этого экспорта',
                    trigger_aria_many:
                        '{{count}} ограничений CHECK исключено из этого экспорта',
                    trigger_aria_other:
                        '{{count}} ограничений CHECK исключено из этого экспорта',
                },
                tooltip: {
                    title_one: '{{count}} ограничение CHECK исключено',
                    title_few: '{{count}} ограничения CHECK исключены',
                    title_many: '{{count}} ограничений CHECK исключено',
                    title_other: '{{count}} ограничений CHECK исключено',
                    excluded_field_one:
                        'Это ограничение использует поле, исключённое фильтром.',
                    excluded_field_few:
                        'Эти ограничения используют поля, исключённые фильтром.',
                    excluded_field_many:
                        'Эти ограничения используют поля, исключённые фильтром.',
                    excluded_field_other:
                        'Эти ограничения используют поля, исключённые фильтром.',
                    unverified_one:
                        'Не удалось надёжно определить поля, используемые этим ограничением.',
                    unverified_few:
                        'Не удалось надёжно определить поля, используемые этими ограничениями.',
                    unverified_many:
                        'Не удалось надёжно определить поля, используемые этими ограничениями.',
                    unverified_other:
                        'Не удалось надёжно определить поля, используемые этими ограничениями.',
                    invalid_expression_one:
                        'Не удалось проверить это ограничение.',
                    invalid_expression_few:
                        'Не удалось проверить эти ограничения.',
                    invalid_expression_many:
                        'Не удалось проверить эти ограничения.',
                    invalid_expression_other:
                        'Не удалось проверить эти ограничения.',
                    local_policy:
                        'Анализ CHECK недоступен для локальных диаграмм при частичном экспорте таблиц.',
                    service_unavailable:
                        'Служба анализа временно недоступна. Непроверенные ограничения исключены в целях предосторожности.',
                    unsupported_dialect:
                        'Анализ CHECK не поддерживается для этого диалекта СУБД.',
                    resource_limit:
                        'Диаграмма слишком велика для анализа. Непроверенные ограничения исключены.',
                    show_details: 'Нажмите для подробностей.',
                },
                popover: {
                    title_one: 'Исключённое ограничение CHECK ({{count}})',
                    title_few: 'Исключённые ограничения CHECK ({{count}})',
                    title_many: 'Исключённых ограничений CHECK ({{count}})',
                    title_other: 'Исключённые ограничения CHECK ({{count}})',
                    close_aria: 'Закрыть сведения об исключённых CHECK',
                },
                detail: {
                    excluded_field_one: 'Поле, исключённое фильтром: {{field}}',
                    excluded_fields_other:
                        'Поля, исключённые фильтром: {{fields}}',
                    excluded_field_unknown:
                        'Это ограничение использует поля, исключённые фильтром.',
                    unverified:
                        'Не удалось определить зависимости этого ограничения.',
                    invalid_expression: 'Не удалось проверить это ограничение.',
                    unsupported_dialect:
                        'Анализ CHECK не поддерживается для этого диалекта СУБД.',
                    analysis_unavailable:
                        'Не удалось проверить это ограничение для данного экспорта.',
                    resource_limit:
                        'Не удалось проанализировать ограничение, так как диаграмма превысила лимиты анализа.',
                },
            },
            title: 'Экспорт',
            description: 'Выберите формат для экспорта диаграммы.',
            back: 'Назад',
            export: 'Экспортировать',
            generated_files: {
                close_preview: 'Закрыть предпросмотр',
                close_preview_aria: 'Закрыть предпросмотр файла',
            },
            sql: {
                target_step: {
                    title: 'Экспорт SQL',
                    description:
                        'Выберите целевую СУБД для вашей диаграммы {{database}}.',
                    source_label: 'Исходная СУБД: {{database}}',
                    same_dialect_description: 'Экспорт как DDL {{database}}',
                    cross_dialect_description:
                        'Преобразовать из {{source}} в {{target}}',
                },
                unsupported_source: {
                    title: 'Экспорт SQL недоступен для {{database}}',
                    description:
                        'Детерминированный экспорт SQL не поддерживается для этого типа СУБД в FoxalDB.',
                },
                preview_step: {
                    title: 'Предпросмотр SQL',
                    description:
                        'Проверьте сгенерированный скрипт {{database}}.',
                    target_label: 'Цель: {{database}}',
                    generating: 'Генерация SQL {{database}}...',
                    download: 'Скачать SQL',
                    error: 'Не удалось сгенерировать SQL. Попробуйте снова.',
                    empty: 'Для текущей диаграммы SQL не был сгенерирован.',
                },
            },
            sections: {
                database: 'База данных',
                framework: 'Фреймворк',
                portable: 'Схема',
                visual: 'Визуальный',
            },
            targets: {
                unsupported_framework:
                    'Экспорт {{framework}} несовместим с СУБД диаграммы',
                sql: {
                    title: 'SQL',
                    description: 'DDL-скрипт базы данных для текущей диаграммы',
                    description_generic: 'DDL-скрипт базы данных',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Портативный файл схемы DBML',
                    coming_soon:
                        'Экспорт файла скоро будет доступен. Просматривайте и копируйте DBML на боковой панели.',
                },
                framework: {
                    coming_soon: 'Запланировано для будущего этапа экспорта.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Портативный файл диаграммы FoxalDB',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'ZIP-архив миграций Laravel',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Экспорт схемы Prisma',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Экспорт Entity Framework Core',
                },
                rails: {
                    title: 'Rails',
                    description: 'Экспорт схемы Ruby on Rails',
                },
                django: {
                    title: 'Django',
                    description:
                        'Экспорт приложения Django 6.1 для прямой интеграции',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Экспорт пакета схемы Drizzle 0.45',
                },
                png: {
                    title: 'PNG',
                    description: 'Растровое изображение',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Растровое изображение',
                },
                svg: {
                    title: 'SVG',
                    description: 'SVG-снимок диаграммы',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Проверьте сгенерированную схему DBML.',
                    generating: 'Генерация DBML...',
                    download: 'Скачать DBML',
                    error: 'Не удалось сгенерировать DBML. Попробуйте снова.',
                    empty: 'Для текущей диаграммы DBML не был сгенерирован.',
                },
            },
            json: {
                download_step: {
                    description:
                        'Экспортируйте переносимую копию этой диаграммы.',
                    explanation:
                        'Экспортируется вся диаграмма. Импорт этого файла создаёт новую диаграмму и не перезаписывает текущую.',
                    filename_label: 'Имя файла: {{filename}}',
                    download: 'Скачать JSON',
                    loading: 'Загрузка предпросмотра JSON...',
                    empty: 'Ни одна таблица или представление не соответствует текущему фильтру экспорта.',
                },
            },
            visual: {
                preview: {
                    title: 'Предпросмотр',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Ни одна таблица или представление не соответствует текущему фильтру экспорта.',
                },
                options_step: {
                    description:
                        'Выберите, как экспортировать это изображение {{format}}.',
                    explanation:
                        'Экспортируйте отфильтрованное изображение диаграммы с живым предпросмотром.',
                    show_views: 'Показывать представления',
                    show_views_description:
                        'Включать представления базы данных, проходящие фильтр экспорта.',
                    show_areas: 'Показывать области',
                    show_areas_description:
                        'Рисовать рамки областей вокруг сгруппированных таблиц. Скрытие областей не перемещает таблицы.',
                    show_notes: 'Показывать заметки',
                    show_notes_description:
                        'Включать заметки диаграммы на экспортируемом изображении.',

                    filename_label: 'Имя файла: {{filename}}',
                    extent_label: 'Область экспорта',
                    extent_diagram: 'Вся диаграмма',
                    extent_diagram_description:
                        'Включить всю текущую отрисованную диаграмму, включая таблицы вне текущего вида.',
                    extent_viewport: 'Текущий вид',
                    extent_viewport_description:
                        'Экспортировать только то, что сейчас видно на холсте.',
                    scale_label: 'Масштаб',
                    scale_description:
                        'Умножает разрешение экспорта.\n2x удваивает ширину и высоту в пикселях.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Включить фоновый узор',
                    pattern_description:
                        'Добавить лёгкий сеточный узор на фон.',
                    transparent: 'Прозрачный фон',
                    transparent_description:
                        'Экспортировать PNG без сплошного цвета фона.',
                    svg_limitation:
                        'Этот SVG — снимок диаграммы для браузера,\nа не полностью редактируемый векторный файл.',
                    svg_limitation_aria: 'Об ограничениях экспорта SVG',
                    export: 'Экспортировать',
                    generating: 'Создание изображения...',
                    error: 'Не удалось экспортировать изображение. Попробуйте ещё раз.',
                    error_canvas:
                        'Не удалось найти холст диаграммы для экспорта.',
                    error_too_large:
                        'Эта диаграмма слишком велика для экспорта в {{scale}}. Уменьшите масштаб или экспортируйте текущий вид.',
                    error_empty: 'На холсте нечего экспортировать.',
                },
            },
            prisma: {
                unsupported_database:
                    'Экспорт Prisma недоступен для текущего типа базы данных.',
                version_step: {
                    title: 'Версия Prisma',
                    description:
                        'Выберите основную версию Prisma для экспорта schema.prisma.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Рекомендуется',
                    prisma_6: 'Prisma 6',
                    continue: 'Продолжить',
                },
                preview_step: {
                    description: 'Просмотрите сгенерированную схему Prisma.',
                    generating: 'Генерация схемы Prisma...',
                    download: 'Скачать schema.prisma',
                    generation_error:
                        'Не удалось сгенерировать схему Prisma. Повторите попытку.',
                    empty: 'Для текущей диаграммы схема Prisma не была сгенерирована.',
                    limitations: 'Ограничения',
                    errors: {
                        unsupported_database:
                            'Экспорт Prisma не поддерживается для этого типа базы данных.',
                        empty_diagram: 'В диаграмме нет экспортируемых таблиц.',
                        invalid_primary_key:
                            'У таблицы недопустимая конфигурация первичного ключа.',
                        unsupported_structural_field:
                            'Первичный или внешний ключ использует неподдерживаемый тип поля.',
                        invalid_enum:
                            'Не удалось экспортировать определение enum.',
                    },
                    notes: {
                        view_skipped:
                            'Представления базы данных не экспортируются в схемы Prisma.',
                        schema_namespace_unsupported:
                            'Схемы/пространства имён таблиц не сопоставляются в этом экспорте.',
                        unsupported_field_omitted:
                            'Некоторые неподдерживаемые поля были пропущены.',
                        unsupported_default_omitted:
                            'Некоторые неподдерживаемые значения по умолчанию были пропущены.',
                        unsupported_index_omitted:
                            'Некоторые индексы были пропущены.',
                        relation_skipped: 'Не удалось экспортировать связь.',
                        relation_degraded:
                            'Связь экспортирована с пониженной точностью.',
                        composite_fk_unsupported:
                            'Составные внешние ключи не поддерживаются.',
                        many_to_many_label_only:
                            'Связи многие-ко-многим без соединительной таблицы экспортируются только как метка.',
                        set_null_omitted:
                            'ON DELETE SET NULL пропущен, где не поддерживается.',
                        enum_skipped: 'Не удалось экспортировать enum.',
                        composite_type_skipped:
                            'Не удалось экспортировать составной тип.',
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
                    'Экспорт EF Core недоступен для текущего типа базы данных.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'Об этом экспорте EF Core',
                    export_info:
                        'Этот экспорт создаёт проект модели EF Core 10 (.NET 10).\nМиграции не включены.\nСоздайте их локально с помощью CLI EF Core из экспортированного проекта.',
                    explanation:
                        'Экспортируйте модельный проект EF Core 10 (.NET 10). Поставщик базы данных определяется по текущей диаграмме. Миграции не создаются; вы можете сгенерировать их локально из экспортированного проекта.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Поставщик: {{provider}}',
                    migrations_not_generated:
                        'Этот экспорт не включает миграции. Используйте созданный проект, чтобы локально сгенерировать миграции с помощью CLI EF Core.',
                    namespace: 'Пространство имён',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Корневое пространство имён C# для созданного проекта.\nОставьте пустым, чтобы сервер выбрал его по имени диаграммы.',
                    namespace_help_aria: 'Справка по пространству имён',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'Имя класса DbContext.\nОставьте пустым, чтобы использовать AppDbContext.',
                    db_context_help_aria: 'Справка по DbContext',
                    export: 'Экспортировать',
                    generating: 'Создание проекта EF Core…',
                    error_rate_limited:
                        'Слишком много запросов на экспорт. Подождите немного и повторите попытку.',
                    error_unexpected:
                        'Не удалось экспортировать проект EF Core. Повторите попытку.',
                    error_semantic: 'Не удалось создать проект EF Core.',
                    error_unauthenticated:
                        'Чтобы экспортировать проекты EF Core, необходимо войти в систему.',

                    errors: {
                        empty_diagram: 'В диаграмме нет экспортируемых таблиц.',
                    },
                },
                result_step: {
                    description: 'Просмотрите сгенерированный проект EF Core.',
                    success: 'Проект EF Core создан.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Поставщик: {{provider}}',
                    generated_files: 'Созданные файлы ({{count}})',
                    notes: 'Примечания',
                    download_zip: 'Скачать ZIP',
                    error_unsafe_path:
                        'Экспорт содержит небезопасный путь к файлу и не был скачан.',
                    error_empty_files: 'Экспорт не содержал файлов.',
                },
            },
            rails: {
                unsupported_database:
                    'Экспорт Rails недоступен для текущего типа базы данных.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'Об этом экспорте Rails',
                    export_info:
                        'Этот экспорт — текущая базовая схема для Rails 8.1, а не восстановленная история миграций. Примените его к новому или существующему приложению Rails согласно созданному README.',
                    explanation:
                        'Этот экспорт — текущая базовая схема для Rails 8.1, а не восстановленная история миграций. Примените его к новому или существующему приложению Rails согласно созданному README.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Провайдер: {{provider}}',
                    generating: 'Создание пакета Rails…',
                    success: 'Пакет Rails 8.1 создан.',
                    generated_files: 'Созданные файлы ({{count}})',
                    notes_heading: 'Примечания',
                    notes: railsExportNoteMessages,
                    download_zip: 'Скачать ZIP',
                    retry: 'Повторить',
                    error_semantic: 'Не удалось создать пакет Rails.',
                    error_unauthenticated:
                        'Чтобы экспортировать пакеты Rails, нужно войти в систему.',
                    error_invalid_request:
                        'Не удалось экспортировать диаграмму. Возможно, она недействительна или слишком большая.',
                    error_rate_limited:
                        'Слишком много запросов на экспорт. Подождите немного и повторите попытку.',
                    error_unexpected:
                        'Не удалось экспортировать пакет Rails. Повторите попытку.',
                    error_unsafe_path:
                        'Экспорт содержит небезопасный путь к файлу и не был скачан.',
                    error_empty_files: 'Экспорт не содержал файлов.',
                    error_invalid_package:
                        'Созданный пакет недействителен и не был скачан.',

                    errors: {
                        empty_diagram: 'В диаграмме нет экспортируемых таблиц.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Экспорт Django в настоящее время поддерживает PostgreSQL, MySQL, MariaDB и SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'Об этом экспорте Django',
                    export_info:
                        'Этот экспорт — приложение Django для прямой интеграции (`foxaldb_models`). 0001_initial.py — начальная миграция текущей схемы, а не восстановленная история миграций Django. Проверка во время выполнения против Django 6.1.3 охватывает SQLite, PostgreSQL, MySQL и MariaDB.',
                    explanation:
                        'Этот экспорт — приложение Django для прямой интеграции (`foxaldb_models`). 0001_initial.py — начальная миграция текущей схемы, а не восстановленная история миграций Django. Проверка во время выполнения против Django 6.1.3 охватывает SQLite, PostgreSQL, MySQL и MariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Провайдер: {{provider}}',
                    package_type:
                        'Пакет: приложение Django для прямой интеграции (`foxaldb_models`)',
                    generating: 'Создание пакета Django…',
                    success: 'Пакет Django 6.1 создан.',
                    generated_files: 'Созданные файлы ({{count}})',
                    notes_heading: 'Примечания',
                    warnings_heading: 'Предупреждения ({{count}})',
                    adaptations_heading_one: 'Техническая адаптация',
                    adaptations_heading_other:
                        'Технические адаптации ({{count}})',
                    path_label: 'Путь: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'Скачать ZIP',
                    retry: 'Повторить',
                    error_semantic: 'Не удалось создать пакет Django.',
                    error_unauthenticated:
                        'Для экспорта пакетов Django необходимо войти в систему.',
                    error_invalid_request:
                        'Не удалось экспортировать диаграмму. Она может быть недействительной или слишком большой.',
                    error_rate_limited:
                        'Слишком много запросов на экспорт. Подождите немного и повторите попытку.',
                    error_unexpected:
                        'Экспорт Django не выполнен на сервере. Попробуйте ещё раз.',
                    error_network:
                        'Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз.',
                    error_unsafe_path:
                        'Экспорт содержит небезопасный путь к файлу и не был скачан.',
                    error_empty_files: 'Экспорт не включал ни одного файла.',
                    error_invalid_package:
                        'Созданный пакет недействителен и не был скачан.',
                    errors: {
                        unsupported_database:
                            'Экспорт Django недоступен для этого типа базы данных.',
                        empty_diagram:
                            'На диаграмме нет экспортируемых таблиц.',
                        unsupported_structural_field:
                            'Поле первичного ключа на «{{path}}» нельзя представить в Django.',
                        mysql_catalog_collision:
                            'Каталоги MySQL конфликтуют после удаления каталога для «{{path}}».',
                        mariadb_catalog_collision:
                            'Каталоги MariaDB конфликтуют после удаления каталога для «{{path}}».',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Экспорт Drizzle сейчас поддерживает PostgreSQL, MySQL, MariaDB и SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'Об этом экспорте Drizzle',
                    export_info:
                        'Этот экспорт — пакет схемы Drizzle. schema.ts является источником истины. drizzle.config.ts не содержит учётных данных (только диалект, путь к схеме и каталог вывода). История SQL-миграций не восстанавливается. Проверка drizzle-kit во время выполнения охватывает SQLite, PostgreSQL, MySQL и MariaDB.',
                    explanation:
                        'Этот экспорт — пакет схемы Drizzle. schema.ts является источником истины. drizzle.config.ts не содержит учётных данных (только диалект, путь к схеме и каталог вывода). История SQL-миграций не восстанавливается. Проверка drizzle-kit во время выполнения охватывает SQLite, PostgreSQL, MySQL и MariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Провайдер: {{provider}}',
                    package_type:
                        'Пакет: схема Drizzle (schema.ts + drizzle.config.ts)',
                    generating: 'Создание пакета Drizzle…',
                    success: 'Пакет Drizzle создан.',
                    generated_files: 'Созданные файлы ({{count}})',
                    notes_heading: 'Примечания',
                    warnings_heading: 'Предупреждения ({{count}})',
                    adaptations_heading_one: 'Техническая адаптация',
                    adaptations_heading_other:
                        'Технические адаптации ({{count}})',
                    path_label: 'Путь: {{path}}',
                    unknown_note:
                        'Была возвращена дополнительная заметка экспорта, которую не удалось локализовать.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'Скачать ZIP',
                    retry: 'Повторить',
                    error_semantic: 'Не удалось создать пакет Drizzle.',
                    error_unauthenticated:
                        'Для экспорта пакетов Drizzle необходимо войти в систему.',
                    error_invalid_request:
                        'Не удалось экспортировать диаграмму. Она может быть недействительной или слишком большой.',
                    error_rate_limited:
                        'Слишком много запросов на экспорт. Подождите немного и повторите попытку.',
                    error_unexpected:
                        'Экспорт Drizzle не выполнен на сервере. Попробуйте ещё раз.',
                    error_network:
                        'Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз.',
                    error_unsafe_path:
                        'Экспорт содержит небезопасный путь к файлу и не был скачан.',
                    error_empty_files: 'Экспорт не включал ни одного файла.',
                    error_invalid_package:
                        'Созданный пакет недействителен и не был скачан.',
                    errors: {
                        unsupported_database:
                            'Экспорт Drizzle недоступен для этого типа базы данных.',
                        empty_diagram:
                            'На диаграмме нет экспортируемых таблиц.',
                        unsupported_structural_field:
                            'Поле первичного ключа или структурное поле на «{{path}}» нельзя представить в Drizzle.',
                        mysql_catalog_collision:
                            'Несколько каталогов MySQL содержат одну и ту же физическую таблицу «{{path}}» и не могут быть безопасно сведены в одну схему Drizzle MySQL.',
                        mariadb_catalog_collision:
                            'Несколько каталогов MariaDB содержат одну и ту же физическую таблицу «{{path}}» и не могут быть безопасно сведены в одну схему Drizzle MariaDB.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Выберите, как экспортировать миграции Laravel.',
                    explanation:
                        'Создайте ZIP-архив файлов миграций Laravel из текущей диаграммы.',
                    filename_label: 'Имя файла: {{filename}}',
                    laravel_version: 'Версия Laravel',
                    version_recommended: 'Рекомендуемая',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Версия Legacy',
                    legacy_warning_description:
                        'Эта версия Laravel больше не получает исправления безопасности. Структура миграций проверяется, но их выполнение на этой версии больше не тестируется автоматически.',
                    include_indexes: 'Включить индексы таблиц',
                    include_indexes_description:
                        'Экспортировать явные определения индексов.\nУникальные ограничения на уровне полей включаются всегда.',
                    include_foreign_keys: 'Включить внешние ключи',
                    include_foreign_keys_description:
                        'Экспортировать отдельные файлы миграций для внешних ключей.',
                    export: 'Экспортировать',
                    generating: 'Создание миграций Laravel...',
                    error: 'Не удалось экспортировать миграции Laravel. Попробуйте ещё раз.',
                    error_unauthenticated:
                        'Чтобы экспортировать миграции Laravel, нужно войти в систему.',
                    error_forbidden:
                        'У вас нет прав на экспорт этой диаграммы.',
                    error_not_found: 'Эта диаграмма не найдена.',
                    error_empty: 'В этой диаграмме нет таблиц для экспорта.',
                    error_invalid:
                        'Не удалось экспортировать диаграмму. Проверьте схему и попробуйте снова.',
                    error_network:
                        'Не удалось связаться с сервером. Проверьте подключение и попробуйте снова.',
                },
            },
        },

        export_dialog: {
            title: 'Экспорт',
            description: 'Выберите формат для экспорта диаграммы.',
            schema_code_section: 'Схема / Код',
            visual_section: 'Визуал',
            sql: {
                title: 'SQL',
                description: 'DDL-скрипт базы данных для текущей диаграммы',
                description_generic: 'DDL-скрипт базы данных',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'Экспорт файла скоро появится. Просматривайте и копируйте DBML на боковой панели.',
            },
            diagram_json: {
                title: 'Диаграмма JSON',
                description: 'Портативный файл диаграммы FoxalDB',
            },
            laravel_migrations: {
                title: 'Миграции Laravel',
                description: 'ZIP-архив миграций Laravel',
            },
            png: {
                title: 'PNG',
                description: 'Растровое изображение',
            },
            jpg: {
                title: 'JPG',
                description: 'Растровое изображение',
            },
            svg: {
                title: 'SVG',
                description: 'Векторное изображение',
            },
        },

        export_sql_dialog: {
            title: 'Экспорт SQL',
            description:
                'Экспортируйте схему диаграммы в {{databaseType}} скрипт',
            close: 'Закрыть',
            loading: {
                text: 'ИИ генерирует SQL для {{databaseType}}...',
                description: 'Выберите систему баз данных для новой диаграммы.',
            },
            error: {
                message:
                    'Ошибка создания скрипта SQL. Попробуйте еще раз позже.',
                description:
                    'Не стесняйтесь использовать ваш OPENAI_TOKEN, см. руководство <0>здесь</0>.',
            },
        },

        create_relationship_dialog: {
            title: 'Создать отношениe',
            primary_table: 'Основная таблица',
            primary_field: 'Основное поле',
            referenced_table: 'Ссылается на таблицу',
            referenced_field: 'Ссылается на поле',
            primary_table_placeholder: 'Выберите таблицу',
            primary_field_placeholder: 'Выберите поле',
            referenced_table_placeholder: 'Выберите таблицу',
            referenced_field_placeholder: 'Выберите поле',
            no_tables_found: 'Таблицы не найдены',
            no_fields_found: 'Поля не найдены',
            create: 'Создать',
            cancel: 'Отменить',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Эта схема похожа на {{detected}}, но эта диаграмма — {{selected}}.',
                    description:
                        'Импорт между разными СУБД пока не поддерживается.',
                    cancel: 'Отмена',
                },
                ambiguous: {
                    description:
                        'Не удалось автоматически определить диалект SQL. Подтвердите, как интерпретировать эту схему для текущей диаграммы {{selected}}.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'Выбрать схему',
            description:
                'В настоящее время отображается несколько схем. Выберите одну для новой таблицы.',
            cancel: 'Отменить',
            confirm: 'Подтвердить',
        },

        update_table_schema_dialog: {
            title: 'Изменить схему',
            description: 'Обновить таблицу "{{tableName}}" схема',
            cancel: 'Отменить',
            confirm: 'Изменить',
        },

        create_table_schema_dialog: {
            title: 'Создать новую схему',
            description:
                'Схемы еще не существуют. Создайте вашу первую схему, чтобы организовать таблицы.',
            create: 'Создать',
            cancel: 'Отменить',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Не удалось открыть эту диаграмму. Проверьте подключение и повторите попытку.',
                load_local_failed:
                    'Не удалось загрузить диаграмму на этом устройстве. Повторите попытку.',
                load_remote_failed:
                    'Не удалось загрузить ваши онлайн-диаграммы. Повторите попытку.',
                session_restore_failed:
                    'Не удалось восстановить сеанс. Повторите попытку.',
            },
            recovery: {
                retry: 'Повторить',
            },
        },
        export_diagram_dialog: {
            title: 'Экспорт кода диаграммы',
            description: 'Выберите формат экспорта:',
            format_json: 'JSON',
            cancel: 'Отменить',
            export: 'Экспортировать',
            error: {
                title: 'Ошибка экспортирования диаграммы',
                description: 'Что-то пошло не так. Попробуйте снова.',
            },
        },
        import_diagram_dialog: {
            title: 'Восстановить диаграмму',
            description:
                'Загрузите JSON-файл резервной копии диаграммы. Создаётся новая диаграмма; открытая не заменяется и не сливается.',
            cancel: 'Отмена',
            import: 'Восстановить',
            error: {
                title: 'Не удалось восстановить диаграмму',
                description: '.',
            },
        },
        import_dbml_dialog: {
            example_title: 'Импорт DBML',
            title: 'Импортировать DBML',
            description: 'Импортировать схему базы данных из DBML формата.',
            import: 'Импортировать',
            cancel: 'Отмена',
            skip_and_empty: 'Продолжить с пустой диаграммой',
            show_example: 'Использовать эту схему',

            error: {
                title: 'Ошибка',
                description:
                    'Ошибка парсинга DBML. Пожалуйста проверьте синтаксис.',
            },
        },
        relationship_type: {
            one_to_one: 'Один к одному',
            one_to_many: 'Один ко многим',
            many_to_one: 'Многие к одному',
            many_to_many: 'Многие ко многим',
        },

        canvas_context_menu: {
            new_table: 'Создать таблицу',
            new_view: 'Новое представление',
            new_relationship: 'Создать отношение',
            new_area: 'Новая область',
            new_note: 'Новая Заметка',
        },

        table_node_context_menu: {
            edit_table: 'Изменить таблицу',
            duplicate_table: 'Дублировать таблицу',
            delete_table: 'Удалить таблицу',
            add_relationship: 'Добавить связь',
            move_to_area: 'Переместить в область',
            no_area: 'Без области',
        },

        copy_to_clipboard: 'Скопировать в буфер обмена',
        copied: 'Скопировано!',
        snap_to_grid_tooltip: 'Выравнивание по сетке (Удерживайте {{key}})',
        editing_conflict: {
            one: '{{name}} тоже редактирует это.',
            two: '{{name1}} и {{name2}} тоже редактируют это.',
            many: '{{name}} и ещё {{count}} тоже редактируют это.',
            fallback_name: 'Участник',
            last_writer_wins:
                'Изменения не заблокированы. Побеждает последнее сохранённое изменение.',
        },

        tool_tips: {
            double_click_to_edit: 'Кликните дважды, чтобы изменить',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Проектируйте, визуализируйте и делитесь схемами баз данных.',
                support:
                    'Начните прямо в браузере или войдите, чтобы сохранять схемы онлайн и работать вместе.',
                guest_note: 'Без аккаунта схемы остаются в этом браузере.',
                online_diagram: 'Войдите, чтобы открыть эту онлайн-схему.',
            },
            dialog: {
                account_title: 'Аккаунт',
                login_title: 'Войти в FoxalDB',
                register_title: 'Создать аккаунт FoxalDB',
                account_description: 'Управляйте текущей сессией.',
                login_description:
                    'Войдите, чтобы сохранять больше диаграмм и синхронизировать их.',
                register_description:
                    'Создайте аккаунт, чтобы сохранять больше диаграмм.',
                checking_session: 'Проверка сессии...',
                continue_without_account: 'Продолжить без аккаунта',
                back: 'Назад',
            },
            login: {
                title: 'Вход',
                email_label: 'Электронная почта',
                password_label: 'Пароль',
                submit: 'Войти',
                submitting: 'Вход...',
                switch_to_register: 'Регистрация',
                forgot_password: 'Забыли пароль?',
                no_account: 'Нет аккаунта?',
            },
            password_visibility: {
                show: 'Показать пароль',
                hide: 'Скрыть пароль',
            },
            register: {
                title: 'Регистрация',
                first_name_label: 'Имя',
                last_name_label: 'Фамилия',
                email_label: 'Электронная почта',
                password_label: 'Пароль',
                password_confirmation_label: 'Подтвердите пароль',
                submit: 'Создать аккаунт',
                submitting: 'Создание аккаунта...',
                switch_to_login: 'Войти',
                already_have_account: 'Уже есть аккаунт?',
                accept_terms:
                    'Я принимаю <terms>Условия использования</terms> и подтверждаю, что ознакомился с <privacy>Политикой конфиденциальности</privacy>.',
                accept_terms_required:
                    'Примите Условия использования, чтобы создать аккаунт.',
            },
            account: {
                signed_in_as: 'Вы вошли как',
                logout: 'Выйти',
                back_to_editor: 'Назад к редактору',
            },
            settings: {
                title: 'Настройки пользователя',
                description: 'Обновите личную информацию и пароль.',
                change_password_heading: 'Изменить пароль',
                current_password_label: 'Текущий пароль',
                new_password_label: 'Новый пароль',
                password_confirmation_label: 'Подтвердите новый пароль',
                first_name_label: 'Имя',
                last_name_label: 'Фамилия',
                email_label: 'Электронная почта',
                email_change_password_hint:
                    'Чтобы сменить адрес электронной почты, введите текущий пароль. Новый адрес нужно подтвердить.',
                email_change_success_description:
                    'Адрес электронной почты обновлён. Подтвердите новый адрес, прежде чем пользоваться функциями, для которых нужна подтверждённая почта.',
                submit: 'Сохранить',
                submitting: 'Сохранение...',
                success_title: 'Профиль обновлён',
                success_description: 'Ваш профиль сохранён.',
                diagram_creation: {
                    heading: 'Новые диаграммы',
                    description:
                        'При создании диаграммы во входе FoxalDB может использовать место сохранения по умолчанию или спрашивать каждый раз.',
                    ask_each_time: 'Спрашивать каждый раз',
                    prefer_device: 'По умолчанию: это устройство (браузер)',
                    prefer_online: 'По умолчанию: мой аккаунт FoxalDB (онлайн)',
                    saving: 'Сохранение настройки…',
                    reset_success_title: 'Настройка обновлена',
                    reset_success_description:
                        'При следующем создании диаграммы будет спрошено, куда сохранять.',
                    save_error_title: 'Не удалось сохранить настройку',
                    save_error_description:
                        'Не удалось обновить настройку. Попробуйте снова.',
                },
                danger_zone: {
                    title: 'Опасная зона',
                    description:
                        'Доступ отключается сразу. Онлайн-данные учётной записи можно восстановить в течение 90 дней. После этого они удаляются навсегда.',
                    device_warning:
                        'Диаграммы, сохранённые только на этом устройстве, не удаляются при закрытии учётной записи FoxalDB.',
                    delete_account: 'Удалить учётную запись',
                    confirm_title: 'Удалить учётную запись',
                    confirm_description:
                        'Доступ прекращается сразу. Вы можете восстановить эту учётную запись и подходящие онлайн-диаграммы в течение 90 дней. После этого учётная запись удаляется навсегда. Диаграммы, сохранённые только на этом устройстве, остаются в этом браузере.',
                    current_password_label: 'Текущий пароль',
                    current_password_invalid: 'Текущий пароль неверен.',
                    submit: 'Удалить учётную запись',
                    submitting: 'Удаление учётной записи...',
                    failure:
                        'Не удалось удалить учётную запись. Попробуйте ещё раз.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Этот адрес связан с недавно удалённой учётной записью.',
                recoverable_until:
                    'Эту учётную запись можно восстановить до {{date}}.',
                restore_action: 'Восстановить мою учётную запись',
                requesting: 'Отправка...',
                instructions_sent:
                    'Если эту учётную запись можно восстановить, мы отправили инструкции на этот адрес электронной почты.',
                unavailable:
                    'Этот адрес нельзя использовать для создания учётной записи.',
                request_error:
                    'Не удалось отправить инструкции по восстановлению. Попробуйте ещё раз.',
                page_title: 'FoxalDB — Восстановить учётную запись',
                confirm_title: 'Восстановить учётную запись',
                confirm_description:
                    'Восстановление снова активирует учётную запись и возвращает подходящие онлайн-диаграммы. После этого нужно будет войти.',
                restoring: 'Восстановление...',
                restored_title: 'Ваша учётная запись восстановлена.',
                restored_description:
                    'Войдите с существующим паролем, чтобы продолжить.',
                sign_in: 'Войти',
                invalid_title:
                    'Эта ссылка для восстановления недействительна или истекла.',
                invalid_description:
                    'Запросите новое письмо для восстановления на странице регистрации.',
            },
            nav: {
                sign_in: 'Войти',
                logout: 'Выйти',
                loading: '...',
                user_menu: 'Аккаунт',
                settings: 'Настройки',
                change_language: 'Язык',
            },
            pages: {
                login_title: 'FoxalDB — Вход',
                register_title: 'FoxalDB — Регистрация',
                checking_session: 'Проверка сессии…',
            },
            verify: {
                page_title: 'FoxalDB — Подтверждение почты',
                title: 'Подтвердите почту',
                description:
                    'Подтвердите адрес почты, прежде чем пользоваться онлайн-возможностями FoxalDB. Вы остаётесь в системе, чтобы отправить письмо снова или выйти.',
                email_label: 'Почта',
                resend: 'Отправить письмо снова',
                sending: 'Отправка…',
                sent: 'Письмо для подтверждения отправлено.',
                resend_failure:
                    'Не удалось отправить письмо. Попробуйте ещё раз.',
                cooldown: 'Повторная отправка через {{seconds}} с.',
                verified_title: 'Почта подтверждена',
                verified_description:
                    'Адрес подтверждён. Можно пользоваться онлайн-возможностями FoxalDB.',
                verified_continue: 'Продолжить',
                invalid_title: 'Ссылка подтверждения недействительна',
                invalid_description:
                    'Ссылка недействительна или устарела. Запросите новое письмо, если вы ещё вошли в систему.',
                sign_in: 'Войти',
                logout: 'Выйти',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Забыли пароль',
                    title: 'Забыли пароль?',
                    description:
                        'Введите email учётной записи FoxalDB. Если аккаунт существует, мы отправим ссылку для сброса.',
                    email_label: 'Email',
                    send: 'Отправить ссылку',
                    sending: 'Отправка…',
                    sent: 'Если для этого email есть учётная запись, ссылка для сброса отправлена.',
                    back_to_sign_in: 'Назад ко входу',
                },
                reset: {
                    page_title: 'FoxalDB — Сброс пароля',
                    title: 'Сброс пароля',
                    email_label: 'Email',
                    password_label: 'Новый пароль',
                    password_confirmation_label: 'Подтвердите новый пароль',
                    submit: 'Сбросить пароль',
                    submitting: 'Сброс…',
                    success_title: 'Пароль обновлён',
                    success_description:
                        'Пароль сброшен. Войдите с новым паролем.',
                    invalid_title: 'Ссылка недействительна',
                    invalid_description:
                        'Ссылка для сброса недействительна или истекла. Запросите новую, чтобы продолжить.',
                    sign_in: 'Войти',
                },
                errors: {
                    rate_limit:
                        'Слишком много запросов. Подождите и повторите.',
                    server: 'Не удалось выполнить запрос. Повторите попытку.',
                },
            },
            errors: {
                first_name_required: 'Имя обязательно.',
                last_name_required: 'Фамилия обязательна.',
                generic: 'Что-то пошло не так.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Стиль ссылок',
                inline: 'Встроенные ref',
                standard: 'Стандартные ref',
                show_inline: 'Показать встроенные ref',
                show_standard: 'Показать стандартные ref',
                hint: 'Выберите, как связи записываются в экспортируемом DBML.',
            },
        },

        merge_wizard: {
            title: 'Объединить',
            description: 'Источник для сравнения',
            source_label: 'Источник',
            source_hint: 'Формат определяется автоматически.',
            choose_file: 'Импортировать файл',
            change_file_aria: 'Выбранный файл: {{name}}. Выбрать другой.',
            analyzing: 'Определение источника…',
            detection: {
                unsupported_description:
                    'Этот формат не поддерживается для слияния.',
            },
            compare: 'Сравнить',
            comparing: 'Сравнение…',
            cancel: 'Отмена',
            applying: 'Применение…',
            applied: 'Объединение применено',
            unavailable: 'Объединение доступно для сохранённых диаграмм.',
            include_deletions: {
                label: 'Предлагать удаления',
                description:
                    'Предлагать удалить с диаграммы элементы, отсутствующие в сравниваемом источнике.',
                warning:
                    'Неполный источник может предложить удалить элементы, которых в нём нет.',
                warning_info_aria:
                    'Информация об удалениях при неполном источнике',
            },
            errors: {
                unable_to_detect: 'Не удалось распознать этот источник.',
                unsupported_source: 'Этот источник не поддерживается.',
                unsupported_file_extension: 'Этот тип файла не поддерживается.',
                malformed_source: 'Не удалось прочитать этот источник.',
                invalid_diagram_json:
                    'JSON диаграммы недействителен. Проверьте файл и повторите попытку.',
                malformed_archive: 'Не удалось прочитать этот архив.',
                unreadable_file: 'Не удалось прочитать выбранный файл.',
                file_too_large: 'Этот файл слишком большой.',
                malformed_diagram: 'Не удалось сравнить этот источник.',
                database_type_mismatch:
                    'Этот источник не соответствует базе диаграммы.',
                payload_too_large: 'Сравнение слишком большое.',
                analysis_failed: 'Сравнение не удалось.',
                rate_limit: 'Слишком много сравнений. Повторите чуть позже.',
                unauthenticated: 'Войдите, чтобы сравнить.',
                forbidden: 'Вы не можете сравнить эту диаграмму.',
                unexpected: 'Сравнение не удалось.',
                autosave_failed:
                    'Не удалось сохранить диаграмму перед сравнением.',
                stale_comparison: 'Диаграмма изменилась. Сравните снова.',
                incomplete_selection: 'Это сравнение устарело. Сравните снова.',
                project_unreadable: 'Не удалось прочитать этот проект.',
                invalid_resolution:
                    'Выберите допустимый вариант, чтобы продолжить.',
            },
            apply_errors: {
                malformed_diagram: 'Не удалось применить объединение.',
                database_type_mismatch:
                    'Этот источник не соответствует базе диаграммы.',
                payload_too_large: 'Объединение слишком большое.',
                unsupported_source: 'Этот источник не поддерживается.',
                analysis_failed: 'Объединение не удалось.',
                rate_limit:
                    'Слишком много попыток объединения. Повторите чуть позже.',
                unauthenticated: 'Войдите, чтобы объединить.',
                forbidden: 'Вы не можете объединить эту диаграмму.',
                unexpected: 'Объединение не удалось.',
            },
            preview: {
                canvas_aria: 'Предпросмотр диаграммы слияния схемы',
            },
            result: {
                summary: 'Проверьте изменения перед объединением.',
                change_legend_aria: 'Обозначения значков изменений',
                change_legend_title: 'Обозначения',
                operation_detail_aria: 'Подробности изменения',
                changes: 'Изменения',
                preview: 'Предпросмотр',
                no_differences: 'Различий не найдено',
                done: 'Готово',
                views_not_compared:
                    'Этот формат источника не позволяет надёжно сравнивать представления.',
                analysis_error: 'Не удалось просмотреть это сравнение.',
                empty_section: 'Нет изменений',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: 'Изменено {{count}} свойство',
                properties_changed_other: 'Изменено свойств: {{count}}',
                merge_one: 'Объединить {{count}} изменение',
                merge_other: 'Объединить {{count}} изменений',
                select_change: 'Выбрать изменение: {{description}}',
                select_all_section: 'Выбрать все изменения в {{section}}',
                attribute_changed: '{{attribute}} изменено',
                empty_value: 'нет',
                sections: {
                    table: 'Таблицы',
                    field: 'Поля',
                    relationship: 'Связи',
                    index: 'Индексы',
                    check: 'Ограничения CHECK',
                    view: 'Представления',
                },
                merge_disabled_empty:
                    'Выберите хотя бы одно изменение для слияния.',
                merge_disabled_conflict:
                    'Устраните выбранный конфликт перед слиянием.',
                merge_disabled_conflicts_one:
                    'Перед слиянием нужно устранить {{count}} конфликт.',
                merge_disabled_conflicts_other:
                    'Перед слиянием нужно устранить {{count}} конфликтов.',
                section_conflict:
                    'В этой категории есть конфликт, который нужно устранить.',
                pk_confirm_title: 'Подтвердите изменение первичного ключа',
                pk_confirm_description:
                    'Это слияние уменьшает составной первичный ключ и может изменить правила уникальности таблицы.',
                pk_confirm_tables: 'Затронутые таблицы: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'Существующее ограничение CHECK сохраняется, потому что удаления отключены. Выбирайте это добавление только если оно независимо.',
                    ambiguous_index_replacement:
                        'Существующий индекс сохраняется, потому что удаления отключены. Выбирайте это добавление только если оно независимо.',
                    invalid_check:
                        'Это выражение CHECK недопустимо и не может быть применено.',
                    unresolved_check:
                        'Не удалось определить столбцы, используемые этим ограничением.',
                    check_resource_limit:
                        'Это выражение CHECK слишком велико для анализа и не может быть применено.',
                    surviving_check_requires_deletion:
                        'Это изменение требует удаления ограничения CHECK.',
                    surviving_check_blocks_field_change:
                        'Это изменение заблокировано, потому что сохранённое ограничение CHECK нельзя удалить.',
                    unresolved_check_requires_deletion:
                        'Это изменение требует удаления неразрешённого ограничения CHECK.',
                    unresolved_check_blocks_field_change:
                        'Это изменение заблокировано, потому что совместимость неразрешённого ограничения CHECK нельзя подтвердить.',
                    unresolved_check_conflicts_with_field_change:
                        'Эта операция несовместима с другим выбранным изменением.',
                    mutual_field_check:
                        'Эти новые проверки полей зависят друг от друга и должны быть выбраны обе.',
                    blocked_prerequisite:
                        'Это изменение зависит от заблокированной операции.',
                    composite_primary_key_reduction:
                        'Это изменение уменьшает составной первичный ключ.',
                    composite_primary_key_change:
                        'Это изменение изменяет составной первичный ключ.',
                    active_conflict:
                        'Эта операция несовместима с другим выбранным изменением.',
                    blocked: 'Эту операцию нельзя применить.',
                },
                change: {
                    add: 'Добавить',
                    modify: 'Изменить',
                    rename: 'Переименовать',
                    delete: 'Удалить',
                },
                action_description: {
                    add: 'Добавить {{label}}',
                    modify: 'Изменить {{label}}',
                    rename: 'Переименовать {{from}} в {{to}}',
                    delete: 'Удалить {{label}}',
                },
                entity: {
                    table: 'Таблица {{name}}',
                    view: 'Представление {{name}}',
                },
                cardinality: {
                    one: 'один',
                    many: 'много',
                },
                attributes: {
                    type: 'Тип',
                    nullable: 'Допускает NULL',
                    primaryKey: 'Первичный ключ',
                    unique: 'Уникальное',
                    increment: 'Автоинкремент',
                    isArray: 'Массив',
                    length: 'Длина',
                    precision: 'Точность',
                    scale: 'Масштаб',
                    default: 'Значение по умолчанию',
                    comment: 'Комментарий',
                    check: 'Проверка',
                    collation: 'Сортировка',
                    name: 'Имя',
                    onDelete: 'При удалении',
                    onUpdate: 'При обновлении',
                    sourceCardinality: 'Кратность источника',
                    targetCardinality: 'Кратность цели',
                    materialized: 'Материализованное',
                    indexes: 'Индексы изменены',
                    checks: 'Проверки изменены',
                    dependencies: 'Зависимости изменены',
                    sourceFields: 'Исходные поля изменены',
                    targetFields: 'Целевые поля изменены',
                },
            },
        },

        legal: {
            nav: {
                label: 'Юридическая информация',
                legal: 'Юридические сведения',
                privacy: 'Политика конфиденциальности',
                terms: 'Условия использования',
                source: 'Исходный код',
                home: 'Главная',
            },
            last_updated: 'Последнее обновление: {{date}}',
            pages: {
                legal_title: 'FoxalDB юридические сведения',
                privacy_title: 'FoxalDB политика конфиденциальности',
                terms_title: 'FoxalDB условия использования',
            },
        },

        language_select: {
            change_language: 'Сменить язык',
        },

        on: 'Вкл',
        off: 'Выкл',
    },
};

export const ruMetadata: LanguageMetadata = {
    name: 'Russian',
    nativeName: 'Русский',
    code: 'ru',
    countryCode: 'ru',
};
