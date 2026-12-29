import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/uk';
import { djangoExportNoteMessages } from '../django-export-notes/uk';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/uk';

export const uk: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Обов’язково',
            required_fields: 'Заповніть обов’язкові поля.',
            invalid_fields: 'Деякі поля потребують вашої уваги.',
            invalid_email: 'Введіть дійсну адресу електронної пошти.',
            password_confirmation: 'Паролі не збігаються.',
            invalid: 'Перевірте це поле.',
            too_short: 'Це закоротке.',
            too_long: 'Це задовге.',
            already_used: 'Це значення вже використовується.',
        },
        errors: {
            network:
                'Проблема з мережею. Перевірте з’єднання і спробуйте ще раз.',
            forbidden: 'У вас немає дозволу це зробити.',
            not_found: 'Не вдалося це знайти.',
            server: 'Сталася помилка з нашого боку. Спробуйте ще раз.',
            too_many_requests:
                'Забагато запитів. Зачекайте і спробуйте ще раз.',
            unauthenticated: 'Увійдіть, щоб продовжити.',
            session_expired: 'Сеанс завершився. Увійдіть знову.',
            invalid_credentials: 'Електронна пошта або пароль неправильні.',
            generic: 'Щось пішло не так. Спробуйте ще раз.',
        },
        toast: {
            close: 'Закрити',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Типи полів несумісні',
            incompatible_fields_description:
                'Зв’язки можна створювати лише між сумісними типами полів',
        },
        dbml_toasts: {
            generate_failed_title: 'Не вдалося експортувати DBML',
            generate_failed_description: 'Не вдалося створити DBML.',
            empty_field_names:
                'Поля без назви в {{tables}} виключено з експорту DBML.',
        },
        editor_sidebar: {
            tables: 'Таблиці',
            refs: 'Зв’язки',
            dependencies: 'Залежності',
            custom_types: 'Користувацькі типи',
            conversations: 'Розмови',
            conversations_unread_aria:
                '{{count}} непрочитаних повідомлень у розмовах',
            visuals: 'Візуальні елементи',
            activities: 'Активність',
            share: 'Поділитися',
            tags: 'Теги',
            filters: 'Фільтри',
        },
        menu: {
            actions: {
                diagram: 'Діаграма',
                new: 'Нова...',
                open: 'Відкрити...',
                save: 'Зберегти',
                import: 'Імпорт бази даних',
                export: 'Експортувати...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'Експорт SQL',
                export_as: 'Експортувати як',
                merge: 'Об’єднати...',
                delete_diagram: 'Видалити',
            },
            edit: {
                edit: 'Редагувати',
                undo: 'Скасувати',
                redo: 'Повторити',
                clear: 'Очистити',
            },
            view: {
                view: 'Перегляд',
                show_sidebar: 'Показати бічну панель',
                hide_sidebar: 'Приховати бічну панель',
                hide_cardinality: 'Приховати потужність',
                show_cardinality: 'Показати кардинальність',
                show_field_attributes: 'Показати атрибути полів',
                hide_field_attributes: 'Приховати атрибути полів',
                zoom_on_scroll: 'Масштабувати прокручуванням',
                show_views: 'Представлення бази даних',
                theme: 'Тема',
                show_dependencies: 'Показати залежності',
                hide_dependencies: 'Приховати залежності',
                show_minimap: 'Показати мінімапу',
                hide_minimap: 'Приховати мінімапу',
            },
            help: {
                help: 'Довідка',
                docs_website: 'Документація',
                join_discord: 'Приєднуйтесь до нас в Діскорд',
            },
        },

        delete_diagram_alert: {
            title: 'Видалити діаграму',
            description:
                'Цю дію не можна скасувати. Діаграму буде видалено назавжди.',
            description_online:
                'Цю діаграму буде видалено, і її можна буде відновити протягом 90 днів. Після цього її буде видалено остаточно.',
            cancel: 'Скасувати',
            delete: 'Видалити',
            delete_failed: 'Не вдалося видалити діаграму.',
        },

        clear_diagram_alert: {
            title: 'Очистити діаграму',
            description:
                'Цю дію не можна скасувати. Це назавжди видалить усі дані на діаграмі.',
            cancel: 'Скасувати',
            clear: 'Очистити',
        },

        diagram_save: {
            failed: 'Не вдалося зберегти зміни.',
            duplicate_tag_name: 'Тег із такою назвою вже існує.',
            duplicate_saved_filter_name:
                'Збережений фільтр із такою назвою вже є.',
            stale_saved_filter: 'Цей збережений фільтр змінив хтось інший.',
            invalid_saved_filter: 'Цей збережений фільтр недійсний.',
        },

        diagram_access: {
            removed: {
                title: 'Доступ видалено',
                description: 'У вас більше немає доступу до цієї діаграми.',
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
            title: 'Автоматичне розміщення діаграми',
            description:
                'Ця дія перевпорядкує всі таблиці на діаграмі. Хочете продовжити?',
            reorder: 'Автоматичне розміщення',
            cancel: 'Скасувати',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Помилка копіювання',
                description: 'Буфер обміну не підтримується',
            },
            failed: {
                title: 'Помилка копіювання',
                description: 'Щось пішло не так. Будь ласка, спробуйте ще раз.',
            },
        },

        theme: {
            system: 'Системна',
            light: 'Світла',
            dark: 'Темна',
        },

        zoom: {
            on: 'Увімкнути',
            off: 'Вимкнути',
        },

        last_saved: 'Востаннє збережено',
        saved: 'Збережено',
        loading_diagram: 'Завантаження діаграми…',
        deselect_all: 'Зняти виділення з усіх',
        select_all: 'Вибрати усі',
        delete: 'Видалити',
        clear: 'Очистити',
        show_more: 'Показати більше',
        show_less: 'Показати менше',
        copy_to_clipboard: 'Копіювати в буфер обміну',
        copied: 'Скопійовано!',

        tags: {
            title: 'Теги',
            assign: 'Призначити теги',
            search: 'Шукати тег',
            no_results: 'Немає відповідних тегів',
            create_tag: 'Створити тег',
            open_tags_panel: 'Відкрити панель тегів',
            empty_state: {
                title: 'Немає тегів',
                description:
                    'Теги позначають таблиці, подання, поля та зв’язки, щоб фільтрувати діаграму.',
                search_description: 'Спробуйте інший пошуковий запит.',
            },
            create_dialog: {
                title: 'Створити тег',
                description: 'Назви тегів мають бути унікальними в діаграмі.',
                cancel: 'Скасувати',
                confirm_create: 'Створити',
                confirm_create_and_assign: 'Створити й призначити',
                create_options: 'Інші параметри створення',
            },
        },
        side_panel: {
            view_all_options: 'Переглянути всі параметри…',
            search_placeholder: 'Пошук...',
            tags_section: {
                title: 'Теги',
                add_tag: 'Додати тег',
                search: 'Шукати тег',
                collapse: 'Згорнути все',
                clear: 'Очистити фільтр',
                no_results: 'Немає тегів, що відповідають пошуку.',
                empty_state: {
                    title: 'Немає тегів',
                    description:
                        'Теги позначають таблиці, подання, поля та зв’язки, щоб фільтрувати діаграму.',
                },
                name_placeholder: 'Назва тега',
                save_name: 'Зберегти назву тега',
                empty_name: 'Введіть назву тега.',
                name_too_long:
                    'Імена тегів можуть містити щонайбільше 255 символів.',
                duplicate_name: 'Тег із такою назвою вже існує.',
                actions: 'Дії з тегом',
                rename: 'Перейменувати тег',
                delete: 'Видалити тег',
                assignments: 'Призначення',
                assignment_count_one: '1 призначення',
                assignment_count_other: '{{count}} призначень',
                unused: 'Не використовується',
                no_assignments: 'Немає призначень',
                remove_assignment: 'Зняти призначення з {{name}}',
                locate: 'Показати {{name}}',
                hidden: '{{name}} приховано поточними фільтрами.',
                groups: {
                    tables: 'Таблиці',
                    views: 'Подання',
                    fields: 'Поля',
                    relationships: 'Зв’язки',
                },
                delete_dialog: {
                    title: 'Видалити тег',
                    description:
                        'Тег «{{name}}» буде видалено разом із {{count}} призначеннями. Фільтри, які використовують цей тег, можуть змінитися. Таблиці, подання, поля та зв’язки не видаляються.',
                    confirm: 'Видалити тег',
                    cancel: 'Скасувати',
                },
            },
            filters_section: {
                title: 'Фільтри',
                match_label: 'Збіг',
                match: {
                    any: 'Будь-який',
                    all: 'Усі',
                    none: 'Жоден',
                    any_hint: 'Принаймні один вибраний тег',
                    all_hint: 'Кожен вибраний тег',
                    none_hint: 'Жоден із вибраних тегів',
                },
                summary: {
                    no_constraint: 'Немає обмеження за тегами',
                    selected: 'Вибрано: {{count}}',
                },
                clear: 'Очистити',
                empty: 'У цій діаграмі немає тегів',
                tabs: {
                    schemas: 'Схеми',
                },
                areas: {
                    no_constraint: 'Немає обмеження за областями',
                    empty: 'На цій діаграмі немає областей',
                    color: 'Колір області',
                },
                schemas: {
                    no_constraint: 'Немає обмеження за схемами',
                    empty: 'На цій діаграмі немає схем',
                },
                query: {
                    empty: 'Немає умов',
                    empty_state: {
                        title: 'Немає фільтрів',
                        description: 'Додайте умову або групу, щоб почати',
                        add_condition: 'Додати умову',
                        add_group: 'Додати групу',
                    },
                    add: 'Додати',
                    add_condition: 'Умова',
                    add_group: 'Група',
                    delete_all: 'Видалити все',
                    delete_condition: 'Видалити умову',
                    delete_group: 'Видалити групу',
                    remove: 'Видалити',
                    status_active: 'Активна умова',
                    status_incomplete: 'Неповна умова не застосовується',
                    collapse_group: 'Згорнути групу',
                    expand_group: 'Розгорнути групу',
                    group_incomplete_warning: 'Ця група містить неповні умови',

                    group_operator: 'Оператор групи',
                    views_hidden:
                        'Представлення приховані меню Перегляд. Цей фільтр і далі може вибирати представлення, але вони лишаються поза полотном, доки не ввімкнено Представлення бази даних.',
                    too_complex:
                        'Цей фільтр занадто складний. Спростіть його, перш ніж застосовувати.',
                    target: {
                        label: "Об'єкт",
                        table: 'Таблиця',
                        field: 'Поле',
                        relationship: "Зв'язок",
                        view: 'Представлення',
                    },
                    property: {
                        label: 'Властивість',
                        tag: 'Тег',
                        area: 'Область',
                        schema: 'Схема',
                        name: "Ім'я",
                    },
                    operator: {
                        label: 'Оператор',
                        is_any_of: 'будь-який з',
                        is_all_of: 'усі з',
                        is_none_of: 'жоден з',
                        contains: 'містить',
                        does_not_contain: 'не містить',
                        starts_with: 'починається з',
                        ends_with: 'закінчується на',
                        is: 'дорівнює',
                        is_not: 'не дорівнює',
                    },
                    operator_group: {
                        and: 'І',
                        or: 'АБО',
                    },
                    value: {
                        label: 'Значення',
                        tags: 'Теги',
                        areas: 'Області',
                        schemas: 'Схеми',
                        name_placeholder: "Ім'я",
                        select: 'Обрати',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Виберіть значення',
                        selected: 'Вибрано: {{count}}',
                        empty_options: 'Нічого вибирати',
                    },
                },
                saved: {
                    tab_editor: 'Редактор',
                    tab_saved: 'Збережені',
                    custom_filter: 'Користувацький фільтр',
                    save: 'Зберегти',
                    save_as: 'Зберегти як',
                    save_menu: 'Інші дії збереження',
                    saved_state: 'Збережено',
                    unsaved_changes: 'Незбережені зміни',
                    invalid: 'Недійсний фільтр',
                    invalid_tooltip:
                        'Цей збережений фільтр посилається на те, чого більше немає.',
                    missing_reference:
                        'Ця умова посилається на те, чого більше немає.',
                    definition_changed: 'Спільний збережений фільтр змінено.',
                    detached:
                        'Цей збережений фільтр видалено. Збережіть його як новий.',
                    reload: 'Оновити',
                    search_placeholder: 'Пошук фільтрів...',
                    empty_title: 'Немає збережених фільтрів',
                    empty_description:
                        'Збережіть фільтр, щоб використати його на цій діаграмі.',
                    no_results: 'Жоден збережений фільтр не відповідає пошуку.',
                    clear_search: 'Очистити',
                    active: 'Активний фільтр',
                    actions: 'Дії для {{name}}',
                    duplicate: 'Дублювати',
                    delete: 'Видалити',
                    delete_title: 'Видалити збережений фільтр',
                    delete_description:
                        'Збережений фільтр «{{name}}» буде видалено.',
                    cancel: 'Скасувати',
                    name_label: 'Назва фільтра',
                    name_description:
                        'Виберіть назву для цього збереженого фільтра.',
                    create_title: 'Зберегти фільтр',
                    save_as_title: 'Зберегти як',
                    empty_name: 'Введіть назву.',
                    duplicate_name: 'Збережений фільтр із такою назвою вже є.',
                    name_too_long: 'Не більше ніж 255 символів.',
                    unsaved_title: 'Незбережені зміни',
                    unsaved_description:
                        'У поточному фільтрі є незбережені зміни.',
                    unsaved_confirm: 'Продовжити',
                    unsaved_cancel: 'Скасувати',
                },
            },
            tables_section: {
                tables: 'Таблиці',
                add_table: 'Додати таблицю',
                add_view: 'Додати представлення',
                filter: 'Фільтр',
                collapse: 'Згорнути все',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'Поля',
                    nullable: 'Може бути Null?',
                    primary_key: 'Первинний ключ',
                    indexes: 'Індекси',
                    check_constraints: 'Перевірочні обмеження',
                    comments: 'Коментарі',
                    no_comments: 'Немає коментарів',
                    add_field: 'Додати поле',
                    add_index: 'Додати індекс',
                    add_check: 'Додати перевірку',
                    index_select_fields: 'Виберіть поля',
                    no_types_found: 'Типи не знайдено',
                    field_name: 'Назва поля',
                    field_type: 'Тип',
                    field_actions: {
                        menu_title: 'Параметри поля',
                        attributes: 'Атрибути',
                        title: 'Атрибути полів',
                        open_discussion: 'Відкрити розмову',
                        unique: 'Унікальне',
                        auto_increment: 'Автоінкремент',
                        comments: 'Коментарі',
                        no_comments: 'Немає коментарів',
                        delete_field: 'Видалити поле',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'Точність',
                        scale: 'Масштаб',
                    },
                    index_actions: {
                        title: 'Атрибути індексу',
                        name: 'Назва індекса',
                        unique: 'Унікальний',
                        index_type: 'Тип індексу',
                        delete_index: 'Видалити індекс',
                    },
                    check_constraint_actions: {
                        title: 'Перевірочне обмеження',
                        expression: 'Вираз',
                        delete: 'Видалити обмеження',
                    },
                    table_actions: {
                        title: 'Дії з таблицею',
                        open_discussion: 'Відкрити розмову',
                        change_schema: 'Змінити схему',
                        add_field: 'Додати поле',
                        add_index: 'Додати індекс',
                        duplicate_table: 'Дублювати таблицю',
                        delete_table: 'Видалити таблицю',
                    },
                },
                empty_state: {
                    title: 'Без таблиць',
                    description: 'Щоб почати, створіть таблицю',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Фільтр',
                clear: 'Очистити фільтр',
                no_results:
                    'Не знайдено посилань, що відповідають вашому фільтру.',
                collapse: 'Згорнути все',
                add_relationship: 'Додати звʼязок',
                relationships: 'Звʼязки',
                dependencies: 'Залежності',
                relationship: {
                    relationship: 'Звʼязок',
                    primary: 'Первинна таблиця',
                    foreign: 'Повʼязана таблиця',
                    cardinality: 'Звʼязок',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Видалити',
                    switch_tables: 'Поміняти таблиці',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Дії',
                        open_discussion: 'Відкрити розмову',
                        delete_relationship: 'Видалити',
                    },
                },
                dependency: {
                    dependency: 'Залежність',
                    table: 'Таблиця',
                    dependent_table: 'Залежне подання',
                    delete_dependency: 'Видалити',
                    dependency_actions: {
                        title: 'Дії',
                        delete_dependency: 'Видалити',
                    },
                },
                empty_state: {
                    title: 'Жодних зв’язків',
                    description: 'Створіть зв’язок, щоб почати',
                },
            },

            areas_section: {
                areas: 'Області',
                add_area: 'Додати область',
                filter: 'Фільтр',
                clear: 'Очистити фільтр',
                no_results:
                    'Області не знайдені, які відповідають вашому фільтру.',

                area: {
                    area_actions: {
                        title: 'Дії з областю',
                        edit_name: 'Редагувати назву',
                        delete_area: 'Видалити область',
                    },
                },
                empty_state: {
                    title: 'Немає областей',
                    description: 'Створіть область, щоб почати',
                },
            },

            visuals_section: {
                visuals: 'Візуальні елементи',
                tabs: {
                    areas: 'Області',
                    notes: 'Нотатки',
                },
            },

            notes_section: {
                filter: 'Фільтр',
                add_note: 'Додати Нотатку',
                no_results: 'Нотатки не знайдено',
                clear: 'Очистити Фільтр',
                empty_state: {
                    title: 'Немає Нотаток',
                    description:
                        'Створіть нотатку, щоб додати текстові анотації на полотні',
                },
                note: {
                    empty_note: 'Порожня нотатка',
                    note_actions: {
                        title: 'Дії з Нотаткою',
                        edit_content: 'Редагувати Вміст',
                        delete_note: 'Видалити Нотатку',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Користувацькі типи',
                filter: 'Фільтр',
                clear: 'Очистити фільтр',
                no_results:
                    'Не знайдено користувацьких типів, що відповідають фільтру.',
                new_type: 'Новий тип',
                empty_state: {
                    title: 'Немає користувацьких типів',
                    description:
                        "Користувацькі типи з'являться тут, коли вони будуть доступні у вашій базі даних",
                },
                custom_type: {
                    kind: 'Вид',
                    enum_values: 'Значення переліку',
                    composite_fields: 'Поля',
                    no_fields: 'Поля не визначені',
                    no_values: 'Значення переліку не визначені',
                    field_name_placeholder: 'Назва поля',
                    field_type_placeholder: 'Виберіть тип',
                    add_field: 'Додати поле',
                    no_fields_tooltip:
                        'Для цього користувацького типу поля не визначені',
                    custom_type_actions: {
                        title: 'Дії',
                        highlight_fields: 'Виділити поля',
                        delete_custom_type: 'Видалити',
                        clear_field_highlight: 'Зняти виділення',
                    },
                    delete_custom_type: 'Видалити тип',
                },
            },
            conversations_section: {
                title: 'Розмови',
                tabs_label: 'Розмови',
                tabs: {
                    active: 'Активні',
                    archives: 'Архівовані',
                },
                loading: 'Завантаження розмов…',
                filter: 'Фільтр',
                clear: 'Очистити фільтр',
                no_results_title: 'Немає результатів',
                no_results_description:
                    'Не знайдено розмов, що відповідають вашому фільтру.',

                type_filter: {
                    trigger: 'Тип',
                    label: 'Фільтр за типом',
                    trigger_aria: 'Фільтрувати за типом розмови',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'Повторити',
                dismiss: 'Dismiss',
                read_only: 'Лише читання',
                deleted_user: 'Видалений користувач',
                unread: {
                    badge_aria: '{{count}} непрочитаних повідомлень',
                },
                inactive: {
                    title: 'Розмови unavailable',
                    description:
                        'Розмови are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'Немає розмови',
                    active_description: 'Створіть розмову, щоб почати',
                    archives_title: 'No archived розмови',
                    archives_description:
                        'Archived розмови will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load розмови',
                    load_description:
                        'Something went wrong while loading розмови. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'Відкрити розмову',
                    start: 'Почати розмову',
                    pending: 'Запуск розмови…',
                    diagram_name: 'Діаграма',
                    open_aria: 'Відкрити розмову для {{name}}',
                    start_aria: 'Почати розмову для {{name}}',
                    open_tooltip: 'Відкрити розмову для {{name}}',
                    start_tooltip: 'Почати розмову для {{name}}',
                    pending_tooltip: 'Запуск розмови для {{name}}…',
                    action_tooltip: 'Розмова',
                    unavailable_description:
                        'Ви не можете починати розмови на цій діаграмі.',
                    errors: {
                        validation: 'Ця ціль непридатна для розмови.',
                        forbidden: 'У вас немає дозволу почати цю розмову.',
                        not_found: 'Ця ціль більше недоступна на діаграмі.',
                        conflict:
                            'Не вдалося почати розмову. Спробуйте ще раз.',
                        generic:
                            'Не вдалося відкрити розмову. Спробуйте ще раз.',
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
                    message_count: '{{count}} повідомлень',
                    no_messages: 'Ще немає повідомлень',
                    last_activity: 'Остання активність',
                    open_aria: 'Відкрити бесіду для {{target}}',
                    focus_target_aria: 'Показати {{target}} на діаграмі',
                    author_tooltip: 'Останнє повідомлення від {{name}}',
                    author_missing_tooltip: 'Немає інформації про автора',
                    actions: {
                        menu_aria: 'Параметри розмови',
                        open: 'Відкрити',
                        delete: 'Видалити',
                    },
                    delete_dialog: {
                        title: 'Видалити розмову?',
                        description:
                            'Це назавжди видалить цю розмову та всі її повідомлення.',
                        cancel: 'Скасувати',
                        confirm: 'Видалити',
                        deleting: 'Видалення…',
                        errors: {
                            delete_failed:
                                'Не вдалося видалити цю розмову. Спробуйте ще раз.',
                            forbidden:
                                'У вас немає дозволу на видалення цієї розмови.',
                            not_found: 'Ця розмова більше недоступна.',
                        },
                    },
                },
                detail: {
                    back: 'Назад',
                    back_aria: 'Повернутися до списку бесід',
                    loading: 'Завантаження повідомлень…',
                    loading_more: 'Завантаження старіших повідомлень…',
                    load_older: 'Завантажити старіші повідомлення',
                    new_messages_badge_one: '1 нове повідомлення',
                    new_messages_badge_other: '{{count}} нових повідомлень',
                    new_messages_badge_label_one: 'нове повідомлення',
                    new_messages_badge_label_other: 'нових повідомлень',
                    new_messages_badge_aria_one:
                        'Перейти до нового повідомлення',
                    new_messages_badge_aria_other:
                        'Перейти до {{count}} нових повідомлень',
                    empty: {
                        title: 'Немає повідомлень',
                        description: 'У цій бесіді немає повідомлень.',
                    },
                    errors: {
                        load_title: 'Не вдалося завантажити повідомлення',
                        load_description:
                            'Під час завантаження повідомлень сталася помилка. Спробуйте ще раз.',
                    },
                    archive_banner: {
                        title: 'Архівна бесіда',
                        description:
                            'Ця бесіда доступна лише для читання. Повідомлення не можна додавати, редагувати або видаляти.',
                    },
                    metadata: {
                        status_label: 'Статус',
                        status_active: 'Активна',
                        status_archived: 'Архівна',
                        message_count_label: 'Кількість повідомлень',
                        message_count: '{{count}} повідомлень',
                    },
                    message: {
                        edited: '(змінено)',
                        edited_aria: 'Повідомлення було змінено',
                        day_separator: {
                            today: 'Сьогодні',
                            yesterday: 'Вчора',
                        },
                        actions: {
                            title: 'Дії з повідомленням',
                            edit: 'Редагувати',
                            delete: 'Видалити',
                        },
                        reactions: {
                            add_aria: 'Додати реакцію',
                            add_tooltip: 'Додати реакцію',
                            picker_loading: 'Завантаження вибору емодзі…',
                            picker_aria_label: 'Вибір емодзі',
                            picker_search_placeholder: 'Пошук емодзі…',
                            picker_empty: 'Емодзі не знайдено.',
                            chip_aria: 'Реакція {{emoji}}, {{count}}',
                            preview_and_others_one: 'та ще {{count}}',
                            preview_and_others_other: 'та ще {{count}}',
                            errors: {
                                generic:
                                    'Не вдалося оновити реакцію. Спробуйте ще раз.',
                                forbidden:
                                    'Вам не дозволено реагувати на це повідомлення.',
                                archived:
                                    'Ця розмова архівована, реакції доступні лише для перегляду.',
                                not_found: 'Це повідомлення більше недоступне.',
                                invalid_emoji: 'Це емодзі недійсне.',
                            },
                        },
                    },
                    composer: {
                        label: 'Повідомлення',
                        placeholder: 'Напишіть повідомлення…',
                        submit: 'Надіслати',
                        submitting: 'Надсилання…',
                        form_aria_label: 'Нове повідомлення в розмові',
                        keyboard_hint:
                            'Enter — надіслати. Shift+Enter — новий рядок.',
                        counter_aria_label:
                            'Використано {{count}} з {{max}} символів',
                        errors: {
                            empty: 'Введіть повідомлення для надсилання.',
                            too_long:
                                'Повідомлення не можуть перевищувати 2000 символів.',
                            create_failed:
                                'Не вдалося надіслати повідомлення. Спробуйте ще раз.',
                        },
                    },
                    edit: {
                        label: 'Повідомлення',
                        form_aria_label: 'Редагувати повідомлення розмови',
                        save: 'Зберегти',
                        saving: 'Збереження…',
                        cancel: 'Скасувати',
                        counter_aria_label:
                            'Використано {{count}} з {{max}} символів',
                        errors: {
                            empty: 'Введіть повідомлення для збереження.',
                            too_long:
                                'Повідомлення не можуть перевищувати 2000 символів.',
                            update_failed:
                                'Не вдалося оновити повідомлення. Спробуйте ще раз.',
                        },
                    },
                    delete_dialog: {
                        title: 'Видалити повідомлення',
                        description:
                            'Ви впевнені, що хочете видалити це повідомлення? Цю дію не можна скасувати.',
                        cancel: 'Скасувати',
                        confirm: 'Видалити',
                        deleting: 'Видалення…',
                        errors: {
                            delete_failed:
                                'Не вдалося видалити це повідомлення. Спробуйте ще раз.',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'У вас немає дозволу змінювати це повідомлення.',
                        archived:
                            'Ця розмова архівована та доступна лише для читання.',
                        not_found:
                            'Ця розмова або повідомлення більше недоступні.',
                    },
                },

                targets: {
                    diagram: 'Діаграма',
                    table: 'Таблиця',
                    field: 'Поле',
                    relationship: 'Зв’язок',
                    unknown: 'Розмова',
                },
                target_labels: {
                    diagram: 'Діаграма',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Видалена таблиця',
                    missing_field: 'Видалене поле',
                    missing_relationship: 'Видалений зв’язок',
                    unknown: 'Розмова',
                },
            },
            activities_section: {
                title: 'Активність',
                filter: 'Фільтр',
                clear: 'Очистити фільтр',
                no_results: 'Активність, що відповідає фільтру, не знайдена.',
                loading: 'Завантаження активності…',
                retry: 'Повторити',
                type_filter: {
                    trigger: 'Тип',
                    label: 'Фільтр за типом',
                    trigger_aria: 'Фільтр за типом активності',
                },
                types: {
                    diagram: 'Діаграма',
                    table: 'Таблиця',
                    field: 'Поле',
                    relationship: 'Зв’язок',
                    note: 'Нотатка',
                    area: 'Область',
                    dependency: 'Залежність',
                },
                you: 'Ви',
                unknown_user: 'Хтось',
                empty_state: {
                    title: 'Поки що немає активності',
                    description:
                        'Почніть редагування, щоб побачити останні зміни.',
                },
                errors: {
                    load_failed: 'Не вдалося завантажити активність.',
                },
                actions: {
                    add_tables: '{{user}} додав(ла) таблицю {{table}}',
                    remove_tables: '{{user}} видалив(ла) таблицю',
                    add_field: '{{user}} додав(ла) поле {{field}}',
                    remove_field: '{{user}} видалив(ла) поле',
                    update_field: '{{user}} оновив(ла) поле {{field}}',
                    add_relationships: '{{user}} додав(ла) зв’язок',
                    remove_relationships: '{{user}} видалив(ла) зв’язок',
                    update_relationship: '{{user}} оновив(ла) зв’язок',
                    add_notes: '{{user}} додав(ла) нотатку',
                    remove_notes: '{{user}} видалив(ла) нотатку',
                    add_areas: '{{user}} додав(ла) область',
                    remove_areas: '{{user}} видалив(ла) область',
                    add_dependencies: '{{user}} додав(ла) залежність',
                    remove_dependencies: '{{user}} видалив(ла) залежність',
                    fallback: '{{user}} оновив(ла) діаграму',
                },
            },
            share_section: {
                title: 'Поділитися',
                tabs_label: 'Параметри доступу',
                tabs: {
                    collaborators: 'Учасники',
                    public_link: 'Публічне посилання',
                },
                collaborators: {
                    description:
                        'Запросіть учасників із правами редактора або глядача. Вони вже повинні мати обліковий запис FoxalDB.',
                    filter: 'Фільтр',
                    clear: 'Скинути фільтр',
                    no_results_title: 'Немає результатів',
                    no_results_description:
                        'Немає учасників, що відповідають фільтру.',
                    role_filter: {
                        trigger: 'Роль',
                        label: 'Фільтр за роллю',
                        trigger_aria: 'Фільтр за роллю учасника',
                    },
                },
                public_link: {
                    title: 'Публічне посилання',
                    description:
                        'Поділіться знімком діаграми лише для читання з усіма, хто має посилання.',
                    coming_soon: 'Незабаром.',
                },
                loading: 'Завантаження учасників…',
                retry: 'Повторити',
                errors: {
                    load_failed: 'Не вдалося завантажити учасників.',
                },
                member_actions: {
                    title: 'Дії з учасником',
                    trigger_aria: 'Дії з учасником',
                    role: 'Роль',
                    remove: 'Видалити учасника',
                },
            },
        },

        toolbar: {
            zoom_in: 'Збільшити',
            zoom_out: 'Зменшити',
            save: 'Зберегти',
            show_all: 'Показати все',
            undo: 'Скасувати',
            redo: 'Повторити',
            reorder_diagram: 'Автоматичне розміщення діаграми',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'Показати таблиці, що перекриваються',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Виберіть СУБД',
                description: 'Виберіть систему баз даних для нової діаграми.',
                search_placeholder: 'Пошук систем управління базами даних…',
                search_no_results:
                    'Ні одна система управління базами даних не відповідає вашому запиту.',
                clear_search: 'Очистити пошук',
                primary_group: 'Основні бази даних',
                other_group: 'Інші бази даних',
            },

            destination: {
                aria_label: 'Куди зберегти нову діаграму',
            },

            choose_creation_destination: {
                title: 'Де зберегти цю діаграму?',
                description:
                    'Оберіть: лише на цьому пристрої чи синхронізувати з обліковим записом FoxalDB.',
                device_description:
                    'Лише в цьому браузері. Підходить для швидких чернеток офлайн.',
                online_description:
                    'Зберігається в обліковому записі та доступна після входу на інших пристроях.',
                remember_choice: 'Запам’ятати вибір наступного разу',
                back: 'Назад',
                create: 'Створити діаграму',
                save_preference_error_title: 'Налаштування не збережено',
                save_preference_error_description:
                    'Діаграму створено, але не вдалося зберегти місце за замовчуванням. Змініть це в Налаштуваннях.',
            },

            choose_intent: {
                title: 'Що ви хочете зробити?',
                description: 'Створіть нову діаграму для {{database}}.',
                create_empty: 'Створити порожню діаграму',
                create_empty_description:
                    'Почніть з нуля, додаючи власні таблиці.',
                import: 'Імпорт',
                import_description:
                    'З файлу, вставленого тексту або вашої бази даних.',
                back: 'Назад',
            },

            choose_import_method: {
                title: 'Як ви хочете імпортувати?',
                description: 'Оберіть джерело для діаграми {{database}}.',
                from_file: 'Файл або вставлений текст',
                from_file_description: 'SQL, DBML, JSON, архів проєкту (.zip).',
                from_database: 'Наявна база даних',
                from_database_description:
                    'Виконайте запит у базі та вставте результат.',
                back: 'Назад',
            },

            import_from_database: {
                title: 'Імпорт з наявної бази',
                description:
                    'Використовуйте, якщо у вас немає файлу схеми SQL або DBML. Виконайте запит у базі та вставте результат нижче.',
                database_edition: 'Редакція СУБД',
                edition_regular: 'Звичайна',
                run_query: 'Виконайте цей запит у базі',
                client_sql: 'SQL',
                paste_result: 'Вставте результат',
                paste_result_placeholder: 'Вставте результат запиту сюди…',
                check_result: 'Перевірити результат',
                valid_result: 'Результат виглядає коректним.',
                invalid_result:
                    'Не вдалося перевірити результат. Перевірте вміст і повторіть спробу.',
                truncated_result:
                    'Результат може бути обрізаним. Налаштуйте клієнт SQL і виконайте запит знову.',
                waiting_for_result: 'Вставте результат запиту, щоб продовжити.',
                unsupported_database:
                    'Вилучення схеми недоступне для цього типу бази.',
                import_failed:
                    'Не вдалося імпортувати схему бази. Перевірте результат і повторіть спробу.',
                back: 'Назад',
                import: 'Імпорт',
            },

            import_schema: {
                title: 'Вставте схему',
                textarea_label: 'Вміст схеми',
                source_placeholder:
                    'Вставте SQL, DBML або JSON або перетягніть файл…',
                auto_detect_hint: 'Ми автоматично визначимо формат.',
                or_divider: 'АБО',
                choose_file: 'Вибрати файл',
                choose_file_or_project: 'Виберіть файл або проєкт',
                supported_formats_hint:
                    'Підтримується: SQL, DBML, JSON, архів проєкту (.zip)',
                privacy_info: {
                    link_label: 'Докладніше…',
                    title: 'Конфіденційність і підтримувані формати',
                    intro_import:
                        'Перш ніж обрати файл, дізнайтеся, як FoxalDB обробляє ваші дані під час імпорту.',
                    intro_merge:
                        'Перш ніж обрати файл, дізнайтеся, як FoxalDB обробляє ваші дані під час злиття. Архіви проєктів залишаються на пристрої; для порівняння надсилається лише підготовлена схема.',
                    highlights: {
                        no_execution:
                            'Імпорт використовує лише статичний аналіз — ваш код ніколи не виконується.',
                        no_full_upload:
                            'Повні архіви проєкту ніколи не завантажуються на сервер.',
                        filtered_files:
                            'Зберігаються лише файли, пов’язані зі схемою; .env, vendor/, node_modules/ і tests/ виключаються.',
                    },
                    simple_formats_title: 'SQL, DBML і JSON',
                    simple_formats_description:
                        'Обробляються повністю у вашому браузері. Максимальний розмір файлу: {{sizeMb}} МБ.',
                    project_archives_title: 'Архіви проєкту (.zip)',
                    project_archives_description:
                        'Архів відкривається локально, витягуються лише файли, пов’язані зі схемою. Максимальний розмір архіву: {{sizeMb}} МБ.',
                    excluded_paths:
                        'Ніколи не включаються: .env, vendor/, node_modules/, tests/ та інші вихідні файли, не пов’язані зі схемою.',
                    table: {
                        framework: 'Фреймворк',
                        files: 'Аналізовані файли',
                        processing: 'Обробка',
                        processing_local: 'Лише браузер',
                        processing_remote: 'Сервер (потрібен вхід)',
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
                change_file_aria: 'Змінити файл, зараз: {{name}}',
                selected_file: 'Вибраний файл: {{name}}',
                back: 'Назад',
                import: 'Імпорт',
                mismatch: {
                    title: 'Ця схема схожа на {{detected}}, але ви вибрали {{selected}}.',
                    description:
                        'Перемкніться на виявлений тип бази даних або поверніться, щоб вибрати інший.',
                    switch: 'Перемкнутися на {{database}}',
                    go_back: 'Назад',
                },
                ambiguous: {
                    title: 'Виберіть вихідну СУБД',
                    multiple_dbms_title: 'Виявлено кілька СУБД',
                    selection_help_percentages:
                        'Відсотки показують індекс відповідності SQL-діалекту для кожної СУБД.',
                    selection_help_recommended:
                        'Зірка позначає рекомендовану СУБД.',
                    selection_help_aria: 'Довідка про відсотки та рекомендацію',
                    confidence_explanation:
                        'Відсотки вказують на індекс відповідності виявленому діалекту SQL для кожної СУБД.',
                    description:
                        'Не вдалося автоматично визначити діалект SQL. Підтвердьте, з якої СУБД походить ця схема.',
                    choose_source: 'Вибрати вихідну СУБД',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% впевненості, автоматичне визначення)',
                    recommended_tooltip: 'Рекомендована СУБД',
                    recommended_aria: '{{database}}, рекомендована СУБД',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'Невідповідність СУБД',
                        mismatch_description:
                            'Файл вказує на {{detected}}, але ви обрали {{selected}}.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'Виберіть варіант, який буде застосовано для цього імпорту.',
                        selection_help_percentages:
                            'Відсотки показують індекс відповідності для кожної СУБД.',
                        selection_help_recommended:
                            'Зірка позначає СУБД, зазначену у файлі.',
                        selection_help_aria:
                            'Довідка про відсотки та рекомендацію',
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
                    dialect: 'Виявлено {{database}}',
                    dbml: 'Виявлено DBML',
                    metadata_json: 'Виявлено метадані JSON',
                    diagram_json: 'Виявлено JSON діаграми',
                    invalid_diagram_json: 'Недійсний JSON діаграми',
                    sql_ambiguous_title: 'Виявлено SQL',
                    sql_ambiguous_description:
                        'СУБД не вдалося визначити автоматично.',
                    clickhouse_unsupported: 'Виявлено SQL ClickHouse',
                    unsupported: 'Непідтримуваний формат',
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
                    analyzing_project: 'Аналіз архіву проєкту…',
                    detected: 'Виявлено проєкт {{framework}}',
                    migrations_found_one: 'Знайдено {{count}} міграцію',
                    migrations_found_other: 'Знайдено {{count}} міграцій',
                    schema_files_found_one: 'Знайдено {{count}} файл схеми',
                    schema_files_found_other: 'Знайдено {{count}} файлів схеми',
                    model_snapshots_found_one:
                        'Знайдено {{count}} знімок моделі',
                    model_snapshots_found_other:
                        'Знайдено {{count}} знімків моделі',
                    sql_migrations_found_one: 'Знайдено {{count}} SQL-міграцію',
                    sql_migrations_found_other:
                        'Знайдено {{count}} SQL-міграцій',
                    migrations_button_one: 'Знайдено {{count}} міграцію',
                    migrations_button_other: 'Знайдено {{count}} міграцій',
                    schema_files_button_one: 'Знайдено {{count}} файл схеми',
                    schema_files_button_other:
                        'Знайдено {{count}} файлів схеми',
                    model_snapshots_button_one:
                        'Знайдено {{count}} знімок моделі',
                    model_snapshots_button_other:
                        'Знайдено {{count}} знімків моделі',
                    sql_migrations_button_one:
                        'Знайдено {{count}} SQL-міграцію',
                    sql_migrations_button_other:
                        'Знайдено {{count}} SQL-міграцій',
                    multiple_projects_title: 'Виявлено кілька схем баз даних',
                    multiple_projects_description:
                        'Цей архів містить більше одного підтримуваного проєкту бази даних. Виберіть, який імпортувати.',
                    multiple_database_groups_title:
                        'Виявлено кілька схем бази даних',
                    multiple_database_groups_description:
                        'Цей проєкт містить кілька схем бази даних. Виберіть, яку імпортувати.',
                    choose_database_group: 'Виберіть схему бази даних',
                    group_recommended_aria: 'Рекомендовано {{label}}',
                    group_recommended_tooltip: 'Рекомендована схема',
                    choose_project: 'Виберіть проєкт',
                    unsupported_project: 'Непідтримуваний архів проєкту',
                    unsupported_project_description:
                        'У цьому архіві не знайдено підтримуваний проєкт Laravel, Prisma, Drizzle, Rails, Entity Framework Core або Django.',
                    project_root: 'Корінь проєкту: {{path}}',
                    sign_in_to_import_framework:
                        'Увійдіть, щоб імпортувати проєкти {{framework}}, коли імпорт стане доступним.',
                    remote_processing_notice:
                        'Коли імпорт стане доступним, оброблятимуться лише файли, пов’язані зі схемою.',
                    remote_processing_scope:
                        'Повний архів і непов’язаний вихідний код ніколи не завантажуються.',
                    remote_processing_security:
                        'Аналіз статичний і не виконує завантажений код.',
                },
                errors: {
                    unreadable_file: 'Не вдалося прочитати вибраний файл.',
                    malformed_json: 'Не вдалося розібрати вміст JSON.',
                    unsupported:
                        'Цей формат не підтримується для імпорту схеми.',
                    diagram_json:
                        'JSON діаграми можна імпортувати через опцію файлу діаграми.',
                    clickhouse_unsupported:
                        'Імпорт SQL DDL не підтримується для ClickHouse. Використайте DBML або імпортуйте з наявної бази даних.',
                    file_too_large: 'Вибраний файл більший за 5 МБ.',
                    archive_too_large:
                        'Вибраний архів проєкту більший за 50 МБ.',
                    archive_invalid:
                        'Вибраний файл не є дійсним архівом проєкту.',
                    unsupported_file_extension:
                        'Підтримуються лише файли .sql, .dbml, .json та архіви проєктів .zip.',
                    import_failed:
                        'Не вдалося імпортувати схему. Перевірте вміст і спробуйте знову.',
                    invalid_diagram_json:
                        'JSON діаграми недійсний. Перевірте файл і повторіть спробу.',
                    invalid_diagram_json_hint:
                        'Перевірте файл і повторіть спробу.',
                    project_import: {
                        unauthenticated:
                            'Увійдіть, щоб імпортувати цей фреймворк проєкту.',
                        parser_unavailable:
                            'Цей фреймворк проєкту зараз не можна імпортувати. Спробуйте пізніше.',
                        unsafe_path:
                            'Шлях до файлу в цьому пакеті проєкту не дозволений.',
                        duplicate_path:
                            'У цьому пакеті проєкту є дубльовані шляхи до файлів.',
                        disallowed_file:
                            'Пакет містить файл, не дозволений для обраного фреймворку.',
                        missing_evidence:
                            'У пакеті недостатньо файлів схеми для обраного фреймворку.',
                        bundle_too_many_files:
                            'У пакеті проєкту занадто багато файлів.',
                        bundle_file_too_large:
                            'Один із файлів пакета проєкту занадто великий.',
                        bundle_total_too_large:
                            'Пакет проєкту загалом занадто великий.',
                        parse_failed:
                            'Не вдалося розібрати схему проєкту. Перевірте архів і спробуйте знову.',
                        network_failure:
                            'Не вдалося виконати запит імпорту проєкту. Перевірте з’єднання і спробуйте знову.',
                        remote_failure:
                            'Сервіс імпорту проєкту повернув неочікувану помилку. Спробуйте пізніше.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS Інструкції',
                    title: 'Інструкції',
                    step_1: 'Перейдіть до Інструменти > Опції > Результати запиту > SQL Сервер.',
                    step_2: 'Якщо ви використовуєте «Results to Grid», змініть максимальну кількість символів, отриманих для даних, що не є XML (встановіть на 9999999).',
                },
            },

            cancel: 'Скасувати',
            back: 'Назад',
            empty_diagram: 'Порожня база даних',
            continue: 'Продовжити',
            import: 'Імпорт',
        },

        share_diagram_dialog: {
            title: 'Поділитися діаграмою',
            description:
                'Запросіть учасників із правами редактора або переглядача. У них уже має бути обліковий запис FoxalDB.',
            share_button: 'Поділитися',
            empty_members: 'Поки що немає учасників.',
            remove: 'Видалити',
            roles: {
                owner: 'Власник',
                editor: 'Редактор',
                viewer: 'Глядач',
            },
            add_member: {
                title: 'Додати учасника',
                email_label: 'Ел. пошта',
                email_placeholder: 'Адреса ел. пошти',
                add: 'Додати',
                adding: 'Додавання…',
                cancel: 'Скасувати',
                success: 'Доступ оновлено.',
                helper: 'Якщо в людини вже є обліковий запис FoxalDB, доступ відкривається одразу. Інакше ми створимо запрошення на цю адресу. Ролі змінюються на панелі доступу.',
            },
            invitations: {
                heading: 'Очікувані запрошення',
                pending: 'Очікує',
                expired: 'Прострочено',
                expires: 'Діє до {{date}}',
                resend: 'Надіслати знову',
                resending: 'Надсилання…',
                renewed: 'Запрошення оновлено.',
                revoke: 'Відкликати запрошення',
                role_failed: 'Не вдалося змінити роль запрошення.',
                resend_failed: 'Не вдалося оновити запрошення.',
                resend_limited:
                    'Зачекайте, перш ніж надсилати це запрошення знову.',
                revoke_failed: 'Не вдалося відкликати запрошення.',
                load_failed: 'Не вдалося завантажити запрошення.',
            },
            errors: {
                load_failed: 'Не вдалося завантажити учасників.',
                add_failed: 'Не вдалося додати учасника.',
                role_failed: 'Не вдалося змінити роль учасника.',
                remove_failed: 'Не вдалося вилучити учасника.',
            },
        },

        diagram_invitation: {
            title: 'Запрошення до діаграми',
            loading: 'Завантаження запрошення…',
            invited_by: 'Запросив',
            diagram: 'Діаграма',
            role: 'Роль',
            sent_to: 'Надіслано',
            expires: 'Діє до',
            create_account: 'Створити обліковий запис',
            sign_in: 'Увійти',
            back: 'Назад',
            wrong_account:
                'Це запрошення надіслано на {{invitedEmail}}. Ви ввійшли як {{currentEmail}}.',
            switch_account: 'Вийти і змінити обліковий запис',
            accept: 'Прийняти запрошення',
            accepting: 'Прийняття…',
            accepted: 'Це запрошення вже прийнято.',
            open_diagram: 'Відкрити діаграму',
            expired: 'Термін цього запрошення минув.',
            revoked: 'Це запрошення відкликано.',
            invalid: 'Це посилання запрошення недійсне.',
            retry: 'Спробувати знову',
            generic_error: 'Щось пішло не так. Спробуйте ще раз.',
        },

        diagram_role: {
            owner: 'Власник',
            editor: 'Редактор',
            viewer: 'Глядач',
        },

        editor_role: {
            view_only: 'Лише перегляд',
        },

        open_diagram_dialog: {
            title: 'Відкрити діаграму',
            description: 'Виберіть діаграму для відкриття зі списку нижче.',
            tabs: {
                device: 'На цьому пристрої',
                online: 'Онлайн',
            },
            local_storage_indicator: {
                description: 'Ця діаграма зберігається лише в цьому браузері.',
            },
            empty: {
                device: 'Немає діаграм на цьому пристрої.',
                online: 'Немає онлайн-діаграм.',
                online_role_filter: 'Немає онлайн-діаграм для цієї ролі.',
            },
            role_filter: {
                all: 'Усі ролі',
                popover_title: 'Фільтр за роллю',
                filter_button_aria: 'Відкрити фільтр ролей',
                clear: 'Очистити фільтр',
            },
            guest_online_disabled:
                'Увійдіть, щоб отримати доступ до ваших онлайн-діаграм.',
            table_columns: {
                database: 'СУБД',
                name: 'Діаграма',
                role: 'Роль',
                created_at: 'Створено',
                last_modified: 'Змінено',
                tables_count: 'Таблиці',
                actions: 'Дії',
            },
            cancel: 'Скасувати',
            open: 'Відкрити',
            new_diagram: 'Нова діаграма',
            put_online: {
                label: 'Опублікувати онлайн',
                copy: 'Копіювати',
                move: 'Перемістити',
                sign_in_required:
                    'Увійдіть, щоб опублікувати цю діаграму онлайн',
            },
            errors: {
                put_online_failed: 'Не вдалося опублікувати діаграму онлайн.',
                duplicate_failed: 'Не вдалося дублювати діаграму.',
                copy_to_device_failed:
                    'Не вдалося скопіювати діаграму на цей пристрій.',
            },
            diagram_actions: {
                open: 'Відкрити',
                duplicate: 'Дублювати',
                copy_to_device: 'Копіювати на цей пристрій',
                delete: 'Видалити',
            },
        },

        export_wizard: {
            filter: {
                back: 'Назад',
                mode: {
                    none: 'Без фільтра',
                    current: 'Поточний фільтр',
                    custom: 'Власний фільтр',
                    saved: 'Збережений фільтр',
                },
                trigger: {
                    none: 'Фільтр експорту',
                    current: 'Поточний фільтр редактора',
                    custom: 'Власний фільтр експорту',
                    saved: 'Збережений фільтр: {{name}}',
                    saved_missing: 'Збережений фільтр недоступний',
                },
                custom: {
                    use_draft: 'Використати цей власний фільтр',
                },
                saved: {
                    search_placeholder: 'Пошук фільтрів…',
                    search_aria: 'Пошук збережених фільтрів',
                    empty: 'Збережених фільтрів ще немає.',
                    invalid:
                        'Цей збережений фільтр недійсний для цієї діаграми.',
                },
                block: {
                    custom_inactive:
                        'Додайте повну умову або виберіть інший режим фільтра.',
                    current_inactive:
                        'Фільтр редактора порожній. Виберіть інший фільтр експорту.',
                    saved_missing: 'Цей збережений фільтр більше недоступний.',
                    saved_invalid:
                        'Цей збережений фільтр не можна застосувати.',
                    too_complex: 'Цей фільтр занадто складний для експорту.',
                    invalid_references:
                        'Цей фільтр посилається на відсутні елементи діаграми.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} обмеження CHECK виключено з цього експорту',
                    trigger_aria_few:
                        '{{count}} обмеження CHECK виключено з цього експорту',
                    trigger_aria_many:
                        '{{count}} обмежень CHECK виключено з цього експорту',
                    trigger_aria_other:
                        '{{count}} обмежень CHECK виключено з цього експорту',
                },
                tooltip: {
                    title_one: '{{count}} обмеження CHECK виключено',
                    title_few: '{{count}} обмеження CHECK виключено',
                    title_many: '{{count}} обмежень CHECK виключено',
                    title_other: '{{count}} обмежень CHECK виключено',
                    excluded_field_one:
                        'Це обмеження використовує поле, виключене фільтром.',
                    excluded_field_few:
                        'Ці обмеження використовують поля, виключені фільтром.',
                    excluded_field_many:
                        'Ці обмеження використовують поля, виключені фільтром.',
                    excluded_field_other:
                        'Ці обмеження використовують поля, виключені фільтром.',
                    unverified_one:
                        'Не вдалося надійно визначити поля, які використовує це обмеження.',
                    unverified_few:
                        'Не вдалося надійно визначити поля, які використовують ці обмеження.',
                    unverified_many:
                        'Не вдалося надійно визначити поля, які використовують ці обмеження.',
                    unverified_other:
                        'Не вдалося надійно визначити поля, які використовують ці обмеження.',
                    invalid_expression_one:
                        'Не вдалося перевірити це обмеження.',
                    invalid_expression_few:
                        'Не вдалося перевірити ці обмеження.',
                    invalid_expression_many:
                        'Не вдалося перевірити ці обмеження.',
                    invalid_expression_other:
                        'Не вдалося перевірити ці обмеження.',
                    local_policy:
                        'Аналіз CHECK недоступний для локальних діаграм при частковому експорті таблиць.',
                    service_unavailable:
                        'Служба аналізу тимчасово недоступна. Неперевірені обмеження виключено з обережності.',
                    unsupported_dialect:
                        'Аналіз CHECK не підтримується для цього діалекту СУБД.',
                    resource_limit:
                        'Діаграма занадто велика для аналізу. Неперевірені обмеження виключено.',
                    show_details: 'Натисніть, щоб переглянути деталі.',
                },
                popover: {
                    title_one: 'Виключене обмеження CHECK ({{count}})',
                    title_few: 'Виключені обмеження CHECK ({{count}})',
                    title_many: 'Виключені обмеження CHECK ({{count}})',
                    title_other: 'Виключені обмеження CHECK ({{count}})',
                    close_aria: 'Закрити деталі виключень CHECK',
                },
                detail: {
                    excluded_field_one: 'Поле, виключене фільтром: {{field}}',
                    excluded_fields_other:
                        'Поля, виключені фільтром: {{fields}}',
                    excluded_field_unknown:
                        'Це обмеження використовує поля, виключені фільтром.',
                    unverified:
                        'Не вдалося визначити залежності цього обмеження.',
                    invalid_expression: 'Не вдалося перевірити це обмеження.',
                    unsupported_dialect:
                        'Аналіз CHECK не підтримується для цього діалекту СУБД.',
                    analysis_unavailable:
                        'Не вдалося перевірити це обмеження для цього експорту.',
                    resource_limit:
                        'Не вдалося проаналізувати обмеження, оскільки діаграма перевищила ліміти аналізу.',
                },
            },
            title: 'Експорт',
            description: 'Виберіть формат для експорту діаграми.',
            back: 'Назад',
            export: 'Експортувати',
            generated_files: {
                close_preview: 'Закрити попередній перегляд',
                close_preview_aria: 'Закрити попередній перегляд файлу',
            },
            sql: {
                target_step: {
                    title: 'Експорт SQL',
                    description:
                        'Оберіть цільову СУБД для вашої діаграми {{database}}.',
                    source_label: 'Вихідна СУБД: {{database}}',
                    same_dialect_description: 'Експорт як DDL {{database}}',
                    cross_dialect_description:
                        'Перетворити з {{source}} на {{target}}',
                },
                unsupported_source: {
                    title: 'Експорт SQL недоступний для {{database}}',
                    description:
                        'Детермінований експорт SQL не підтримується для цього типу СУБД у FoxalDB.',
                },
                preview_step: {
                    title: 'Попередній перегляд SQL',
                    description:
                        'Перегляньте згенерований скрипт {{database}}.',
                    target_label: 'Ціль: {{database}}',
                    generating: 'Генерація SQL {{database}}...',
                    download: 'Завантажити SQL',
                    error: 'Не вдалося згенерувати SQL. Спробуйте ще раз.',
                    empty: 'Для поточної діаграми SQL не було згенеровано.',
                },
            },
            sections: {
                database: 'База даних',
                framework: 'Фреймворк',
                portable: 'Схема',
                visual: 'Візуальний',
            },
            targets: {
                unsupported_framework:
                    'Експорт {{framework}} несумісний із СУБД діаграми',
                sql: {
                    title: 'SQL',
                    description: 'DDL-скрипт бази даних для поточної діаграми',
                    description_generic: 'DDL-скрипт бази даних',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Портативний файл схеми DBML',
                    coming_soon:
                        'Експорт файлу незабаром. Переглядайте та копіюйте DBML на бічній панелі.',
                },
                framework: {
                    coming_soon: 'Заплановано для майбутнього етапу експорту.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Портативний файл діаграми FoxalDB',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'ZIP-архів міграцій Laravel',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Експорт схеми Prisma',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Експорт Entity Framework Core',
                },
                rails: {
                    title: 'Rails',
                    description: 'Експорт схеми Ruby on Rails',
                },
                django: {
                    title: 'Django',
                    description:
                        'Експорт застосунку Django 6.1 для прямої інтеграції',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Експорт пакета схеми Drizzle 0.45',
                },
                png: {
                    title: 'PNG',
                    description: 'Растрове зображення',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Растрове зображення',
                },
                svg: {
                    title: 'SVG',
                    description: 'SVG-знімок діаграми',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Перегляньте згенеровану схему DBML.',
                    generating: 'Генерація DBML...',
                    download: 'Завантажити DBML',
                    error: 'Не вдалося згенерувати DBML. Спробуйте ще раз.',
                    empty: 'Для поточної діаграми DBML не було згенеровано.',
                },
            },
            json: {
                download_step: {
                    description: 'Експортуйте портативну копію цієї діаграми.',
                    explanation:
                        'Експортується повна діаграма. Імпорт цього файлу створює нову діаграму і не перезаписує поточну.',
                    filename_label: 'Ім’я файлу: {{filename}}',
                    download: 'Завантажити JSON',
                    loading: 'Завантаження попереднього перегляду JSON...',
                    empty: 'Жодна таблиця чи подання не відповідає поточному фільтру експорту.',
                },
            },
            visual: {
                preview: {
                    title: 'Попередній перегляд',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Жодна таблиця чи подання не відповідає поточному фільтру експорту.',
                },
                options_step: {
                    description:
                        'Виберіть, як експортувати це зображення {{format}}.',
                    explanation:
                        'Експортуйте відфільтроване зображення діаграми з живим попереднім переглядом.',
                    show_views: 'Показувати подання',
                    show_views_description:
                        'Включати подання бази даних, що проходять фільтр експорту.',
                    show_areas: 'Показувати області',
                    show_areas_description:
                        'Малювати рамки областей навколо згрупованих таблиць. Приховування областей не переміщує таблиці.',
                    show_notes: 'Показувати нотатки',
                    show_notes_description:
                        'Включати нотатки діаграми на експортованому зображенні.',

                    filename_label: 'Ім’я файлу: {{filename}}',
                    extent_label: 'Область експорту',
                    extent_diagram: 'Повна діаграма',
                    extent_diagram_description:
                        'Включити всю поточно відображену діаграму, зокрема таблиці поза поточним виглядом.',
                    extent_viewport: 'Поточний вигляд',
                    extent_viewport_description:
                        'Експортувати лише те, що зараз видно на полотні.',
                    scale_label: 'Масштаб',
                    scale_description:
                        'Множить роздільну здатність експорту.\n2x подвоює ширину та висоту в пікселях.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Додати фоновий візерунок',
                    pattern_description:
                        'Додати легкий сітковий візерунок на фон.',
                    transparent: 'Прозорий фон',
                    transparent_description:
                        'Експортувати PNG без суцільного кольору тла.',
                    svg_limitation:
                        'Цей SVG — знімок діаграми для браузера,\nа не повністю редагований векторний файл.',
                    svg_limitation_aria: 'Про обмеження експорту SVG',
                    export: 'Експортувати',
                    generating: 'Створення зображення...',
                    error: 'Не вдалося експортувати зображення. Спробуйте ще раз.',
                    error_canvas:
                        'Не вдалося знайти полотно діаграми для експорту.',
                    error_too_large:
                        'Ця діаграма завелика для експорту в {{scale}}. Зменште масштаб або експортуйте поточний вигляд.',
                    error_empty: 'На полотні немає що експортувати.',
                },
            },
            prisma: {
                unsupported_database:
                    'Експорт Prisma недоступний для поточного типу бази даних.',
                version_step: {
                    title: 'Версія Prisma',
                    description:
                        'Виберіть основну версію Prisma для експорту schema.prisma.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Рекомендовано',
                    prisma_6: 'Prisma 6',
                    continue: 'Продовжити',
                },
                preview_step: {
                    description: 'Перегляньте згенеровану схему Prisma.',
                    generating: 'Генерація схеми Prisma...',
                    download: 'Завантажити schema.prisma',
                    generation_error:
                        'Не вдалося згенерувати схему Prisma. Спробуйте ще раз.',
                    empty: 'Для поточної діаграми не згенеровано схему Prisma.',
                    limitations: 'Обмеження',
                    errors: {
                        unsupported_database:
                            'Експорт Prisma не підтримується для цього типу бази даних.',
                        empty_diagram:
                            'Діаграма не містить таблиць для експорту.',
                        invalid_primary_key:
                            'Таблиця має недійсну конфігурацію первинного ключа.',
                        unsupported_structural_field:
                            'Первинний або зовнішній ключ використовує непідтримуваний тип поля.',
                        invalid_enum:
                            'Не вдалося експортувати визначення enum.',
                    },
                    notes: {
                        view_skipped:
                            'Представлення бази даних не експортуються до схем Prisma.',
                        schema_namespace_unsupported:
                            'Схеми/простори імен таблиць не зіставляються в цьому експорті.',
                        unsupported_field_omitted:
                            'Деякі непідтримувані поля було пропущено.',
                        unsupported_default_omitted:
                            'Деякі непідтримувані значення за замовчуванням було пропущено.',
                        unsupported_index_omitted:
                            'Деякі індекси було пропущено.',
                        relation_skipped: 'Не вдалося експортувати зв’язок.',
                        relation_degraded:
                            'Зв’язок експортовано зі зниженою точністю.',
                        composite_fk_unsupported:
                            'Складні зовнішні ключі не підтримуються.',
                        many_to_many_label_only:
                            'Зв’язки багато-до-багатьох без з’єднувальної таблиці експортуються лише як мітка.',
                        set_null_omitted:
                            'ON DELETE SET NULL пропущено, де не підтримується.',
                        enum_skipped: 'Не вдалося експортувати enum.',
                        composite_type_skipped:
                            'Не вдалося експортувати складний тип.',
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
                    'Експорт EF Core недоступний для поточного типу бази даних.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'Про цей експорт EF Core',
                    export_info:
                        'Цей експорт створює проєкт моделі EF Core 10 (.NET 10).\nМіграції не включені.\nСтворіть їх локально за допомогою CLI EF Core з експортованого проєкту.',
                    explanation:
                        'Експортуйте модельний проєкт EF Core 10 (.NET 10). Постачальника бази даних визначено з поточної діаграми. Міграції не генеруються; ви можете створити їх локально з експортованого проєкту.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Постачальник: {{provider}}',
                    migrations_not_generated:
                        'Цей експорт не містить міграцій. Використайте згенерований проєкт, щоб створити міграції локально за допомогою CLI EF Core.',
                    namespace: 'Простір імен',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Кореневий простір імен C# для згенерованого проєкту.\nЗалиште порожнім, щоб сервер обрав його з назви діаграми.',
                    namespace_help_aria: 'Довідка щодо простору імен',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'Ім’я класу DbContext.\nЗалиште порожнім, щоб використати AppDbContext.',
                    db_context_help_aria: 'Довідка щодо DbContext',
                    export: 'Експортувати',
                    generating: 'Генерування проєкту EF Core…',
                    error_rate_limited:
                        'Забагато запитів на експорт. Зачекайте трохи й спробуйте знову.',
                    error_unexpected:
                        'Не вдалося експортувати проєкт EF Core. Спробуйте ще раз.',
                    error_semantic: 'Не вдалося згенерувати проєкт EF Core.',
                    error_unauthenticated:
                        'Щоб експортувати проєкти EF Core, потрібно увійти в обліковий запис.',

                    errors: {
                        empty_diagram:
                            'Діаграма не містить таблиць для експорту.',
                    },
                },
                result_step: {
                    description: 'Перегляньте згенерований проєкт EF Core.',
                    success: 'Проєкт EF Core згенеровано.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Постачальник: {{provider}}',
                    generated_files: 'Згенеровані файли ({{count}})',
                    notes: 'Примітки',
                    download_zip: 'Завантажити ZIP',
                    error_unsafe_path:
                        'Експорт містить небезпечний шлях до файлу, тому його не завантажено.',
                    error_empty_files: 'Експорт не містив жодного файлу.',
                },
            },
            rails: {
                unsupported_database:
                    'Експорт Rails недоступний для поточного типу бази даних.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'Про цей експорт Rails',
                    export_info:
                        'Цей експорт — поточна базова схема для Rails 8.1, а не відновлена історія міграцій. Застосуйте його до нового або наявного застосунку Rails згідно зі згенерованим README.',
                    explanation:
                        'Цей експорт — поточна базова схема для Rails 8.1, а не відновлена історія міграцій. Застосуйте його до нового або наявного застосунку Rails згідно зі згенерованим README.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Провайдер: {{provider}}',
                    generating: 'Генерується пакет Rails…',
                    success: 'Пакет Rails 8.1 згенеровано.',
                    generated_files: 'Згенеровані файли ({{count}})',
                    notes_heading: 'Примітки',
                    notes: railsExportNoteMessages,
                    download_zip: 'Завантажити ZIP',
                    retry: 'Повторити',
                    error_semantic: 'Не вдалося згенерувати пакет Rails.',
                    error_unauthenticated:
                        'Щоб експортувати пакети Rails, потрібно увійти.',
                    error_invalid_request:
                        'Не вдалося експортувати діаграму. Вона може бути недійсною або завеликою.',
                    error_rate_limited:
                        'Забагато запитів на експорт. Зачекайте хвилину й спробуйте ще раз.',
                    error_unexpected:
                        'Не вдалося експортувати пакет Rails. Спробуйте ще раз.',
                    error_unsafe_path:
                        'Експорт містить небезпечний шлях до файлу, тому його не завантажено.',
                    error_empty_files: 'Експорт не містив жодного файлу.',
                    error_invalid_package:
                        'Згенерований пакет недійсний, тому його не завантажено.',

                    errors: {
                        empty_diagram:
                            'Діаграма не містить таблиць для експорту.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Експорт Django наразі підтримує PostgreSQL, MySQL, MariaDB і SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'Про цей експорт Django',
                    export_info:
                        'Цей експорт — застосунок Django для прямої інтеграції (`foxaldb_models`). 0001_initial.py — початкова міграція поточної схеми, а не відновлена історія міграцій Django. Перевірка під час виконання проти Django 6.1.3 охоплює SQLite, PostgreSQL, MySQL і MariaDB.',
                    explanation:
                        'Цей експорт — застосунок Django для прямої інтеграції (`foxaldb_models`). 0001_initial.py — початкова міграція поточної схеми, а не відновлена історія міграцій Django. Перевірка під час виконання проти Django 6.1.3 охоплює SQLite, PostgreSQL, MySQL і MariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Постачальник: {{provider}}',
                    package_type:
                        'Пакет: застосунок Django для прямої інтеграції (`foxaldb_models`)',
                    generating: 'Генерація пакета Django…',
                    success: 'Пакет Django 6.1 згенеровано.',
                    generated_files: 'Згенеровані файли ({{count}})',
                    notes_heading: 'Примітки',
                    warnings_heading: 'Попередження ({{count}})',
                    adaptations_heading_one: 'Технічна адаптація',
                    adaptations_heading_other: 'Технічні адаптації ({{count}})',
                    path_label: 'Шлях: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'Завантажити ZIP',
                    retry: 'Повторити',
                    error_semantic: 'Не вдалося згенерувати пакет Django.',
                    error_unauthenticated:
                        'Щоб експортувати пакети Django, потрібно увійти.',
                    error_invalid_request:
                        'Не вдалося експортувати діаграму. Вона може бути недійсною або занадто великою.',
                    error_rate_limited:
                        'Забагато запитів на експорт. Зачекайте трохи і спробуйте знову.',
                    error_unexpected:
                        'Експорт Django не вдався на сервері. Спробуйте ще раз.',
                    error_network:
                        'Не вдалося зв’язатися із сервером. Перевірте з’єднання і спробуйте ще раз.',
                    error_unsafe_path:
                        'Експорт містить небезпечний шлях до файлу і не було завантажено.',
                    error_empty_files: 'Експорт не містив жодного файлу.',
                    error_invalid_package:
                        'Згенерований пакет недійсний і не було завантажено.',
                    errors: {
                        unsupported_database:
                            'Експорт Django недоступний для цього типу бази даних.',
                        empty_diagram:
                            'На діаграмі немає таблиць для експорту.',
                        unsupported_structural_field:
                            'Поле первинного ключа на «{{path}}» не можна представити в Django.',
                        mysql_catalog_collision:
                            'Каталоги MySQL конфліктують після видалення каталогу для «{{path}}».',
                        mariadb_catalog_collision:
                            'Каталоги MariaDB конфліктують після видалення каталогу для «{{path}}».',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Експорт Drizzle зараз підтримує PostgreSQL, MySQL, MariaDB і SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'Про цей експорт Drizzle',
                    export_info:
                        'Цей експорт — пакет схеми Drizzle. schema.ts є джерелом істини. drizzle.config.ts не містить облікових даних (лише діалект, шлях до схеми та каталог виводу). Історію SQL-міграцій не відновлено. Перевірка drizzle-kit під час виконання охоплює SQLite, PostgreSQL, MySQL і MariaDB.',
                    explanation:
                        'Цей експорт — пакет схеми Drizzle. schema.ts є джерелом істини. drizzle.config.ts не містить облікових даних (лише діалект, шлях до схеми та каталог виводу). Історію SQL-міграцій не відновлено. Перевірка drizzle-kit під час виконання охоплює SQLite, PostgreSQL, MySQL і MariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Постачальник: {{provider}}',
                    package_type:
                        'Пакет: схема Drizzle (schema.ts + drizzle.config.ts)',
                    generating: 'Генерація пакета Drizzle…',
                    success: 'Пакет Drizzle згенеровано.',
                    generated_files: 'Згенеровані файли ({{count}})',
                    notes_heading: 'Примітки',
                    warnings_heading: 'Попередження ({{count}})',
                    adaptations_heading_one: 'Технічна адаптація',
                    adaptations_heading_other: 'Технічні адаптації ({{count}})',
                    path_label: 'Шлях: {{path}}',
                    unknown_note:
                        'Повернуто додаткову примітку експорту, яку не вдалося локалізувати.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'Завантажити ZIP',
                    retry: 'Повторити',
                    error_semantic: 'Не вдалося згенерувати пакет Drizzle.',
                    error_unauthenticated:
                        'Щоб експортувати пакети Drizzle, потрібно увійти.',
                    error_invalid_request:
                        'Не вдалося експортувати діаграму. Вона може бути недійсною або надто великою.',
                    error_rate_limited:
                        'Надто багато запитів на експорт. Зачекайте трохи й спробуйте знову.',
                    error_unexpected:
                        'Експорт Drizzle не вдався на сервері. Спробуйте ще раз.',
                    error_network:
                        'Не вдалося зв’язатися із сервером. Перевірте з’єднання й спробуйте знову.',
                    error_unsafe_path:
                        'Експорт містить небезпечний шлях до файлу і не був завантажений.',
                    error_empty_files: 'Експорт не містив жодного файлу.',
                    error_invalid_package:
                        'Згенерований пакет недійсний і не був завантажений.',
                    errors: {
                        unsupported_database:
                            'Експорт Drizzle недоступний для цього типу бази даних.',
                        empty_diagram:
                            'На діаграмі немає таблиць для експорту.',
                        unsupported_structural_field:
                            'Поле первинного ключа або структурне поле на «{{path}}» не можна зобразити в Drizzle.',
                        mysql_catalog_collision:
                            'Кілька каталогів MySQL містять ту саму фізичну таблицю «{{path}}» і їх не можна безпечно звести в одну схему Drizzle MySQL.',
                        mariadb_catalog_collision:
                            'Кілька каталогів MariaDB містять ту саму фізичну таблицю «{{path}}» і їх не можна безпечно звести в одну схему Drizzle MariaDB.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description: 'Виберіть, як експортувати міграції Laravel.',
                    explanation:
                        'Створіть ZIP-архів файлів міграцій Laravel із поточної діаграми.',
                    filename_label: 'Ім’я файлу: {{filename}}',
                    laravel_version: 'Версія Laravel',
                    version_recommended: 'Рекомендована',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Версія Legacy',
                    legacy_warning_description:
                        'Ця версія Laravel більше не отримує виправлень безпеки. Структура міграцій перевіряється, але їх виконання на цій версії більше не тестується автоматично.',
                    include_indexes: 'Включити індекси таблиць',
                    include_indexes_description:
                        'Експортувати явні визначення індексів.\nУнікальні обмеження на рівні полів завжди включаються.',
                    include_foreign_keys: 'Включити зовнішні ключі',
                    include_foreign_keys_description:
                        'Експортувати окремі файли міграцій для зовнішніх ключів.',
                    export: 'Експортувати',
                    generating: 'Створення міграцій Laravel...',
                    error: 'Не вдалося експортувати міграції Laravel. Спробуйте ще раз.',
                    error_unauthenticated:
                        'Щоб експортувати міграції Laravel, потрібно увійти.',
                    error_forbidden:
                        'У вас немає дозволу експортувати цю діаграму.',
                    error_not_found: 'Цю діаграму не знайдено.',
                    error_empty: 'У цій діаграмі немає таблиць для експорту.',
                    error_invalid:
                        'Не вдалося експортувати діаграму. Перевірте схему й спробуйте знову.',
                    error_network:
                        'Не вдалося з’єднатися із сервером. Перевірте мережу й спробуйте знову.',
                },
            },
        },

        export_dialog: {
            title: 'Експорт',
            description: 'Оберіть формат для експорту діаграми.',
            schema_code_section: 'Схема / Код',
            visual_section: 'Візуал',
            sql: {
                title: 'SQL',
                description: 'DDL-скрипт бази даних для поточної діаграми',
                description_generic: 'DDL-скрипт бази даних',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'Експорт файлу незабаром. Переглядайте та копіюйте DBML на бічній панелі.',
            },
            diagram_json: {
                title: 'Діаграма JSON',
                description: 'Портативний файл діаграми FoxalDB',
            },
            laravel_migrations: {
                title: 'Міграції Laravel',
                description: 'ZIP-архів міграцій Laravel',
            },
            png: {
                title: 'PNG',
                description: 'Растрове зображення',
            },
            jpg: {
                title: 'JPG',
                description: 'Растрове зображення',
            },
            svg: {
                title: 'SVG',
                description: 'Векторне зображення',
            },
        },

        export_sql_dialog: {
            title: 'Експорт SQL',
            description:
                'Експортуйте свою схему діаграми в {{databaseType}} сценарій',
            close: 'Закрити',
            loading: {
                text: 'ШІ створює SQL для {{databaseType}}…',
                description: 'Виберіть систему баз даних для нової діаграми.',
            },
            error: {
                message: 'Помилка створення сценарію SQL. Спробуйте пізніше.',
                description:
                    'Не соромтеся використовувати свій OPENAI_TOKEN, дивіться посібник <0>тут</0>.',
            },
        },

        create_relationship_dialog: {
            title: 'Створити звʼязок',
            primary_table: 'Первинна таблиця',
            primary_field: 'Первинне поле',
            referenced_table: 'Звʼязана таблиця',
            referenced_field: 'Повʼязане поле',
            primary_table_placeholder: 'Виберіть таблицю',
            primary_field_placeholder: 'Виберіть поле',
            referenced_table_placeholder: 'Виберіть таблицю',
            referenced_field_placeholder: 'Виберіть поле',
            no_tables_found: 'Таблиці не знайдено',
            no_fields_found: 'Поля не знайдено',
            create: 'Створити',
            cancel: 'Скасувати',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Ця схема схожа на {{detected}}, але ця діаграма — {{selected}}.',
                    description: 'Імпорт між різними СУБД ще не підтримується.',
                    cancel: 'Скасувати',
                },
                ambiguous: {
                    description:
                        'Не вдалося автоматично визначити діалект SQL. Підтвердьте, як інтерпретувати цю схему для поточної діаграми {{selected}}.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'Виберіть Схему',
            description:
                'Наразі показується кілька схем. Виберіть одну для нової таблиці.',
            cancel: 'Скасувати',
            confirm: 'Підтвердити',
        },

        update_table_schema_dialog: {
            title: 'Змінити схему',
            description: 'Оновити схему таблиці "{{tableName}}"',
            cancel: 'Скасувати',
            confirm: 'Змінити',
        },

        create_table_schema_dialog: {
            title: 'Створити нову схему',
            description:
                'Поки що не існує жодної схеми. Створіть свою першу схему, щоб організувати ваші таблиці.',
            create: 'Створити',
            cancel: 'Скасувати',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Не вдалося відкрити цю діаграму. Перевірте з’єднання та спробуйте ще раз.',
                load_local_failed:
                    'Не вдалося завантажити діаграму на цьому пристрої. Спробуйте ще раз.',
                load_remote_failed:
                    'Не вдалося завантажити ваші онлайн-діаграми. Спробуйте ще раз.',
                session_restore_failed:
                    'Не вдалося відновити сеанс. Спробуйте ще раз.',
            },
            recovery: {
                retry: 'Повторити',
            },
        },
        export_diagram_dialog: {
            title: 'Експорт Діаграми',
            description: 'Оберіть формат експорту:',
            format_json: 'JSON',
            cancel: 'Скасувати',
            export: 'Експортувати',
            error: {
                title: 'Помилка експорут діаграми',
                description: 'Щось пішло не так. Спробуйте ще раз.',
            },
        },
        import_diagram_dialog: {
            title: 'Відновити діаграму',
            description:
                'Завантажте JSON-файл резервної копії діаграми. Створюється нова діаграма; відкриту не замінює і не зливає.',
            cancel: 'Скасувати',
            import: 'Відновити',
            error: {
                title: 'Не вдалося відновити діаграму',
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
            one_to_one: 'Один до Одного',
            one_to_many: 'Один до Багатьох',
            many_to_one: 'Багато до Одного',
            many_to_many: 'Багато до Багатьох',
        },

        canvas_context_menu: {
            new_table: 'Нова таблиця',
            new_view: 'Нове представлення',
            new_relationship: 'Новий звʼязок',
            // TODO: Translate
            new_area: 'Нова область',
            new_note: 'Нова Нотатка',
        },

        table_node_context_menu: {
            edit_table: 'Редагувати таблицю',
            duplicate_table: 'Дублювати таблицю',
            delete_table: 'Видалити таблицю',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'Перемістити в область',
            no_area: 'Без області',
        },

        snap_to_grid_tooltip: 'Вирівнювати за сіткою (Отримуйте {{key}})',

        editing_conflict: {
            one: '{{name}} також редагує це.',
            two: '{{name1}} і {{name2}} також редагують це.',
            many: '{{name}} і ще {{count}} також редагують це.',
            fallback_name: 'Співавтор',
            last_writer_wins:
                'Зміни не заблоковано. Перемагає останнє збережене редагування.',
        },

        tool_tips: {
            double_click_to_edit: 'Подвійне клацання для редагування',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Проєктуйте, візуалізуйте та діліться схемами баз даних.',
                support:
                    'Почніть просто в браузері або увійдіть, щоб зберігати схеми онлайн і працювати разом.',
                guest_note:
                    'Без облікового запису схеми залишаються в цьому браузері.',
                online_diagram: 'Увійдіть, щоб відкрити цю онлайн-схему.',
            },
            dialog: {
                account_title: 'Обліковий запис',
                login_title: 'Увійти до FoxalDB',
                register_title: 'Створити обліковий запис FoxalDB',
                account_description: 'Керуйте поточною сесією.',
                login_description:
                    'Увійдіть, щоб зберігати більше діаграм і синхронізувати їх.',
                register_description:
                    'Створіть обліковий запис, щоб зберігати більше діаграм.',
                checking_session: 'Перевірка сесії...',
                continue_without_account: 'Продовжити без облікового запису',
                back: 'Назад',
            },
            login: {
                title: 'Вхід',
                email_label: 'Електронна пошта',
                password_label: 'Пароль',
                submit: 'Увійти',
                submitting: 'Вхід...',
                switch_to_register: 'Реєстрація',
                forgot_password: 'Забули пароль?',
                no_account: 'Немає облікового запису?',
            },
            password_visibility: {
                show: 'Показати пароль',
                hide: 'Сховати пароль',
            },
            register: {
                title: 'Реєстрація',
                first_name_label: "Ім'я",
                last_name_label: 'Прізвище',
                email_label: 'Електронна пошта',
                password_label: 'Пароль',
                password_confirmation_label: 'Підтвердіть пароль',
                submit: 'Створити обліковий запис',
                submitting: 'Створення облікового запису...',
                switch_to_login: 'Увійти',
                already_have_account: 'Вже є обліковий запис?',
                accept_terms:
                    'Я приймаю <terms>Умови використання</terms> і підтверджую, що ознайомився з <privacy>Політикою конфіденційності</privacy>.',
                accept_terms_required:
                    'Прийміть Умови використання, щоб створити обліковий запис.',
            },
            account: {
                signed_in_as: 'Ви увійшли як',
                logout: 'Вийти',
                back_to_editor: 'Назад до редактора',
            },
            settings: {
                title: 'Налаштування користувача',
                description: 'Оновіть свою особисту інформацію та пароль.',
                change_password_heading: 'Змінити пароль',
                current_password_label: 'Поточний пароль',
                new_password_label: 'Новий пароль',
                password_confirmation_label: 'Підтвердіть новий пароль',
                first_name_label: "Ім'я",
                last_name_label: 'Прізвище',
                email_label: 'Електронна пошта',
                email_change_password_hint:
                    'Щоб змінити адресу електронної пошти, введіть поточний пароль. Нову адресу потрібно підтвердити.',
                email_change_success_description:
                    'Адресу електронної пошти оновлено. Підтвердьте нову адресу, перш ніж користуватися функціями, для яких потрібна підтверджена пошта.',
                submit: 'Зберегти',
                submitting: 'Збереження...',
                success_title: 'Профіль оновлено',
                success_description: 'Ваш профіль збережено.',
                diagram_creation: {
                    heading: 'Нові діаграми',
                    description:
                        'Під час створення діаграми в обліковому записі FoxalDB може використовувати місце збереження за замовчуванням або питати щоразу.',
                    ask_each_time: 'Питати щоразу',
                    prefer_device: 'За замовчуванням: цей пристрій (браузер)',
                    prefer_online:
                        'За замовчуванням: мій обліковий запис FoxalDB (онлайн)',
                    saving: 'Збереження налаштування…',
                    reset_success_title: 'Налаштування оновлено',
                    reset_success_description:
                        'Наступного разу під час створення діаграми буде запитано, куди зберігати.',
                    save_error_title: 'Не вдалося зберегти налаштування',
                    save_error_description:
                        'Не вдалося оновити налаштування. Спробуйте ще раз.',
                },
                danger_zone: {
                    title: 'Небезпечна зона',
                    description:
                        'Доступ вимикається одразу. Онлайн-дані облікового запису можна відновити протягом 90 днів. Після цього їх буде видалено назавжди.',
                    device_warning:
                        'Діаграми, збережені лише на цьому пристрої, не видаляються, коли ви закриваєте обліковий запис FoxalDB.',
                    delete_account: 'Видалити обліковий запис',
                    confirm_title: 'Видалити обліковий запис',
                    confirm_description:
                        'Доступ припиняється одразу. Ви можете відновити цей обліковий запис і відповідні онлайн-діаграми протягом 90 днів. Після цього обліковий запис буде видалено назавжди. Діаграми, збережені лише на цьому пристрої, залишаються в цьому браузері.',
                    current_password_label: 'Поточний пароль',
                    current_password_invalid: 'Поточний пароль неправильний.',
                    submit: 'Видалити обліковий запис',
                    submitting: 'Видалення облікового запису...',
                    failure:
                        'Не вдалося видалити обліковий запис. Спробуйте ще раз.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Ця адреса пов’язана з нещодавно видаленим обліковим записом.',
                recoverable_until:
                    'Цей обліковий запис можна відновити до {{date}}.',
                restore_action: 'Відновити мій обліковий запис',
                requesting: 'Надсилання...',
                instructions_sent:
                    'Якщо цей обліковий запис можна відновити, ми надіслали інструкції на цю адресу електронної пошти.',
                unavailable:
                    'Цю адресу не можна використати для створення облікового запису.',
                request_error:
                    'Не вдалося надіслати інструкції з відновлення. Спробуйте ще раз.',
                page_title: 'FoxalDB — Відновити обліковий запис',
                confirm_title: 'Відновити обліковий запис',
                confirm_description:
                    'Відновлення знову активує обліковий запис і повертає відповідні онлайн-діаграми. Після цього потрібно буде увійти.',
                restoring: 'Відновлення...',
                restored_title: 'Ваш обліковий запис відновлено.',
                restored_description:
                    'Увійдіть із наявним паролем, щоб продовжити.',
                sign_in: 'Увійти',
                invalid_title:
                    'Це посилання для відновлення недійсне або прострочене.',
                invalid_description:
                    'Запросіть новий лист для відновлення на сторінці реєстрації.',
            },
            nav: {
                sign_in: 'Увійти',
                logout: 'Вийти',
                loading: '...',
                user_menu: 'Обліковий запис',
                settings: 'Налаштування',
                change_language: 'Мова',
            },
            pages: {
                login_title: 'FoxalDB — Вхід',
                register_title: 'FoxalDB — Реєстрація',
                checking_session: 'Перевірка сесії…',
            },
            verify: {
                page_title: 'FoxalDB — Підтвердження пошти',
                title: 'Підтвердьте пошту',
                description:
                    'Підтвердьте адресу пошти, перш ніж користуватися онлайн-можливостями FoxalDB. Ви залишаєтесь у системі, щоб надіслати лист знову або вийти.',
                email_label: 'Пошта',
                resend: 'Надіслати лист знову',
                sending: 'Надсилання…',
                sent: 'Лист для підтвердження надіслано.',
                resend_failure: 'Не вдалося надіслати лист. Спробуйте ще раз.',
                cooldown: 'Повторне надсилання через {{seconds}} с.',
                verified_title: 'Пошту підтверджено',
                verified_description:
                    'Адресу підтверджено. Можна користуватися онлайн-можливостями FoxalDB.',
                verified_continue: 'Продовжити',
                invalid_title: 'Посилання підтвердження недійсне',
                invalid_description:
                    'Посилання недійсне або прострочене. Запитайте новий лист, якщо ви ще в системі.',
                sign_in: 'Увійти',
                logout: 'Вийти',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Забули пароль',
                    title: 'Забули пароль?',
                    description:
                        'Введіть email облікового запису FoxalDB. Якщо обліковий запис існує, ми надішлемо посилання для скидання.',
                    email_label: 'Email',
                    send: 'Надіслати посилання',
                    sending: 'Надсилання…',
                    sent: 'Якщо для цього email є обліковий запис, посилання для скидання надіслано.',
                    back_to_sign_in: 'Повернутися до входу',
                },
                reset: {
                    page_title: 'FoxalDB — Скидання пароля',
                    title: 'Скиньте пароль',
                    email_label: 'Email',
                    password_label: 'Новий пароль',
                    password_confirmation_label: 'Підтвердьте новий пароль',
                    submit: 'Скинути пароль',
                    submitting: 'Скидання…',
                    success_title: 'Пароль оновлено',
                    success_description:
                        'Пароль скинуто. Увійдіть з новим паролем.',
                    invalid_title: 'Посилання недійсне',
                    invalid_description:
                        'Посилання для скидання недійсне або прострочене. Запитайте нове, щоб продовжити.',
                    sign_in: 'Увійти',
                },
                errors: {
                    rate_limit: 'Забагато запитів. Зачекайте та повторіть.',
                    server: 'Не вдалося виконати запит. Спробуйте знову.',
                },
            },
            errors: {
                first_name_required: "Ім'я є обов'язковим.",
                last_name_required: "Прізвище є обов'язковим.",
                generic: 'Щось пішло не так.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Стиль посилань',
                inline: 'Вбудовані ref',
                standard: 'Стандартні ref',
                show_inline: 'Показати вбудовані ref',
                show_standard: 'Показати стандартні ref',
                hint: 'Виберіть, як записуються зв’язки в експортованому DBML.',
            },
        },

        merge_wizard: {
            title: 'Об’єднати',
            description: 'Джерело для порівняння',
            source_label: 'Джерело',
            source_hint: 'Формат визначається автоматично.',
            choose_file: 'Імпортувати файл',
            change_file_aria: 'Вибраний файл: {{name}}. Вибрати інший.',
            analyzing: 'Визначення джерела…',
            detection: {
                unsupported_description:
                    'Цей формат не підтримується для злиття.',
            },
            compare: 'Порівняти',
            comparing: 'Порівняння…',
            cancel: 'Скасувати',
            applying: 'Застосування…',
            applied: 'Об’єднання застосовано',
            unavailable: 'Об’єднання доступне для збережених діаграм.',
            include_deletions: {
                label: 'Пропонувати видалення',
                description:
                    'Пропонувати прибрати з діаграми елементи, яких немає в порівнюваному джерелі.',
                warning:
                    'Неповне джерело може запропонувати видалити елементи, яких у ньому немає.',
                warning_info_aria:
                    'Інформація про видалення з неповного джерела',
            },
            errors: {
                unable_to_detect: 'Не вдалося розпізнати це джерело.',
                unsupported_source: 'Це джерело не підтримується.',
                unsupported_file_extension: 'Цей тип файлу не підтримується.',
                malformed_source: 'Не вдалося прочитати це джерело.',
                invalid_diagram_json:
                    'JSON діаграми недійсний. Перевірте файл і повторіть спробу.',
                malformed_archive: 'Не вдалося прочитати цей архів.',
                unreadable_file: 'Не вдалося прочитати вибраний файл.',
                file_too_large: 'Цей файл завеликий.',
                malformed_diagram: 'Не вдалося порівняти це джерело.',
                database_type_mismatch:
                    'Це джерело не відповідає базі діаграми.',
                payload_too_large: 'Порівняння завелике.',
                analysis_failed: 'Порівняння не вдалося.',
                rate_limit: 'Забагато порівнянь. Спробуйте трохи згодом.',
                unauthenticated: 'Увійдіть, щоб порівняти.',
                forbidden: 'Ви не можете порівняти цю діаграму.',
                unexpected: 'Порівняння не вдалося.',
                autosave_failed:
                    'Не вдалося зберегти діаграму перед порівнянням.',
                stale_comparison: 'Діаграму змінено. Порівняйте знову.',
                incomplete_selection:
                    'Це порівняння застаріло. Порівняйте знову.',
                project_unreadable: 'Не вдалося прочитати цей проєкт.',
                invalid_resolution:
                    'Виберіть припустимий варіант, щоб продовжити.',
            },
            apply_errors: {
                malformed_diagram: 'Не вдалося застосувати об’єднання.',
                database_type_mismatch:
                    'Це джерело не відповідає базі діаграми.',
                payload_too_large: 'Об’єднання завелике.',
                unsupported_source: 'Це джерело не підтримується.',
                analysis_failed: 'Об’єднання не вдалося.',
                rate_limit:
                    'Забагато спроб об’єднання. Спробуйте трохи згодом.',
                unauthenticated: 'Увійдіть, щоб об’єднати.',
                forbidden: 'Ви не можете об’єднати цю діаграму.',
                unexpected: 'Об’єднання не вдалося.',
            },
            preview: {
                canvas_aria: 'Попередній перегляд діаграми злиття схеми',
            },
            result: {
                summary: 'Перевірте зміни перед об’єднанням.',
                change_legend_aria: 'Пояснення значків змін',
                change_legend_title: 'Позначення',
                operation_detail_aria: 'Деталі зміни',
                changes: 'Зміни',
                preview: 'Попередній перегляд',
                no_differences: 'Відмінностей не знайдено',
                done: 'Завершити',
                views_not_compared:
                    'Цей формат джерела не дає надійно порівняти подання.',
                analysis_error: 'Не вдалося переглянути це порівняння.',
                empty_section: 'Немає змін',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: 'Змінено {{count}} властивість',
                properties_changed_other: 'Змінено властивостей: {{count}}',
                merge_one: 'Об’єднати {{count}} зміну',
                merge_other: 'Об’єднати {{count}} змін',
                select_change: 'Вибрати зміну: {{description}}',
                select_all_section: 'Вибрати всі зміни в {{section}}',
                attribute_changed: '{{attribute}} змінено',
                empty_value: 'немає',
                sections: {
                    table: 'Таблиці',
                    field: 'Поля',
                    relationship: 'Зв’язки',
                    index: 'Індекси',
                    check: 'Обмеження CHECK',
                    view: 'Подання',
                },
                merge_disabled_empty:
                    'Виберіть принаймні одну зміну для злиття.',
                merge_disabled_conflict:
                    'Усуньте вибраний конфлікт перед злиттям.',
                merge_disabled_conflicts_one:
                    'Перед злиттям потрібно усунути {{count}} конфлікт.',
                merge_disabled_conflicts_other:
                    'Перед злиттям потрібно усунути {{count}} конфліктів.',
                section_conflict:
                    'У цій категорії є конфлікт, який потрібно усунути.',
                pk_confirm_title: 'Підтвердьте зміну первинного ключа',
                pk_confirm_description:
                    'Це злиття зменшує складений первинний ключ і може змінити правила унікальності таблиці.',
                pk_confirm_tables: 'Зачеплені таблиці: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'Наявне обмеження CHECK зберігається, бо видалення вимкнено. Вибирайте це додавання лише якщо воно незалежне.',
                    ambiguous_index_replacement:
                        'Наявний індекс зберігається, бо видалення вимкнено. Вибирайте це додавання лише якщо воно незалежне.',
                    invalid_check:
                        'Цей вираз CHECK недійсний і не може бути застосований.',
                    unresolved_check:
                        'Не вдалося визначити стовпці, які використовує це обмеження.',
                    check_resource_limit:
                        'Цей вираз CHECK завеликий для аналізу і не може бути застосований.',
                    surviving_check_requires_deletion:
                        'Ця зміна потребує видалення обмеження CHECK.',
                    surviving_check_blocks_field_change:
                        'Цю зміну заблоковано, бо збережене обмеження CHECK не можна видалити.',
                    unresolved_check_requires_deletion:
                        'Ця зміна потребує видалення нерозв’язаного обмеження CHECK.',
                    unresolved_check_blocks_field_change:
                        'Цю зміну заблоковано, бо сумісність нерозв’язаного обмеження CHECK не можна підтвердити.',
                    unresolved_check_conflicts_with_field_change:
                        'Ця операція несумісна з іншою вибраною зміною.',
                    mutual_field_check:
                        'Ці нові перевірки полів залежать одна від одної і мають бути вибрані обидві.',
                    blocked_prerequisite:
                        'Ця зміна залежить від заблокованої операції.',
                    composite_primary_key_reduction:
                        'Ця зміна зменшує складений первинний ключ.',
                    composite_primary_key_change:
                        'Ця зміна змінює складений первинний ключ.',
                    active_conflict:
                        'Ця операція несумісна з іншою вибраною зміною.',
                    blocked: 'Цю операцію не можна застосувати.',
                },
                change: {
                    add: 'Додати',
                    modify: 'Змінити',
                    rename: 'Перейменувати',
                    delete: 'Видалити',
                },
                action_description: {
                    add: 'Додати {{label}}',
                    modify: 'Змінити {{label}}',
                    rename: 'Перейменувати {{from}} на {{to}}',
                    delete: 'Видалити {{label}}',
                },
                entity: {
                    table: 'Таблиця {{name}}',
                    view: 'Подання {{name}}',
                },
                cardinality: {
                    one: 'один',
                    many: 'багато',
                },
                attributes: {
                    type: 'Тип',
                    nullable: 'Допускає NULL',
                    primaryKey: 'Первинний ключ',
                    unique: 'Унікальне',
                    increment: 'Автоінкремент',
                    isArray: 'Масив',
                    length: 'Довжина',
                    precision: 'Точність',
                    scale: 'Масштаб',
                    default: 'Типове значення',
                    comment: 'Коментар',
                    check: 'Перевірка',
                    collation: 'Сортування',
                    name: 'Назва',
                    onDelete: 'Під час видалення',
                    onUpdate: 'Під час оновлення',
                    sourceCardinality: 'Кратність джерела',
                    targetCardinality: 'Кратність цілі',
                    materialized: 'Матеріалізоване',
                    indexes: 'Індекси змінено',
                    checks: 'Перевірки змінено',
                    dependencies: 'Залежності змінено',
                    sourceFields: 'Вихідні поля змінено',
                    targetFields: 'Цільові поля змінено',
                },
            },
        },

        legal: {
            nav: {
                label: 'Правова інформація',
                legal: 'Юридичні відомості',
                privacy: 'Політика конфіденційності',
                terms: 'Умови використання',
                source: 'Вихідний код',
                home: 'Головна',
            },
            last_updated: 'Останнє оновлення: {{date}}',
            pages: {
                legal_title: 'FoxalDB юридичні відомості',
                privacy_title: 'FoxalDB політика конфіденційності',
                terms_title: 'FoxalDB умови використання',
            },
        },

        language_select: {
            change_language: 'Мова',
        },

        on: 'Увімк',
        off: 'Вимк',
    },
};

export const ukMetadata: LanguageMetadata = {
    name: 'Ukrainian',
    nativeName: 'Українська',
    code: 'uk',
    countryCode: 'ua',
};
