import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/ar';
import { djangoExportNoteMessages } from '../django-export-notes/ar';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/ar';

export const ar: LanguageTranslation = {
    translation: {
        validation: {
            required: 'مطلوب',
            required_fields: 'يُرجى إكمال الحقول المطلوبة.',
            invalid_fields: 'بعض الحقول تحتاج إلى انتباهك.',
            invalid_email: 'أدخل عنوان بريد إلكتروني صالحًا.',
            password_confirmation: 'كلمتا المرور غير متطابقتين.',
            invalid: 'تحقق من هذا الحقل.',
            too_short: 'هذا قصير جدًا.',
            too_long: 'هذا طويل جدًا.',
            already_used: 'هذه القيمة مستخدمة بالفعل.',
        },
        errors: {
            network: 'مشكلة في الشبكة. تحقق من اتصالك وحاول مرة أخرى.',
            forbidden: 'ليست لديك صلاحية للقيام بذلك.',
            not_found: 'تعذر العثور على ذلك.',
            server: 'حدث خطأ من جانبنا. حاول مرة أخرى.',
            too_many_requests:
                'طلبات كثيرة جدًا. يرجى الانتظار ثم المحاولة مرة أخرى.',
            unauthenticated: 'سجّل الدخول للمتابعة.',
            session_expired: 'انتهت جلستك. سجّل الدخول مرة أخرى.',
            invalid_credentials: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
            generic: 'حدث خطأ. حاول مرة أخرى.',
        },
        toast: {
            close: 'إغلاق',
        },
        canvas_toasts: {
            incompatible_fields_title: 'أنواع الحقول غير متوافقة',
            incompatible_fields_description:
                'يمكن إنشاء العلاقات فقط بين أنواع حقول متوافقة',
        },
        dbml_toasts: {
            generate_failed_title: 'فشل تصدير DBML',
            generate_failed_description: 'تعذر إنشاء DBML.',
            empty_field_names:
                'استُبعدت حقول بلا اسم في {{tables}} من تصدير DBML.',
        },
        editor_sidebar: {
            tables: 'الجداول',
            refs: 'المراجع',
            dependencies: 'التبعيات',
            custom_types: 'الأنواع المخصصة',
            conversations: 'المحادثات',
            conversations_unread_aria:
                '{{count}} رسائل غير مقروءة في المحادثات',
            visuals: 'مرئيات',
            activities: 'النشاط',
            share: 'مشاركة',
            tags: 'الوسوم',
            filters: 'عوامل التصفية',
        },
        menu: {
            actions: {
                diagram: 'المخطط',
                new: 'جديد...',
                open: 'فتح...',
                save: 'حفظ',
                import: 'استيراد قاعدة بيانات',
                export: 'تصدير...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQL تصدير',
                export_as: 'تصدير كـ',
                merge: 'دمج...',
                delete_diagram: 'حذف',
            },
            edit: {
                edit: 'تحرير',
                undo: 'تراجع',
                redo: 'إعادة',
                clear: 'مسح',
            },
            view: {
                view: 'عرض',
                show_sidebar: 'إظهار الشريط الجانبي',
                hide_sidebar: 'إخفاء الشريط الجانبي',
                hide_cardinality: 'إخفاء الكاردينالية',
                show_cardinality: 'إظهار الكاردينالية',
                hide_field_attributes: 'إخفاء خصائص الحقل',
                show_field_attributes: 'إظهار خصائص الحقل',
                zoom_on_scroll: 'تكبير/تصغير عند التمرير',
                show_views: 'عروض قاعدة البيانات',
                theme: 'المظهر',
                show_dependencies: 'إظهار الاعتمادات',
                hide_dependencies: 'إخفاء الاعتمادات',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'مساعدة',
                docs_website: 'الوثائق',
                join_discord: 'انضم إلينا على Discord',
            },
        },

        delete_diagram_alert: {
            title: 'حذف المخطط',
            description:
                'لا يمكن التراجع عن هذا الإجراء. سيتم حذف المخطط نهائيًا.',
            description_online:
                'سيُحذف هذا المخطط ويمكن استعادته خلال 90 يومًا. بعد ذلك سيُحذف نهائيًا.',
            cancel: 'إلغاء',
            delete: 'حذف',
            delete_failed: 'تعذر حذف المخطط.',
        },

        clear_diagram_alert: {
            title: 'مسح الرسم البياني',
            description:
                '.لا يمكن التراجع عن هذا الاجراء. سيتم حذف جميع البيانات في الرسم البياني بشكل دائم',
            cancel: 'إلغاء',
            clear: 'مسح',
        },

        diagram_save: {
            failed: 'تعذر حفظ التغييرات.',
            duplicate_tag_name: 'يوجد وسم بهذا الاسم بالفعل.',
            duplicate_saved_filter_name:
                'يوجد بالفعل عامل تصفية محفوظ بهذا الاسم.',
            stale_saved_filter: 'غيّر شخص آخر عامل التصفية المحفوظ هذا.',
            invalid_saved_filter: 'عامل التصفية المحفوظ هذا غير صالح.',
        },

        diagram_access: {
            removed: {
                title: 'تمت إزالة الوصول',
                description: 'لم يعد لديك وصول إلى هذا المخطط.',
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
            title: 'ترتيب تلقائي للرسم البياني',
            description:
                'هذا الإجراء سيقوم بإعادة ترتيب الجداول في المخطط بشكل تلقائي. هل تريد المتابعة؟',
            reorder: 'ترتيب تلقائي',
            cancel: 'إلغاء',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'فشل النسخ',
                description: '.الحافظة غير مدعومة',
            },
            failed: {
                title: 'فشل النسخ',
                description: 'حدث خطأ أثناء النسخ. حاول مجدداً',
            },
        },

        theme: {
            system: 'النظام',
            light: 'فاتح',
            dark: 'داكن',
        },

        zoom: {
            on: 'تشغيل',
            off: 'إيقاف',
        },

        last_saved: 'آخر حفظ',
        saved: 'تم الحفظ',
        loading_diagram: '...جارِ تحميل الرسم البياني',
        deselect_all: 'إلغاء تحديد الكل',
        select_all: 'تحديد الكل',
        delete: 'حذف',
        clear: 'مسح',
        show_more: 'عرض المزيد',
        show_less: 'عرض أقل',
        copy_to_clipboard: 'نسخ إلى الحافظة',
        copied: '!تم النسخ',

        tags: {
            title: 'الوسوم',
            assign: 'تعيين الوسوم',
            search: 'ابحث عن وسم',
            no_results: 'لا توجد وسوم مطابقة',
            create_tag: 'إنشاء وسم',
            open_tags_panel: 'فتح لوحة الوسوم',
            empty_state: {
                title: 'لا توجد وسوم',
                description:
                    'الوسوم تُسمّي الجداول والعروض والحقول والعلاقات لتصفية المخطط.',
                search_description: 'جرّب مصطلح بحث آخر.',
            },
            create_dialog: {
                title: 'إنشاء وسم',
                description: 'يجب أن تكون أسماء الوسوم فريدة في المخطط.',
                cancel: 'إلغاء',
                confirm_create: 'إنشاء',
                confirm_create_and_assign: 'إنشاء وتعيين',
                create_options: 'المزيد من خيارات الإنشاء',
            },
        },
        side_panel: {
            view_all_options: '...عرض جميع الخيارات',
            search_placeholder: 'بحث...',
            tags_section: {
                title: 'الوسوم',
                add_tag: 'إضافة وسم',
                search: 'ابحث عن وسم',
                collapse: 'طي الكل',
                clear: 'مسح عامل التصفية',
                no_results: 'لا توجد وسوم تطابق البحث.',
                empty_state: {
                    title: 'لا توجد وسوم',
                    description:
                        'تسمّي الوسوم الجداول والعروض والحقول والعلاقات حتى يمكن تصفية المخطط.',
                },
                name_placeholder: 'اسم الوسم',
                save_name: 'حفظ اسم الوسم',
                empty_name: 'أدخل اسم الوسم.',
                name_too_long: 'يجب ألا يتجاوز اسم الوسم 255 حرفًا.',
                duplicate_name: 'يوجد وسم بهذا الاسم بالفعل.',
                actions: 'إجراءات الوسم',
                rename: 'إعادة تسمية الوسم',
                delete: 'حذف الوسم',
                assignments: 'التعيينات',
                assignment_count_one: 'تعيين واحد',
                assignment_count_other: '{{count}} تعيينات',
                unused: 'غير مستخدم',
                no_assignments: 'لا توجد تعيينات',
                remove_assignment: 'إزالة تعيين {{name}}',
                locate: 'تحديد موقع {{name}}',
                hidden: '{{name}} مخفي بعوامل التصفية الحالية.',
                groups: {
                    tables: 'الجداول',
                    views: 'العروض',
                    fields: 'الحقول',
                    relationships: 'العلاقات',
                },
                delete_dialog: {
                    title: 'حذف الوسم',
                    description:
                        'سيُحذف الوسم "{{name}}" مع {{count}} تعيينات. قد تتغير عوامل التصفية التي تستخدم هذا الوسم. لن تُحذف الجداول والعروض والحقول والعلاقات نفسها.',
                    confirm: 'حذف الوسم',
                    cancel: 'إلغاء',
                },
            },
            filters_section: {
                title: 'عوامل التصفية',
                match_label: 'المطابقة',
                match: {
                    any: 'أي',
                    all: 'الكل',
                    none: 'لا شيء',
                    any_hint: 'وسم واحد محدد على الأقل',
                    all_hint: 'كل الوسوم المحددة',
                    none_hint: 'لا شيء من الوسوم المحددة',
                },
                summary: {
                    no_constraint: 'لا قيد على الوسوم',
                    selected: 'تم تحديد {{count}}',
                },
                clear: 'مسح',
                empty: 'لا توجد وسوم في هذا المخطط',
                tabs: {
                    schemas: 'المخططات',
                },
                areas: {
                    no_constraint: 'لا قيد على المناطق',
                    empty: 'لا توجد مناطق في هذا المخطط',
                    color: 'لون المنطقة',
                },
                schemas: {
                    no_constraint: 'لا قيد على المخططات',
                    empty: 'لا توجد مخططات في هذا الرسم',
                },
                query: {
                    empty: 'لا توجد شروط',
                    empty_state: {
                        title: 'لا توجد مرشحات',
                        description: 'أضف شرطًا أو مجموعة للبدء',
                        add_condition: 'إضافة شرط',
                        add_group: 'إضافة مجموعة',
                    },
                    add: 'إضافة',
                    add_condition: 'شرط',
                    add_group: 'مجموعة',
                    delete_all: 'حذف الكل',
                    delete_condition: 'حذف الشرط',
                    delete_group: 'حذف المجموعة',
                    remove: 'حذف',
                    status_active: 'شرط نشط',
                    status_incomplete: 'شرط غير مكتمل غير مطبّق',
                    collapse_group: 'طي المجموعة',
                    expand_group: 'توسيع المجموعة',
                    group_incomplete_warning:
                        'تحتوي هذه المجموعة على شروط غير مكتملة',

                    group_operator: 'عامل المجموعة',
                    views_hidden:
                        'العروض مخفية من قائمة عرض. يمكن لهذا المرشح أن يستهدف العروض، لكنها تبقى خارج اللوحة حتى يتم تشغيل عروض قاعدة البيانات.',
                    too_complex: 'هذا المرشح معقد جدًا. بسّطه قبل تطبيقه.',
                    target: {
                        label: 'الهدف',
                        table: 'جدول',
                        field: 'حقل',
                        relationship: 'علاقة',
                        view: 'عرض',
                    },
                    property: {
                        label: 'الخاصية',
                        tag: 'وسم',
                        area: 'منطقة',
                        schema: 'مخطط',
                        name: 'الاسم',
                    },
                    operator: {
                        label: 'العامل',
                        is_any_of: 'أحد',
                        is_all_of: 'كل',
                        is_none_of: 'ليس أيًا من',
                        contains: 'يحتوي',
                        does_not_contain: 'لا يحتوي',
                        starts_with: 'يبدأ بـ',
                        ends_with: 'ينتهي بـ',
                        is: 'يساوي',
                        is_not: 'لا يساوي',
                    },
                    operator_group: {
                        and: 'و',
                        or: 'أو',
                    },
                    value: {
                        label: 'القيمة',
                        tags: 'الوسوم',
                        areas: 'المناطق',
                        schemas: 'المخططات',
                        name_placeholder: 'الاسم',
                        select: 'اختر',
                        summary_more: '{{name}} +{{count}}',
                        none: 'اختر قيمًا',
                        selected: 'تم تحديد {{count}}',
                        empty_options: 'لا يوجد ما يمكن اختياره',
                    },
                },
                saved: {
                    tab_editor: 'المحرر',
                    tab_saved: 'المحفوظة',
                    custom_filter: 'عامل تصفية مخصص',
                    save: 'حفظ',
                    save_as: 'حفظ باسم',
                    save_menu: 'مزيد من إجراءات الحفظ',
                    saved_state: 'محفوظ',
                    unsaved_changes: 'تغييرات غير محفوظة',
                    invalid: 'عامل تصفية غير صالح',
                    invalid_tooltip:
                        'يشير عامل التصفية المحفوظ هذا إلى عنصر لم يعد موجودًا.',
                    missing_reference:
                        'يشير هذا الشرط إلى عنصر لم يعد موجودًا.',
                    definition_changed: 'تغيّر عامل التصفية المحفوظ المشترك.',
                    detached:
                        'حُذف عامل التصفية المحفوظ هذا. يمكن حفظه كعامل تصفية جديد.',
                    reload: 'إعادة التحميل',
                    search_placeholder: 'البحث في عوامل التصفية...',
                    empty_title: 'لا توجد عوامل تصفية محفوظة',
                    empty_description:
                        'احفظ عامل تصفية لإعادة استخدامه في هذا المخطط.',
                    no_results: 'لا يطابق أي عامل تصفية محفوظ هذا البحث.',
                    clear_search: 'مسح',
                    active: 'عامل التصفية النشط',
                    actions: 'إجراءات {{name}}',
                    duplicate: 'تكرار',
                    delete: 'حذف',
                    delete_title: 'حذف عامل التصفية المحفوظ',
                    delete_description:
                        'سيُحذف عامل التصفية المحفوظ "{{name}}".',
                    cancel: 'إلغاء',
                    name_label: 'اسم عامل التصفية',
                    name_description: 'اختر اسمًا لعامل التصفية المحفوظ هذا.',
                    create_title: 'حفظ عامل التصفية',
                    save_as_title: 'حفظ باسم',
                    empty_name: 'أدخل اسمًا.',
                    duplicate_name: 'يوجد بالفعل عامل تصفية محفوظ بهذا الاسم.',
                    name_too_long: 'استخدم 255 حرفًا كحد أقصى.',
                    unsaved_title: 'تغييرات غير محفوظة',
                    unsaved_description:
                        'يحتوي عامل التصفية الحالي على تغييرات لم تُحفظ.',
                    unsaved_confirm: 'متابعة',
                    unsaved_cancel: 'إلغاء',
                },
            },
            tables_section: {
                tables: 'الجداول',
                add_table: 'إضافة جدول',
                add_view: 'إضافة عرض',
                filter: 'تصفية',
                collapse: 'طي الكل',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'الحقول',
                    nullable: 'يمكن ان يكون فارغاً؟',
                    primary_key: 'المفتاح الأساسي',
                    indexes: 'الفهارس',
                    check_constraints: 'قيود التحقق',
                    comments: 'تعليقات',
                    no_comments: 'لا توجد تعليقات',
                    add_field: 'إضافة حقل',
                    add_index: 'إضافة فهرس',
                    add_check: 'إضافة تحقق',
                    index_select_fields: 'حدد الحقول',
                    no_types_found: 'لا يوجد أنواع',
                    field_name: 'الإسم',
                    field_type: 'النوع',
                    field_actions: {
                        menu_title: 'خيارات الحقل',
                        attributes: 'الخصائص',
                        title: 'خصائص الحقل',
                        open_discussion: 'فتح المحادثة',
                        unique: 'فريد',
                        auto_increment: 'زيادة تلقائية',
                        comments: 'تعليقات',
                        no_comments: 'لا يوجد تعليقات',
                        delete_field: 'حذف الحقل',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'الدقة',
                        scale: 'النطاق',
                        default_value: 'Default Value',
                        no_default: 'No default',
                    },
                    index_actions: {
                        title: 'خصائص الفهرس',
                        name: 'الإسم',
                        unique: 'فريد',
                        index_type: 'نوع الفهرس',
                        delete_index: 'حذف الفهرس',
                    },
                    check_constraint_actions: {
                        title: 'قيد التحقق',
                        expression: 'التعبير',
                        delete: 'حذف قيد التحقق',
                    },
                    table_actions: {
                        title: 'إجراءات الجدول',
                        open_discussion: 'فتح المحادثة',
                        change_schema: 'تغيير المخطط',
                        add_field: 'إضافة حقل',
                        add_index: 'إضافة فهرس',
                        duplicate_table: 'نسخ الجدول',
                        delete_table: 'حذف الجدول',
                    },
                },
                empty_state: {
                    title: 'لا توجد جداول',
                    description: 'أنشئ جدولاً للبدء',
                },
            },
            refs_section: {
                refs: 'المراجع',
                filter: 'تصفية',
                clear: 'مسح التصفية',
                no_results: 'لم يتم العثور على مراجع مطابقة للتصفية.',
                collapse: 'طي الكل',
                add_relationship: 'إضافة علاقة',
                relationships: 'العلاقات',
                dependencies: 'الاعتمادات',
                relationship: {
                    relationship: 'العلاقة',
                    primary: 'الجدول الأساسي',
                    foreign: 'الجدول المرتبط',
                    cardinality: 'الكاردينالية',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'حذف',
                    switch_tables: 'تبديل الجداول',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'إجراءات',
                        open_discussion: 'فتح المحادثة',
                        delete_relationship: 'حذف',
                    },
                },
                dependency: {
                    dependency: 'الاعتماد',
                    table: 'الجدول',
                    dependent_table: 'عرض الاعتمادات',
                    delete_dependency: 'حذف',
                    dependency_actions: {
                        title: 'إجراءات',
                        delete_dependency: 'حذف',
                    },
                },
                empty_state: {
                    title: 'لا توجد علاقات',
                    description: 'إنشاء علاقة للبدء',
                },
            },

            areas_section: {
                areas: 'المناطق',
                add_area: 'إضافة منطقة',
                filter: 'تصفية',
                clear: 'مسح التصفية',
                no_results: 'لم يتم العثور على مناطق مطابقة للتصفية.',

                area: {
                    area_actions: {
                        title: 'إجراءات المنطقة',
                        edit_name: 'تحرير الاسم',
                        delete_area: 'حذف المنطقة',
                    },
                },
                empty_state: {
                    title: 'لا توجد مناطق',
                    description: 'أنشئ منطقة للبدء',
                },
            },

            visuals_section: {
                visuals: 'مرئيات',
                tabs: {
                    areas: 'المناطق',
                    notes: 'ملاحظات',
                },
            },

            notes_section: {
                filter: 'تصفية',
                add_note: 'إضافة ملاحظة',
                no_results: 'لم يتم العثور على ملاحظات',
                clear: 'مسح التصفية',
                empty_state: {
                    title: 'لا توجد ملاحظات',
                    description: 'أنشئ ملاحظة لإضافة تعليقات نصية على اللوحة',
                },
                note: {
                    empty_note: 'ملاحظة فارغة',
                    note_actions: {
                        title: 'إجراءات الملاحظة',
                        edit_content: 'تحرير المحتوى',
                        delete_note: 'حذف الملاحظة',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'الأنواع المخصصة',
                filter: 'تصفية',
                clear: 'مسح التصفية',
                no_results: 'لم يتم العثور على أنواع مخصصة مطابقة للتصفية.',
                new_type: 'نوع جديد',
                empty_state: {
                    title: 'لا توجد أنواع مخصصة',
                    description:
                        'ستظهر الأنواع المخصصة هنا عندما تكون متاحة في قاعدة البيانات الخاصة بك',
                },
                custom_type: {
                    kind: 'النوع',
                    enum_values: 'قيم التعداد',
                    composite_fields: 'الحقول',
                    no_fields: 'لم يتم تحديد حقول',
                    no_values: 'لم يتم تحديد قيم التعداد',
                    field_name_placeholder: 'اسم الحقل',
                    field_type_placeholder: 'اختر النوع',
                    add_field: 'إضافة حقل',
                    no_fields_tooltip: 'لم يتم تحديد حقول لهذا النوع المخصص',
                    custom_type_actions: {
                        title: 'إجراءات',
                        highlight_fields: 'تمييز الحقول',
                        delete_custom_type: 'حذف',
                        clear_field_highlight: 'إزالة التمييز',
                    },
                    delete_custom_type: 'حذف النوع',
                },
            },
            conversations_section: {
                title: 'المحادثات',
                tabs_label: 'المحادثات',
                tabs: {
                    active: 'نشطة',
                    archives: 'مؤرشفة',
                },
                loading: 'جارٍ تحميل المحادثات…',
                filter: 'تصفية',
                clear: 'مسح التصفية',
                no_results_title: 'لا توجد نتائج',
                no_results_description:
                    'لم يتم العثور على محادثات تطابق التصفية.',

                type_filter: {
                    trigger: 'النوع',
                    label: 'تصفية حسب النوع',
                    trigger_aria: 'تصفية حسب نوع المحادثة',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'إعادة المحاولة',
                dismiss: 'Dismiss',
                read_only: 'للقراءة فقط',
                deleted_user: 'مستخدم محذوف',
                unread: {
                    badge_aria: '{{count}} رسائل غير مقروءة',
                },
                inactive: {
                    title: 'المحادثات unavailable',
                    description:
                        'المحادثات are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'لا توجد محادثة',
                    active_description: 'أنشئ محادثة للبدء',
                    archives_title: 'No archived المحادثات',
                    archives_description:
                        'Archived المحادثات will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load المحادثات',
                    load_description:
                        'Something went wrong while loading المحادثات. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'فتح المحادثة',
                    start: 'بدء محادثة',
                    pending: 'جارٍ بدء المحادثة…',
                    diagram_name: 'المخطط',
                    open_aria: 'فتح المحادثة لـ {{name}}',
                    start_aria: 'بدء محادثة لـ {{name}}',
                    open_tooltip: 'فتح المحادثة لـ {{name}}',
                    start_tooltip: 'بدء محادثة لـ {{name}}',
                    pending_tooltip: 'جارٍ بدء المحادثة لـ {{name}}…',
                    action_tooltip: 'محادثة',
                    unavailable_description:
                        'لا يمكنك بدء محادثات على هذا المخطط.',
                    errors: {
                        validation: 'هذا الهدف غير صالح لمحادثة.',
                        forbidden: 'ليس لديك إذن لبدء هذه المحادثة.',
                        not_found: 'هذا الهدف لم يعد متاحًا على المخطط.',
                        conflict:
                            'تعذر بدء هذه المحادثة الآن. يرجى المحاولة مرة أخرى.',
                        generic:
                            'تعذر فتح هذه المحادثة. يرجى المحاولة مرة أخرى.',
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
                    message_count: '{{count}} رسائل',
                    no_messages: 'لا توجد رسائل بعد',
                    last_activity: 'آخر نشاط',
                    open_aria: 'فتح المحادثة لـ {{target}}',
                    focus_target_aria: 'عرض {{target}} على المخطط',
                    author_tooltip: 'آخر رسالة من {{name}}',
                    author_missing_tooltip: 'لا توجد معلومات عن المؤلف',
                    actions: {
                        menu_aria: 'خيارات المحادثة',
                        open: 'فتح',
                        delete: 'حذف',
                    },
                    delete_dialog: {
                        title: 'حذف المحادثة؟',
                        description:
                            'سيؤدي هذا إلى حذف هذه المحادثة وجميع رسائلها نهائيًا.',
                        cancel: 'إلغاء',
                        confirm: 'حذف',
                        deleting: 'جارٍ الحذف…',
                        errors: {
                            delete_failed:
                                'تعذر حذف هذه المحادثة. يرجى المحاولة مرة أخرى.',
                            forbidden: 'ليس لديك إذن لحذف هذه المحادثة.',
                            not_found: 'لم تعد هذه المحادثة متاحة.',
                        },
                    },
                },
                detail: {
                    back: 'رجوع',
                    back_aria: 'العودة إلى قائمة المحادثات',
                    loading: 'جارٍ تحميل الرسائل…',
                    loading_more: 'جارٍ تحميل الرسائل الأقدم…',
                    load_older: 'تحميل الرسائل الأقدم',
                    new_messages_badge_one: 'رسالة جديدة واحدة',
                    new_messages_badge_other: '{{count}} رسائل جديدة',
                    new_messages_badge_label_one: 'رسالة جديدة',
                    new_messages_badge_label_other: 'رسائل جديدة',
                    new_messages_badge_aria_one: 'الانتقال إلى الرسالة الجديدة',
                    new_messages_badge_aria_other:
                        'الانتقال إلى {{count}} رسائل جديدة',
                    empty: {
                        title: 'لا توجد رسائل',
                        description: 'لا تحتوي هذه المحادثة على أي رسائل.',
                    },
                    errors: {
                        load_title: 'تعذر تحميل الرسائل',
                        load_description:
                            'حدث خطأ أثناء تحميل الرسائل. يرجى المحاولة مرة أخرى.',
                    },
                    archive_banner: {
                        title: 'محادثة مؤرشفة',
                        description:
                            'هذه المحادثة للقراءة فقط. لا يمكن إضافة الرسائل أو تعديلها أو حذفها.',
                    },
                    metadata: {
                        status_label: 'الحالة',
                        status_active: 'نشطة',
                        status_archived: 'مؤرشفة',
                        message_count_label: 'عدد الرسائل',
                        message_count: '{{count}} رسائل',
                    },
                    message: {
                        edited: '(معدّل)',
                        edited_aria: 'تم تعديل الرسالة',
                        day_separator: {
                            today: 'اليوم',
                            yesterday: 'أمس',
                        },
                        actions: {
                            title: 'إجراءات الرسالة',
                            edit: 'تعديل',
                            delete: 'حذف',
                        },
                        reactions: {
                            add_aria: 'إضافة تفاعل',
                            add_tooltip: 'إضافة تفاعل',
                            picker_loading:
                                'جارٍ تحميل منتقي الرموز التعبيرية…',
                            picker_aria_label: 'منتقي الرموز التعبيرية',
                            picker_search_placeholder: 'ابحث عن رمز تعبيري…',
                            picker_empty: 'لم يتم العثور على رموز تعبيرية.',
                            chip_aria: 'تفاعل {{emoji}}، {{count}}',
                            preview_and_others_one: 'و{{count}} آخر',
                            preview_and_others_other: 'و{{count}} آخرين',
                            errors: {
                                generic:
                                    'تعذر تحديث التفاعل. يرجى المحاولة مرة أخرى.',
                                forbidden:
                                    'غير مسموح لك بالتفاعل مع هذه الرسالة.',
                                archived:
                                    'هذه المحادثة مؤرشفة والتفاعلات للقراءة فقط.',
                                not_found: 'هذه الرسالة لم تعد متاحة.',
                                invalid_emoji: 'هذا الرمز التعبيري غير صالح.',
                            },
                        },
                    },
                    composer: {
                        label: 'رسالة',
                        placeholder: 'اكتب رسالة…',
                        submit: 'إرسال',
                        submitting: 'جارٍ الإرسال…',
                        form_aria_label: 'رسالة محادثة جديدة',
                        keyboard_hint:
                            'اضغط Enter للإرسال. Shift+Enter لإضافة سطر جديد.',
                        counter_aria_label:
                            '{{count}} من {{max}} حرفًا مستخدمًا',
                        errors: {
                            empty: 'أدخل رسالة للإرسال.',
                            too_long: 'لا يمكن أن تتجاوز الرسائل 2000 حرفًا.',
                            create_failed:
                                'تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى.',
                        },
                    },
                    edit: {
                        label: 'رسالة',
                        form_aria_label: 'تعديل رسالة المحادثة',
                        save: 'حفظ',
                        saving: 'جارٍ الحفظ…',
                        cancel: 'إلغاء',
                        counter_aria_label:
                            '{{count}} من {{max}} حرفًا مستخدمًا',
                        errors: {
                            empty: 'أدخل رسالة للحفظ.',
                            too_long: 'لا يمكن أن تتجاوز الرسائل 2000 حرفًا.',
                            update_failed:
                                'تعذر تحديث الرسالة. يرجى المحاولة مرة أخرى.',
                        },
                    },
                    delete_dialog: {
                        title: 'حذف الرسالة',
                        description:
                            'هل أنت متأكد أنك تريد حذف هذه الرسالة؟ لا يمكن التراجع عن هذا الإجراء.',
                        cancel: 'إلغاء',
                        confirm: 'حذف',
                        deleting: 'جارٍ الحذف…',
                        errors: {
                            delete_failed:
                                'تعذر حذف هذه الرسالة. يرجى المحاولة مرة أخرى.',
                        },
                    },
                    mutation_errors: {
                        forbidden: 'ليس لديك إذن لتغيير هذه الرسالة.',
                        archived: 'هذه المحادثة مؤرشفة وللقراءة فقط.',
                        not_found: 'هذه المحادثة أو الرسالة لم تعد متاحة.',
                    },
                },

                targets: {
                    diagram: 'المخطط',
                    table: 'جدول',
                    field: 'حقل',
                    relationship: 'علاقة',
                    unknown: 'محادثة',
                },
                target_labels: {
                    diagram: 'المخطط',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'جدول محذوف',
                    missing_field: 'حقل محذوف',
                    missing_relationship: 'علاقة محذوفة',
                    unknown: 'محادثة',
                },
            },
            activities_section: {
                title: 'النشاط',
                filter: 'تصفية',
                clear: 'مسح الفلتر',
                no_results: 'لم يتم العثور على نشاط يطابق الفلتر.',
                loading: 'جارٍ تحميل النشاط…',
                retry: 'إعادة المحاولة',
                type_filter: {
                    trigger: 'النوع',
                    label: 'تصفية حسب النوع',
                    trigger_aria: 'تصفية حسب نوع النشاط',
                },
                types: {
                    diagram: 'المخطط',
                    table: 'جدول',
                    field: 'حقل',
                    relationship: 'علاقة',
                    note: 'ملاحظة',
                    area: 'منطقة',
                    dependency: 'تبعية',
                },
                you: 'أنت',
                unknown_user: 'شخص ما',
                empty_state: {
                    title: 'لا يوجد نشاط بعد',
                    description: 'ابدأ التحرير لرؤية التغييرات الأخيرة.',
                },
                errors: {
                    load_failed: 'تعذر تحميل النشاط.',
                },
                actions: {
                    add_tables: 'أضاف {{user}} الجدول {{table}}',
                    remove_tables: 'أزال {{user}} جدولاً',
                    add_field: 'أضاف {{user}} الحقل {{field}}',
                    remove_field: 'أزال {{user}} حقلاً',
                    update_field: 'حدّث {{user}} الحقل {{field}}',
                    add_relationships: 'أضاف {{user}} علاقة',
                    remove_relationships: 'أزال {{user}} علاقة',
                    update_relationship: 'حدّث {{user}} علاقة',
                    add_notes: 'أضاف {{user}} ملاحظة',
                    remove_notes: 'أزال {{user}} ملاحظة',
                    add_areas: 'أضاف {{user}} منطقة',
                    remove_areas: 'أزال {{user}} منطقة',
                    add_dependencies: 'أضاف {{user}} تبعية',
                    remove_dependencies: 'أزال {{user}} تبعية',
                    fallback: 'حدّث {{user}} المخطط',
                },
            },
            share_section: {
                title: 'مشاركة',
                tabs_label: 'خيارات المشاركة',
                tabs: {
                    collaborators: 'المتعاونون',
                    public_link: 'رابط عام',
                },
                collaborators: {
                    description:
                        'ادعُ متعاونين بصلاحية محرر أو قارئ. يجب أن يكون لديهم حساب FoxalDB بالفعل.',
                    filter: 'تصفية',
                    clear: 'مسح التصفية',
                    no_results_title: 'لا توجد نتائج',
                    no_results_description: 'لا يوجد متعاونون يطابقون التصفية.',
                    role_filter: {
                        trigger: 'الدور',
                        label: 'تصفية حسب الدور',
                        trigger_aria: 'تصفية حسب دور المتعاون',
                    },
                },
                public_link: {
                    title: 'رابط عام',
                    description:
                        'شارك لقطة للقراءة فقط من مخططك مع أي شخص لديه الرابط.',
                    coming_soon: 'قريبًا.',
                },
                loading: 'جارٍ تحميل المتعاونين…',
                retry: 'إعادة المحاولة',
                errors: {
                    load_failed: 'تعذر تحميل المتعاونين.',
                },
                member_actions: {
                    title: 'إجراءات المتعاون',
                    trigger_aria: 'إجراءات المتعاون',
                    role: 'الدور',
                    remove: 'إزالة المتعاون',
                },
            },
        },

        toolbar: {
            zoom_in: 'تكبير',
            zoom_out: 'تصغير',
            save: 'حفظ',
            show_all: 'عرض الكل',
            undo: 'تراجع',
            redo: 'إعادة',
            reorder_diagram: 'ترتيب تلقائي للرسم البياني',
            highlight_overlapping_tables: 'تمييز الجداول المتداخلة',
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'اختر نظام إدارة قواعد البيانات',
                description: 'حدد نظام قاعدة البيانات للمخطط الجديد.',
                search_placeholder: 'البحث عن أنظمة إدارة قواعد البيانات…',
                search_no_results:
                    'لا يوجد نظام إدارة قواعد بيانات يطابق بحثك.',
                clear_search: 'مسح البحث',
                primary_group: 'قواعد البيانات الرئيسية',
                other_group: 'قواعد بيانات أخرى',
            },

            destination: {
                aria_label: 'مكان حفظ المخطط الجديد',
            },

            choose_creation_destination: {
                title: 'أين يجب حفظ هذا المخطط؟',
                description:
                    'اختر ما إذا كنت تريد الإبقاء عليه على هذا الجهاز فقط أو مزامنته مع حساب FoxalDB.',
                device_description:
                    'يُخزَّن في هذا المتصفح فقط. مناسب للمسودات السريعة دون اتصال.',
                online_description:
                    'يُحفظ في حسابك ويُتاح عند تسجيل الدخول من أجهزة أخرى.',
                remember_choice: 'تذكّر اختياري في المرة القادمة',
                back: 'رجوع',
                create: 'إنشاء المخطط',
                save_preference_error_title: 'لم تُحفَظ التفضيلات',
                save_preference_error_description:
                    'تم إنشاء المخطط، لكن لم نتمكن من حفظ الوجهة الافتراضية. يمكنك تغيير ذلك في الإعدادات.',
            },

            choose_intent: {
                title: 'ماذا تريد أن تفعل؟',
                description: 'أنشئ مخططًا جديدًا لـ {{database}}.',
                create_empty: 'إنشاء مخطط فارغ',
                create_empty_description: 'ابدأ من الصفر بإضافة الجداول بنفسك.',
                import: 'استيراد',
                import_description: 'من ملف أو نص ملصق أو قاعدة بياناتك.',
                back: 'رجوع',
            },

            choose_import_method: {
                title: 'كيف تريد الاستيراد؟',
                description: 'اختر مصدرًا لمخطط {{database}}.',
                from_file: 'ملف أو نص ملصق',
                from_file_description: 'SQL وDBML وJSON وأرشيف مشروع (.zip).',
                from_database: 'قاعدة بيانات موجودة',
                from_database_description:
                    'نفّذ استعلامًا في قاعدتك والصق النتيجة.',
                back: 'رجوع',
            },

            import_from_database: {
                title: 'استيراد من قاعدة بيانات موجودة',
                description:
                    'استخدم هذا عندما لا يكون لديك ملف SQL أو DBML. شغّل الاستعلام في قاعدة البيانات ثم الصق النتيجة أدناه.',
                database_edition: 'إصدار قاعدة البيانات',
                edition_regular: 'عادي',
                run_query: 'شغّل هذا الاستعلام في قاعدة البيانات',
                client_sql: 'SQL',
                paste_result: 'الصق النتيجة',
                paste_result_placeholder: 'الصق نتيجة الاستعلام هنا…',
                check_result: 'تحقق من النتيجة',
                valid_result: 'تبدو النتيجة صالحة.',
                invalid_result:
                    'تعذر التحقق من النتيجة. تحقق من المحتوى وحاول مرة أخرى.',
                truncated_result:
                    'قد تكون النتيجة مقطوعة. عدّل إعدادات عميل SQL وأعد تشغيل الاستعلام.',
                waiting_for_result: 'الصق نتيجة الاستعلام للمتابعة.',
                unsupported_database:
                    'استخراج المخطط غير متاح لهذا النوع من قواعد البيانات.',
                import_failed:
                    'تعذر استيراد مخطط قاعدة البيانات. تحقق من النتيجة وحاول مرة أخرى.',
                back: 'رجوع',
                import: 'استيراد',
            },

            import_schema: {
                title: 'الصق المخطط الخاص بك',
                textarea_label: 'محتوى المخطط',
                source_placeholder: 'الصق SQL أو DBML أو JSON، أو أسقط ملفًا…',
                auto_detect_hint: 'سنكتشف التنسيق تلقائيًا.',
                or_divider: 'أو',
                choose_file: 'اختر ملفًا',
                choose_file_or_project: 'اختر ملفًا أو مشروعًا',
                supported_formats_hint:
                    'المدعوم: SQL وDBML وJSON وأرشيف مشروع (.zip)',
                privacy_info: {
                    link_label: 'مزيد من المعلومات…',
                    title: 'الخصوصية والصيغ المدعومة',
                    intro_import:
                        'قبل اختيار ملف، إليك كيفية تعامل FoxalDB مع بياناتك أثناء الاستيراد.',
                    intro_merge:
                        'قبل اختيار ملف، إليك كيفية تعامل FoxalDB مع بياناتك أثناء الدمج. تبقى أرشيفات المشروع على جهازك؛ يُرسل للمقارنة المخطط المُعد فقط.',
                    highlights: {
                        no_execution:
                            'يستخدم الاستيراد التحليل الثابت فقط — لا يتم تنفيذ الكود أبدًا.',
                        no_full_upload:
                            'لا يتم تحميل أرشيفات المشروع الكاملة إلى الخادم أبدًا.',
                        filtered_files:
                            'يتم الاحتفاظ بالملفات ذات الصلة بالمخطط فقط؛ يتم استبعاد .env وvendor/ وnode_modules/ وtests/.',
                    },
                    simple_formats_title: 'SQL وDBML وJSON',
                    simple_formats_description:
                        'تتم المعالجة بالكامل في متصفحك. الحد الأقصى لحجم الملف: {{sizeMb}} ميغابايت.',
                    project_archives_title: 'أرشيفات المشروع (.zip)',
                    project_archives_description:
                        'يُفتح الأرشيف محليًا ويتم استخراج الملفات ذات الصلة بالمخطط فقط. الحد الأقصى لحجم الأرشيف: {{sizeMb}} ميغابايت.',
                    excluded_paths:
                        'لا يتم تضمينها أبدًا: .env وvendor/ وnode_modules/ وtests/ وملفات المصدر الأخرى غير المرتبطة بالمخطط.',
                    table: {
                        framework: 'الإطار',
                        files: 'الملفات المحللة',
                        processing: 'المعالجة',
                        processing_local: 'المتصفح فقط',
                        processing_remote: 'الخادم (يتطلب تسجيل الدخول)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'رجوع',
                },
                change_file_aria: 'تغيير الملف، الحالي: {{name}}',
                selected_file: 'الملف المحدد: {{name}}',
                back: 'رجوع',
                import: 'استيراد',
                mismatch: {
                    title: 'يبدو أن هذا المخطط من نوع {{detected}}، لكنك اخترت {{selected}}.',
                    description:
                        'انتقل إلى نوع قاعدة البيانات المكتشف أو ارجع لاختيار نوع آخر.',
                    switch: 'التبديل إلى {{database}}',
                    go_back: 'رجوع',
                },
                ambiguous: {
                    title: 'اختر نظام إدارة قواعد البيانات المصدر',
                    multiple_dbms_title:
                        'تم اكتشاف عدة أنظمة إدارة قواعد بيانات',
                    selection_help_percentages:
                        'تشير النسب المئوية إلى مؤشر تطابق لهجة SQL لكل نظام إدارة قواعد بيانات.',
                    selection_help_recommended:
                        'تشير النجمة إلى نظام إدارة قواعد البيانات الموصى به.',
                    selection_help_aria: 'مساعدة حول النسب المئوية والتوصية',
                    confidence_explanation:
                        'تُشير النسب المئوية إلى مؤشر التطابق مع لهجة SQL المكتشفة لكل نظام إدارة قواعد بيانات.',
                    description:
                        'تعذر تحديد لهجة SQL تلقائيًا. أكد نظام إدارة قواعد البيانات الذي جاء منه هذا المخطط.',
                    choose_source: 'اختر نظام إدارة قواعد البيانات المصدر',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% ثقة، اكتشاف تلقائي)',
                    recommended_tooltip:
                        'نظام إدارة قواعد بيانات مكتشف تلقائيًا',
                    recommended_aria:
                        '{{database}}، نظام إدارة قواعد بيانات موصى به',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'جاهز لاستيراد هذا المخطط.',
                        mismatch_title: 'عدم تطابق نظام إدارة قواعد البيانات',
                        mismatch_description:
                            'يشير الملف إلى {{detected}}، لكنك اخترت {{selected}}.',
                        unsupported_existing:
                            'يستعيد JSON المخطط مخططًا كاملاً ولا يمكن دمجه في المخطط الحالي. صدّر أو أنشئ مخططًا جديدًا.',
                    },
                    ambiguous: {
                        title: 'اختر نظام إدارة قواعد البيانات للمخطط',
                        description:
                            'حدد الخيار الذي تريد تطبيقه لهذا الاستيراد.',
                        selection_help_percentages:
                            'تشير النسب المئوية إلى مؤشر التطابق لكل نظام إدارة قواعد بيانات.',
                        selection_help_recommended:
                            'تشير النجمة إلى النظام المحدد في الملف.',
                        selection_help_aria:
                            'مساعدة حول النسب المئوية والتوصية',
                        choose_source: 'اختر نظام إدارة قواعد البيانات للمخطط',
                        candidate: '{{database}}',
                        candidate_with_confidence:
                            '{{database}} ({{percent}}%)',
                        candidate_recommended:
                            '{{database}} (من الملف، موصى به)',
                        confidence_badge: '{{percent}}%',
                        recommended_tooltip:
                            'نظام إدارة قواعد البيانات من ملف المخطط',
                        recommended_aria:
                            '{{database}}، نظام إدارة قواعد البيانات من ملف المخطط',
                    },
                },
                detection: {
                    dialect: 'تم اكتشاف {{database}}',
                    dbml: 'تم اكتشاف DBML',
                    metadata_json: 'تم اكتشاف بيانات JSON الوصفية',
                    diagram_json: 'تم اكتشاف JSON للمخطط',
                    invalid_diagram_json: 'JSON مخطط غير صالح',
                    sql_ambiguous_title: 'تم اكتشاف SQL',
                    sql_ambiguous_description: 'تعذر تحديد قاعدة البيانات.',
                    clickhouse_unsupported: 'تم اكتشاف SQL لـ ClickHouse',
                    unsupported: 'تنسيق غير مدعوم',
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
                    analyzing_project: 'جارٍ تحليل أرشيف المشروع…',
                    detected: 'تم اكتشاف مشروع {{framework}}',
                    migrations_found_one: 'تم العثور على {{count}} ترحيل',
                    migrations_found_other: 'تم العثور على {{count}} ترحيلات',
                    schema_files_found_one: 'تم العثور على {{count}} ملف مخطط',
                    schema_files_found_other:
                        'تم العثور على {{count}} ملفات مخطط',
                    model_snapshots_found_one:
                        'تم العثور على {{count}} لقطة نموذج',
                    model_snapshots_found_other:
                        'تم العثور على {{count}} لقطات نموذج',
                    sql_migrations_found_one:
                        'تم العثور على {{count}} ترحيل SQL',
                    sql_migrations_found_other:
                        'تم العثور على {{count}} ترحيلات SQL',
                    migrations_button_one: 'تم العثور على {{count}} ترحيل',
                    migrations_button_other: 'تم العثور على {{count}} ترحيلات',
                    schema_files_button_one: 'تم العثور على {{count}} ملف مخطط',
                    schema_files_button_other:
                        'تم العثور على {{count}} ملفات مخطط',
                    model_snapshots_button_one:
                        'تم العثور على {{count}} لقطة نموذج',
                    model_snapshots_button_other:
                        'تم العثور على {{count}} لقطات نموذج',
                    sql_migrations_button_one:
                        'تم العثور على {{count}} ترحيل SQL',
                    sql_migrations_button_other:
                        'تم العثور على {{count}} ترحيلات SQL',
                    multiple_projects_title:
                        'تم اكتشاف مخططات قواعد بيانات متعددة',
                    multiple_projects_description:
                        'يحتوي هذا الأرشيف على أكثر من مشروع قاعدة بيانات مدعوم. اختر المشروع الذي تريد استيراده.',
                    multiple_database_groups_title:
                        'تم اكتشاف عدة مخططات قاعدة بيانات',
                    multiple_database_groups_description:
                        'يحتوي هذا المشروع على عدة مخططات قاعدة بيانات. اختر المخطط الذي تريد استيراده.',
                    choose_database_group: 'اختر مخطط قاعدة البيانات',
                    group_recommended_aria: '{{label}} موصى به',
                    group_recommended_tooltip: 'المخطط الموصى به',
                    choose_project: 'اختر المشروع',
                    unsupported_project: 'أرشيف مشروع غير مدعوم',
                    unsupported_project_description:
                        'لم نتمكن من العثور على مشروع قاعدة بيانات مدعوم (Laravel أو Prisma أو Drizzle أو Rails أو Entity Framework Core أو Django) في هذا الأرشيف.',
                    project_root: 'جذر المشروع: {{path}}',
                    sign_in_to_import_framework:
                        'سجّل الدخول لاستيراد مشاريع {{framework}} عندما يصبح الاستيراد متاحًا.',
                    remote_processing_notice:
                        'عندما يصبح الاستيراد متاحًا، ستتم معالجة ملفات المخطط ذات الصلة فقط من هذا المشروع.',
                    remote_processing_scope:
                        'لا يتم رفع الأرشيف الكامل أو ملفات المصدر غير ذات الصلة أبدًا.',
                    remote_processing_security:
                        'التحليل ثابت ولا ينفّذ الكود المرفوع.',
                },
                errors: {
                    unreadable_file: 'تعذر قراءة الملف المحدد.',
                    malformed_json: 'تعذر تحليل محتوى JSON.',
                    unsupported: 'هذا التنسيق غير مدعوم لاستيراد المخطط.',
                    diagram_json:
                        'يمكن استيراد JSON للمخطط من خيار ملف المخطط بدلاً من ذلك.',
                    clickhouse_unsupported:
                        'استيراد DDL SQL غير مدعوم لـ ClickHouse. استخدم DBML أو استورد من قاعدة بيانات موجودة.',
                    file_too_large: 'الملف المحدد أكبر من 5 ميغابايت.',
                    archive_too_large:
                        'أرشيف المشروع المحدد أكبر من 50 ميجابايت.',
                    archive_invalid: 'الملف المحدد ليس أرشيف مشروع صالحًا.',
                    unsupported_file_extension:
                        'يُدعم فقط ملفات .sql و.dbml و.json وأرشيفات المشاريع .zip.',
                    import_failed:
                        'تعذر استيراد المخطط. تحقق من المحتوى وحاول مرة أخرى.',
                    invalid_diagram_json:
                        'JSON المخطط غير صالح. تحقق من الملف وحاول مرة أخرى.',
                    invalid_diagram_json_hint: 'تحقق من الملف وحاول مرة أخرى.',
                    project_import: {
                        unauthenticated:
                            'سجّل الدخول لاستيراد إطار المشروع هذا.',
                        parser_unavailable:
                            'لا يمكن استيراد إطار المشروع هذا الآن. حاول لاحقًا.',
                        unsafe_path: 'مسار ملف في حزمة المشروع غير مسموح.',
                        duplicate_path:
                            'حزمة المشروع تحتوي على مسارات ملفات مكررة.',
                        disallowed_file:
                            'تتضمن الحزمة ملفًا غير مسموح به للإطار المحدد.',
                        missing_evidence:
                            'لا تتضمن الحزمة ملفات مخطط كافية للإطار المحدد.',
                        bundle_too_many_files:
                            'حزمة المشروع تحتوي على عدد كبير جدًا من الملفات.',
                        bundle_file_too_large:
                            'أحد ملفات حزمة المشروع كبير جدًا.',
                        bundle_total_too_large:
                            'حزمة المشروع كبيرة جدًا إجمالًا.',
                        parse_failed:
                            'تعذّر تحليل مخطط المشروع. تحقق من الأرشيف وحاول مرة أخرى.',
                        network_failure:
                            'تعذّر إكمال طلب استيراد المشروع. تحقق من الاتصال وحاول مرة أخرى.',
                        remote_failure:
                            'أعاد خدمة استيراد المشروع خطأ غير متوقع. حاول لاحقًا.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS تعليمات',
                    title: 'تعليمات',
                    step_1: 'SQL SERVER < انتقل إلى الأدوات > الخيارات > نتائح الاستعلام',
                    step_2: '(اضبطها على 9999999) XML اذا كنت تستخدم "نتائج إلى الشبكة"، قم بتغيير الحد الاقصى للاحرف المستردة للبيانات غير',
                },
            },

            cancel: 'إلغاء',
            back: 'رجوع',
            empty_diagram: 'قاعدة بيانات فارغة',
            continue: 'متابعة',
            import: 'استيراد',
        },

        share_diagram_dialog: {
            title: 'مشاركة المخطط',
            description:
                'ادعُ المتعاونين بصلاحية محرر أو قارئ. يجب أن يكون لديهم حساب FoxalDB بالفعل.',
            share_button: 'مشاركة',
            empty_members: 'لا يوجد متعاونون بعد.',
            remove: 'إزالة',
            roles: {
                owner: 'المالك',
                editor: 'محرر',
                viewer: 'قارئ',
            },
            add_member: {
                title: 'إضافة متعاون',
                email_label: 'البريد الإلكتروني',
                email_placeholder: 'عنوان البريد الإلكتروني',
                add: 'إضافة',
                adding: 'جارٍ الإضافة…',
                cancel: 'إلغاء',
                success: 'تم تحديث المشاركة.',
                helper: 'يحصل من لديه حساب FoxalDB على الوصول فورًا. وإلا ننشئ دعوة لعنوان البريد هذا. يمكن تغيير الأدوار من لوحة المشاركة.',
            },
            invitations: {
                heading: 'دعوات معلّقة',
                pending: 'معلّقة',
                expired: 'منتهية',
                expires: 'تنتهي في {{date}}',
                resend: 'إعادة الإرسال',
                resending: 'جارٍ إعادة الإرسال…',
                renewed: 'تم تجديد الدعوة.',
                revoke: 'إلغاء الدعوة',
                role_failed: 'تعذر تغيير دور الدعوة.',
                resend_failed: 'تعذر تجديد الدعوة.',
                resend_limited: 'يرجى الانتظار قبل إعادة إرسال هذه الدعوة.',
                revoke_failed: 'تعذر إلغاء الدعوة.',
                load_failed: 'تعذر تحميل الدعوات.',
            },
            errors: {
                load_failed: 'تعذر تحميل المتعاونين.',
                add_failed: 'تعذر إضافة المتعاون.',
                role_failed: 'تعذر تغيير دور المتعاون.',
                remove_failed: 'تعذر إزالة المتعاون.',
            },
        },

        diagram_invitation: {
            title: 'دعوة إلى مخطط',
            loading: 'جارٍ تحميل الدعوة…',
            invited_by: 'الدعوة من',
            diagram: 'المخطط',
            role: 'الدور',
            sent_to: 'أُرسلت إلى',
            expires: 'تنتهي في',
            create_account: 'إنشاء حساب',
            sign_in: 'تسجيل الدخول',
            back: 'رجوع',
            wrong_account:
                'أُرسلت هذه الدعوة إلى {{invitedEmail}}. أنت مسجّل الدخول باسم {{currentEmail}}.',
            switch_account: 'تسجيل الخروج وتبديل الحساب',
            accept: 'قبول الدعوة',
            accepting: 'جارٍ القبول…',
            accepted: 'تم قبول هذه الدعوة بالفعل.',
            open_diagram: 'فتح المخطط',
            expired: 'انتهت صلاحية هذه الدعوة.',
            revoked: 'تم إلغاء هذه الدعوة.',
            invalid: 'رابط الدعوة هذا غير صالح.',
            retry: 'إعادة المحاولة',
            generic_error: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
        },

        diagram_role: {
            owner: 'المالك',
            editor: 'المحرر',
            viewer: 'المشاهد',
        },

        editor_role: {
            view_only: 'عرض فقط',
        },

        open_diagram_dialog: {
            title: 'فتح مخطط',
            description: 'اختر مخططًا لفتحه من القائمة أدناه.',
            tabs: {
                device: 'على هذا الجهاز',
                online: 'عبر الإنترنت',
            },
            local_storage_indicator: {
                description: 'يُخزَّن هذا المخطط في هذا المتصفح فقط.',
            },
            empty: {
                device: 'لا توجد مخططات على هذا الجهاز.',
                online: 'لا توجد مخططات عبر الإنترنت.',
                online_role_filter: 'لا توجد مخططات عبر الإنترنت لهذا الدور.',
            },
            role_filter: {
                all: 'كل الأدوار',
                popover_title: 'تصفية حسب الدور',
                filter_button_aria: 'فتح تصفية الأدوار',
                clear: 'مسح التصفية',
            },
            guest_online_disabled:
                'سجّل الدخول للوصول إلى مخططاتك عبر الإنترنت.',
            table_columns: {
                database: 'قاعدة البيانات',
                name: 'المخطط',
                role: 'الدور',
                created_at: 'تاريخ الإنشاء',
                last_modified: 'تاريخ التعديل',
                tables_count: 'الجداول',
                actions: 'إجراءات',
            },
            cancel: 'إلغاء',
            open: 'فتح',
            new_diagram: 'مخطط جديد',
            put_online: {
                label: 'نشر عبر الإنترنت',
                copy: 'نسخ',
                move: 'نقل',
                sign_in_required: 'سجّل الدخول لنشر هذا المخطط عبر الإنترنت',
            },
            errors: {
                put_online_failed: 'تعذر نشر المخطط عبر الإنترنت.',
                duplicate_failed: 'تعذر نسخ المخطط.',
                copy_to_device_failed: 'تعذر نسخ المخطط إلى هذا الجهاز.',
            },
            diagram_actions: {
                open: 'فتح',
                duplicate: 'نسخ',
                copy_to_device: 'نسخ إلى هذا الجهاز',
                delete: 'حذف',
            },
        },

        export_wizard: {
            filter: {
                back: 'رجوع',
                mode: {
                    none: 'بدون فلتر',
                    current: 'الفلتر الحالي',
                    custom: 'فلتر مخصص',
                    saved: 'فلتر محفوظ',
                },
                trigger: {
                    none: 'فلتر التصدير',
                    current: 'فلتر المحرر الحالي',
                    custom: 'فلتر تصدير مخصص',
                    saved: 'فلتر محفوظ: {{name}}',
                    saved_missing: 'الفلتر المحفوظ غير متاح',
                },
                custom: {
                    use_draft: 'استخدام هذا الفلتر المخصص',
                },
                saved: {
                    search_placeholder: 'البحث في الفلاتر…',
                    search_aria: 'البحث في الفلاتر المحفوظة',
                    empty: 'لا توجد فلاتر محفوظة بعد.',
                    invalid: 'هذا الفلتر المحفوظ غير صالح لهذا المخطط.',
                },
                block: {
                    custom_inactive: 'أضف شرطًا كاملاً أو اختر وضع فلتر آخر.',
                    current_inactive: 'فلتر المحرر فارغ. اختر فلتر تصدير آخر.',
                    saved_missing: 'هذا الفلتر المحفوظ لم يعد متاحًا.',
                    saved_invalid: 'لا يمكن تطبيق هذا الفلتر المحفوظ.',
                    too_complex: 'هذا الفلتر معقد جدًا للتصدير.',
                    invalid_references:
                        'يشير هذا الفلتر إلى عناصر مفقودة في المخطط.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_zero:
                        'لا توجد قيود CHECK مستبعدة من هذا التصدير',
                    trigger_aria_one:
                        '{{count}} قيد CHECK مستبعد من هذا التصدير',
                    trigger_aria_two:
                        'قيدا CHECK اثنان مستبعدان من هذا التصدير',
                    trigger_aria_few:
                        '{{count}} قيود CHECK مستبعدة من هذا التصدير',
                    trigger_aria_many:
                        '{{count}} قيد CHECK مستبعد من هذا التصدير',
                    trigger_aria_other:
                        '{{count}} قيد CHECK مستبعد من هذا التصدير',
                },
                tooltip: {
                    title_zero: 'لا توجد قيود CHECK مستبعدة',
                    title_one: '{{count}} قيد CHECK مستبعد',
                    title_two: 'قيدا CHECK اثنان مستبعدان',
                    title_few: '{{count}} قيود CHECK مستبعدة',
                    title_many: '{{count}} قيد CHECK مستبعد',
                    title_other: '{{count}} قيد CHECK مستبعد',
                    excluded_field_zero:
                        'لا توجد قيود تستخدم حقولًا مستبعدة بواسطة الفلتر.',
                    excluded_field_one:
                        'يستخدم هذا القيد حقلاً مستبعدًا بواسطة الفلتر.',
                    excluded_field_two:
                        'يستخدم هذان القيدان حقولًا مستبعدة بواسطة الفلتر.',
                    excluded_field_few:
                        'تستخدم هذه القيود حقولًا مستبعدة بواسطة الفلتر.',
                    excluded_field_many:
                        'تستخدم هذه القيود حقولًا مستبعدة بواسطة الفلتر.',
                    excluded_field_other:
                        'تستخدم هذه القيود حقولًا مستبعدة بواسطة الفلتر.',
                    unverified_zero:
                        'لا توجد قيود تعذّر تحديد حقولها بشكل مؤكد.',
                    unverified_one:
                        'تعذّر تحديد الحقول المستخدمة في هذا القيد بشكل مؤكد.',
                    unverified_two:
                        'تعذّر تحديد الحقول المستخدمة في هذين القيدين بشكل مؤكد.',
                    unverified_few:
                        'تعذّر تحديد الحقول المستخدمة في هذه القيود بشكل مؤكد.',
                    unverified_many:
                        'تعذّر تحديد الحقول المستخدمة في هذه القيود بشكل مؤكد.',
                    unverified_other:
                        'تعذّر تحديد الحقول المستخدمة في هذه القيود بشكل مؤكد.',
                    invalid_expression_zero:
                        'لا توجد قيود تعذّر التحقق من صحتها.',
                    invalid_expression_one: 'تعذّر التحقق من صحة هذا القيد.',
                    invalid_expression_two: 'تعذّر التحقق من صحة هذين القيدين.',
                    invalid_expression_few: 'تعذّر التحقق من صحة هذه القيود.',
                    invalid_expression_many: 'تعذّر التحقق من صحة هذه القيود.',
                    invalid_expression_other: 'تعذّر التحقق من صحة هذه القيود.',
                    local_policy:
                        'تحليل CHECK غير متاح للمخططات المحلية عند تصدير جداول جزئية.',
                    service_unavailable:
                        'خدمة التحليل غير متاحة مؤقتًا. استُبعدت القيود غير المتحقق منها احتياطًا.',
                    unsupported_dialect: 'تحليل CHECK غير مدعوم لهذا اللهجة.',
                    resource_limit:
                        'المخطط كبير جدًا للتحليل. استُبعدت القيود غير المتحقق منها.',
                    show_details: 'انقر للاطلاع على التفاصيل.',
                },
                popover: {
                    title_zero: 'لا توجد قيود CHECK مستبعدة ({{count}})',
                    title_one: 'قيد CHECK مستبعد ({{count}})',
                    title_two: 'قيدا CHECK مستبعدان ({{count}})',
                    title_few: 'قيود CHECK مستبعدة ({{count}})',
                    title_many: 'قيد CHECK مستبعد ({{count}})',
                    title_other: 'قيد CHECK مستبعد ({{count}})',
                    close_aria: 'إغلاق تفاصيل استبعاد CHECK',
                },
                detail: {
                    excluded_field_one: 'حقل مستبعد بواسطة الفلتر: {{field}}',
                    excluded_fields_other:
                        'حقول مستبعدة بواسطة الفلتر: {{fields}}',
                    excluded_field_unknown:
                        'يستخدم هذا القيد حقولًا مستبعدة بواسطة الفلتر.',
                    unverified: 'تعذّر تحديد تبعيات هذا القيد.',
                    invalid_expression: 'تعذّر التحقق من صحة هذا القيد.',
                    unsupported_dialect: 'تحليل CHECK غير مدعوم لهذا اللهجة.',
                    analysis_unavailable:
                        'تعذّر التحقق من هذا القيد لهذا التصدير.',
                    resource_limit:
                        'تعذّر تحليل هذا القيد لأن المخطط تجاوز حدود التحليل.',
                },
            },
            title: 'تصدير',
            description: 'اختر تنسيقًا لتصدير مخططك.',
            back: 'رجوع',
            export: 'تصدير',
            generated_files: {
                close_preview: 'إغلاق المعاينة',
                close_preview_aria: 'إغلاق معاينة الملف',
            },
            sql: {
                target_step: {
                    title: 'تصدير SQL',
                    description:
                        'اختر قاعدة بيانات مستهدفة لمخطط {{database}}.',
                    source_label: 'قاعدة البيانات المصدر: {{database}}',
                    same_dialect_description: 'تصدير كـ DDL لـ {{database}}',
                    cross_dialect_description:
                        'تحويل من {{source}} إلى {{target}}',
                },
                unsupported_source: {
                    title: 'تصدير SQL غير متاح لـ {{database}}',
                    description:
                        'تصدير SQL الحتمي غير مدعوم لهذا نوع قاعدة البيانات في FoxalDB.',
                },
                preview_step: {
                    title: 'معاينة SQL',
                    description: 'راجع السكربت المُنشأ لـ {{database}}.',
                    target_label: 'الهدف: {{database}}',
                    generating: 'جارٍ إنشاء SQL لـ {{database}}...',
                    download: 'تنزيل SQL',
                    error: 'تعذر إنشاء SQL. يرجى المحاولة مرة أخرى.',
                    empty: 'لم يتم إنشاء SQL للمخطط الحالي.',
                },
            },
            sections: {
                database: 'قاعدة البيانات',
                framework: 'إطار العمل',
                portable: 'مخطط',
                visual: 'مرئي',
            },
            targets: {
                unsupported_framework:
                    'تصدير {{framework}} غير متوافق مع نظام إدارة قواعد بيانات المخطط',
                sql: {
                    title: 'SQL',
                    description: 'سكربت DDL لقاعدة البيانات للمخطط الحالي',
                    description_generic: 'سكربت DDL لقاعدة البيانات',
                },
                dbml: {
                    title: 'DBML',
                    description: 'ملف مخطط DBML محمول',
                    coming_soon:
                        'تصدير الملف قريبًا. اعرض وانسخ DBML من اللوحة الجانبية.',
                },
                framework: {
                    coming_soon: 'مخطط لمرحلة تصدير مستقبلية.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'ملف مخطط FoxalDB محمول',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'أرشيف ZIP لترحيلات Laravel',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'تصدير مخطط Prisma',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'تصدير Entity Framework Core',
                },
                rails: {
                    title: 'Rails',
                    description: 'تصدير مخطط Ruby on Rails',
                },
                django: {
                    title: 'Django',
                    description: 'تصدير تطبيق Django 6.1 جاهز للدمج',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'تصدير حزمة مخطط Drizzle 0.45',
                },
                png: {
                    title: 'PNG',
                    description: 'صورة نقطية',
                },
                jpg: {
                    title: 'JPG',
                    description: 'صورة نقطية',
                },
                svg: {
                    title: 'SVG',
                    description: 'لقطة SVG للمخطط',
                },
            },
            dbml: {
                preview_step: {
                    description: 'راجع مخطط DBML المُنشأ.',
                    generating: 'جارٍ إنشاء DBML...',
                    download: 'تنزيل DBML',
                    error: 'تعذر إنشاء DBML. يرجى المحاولة مرة أخرى.',
                    empty: 'لم يتم إنشاء DBML للمخطط الحالي.',
                },
            },
            json: {
                download_step: {
                    description: 'صدّر نسخة قابلة للنقل من هذا المخطط.',
                    explanation:
                        'يتم تصدير المخطط بالكامل. استيراد هذا الملف ينشئ مخططًا جديدًا ولا يستبدل المخطط الحالي.',
                    filename_label: 'اسم الملف: {{filename}}',
                    download: 'تنزيل JSON',
                    loading: 'جارٍ تحميل معاينة JSON...',
                    empty: 'لا توجد جداول أو طرق عرض تطابق مرشح التصدير الحالي.',
                },
            },
            visual: {
                preview: {
                    title: 'معاينة',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'لا توجد جداول أو طرق عرض تطابق مرشح التصدير الحالي.',
                },
                options_step: {
                    description: 'اختر كيفية تصدير صورة {{format}} هذه.',
                    explanation: 'صدّر صورة مخطط مُصفّاة مع معاينة مباشرة.',
                    show_views: 'إظهار طرق العرض',
                    show_views_description:
                        'تضمين طرق عرض قاعدة البيانات التي تمر عبر مرشح التصدير.',
                    show_areas: 'إظهار المناطق',
                    show_areas_description:
                        'رسم إطارات مناطق حول الجداول المجمّعة. إخفاء المناطق لا ينقل الجداول.',
                    show_notes: 'إظهار الملاحظات',
                    show_notes_description:
                        'تضمين ملاحظات المخطط على الصورة المُصدَّرة.',

                    filename_label: 'اسم الملف: {{filename}}',
                    extent_label: 'منطقة التصدير',
                    extent_diagram: 'المخطط الكامل',
                    extent_diagram_description:
                        'تضمين المخطط المعروض بالكامل، بما في ذلك الجداول خارج العرض الحالي.',
                    extent_viewport: 'العرض الحالي',
                    extent_viewport_description:
                        'تصدير ما يظهر حالياً على اللوحة فقط.',
                    scale_label: 'المقياس',
                    scale_description:
                        'اضرب دقة التصدير.\n2x يضاعف العرض والارتفاع بالبكسل.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'تضمين نقش الخلفية',
                    pattern_description: 'إضافة نقش شبكة خفيف إلى الخلفية.',
                    transparent: 'خلفية شفافة',
                    transparent_description: 'تصدير PNG بدون لون خلفية ثابت.',
                    svg_limitation:
                        'ملف SVG هذا لقطة للمخطط مخصصة للمتصفح،\nوليس ملفاً متجهاً قابلاً للتحرير بالكامل.',
                    svg_limitation_aria: 'حول قيود تصدير SVG',
                    export: 'تصدير',
                    generating: 'جارٍ إنشاء الصورة...',
                    error: 'تعذر تصدير الصورة. يرجى المحاولة مرة أخرى.',
                    error_canvas: 'تعذر العثور على لوحة المخطط للتصدير.',
                    error_too_large:
                        'هذا المخطط كبير جداً للتصدير بمقياس {{scale}}. خفّض المقياس أو صدّر العرض الحالي.',
                    error_empty: 'لا يوجد شيء للتصدير على اللوحة.',
                },
            },
            prisma: {
                unsupported_database:
                    'تصدير Prisma غير متاح لنوع قاعدة البيانات الحالي.',
                version_step: {
                    title: 'إصدار Prisma',
                    description:
                        'اختر الإصدار الرئيسي من Prisma لتصدير schema.prisma.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'موصى به',
                    prisma_6: 'Prisma 6',
                    continue: 'متابعة',
                },
                preview_step: {
                    description: 'راجع مخطط Prisma المُنشأ.',
                    generating: 'جارٍ إنشاء مخطط Prisma...',
                    download: 'تنزيل schema.prisma',
                    generation_error:
                        'تعذر إنشاء مخطط Prisma. يرجى المحاولة مرة أخرى.',
                    empty: 'لم يتم إنشاء مخطط Prisma للمخطط الحالي.',
                    limitations: 'قيود',
                    errors: {
                        unsupported_database:
                            'تصدير Prisma غير مدعوم لهذا نوع قاعدة البيانات.',
                        empty_diagram:
                            'لا يحتوي المخطط على جداول قابلة للتصدير.',
                        invalid_primary_key:
                            'يحتوي أحد الجداول على إعداد مفتاح أساسي غير صالح.',
                        unsupported_structural_field:
                            'يستخدم مفتاح أساسي أو خارجي نوع حقل غير مدعوم.',
                        invalid_enum: 'تعذر تصدير تعريف enum.',
                    },
                    notes: {
                        view_skipped:
                            'لا تُصدَّر عروض قاعدة البيانات إلى مخططات Prisma.',
                        schema_namespace_unsupported:
                            'لا تُعرَّض مخططات/مساحات أسماء الجداول في هذا التصدير.',
                        unsupported_field_omitted:
                            'تم حذف بعض الحقول غير المدعومة.',
                        unsupported_default_omitted:
                            'تم حذف بعض القيم الافتراضية غير المدعومة.',
                        unsupported_index_omitted: 'تم حذف بعض الفهارس.',
                        relation_skipped: 'تعذر تصدير علاقة.',
                        relation_degraded: 'تم تصدير علاقة بدرجة دقة أقل.',
                        composite_fk_unsupported:
                            'المفاتيح الخارجية المركبة غير مدعومة.',
                        many_to_many_label_only:
                            'تُصدَّر علاقات many-to-many بدون جدول ربط كتسمية فقط.',
                        set_null_omitted:
                            'تم حذف ON DELETE SET NULL حيث لا يُدعم.',
                        enum_skipped: 'تعذر تصدير enum.',
                        composite_type_skipped: 'تعذر تصدير نوع مركب.',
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
                    'تصدير EF Core غير متاح لنوع قاعدة البيانات الحالي.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'حول تصدير EF Core هذا',
                    export_info:
                        'ينشئ هذا التصدير مشروع نموذج EF Core 10 (.NET 10).\nلا تتضمن الترحيلات.\nأنشئها محليًا باستخدام EF Core CLI من المشروع المُصدَّر.',
                    explanation:
                        'صدّر مشروع نموذج EF Core 10 (.NET 10). يُستنتج مزوّد قاعدة البيانات من المخطط الحالي. لا تُنشأ الترحيلات؛ يمكنك إنشاؤها محليًا من المشروع المُصدَّر.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'المزوّد: {{provider}}',
                    migrations_not_generated:
                        'لا يتضمن هذا التصدير ترحيلات. استخدم المشروع المُنشأ لإنشاء الترحيلات محليًا عبر واجهة سطر أوامر EF Core.',
                    namespace: 'فضاء الأسماء',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'فضاء أسماء C# الجذر للمشروع المُنشأ.\nاتركه فارغًا ليختار الخادم واحدًا من اسم المخطط.',
                    namespace_help_aria: 'مساعدة مساحة الاسم',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'اسم صنف DbContext.\nاتركه فارغًا لاستخدام AppDbContext.',
                    db_context_help_aria: 'مساعدة DbContext',
                    export: 'تصدير',
                    generating: 'جارٍ إنشاء مشروع EF Core…',
                    error_rate_limited:
                        'طلبات تصدير كثيرة جدًا. يُرجى الانتظار قليلًا ثم المحاولة مرة أخرى.',
                    error_unexpected:
                        'تعذّر تصدير مشروع EF Core. يُرجى المحاولة مرة أخرى.',
                    error_semantic: 'تعذّر إنشاء مشروع EF Core.',
                    error_unauthenticated:
                        'يجب تسجيل الدخول لتصدير مشاريع EF Core.',

                    errors: {
                        empty_diagram:
                            'لا يحتوي المخطط على جداول قابلة للتصدير.',
                    },
                },
                result_step: {
                    description: 'راجع مشروع EF Core المُنشأ.',
                    success: 'تم إنشاء مشروع EF Core.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'المزوّد: {{provider}}',
                    generated_files: 'الملفات المُنشأة ({{count}})',
                    notes: 'ملاحظات',
                    download_zip: 'تنزيل ZIP',
                    error_unsafe_path:
                        'يحتوي التصدير على مسار ملف غير آمن ولم يتم تنزيله.',
                    error_empty_files: 'لم يتضمن التصدير أي ملفات.',
                },
            },
            rails: {
                unsupported_database:
                    'تصدير Rails غير متاح لنوع قاعدة البيانات الحالي.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'حول تصدير Rails هذا',
                    export_info:
                        'هذا التصدير أساس للمخطط الحالي في Rails 8.1، وليس سجل ترحيلات معاد بناءه. طبّقه على تطبيق Rails جديد أو قائم وفق ملف README المُنشأ.',
                    explanation:
                        'هذا التصدير أساس للمخطط الحالي في Rails 8.1، وليس سجل ترحيلات معاد بناءه. طبّقه على تطبيق Rails جديد أو قائم وفق ملف README المُنشأ.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'المزوّد: {{provider}}',
                    generating: 'جارٍ إنشاء حزمة Rails…',
                    success: 'تم إنشاء حزمة Rails 8.1.',
                    generated_files: 'الملفات المُنشأة ({{count}})',
                    notes_heading: 'ملاحظات',
                    notes: railsExportNoteMessages,
                    download_zip: 'تنزيل ZIP',
                    retry: 'إعادة المحاولة',
                    error_semantic: 'تعذّر إنشاء حزمة Rails.',
                    error_unauthenticated: 'يجب تسجيل الدخول لتصدير حزم Rails.',
                    error_invalid_request:
                        'تعذّر تصدير المخطط. قد يكون غير صالح أو كبيرًا جدًا.',
                    error_rate_limited:
                        'طلبات تصدير كثيرة جدًا. يُرجى الانتظار قليلًا ثم المحاولة مرة أخرى.',
                    error_unexpected:
                        'تعذّر تصدير حزمة Rails. يُرجى المحاولة مرة أخرى.',
                    error_unsafe_path:
                        'يحتوي التصدير على مسار ملف غير آمن ولم يُنزَّل.',
                    error_empty_files: 'لم يتضمن التصدير أي ملفات.',
                    error_invalid_package:
                        'الحزمة المُنشأة غير صالحة ولم تُنزَّل.',

                    errors: {
                        empty_diagram:
                            'لا يحتوي المخطط على جداول قابلة للتصدير.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'تصدير Django يدعم حاليًا PostgreSQL وMySQL وMariaDB وSQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'حول تصدير Django هذا',
                    export_info:
                        'هذا التصدير تطبيق Django جاهز للدمج (`foxaldb_models`). 0001_initial.py هو ترحيل أولي للمخطط الحالي، وليس تاريخ ترحيل Django مُعاد بناؤه. يغطي التحقق أثناء التشغيل مقابل Django 6.1.3 كلاً من SQLite وPostgreSQL وMySQL وMariaDB.',
                    explanation:
                        'هذا التصدير تطبيق Django جاهز للدمج (`foxaldb_models`). 0001_initial.py هو ترحيل أولي للمخطط الحالي، وليس تاريخ ترحيل Django مُعاد بناؤه. يغطي التحقق أثناء التشغيل مقابل Django 6.1.3 كلاً من SQLite وPostgreSQL وMySQL وMariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'المزوّد: {{provider}}',
                    package_type:
                        'الحزمة: تطبيق Django جاهز للدمج (`foxaldb_models`)',
                    generating: 'جارٍ إنشاء حزمة Django…',
                    success: 'تم إنشاء حزمة Django 6.1.',
                    generated_files: 'الملفات المُنشأة ({{count}})',
                    notes_heading: 'ملاحظات',
                    warnings_heading: 'تحذيرات ({{count}})',
                    adaptations_heading_one: 'تكييف تقني',
                    adaptations_heading_other: 'تكييفات تقنية ({{count}})',
                    path_label: 'المسار: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'تنزيل ZIP',
                    retry: 'إعادة المحاولة',
                    error_semantic: 'تعذّر إنشاء حزمة Django.',
                    error_unauthenticated:
                        'يجب تسجيل الدخول لتصدير حزم Django.',
                    error_invalid_request:
                        'تعذّر تصدير المخطط. قد يكون غير صالح أو كبيرًا جدًا.',
                    error_rate_limited:
                        'طلبات تصدير كثيرة جدًا. يرجى الانتظار قليلًا ثم المحاولة مرة أخرى.',
                    error_unexpected:
                        'فشل تصدير Django على الخادم. يرجى المحاولة مرة أخرى.',
                    error_network:
                        'تعذّر الوصول إلى الخادم. تحقق من اتصالك ثم حاول مرة أخرى.',
                    error_unsafe_path:
                        'يحتوي التصدير على مسار ملف غير آمن ولم يُنزَّل.',
                    error_empty_files: 'لم يتضمّن التصدير أي ملفات.',
                    error_invalid_package:
                        'الحزمة المُنشأة غير صالحة ولم تُنزَّل.',
                    errors: {
                        unsupported_database:
                            'تصدير Django غير متاح لهذا النوع من قواعد البيانات.',
                        empty_diagram:
                            'المخطط لا يحتوي على جداول قابلة للتصدير.',
                        unsupported_structural_field:
                            'لا يمكن تمثيل حقل مفتاح أساسي على «{{path}}» في Django.',
                        mysql_catalog_collision:
                            'تتعارض catalogs MySQL بعد إزالة catalog لـ «{{path}}».',
                        mariadb_catalog_collision:
                            'تتعارض catalogs MariaDB بعد إزالة catalog لـ «{{path}}».',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'يدعم تصدير Drizzle حاليًا PostgreSQL وMySQL وMariaDB وSQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'حول تصدير Drizzle هذا',
                    export_info:
                        'هذا التصدير حزمة مخطط Drizzle. schema.ts هو مصدر الحقيقة. drizzle.config.ts خالٍ من بيانات الاعتماد (اللهجة ومسار المخطط ودليل الإخراج فقط). لا يُعاد بناء تاريخ ترحيل SQL. يغطي التحقق أثناء التشغيل بواسطة drizzle-kit كلاً من SQLite وPostgreSQL وMySQL وMariaDB.',
                    explanation:
                        'هذا التصدير حزمة مخطط Drizzle. schema.ts هو مصدر الحقيقة. drizzle.config.ts خالٍ من بيانات الاعتماد (اللهجة ومسار المخطط ودليل الإخراج فقط). لا يُعاد بناء تاريخ ترحيل SQL. يغطي التحقق أثناء التشغيل بواسطة drizzle-kit كلاً من SQLite وPostgreSQL وMySQL وMariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'المزوّد: {{provider}}',
                    package_type:
                        'الحزمة: مخطط Drizzle (schema.ts + drizzle.config.ts)',
                    generating: 'جارٍ إنشاء حزمة Drizzle…',
                    success: 'تم إنشاء حزمة Drizzle.',
                    generated_files: 'الملفات المُنشأة ({{count}})',
                    notes_heading: 'ملاحظات',
                    warnings_heading: 'تحذيرات ({{count}})',
                    adaptations_heading_one: 'تكييف تقني',
                    adaptations_heading_other: 'تكييفات تقنية ({{count}})',
                    path_label: 'المسار: {{path}}',
                    unknown_note: 'أُرجعت ملاحظة تصدير إضافية وتعذّر توطينها.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'تنزيل ZIP',
                    retry: 'إعادة المحاولة',
                    error_semantic: 'تعذّر إنشاء حزمة Drizzle.',
                    error_unauthenticated:
                        'يجب تسجيل الدخول لتصدير حزم Drizzle.',
                    error_invalid_request:
                        'تعذّر تصدير المخطط. قد يكون غير صالح أو كبيرًا جدًا.',
                    error_rate_limited:
                        'طلبات تصدير كثيرة جدًا. يرجى الانتظار قليلًا ثم المحاولة مرة أخرى.',
                    error_unexpected:
                        'فشل تصدير Drizzle على الخادم. يرجى المحاولة مرة أخرى.',
                    error_network:
                        'تعذّر الوصول إلى الخادم. تحقق من اتصالك ثم حاول مرة أخرى.',
                    error_unsafe_path:
                        'يحتوي التصدير على مسار ملف غير آمن ولم يُنزَّل.',
                    error_empty_files: 'لم يتضمّن التصدير أي ملفات.',
                    error_invalid_package:
                        'الحزمة المُنشأة غير صالحة ولم تُنزَّل.',
                    errors: {
                        unsupported_database:
                            'تصدير Drizzle غير متاح لهذا النوع من قواعد البيانات.',
                        empty_diagram:
                            'المخطط لا يحتوي على جداول قابلة للتصدير.',
                        unsupported_structural_field:
                            'لا يمكن تمثيل حقل مفتاح أساسي أو هيكلي على «{{path}}» في Drizzle.',
                        mysql_catalog_collision:
                            'تحتوي عدة كتالوجات MySQL على الجدول الفعلي نفسه «{{path}}» ولا يمكن تسطيحها بأمان في مخطط Drizzle MySQL واحد.',
                        mariadb_catalog_collision:
                            'تحتوي عدة كتالوجات MariaDB على الجدول الفعلي نفسه «{{path}}» ولا يمكن تسطيحها بأمان في مخطط Drizzle MariaDB واحد.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description: 'اختر كيفية تصدير ترحيلات Laravel.',
                    explanation:
                        'أنشئ أرشيف ZIP لملفات ترحيل Laravel من المخطط الحالي.',
                    filename_label: 'اسم الملف: {{filename}}',
                    laravel_version: 'إصدار Laravel',
                    version_recommended: 'موصى به',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'إصدار Legacy',
                    legacy_warning_description:
                        'لم يعد إصدار Laravel هذا يتلقى إصلاحات أمنية. يتم التحقق من بنية الترحيلات، لكن تنفيذها على هذا الإصدار لم يعد يُختبر تلقائيًا.',
                    include_indexes: 'تضمين فهارس الجدول',
                    include_indexes_description:
                        'تصدير تعريفات الفهارس الصريحة.\nقيود التفرّد على مستوى الحقل تُضمَّن دائماً.',
                    include_foreign_keys: 'تضمين المفاتيح الأجنبية',
                    include_foreign_keys_description:
                        'تصدير ملفات ترحيل منفصلة للمفاتيح الأجنبية.',
                    export: 'تصدير',
                    generating: 'جارٍ إنشاء ترحيلات Laravel...',
                    error: 'تعذر تصدير ترحيلات Laravel. يرجى المحاولة مرة أخرى.',
                    error_unauthenticated:
                        'يجب تسجيل الدخول لتصدير ترحيلات Laravel.',
                    error_forbidden: 'ليست لديك صلاحية تصدير هذا المخطط.',
                    error_not_found: 'تعذر العثور على هذا المخطط.',
                    error_empty: 'هذا المخطط لا يحتوي على جداول قابلة للتصدير.',
                    error_invalid:
                        'تعذر تصدير المخطط. تحقق من المخطط ثم حاول مرة أخرى.',
                    error_network:
                        'تعذر الوصول إلى الخادم. تحقق من اتصالك ثم حاول مرة أخرى.',
                },
            },
        },

        export_dialog: {
            title: 'تصدير',
            description: 'اختر تنسيقًا لتصدير مخططك.',
            schema_code_section: 'المخطط / الكود',
            visual_section: 'مرئي',
            sql: {
                title: 'SQL',
                description: 'سكربت DDL لقاعدة البيانات للمخطط الحالي',
                description_generic: 'سكربت DDL لقاعدة البيانات',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'تصدير الملف قريبًا. اعرض وانسخ DBML من اللوحة الجانبية.',
            },
            diagram_json: {
                title: 'مخطط JSON',
                description: 'ملف مخطط FoxalDB قابل للنقل',
            },
            laravel_migrations: {
                title: 'ترحيلات Laravel',
                description: 'أرشيف ZIP لترحيلات Laravel',
            },
            png: {
                title: 'PNG',
                description: 'صورة نقطية',
            },
            jpg: {
                title: 'JPG',
                description: 'صورة نقطية',
            },
            svg: {
                title: 'SVG',
                description: 'صورة متجهة',
            },
        },

        export_sql_dialog: {
            title: 'SQL تصدير',
            description:
                '{{databaseType}} صدّر مخطط الرسم البياني إلى برنامج نصي لـ',
            close: 'إغلاق',
            loading: {
                text: '...{{databaseType}} ل SQL يقوم الذكاء الاصطناعي بإنشاء',
                description: 'هذا قد يستغرق 30 ثانية',
            },
            error: {
                message:
                    'حدث خطأ أثناء إنشاء سكربت SQL. يُرجى المحاولة مرة أخرى لاحقاً.',
                description:
                    ' الخاصة بك. راجع الدليل <0>هنا</0> OPENAI_TOKEN لا تتردد في استخدام',
            },
        },

        create_relationship_dialog: {
            title: 'إنشاء علاقة',
            primary_table: 'الجدول الأساسي',
            primary_field: 'الحقل الأساسي',
            referenced_table: 'الجدول المرتبط',
            referenced_field: 'الحقل المرتبط',
            primary_table_placeholder: 'حدد الجدول',
            primary_field_placeholder: 'حدد الحقل',
            referenced_table_placeholder: 'حدد الجدول',
            referenced_field_placeholder: 'حدد الحقل',
            no_tables_found: 'لم يتم العثور على جداول',
            no_fields_found: 'لم يتم العثور على حقول',
            create: 'إنشاء',
            cancel: 'إلغاء',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'يبدو أن هذا المخطط من نوع {{detected}}، لكن هذا المخطط الحالي من نوع {{selected}}.',
                    description:
                        'استيراد عبر قواعد بيانات مختلفة غير مدعوم بعد.',
                    cancel: 'إلغاء',
                },
                ambiguous: {
                    description:
                        'تعذر تحديد لغة SQL تلقائياً. أكد كيفية تفسير هذا المخطط لمخطط {{selected}} الحالي.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'اختر مخططاً',
            description:
                '.يتم حالياً عرض مخططات متعددة. اختر واحداً للجدول الجديد',
            cancel: 'إلغاء',
            confirm: 'تأكيد',
        },

        update_table_schema_dialog: {
            title: 'تغيير المخطط',
            description: '"{{tableName}}" تحديث مخطط الجدول',
            cancel: 'إلغاء',
            confirm: 'تغيير',
        },
        create_table_schema_dialog: {
            title: 'إنشاء مخطط جديد',
            description:
                'لا توجد مخططات حتى الآن. قم بإنشاء أول مخطط لتنظيم جداولك.',
            create: 'إنشاء',
            cancel: 'إلغاء',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'تعذر فتح هذا المخطط. تحقق من اتصالك وحاول مرة أخرى.',
                load_local_failed:
                    'تعذر تحميل المخطط على هذا الجهاز. يرجى المحاولة مرة أخرى.',
                load_remote_failed:
                    'تعذر تحميل مخططاتك عبر الإنترنت. يرجى المحاولة مرة أخرى.',
                session_restore_failed:
                    'تعذر استعادة جلستك. يرجى المحاولة مرة أخرى.',
            },
            recovery: {
                retry: 'إعادة المحاولة',
            },
        },
        export_diagram_dialog: {
            title: 'تصدير المخطط',
            description: ':اختر التنسيق للتصدير',
            format_json: 'JSON',
            cancel: 'إلغاء',
            export: 'تصدير',
            error: {
                title: 'حدث خطأ أثناء التصدير',
                description: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
            },
        },
        import_diagram_dialog: {
            title: 'استعادة المخطط',
            description:
                'ارفع ملف JSON لنسخة احتياطية من المخطط. يُنشئ ذلك مخططًا جديدًا ولا يستبدل المخطط المفتوح ولا يدمج فيه.',
            cancel: 'إلغاء',
            import: 'استعادة',
            error: {
                title: 'تعذر استعادة المخطط',
                description: '.',
            },
        },
        import_dbml_dialog: {
            // TODO: Translate
            title: 'Import DBML',
            example_title: 'Import Example DBML',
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
            one_to_one: 'واحد إلى واحد',
            one_to_many: 'واحد إلى متعدد',
            many_to_one: 'متعدد إلى واحد',
            many_to_many: 'متعدد إلى متعدد',
        },

        canvas_context_menu: {
            new_table: 'جدول جديد',
            new_view: 'عرض جديد',
            new_relationship: 'علاقة جديدة',
            // TODO: Translate
            new_area: 'منطقة جديدة',
            new_note: 'ملاحظة جديدة',
        },

        table_node_context_menu: {
            edit_table: 'تعديل الجدول',
            duplicate_table: 'نسخ الجدول',
            delete_table: 'حذف الجدول',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'نقل إلى منطقة',
            no_area: 'بدون منطقة',
        },

        snap_to_grid_tooltip: '({{key}} مغنظة الشبكة (اضغط مع الاستمرار على',

        editing_conflict: {
            one: '{{name}} يعدّل هذا أيضاً.',
            two: '{{name1}} و{{name2}} يعدّلان هذا أيضاً.',
            many: '{{name}} و{{count}} آخرون يعدّلون هذا أيضاً.',
            fallback_name: 'متعاون',
            last_writer_wins:
                'التغييرات غير مقفلة. التعديل المحفوظ الأخير هو الذي يسود.',
        },

        tool_tips: {
            double_click_to_edit: 'انقر مرتين للتعديل',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'صمّم مخططات قواعد البيانات، واعرضها وشاركها.',
                support:
                    'ابدأ مباشرة في المتصفح، أو سجّل الدخول لحفظ مخططاتك عبر الإنترنت والتعاون.',
                guest_note: 'بدون حساب، تبقى مخططاتك في هذا المتصفح.',
                online_diagram: 'سجّل الدخول لفتح هذا المخطط عبر الإنترنت.',
            },
            dialog: {
                account_title: 'الحساب',
                login_title: 'تسجيل الدخول إلى FoxalDB',
                register_title: 'إنشاء حساب FoxalDB',
                account_description: 'إدارة جلستك الحالية.',
                login_description:
                    'سجّل الدخول لحفظ المزيد من المخططات ومزامنتها.',
                register_description: 'أنشئ حسابًا لحفظ المزيد من المخططات.',
                checking_session: 'جارٍ التحقق من الجلسة...',
                continue_without_account: 'المتابعة بدون حساب',
                back: 'رجوع',
            },
            login: {
                title: 'تسجيل الدخول',
                email_label: 'البريد الإلكتروني',
                password_label: 'كلمة المرور',
                submit: 'تسجيل الدخول',
                submitting: 'جارٍ تسجيل الدخول...',
                switch_to_register: 'إنشاء حساب',
                forgot_password: 'هل نسيت كلمة المرور؟',
                no_account: 'ليس لديك حساب؟',
            },
            password_visibility: {
                show: 'إظهار كلمة المرور',
                hide: 'إخفاء كلمة المرور',
            },
            register: {
                title: 'إنشاء حساب',
                first_name_label: 'الاسم الأول',
                last_name_label: 'اسم العائلة',
                email_label: 'البريد الإلكتروني',
                password_label: 'كلمة المرور',
                password_confirmation_label: 'تأكيد كلمة المرور',
                submit: 'إنشاء حساب',
                submitting: 'جارٍ إنشاء الحساب...',
                switch_to_login: 'تسجيل الدخول',
                already_have_account: 'لديك حساب بالفعل؟',
                accept_terms:
                    'أقبل <terms>شروط الاستخدام</terms> وأقر بأنني اطلعت على <privacy>سياسة الخصوصية</privacy>.',
                accept_terms_required: 'اقبل شروط الاستخدام لإنشاء حساب.',
            },
            account: {
                signed_in_as: 'مسجّل الدخول باسم',
                logout: 'تسجيل الخروج',
                back_to_editor: 'العودة إلى المحرر',
            },
            settings: {
                title: 'إعدادات المستخدم',
                description: 'حدّث معلوماتك الشخصية وكلمة المرور.',
                change_password_heading: 'تغيير كلمة المرور',
                current_password_label: 'كلمة المرور الحالية',
                new_password_label: 'كلمة المرور الجديدة',
                password_confirmation_label: 'تأكيد كلمة المرور الجديدة',
                first_name_label: 'الاسم الأول',
                last_name_label: 'اسم العائلة',
                email_label: 'عنوان البريد الإلكتروني',
                email_change_password_hint:
                    'أدخل كلمة المرور الحالية لتغيير عنوان البريد الإلكتروني. يجب التحقق من العنوان الجديد.',
                email_change_success_description:
                    'تم تحديث عنوان البريد الإلكتروني. تحقق من العنوان الجديد قبل استخدام الميزات التي تتطلب بريدًا مُحققًا.',
                submit: 'حفظ التغييرات',
                submitting: 'جارٍ الحفظ...',
                success_title: 'تم تحديث الملف الشخصي',
                success_description: 'تم حفظ ملفك الشخصي.',
                diagram_creation: {
                    heading: 'مخططات جديدة',
                    description:
                        'عند إنشاء مخطط وأنت مسجّل الدخول، يمكن لـ FoxalDB استخدام موقع حفظ افتراضي أو السؤال في كل مرة.',
                    ask_each_time: 'اسألني في كل مرة',
                    prefer_device: 'هذا الجهاز (المتصفح) افتراضيًا',
                    prefer_online: 'حسابي على FoxalDB (عبر الإنترنت) افتراضيًا',
                    saving: 'جاري حفظ التفضيل…',
                    reset_success_title: 'تم تحديث التفضيل',
                    reset_success_description:
                        'سيُسألُك أين تريد الحفظ في المرة القادمة التي تنشئ فيها مخططًا.',
                    save_error_title: 'تعذّر حفظ التفضيل',
                    save_error_description:
                        'تعذّر تحديث التفضيل. حاول مرة أخرى.',
                },
                danger_zone: {
                    title: 'منطقة الخطر',
                    description:
                        'يُعطَّل الوصول فورًا. يمكن استعادة بيانات الحساب عبر الإنترنت لمدة 90 يومًا. بعد ذلك تُحذف نهائيًا.',
                    device_warning:
                        'المخططات المخزّنة على هذا الجهاز فقط لا تُحذف عند إغلاق حساب FoxalDB.',
                    delete_account: 'حذف الحساب',
                    confirm_title: 'حذف الحساب',
                    confirm_description:
                        'ينتهي وصولك فورًا. يمكنك استعادة هذا الحساب ومخططاته المؤهلة عبر الإنترنت لمدة 90 يومًا. بعد ذلك يُحذف الحساب نهائيًا. المخططات المخزّنة على هذا الجهاز فقط تبقى في هذا المتصفح.',
                    current_password_label: 'كلمة المرور الحالية',
                    current_password_invalid: 'كلمة المرور الحالية غير صحيحة.',
                    submit: 'حذف الحساب',
                    submitting: 'جارٍ حذف الحساب...',
                    failure: 'تعذر حذف الحساب. حاول مرة أخرى.',
                },
            },
            account_recovery: {
                recoverable_description: 'هذا العنوان مرتبط بحساب حُذف مؤخرًا.',
                recoverable_until: 'يمكن استعادة هذا الحساب حتى {{date}}.',
                restore_action: 'استعادة حسابي',
                requesting: 'جارٍ الإرسال...',
                instructions_sent:
                    'إذا كان بالإمكان استعادة هذا الحساب، فقد أرسلنا تعليمات الاستعادة إلى عنوان البريد هذا.',
                unavailable: 'لا يمكن استخدام هذا العنوان لإنشاء حساب.',
                request_error: 'تعذر إرسال تعليمات الاستعادة. حاول مرة أخرى.',
                page_title: 'FoxalDB — استعادة الحساب',
                confirm_title: 'استعادة حسابك',
                confirm_description:
                    'تعيد الاستعادة تفعيل الحساب وتسترجع المخططات المؤهلة عبر الإنترنت. بعد ذلك ستحتاج إلى تسجيل الدخول.',
                restoring: 'جارٍ الاستعادة...',
                restored_title: 'تمت استعادة حسابك.',
                restored_description:
                    'سجّل الدخول بكلمة المرور الحالية للمتابعة.',
                sign_in: 'تسجيل الدخول',
                invalid_title: 'رابط الاستعادة هذا غير صالح أو انتهت صلاحيته.',
                invalid_description:
                    'اطلب رسالة استعادة جديدة من صفحة التسجيل.',
            },
            nav: {
                sign_in: 'تسجيل الدخول',
                logout: 'تسجيل الخروج',
                loading: '...',
                user_menu: 'الحساب',
                settings: 'الإعدادات',
                change_language: 'اللغة',
            },
            pages: {
                login_title: 'FoxalDB — تسجيل الدخول',
                register_title: 'FoxalDB — إنشاء حساب',
                checking_session: 'جارٍ التحقق من الجلسة…',
            },
            verify: {
                page_title: 'FoxalDB — تأكيد البريد',
                title: 'أكّد بريدك الإلكتروني',
                description:
                    'أكّد عنوان بريدك قبل استخدام ميزات FoxalDB عبر الإنترنت. يبقى حسابك مسجّل الدخول حتى تعيد إرسال الرسالة أو تسجّل الخروج.',
                email_label: 'البريد',
                resend: 'إعادة إرسال الرسالة',
                sending: 'جارٍ الإرسال…',
                sent: 'أُرسلت رسالة التأكيد.',
                resend_failure: 'تعذّر إرسال رسالة التأكيد. حاول مرة أخرى.',
                cooldown: 'يمكنك إعادة الإرسال بعد {{seconds}} ثانية.',
                verified_title: 'تم تأكيد البريد',
                verified_description:
                    'تم تأكيد بريدك. يمكنك استخدام ميزات FoxalDB عبر الإنترنت.',
                verified_continue: 'متابعة',
                invalid_title: 'رابط التأكيد غير صالح',
                invalid_description:
                    'رابط التأكيد غير صالح أو انتهت صلاحيته. اطلب رسالة جديدة إذا كنت ما زلت مسجّل الدخول.',
                sign_in: 'تسجيل الدخول',
                logout: 'تسجيل الخروج',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — نسيت كلمة المرور',
                    title: 'هل نسيت كلمة المرور؟',
                    description:
                        'أدخل البريد الإلكتروني لحساب FoxalDB. إذا وُجد حساب، سنرسل رابط إعادة التعيين.',
                    email_label: 'البريد الإلكتروني',
                    send: 'إرسال الرابط',
                    sending: 'جارٍ الإرسال…',
                    sent: 'إذا وُجد حساب لهذا البريد الإلكتروني، تم إرسال رابط إعادة التعيين.',
                    back_to_sign_in: 'العودة لتسجيل الدخول',
                },
                reset: {
                    page_title: 'FoxalDB — إعادة تعيين كلمة المرور',
                    title: 'إعادة تعيين كلمة المرور',
                    email_label: 'البريد الإلكتروني',
                    password_label: 'كلمة مرور جديدة',
                    password_confirmation_label: 'تأكيد كلمة المرور الجديدة',
                    submit: 'إعادة تعيين كلمة المرور',
                    submitting: 'جارٍ إعادة التعيين…',
                    success_title: 'تم تحديث كلمة المرور',
                    success_description:
                        'تمت إعادة تعيين كلمة المرور. سجّل الدخول بكلمة المرور الجديدة.',
                    invalid_title: 'الرابط غير صالح',
                    invalid_description:
                        'رابط إعادة التعيين غير صالح أو منتهٍ. اطلب رابطًا جديدًا للمتابعة.',
                    sign_in: 'تسجيل الدخول',
                },
                errors: {
                    rate_limit: 'طلبات كثيرة جدًا. انتظر ثم أعد المحاولة.',
                    server: 'تعذر إكمال الطلب. أعد المحاولة.',
                },
            },
            errors: {
                first_name_required: 'الاسم الأول مطلوب.',
                last_name_required: 'اسم العائلة مطلوب.',
                generic: 'حدث خطأ ما.',
            },
        },

        dbml: {
            ref_format: {
                label: 'نمط المراجع',
                inline: 'مراجع مضمنة',
                standard: 'مراجع قياسية',
                show_inline: 'إظهار المراجع المضمنة',
                show_standard: 'إظهار المراجع القياسية',
                hint: 'اختر كيفية كتابة العلاقات في DBML المُصدَّر.',
            },
        },

        merge_wizard: {
            title: 'دمج',
            description: 'المصدر للمقارنة',
            source_label: 'المصدر',
            source_hint: 'يُكتشف التنسيق تلقائيًا.',
            choose_file: 'استيراد ملف',
            change_file_aria: 'الملف المحدد: {{name}}. اختيار ملف آخر.',
            analyzing: 'جارٍ اكتشاف المصدر…',
            detection: {
                unsupported_description: 'هذا التنسيق غير مدعوم للدمج.',
            },
            compare: 'مقارنة',
            comparing: 'جارٍ المقارنة…',
            cancel: 'إلغاء',
            applying: 'جارٍ التطبيق…',
            applied: 'تم تطبيق الدمج',
            unavailable: 'الدمج متاح للمخططات المحفوظة.',
            include_deletions: {
                label: 'اقتراح عمليات الحذف',
                description:
                    'اقتراح إزالة من المخطط العناصر غير الموجودة في المصدر المقارَن.',
                warning: 'قد يقترح مصدر جزئي حذف عناصر لا يحتويها.',
                warning_info_aria: 'معلومات عن الحذف مع مصدر جزئي',
            },
            errors: {
                unable_to_detect: 'تعذر التعرف على هذا المصدر.',
                unsupported_source: 'هذا المصدر غير مدعوم.',
                unsupported_file_extension: 'نوع الملف هذا غير مدعوم.',
                malformed_source: 'تعذر قراءة هذا المصدر.',
                invalid_diagram_json:
                    'JSON المخطط غير صالح. تحقق من الملف وحاول مرة أخرى.',
                malformed_archive: 'تعذر قراءة هذا الأرشيف.',
                unreadable_file: 'تعذر قراءة الملف المحدد.',
                file_too_large: 'هذا الملف كبير جدًا.',
                malformed_diagram: 'تعذر مقارنة هذا المصدر.',
                database_type_mismatch: 'هذا المصدر لا يطابق قاعدة المخطط.',
                payload_too_large: 'المقارنة كبيرة جدًا.',
                analysis_failed: 'فشلت المقارنة.',
                rate_limit: 'مقارنات كثيرة. أعد المحاولة بعد قليل.',
                unauthenticated: 'سجّل الدخول للمقارنة.',
                forbidden: 'لا يمكنك مقارنة هذا المخطط.',
                unexpected: 'فشلت المقارنة.',
                autosave_failed: 'تعذر حفظ المخطط قبل المقارنة.',
                stale_comparison: 'تغيّر المخطط. قارن مرة أخرى.',
                incomplete_selection:
                    'هذه المقارنة لم تعد صالحة. قارن مرة أخرى.',
                project_unreadable: 'تعذر قراءة هذا المشروع.',
                invalid_resolution: 'اختر خيارًا صالحًا للمتابعة.',
            },
            apply_errors: {
                malformed_diagram: 'تعذر تطبيق الدمج.',
                database_type_mismatch:
                    'هذا المصدر لا يطابق قاعدة بيانات المخطط.',
                payload_too_large: 'الدمج أكبر من الحد المسموح.',
                unsupported_source: 'هذا المصدر غير مدعوم.',
                analysis_failed: 'فشل الدمج.',
                rate_limit: 'محاولات دمج كثيرة. أعد المحاولة بعد قليل.',
                unauthenticated: 'سجّل الدخول للدمج.',
                forbidden: 'لا يمكنك دمج هذا المخطط.',
                unexpected: 'فشل الدمج.',
            },
            preview: {
                canvas_aria: 'معاينة مخطط دمج المخطط',
            },
            result: {
                summary: 'راجع التغييرات قبل الدمج.',
                change_legend_aria: 'شرح رموز التغيير',
                change_legend_title: 'المفتاح',
                operation_detail_aria: 'تفاصيل التغيير',
                changes: 'التغييرات',
                preview: 'معاينة',
                no_differences: 'لم يُعثر على أي اختلاف',
                done: 'إنهاء',
                views_not_compared:
                    'تنسيق المصدر هذا لا يسمح بمقارنة موثوقة للعروض.',
                analysis_error: 'تعذر مراجعة هذه المقارنة.',
                empty_section: 'لا تغييرات',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: 'تغيرت خاصية {{count}}',
                properties_changed_other: 'تغيرت {{count}} خصائص',
                merge_one: 'دمج {{count}} تغيير',
                merge_other: 'دمج {{count}} تغييرات',
                select_change: 'تحديد التغيير: {{description}}',
                select_all_section: 'تحديد كل تغييرات {{section}}',
                attribute_changed: 'تغير {{attribute}}',
                empty_value: 'لا شيء',
                sections: {
                    table: 'الجداول',
                    field: 'الحقول',
                    relationship: 'العلاقات',
                    index: 'الفهارس',
                    check: 'قيود CHECK',
                    view: 'العروض',
                },
                merge_disabled_empty: 'حدد تغييرًا واحدًا على الأقل للدمج.',
                merge_disabled_conflict: 'حل التعارض المحدد قبل الدمج.',
                merge_disabled_conflicts_one:
                    'يجب حل تعارض واحد ({{count}}) قبل الدمج.',
                merge_disabled_conflicts_other:
                    'يجب حل {{count}} تعارضات قبل الدمج.',
                section_conflict: 'تحتوي هذه الفئة على تعارض يجب حله.',
                pk_confirm_title: 'تأكيد تغيير المفتاح الأساسي',
                pk_confirm_description:
                    'هذا الدمج يقلص مفتاحًا أساسيًا مركبًا وقد يغيّر قواعد التفرد في الجدول.',
                pk_confirm_tables: 'الجداول المتأثرة: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'يبقى قيد CHECK الحالي لأن الحذف معطّل. حدّد هذه الإضافة فقط إذا كانت مستقلة.',
                    ambiguous_index_replacement:
                        'يبقى الفهرس الحالي لأن الحذف معطّل. حدّد هذه الإضافة فقط إذا كانت مستقلة.',
                    invalid_check: 'تعبير CHECK هذا غير صالح ولا يمكن تطبيقه.',
                    unresolved_check:
                        'تعذر تحديد الأعمدة التي يستخدمها هذا القيد.',
                    check_resource_limit:
                        'تعبير CHECK هذا كبير جدًا بحيث لا يمكن تحليله ولا يمكن تطبيقه.',
                    surviving_check_requires_deletion:
                        'يتطلب هذا التغيير حذف قيد CHECK.',
                    surviving_check_blocks_field_change:
                        'هذا التغيير محظور لأنه لا يمكن حذف قيد CHECK المتبقي.',
                    unresolved_check_requires_deletion:
                        'يتطلب هذا التغيير حذف قيد CHECK غير محلول.',
                    unresolved_check_blocks_field_change:
                        'هذا التغيير محظور لأنه لا يمكن إثبات توافق قيد CHECK غير المحلول.',
                    unresolved_check_conflicts_with_field_change:
                        'هذه العملية غير متوافقة مع تغيير محدد آخر.',
                    mutual_field_check:
                        'تعتمد فحوصات الحقول الجديدة هذه على بعضها ويجب تحديدهما معًا.',
                    blocked_prerequisite: 'يعتمد هذا التغيير على عملية محظورة.',
                    composite_primary_key_reduction:
                        'هذا التغيير يقلص مفتاحًا أساسيًا مركبًا.',
                    composite_primary_key_change:
                        'هذا التغيير يعدّل مفتاحًا أساسيًا مركبًا.',
                    active_conflict:
                        'هذه العملية غير متوافقة مع تغيير محدد آخر.',
                    blocked: 'لا يمكن تطبيق هذه العملية.',
                },
                change: {
                    add: 'إضافة',
                    modify: 'تعديل',
                    rename: 'إعادة تسمية',
                    delete: 'حذف',
                },
                action_description: {
                    add: 'إضافة {{label}}',
                    modify: 'تعديل {{label}}',
                    rename: 'إعادة تسمية {{from}} إلى {{to}}',
                    delete: 'حذف {{label}}',
                },
                entity: {
                    table: 'جدول {{name}}',
                    view: 'عرض {{name}}',
                },
                cardinality: {
                    one: 'واحد',
                    many: 'عدة',
                },
                attributes: {
                    type: 'النوع',
                    nullable: 'يقبل القيمة الفارغة',
                    primaryKey: 'مفتاح أساسي',
                    unique: 'فريد',
                    increment: 'زيادة تلقائية',
                    isArray: 'مصفوفة',
                    length: 'الطول',
                    precision: 'الدقة',
                    scale: 'المقياس',
                    default: 'القيمة الافتراضية',
                    comment: 'تعليق',
                    check: 'قيد تحقق',
                    collation: 'ترتيب',
                    name: 'الاسم',
                    onDelete: 'عند الحذف',
                    onUpdate: 'عند التحديث',
                    sourceCardinality: 'أصل العلاقة',
                    targetCardinality: 'طرف العلاقة',
                    materialized: 'مُجسَّدة',
                    indexes: 'تغيرت الفهارس',
                    checks: 'تغيرت قيود التحقق',
                    dependencies: 'تغيرت التبعيات',
                    sourceFields: 'تغيرت حقول المصدر',
                    targetFields: 'تغيرت حقول الهدف',
                },
            },
        },

        legal: {
            nav: {
                label: 'معلومات قانونية',
                legal: 'إشعار قانوني',
                privacy: 'سياسة الخصوصية',
                terms: 'شروط الاستخدام',
                source: 'شفرة المصدر',
                home: 'الصفحة الرئيسية',
            },
            last_updated: 'آخر تحديث: {{date}}',
            pages: {
                legal_title: 'FoxalDB إشعار قانوني',
                privacy_title: 'FoxalDB سياسة الخصوصية',
                terms_title: 'FoxalDB شروط الاستخدام',
            },
        },

        language_select: {
            change_language: 'اللغة',
        },
        on: 'تشغيل',
        off: 'إيقاف',
    },
};

export const arMetadata: LanguageMetadata = {
    name: 'Arabic',
    nativeName: 'العربية',
    code: 'ar',
    countryCode: 'sa',
};
