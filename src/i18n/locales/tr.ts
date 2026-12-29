import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/tr';
import { djangoExportNoteMessages } from '../django-export-notes/tr';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/tr';

export const tr: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Zorunlu',
            required_fields: 'Lütfen zorunlu alanları doldurun.',
            invalid_fields: 'Bazı alanlar dikkatinizi gerektiriyor.',
            invalid_email: 'Geçerli bir e-posta adresi girin.',
            password_confirmation: 'Parolalar eşleşmiyor.',
            invalid: 'Bu alanı kontrol edin.',
            too_short: 'Bu çok kısa.',
            too_long: 'Bu çok uzun.',
            already_used: 'Bu zaten kullanılıyor.',
        },
        errors: {
            network: 'Ağ sorunu. Bağlantınızı kontrol edip yeniden deneyin.',
            forbidden: 'Bunu yapmak için izniniz yok.',
            not_found: 'Bunu bulamadık.',
            server: 'Bizim tarafımızda bir sorun oluştu. Yeniden deneyin.',
            too_many_requests:
                'Çok fazla istek. Lütfen bekleyip yeniden deneyin.',
            unauthenticated: 'Devam etmek için oturum açın.',
            session_expired: 'Oturumunuz sona erdi. Yeniden oturum açın.',
            invalid_credentials: 'E-posta veya parola yanlış.',
            generic: 'Bir şeyler ters gitti. Yeniden deneyin.',
        },
        toast: {
            close: 'Kapat',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Alan türleri uyumlu değil',
            incompatible_fields_description:
                'İlişkiler yalnızca uyumlu alan türleri arasında oluşturulabilir',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML dışa aktarma başarısız oldu',
            generate_failed_description: 'DBML oluşturulamadı.',
            empty_field_names:
                '{{tables}} içindeki adsız alanlar DBML dışa aktarmasına dahil edilmedi.',
        },
        editor_sidebar: {
            tables: 'Tablolar',
            refs: 'Refs',
            dependencies: 'Bağımlılıklar',
            custom_types: 'Özel Tipler',
            conversations: 'Konuşmalar',
            conversations_unread_aria: 'Görüşmelerde {{count}} okunmamış mesaj',
            visuals: 'Görseller',
            activities: 'Etkinlik',
            share: 'Paylaş',
            tags: 'Etiketler',
            filters: 'Filtreler',
        },
        menu: {
            actions: {
                diagram: 'Diyagram',
                new: 'Yeni...',
                open: 'Aç...',
                save: 'Kaydet',
                import: 'Veritabanı İçe Aktar',
                export: 'Dışa aktar...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQL Olarak Dışa Aktar',
                export_as: 'Olarak Dışa Aktar',
                merge: 'Birleştir...',
                delete_diagram: 'Sil',
            },
            edit: {
                edit: 'Düzenle',
                undo: 'Geri Al',
                redo: 'Yinele',
                clear: 'Temizle',
            },
            view: {
                view: 'Görünüm',
                show_sidebar: 'Kenar Çubuğunu Göster',
                hide_sidebar: 'Kenar Çubuğunu Gizle',
                hide_cardinality: 'Kardinaliteyi Gizle',
                show_cardinality: 'Kardinaliteyi Göster',
                show_field_attributes: 'Alan Özelliklerini Göster',
                hide_field_attributes: 'Alan Özelliklerini Gizle',
                zoom_on_scroll: 'Kaydırarak Yakınlaştır',
                show_views: 'Veritabanı Görünümleri',
                theme: 'Tema',
                show_dependencies: 'Bağımlılıkları Göster',
                hide_dependencies: 'Bağımlılıkları Gizle',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'Yardım',
                docs_website: 'Belgeleme',
                join_discord: "Discord'a Katıl",
            },
        },

        delete_diagram_alert: {
            title: 'Diyagramı Sil',
            description:
                'Bu işlem geri alınamaz. Diyagram kalıcı olarak silinecektir.',
            description_online:
                'Bu diyagram silinecek ve 90 gün boyunca kurtarılabilecek. Bu sürenin sonunda kalıcı olarak silinecek.',
            cancel: 'İptal',
            delete: 'Sil',
            delete_failed: 'Diyagram silinemedi.',
        },

        clear_diagram_alert: {
            title: 'Diyagramı Temizle',
            description:
                'Bu işlem geri alınamaz. Diyagramdaki tüm veriler kalıcı olarak silinecektir.',
            cancel: 'İptal',
            clear: 'Temizle',
        },

        diagram_save: {
            failed: 'Değişiklikler kaydedilemedi.',
            duplicate_tag_name: 'Bu ada sahip bir etiket zaten var.',
            duplicate_saved_filter_name:
                'Bu ada sahip bir kayıtlı filtre zaten var.',
            stale_saved_filter: 'Bu kayıtlı filtreyi başka biri değiştirdi.',
            invalid_saved_filter: 'Bu kayıtlı filtre geçersiz.',
        },

        diagram_access: {
            removed: {
                title: 'Erişim kaldırıldı',
                description: 'Bu diyagrama artık erişiminiz yok.',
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
            title: 'Diyagramı Otomatik Düzenle',
            description:
                'Bu işlem tüm tabloları yeniden düzenleyecektir. Devam etmek istiyor musunuz?',
            reorder: 'Otomatik Düzenle',
            cancel: 'İptal',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Kopyalama başarısız',
                description: 'Panoya desteklenmiyor',
            },
            failed: {
                title: 'Kopyalama başarısız',
                description: 'Bir şeyler ters gitti. Lütfen tekrar deneyin.',
            },
        },

        theme: {
            system: 'Sistem',
            light: 'Açık',
            dark: 'Koyu',
        },

        zoom: {
            on: 'Açık',
            off: 'Kapalı',
        },

        last_saved: 'Son kaydedilen',
        saved: 'Kaydedildi',
        loading_diagram: 'Diyagram yükleniyor...',
        deselect_all: 'Hepsini Seçme',
        select_all: 'Hepsini Seç',
        delete: 'Sil',
        clear: 'Temizle',
        show_more: 'Daha Fazla Göster',
        show_less: 'Daha Az Göster',
        copy_to_clipboard: 'Panoya Kopyala',
        copied: 'Kopyalandı!',
        tags: {
            title: 'Etiketler',
            assign: 'Etiket ata',
            search: 'Etiket ara',
            no_results: 'Eşleşen etiket yok',
            create_tag: 'Etiket oluştur',
            open_tags_panel: 'Etiket panelini aç',
            empty_state: {
                title: 'Etiket yok',
                description:
                    'Etiketler tabloları, görünümleri, alanları ve ilişkileri etiketleyerek diyagramı filtrelemenizi sağlar.',
                search_description: 'Başka bir arama terimi deneyin.',
            },
            create_dialog: {
                title: 'Etiket oluştur',
                description: 'Etiket adları diyagramda benzersiz olmalıdır.',
                cancel: 'İptal',
                confirm_create: 'Oluştur',
                confirm_create_and_assign: 'Oluştur ve ata',
                create_options: 'Diğer oluşturma seçenekleri',
            },
        },
        side_panel: {
            view_all_options: 'Tüm Seçenekleri Gör...',
            search_placeholder: 'Ara...',
            tags_section: {
                title: 'Etiketler',
                add_tag: 'Etiket ekle',
                search: 'Etiket ara',
                collapse: 'Tümünü daralt',
                clear: 'Filtreyi temizle',
                no_results: 'Aramanızla eşleşen etiket yok.',
                empty_state: {
                    title: 'Etiket yok',
                    description:
                        'Etiketler tabloları, görünümleri, alanları ve ilişkileri işaretler; böylece diyagramı süzebilirsiniz.',
                },
                name_placeholder: 'Etiket adı',
                save_name: 'Etiket adını kaydet',
                empty_name: 'Bir etiket adı girin.',
                name_too_long: 'Etiket adları en fazla 255 karakter olabilir.',
                duplicate_name: 'Bu ada sahip bir etiket zaten var.',
                actions: 'Etiket işlemleri',
                rename: 'Etiketi yeniden adlandır',
                delete: 'Etiketi sil',
                assignments: 'Atamalar',
                assignment_count_one: '1 atama',
                assignment_count_other: '{{count}} atama',
                unused: 'Kullanılmıyor',
                no_assignments: 'Atama yok',
                remove_assignment: '{{name}} atamasını kaldır',
                locate: '{{name}} konumuna git',
                hidden: '{{name}} geçerli filtreler tarafından gizlendi.',
                groups: {
                    tables: 'Tablolar',
                    views: 'Görünümler',
                    fields: 'Alanlar',
                    relationships: 'İlişkiler',
                },
                delete_dialog: {
                    title: 'Etiketi sil',
                    description:
                        '"{{name}}" etiketi {{count}} atamayla birlikte silinecek. Bu etiketi kullanan filtreler değişebilir. Tablolar, görünümler, alanlar ve ilişkiler silinmez.',
                    confirm: 'Etiketi sil',
                    cancel: 'İptal',
                },
            },
            filters_section: {
                title: 'Filtreler',
                match_label: 'Eşleşme',
                match: {
                    any: 'Herhangi',
                    all: 'Tümü',
                    none: 'Hiçbiri',
                    any_hint: 'Seçili etiketlerden en az biri',
                    all_hint: 'Seçili etiketlerin tümü',
                    none_hint: 'Seçili etiketlerden hiçbiri',
                },
                summary: {
                    no_constraint: 'Etiket kısıtı yok',
                    selected: '{{count}} seçili',
                },
                clear: 'Temizle',
                empty: 'Bu diyagramda etiket yok',
                tabs: {
                    schemas: 'Şemalar',
                },
                areas: {
                    no_constraint: 'Alan kısıtı yok',
                    empty: 'Bu diyagramda alan yok',
                    color: 'Alan rengi',
                },
                schemas: {
                    no_constraint: 'Şema kısıtı yok',
                    empty: 'Bu diyagramda şema yok',
                },
                query: {
                    empty: 'Koşul yok',
                    empty_state: {
                        title: 'Filtre yok',
                        description:
                            'Başlamak için bir koşul veya grup ekleyin',
                        add_condition: 'Koşul ekle',
                        add_group: 'Grup ekle',
                    },
                    add: 'Ekle',
                    add_condition: 'Koşul',
                    add_group: 'Grup',
                    delete_all: 'Tümünü sil',
                    delete_condition: 'Koşulu sil',
                    delete_group: 'Grubu sil',
                    remove: 'Kaldır',
                    status_active: 'Etkin koşul',
                    status_incomplete: 'Eksik koşul uygulanmaz',
                    collapse_group: 'Grubu daralt',
                    expand_group: 'Grubu genişlet',
                    group_incomplete_warning: 'Bu grup eksik koşullar içeriyor',

                    group_operator: 'Grup işleci',
                    views_hidden:
                        'Görünümler Görünüm menüsüyle gizlenmiş durumda. Bu filtre görünümleri hedefleyebilir, ancak Veritabanı Görünümleri açılana kadar tuvalde görünmezler.',
                    too_complex:
                        'Bu filtre çok karmaşık. Uygulamadan önce sadeleştirin.',
                    target: {
                        label: 'Hedef',
                        table: 'Tablo',
                        field: 'Alan',
                        relationship: 'İlişki',
                        view: 'Görünüm',
                    },
                    property: {
                        label: 'Özellik',
                        tag: 'Etiket',
                        area: 'Bölge',
                        schema: 'Şema',
                        name: 'Ad',
                    },
                    operator: {
                        label: 'İşleç',
                        is_any_of: 'şunlardan biri',
                        is_all_of: 'şunların tümü',
                        is_none_of: 'şunlardan hiçbiri',
                        contains: 'içerir',
                        does_not_contain: 'içermez',
                        starts_with: 'şununla başlar',
                        ends_with: 'şununla biter',
                        is: 'eşittir',
                        is_not: 'eşit değildir',
                    },
                    operator_group: {
                        and: 'VE',
                        or: 'VEYA',
                    },
                    value: {
                        label: 'Değer',
                        tags: 'Etiketler',
                        areas: 'Bölgeler',
                        schemas: 'Şemalar',
                        name_placeholder: 'Ad',
                        select: 'Seçin',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Değer seçin',
                        selected: '{{count}} seçildi',
                        empty_options: 'Seçilecek bir şey yok',
                    },
                },
                saved: {
                    tab_editor: 'Düzenleyici',
                    tab_saved: 'Kayıtlı',
                    custom_filter: 'Özel filtre',
                    save: 'Kaydet',
                    save_as: 'Farklı kaydet',
                    save_menu: 'Diğer kaydetme işlemleri',
                    saved_state: 'Kaydedildi',
                    unsaved_changes: 'Kaydedilmemiş değişiklikler',
                    invalid: 'Geçersiz filtre',
                    invalid_tooltip:
                        'Bu kayıtlı filtre artık olmayan bir şeye başvuruyor.',
                    missing_reference:
                        'Bu koşul artık olmayan bir şeye başvuruyor.',
                    definition_changed: 'Paylaşılan kayıtlı filtre değişti.',
                    detached:
                        'Bu kayıtlı filtre silindi. Yeni bir filtre olarak kaydedin.',
                    reload: 'Yeniden yükle',
                    search_placeholder: 'Filtre ara...',
                    empty_title: 'Kayıtlı filtre yok',
                    empty_description:
                        'Bu diyagramda yeniden kullanmak için bir filtre kaydedin.',
                    no_results: 'Aramayla eşleşen kayıtlı filtre yok.',
                    clear_search: 'Temizle',
                    active: 'Etkin filtre',
                    actions: '{{name}} işlemleri',
                    duplicate: 'Çoğalt',
                    delete: 'Sil',
                    delete_title: 'Kayıtlı filtreyi sil',
                    delete_description:
                        '"{{name}}" kayıtlı filtresi silinecek.',
                    cancel: 'İptal',
                    name_label: 'Filtre adı',
                    name_description: 'Bu kayıtlı filtre için bir ad seçin.',
                    create_title: 'Filtreyi kaydet',
                    save_as_title: 'Farklı kaydet',
                    empty_name: 'Bir ad girin.',
                    duplicate_name:
                        'Bu ada sahip bir kayıtlı filtre zaten var.',
                    name_too_long: 'En fazla 255 karakter kullanın.',
                    unsaved_title: 'Kaydedilmemiş değişiklikler',
                    unsaved_description:
                        'Geçerli filtrede kaydedilmemiş değişiklikler var.',
                    unsaved_confirm: 'Devam et',
                    unsaved_cancel: 'İptal',
                },
            },
            tables_section: {
                tables: 'Tablolar',
                add_table: 'Tablo Ekle',
                add_view: 'Görünüm Ekle',
                filter: 'Filtrele',
                collapse: 'Hepsini Daralt',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'Alanlar',
                    nullable: 'Boş Bırakılabilir?',
                    primary_key: 'Birincil Anahtar',
                    indexes: 'İndeksler',
                    check_constraints: 'Kontrol Kısıtlamaları',
                    comments: 'Yorumlar',
                    no_comments: 'Yorum yok',
                    add_field: 'Alan Ekle',
                    add_index: 'İndeks Ekle',
                    add_check: 'Kontrol Ekle',
                    index_select_fields: 'Alanları Seç',
                    no_types_found: 'Tür bulunamadı',
                    field_name: 'Ad',
                    field_type: 'Tür',
                    field_actions: {
                        menu_title: 'Alan seçenekleri',
                        attributes: 'Özellikler',
                        title: 'Alan Özellikleri',
                        open_discussion: 'Konuşmayı aç',
                        unique: 'Tekil',
                        auto_increment: 'Otomatik Artış',
                        comments: 'Yorumlar',
                        no_comments: 'Yorum yok',
                        delete_field: 'Alanı Sil',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'Hassasiyet',
                        scale: 'Ölçek',
                    },
                    index_actions: {
                        title: 'İndeks Özellikleri',
                        name: 'Ad',
                        unique: 'Tekil',
                        index_type: 'İndeks Türü',
                        delete_index: 'İndeksi Sil',
                    },
                    check_constraint_actions: {
                        title: 'Kontrol Kısıtlaması',
                        expression: 'İfade',
                        delete: 'Kısıtlamayı Sil',
                    },
                    table_actions: {
                        title: 'Tablo İşlemleri',
                        open_discussion: 'Konuşmayı aç',
                        change_schema: 'Şemayı Değiştir',
                        add_field: 'Alan Ekle',
                        add_index: 'İndeks Ekle',
                        // TODO: Translate
                        duplicate_table: 'Tabloyu çoğalt',
                        delete_table: 'Tabloyu Sil',
                    },
                },
                empty_state: {
                    title: 'Tablo yok',
                    description: 'Başlamak için bir tablo oluşturun',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Filtrele',
                clear: 'Filtreyi temizle',
                no_results: 'Filtrenizle eşleşen referans bulunamadı.',
                collapse: 'Hepsini Daralt',
                add_relationship: 'İlişki Ekle',
                relationships: 'İlişkiler',
                dependencies: 'Bağımlılıklar',
                relationship: {
                    relationship: 'İlişki',
                    primary: 'Birincil Tablo',
                    foreign: 'İlişkili Tablo',
                    cardinality: 'Kardinalite',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Sil',
                    switch_tables: 'Tabloları Değiştir',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'İşlemler',
                        open_discussion: 'Konuşmayı aç',
                        delete_relationship: 'Sil',
                    },
                },
                dependency: {
                    dependency: 'Bağımlılık',
                    table: 'Tablo',
                    dependent_table: 'Bağımlı Görünüm',
                    delete_dependency: 'Sil',
                    dependency_actions: {
                        title: 'İşlemler',
                        delete_dependency: 'Sil',
                    },
                },
                empty_state: {
                    title: 'İlişki yok',
                    description: 'Başlamak için bir ilişki oluşturun',
                },
            },

            areas_section: {
                areas: 'Alanlar',
                add_area: 'Alan Ekle',
                filter: 'Filtrele',
                clear: 'Filtreyi Temizle',
                no_results: 'Filtrenizle eşleşen alan bulunamadı.',

                area: {
                    area_actions: {
                        title: 'Alan İşlemleri',
                        edit_name: 'Adı Düzenle',
                        delete_area: 'Alanı Sil',
                    },
                },
                empty_state: {
                    title: 'Alan yok',
                    description: 'Başlamak için bir alan oluşturun',
                },
            },

            visuals_section: {
                visuals: 'Görseller',
                tabs: {
                    areas: 'Alanlar',
                    notes: 'Notlar',
                },
            },

            notes_section: {
                filter: 'Filtrele',
                add_note: 'Not Ekle',
                no_results: 'Not bulunamadı',
                clear: 'Filtreyi Temizle',
                empty_state: {
                    title: 'Not Yok',
                    description:
                        'Tuval üzerinde metin açıklamaları eklemek için bir not oluşturun',
                },
                note: {
                    empty_note: 'Boş not',
                    note_actions: {
                        title: 'Not İşlemleri',
                        edit_content: 'İçeriği Düzenle',
                        delete_note: 'Notu Sil',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Özel Tipler',
                filter: 'Filtrele',
                clear: 'Filtreyi Temizle',
                no_results: 'Filtrenizle eşleşen özel tip bulunamadı.',
                new_type: 'Yeni Tip',
                empty_state: {
                    title: 'Özel tip yok',
                    description:
                        'Veritabanınızda mevcut olduğunda özel tipler burada görünecektir',
                },
                custom_type: {
                    kind: 'Tür',
                    enum_values: 'Enum Değerleri',
                    composite_fields: 'Alanlar',
                    no_fields: 'Alan tanımlanmamış',
                    no_values: 'Tanımlanmış enum değeri yok',
                    field_name_placeholder: 'Alan adı',
                    field_type_placeholder: 'Tip seçin',
                    add_field: 'Alan Ekle',
                    no_fields_tooltip: 'Bu özel tip için alan tanımlanmamış',
                    custom_type_actions: {
                        title: 'İşlemler',
                        highlight_fields: 'Alanları Vurgula',
                        delete_custom_type: 'Sil',
                        clear_field_highlight: 'Vurguyu Kaldır',
                    },
                    delete_custom_type: 'Tipi Sil',
                },
            },
            conversations_section: {
                title: 'Konuşmalar',
                tabs_label: 'Konuşmalar',
                tabs: {
                    active: 'Aktif',
                    archives: 'Arşivlenmiş',
                },
                loading: 'Konuşmalar yükleniyor…',
                filter: 'Filtrele',
                clear: 'Filtreyi temizle',
                no_results_title: 'Sonuç yok',
                no_results_description:
                    'Filtrenizle eşleşen konuşma bulunamadı.',

                type_filter: {
                    trigger: 'Tür',
                    label: 'Türe göre filtrele',
                    trigger_aria: 'Konuşma türüne göre filtrele',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'Yeniden dene',
                dismiss: 'Dismiss',
                read_only: 'Salt okunur',
                deleted_user: 'Silinmiş kullanıcı',
                unread: {
                    badge_aria: '{{count}} okunmamış mesaj',
                },
                inactive: {
                    title: 'Konuşmalar unavailable',
                    description:
                        'Konuşmalar are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'Konuşma yok',
                    active_description: 'Başlamak için bir konuşma oluşturun',
                    archives_title: 'No archived konuşmalar',
                    archives_description:
                        'Archived konuşmalar will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load konuşmalar',
                    load_description:
                        'Something went wrong while loading konuşmalar. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'Konuşmayı aç',
                    start: 'Konuşma başlat',
                    pending: 'Konuşma başlatılıyor…',
                    diagram_name: 'Diyagram',
                    open_aria: '{{name}} için konuşmayı aç',
                    start_aria: '{{name}} için konuşma başlat',
                    open_tooltip: '{{name}} için konuşmayı aç',
                    start_tooltip: '{{name}} için konuşma başlat',
                    pending_tooltip: '{{name}} için konuşma başlatılıyor…',
                    action_tooltip: 'Konuşma',
                    unavailable_description:
                        'Bu diyagramda konuşma başlatamazsınız.',
                    errors: {
                        validation: 'Bu hedef bir konuşma için geçerli değil.',
                        forbidden: 'Bu konuşmayı başlatma izniniz yok.',
                        not_found: 'Bu hedef artık diyagramda mevcut değil.',
                        conflict:
                            'Bu konuşma şu anda başlatılamadı. Lütfen tekrar deneyin.',
                        generic: 'Bu konuşma açılamadı. Lütfen tekrar deneyin.',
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
                    message_count: '{{count}} mesaj',
                    no_messages: 'Henüz mesaj yok',
                    last_activity: 'Son etkinlik',
                    open_aria: '{{target}} için sohbeti aç',
                    focus_target_aria: '{{target}} öğesini diyagramda göster',
                    author_tooltip: '{{name}} adlı kullanıcının son mesajı',
                    author_missing_tooltip: 'Yazar bilgisi yok',
                    actions: {
                        menu_aria: 'Konuşma seçenekleri',
                        open: 'Aç',
                        delete: 'Sil',
                    },
                    delete_dialog: {
                        title: 'Konuşma silinsin mi?',
                        description:
                            'Bu, konuşmayı ve tüm mesajlarını kalıcı olarak silecektir.',
                        cancel: 'İptal',
                        confirm: 'Sil',
                        deleting: 'Siliniyor…',
                        errors: {
                            delete_failed:
                                'Bu konuşma silinemedi. Lütfen tekrar deneyin.',
                            forbidden: 'Bu konuşmayı silme izniniz yok.',
                            not_found: 'Bu konuşma artık kullanılamıyor.',
                        },
                    },
                },
                detail: {
                    back: 'Geri',
                    back_aria: 'Sohbet listesine dön',
                    loading: 'Mesajlar yükleniyor…',
                    loading_more: 'Daha eski mesajlar yükleniyor…',
                    load_older: 'Daha eski mesajları yükle',
                    new_messages_badge_one: '1 yeni mesaj',
                    new_messages_badge_other: '{{count}} yeni mesaj',
                    new_messages_badge_label_one: 'yeni mesaj',
                    new_messages_badge_label_other: 'yeni mesaj',
                    new_messages_badge_aria_one: 'Yeni mesaja git',
                    new_messages_badge_aria_other: '{{count}} yeni mesaja git',
                    empty: {
                        title: 'Mesaj yok',
                        description: 'Bu sohbette mesaj bulunmuyor.',
                    },
                    errors: {
                        load_title: 'Mesajlar yüklenemedi',
                        load_description:
                            'Mesajlar yüklenirken bir sorun oluştu. Lütfen tekrar deneyin.',
                    },
                    archive_banner: {
                        title: 'Arşivlenmiş sohbet',
                        description:
                            'Bu sohbet salt okunurdur. Mesaj eklenemez, düzenlenemez veya silinemez.',
                    },
                    metadata: {
                        status_label: 'Durum',
                        status_active: 'Aktif',
                        status_archived: 'Arşivlendi',
                        message_count_label: 'Mesaj sayısı',
                        message_count: '{{count}} mesaj',
                    },
                    message: {
                        edited: '(düzenlendi)',
                        edited_aria: 'Mesaj düzenlendi',
                        day_separator: {
                            today: 'Bugün',
                            yesterday: 'Dün',
                        },
                        actions: {
                            title: 'Mesaj işlemleri',
                            edit: 'Düzenle',
                            delete: 'Sil',
                        },
                        reactions: {
                            add_aria: 'Tepki ekle',
                            add_tooltip: 'Tepki ekle',
                            picker_loading: 'Emoji seçici yükleniyor…',
                            picker_aria_label: 'Emoji seçici',
                            picker_search_placeholder: 'Emoji ara…',
                            picker_empty: 'Emoji bulunamadı.',
                            chip_aria: '{{emoji}} tepkisi, {{count}}',
                            preview_and_others_one: 've {{count}} kişi daha',
                            preview_and_others_other: 've {{count}} kişi daha',
                            errors: {
                                generic:
                                    'Tepki güncellenemedi. Lütfen tekrar deneyin.',
                                forbidden: 'Bu mesaja tepki verme izniniz yok.',
                                archived:
                                    'Bu konuşma arşivlendi ve tepkiler salt okunurdur.',
                                not_found: 'Bu mesaj artık mevcut değil.',
                                invalid_emoji: 'Bu emoji geçerli değil.',
                            },
                        },
                    },
                    composer: {
                        label: 'Mesaj',
                        placeholder: 'Bir mesaj yazın…',
                        submit: 'Gönder',
                        submitting: 'Gönderiliyor…',
                        form_aria_label: 'Yeni konuşma mesajı',
                        keyboard_hint:
                            'Göndermek için Enter. Yeni satır için Shift+Enter.',
                        counter_aria_label:
                            '{{count}} / {{max}} karakter kullanıldı',
                        errors: {
                            empty: 'Göndermek için bir mesaj girin.',
                            too_long: 'Mesajlar 2000 karakteri aşamaz.',
                            create_failed:
                                'Mesaj gönderilemedi. Lütfen tekrar deneyin.',
                        },
                    },
                    edit: {
                        label: 'Mesaj',
                        form_aria_label: 'Konuşma mesajını düzenle',
                        save: 'Kaydet',
                        saving: 'Kaydediliyor…',
                        cancel: 'İptal',
                        counter_aria_label:
                            '{{count}} / {{max}} karakter kullanıldı',
                        errors: {
                            empty: 'Kaydetmek için bir mesaj girin.',
                            too_long: 'Mesajlar 2000 karakteri aşamaz.',
                            update_failed:
                                'Mesaj güncellenemedi. Lütfen tekrar deneyin.',
                        },
                    },
                    delete_dialog: {
                        title: 'Mesajı sil',
                        description:
                            'Bu mesajı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.',
                        cancel: 'İptal',
                        confirm: 'Sil',
                        deleting: 'Siliniyor…',
                        errors: {
                            delete_failed:
                                'Bu mesaj silinemedi. Lütfen tekrar deneyin.',
                        },
                    },
                    mutation_errors: {
                        forbidden: 'Bu mesajı değiştirme izniniz yok.',
                        archived: 'Bu konuşma arşivlendi ve salt okunur.',
                        not_found:
                            'Bu konuşma veya mesaj artık kullanılamıyor.',
                    },
                },

                targets: {
                    diagram: 'Diyagram',
                    table: 'Tablo',
                    field: 'Alan',
                    relationship: 'İlişki',
                    unknown: 'Konuşma',
                },
                target_labels: {
                    diagram: 'Diyagram',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Silinmiş tablo',
                    missing_field: 'Silinmiş alan',
                    missing_relationship: 'Silinmiş ilişki',
                    unknown: 'Konuşma',
                },
            },
            activities_section: {
                title: 'Etkinlik',
                filter: 'Filtrele',
                clear: 'Filtreyi temizle',
                no_results: 'Filtrenizle eşleşen etkinlik bulunamadı.',
                loading: 'Etkinlik yükleniyor…',
                retry: 'Yeniden dene',
                type_filter: {
                    trigger: 'Tür',
                    label: 'Türe göre filtrele',
                    trigger_aria: 'Etkinlik türüne göre filtrele',
                },
                types: {
                    diagram: 'Diyagram',
                    table: 'Tablo',
                    field: 'Alan',
                    relationship: 'İlişki',
                    note: 'Not',
                    area: 'Bölge',
                    dependency: 'Bağımlılık',
                },
                you: 'Siz',
                unknown_user: 'Birisi',
                empty_state: {
                    title: 'Henüz etkinlik yok',
                    description:
                        'Son değişiklikleri görmek için düzenlemeye başlayın.',
                },
                errors: {
                    load_failed: 'Etkinlik yüklenemedi.',
                },
                actions: {
                    add_tables: '{{user}} {{table}} tablosunu ekledi',
                    remove_tables: '{{user}} bir tabloyu kaldırdı',
                    add_field: '{{user}} {{field}} alanını ekledi',
                    remove_field: '{{user}} bir alanı kaldırdı',
                    update_field: '{{user}} {{field}} alanını güncelledi',
                    add_relationships: '{{user}} bir ilişki ekledi',
                    remove_relationships: '{{user}} bir ilişkiyi kaldırdı',
                    update_relationship: '{{user}} bir ilişkiyi güncelledi',
                    add_notes: '{{user}} bir not ekledi',
                    remove_notes: '{{user}} bir notu kaldırdı',
                    add_areas: '{{user}} bir bölge ekledi',
                    remove_areas: '{{user}} bir bölgeyi kaldırdı',
                    add_dependencies: '{{user}} bir bağımlılık ekledi',
                    remove_dependencies: '{{user}} bir bağımlılığı kaldırdı',
                    fallback: '{{user}} diyagramı güncelledi',
                },
            },
            share_section: {
                title: 'Paylaş',
                tabs_label: 'Paylaşım seçenekleri',
                tabs: {
                    collaborators: 'İşbirlikçiler',
                    public_link: 'Herkese açık bağlantı',
                },
                collaborators: {
                    description:
                        'Düzenleyici veya görüntüleyici erişimiyle işbirlikçileri davet edin. Zaten bir FoxalDB hesabına sahip olmalıdırlar.',
                    filter: 'Filtrele',
                    clear: 'Filtreyi temizle',
                    no_results_title: 'Sonuç yok',
                    no_results_description:
                        'Filtrenizle eşleşen işbirlikçi bulunamadı.',
                    role_filter: {
                        trigger: 'Rol',
                        label: 'Role göre filtrele',
                        trigger_aria: 'İşbirlikçi rolüne göre filtrele',
                    },
                },
                public_link: {
                    title: 'Herkese açık bağlantı',
                    description:
                        'Diyagramınızın salt okunur anlık görüntüsünü bağlantıya sahip herkesle paylaşın.',
                    coming_soon: 'Yakında.',
                },
                loading: 'İşbirlikçiler yükleniyor…',
                retry: 'Yeniden dene',
                errors: {
                    load_failed: 'İşbirlikçiler yüklenemedi.',
                },
                member_actions: {
                    title: 'İşbirlikçi işlemleri',
                    trigger_aria: 'İşbirlikçi işlemleri',
                    role: 'Rol',
                    remove: 'İşbirlikçiyi kaldır',
                },
            },
        },
        toolbar: {
            zoom_in: 'Yakınlaştır',
            zoom_out: 'Uzaklaştır',
            save: 'Kaydet',
            show_all: 'Hepsini Gör',
            undo: 'Geri Al',
            redo: 'Yinele',
            reorder_diagram: 'Diyagramı Otomatik Düzenle',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'Çakışan Tabloları Vurgula',
        },

        new_diagram_dialog: {
            database_selection: {
                title: "DBMS'nizi seçin",
                description:
                    'Yeni diyagramınız için veritabanı sistemini seçin.',
                search_placeholder: 'Veritabanı yönetim sistemlerinde ara…',
                search_no_results:
                    'Aramanızla eşleşen veritabanı yönetim sistemi bulunamadı.',
                clear_search: 'Aramayı temizle',
                primary_group: 'Birincil veritabanları',
                other_group: 'Diğer veritabanları',
            },

            destination: {
                aria_label: 'Yeni diyagramın kaydedileceği yer',
            },

            choose_creation_destination: {
                title: 'Bu diyagram nerede kaydedilsin?',
                description:
                    'Yalnızca bu cihazda tutmak mı yoksa FoxalDB hesabınızla senkronize etmek mi istediğinizi seçin.',
                device_description:
                    'Yalnızca bu tarayıcıda saklanır. Hızlı çevrimdışı taslaklar için uygundur.',
                online_description:
                    'Hesabınıza kaydedilir; diğer cihazlarda oturum açtığınızda kullanılabilir.',
                remember_choice: 'Seçimimi bir sonraki sefer için hatırla',
                back: 'Geri',
                create: 'Diyagram oluştur',
                save_preference_error_title: 'Tercih kaydedilemedi',
                save_preference_error_description:
                    'Diyagram oluşturuldu ancak varsayılan konum kaydedilemedi. Bunu Ayarlar’dan değiştirebilirsiniz.',
            },

            choose_intent: {
                title: 'Ne yapmak istersiniz?',
                description: '{{database}} için yeni bir diyagram oluşturun.',
                create_empty: 'Boş diyagram oluştur',
                create_empty_description:
                    'Kendi tablolarınızı ekleyerek sıfırdan başlayın.',
                import: 'İçe aktar',
                import_description:
                    'Dosyadan, yapıştırılan metinden veya veritabanınızdan.',
                back: 'Geri',
            },

            choose_import_method: {
                title: 'Nasıl içe aktarmak istersiniz?',
                description: '{{database}} diyagramınız için bir kaynak seçin.',
                from_file: 'Dosya veya yapıştırılan metin',
                from_file_description: 'SQL, DBML, JSON, proje arşivi (.zip).',
                from_database: 'Mevcut veritabanı',
                from_database_description:
                    'Veritabanınızda bir sorgu çalıştırın ve sonucu yapıştırın.',
                back: 'Geri',
            },

            import_from_database: {
                title: 'Mevcut veritabanından içe aktar',
                description:
                    'SQL veya DBML şema dosyanız yoksa bunu kullanın. Veritabanınızda sorguyu çalıştırın, ardından sonucu aşağıya yapıştırın.',
                database_edition: 'Veritabanı sürümü',
                edition_regular: 'Standart',
                run_query: 'Bu sorguyu veritabanınızda çalıştırın',
                client_sql: 'SQL',
                paste_result: 'Sonucu yapıştırın',
                paste_result_placeholder: 'Sorgu sonucunu buraya yapıştırın…',
                check_result: 'Sonucu kontrol et',
                valid_result: 'Sonuç geçerli görünüyor.',
                invalid_result:
                    'Sonuç doğrulanamadı. İçeriği kontrol edip tekrar deneyin.',
                truncated_result:
                    'Sonuç kesilmiş olabilir. SQL istemci ayarlarını düzenleyip sorguyu yeniden çalıştırın.',
                waiting_for_result:
                    'Devam etmek için sorgu sonucunu yapıştırın.',
                unsupported_database:
                    'Bu veritabanı türü için şema çıkarma kullanılamıyor.',
                import_failed:
                    'Veritabanı şeması içe aktarılamadı. Sonucu kontrol edip tekrar deneyin.',
                back: 'Geri',
                import: 'İçe aktar',
            },

            import_schema: {
                title: 'Şemanızı yapıştırın',
                textarea_label: 'Şema içeriği',
                source_placeholder:
                    'SQL, DBML veya JSON yapıştırın veya bir dosya bırakın…',
                auto_detect_hint: 'Formatı otomatik olarak algılayacağız.',
                or_divider: 'VEYA',
                choose_file: 'Dosya seç',
                choose_file_or_project: 'Dosya veya proje seçin',
                supported_formats_hint:
                    'Desteklenen: SQL, DBML, JSON, proje arşivi (.zip)',
                privacy_info: {
                    link_label: 'Daha fazla bilgi…',
                    title: 'Gizlilik ve desteklenen formatlar',
                    intro_import:
                        'Bir dosya seçmeden önce FoxalDB’nin içe aktarma sırasında verilerinizi nasıl işlediğini öğrenin.',
                    intro_merge:
                        'Bir dosya seçmeden önce, birleştirme için FoxalDB’nin verilerinizi nasıl işlediğini öğrenin. Proje arşivleri cihazınızda kalır; karşılaştırma için yalnızca hazırlanan şema gönderilir.',
                    highlights: {
                        no_execution:
                            'İçe aktarmalar yalnızca statik analiz kullanır — kodunuz asla çalıştırılmaz.',
                        no_full_upload:
                            'Tam proje arşivleri asla sunucuya yüklenmez.',
                        filtered_files:
                            'Yalnızca şemayla ilgili dosyalar tutulur; .env, vendor/, node_modules/ ve tests/ hariç tutulur.',
                    },
                    simple_formats_title: 'SQL, DBML ve JSON',
                    simple_formats_description:
                        'Tamamen tarayıcınızda işlenir. Maksimum dosya boyutu: {{sizeMb}} MB.',
                    project_archives_title: 'Proje arşivleri (.zip)',
                    project_archives_description:
                        'Arşiv yerel olarak açılır ve yalnızca şemayla ilgili dosyalar çıkarılır. Maksimum arşiv boyutu: {{sizeMb}} MB.',
                    excluded_paths:
                        'Asla dahil edilmez: .env, vendor/, node_modules/, tests/ ve şemayla ilgisi olmayan diğer kaynak dosyaları.',
                    table: {
                        framework: 'Framework',
                        files: 'Analiz edilen dosyalar',
                        processing: 'İşleme',
                        processing_local: 'Yalnızca tarayıcı',
                        processing_remote: 'Sunucu (oturum açma gerekli)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'Geri',
                },
                change_file_aria: 'Dosyayı değiştir, şu an: {{name}}',
                selected_file: 'Seçilen dosya: {{name}}',
                back: 'Geri',
                import: 'İçe aktar',
                mismatch: {
                    title: 'Bu şema {{detected}} gibi görünüyor, ancak {{selected}} seçtiniz.',
                    description:
                        'Algılanan veritabanı türüne geçin veya başka bir tür seçmek için geri dönün.',
                    switch: '{{database}} veritabanına geç',
                    go_back: 'Geri',
                },
                ambiguous: {
                    title: 'Kaynak DBMS seçin',
                    multiple_dbms_title: 'Birden fazla DBMS algılandı',
                    selection_help_percentages:
                        'Yüzdeler, her DBMS için SQL lehçesi eşleşme indeksini gösterir.',
                    selection_help_recommended:
                        "Yıldız, otomatik olarak algılanan DBMS'yi işaretler.",
                    selection_help_aria: 'Yüzdeler ve öneri hakkında yardım',
                    confidence_explanation:
                        'Yüzdeler, her DBMS için algılanan SQL lehçesiyle eşleşme endeksini gösterir.',
                    description:
                        "SQL lehçesi otomatik olarak tanımlanamadı. Bu şemanın hangi DBMS'den geldiğini onaylayın.",
                    choose_source: 'Kaynak DBMS seç',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} (%{{percent}} güven, otomatik algılama)',
                    recommended_tooltip: 'Önerilen DBMS',
                    recommended_aria: '{{database}}, önerilen DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS uyumsuzluğu',
                        mismatch_description:
                            'Dosya {{detected}} gösteriyor, ancak {{selected}} seçmiştiniz.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'Bu içe aktarma için uygulanacak seçeneği belirleyin.',
                        selection_help_percentages:
                            'Yüzdeler, her DBMS için eşleşme indeksini gösterir.',
                        selection_help_recommended:
                            "Yıldız, dosyada belirtilen DBMS'yi işaretler.",
                        selection_help_aria:
                            'Yüzdeler ve öneri hakkında yardım',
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
                    dialect: '{{database}} algılandı',
                    dbml: 'DBML algılandı',
                    metadata_json: 'Meta veri JSON algılandı',
                    diagram_json: 'Diyagram JSON algılandı',
                    invalid_diagram_json: 'Geçersiz diyagram JSON',
                    sql_ambiguous_title: 'SQL algılandı',
                    sql_ambiguous_description: 'Veritabanı tanımlanamadı.',
                    clickhouse_unsupported: 'ClickHouse SQL algılandı',
                    unsupported: 'Desteklenmeyen format',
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
                    analyzing_project: 'Proje arşivi analiz ediliyor…',
                    detected: '{{framework}} projesi algılandı',
                    migrations_found_one: '{{count}} göç bulundu',
                    migrations_found_other: '{{count}} göç bulundu',
                    schema_files_found_one: '{{count}} şema dosyası bulundu',
                    schema_files_found_other: '{{count}} şema dosyası bulundu',
                    model_snapshots_found_one:
                        '{{count}} model anlık görüntüsü bulundu',
                    model_snapshots_found_other:
                        '{{count}} model anlık görüntüsü bulundu',
                    sql_migrations_found_one: '{{count}} SQL göçü bulundu',
                    sql_migrations_found_other: '{{count}} SQL göçü bulundu',
                    migrations_button_one: '{{count}} göç',
                    migrations_button_other: '{{count}} göç',
                    schema_files_button_one: '{{count}} şema dosyası',
                    schema_files_button_other: '{{count}} şema dosyası',
                    model_snapshots_button_one:
                        '{{count}} model anlık görüntüsü',
                    model_snapshots_button_other:
                        '{{count}} model anlık görüntüsü',
                    sql_migrations_button_one: '{{count}} SQL göçü',
                    sql_migrations_button_other: '{{count}} SQL göçü',
                    multiple_projects_title:
                        'Birden fazla veritabanı şeması algılandı',
                    multiple_projects_description:
                        'Bu arşivde birden fazla desteklenen veritabanı projesi var. Hangisini içe aktaracağınızı seçin.',
                    multiple_database_groups_title:
                        'Birden fazla veritabanı şeması algılandı',
                    multiple_database_groups_description:
                        'Bu proje birden fazla veritabanı şeması içeriyor. Hangisini içe aktaracağınızı seçin.',
                    choose_database_group: 'Veritabanı şeması seçin',
                    group_recommended_aria: '{{label}} önerilir',
                    group_recommended_tooltip: 'Önerilen şema',
                    choose_project: 'Proje seçin',
                    unsupported_project: 'Desteklenmeyen proje arşivi',
                    unsupported_project_description:
                        'Bu arşivde desteklenen bir Laravel, Prisma, Drizzle, Rails, Entity Framework Core veya Django veritabanı projesi bulunamadı.',
                    project_root: 'Proje kökü: {{path}}',
                    sign_in_to_import_framework:
                        'İçe aktarma kullanılabilir olduğunda {{framework}} projelerini içe aktarmak için oturum açın.',
                    remote_processing_notice:
                        'İçe aktarma kullanılabilir olduğunda yalnızca şemayla ilgili dosyalar işlenecek.',
                    remote_processing_scope:
                        'Tam arşiv ve ilgisiz kaynak dosyaları asla yüklenmez.',
                    remote_processing_security:
                        'Analiz statiktir ve yüklenen kodu çalıştırmaz.',
                },
                errors: {
                    unreadable_file: 'Seçilen dosya okunamadı.',
                    malformed_json: 'JSON içeriği ayrıştırılamadı.',
                    unsupported:
                        'Bu format şema içe aktarma için desteklenmiyor.',
                    diagram_json:
                        'Diyagram JSON, diyagram dosyası seçeneğinden içe aktarılabilir.',
                    clickhouse_unsupported:
                        'ClickHouse için SQL DDL içe aktarma desteklenmiyor. DBML kullanın veya mevcut bir veritabanından içe aktarın.',
                    file_too_large: "Seçilen dosya 5 MB'tan büyük.",
                    archive_too_large: 'Seçilen proje arşivi 50 MB’dan büyük.',
                    archive_invalid:
                        'Seçilen dosya geçerli bir proje arşivi değil.',
                    unsupported_file_extension:
                        'Yalnızca .sql, .dbml, .json ve .zip proje arşivleri desteklenir.',
                    import_failed:
                        'Şema içe aktarılamadı. İçeriği kontrol edip tekrar deneyin.',
                    invalid_diagram_json:
                        'Diyagram JSON geçersiz. Dosyayı kontrol edip tekrar deneyin.',
                    invalid_diagram_json_hint:
                        'Dosyayı kontrol edip tekrar deneyin.',
                    project_import: {
                        unauthenticated:
                            'Bu proje çerçevesini içe aktarmak için oturum açın.',
                        parser_unavailable:
                            'Bu proje çerçevesi şu anda içe aktarılamıyor. Daha sonra tekrar deneyin.',
                        unsafe_path:
                            'Bu proje paketindeki bir dosya yolu izin verilmiyor.',
                        duplicate_path:
                            'Bu proje paketi yinelenen dosya yolları içeriyor.',
                        disallowed_file:
                            'Paket, seçilen çerçeve için izin verilmeyen bir dosya içeriyor.',
                        missing_evidence:
                            'Paket, seçilen çerçeve için yeterli şema dosyası içermiyor.',
                        bundle_too_many_files:
                            'Proje paketi çok fazla dosya içeriyor.',
                        bundle_file_too_large:
                            'Proje paketindeki bir dosya çok büyük.',
                        bundle_total_too_large:
                            'Proje paketi toplamda çok büyük.',
                        parse_failed:
                            'Proje şeması ayrıştırılamadı. Arşivi kontrol edip tekrar deneyin.',
                        network_failure:
                            'Proje içe aktarma isteği tamamlanamadı. Bağlantınızı kontrol edip tekrar deneyin.',
                        remote_failure:
                            'Proje içe aktarma hizmeti beklenmeyen bir hata döndürdü. Daha sonra tekrar deneyin.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS Talimatları',
                    title: 'Talimatlar',
                    step_1: "Araçlar > Seçenekler > Sorgu Sonuçları > SQL Server'a gidin.",
                    step_2: 'Eğer "Sonuçlar Izgaraya" kullanıyorsanız, Maksimum Karakterlerin Alınması için XML olmayan veriler (9999999 olarak ayarlanmış) değiştirin.',
                },
            },
            // TODO: Translate
            cancel: 'İptal',
            back: 'Geri',
            empty_diagram: 'Boş veritabanı',
            continue: 'Devam',
            import: 'İçe Aktar',
        },
        share_diagram_dialog: {
            title: 'Diyagramı paylaş',
            description:
                'Düzenleyici veya görüntüleyici erişimiyle işbirlikçileri davet edin. Zaten bir FoxalDB hesabına sahip olmalıdırlar.',
            share_button: 'Paylaş',
            empty_members: 'Henüz işbirlikçi yok.',
            remove: 'Kaldır',
            roles: {
                owner: 'Sahip',
                editor: 'Düzenleyici',
                viewer: 'Görüntüleyici',
            },
            add_member: {
                title: 'İşbirlikçi ekle',
                email_label: 'E-posta',
                email_placeholder: 'E-posta adresi',
                add: 'Ekle',
                adding: 'Ekleniyor…',
                cancel: 'İptal',
                success: 'Paylaşım güncellendi.',
                helper: 'FoxalDB hesabı olan kişiler hemen erişir. Yoksa bu e-posta için bir davet oluştururuz. Roller paylaşım panelinden değiştirilebilir.',
            },
            invitations: {
                heading: 'Bekleyen davetler',
                pending: 'Bekliyor',
                expired: 'Süresi doldu',
                expires: '{{date}} tarihinde sona erer',
                resend: 'Yeniden gönder',
                resending: 'Yeniden gönderiliyor…',
                renewed: 'Davet yenilendi.',
                revoke: 'Daveti iptal et',
                role_failed: 'Davet rolü değiştirilemedi.',
                resend_failed: 'Davet yenilenemedi.',
                resend_limited: 'Bu daveti yeniden göndermeden önce bekleyin.',
                revoke_failed: 'Davet iptal edilemedi.',
                load_failed: 'Davetler yüklenemedi.',
            },
            errors: {
                load_failed: 'İşbirlikçiler yüklenemedi.',
                add_failed: 'İşbirlikçi eklenemedi.',
                role_failed: 'İşbirlikçinin rolü değiştirilemedi.',
                remove_failed: 'İşbirlikçi kaldırılamadı.',
            },
        },

        diagram_invitation: {
            title: 'Diyagram daveti',
            loading: 'Davet yükleniyor…',
            invited_by: 'Davet eden',
            diagram: 'Diyagram',
            role: 'Rol',
            sent_to: 'Gönderilen',
            expires: 'Sona erme',
            create_account: 'Hesap oluştur',
            sign_in: 'Giriş yap',
            back: 'Geri',
            wrong_account:
                'Bu davet {{invitedEmail}} adresine gönderildi. Şu anda {{currentEmail}} olarak giriş yaptınız.',
            switch_account: 'Çıkış yap ve hesap değiştir',
            accept: 'Daveti kabul et',
            accepting: 'Kabul ediliyor…',
            accepted: 'Bu davet zaten kabul edildi.',
            open_diagram: 'Diyagramı aç',
            expired: 'Bu davetin süresi doldu.',
            revoked: 'Bu davet iptal edildi.',
            invalid: 'Bu davet bağlantısı geçersiz.',
            retry: 'Yeniden dene',
            generic_error: 'Bir şeyler ters gitti. Lütfen yeniden deneyin.',
        },

        diagram_role: {
            owner: 'Sahip',
            editor: 'Düzenleyici',
            viewer: 'Görüntüleyici',
        },

        editor_role: {
            view_only: 'Yalnızca görüntüleme',
        },

        open_diagram_dialog: {
            title: 'Diyagram aç',
            description: 'Açmak için listeden bir diyagram seçin.',
            tabs: {
                device: 'Bu cihazda',
                online: 'Çevrimiçi',
            },
            local_storage_indicator: {
                description: 'Bu diyagram yalnızca bu tarayıcıda saklanır.',
            },
            empty: {
                device: 'Bu cihazda diyagram yok.',
                online: 'Çevrimiçi diyagram yok.',
                online_role_filter: 'Bu rol için çevrimiçi diyagram yok.',
            },
            role_filter: {
                all: 'Tüm roller',
                popover_title: 'Role göre filtrele',
                filter_button_aria: 'Rol filtresini aç',
                clear: 'Filtreyi temizle',
            },
            guest_online_disabled:
                'Çevrimiçi diyagramlarınıza erişmek için giriş yapın.',
            table_columns: {
                database: 'Veritabanı',
                name: 'Diyagram',
                role: 'Rol',
                created_at: 'Oluşturuldu',
                last_modified: 'Değiştirildi',
                tables_count: 'Tablolar',
                actions: 'İşlemler',
            },
            cancel: 'İptal',
            open: 'Aç',
            new_diagram: 'Yeni diyagram',
            put_online: {
                label: 'Çevrimiçi yap',
                copy: 'Kopyala',
                move: 'Taşı',
                sign_in_required:
                    'Bu diyagramı çevrimiçi yapmak için giriş yapın',
            },
            errors: {
                put_online_failed: 'Diyagram çevrimiçi yapılamadı.',
                duplicate_failed: 'Diyagram kopyalanamadı.',
                copy_to_device_failed: 'Diyagram bu cihaza kopyalanamadı.',
            },
            diagram_actions: {
                open: 'Aç',
                duplicate: 'Kopyala',
                copy_to_device: 'Bu cihaza kopyala',
                delete: 'Sil',
            },
        },

        export_wizard: {
            filter: {
                back: 'Geri',
                mode: {
                    none: 'Filtre yok',
                    current: 'Geçerli filtre',
                    custom: 'Özel filtre',
                    saved: 'Kayıtlı filtre',
                },
                trigger: {
                    none: 'Dışa aktarma filtresi',
                    current: 'Düzenleyici geçerli filtresi',
                    custom: 'Özel dışa aktarma filtresi',
                    saved: 'Kayıtlı filtre: {{name}}',
                    saved_missing: 'Kayıtlı filtre kullanılamıyor',
                },
                custom: {
                    use_draft: 'Bu özel filtreyi kullan',
                },
                saved: {
                    search_placeholder: 'Filtre ara…',
                    search_aria: 'Kayıtlı filtreleri ara',
                    empty: 'Henüz kayıtlı filtre yok.',
                    invalid: 'Bu kayıtlı filtre bu diyagram için geçersiz.',
                },
                block: {
                    custom_inactive:
                        'Tam bir koşul ekleyin veya başka bir filtre modu seçin.',
                    current_inactive:
                        'Düzenleyici filtresi boş. Başka bir dışa aktarma filtresi seçin.',
                    saved_missing: 'Bu kayıtlı filtre artık kullanılamıyor.',
                    saved_invalid: 'Bu kayıtlı filtre uygulanamıyor.',
                    too_complex: 'Bu filtre dışa aktarma için fazla karmaşık.',
                    invalid_references:
                        'Bu filtre diyagramda eksik öğelere başvuruyor.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        'Bu dışa aktarmadan {{count}} CHECK kısıtı hariç tutuldu',
                    trigger_aria_other:
                        'Bu dışa aktarmadan {{count}} CHECK kısıtı hariç tutuldu',
                },
                tooltip: {
                    title_one: '{{count}} CHECK kısıtı hariç tutuldu',
                    title_other: '{{count}} CHECK kısıtı hariç tutuldu',
                    excluded_field_one:
                        'Bu kısıt, filtre tarafından hariç tutulan bir alan kullanıyor.',
                    excluded_field_other:
                        'Bu kısıtlar, filtre tarafından hariç tutulan alanlar kullanıyor.',
                    unverified_one:
                        'Bu kısıtın kullandığı alanlar kesin olarak belirlenemedi.',
                    unverified_other:
                        'Bu kısıtların kullandığı alanlar kesin olarak belirlenemedi.',
                    invalid_expression_one: 'Bu kısıt doğrulanamadı.',
                    invalid_expression_other: 'Bu kısıtlar doğrulanamadı.',
                    local_policy:
                        'Kısmi tablo dışa aktarımlarında yerel diyagramlar için CHECK analizi kullanılamaz.',
                    service_unavailable:
                        'Analiz hizmeti geçici olarak kullanılamıyor. Doğrulanmamış kısıtlar önlem olarak hariç tutuldu.',
                    unsupported_dialect:
                        'Bu veritabanı lehçesi için CHECK analizi desteklenmiyor.',
                    resource_limit:
                        'Diyagram analiz için çok büyüktü. Doğrulanmamış kısıtlar hariç tutuldu.',
                    show_details: 'Ayrıntılar için tıklayın.',
                },
                popover: {
                    title_one: 'Hariç tutulan CHECK kısıtı ({{count}})',
                    title_other: 'Hariç tutulan CHECK kısıtları ({{count}})',
                    close_aria: 'CHECK hariç tutma ayrıntılarını kapat',
                },
                detail: {
                    excluded_field_one:
                        'Filtre tarafından hariç tutulan alan: {{field}}',
                    excluded_fields_other:
                        'Filtre tarafından hariç tutulan alanlar: {{fields}}',
                    excluded_field_unknown:
                        'Bu kısıt, filtre tarafından hariç tutulan alanları kullanıyor.',
                    unverified: 'Bu kısıtın bağımlılıkları belirlenemedi.',
                    invalid_expression: 'Bu kısıt doğrulanamadı.',
                    unsupported_dialect:
                        'Bu veritabanı lehçesi için CHECK analizi desteklenmiyor.',
                    analysis_unavailable:
                        'Bu dışa aktarma için bu kısıt doğrulanamadı.',
                    resource_limit:
                        'Diyagram analiz sınırlarını aştığı için bu kısıt analiz edilemedi.',
                },
            },
            title: 'Dışa aktar',
            description: 'Diyagramınızı dışa aktarmak için bir format seçin.',
            back: 'Geri',
            export: 'Dışa aktar',
            generated_files: {
                close_preview: 'Önizlemeyi kapat',
                close_preview_aria: 'Dosya önizlemesini kapat',
            },
            sql: {
                target_step: {
                    title: 'SQL dışa aktar',
                    description:
                        '{{database}} diyagramınız için bir hedef veritabanı seçin.',
                    source_label: 'Kaynak veritabanı: {{database}}',
                    same_dialect_description:
                        '{{database}} DDL olarak dışa aktar',
                    cross_dialect_description:
                        '{{source}} kaynağından {{target}} hedefine dönüştür',
                },
                unsupported_source: {
                    title: '{{database}} için SQL dışa aktarma kullanılamıyor',
                    description:
                        "FoxalDB'de bu veritabanı türü için deterministik SQL dışa aktarma desteklenmiyor.",
                },
                preview_step: {
                    title: 'SQL önizleme',
                    description: 'Oluşturulan {{database}} betiğini inceleyin.',
                    target_label: 'Hedef: {{database}}',
                    generating: '{{database}} SQL oluşturuluyor...',
                    download: 'SQL indir',
                    error: 'SQL oluşturulamadı. Lütfen tekrar deneyin.',
                    empty: 'Mevcut diyagram için SQL oluşturulmadı.',
                },
            },
            sections: {
                database: 'Veritabanı',
                framework: 'Framework',
                portable: 'Şema',
                visual: 'Görsel',
            },
            targets: {
                unsupported_framework:
                    '{{framework}} dışa aktarımı diyagramın veritabanı yönetim sistemiyle uyumlu değil',
                sql: {
                    title: 'SQL',
                    description: 'Geçerli diyagram için veritabanı DDL betiği',
                    description_generic: 'Veritabanı DDL betiği',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Taşınabilir DBML şema dosyası',
                    coming_soon:
                        "Dosya dışa aktarma yakında. DBML'yi kenar panelinde görüntüleyin ve kopyalayın.",
                },
                framework: {
                    coming_soon:
                        'Gelecekteki bir dışa aktarma aşaması için planlandı.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Taşınabilir FoxalDB diyagram dosyası',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel migrasyon ZIP arşivi',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma şema dışa aktarma',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core dışa aktarma',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails şema dışa aktarma',
                },
                django: {
                    title: 'Django',
                    description:
                        'Django 6.1 doğrudan entegre uygulama dışa aktarımı',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 şema paketi dışa aktarma',
                },
                png: {
                    title: 'PNG',
                    description: 'Raster görüntü',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Raster görüntü',
                },
                svg: {
                    title: 'SVG',
                    description: 'Diyagramın SVG anlık görüntüsü',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Oluşturulan DBML şemasını inceleyin.',
                    generating: 'DBML oluşturuluyor...',
                    download: 'DBML indir',
                    error: 'DBML oluşturulamadı. Lütfen tekrar deneyin.',
                    empty: 'Mevcut diyagram için DBML oluşturulmadı.',
                },
            },
            json: {
                download_step: {
                    description:
                        'Bu diyagramın taşınabilir bir kopyasını dışa aktarın.',
                    explanation:
                        'Diyagramın tamamı dışa aktarılır. Bu dosyayı içe aktarmak yeni bir diyagram oluşturur; mevcut diyagramın üzerine yazılmaz.',
                    filename_label: 'Dosya adı: {{filename}}',
                    download: 'JSON indir',
                    loading: 'JSON önizlemesi yükleniyor...',
                    empty: 'Geçerli dışa aktarma filtresiyle eşleşen tablo veya görünüm yok.',
                },
            },
            visual: {
                preview: {
                    title: 'Önizleme',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Geçerli dışa aktarma filtresiyle eşleşen tablo veya görünüm yok.',
                },
                options_step: {
                    description:
                        'Bu {{format}} görselinin nasıl dışa aktarılacağını seçin.',
                    explanation:
                        'Canlı önizleme ile filtrelenmiş diyagram görselini dışa aktarın.',
                    show_views: 'Görünümleri göster',
                    show_views_description:
                        'Dışa aktarma filtresini geçen veritabanı görünümlerini dahil et.',
                    show_areas: 'Alanları göster',
                    show_areas_description:
                        'Gruplanmış tabloların etrafına alan çerçeveleri çiz. Alanları gizlemek tabloları taşımaz.',
                    show_notes: 'Notları göster',
                    show_notes_description:
                        'Dışa aktarılan görselde diyagram notlarını dahil et.',

                    filename_label: 'Dosya adı: {{filename}}',
                    extent_label: 'Dışa aktarma alanı',
                    extent_diagram: 'Tam diyagram',
                    extent_diagram_description:
                        'Geçerli görünümün dışındaki tablolar dahil, şu anda çizilen diyagramın tamamını ekleyin.',
                    extent_viewport: 'Geçerli görünüm',
                    extent_viewport_description:
                        'Yalnızca tuvalde şu anda görüneni dışa aktarın.',
                    scale_label: 'Ölçek',
                    scale_description:
                        'Dışa aktarma çözünürlüğünü çarpar.\n2x, piksel genişliğini ve yüksekliğini ikiye katlar.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Arka plan desenini ekle',
                    pattern_description:
                        'Arka plana hafif bir ızgara deseni ekleyin.',
                    transparent: 'Şeffaf arka plan',
                    transparent_description:
                        'PNG dosyasını düz bir arka plan rengi olmadan dışa aktarın.',
                    svg_limitation:
                        'Bu SVG, tarayıcı için bir diyagram anlık görüntüsüdür;\ntam düzenlenebilir bir vektör dosyası değildir.',
                    svg_limitation_aria:
                        'SVG dışa aktarma sınırlamaları hakkında',
                    export: 'Dışa aktar',
                    generating: 'Görsel oluşturuluyor...',
                    error: 'Görsel dışa aktarılamadı. Lütfen tekrar deneyin.',
                    error_canvas:
                        'Dışa aktarılacak diyagram tuvali bulunamadı.',
                    error_too_large:
                        'Bu diyagram {{scale}} ölçeğinde dışa aktarılamayacak kadar büyük. Ölçeği düşürün veya geçerli görünümü dışa aktarın.',
                    error_empty: 'Tuvalde dışa aktarılacak bir şey yok.',
                },
            },
            prisma: {
                unsupported_database:
                    'Prisma dışa aktarımı mevcut veritabanı türü için kullanılamaz.',
                version_step: {
                    title: 'Prisma sürümü',
                    description:
                        'schema.prisma dışa aktarımı için Prisma ana sürümünü seçin.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Önerilen',
                    prisma_6: 'Prisma 6',
                    continue: 'Devam',
                },
                preview_step: {
                    description: 'Oluşturulan Prisma şemasını inceleyin.',
                    generating: 'Prisma şeması oluşturuluyor...',
                    download: 'schema.prisma indir',
                    generation_error:
                        'Prisma şeması oluşturulamadı. Lütfen tekrar deneyin.',
                    empty: 'Mevcut diyagram için Prisma şeması oluşturulmadı.',
                    limitations: 'Sınırlamalar',
                    errors: {
                        unsupported_database:
                            'Bu veritabanı türü için Prisma dışa aktarımı desteklenmiyor.',
                        empty_diagram:
                            'Diyagramda dışa aktarılabilir tablo yok.',
                        invalid_primary_key:
                            'Bir tablonun birincil anahtar yapılandırması geçersiz.',
                        unsupported_structural_field:
                            'Birincil veya yabancı anahtar desteklenmeyen bir alan türü kullanıyor.',
                        invalid_enum: 'Bir enum tanımı dışa aktarılamadı.',
                    },
                    notes: {
                        view_skipped:
                            'Veritabanı görünümleri Prisma şemalarına dışa aktarılmaz.',
                        schema_namespace_unsupported:
                            'Tablo şemaları/ad alanları bu dışa aktarımda eşlenmez.',
                        unsupported_field_omitted:
                            'Desteklenmeyen bazı alanlar atlandı.',
                        unsupported_default_omitted:
                            'Desteklenmeyen bazı varsayılan değerler atlandı.',
                        unsupported_index_omitted: 'Bazı dizinler atlandı.',
                        relation_skipped: 'Bir ilişki dışa aktarılamadı.',
                        relation_degraded:
                            'Bir ilişki düşük doğrulukla dışa aktarıldı.',
                        composite_fk_unsupported:
                            'Bileşik yabancı anahtarlar desteklenmiyor.',
                        many_to_many_label_only:
                            'Birleştirme tablosu olmayan çoktan çoğa ilişkiler yalnızca etiket olarak dışa aktarılır.',
                        set_null_omitted:
                            'Desteklenmeyen yerlerde ON DELETE SET NULL atlandı.',
                        enum_skipped: 'Bir enum dışa aktarılamadı.',
                        composite_type_skipped:
                            'Bileşik bir tür dışa aktarılamadı.',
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
                    'EF Core dışa aktarma, geçerli veritabanı türü için kullanılamaz.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'Bu EF Core dışa aktarımı hakkında',
                    export_info:
                        'Bu dışa aktarım bir EF Core 10 (.NET 10) model projesi oluşturur.\nMigrasyonlar dahil değildir.\nDışa aktarılan projeden EF Core CLI ile yerelde oluşturun.',
                    explanation:
                        'Bir EF Core 10 (.NET 10) model projesi dışa aktarın. Veritabanı sağlayıcısı geçerli diyagramdan çıkarılır. Geçişler (migrations) üretilmez; bunları dışa aktarılan projeden yerel olarak oluşturabilirsiniz.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Sağlayıcı: {{provider}}',
                    migrations_not_generated:
                        'Bu dışa aktarma geçiş dosyaları içermez. EF Core CLI ile geçişleri yerel olarak oluşturmak için üretilen projeyi kullanın.',
                    namespace: 'Ad alanı',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Üretilen proje için kök C# ad alanı.\nSunucunun diyagram adından bir ad seçmesi için boş bırakın.',
                    namespace_help_aria: 'Ad alanı yardımı',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext sınıf adı.\nAppDbContext kullanmak için boş bırakın.',
                    db_context_help_aria: 'DbContext yardımı',
                    export: 'Dışa aktar',
                    generating: 'EF Core projesi oluşturuluyor…',
                    error_rate_limited:
                        'Çok fazla dışa aktarma isteği. Lütfen biraz bekleyip yeniden deneyin.',
                    error_unexpected:
                        'EF Core projesi dışa aktarılamadı. Lütfen yeniden deneyin.',
                    error_semantic: 'EF Core projesi oluşturulamadı.',
                    error_unauthenticated:
                        'EF Core projelerini dışa aktarmak için oturum açmanız gerekir.',

                    errors: {
                        empty_diagram:
                            'Diyagramda dışa aktarılabilir tablo yok.',
                    },
                },
                result_step: {
                    description: 'Oluşturulan EF Core projesini inceleyin.',
                    success: 'EF Core projesi oluşturuldu.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Sağlayıcı: {{provider}}',
                    generated_files: 'Oluşturulan dosyalar ({{count}})',
                    notes: 'Notlar',
                    download_zip: 'ZIP indir',
                    error_unsafe_path:
                        'Dışa aktarma güvenli olmayan bir dosya yolu içeriyor ve indirilmedi.',
                    error_empty_files: 'Dışa aktarma hiçbir dosya içermiyordu.',
                },
            },
            rails: {
                unsupported_database:
                    'Rails dışa aktarma, geçerli veritabanı türü için kullanılamaz.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'Bu Rails dışa aktarımı hakkında',
                    export_info:
                        'Bu dışa aktarma, Rails 8.1 için mevcut şemanın temelidir; yeniden oluşturulmuş bir göç geçmişi değildir. Oluşturulan README’deki talimatlara göre yeni veya mevcut bir Rails uygulamasına uygulayın.',
                    explanation:
                        'Bu dışa aktarma, Rails 8.1 için mevcut şemanın temelidir; yeniden oluşturulmuş bir göç geçmişi değildir. Oluşturulan README’deki talimatlara göre yeni veya mevcut bir Rails uygulamasına uygulayın.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Sağlayıcı: {{provider}}',
                    generating: 'Rails paketi oluşturuluyor...',
                    success: 'Rails 8.1 paketi oluşturuldu.',
                    generated_files: 'Oluşturulan dosyalar ({{count}})',
                    notes_heading: 'Notlar',
                    notes: railsExportNoteMessages,
                    download_zip: 'ZIP indir',
                    retry: 'Yeniden dene',
                    error_semantic: 'Rails paketi oluşturulamadı.',
                    error_unauthenticated:
                        'Rails paketlerini dışa aktarmak için oturum açmanız gerekir.',
                    error_invalid_request:
                        'Diyagram dışa aktarılamadı. Geçersiz veya çok büyük olabilir.',
                    error_rate_limited:
                        'Çok fazla dışa aktarma isteği. Lütfen bir süre bekleyip yeniden deneyin.',
                    error_unexpected:
                        'Rails paketi dışa aktarılamadı. Lütfen yeniden deneyin.',
                    error_unsafe_path:
                        'Dışa aktarma güvenli olmayan bir dosya yolu içeriyor ve indirilmedi.',
                    error_empty_files: 'Dışa aktarma hiçbir dosya içermiyordu.',
                    error_invalid_package:
                        'Oluşturulan paket geçersiz ve indirilmedi.',

                    errors: {
                        empty_diagram:
                            'Diyagramda dışa aktarılabilir tablo yok.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django dışa aktarımı şu anda PostgreSQL, MySQL, MariaDB ve SQLite destekler.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'Bu Django dışa aktarımı hakkında',
                    export_info:
                        'Bu dışa aktarım doğrudan entegre edilebilir bir Django uygulamasıdır (`foxaldb_models`). 0001_initial.py, mevcut şemanın başlangıç migrasyonudur; yeniden oluşturulmuş Django migrasyon geçmişi değildir. Django 6.1.3 karşısında çalışma zamanı doğrulaması SQLite, PostgreSQL, MySQL ve MariaDB için yapılmıştır.',
                    explanation:
                        'Bu dışa aktarım doğrudan entegre edilebilir bir Django uygulamasıdır (`foxaldb_models`). 0001_initial.py, mevcut şemanın başlangıç migrasyonudur; yeniden oluşturulmuş Django migrasyon geçmişi değildir. Django 6.1.3 karşısında çalışma zamanı doğrulaması SQLite, PostgreSQL, MySQL ve MariaDB için yapılmıştır.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Sağlayıcı: {{provider}}',
                    package_type:
                        'Paket: doğrudan entegre Django uygulaması (`foxaldb_models`)',
                    generating: 'Django paketi oluşturuluyor…',
                    success: 'Django 6.1 paketi oluşturuldu.',
                    generated_files: 'Oluşturulan dosyalar ({{count}})',
                    notes_heading: 'Notlar',
                    warnings_heading: 'Uyarılar ({{count}})',
                    adaptations_heading_one: 'Teknik uyarlama',
                    adaptations_heading_other: 'Teknik uyarlamalar ({{count}})',
                    path_label: 'Yol: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'ZIP indir',
                    retry: 'Yeniden dene',
                    error_semantic: 'Django paketi oluşturulamadı.',
                    error_unauthenticated:
                        'Django paketlerini dışa aktarmak için oturum açmanız gerekir.',
                    error_invalid_request:
                        'Diyagram dışa aktarılamadı. Geçersiz veya çok büyük olabilir.',
                    error_rate_limited:
                        'Çok fazla dışa aktarma isteği. Lütfen biraz bekleyip tekrar deneyin.',
                    error_unexpected:
                        'Django dışa aktarımı sunucuda başarısız oldu. Lütfen tekrar deneyin.',
                    error_network:
                        'Sunucuya ulaşılamadı. Bağlantınızı kontrol edip tekrar deneyin.',
                    error_unsafe_path:
                        'Dışa aktarma güvenli olmayan bir dosya yolu içeriyor ve indirilmedi.',
                    error_empty_files:
                        'Dışa aktarma herhangi bir dosya içermiyordu.',
                    error_invalid_package:
                        'Oluşturulan paket geçersiz ve indirilmedi.',
                    errors: {
                        unsupported_database:
                            'Bu veritabanı türü için Django dışa aktarımı kullanılamaz.',
                        empty_diagram:
                            'Diyagramda dışa aktarılabilir tablo yok.',
                        unsupported_structural_field:
                            "«{{path}}» üzerindeki birincil anahtar alanı Django'da temsil edilemez.",
                        mysql_catalog_collision:
                            '«{{path}}» için katalog kaldırıldıktan sonra MySQL katalogları çakışıyor.',
                        mariadb_catalog_collision:
                            '«{{path}}» için katalog kaldırıldıktan sonra MariaDB katalogları çakışıyor.',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle dışa aktarma şu anda PostgreSQL, MySQL, MariaDB ve SQLite’ı destekler.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'Bu Drizzle dışa aktarımı hakkında',
                    export_info:
                        'Bu dışa aktarma bir Drizzle şema paketidir. schema.ts doğruluk kaynağıdır. drizzle.config.ts kimlik bilgisi içermez (yalnızca diyalekt, şema yolu ve çıktı dizini). SQL geçiş geçmişi yeniden oluşturulmaz. drizzle-kit çalışma zamanı doğrulaması SQLite, PostgreSQL, MySQL ve MariaDB için yapılmıştır.',
                    explanation:
                        'Bu dışa aktarma bir Drizzle şema paketidir. schema.ts doğruluk kaynağıdır. drizzle.config.ts kimlik bilgisi içermez (yalnızca diyalekt, şema yolu ve çıktı dizini). SQL geçiş geçmişi yeniden oluşturulmaz. drizzle-kit çalışma zamanı doğrulaması SQLite, PostgreSQL, MySQL ve MariaDB için yapılmıştır.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Sağlayıcı: {{provider}}',
                    package_type:
                        'Paket: Drizzle şeması (schema.ts + drizzle.config.ts)',
                    generating: 'Drizzle paketi oluşturuluyor…',
                    success: 'Drizzle paketi oluşturuldu.',
                    generated_files: 'Oluşturulan dosyalar ({{count}})',
                    notes_heading: 'Notlar',
                    warnings_heading: 'Uyarılar ({{count}})',
                    adaptations_heading_one: 'Teknik uyarlama',
                    adaptations_heading_other: 'Teknik uyarlamalar ({{count}})',
                    path_label: 'Yol: {{path}}',
                    unknown_note:
                        'Ek bir dışa aktarma notu döndürüldü ve yerelleştirilemedi.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'ZIP indir',
                    retry: 'Yeniden dene',
                    error_semantic: 'Drizzle paketi oluşturulamadı.',
                    error_unauthenticated:
                        'Drizzle paketlerini dışa aktarmak için oturum açmanız gerekir.',
                    error_invalid_request:
                        'Diyagram dışa aktarılamadı. Geçersiz veya çok büyük olabilir.',
                    error_rate_limited:
                        'Çok fazla dışa aktarma isteği. Lütfen bir süre bekleyip yeniden deneyin.',
                    error_unexpected:
                        'Sunucuda Drizzle dışa aktarma başarısız oldu. Lütfen yeniden deneyin.',
                    error_network:
                        'Sunucuya ulaşılamıyor. Bağlantınızı kontrol edip yeniden deneyin.',
                    error_unsafe_path:
                        'Dışa aktarma güvenli olmayan bir dosya yolu içeriyor ve indirilmedi.',
                    error_empty_files: 'Dışa aktarma hiçbir dosya içermiyordu.',
                    error_invalid_package:
                        'Oluşturulan paket geçersiz ve indirilmedi.',
                    errors: {
                        unsupported_database:
                            'Bu veritabanı türü için Drizzle dışa aktarma kullanılamaz.',
                        empty_diagram:
                            'Diyagramda dışa aktarılabilir tablo yok.',
                        unsupported_structural_field:
                            '«{{path}}» üzerindeki bir birincil anahtar veya yapısal alan Drizzle’da temsil edilemez.',
                        mysql_catalog_collision:
                            'Birden fazla MySQL kataloğu aynı fiziksel tabloyu «{{path}}» içeriyor ve güvenle tek bir Drizzle MySQL şemasına düzleştirilemez.',
                        mariadb_catalog_collision:
                            'Birden fazla MariaDB kataloğu aynı fiziksel tabloyu «{{path}}» içeriyor ve güvenle tek bir Drizzle MariaDB şemasına düzleştirilemez.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Laravel migrasyonlarının nasıl dışa aktarılacağını seçin.',
                    explanation:
                        'Geçerli diyagramdan Laravel migrasyon dosyalarını içeren bir ZIP oluşturun.',
                    filename_label: 'Dosya adı: {{filename}}',
                    laravel_version: 'Laravel sürümü',
                    version_recommended: 'Önerilen',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy sürüm',
                    legacy_warning_description:
                        'Bu Laravel sürümü artık güvenlik düzeltmesi almıyor. Migration yapısı denetlenir, ancak bu sürümdeki çalıştırma artık otomatik olarak test edilmez.',
                    include_indexes: 'Tablo dizinlerini dahil et',
                    include_indexes_description:
                        'Açık tablo dizin tanımlarını dışa aktarın.\nAlan düzeyindeki benzersiz kısıtlamalar her zaman dahildir.',
                    include_foreign_keys: 'Yabancı anahtarları dahil et',
                    include_foreign_keys_description:
                        'Yabancı anahtarlar için ayrı migrasyon dosyaları dışa aktarın.',
                    export: 'Dışa aktar',
                    generating: 'Laravel migrasyonları oluşturuluyor...',
                    error: 'Laravel migrasyonları dışa aktarılamadı. Lütfen tekrar deneyin.',
                    error_unauthenticated:
                        'Laravel migrasyonlarını dışa aktarmak için oturum açmalısınız.',
                    error_forbidden: 'Bu diyagramı dışa aktarma izniniz yok.',
                    error_not_found: 'Bu diyagram bulunamadı.',
                    error_empty: 'Bu diyagramda dışa aktarılabilir tablo yok.',
                    error_invalid:
                        'Diyagram dışa aktarılamadı. Şemayı kontrol edip tekrar deneyin.',
                    error_network:
                        'Sunucuya ulaşılamadı. Bağlantınızı kontrol edip tekrar deneyin.',
                },
            },
        },

        export_dialog: {
            title: 'Dışa Aktar',
            description: 'Diyagramınızı dışa aktarmak için bir format seçin.',
            schema_code_section: 'Şema / Kod',
            visual_section: 'Görsel',
            sql: {
                title: 'SQL',
                description: 'Geçerli diyagram için veritabanı DDL betiği',
                description_generic: 'Veritabanı DDL betiği',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    "Dosya dışa aktarma yakında. DBML'i kenar çubuğunda görüntüleyin ve kopyalayın.",
            },
            diagram_json: {
                title: 'Diyagram JSON',
                description: 'Taşınabilir FoxalDB diyagram dosyası',
            },
            laravel_migrations: {
                title: 'Laravel migrasyonları',
                description: 'Laravel migrasyon ZIP arşivi',
            },
            png: {
                title: 'PNG',
                description: 'Raster görüntü',
            },
            jpg: {
                title: 'JPG',
                description: 'Raster görüntü',
            },
            svg: {
                title: 'SVG',
                description: 'Vektör görüntü',
            },
        },

        export_sql_dialog: {
            title: 'SQL Olarak Dışa Aktar',
            description:
                'Diyagram şemanızı {{databaseType}} betiğine dışa aktarın',
            close: 'Kapat',
            loading: {
                text: 'AI, SQL oluşturuyor {{databaseType}}...',
                description: 'Bu işlem en fazla 30 saniye sürecektir.',
            },
            error: {
                message:
                    'SQL betiği oluşturulurken hata oluştu. Lütfen daha sonra tekrar deneyin veya.',
                description:
                    "OPENAI_TOKEN'ınızı kullanabilirsiniz, kılavuzu <0>buradan</0> görebilirsiniz.",
            },
        },

        create_relationship_dialog: {
            title: 'İlişki Oluştur',
            primary_table: 'Birincil Tablo',
            primary_field: 'Birincil Alan',
            referenced_table: 'Referans Tablo',
            referenced_field: 'Referans Alan',
            primary_table_placeholder: 'Tablo seç',
            primary_field_placeholder: 'Alan seç',
            referenced_table_placeholder: 'Tablo seç',
            referenced_field_placeholder: 'Alan seç',
            no_tables_found: 'Tablo bulunamadı',
            no_fields_found: 'Alan bulunamadı',
            create: 'Oluştur',
            cancel: 'İptal',
        },
        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Bu şema {{detected}} gibi görünüyor, ancak bu diyagram {{selected}}.',
                    description:
                        'Farklı veritabanları arası içe aktarma henüz desteklenmiyor.',
                    cancel: 'İptal',
                },
                ambiguous: {
                    description:
                        'SQL lehçesi otomatik olarak tanımlanamadı. Mevcut {{selected}} diyagramı için bu şemanın nasıl yorumlanacağını onaylayın.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'Şema Seç',
            description:
                'Şu anda birden fazla şema görüntülenmektedir. Yeni tablo için birini seçin.',
            cancel: 'İptal',
            confirm: 'Onayla',
        },
        update_table_schema_dialog: {
            title: 'Şemayı Değiştir',
            description: 'Tablo "{{tableName}}" şemasını güncelle',
            cancel: 'İptal',
            confirm: 'Değiştir',
        },

        create_table_schema_dialog: {
            title: 'Yeni Şema Oluştur',
            description:
                'Henüz hiç şema mevcut değil. Tablolarınızı düzenlemek için ilk şemanızı oluşturun.',
            create: 'Oluştur',
            cancel: 'İptal',
        },
        // TODO: Translate
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Bu diyagram açılamadı. Bağlantınızı kontrol edip yeniden deneyin.',
                load_local_failed:
                    'Bu cihazdaki diyagram yüklenemedi. Lütfen yeniden deneyin.',
                load_remote_failed:
                    'Çevrimiçi diyagramlarınız yüklenemedi. Lütfen yeniden deneyin.',
                session_restore_failed:
                    'Oturumunuz geri yüklenemedi. Lütfen yeniden deneyin.',
            },
            recovery: {
                retry: 'Yeniden dene',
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
                description: 'Bir şeyler ters gitti. Lütfen tekrar deneyin.',
            },
        },
        import_diagram_dialog: {
            title: 'Diyagramı geri yükle',
            description:
                'Diyagram yedek JSON dosyasını yükleyin. Yeni bir diyagram oluşturur; açık diyagramın yerini almaz ve birleştirmez.',
            cancel: 'İptal',
            import: 'Geri yükle',
            error: {
                title: 'Diyagram geri yüklenemedi',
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
            one_to_one: 'Bir Bir',
            one_to_many: 'Bir Çok',
            many_to_one: 'Çok Bir',
            many_to_many: 'Çok Çok',
        },
        canvas_context_menu: {
            new_table: 'Yeni Tablo',
            new_view: 'Yeni Görünüm',
            new_relationship: 'Yeni İlişki',
            // TODO: Translate
            new_area: 'Yeni Alan',
            new_note: 'Yeni Not',
        },
        table_node_context_menu: {
            edit_table: 'Tabloyu Düzenle',
            delete_table: 'Tabloyu Sil',
            duplicate_table: 'Tabloyu çoğalt',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'Alana Taşı',
            no_area: 'Alan Yok',
        },

        // TODO: Translate
        snap_to_grid_tooltip: 'Snap to Grid (Hold {{key}})',

        // TODO: Translate
        editing_conflict: {
            one: '{{name}} de bunu düzenliyor.',
            two: '{{name1}} ve {{name2}} de bunu düzenliyor.',
            many: '{{name}} ve diğer {{count}} kişi de bunu düzenliyor.',
            fallback_name: 'İşbirlikçi',
            last_writer_wins:
                'Değişiklikler kilitli değil. Son kaydedilen düzenleme geçerli olur.',
        },

        tool_tips: {
            double_click_to_edit: 'Double-click to edit',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Veritabanı şemalarınızı tasarlayın, görselleştirin ve paylaşın.',
                support:
                    'Doğrudan tarayıcıda başlayın veya çevrimiçi kaydetmek ve birlikte çalışmak için oturum açın.',
                guest_note: 'Hesap olmadan şemalarınız bu tarayıcıda kalır.',
                online_diagram: 'Bu çevrimiçi şemayı açmak için oturum açın.',
            },
            dialog: {
                account_title: 'Hesap',
                login_title: "FoxalDB'ye giriş yap",
                register_title: 'FoxalDB hesabı oluştur',
                account_description: 'Mevcut oturumunuzu yönetin.',
                login_description:
                    'Daha fazla diyagram kaydetmek ve senkronize etmek için giriş yapın.',
                register_description:
                    'Daha fazla diyagram kaydetmek için bir hesap oluşturun.',
                checking_session: 'Oturum kontrol ediliyor...',
                continue_without_account: 'Hesap olmadan devam et',
                back: 'Geri',
            },
            login: {
                title: 'Giriş yap',
                email_label: 'E-posta',
                password_label: 'Şifre',
                submit: 'Giriş yap',
                submitting: 'Giriş yapılıyor...',
                switch_to_register: 'Kayıt ol',
                forgot_password: 'Şifrenizi mi unuttunuz?',
                no_account: 'Hesabınız yok mu?',
            },
            password_visibility: {
                show: 'Şifreyi göster',
                hide: 'Şifreyi gizle',
            },
            register: {
                title: 'Kayıt ol',
                first_name_label: 'Ad',
                last_name_label: 'Soyad',
                email_label: 'E-posta',
                password_label: 'Şifre',
                password_confirmation_label: 'Şifreyi onayla',
                submit: 'Hesap oluştur',
                submitting: 'Hesap oluşturuluyor...',
                switch_to_login: 'Giriş yap',
                already_have_account: 'Zaten hesabınız var mı?',
                accept_terms:
                    '<terms>Kullanım koşullarını</terms> kabul ediyor ve <privacy>Gizlilik politikasını</privacy> okuduğumu onaylıyorum.',
                accept_terms_required:
                    'Hesap oluşturmak için Kullanım koşullarını kabul edin.',
            },
            account: {
                signed_in_as: 'Giriş yapıldı:',
                logout: 'Çıkış yap',
                back_to_editor: 'Düzenleyiciye dön',
            },
            settings: {
                title: 'Kullanıcı ayarları',
                description: 'Kişisel bilgilerinizi ve şifrenizi güncelleyin.',
                change_password_heading: 'Şifreyi değiştir',
                current_password_label: 'Mevcut şifre',
                new_password_label: 'Yeni şifre',
                password_confirmation_label: 'Yeni şifreyi onayla',
                first_name_label: 'Ad',
                last_name_label: 'Soyad',
                email_label: 'E-posta adresi',
                email_change_password_hint:
                    'E-posta adresini değiştirmek için geçerli parolayı girin. Yeni adresi doğrulamanız gerekir.',
                email_change_success_description:
                    'E-posta adresiniz güncellendi. Doğrulanmış e-posta gerektiren özellikleri kullanmadan önce yeni adresi doğrulayın.',
                submit: 'Kaydet',
                submitting: 'Kaydediliyor...',
                success_title: 'Profil güncellendi',
                success_description: 'Profiliniz kaydedildi.',
                diagram_creation: {
                    heading: 'Yeni diyagramlar',
                    description:
                        'Oturum açıkken diyagram oluştururken FoxalDB varsayılan kayıt konumunu kullanabilir veya her seferinde sorabilir.',
                    ask_each_time: 'Her seferinde sor',
                    prefer_device: 'Varsayılan: bu cihaz (tarayıcı)',
                    prefer_online: 'Varsayılan: FoxalDB hesabım (çevrimiçi)',
                    saving: 'Tercih kaydediliyor…',
                    reset_success_title: 'Tercih güncellendi',
                    reset_success_description:
                        'Bir sonraki diyagram oluşturmanızda nereye kaydedileceği sorulacak.',
                    save_error_title: 'Tercih kaydedilemedi',
                    save_error_description:
                        'Tercih güncellenemedi. Tekrar deneyin.',
                },
                danger_zone: {
                    title: 'Tehlikeli bölge',
                    description:
                        'Erişim hemen kapatılır. Çevrimiçi hesap verileri 90 gün boyunca geri yüklenebilir. Bundan sonra kalıcı olarak silinir.',
                    device_warning:
                        'Yalnızca bu cihazda saklanan diyagramlar, FoxalDB hesabınızı kapattığınızda silinmez.',
                    delete_account: 'Hesabı sil',
                    confirm_title: 'Hesabı sil',
                    confirm_description:
                        'Erişiminiz hemen sona erer. Bu hesabı ve uygun çevrimiçi diyagramları 90 gün boyunca geri yükleyebilirsiniz. Bundan sonra hesap kalıcı olarak silinir. Yalnızca bu cihazda saklanan diyagramlar bu tarayıcıda kalır.',
                    current_password_label: 'Geçerli parola',
                    current_password_invalid: 'Geçerli parola yanlış.',
                    submit: 'Hesabı sil',
                    submitting: 'Hesap siliniyor...',
                    failure: 'Hesabınız silinemedi. Yeniden deneyin.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Bu adres yakın zamanda silinmiş bir hesapla ilişkilidir.',
                recoverable_until:
                    'Bu hesap {{date}} tarihine kadar geri yüklenebilir.',
                restore_action: 'Hesabımı geri yükle',
                requesting: 'Gönderiliyor...',
                instructions_sent:
                    'Bu hesap geri yüklenebiliyorsa, kurtarma talimatlarını bu e-posta adresine gönderdik.',
                unavailable: 'Bu adres bir hesap oluşturmak için kullanılamaz.',
                request_error:
                    'Kurtarma talimatları gönderilemedi. Yeniden deneyin.',
                page_title: 'FoxalDB — Hesabı geri yükle',
                confirm_title: 'Hesabınızı geri yükleyin',
                confirm_description:
                    'Geri yükleme hesabınızı yeniden etkinleştirir ve uygun çevrimiçi diyagramları kurtarır. Ardından yine oturum açmanız gerekir.',
                restoring: 'Geri yükleniyor...',
                restored_title: 'Hesabınız geri yüklendi.',
                restored_description:
                    'Devam etmek için mevcut parolanızla oturum açın.',
                sign_in: 'Oturum aç',
                invalid_title:
                    'Bu geri yükleme bağlantısı geçersiz veya süresi dolmuş.',
                invalid_description:
                    'Kayıt sayfasından yeni bir geri yükleme e-postası isteyin.',
            },
            nav: {
                sign_in: 'Giriş yap',
                logout: 'Çıkış yap',
                loading: '...',
                user_menu: 'Hesap',
                settings: 'Ayarlar',
                change_language: 'Dil',
            },
            pages: {
                login_title: 'FoxalDB — Giriş yap',
                register_title: 'FoxalDB — Kayıt ol',
                checking_session: 'Oturum kontrol ediliyor…',
            },
            verify: {
                page_title: 'FoxalDB — E-postayı doğrula',
                title: 'E-postanızı doğrulayın',
                description:
                    'FoxalDB çevrimiçi özelliklerini kullanmadan önce e-posta adresinizi doğrulayın. Yeniden göndermek veya çıkmak için oturumunuz açık kalır.',
                email_label: 'E-posta',
                resend: 'E-postayı yeniden gönder',
                sending: 'Gönderiliyor…',
                sent: 'Doğrulama e-postası gönderildi.',
                resend_failure:
                    'Doğrulama e-postası gönderilemedi. Yeniden deneyin.',
                cooldown: '{{seconds}} saniye sonra yeniden gönderebilirsiniz.',
                verified_title: 'E-posta doğrulandı',
                verified_description:
                    'E-posta adresiniz doğrulandı. FoxalDB çevrimiçi özelliklerini kullanabilirsiniz.',
                verified_continue: 'Devam et',
                invalid_title: 'Doğrulama bağlantısı geçersiz',
                invalid_description:
                    'Bu bağlantı geçersiz veya süresi dolmuş. Hâlâ oturum açıksa yeni bir e-posta isteyin.',
                sign_in: 'Giriş yap',
                logout: 'Çıkış yap',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Şifremi unuttum',
                    title: 'Şifrenizi mi unuttunuz?',
                    description:
                        'FoxalDB hesabınızın e-postasını girin. Hesap varsa sıfırlama bağlantısı göndeririz.',
                    email_label: 'E-posta',
                    send: 'Bağlantı gönder',
                    sending: 'Gönderiliyor…',
                    sent: 'Bu e-posta için bir hesap varsa sıfırlama bağlantısı gönderildi.',
                    back_to_sign_in: 'Girişe dön',
                },
                reset: {
                    page_title: 'FoxalDB — Şifre sıfırlama',
                    title: 'Şifrenizi sıfırlayın',
                    email_label: 'E-posta',
                    password_label: 'Yeni şifre',
                    password_confirmation_label: 'Yeni şifreyi onayla',
                    submit: 'Şifreyi sıfırla',
                    submitting: 'Sıfırlanıyor…',
                    success_title: 'Şifre güncellendi',
                    success_description:
                        'Şifreniz sıfırlandı. Yeni şifreyle giriş yapın.',
                    invalid_title: 'Bağlantı geçersiz',
                    invalid_description:
                        'Sıfırlama bağlantısı geçersiz veya süresi dolmuş. Devam etmek için yeni bağlantı isteyin.',
                    sign_in: 'Giriş yap',
                },
                errors: {
                    rate_limit: 'Çok fazla istek. Bekleyip tekrar deneyin.',
                    server: 'İstek tamamlanamadı. Tekrar deneyin.',
                },
            },
            errors: {
                first_name_required: 'Ad gereklidir.',
                last_name_required: 'Soyad gereklidir.',
                generic: 'Bir şeyler ters gitti.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Referans stili',
                inline: 'Satır içi ref',
                standard: 'Standart ref',
                show_inline: 'Satır içi ref göster',
                show_standard: 'Standart ref göster',
                hint: 'Dışa aktarılan DBML içinde ilişkilerin nasıl yazılacağını seçin.',
            },
        },

        merge_wizard: {
            title: 'Birleştir',
            description: 'Karşılaştırılacak kaynak',
            source_label: 'Kaynak',
            source_hint: 'Biçim otomatik algılanır.',
            choose_file: 'Dosya içe aktar',
            change_file_aria: 'Seçilen dosya: {{name}}. Başka bir dosya seçin.',
            analyzing: 'Kaynak algılanıyor…',
            detection: {
                unsupported_description:
                    'Bu format birleştirme için desteklenmiyor.',
            },
            compare: 'Karşılaştır',
            comparing: 'Karşılaştırılıyor…',
            cancel: 'İptal',
            applying: 'Uygulanıyor…',
            applied: 'Birleştirme uygulandı',
            unavailable: 'Birleştirme kayıtlı diyagramlar için kullanılabilir.',
            include_deletions: {
                label: 'Silme öner',
                description:
                    'Karşılaştırılan kaynakta olmayan öğeleri diyagramdan kaldırmayı öner.',
                warning:
                    'Eksik bir kaynak, içermediği öğeler için silme önerebilir.',
                warning_info_aria: 'Eksik kaynakla silme hakkında bilgi',
            },
            errors: {
                unable_to_detect: 'Bu kaynak tanınamadı.',
                unsupported_source: 'Bu kaynak desteklenmiyor.',
                unsupported_file_extension: 'Bu dosya türü desteklenmiyor.',
                malformed_source: 'Bu kaynak okunamadı.',
                invalid_diagram_json:
                    'Diyagram JSON geçersiz. Dosyayı kontrol edip tekrar deneyin.',
                malformed_archive: 'Bu arşiv okunamadı.',
                unreadable_file: 'Seçilen dosya okunamadı.',
                file_too_large: 'Bu dosya çok büyük.',
                malformed_diagram: 'Bu kaynak karşılaştırılamadı.',
                database_type_mismatch:
                    'Bu kaynak diyagramın veritabanıyla eşleşmiyor.',
                payload_too_large: 'Karşılaştırma çok büyük.',
                analysis_failed: 'Karşılaştırma başarısız.',
                rate_limit:
                    'Çok fazla karşılaştırma. Kısa süre sonra yeniden deneyin.',
                unauthenticated: 'Karşılaştırmak için oturum açın.',
                forbidden: 'Bu diyagramı karşılaştıramazsınız.',
                unexpected: 'Karşılaştırma başarısız.',
                autosave_failed:
                    'Karşılaştırmadan önce diyagram kaydedilemedi.',
                stale_comparison: 'Diyagram değişti. Yeniden karşılaştırın.',
                incomplete_selection:
                    'Bu karşılaştırma güncel değil. Yeniden karşılaştırın.',
                project_unreadable: 'Bu proje okunamadı.',
                invalid_resolution:
                    'Devam etmek için geçerli bir seçenek belirleyin.',
            },
            apply_errors: {
                malformed_diagram: 'Birleştirme uygulanamadı.',
                database_type_mismatch:
                    'Bu kaynak diyagramın veritabanıyla eşleşmiyor.',
                payload_too_large: 'Birleştirme çok büyük.',
                unsupported_source: 'Bu kaynak desteklenmiyor.',
                analysis_failed: 'Birleştirme başarısız oldu.',
                rate_limit:
                    'Çok fazla birleştirme denemesi. Kısa süre sonra yeniden deneyin.',
                unauthenticated: 'Birleştirmek için oturum açın.',
                forbidden: 'Bu diyagramı birleştiremezsiniz.',
                unexpected: 'Birleştirme başarısız oldu.',
            },
            preview: {
                canvas_aria: 'Şema birleştirme diyagramı önizlemesi',
            },
            result: {
                summary: 'Birleştirmeden önce değişiklikleri gözden geçirin.',
                change_legend_aria: 'Değişiklik simgeleri açıklaması',
                change_legend_title: 'Gösterge',
                operation_detail_aria: 'Değişiklik ayrıntıları',
                changes: 'Değişiklikler',
                preview: 'Önizleme',
                no_differences: 'Fark bulunamadı',
                done: 'Bitir',
                views_not_compared:
                    'Bu kaynak biçimi görünümleri güvenilir şekilde karşılaştıramaz.',
                analysis_error: 'Bu karşılaştırma incelenemedi.',
                empty_section: 'Değişiklik yok',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} özellik değişti',
                properties_changed_other: '{{count}} özellik değişti',
                merge_one: '{{count}} değişikliği birleştir',
                merge_other: '{{count}} değişikliği birleştir',
                select_change: 'Değişikliği seç: {{description}}',
                select_all_section: '{{section}} değişikliklerinin tümünü seç',
                attribute_changed: '{{attribute}} değişti',
                empty_value: 'yok',
                sections: {
                    table: 'Tablolar',
                    field: 'Alanlar',
                    relationship: 'İlişkiler',
                    index: 'Dizinler',
                    check: 'CHECK kısıtları',
                    view: 'Görünümler',
                },
                merge_disabled_empty:
                    'Birleştirmek için en az bir değişiklik seçin.',
                merge_disabled_conflict:
                    'Birleştirmeden önce seçili çakışmayı çözün.',
                merge_disabled_conflicts_one:
                    'Birleştirmeden önce {{count}} çakışma çözülmelidir.',
                merge_disabled_conflicts_other:
                    'Birleştirmeden önce {{count}} çakışma çözülmelidir.',
                section_conflict:
                    'Bu kategori çözülmesi gereken bir çakışma içeriyor.',
                pk_confirm_title: 'Birincil anahtar değişikliğini onayla',
                pk_confirm_description:
                    'Bu birleştirme bileşik birincil anahtarı küçültür ve tablonun benzersizlik kurallarını değiştirebilir.',
                pk_confirm_tables: 'Etkilenen tablolar: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'Silmeler kapalı olduğu için mevcut CHECK kısıtı kalır. Bu eklemeyi yalnızca bağımsızsa seçin.',
                    ambiguous_index_replacement:
                        'Silmeler kapalı olduğu için mevcut dizin kalır. Bu eklemeyi yalnızca bağımsızsa seçin.',
                    invalid_check: 'Bu CHECK ifadesi geçersiz ve uygulanamaz.',
                    unresolved_check:
                        'Bu kısıtın kullandığı sütunlar belirlenemedi.',
                    check_resource_limit:
                        'Bu CHECK ifadesi çözümlenemeyecek kadar büyük ve uygulanamaz.',
                    surviving_check_requires_deletion:
                        'Bu değişiklik bir CHECK kısıtının silinmesini gerektirir.',
                    surviving_check_blocks_field_change:
                        'Kalan CHECK kısıtı silinemediği için bu değişiklik engellendi.',
                    unresolved_check_requires_deletion:
                        'Bu değişiklik çözülmemiş bir CHECK kısıtının silinmesini gerektirir.',
                    unresolved_check_blocks_field_change:
                        'Çözülmemiş CHECK kısıtının uyumluluğu kanıtlanamadığı için bu değişiklik engellendi.',
                    unresolved_check_conflicts_with_field_change:
                        'Bu işlem seçili başka bir değişiklikle uyumsuz.',
                    mutual_field_check:
                        'Bu yeni alan denetimleri birbirine bağlıdır ve ikisi de seçilmelidir.',
                    blocked_prerequisite:
                        'Bu değişiklik engellenmiş bir işleme bağlıdır.',
                    composite_primary_key_reduction:
                        'Bu değişiklik bileşik birincil anahtarı küçültür.',
                    composite_primary_key_change:
                        'Bu değişiklik bileşik birincil anahtarı değiştirir.',
                    active_conflict:
                        'Bu işlem seçili başka bir değişiklikle uyumsuz.',
                    blocked: 'Bu işlem uygulanamaz.',
                },
                change: {
                    add: 'Ekle',
                    modify: 'Değiştir',
                    rename: 'Yeniden adlandır',
                    delete: 'Sil',
                },
                action_description: {
                    add: '{{label}} ekle',
                    modify: '{{label}} değiştir',
                    rename: '{{from}} adını {{to}} yap',
                    delete: '{{label}} sil',
                },
                entity: {
                    table: 'Tablo {{name}}',
                    view: 'Görünüm {{name}}',
                },
                cardinality: {
                    one: 'bir',
                    many: 'çok',
                },
                attributes: {
                    type: 'Tür',
                    nullable: 'Boş olabilir',
                    primaryKey: 'Birincil anahtar',
                    unique: 'Benzersiz',
                    increment: 'Otomatik artım',
                    isArray: 'Dizi',
                    length: 'Uzunluk',
                    precision: 'Hassasiyet',
                    scale: 'Ölçek',
                    default: 'Varsayılan değer',
                    comment: 'Yorum',
                    check: 'Denetim',
                    collation: 'Karşılaştırma',
                    name: 'Ad',
                    onDelete: 'Silinirken',
                    onUpdate: 'Güncellenirken',
                    sourceCardinality: 'Kaynak kardinalitesi',
                    targetCardinality: 'Hedef kardinalitesi',
                    materialized: 'Somutlaştırılmış',
                    indexes: 'Dizinler değişti',
                    checks: 'Denetimler değişti',
                    dependencies: 'Bağımlılıklar değişti',
                    sourceFields: 'Kaynak alanlar değişti',
                    targetFields: 'Hedef alanlar değişti',
                },
            },
        },

        legal: {
            nav: {
                label: 'Yasal bilgiler',
                legal: 'Yasal bildirim',
                privacy: 'Gizlilik politikası',
                terms: 'Kullanım koşulları',
                source: 'Kaynak kodu',
                home: 'Ana sayfa',
            },
            last_updated: 'Son güncelleme: {{date}}',
            pages: {
                legal_title: 'FoxalDB yasal bildirim',
                privacy_title: 'FoxalDB gizlilik politikası',
                terms_title: 'FoxalDB kullanım koşulları',
            },
        },

        language_select: {
            change_language: 'Dil',
        },

        on: 'Açık',
        off: 'Kapalı',
    },
};

export const trMetadata: LanguageMetadata = {
    name: 'Turkish',
    nativeName: 'Türkçe',
    code: 'tr',
    countryCode: 'tr',
};
