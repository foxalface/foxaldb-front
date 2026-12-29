import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/id_ID';
import { djangoExportNoteMessages } from '../django-export-notes/id_ID';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/id_ID';

export const id_ID: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Wajib',
            required_fields: 'Lengkapi bidang yang wajib diisi.',
            invalid_fields: 'Beberapa bidang perlu perhatian Anda.',
            invalid_email: 'Masukkan alamat email yang valid.',
            password_confirmation: 'Kata sandi tidak cocok.',
            invalid: 'Periksa bidang ini.',
            too_short: 'Ini terlalu pendek.',
            too_long: 'Ini terlalu panjang.',
            already_used: 'Ini sudah digunakan.',
        },
        errors: {
            network: 'Masalah jaringan. Periksa koneksi Anda dan coba lagi.',
            forbidden: 'Anda tidak memiliki izin untuk melakukan itu.',
            not_found: 'Kami tidak dapat menemukannya.',
            server: 'Terjadi masalah di pihak kami. Coba lagi.',
            too_many_requests:
                'Terlalu banyak permintaan. Tunggu dan coba lagi.',
            unauthenticated: 'Masuk untuk melanjutkan.',
            session_expired: 'Sesi Anda telah berakhir. Masuk lagi.',
            invalid_credentials: 'Email atau kata sandi salah.',
            generic: 'Terjadi kesalahan. Coba lagi.',
        },
        toast: {
            close: 'Tutup',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Jenis kolom tidak kompatibel',
            incompatible_fields_description:
                'Relasi hanya dapat dibuat antara jenis kolom yang kompatibel',
        },
        dbml_toasts: {
            generate_failed_title: 'Ekspor DBML gagal',
            generate_failed_description: 'DBML tidak dapat dibuat.',
            empty_field_names:
                'Kolom tanpa nama di {{tables}} tidak disertakan dalam ekspor DBML.',
        },
        editor_sidebar: {
            tables: 'Tabel',
            refs: 'Refs',
            dependencies: 'Ketergantungan',
            custom_types: 'Tipe Kustom',
            conversations: 'Percakapan',
            conversations_unread_aria:
                '{{count}} pesan belum dibaca dalam percakapan',
            visuals: 'Visual',
            activities: 'Aktivitas',
            share: 'Bagikan',
            tags: 'Tag',
            filters: 'Filter',
        },
        menu: {
            actions: {
                diagram: 'Diagram',
                new: 'Baru...',
                open: 'Buka...',
                save: 'Simpan',
                import: 'Impor Database',
                export: 'Ekspor...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'Ekspor SQL',
                export_as: 'Ekspor Sebagai',
                merge: 'Gabungkan...',
                delete_diagram: 'Hapus',
            },
            edit: {
                edit: 'Ubah',
                undo: 'Undo',
                redo: 'Redo',
                clear: 'Bersihkan',
            },
            view: {
                view: 'Tampilan',
                show_sidebar: 'Tampilkan Sidebar',
                hide_sidebar: 'Sembunyikan Sidebar',
                hide_cardinality: 'Sembunyikan Kardinalitas',
                show_cardinality: 'Tampilkan Kardinalitas',
                hide_field_attributes: 'Sembunyikan Atribut Kolom',
                show_field_attributes: 'Tampilkan Atribut Kolom',
                zoom_on_scroll: 'Perbesar saat Scroll',
                show_views: 'Tampilan Database',
                theme: 'Tema',
                show_dependencies: 'Tampilkan Dependensi',
                hide_dependencies: 'Sembunyikan Dependensi',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'Bantuan',
                docs_website: 'Dokumentasi',
                join_discord: 'Bergabunglah di Discord kami',
            },
        },

        delete_diagram_alert: {
            title: 'Hapus Diagram',
            description:
                'Tindakan ini tidak dapat dibatalkan. Diagram akan dihapus secara permanen.',
            description_online:
                'Diagram ini akan dihapus dan dapat dipulihkan selama 90 hari. Setelah itu, diagram akan dihapus secara permanen.',
            cancel: 'Batal',
            delete: 'Hapus',
            delete_failed: 'Diagram tidak dapat dihapus.',
        },

        clear_diagram_alert: {
            title: 'Bersihkan Diagram',
            description:
                'Tindakan ini tidak dapat dibatalkan. Semua data di diagram akan dihapus secara permanen.',
            cancel: 'Batal',
            clear: 'Bersihkan',
        },

        diagram_save: {
            failed: 'Perubahan Anda tidak dapat disimpan.',
            duplicate_tag_name: 'Tag dengan nama ini sudah ada.',
            duplicate_saved_filter_name:
                'Filter tersimpan dengan nama ini sudah ada.',
            stale_saved_filter: 'Orang lain mengubah filter tersimpan ini.',
            invalid_saved_filter: 'Filter tersimpan ini tidak valid.',
        },

        diagram_access: {
            removed: {
                title: 'Akses dihapus',
                description: 'Anda tidak lagi memiliki akses ke diagram ini.',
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
            title: 'Atur Otomatis Diagram',
            description:
                'Tindakan ini akan mengatur ulang semua tabel di diagram. Apakah Anda ingin melanjutkan?',
            reorder: 'Atur Otomatis',
            cancel: 'Batal',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Gagal menyalin',
                description: 'Clipboard tidak didukung',
            },
            failed: {
                title: 'Gagal menyalin',
                description: 'Ada yang salah. Silakan coba lagi.',
            },
        },

        theme: {
            system: 'Sistem',
            light: 'Terang',
            dark: 'Gelap',
        },

        zoom: {
            on: 'Aktif',
            off: 'Nonaktif',
        },

        last_saved: 'Terakhir disimpan',
        saved: 'Tersimpan',
        loading_diagram: 'Memuat diagram...',
        deselect_all: 'Batalkan Semua',
        select_all: 'Pilih Semua',
        delete: 'Hapus',
        clear: 'Bersihkan',
        show_more: 'Tampilkan Lebih Banyak',
        show_less: 'Tampilkan Lebih Sedikit',
        copy_to_clipboard: 'Salin ke Clipboard',
        copied: 'Tersalin!',

        tags: {
            title: 'Tag',
            assign: 'Tetapkan tag',
            search: 'Cari tag',
            no_results: 'Tidak ada tag yang cocok',
            create_tag: 'Buat tag',
            open_tags_panel: 'Buka panel tag',
            empty_state: {
                title: 'Tidak ada tag',
                description:
                    'Tag memberi label tabel, view, field, dan relasi agar Anda bisa memfilter diagram.',
                search_description: 'Coba istilah pencarian lain.',
            },
            create_dialog: {
                title: 'Buat tag',
                description: 'Nama tag harus unik di seluruh diagram.',
                cancel: 'Batal',
                confirm_create: 'Buat',
                confirm_create_and_assign: 'Buat dan tetapkan',
                create_options: 'Opsi buat lainnya',
            },
        },
        side_panel: {
            view_all_options: 'Tampilkan Semua Pilihan...',
            search_placeholder: 'Cari...',
            tags_section: {
                title: 'Tag',
                add_tag: 'Tambah tag',
                search: 'Cari tag',
                collapse: 'Ciutkan semua',
                clear: 'Hapus filter',
                no_results: 'Tidak ada tag yang cocok dengan pencarian.',
                empty_state: {
                    title: 'Tidak ada tag',
                    description:
                        'Tag menandai tabel, tampilan, kolom, dan relasi agar diagram dapat difilter.',
                },
                name_placeholder: 'Nama tag',
                save_name: 'Simpan nama tag',
                empty_name: 'Masukkan nama tag.',
                name_too_long: 'Nama tag boleh paling banyak 255 karakter.',
                duplicate_name: 'Tag dengan nama ini sudah ada.',
                actions: 'Tindakan tag',
                rename: 'Ubah nama tag',
                delete: 'Hapus tag',
                assignments: 'Penetapan',
                assignment_count_one: '1 penetapan',
                assignment_count_other: '{{count}} penetapan',
                unused: 'Tidak dipakai',
                no_assignments: 'Tidak ada penetapan',
                remove_assignment: 'Hapus penetapan {{name}}',
                locate: 'Temukan {{name}}',
                hidden: '{{name}} disembunyikan oleh filter saat ini.',
                groups: {
                    tables: 'Tabel',
                    views: 'Tampilan',
                    fields: 'Kolom',
                    relationships: 'Relasi',
                },
                delete_dialog: {
                    title: 'Hapus tag',
                    description:
                        'Tag "{{name}}" akan dihapus bersama {{count}} penetapan. Filter yang memakai tag ini dapat berubah. Tabel, tampilan, kolom, dan relasi tidak dihapus.',
                    confirm: 'Hapus tag',
                    cancel: 'Batal',
                },
            },
            filters_section: {
                title: 'Filter',
                match_label: 'Kecocokan',
                match: {
                    any: 'Salah satu',
                    all: 'Semua',
                    none: 'Tidak ada',
                    any_hint: 'Setidaknya satu tag yang dipilih',
                    all_hint: 'Setiap tag yang dipilih',
                    none_hint: 'Tidak satu pun tag yang dipilih',
                },
                summary: {
                    no_constraint: 'Tidak ada batasan tag',
                    selected: '{{count}} dipilih',
                },
                clear: 'Hapus',
                empty: 'Tidak ada tag pada diagram ini',
                tabs: {
                    schemas: 'Skema',
                },
                areas: {
                    no_constraint: 'Tidak ada batasan area',
                    empty: 'Tidak ada area pada diagram ini',
                    color: 'Warna area',
                },
                schemas: {
                    no_constraint: 'Tidak ada batasan skema',
                    empty: 'Tidak ada skema pada diagram ini',
                },
                query: {
                    empty: 'Tidak ada kondisi',
                    empty_state: {
                        title: 'Tidak ada filter',
                        description:
                            'Tambahkan kondisi atau grup untuk memulai',
                        add_condition: 'Tambah kondisi',
                        add_group: 'Tambah grup',
                    },
                    add: 'Tambah',
                    add_condition: 'Kondisi',
                    add_group: 'Grup',
                    delete_all: 'Hapus semua',
                    delete_condition: 'Hapus kondisi',
                    delete_group: 'Hapus grup',
                    remove: 'Hapus',
                    status_active: 'Kondisi aktif',
                    status_incomplete: 'Kondisi tidak lengkap tidak diterapkan',
                    collapse_group: 'Ciutkan grup',
                    expand_group: 'Bentangkan grup',
                    group_incomplete_warning:
                        'Grup ini berisi kondisi yang tidak lengkap',

                    group_operator: 'Operator grup',
                    views_hidden:
                        'Tampilan disembunyikan oleh menu Tampilan. Filter ini tetap dapat menargetkan tampilan, tetapi tampilan tetap di luar kanvas sampai Tampilan Database diaktifkan.',
                    too_complex:
                        'Filter ini terlalu kompleks. Sederhanakan sebelum diterapkan.',
                    target: {
                        label: 'Target',
                        table: 'Tabel',
                        field: 'Kolom',
                        relationship: 'Relasi',
                        view: 'Tampilan',
                    },
                    property: {
                        label: 'Properti',
                        tag: 'Tag',
                        area: 'Area',
                        schema: 'Skema',
                        name: 'Nama',
                    },
                    operator: {
                        label: 'Operator',
                        is_any_of: 'salah satu dari',
                        is_all_of: 'semua dari',
                        is_none_of: 'bukan salah satu dari',
                        contains: 'berisi',
                        does_not_contain: 'tidak berisi',
                        starts_with: 'diawali',
                        ends_with: 'diakhiri',
                        is: 'adalah',
                        is_not: 'bukan',
                    },
                    operator_group: {
                        and: 'DAN',
                        or: 'ATAU',
                    },
                    value: {
                        label: 'Nilai',
                        tags: 'Tag',
                        areas: 'Area',
                        schemas: 'Skema',
                        name_placeholder: 'Nama',
                        select: 'Pilih',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Pilih nilai',
                        selected: '{{count}} dipilih',
                        empty_options: 'Tidak ada pilihan',
                    },
                },
                saved: {
                    tab_editor: 'Editor',
                    tab_saved: 'Tersimpan',
                    custom_filter: 'Filter kustom',
                    save: 'Simpan',
                    save_as: 'Simpan sebagai',
                    save_menu: 'Tindakan simpan lainnya',
                    saved_state: 'Tersimpan',
                    unsaved_changes: 'Perubahan belum disimpan',
                    invalid: 'Filter tidak valid',
                    invalid_tooltip:
                        'Filter tersimpan ini merujuk ke sesuatu yang sudah tidak ada.',
                    missing_reference:
                        'Kondisi ini merujuk ke sesuatu yang sudah tidak ada.',
                    definition_changed:
                        'Filter tersimpan bersama telah berubah.',
                    detached:
                        'Filter tersimpan ini dihapus. Simpan sebagai filter baru.',
                    reload: 'Muat ulang',
                    search_placeholder: 'Cari filter...',
                    empty_title: 'Tidak ada filter tersimpan',
                    empty_description:
                        'Simpan filter untuk memakainya lagi di diagram ini.',
                    no_results:
                        'Tidak ada filter tersimpan yang cocok dengan pencarian.',
                    clear_search: 'Hapus',
                    active: 'Filter aktif',
                    actions: 'Tindakan untuk {{name}}',
                    duplicate: 'Duplikat',
                    delete: 'Hapus',
                    delete_title: 'Hapus filter tersimpan',
                    delete_description:
                        'Filter tersimpan "{{name}}" akan dihapus.',
                    cancel: 'Batal',
                    name_label: 'Nama filter',
                    name_description: 'Pilih nama untuk filter tersimpan ini.',
                    create_title: 'Simpan filter',
                    save_as_title: 'Simpan sebagai',
                    empty_name: 'Masukkan nama.',
                    duplicate_name:
                        'Filter tersimpan dengan nama ini sudah ada.',
                    name_too_long: 'Gunakan paling banyak 255 karakter.',
                    unsaved_title: 'Perubahan belum disimpan',
                    unsaved_description:
                        'Filter saat ini memiliki perubahan yang belum disimpan.',
                    unsaved_confirm: 'Lanjutkan',
                    unsaved_cancel: 'Batal',
                },
            },
            tables_section: {
                tables: 'Tabel',
                add_table: 'Tambah Tabel',
                add_view: 'Tambah Tampilan',
                filter: 'Saring',
                collapse: 'Lipat Semua',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'Kolom',
                    nullable: 'Bisa Kosong?',
                    primary_key: 'Kunci Utama',
                    indexes: 'Indeks',
                    check_constraints: 'Batasan Pemeriksaan',
                    comments: 'Komentar',
                    no_comments: 'Tidak ada komentar',
                    add_field: 'Tambah Kolom',
                    add_index: 'Tambah Indeks',
                    add_check: 'Tambah Pemeriksaan',
                    index_select_fields: 'Pilih kolom',
                    no_types_found: 'Tidak ada tipe yang ditemukan',
                    field_name: 'Nama',
                    field_type: 'Tipe',
                    field_actions: {
                        menu_title: 'Opsi kolom',
                        attributes: 'Atribut',
                        title: 'Atribut Kolom',
                        open_discussion: 'Buka percakapan',
                        unique: 'Unik',
                        auto_increment: 'Kenaikan Otomatis',
                        comments: 'Komentar',
                        no_comments: 'Tidak ada komentar',
                        delete_field: 'Hapus Kolom',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'Presisi',
                        scale: 'Skala',
                    },
                    index_actions: {
                        title: 'Atribut Indeks',
                        name: 'Nama',
                        unique: 'Unik',
                        index_type: 'Tipe Indeks',
                        delete_index: 'Hapus Indeks',
                    },
                    check_constraint_actions: {
                        title: 'Batasan Pemeriksaan',
                        expression: 'Ekspresi',
                        delete: 'Hapus Batasan',
                    },
                    table_actions: {
                        title: 'Aksi Tabel',
                        open_discussion: 'Buka percakapan',
                        change_schema: 'Ubah Skema',
                        add_field: 'Tambah Kolom',
                        add_index: 'Tambah Indeks',
                        duplicate_table: 'Duplikasi tabel',
                        delete_table: 'Hapus Tabel',
                    },
                },
                empty_state: {
                    title: 'Tidak ada tabel',
                    description: 'Buat tabel untuk memulai',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Saring',
                clear: 'Hapus filter',
                no_results:
                    'Tidak ada referensi yang cocok dengan filter Anda.',
                collapse: 'Lipat Semua',
                add_relationship: 'Tambah Hubungan',
                relationships: 'Hubungan',
                dependencies: 'Dependensi',
                relationship: {
                    relationship: 'Hubungan',
                    primary: 'Tabel Primer',
                    foreign: 'Tabel Terkait',
                    cardinality: 'Kardinalitas',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Hapus',
                    switch_tables: 'Tukar Tabel',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Aksi',
                        open_discussion: 'Buka percakapan',
                        delete_relationship: 'Hapus',
                    },
                },
                dependency: {
                    dependency: 'Dependensi',
                    table: 'Tabel',
                    dependent_table: 'Tampilan Dependen',
                    delete_dependency: 'Hapus',
                    dependency_actions: {
                        title: 'Aksi',
                        delete_dependency: 'Hapus',
                    },
                },
                empty_state: {
                    title: 'Tidak ada hubungan',
                    description: 'Buat hubungan untuk memulai',
                },
            },

            areas_section: {
                areas: 'Area',
                add_area: 'Tambah Area',
                filter: 'Filter',
                clear: 'Hapus Filter',
                no_results: 'Tidak ada area yang cocok dengan filter Anda.',

                area: {
                    area_actions: {
                        title: 'Aksi Area',
                        edit_name: 'Edit Nama',
                        delete_area: 'Hapus Area',
                    },
                },
                empty_state: {
                    title: 'Tidak ada area',
                    description: 'Buat area untuk memulai',
                },
            },

            visuals_section: {
                visuals: 'Visual',
                tabs: {
                    areas: 'Area',
                    notes: 'Catatan',
                },
            },

            notes_section: {
                filter: 'Filter',
                add_note: 'Tambah Catatan',
                no_results: 'Tidak ada catatan ditemukan',
                clear: 'Hapus Filter',
                empty_state: {
                    title: 'Tidak Ada Catatan',
                    description:
                        'Buat catatan untuk menambahkan anotasi teks di kanvas',
                },
                note: {
                    empty_note: 'Catatan kosong',
                    note_actions: {
                        title: 'Aksi Catatan',
                        edit_content: 'Edit Konten',
                        delete_note: 'Hapus Catatan',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Tipe Kustom',
                filter: 'Filter',
                clear: 'Hapus Filter',
                no_results:
                    'Tidak ada tipe kustom yang cocok dengan filter Anda.',
                new_type: 'Tipe Baru',
                empty_state: {
                    title: 'Tidak ada tipe kustom',
                    description:
                        'Tipe kustom akan muncul di sini ketika tersedia di database Anda',
                },
                custom_type: {
                    kind: 'Jenis',
                    enum_values: 'Nilai Enum',
                    composite_fields: 'Field',
                    no_fields: 'Tidak ada field yang ditentukan',
                    no_values: 'Tidak ada nilai enum yang ditentukan',
                    field_name_placeholder: 'Nama field',
                    field_type_placeholder: 'Pilih tipe',
                    add_field: 'Tambah Field',
                    no_fields_tooltip:
                        'Tidak ada field yang ditentukan untuk tipe kustom ini',
                    custom_type_actions: {
                        title: 'Aksi',
                        highlight_fields: 'Sorot Field',
                        delete_custom_type: 'Hapus',
                        clear_field_highlight: 'Hapus Sorotan',
                    },
                    delete_custom_type: 'Hapus Tipe',
                },
            },
            conversations_section: {
                title: 'Percakapan',
                tabs_label: 'Percakapan',
                tabs: {
                    active: 'Aktif',
                    archives: 'Diarsipkan',
                },
                loading: 'Memuat percakapan…',
                filter: 'Filter',
                clear: 'Hapus filter',
                no_results_title: 'Tidak ada hasil',
                no_results_description:
                    'Tidak ada percakapan yang cocok dengan filter Anda.',

                type_filter: {
                    trigger: 'Tipe',
                    label: 'Filter menurut tipe',
                    trigger_aria: 'Filter menurut tipe percakapan',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'Coba lagi',
                dismiss: 'Dismiss',
                read_only: 'Hanya baca',
                deleted_user: 'Pengguna dihapus',
                unread: {
                    badge_aria: '{{count}} pesan belum dibaca',
                },
                inactive: {
                    title: 'Percakapan unavailable',
                    description:
                        'Percakapan are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'Tidak ada percakapan',
                    active_description: 'Buat percakapan untuk memulai',
                    archives_title: 'No archived percakapan',
                    archives_description:
                        'Archived percakapan will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load percakapan',
                    load_description:
                        'Something went wrong while loading percakapan. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'Buka percakapan',
                    start: 'Mulai percakapan',
                    pending: 'Memulai percakapan…',
                    diagram_name: 'Diagram',
                    open_aria: 'Buka percakapan untuk {{name}}',
                    start_aria: 'Mulai percakapan untuk {{name}}',
                    open_tooltip: 'Buka percakapan untuk {{name}}',
                    start_tooltip: 'Mulai percakapan untuk {{name}}',
                    pending_tooltip: 'Memulai percakapan untuk {{name}}…',
                    action_tooltip: 'Percakapan',
                    unavailable_description:
                        'Anda tidak dapat memulai percakapan pada diagram ini.',
                    errors: {
                        validation: 'Target ini tidak valid untuk percakapan.',
                        forbidden:
                            'Anda tidak memiliki izin untuk memulai percakapan ini.',
                        not_found:
                            'Target ini tidak lagi tersedia pada diagram.',
                        conflict:
                            'Percakapan tidak dapat dimulai sekarang. Silakan coba lagi.',
                        generic:
                            'Tidak dapat membuka percakapan ini. Silakan coba lagi.',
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
                    message_count: '{{count}} pesan',
                    no_messages: 'Belum ada pesan',
                    last_activity: 'Aktivitas terakhir',
                    open_aria: 'Buka percakapan untuk {{target}}',
                    focus_target_aria: 'Tampilkan {{target}} di diagram',
                    author_tooltip: 'Pesan terakhir dari {{name}}',
                    author_missing_tooltip: 'Tidak ada informasi penulis',
                    actions: {
                        menu_aria: 'Opsi percakapan',
                        open: 'Buka',
                        delete: 'Hapus',
                    },
                    delete_dialog: {
                        title: 'Hapus percakapan?',
                        description:
                            'Ini akan menghapus percakapan ini dan semua pesannya secara permanen.',
                        cancel: 'Batal',
                        confirm: 'Hapus',
                        deleting: 'Menghapus…',
                        errors: {
                            delete_failed:
                                'Tidak dapat menghapus percakapan ini. Silakan coba lagi.',
                            forbidden:
                                'Anda tidak memiliki izin untuk menghapus percakapan ini.',
                            not_found: 'Percakapan ini tidak lagi tersedia.',
                        },
                    },
                },
                detail: {
                    back: 'Kembali',
                    back_aria: 'Kembali ke daftar percakapan',
                    loading: 'Memuat pesan…',
                    loading_more: 'Memuat pesan yang lebih lama…',
                    load_older: 'Muat pesan yang lebih lama',
                    new_messages_badge_one: '1 pesan baru',
                    new_messages_badge_other: '{{count}} pesan baru',
                    new_messages_badge_label_one: 'pesan baru',
                    new_messages_badge_label_other: 'pesan baru',
                    new_messages_badge_aria_one: 'Gulir ke pesan baru',
                    new_messages_badge_aria_other:
                        'Gulir ke {{count}} pesan baru',
                    empty: {
                        title: 'Tidak ada pesan',
                        description: 'Percakapan ini tidak memiliki pesan.',
                    },
                    errors: {
                        load_title: 'Tidak dapat memuat pesan',
                        load_description:
                            'Terjadi kesalahan saat memuat pesan. Silakan coba lagi.',
                    },
                    archive_banner: {
                        title: 'Percakapan diarsipkan',
                        description:
                            'Percakapan ini hanya baca. Pesan tidak dapat ditambahkan, diedit, atau dihapus.',
                    },
                    metadata: {
                        status_label: 'Status',
                        status_active: 'Aktif',
                        status_archived: 'Diarsipkan',
                        message_count_label: 'Jumlah pesan',
                        message_count: '{{count}} pesan',
                    },
                    message: {
                        edited: '(diedit)',
                        edited_aria: 'Pesan telah diedit',
                        day_separator: {
                            today: 'Hari ini',
                            yesterday: 'Kemarin',
                        },
                        actions: {
                            title: 'Tindakan pesan',
                            edit: 'Edit',
                            delete: 'Hapus',
                        },
                        reactions: {
                            add_aria: 'Tambah reaksi',
                            add_tooltip: 'Tambah reaksi',
                            picker_loading: 'Memuat pemilih emoji…',
                            picker_aria_label: 'Pemilih emoji',
                            picker_search_placeholder: 'Cari emoji…',
                            picker_empty: 'Tidak ada emoji ditemukan.',
                            chip_aria: 'Reaksi {{emoji}}, {{count}}',
                            preview_and_others_one: 'dan {{count}} lainnya',
                            preview_and_others_other: 'dan {{count}} lainnya',
                            errors: {
                                generic:
                                    'Tidak dapat memperbarui reaksi. Silakan coba lagi.',
                                forbidden:
                                    'Anda tidak diizinkan memberi reaksi pada pesan ini.',
                                archived:
                                    'Percakapan ini diarsipkan dan reaksi hanya-baca.',
                                not_found: 'Pesan ini tidak lagi tersedia.',
                                invalid_emoji: 'Emoji ini tidak valid.',
                            },
                        },
                    },
                    composer: {
                        label: 'Pesan',
                        placeholder: 'Tulis pesan…',
                        submit: 'Kirim',
                        submitting: 'Mengirim…',
                        form_aria_label: 'Pesan percakapan baru',
                        keyboard_hint:
                            'Tekan Enter untuk mengirim. Shift+Enter untuk baris baru.',
                        counter_aria_label:
                            '{{count}} dari {{max}} karakter digunakan',
                        errors: {
                            empty: 'Masukkan pesan untuk dikirim.',
                            too_long:
                                'Pesan tidak boleh melebihi 2000 karakter.',
                            create_failed:
                                'Tidak dapat mengirim pesan. Silakan coba lagi.',
                        },
                    },
                    edit: {
                        label: 'Pesan',
                        form_aria_label: 'Edit pesan percakapan',
                        save: 'Simpan',
                        saving: 'Menyimpan…',
                        cancel: 'Batal',
                        counter_aria_label:
                            '{{count}} dari {{max}} karakter digunakan',
                        errors: {
                            empty: 'Masukkan pesan untuk disimpan.',
                            too_long:
                                'Pesan tidak boleh melebihi 2000 karakter.',
                            update_failed:
                                'Tidak dapat memperbarui pesan. Silakan coba lagi.',
                        },
                    },
                    delete_dialog: {
                        title: 'Hapus pesan',
                        description:
                            'Yakin ingin menghapus pesan ini? Tindakan ini tidak dapat dibatalkan.',
                        cancel: 'Batal',
                        confirm: 'Hapus',
                        deleting: 'Menghapus…',
                        errors: {
                            delete_failed:
                                'Tidak dapat menghapus pesan ini. Silakan coba lagi.',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'Anda tidak memiliki izin untuk mengubah pesan ini.',
                        archived: 'Percakapan ini diarsipkan dan hanya-baca.',
                        not_found:
                            'Percakapan atau pesan ini tidak lagi tersedia.',
                    },
                },

                targets: {
                    diagram: 'Diagram',
                    table: 'Tabel',
                    field: 'Kolom',
                    relationship: 'Relasi',
                    unknown: 'Percakapan',
                },
                target_labels: {
                    diagram: 'Diagram',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Tabel dihapus',
                    missing_field: 'Kolom dihapus',
                    missing_relationship: 'Relasi dihapus',
                    unknown: 'Percakapan',
                },
            },
            activities_section: {
                title: 'Aktivitas',
                filter: 'Filter',
                clear: 'Hapus Filter',
                no_results:
                    'Tidak ada aktivitas yang cocok dengan filter Anda.',
                loading: 'Memuat aktivitas…',
                retry: 'Coba lagi',
                type_filter: {
                    trigger: 'Jenis',
                    label: 'Filter menurut jenis',
                    trigger_aria: 'Filter menurut jenis aktivitas',
                },
                types: {
                    diagram: 'Diagram',
                    table: 'Tabel',
                    field: 'Kolom',
                    relationship: 'Relasi',
                    note: 'Catatan',
                    area: 'Area',
                    dependency: 'Dependensi',
                },
                you: 'Anda',
                unknown_user: 'Seseorang',
                empty_state: {
                    title: 'Belum ada aktivitas',
                    description:
                        'Mulai mengedit untuk melihat perubahan terbaru.',
                },
                errors: {
                    load_failed: 'Tidak dapat memuat aktivitas.',
                },
                actions: {
                    add_tables: '{{user}} menambahkan tabel {{table}}',
                    remove_tables: '{{user}} menghapus tabel',
                    add_field: '{{user}} menambahkan kolom {{field}}',
                    remove_field: '{{user}} menghapus kolom',
                    update_field: '{{user}} memperbarui kolom {{field}}',
                    add_relationships: '{{user}} menambahkan relasi',
                    remove_relationships: '{{user}} menghapus relasi',
                    update_relationship: '{{user}} memperbarui relasi',
                    add_notes: '{{user}} menambahkan catatan',
                    remove_notes: '{{user}} menghapus catatan',
                    add_areas: '{{user}} menambahkan area',
                    remove_areas: '{{user}} menghapus area',
                    add_dependencies: '{{user}} menambahkan dependensi',
                    remove_dependencies: '{{user}} menghapus dependensi',
                    fallback: '{{user}} memperbarui diagram',
                },
            },
            share_section: {
                title: 'Bagikan',
                tabs_label: 'Opsi berbagi',
                tabs: {
                    collaborators: 'Kolaborator',
                    public_link: 'Tautan publik',
                },
                collaborators: {
                    description:
                        'Undang kolaborator dengan akses editor atau penampil. Mereka harus sudah memiliki akun FoxalDB.',
                    filter: 'Filter',
                    clear: 'Hapus filter',
                    no_results_title: 'Tidak ada hasil',
                    no_results_description:
                        'Tidak ada kolaborator yang cocok dengan filter Anda.',
                    role_filter: {
                        trigger: 'Peran',
                        label: 'Filter menurut peran',
                        trigger_aria: 'Filter menurut peran kolaborator',
                    },
                },
                public_link: {
                    title: 'Tautan publik',
                    description:
                        'Bagikan snapshot hanya-baca diagram Anda dengan siapa pun yang memiliki tautan.',
                    coming_soon: 'Segera hadir.',
                },
                loading: 'Memuat kolaborator…',
                retry: 'Coba lagi',
                errors: {
                    load_failed: 'Tidak dapat memuat kolaborator.',
                },
                member_actions: {
                    title: 'Tindakan kolaborator',
                    trigger_aria: 'Tindakan kolaborator',
                    role: 'Peran',
                    remove: 'Hapus kolaborator',
                },
            },
        },

        toolbar: {
            zoom_in: 'Perbesar',
            zoom_out: 'Perkecil',
            save: 'Simpan',
            show_all: 'Tampilkan Semua',
            undo: 'Undo',
            redo: 'Redo',
            reorder_diagram: 'Atur Otomatis Diagram',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'Sorot Tabel yang Tumpang Tindih',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Pilih DBMS Anda',
                description: 'Pilih sistem basis data untuk diagram baru Anda.',
                search_placeholder: 'Cari sistem manajemen basis data…',
                search_no_results:
                    'Tidak ada sistem manajemen basis data yang cocok dengan pencarian Anda.',
                clear_search: 'Hapus pencarian',
                primary_group: 'Basis data utama',
                other_group: 'Basis data lainnya',
            },

            destination: {
                aria_label: 'Tempat menyimpan diagram baru',
            },

            choose_creation_destination: {
                title: 'Di mana diagram ini disimpan?',
                description:
                    'Pilih tetap di perangkat ini saja atau sinkronkan dengan akun FoxalDB Anda.',
                device_description:
                    'Hanya disimpan di browser ini. Cocok untuk draf cepat offline.',
                online_description:
                    'Disimpan ke akun Anda dan tersedia saat masuk di perangkat lain.',
                remember_choice: 'Ingat pilihan saya untuk lain kali',
                back: 'Kembali',
                create: 'Buat diagram',
                save_preference_error_title: 'Preferensi tidak disimpan',
                save_preference_error_description:
                    'Diagram sudah dibuat, tetapi tujuan default tidak dapat disimpan. Anda dapat mengubahnya di Pengaturan.',
            },

            choose_intent: {
                title: 'Apa yang ingin Anda lakukan?',
                description: 'Buat diagram baru untuk {{database}}.',
                create_empty: 'Buat diagram kosong',
                create_empty_description:
                    'Mulai dari awal dengan menambahkan tabel sendiri.',
                import: 'Impor',
                import_description:
                    'Dari file, teks yang ditempel, atau database Anda.',
                back: 'Kembali',
            },

            choose_import_method: {
                title: 'Bagaimana Anda ingin mengimpor?',
                description: 'Pilih sumber untuk diagram {{database}} Anda.',
                from_file: 'File atau teks yang ditempel',
                from_file_description: 'SQL, DBML, JSON, arsip proyek (.zip).',
                from_database: 'Database yang ada',
                from_database_description:
                    'Jalankan kueri di database Anda dan tempel hasilnya.',
                back: 'Kembali',
            },

            import_from_database: {
                title: 'Impor dari database yang ada',
                description:
                    'Gunakan ini jika Anda tidak memiliki file skema SQL atau DBML. Jalankan kueri di database Anda, lalu tempel hasilnya di bawah.',
                database_edition: 'Edisi database',
                edition_regular: 'Reguler',
                run_query: 'Jalankan kueri ini di database Anda',
                client_sql: 'SQL',
                paste_result: 'Tempel hasil',
                paste_result_placeholder: 'Tempel hasil kueri di sini…',
                check_result: 'Periksa hasil',
                valid_result: 'Hasil terlihat valid.',
                invalid_result:
                    'Hasil tidak dapat divalidasi. Periksa konten dan coba lagi.',
                truncated_result:
                    'Hasil mungkin terpotong. Sesuaikan pengaturan klien SQL dan jalankan kueri lagi.',
                waiting_for_result: 'Tempel hasil kueri untuk melanjutkan.',
                unsupported_database:
                    'Ekstraksi skema tidak tersedia untuk jenis database ini.',
                import_failed:
                    'Skema database tidak dapat diimpor. Periksa hasil dan coba lagi.',
                back: 'Kembali',
                import: 'Impor',
            },

            import_schema: {
                title: 'Tempel skema Anda',
                textarea_label: 'Konten skema',
                source_placeholder:
                    'Tempel SQL, DBML, atau JSON, atau jatuhkan file…',
                auto_detect_hint:
                    'Kami akan mendeteksi format secara otomatis.',
                or_divider: 'ATAU',
                choose_file: 'Pilih file',
                choose_file_or_project: 'Pilih file atau proyek',
                supported_formats_hint:
                    'Didukung: SQL, DBML, JSON, arsip proyek (.zip)',
                privacy_info: {
                    link_label: 'Informasi selengkapnya…',
                    title: 'Privasi dan format yang didukung',
                    intro_import:
                        'Sebelum memilih file, pelajari bagaimana FoxalDB menangani data Anda selama impor.',
                    intro_merge:
                        'Sebelum memilih file, pelajari bagaimana FoxalDB menangani data Anda untuk penggabungan. Arsip proyek tetap di perangkat Anda; hanya skema yang disiapkan yang dikirim untuk perbandingan.',
                    highlights: {
                        no_execution:
                            'Impor hanya menggunakan analisis statis — kode Anda tidak pernah dijalankan.',
                        no_full_upload:
                            'Arsip proyek lengkap tidak pernah diunggah ke server.',
                        filtered_files:
                            'Hanya file yang relevan dengan skema yang disimpan; .env, vendor/, node_modules/, dan tests/ dikecualikan.',
                    },
                    simple_formats_title: 'SQL, DBML, dan JSON',
                    simple_formats_description:
                        'Diproses sepenuhnya di browser Anda. Ukuran file maksimum: {{sizeMb}} MB.',
                    project_archives_title: 'Arsip proyek (.zip)',
                    project_archives_description:
                        'Arsip dibuka secara lokal dan hanya file yang relevan dengan skema yang diekstrak. Ukuran arsip maksimum: {{sizeMb}} MB.',
                    excluded_paths:
                        'Tidak pernah disertakan: .env, vendor/, node_modules/, tests/, dan file sumber lain yang tidak terkait skema.',
                    table: {
                        framework: 'Framework',
                        files: 'File yang dianalisis',
                        processing: 'Pemrosesan',
                        processing_local: 'Hanya browser',
                        processing_remote: 'Server (perlu masuk)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'Kembali',
                },
                change_file_aria: 'Ubah file, saat ini: {{name}}',
                selected_file: 'File dipilih: {{name}}',
                back: 'Kembali',
                import: 'Impor',
                mismatch: {
                    title: 'Skema ini terlihat seperti {{detected}}, tetapi Anda memilih {{selected}}.',
                    description:
                        'Beralih ke jenis basis data yang terdeteksi atau kembali untuk memilih yang lain.',
                    switch: 'Beralih ke {{database}}',
                    go_back: 'Kembali',
                },
                ambiguous: {
                    title: 'Pilih DBMS sumber',
                    multiple_dbms_title: 'Beberapa DBMS terdeteksi',
                    selection_help_percentages:
                        'Persentase menunjukkan indeks kecocokan dialek SQL untuk setiap DBMS.',
                    selection_help_recommended:
                        'Bintang menandai DBMS yang direkomendasikan.',
                    selection_help_aria:
                        'Bantuan tentang persentase dan rekomendasi',
                    confidence_explanation:
                        'Persentase menunjukkan indeks kecocokan dialek SQL untuk setiap DBMS.',
                    description:
                        'Dialek SQL tidak dapat diidentifikasi secara otomatis. Konfirmasikan DBMS asal skema ini.',
                    choose_source: 'Pilih DBMS sumber',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% keyakinan, deteksi otomatis)',
                    recommended_tooltip: 'DBMS yang direkomendasikan',
                    recommended_aria:
                        '{{database}}, DBMS yang direkomendasikan',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'Ketidakcocokan DBMS',
                        mismatch_description:
                            'File menunjukkan {{detected}}, tetapi Anda memilih {{selected}}.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'Pilih opsi yang akan diterapkan untuk impor ini.',
                        selection_help_percentages:
                            'Persentase menunjukkan indeks kecocokan untuk setiap DBMS.',
                        selection_help_recommended:
                            'Bintang menandai DBMS yang disebutkan dalam file.',
                        selection_help_aria:
                            'Bantuan tentang persentase dan rekomendasi',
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
                    dialect: '{{database}} terdeteksi',
                    dbml: 'DBML terdeteksi',
                    metadata_json: 'Metadata JSON terdeteksi',
                    diagram_json: 'JSON diagram terdeteksi',
                    invalid_diagram_json: 'JSON diagram tidak valid',
                    sql_ambiguous_title: 'SQL terdeteksi',
                    sql_ambiguous_description:
                        'DBMS tidak dapat diidentifikasi secara otomatis.',
                    clickhouse_unsupported: 'SQL ClickHouse terdeteksi',
                    unsupported: 'Format tidak didukung',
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
                    analyzing_project: 'Menganalisis arsip proyek…',
                    detected: 'Proyek {{framework}} terdeteksi',
                    migrations_found_one: '{{count}} migrasi ditemukan',
                    migrations_found_other: '{{count}} migrasi ditemukan',
                    schema_files_found_one: '{{count}} file skema ditemukan',
                    schema_files_found_other: '{{count}} file skema ditemukan',
                    model_snapshots_found_one:
                        '{{count}} snapshot model ditemukan',
                    model_snapshots_found_other:
                        '{{count}} snapshot model ditemukan',
                    sql_migrations_found_one: '{{count}} migrasi SQL ditemukan',
                    sql_migrations_found_other:
                        '{{count}} migrasi SQL ditemukan',
                    migrations_button_one: '{{count}} migrasi ditemukan',
                    migrations_button_other: '{{count}} migrasi ditemukan',
                    schema_files_button_one: '{{count}} file skema ditemukan',
                    schema_files_button_other: '{{count}} file skema ditemukan',
                    model_snapshots_button_one:
                        '{{count}} snapshot model ditemukan',
                    model_snapshots_button_other:
                        '{{count}} snapshot model ditemukan',
                    sql_migrations_button_one:
                        '{{count}} migrasi SQL ditemukan',
                    sql_migrations_button_other:
                        '{{count}} migrasi SQL ditemukan',
                    multiple_projects_title:
                        'Beberapa skema database terdeteksi',
                    multiple_projects_description:
                        'Arsip ini berisi lebih dari satu proyek database yang didukung. Pilih yang akan diimpor.',
                    multiple_database_groups_title:
                        'Beberapa skema basis data terdeteksi',
                    multiple_database_groups_description:
                        'Proyek ini berisi beberapa skema basis data. Pilih yang akan diimpor.',
                    choose_database_group: 'Pilih skema basis data',
                    group_recommended_aria: '{{label}} direkomendasikan',
                    group_recommended_tooltip: 'Skema yang direkomendasikan',
                    choose_project: 'Pilih proyek',
                    unsupported_project: 'Arsip proyek tidak didukung',
                    unsupported_project_description:
                        'Tidak ditemukan proyek database Laravel, Prisma, Drizzle, Rails, Entity Framework Core, atau Django yang didukung di arsip ini.',
                    project_root: 'Akar proyek: {{path}}',
                    sign_in_to_import_framework:
                        'Masuk untuk mengimpor proyek {{framework}} saat impor tersedia.',
                    remote_processing_notice:
                        'Saat impor tersedia, hanya file yang relevan dengan skema yang akan diproses.',
                    remote_processing_scope:
                        'Arsip lengkap dan kode sumber yang tidak relevan tidak pernah diunggah.',
                    remote_processing_security:
                        'Analisis bersifat statis dan tidak menjalankan kode yang diunggah.',
                },
                errors: {
                    unreadable_file: 'File yang dipilih tidak dapat dibaca.',
                    malformed_json: 'Konten JSON tidak dapat diurai.',
                    unsupported: 'Format ini tidak didukung untuk impor skema.',
                    diagram_json:
                        'JSON diagram dapat diimpor dari opsi file diagram.',
                    clickhouse_unsupported:
                        'Impor DDL SQL tidak didukung untuk ClickHouse. Gunakan DBML atau impor dari basis data yang ada.',
                    file_too_large: 'File yang dipilih lebih besar dari 5 MB.',
                    archive_too_large:
                        'Arsip proyek yang dipilih lebih besar dari 50 MB.',
                    archive_invalid:
                        'File yang dipilih bukan arsip proyek yang valid.',
                    unsupported_file_extension:
                        'Hanya file .sql, .dbml, .json, dan arsip proyek .zip yang didukung.',
                    import_failed:
                        'Skema tidak dapat diimpor. Periksa konten dan coba lagi.',
                    invalid_diagram_json:
                        'JSON diagram tidak valid. Periksa file dan coba lagi.',
                    invalid_diagram_json_hint: 'Periksa file dan coba lagi.',
                    project_import: {
                        unauthenticated:
                            'Masuk untuk mengimpor kerangka proyek ini.',
                        parser_unavailable:
                            'Kerangka proyek ini tidak dapat diimpor sekarang. Coba lagi nanti.',
                        unsafe_path:
                            'Path file dalam bundel proyek ini tidak diizinkan.',
                        duplicate_path:
                            'Bundel proyek ini berisi path file duplikat.',
                        disallowed_file:
                            'Bundel menyertakan file yang tidak diizinkan untuk kerangka yang dipilih.',
                        missing_evidence:
                            'Bundel tidak memuat cukup file skema untuk kerangka yang dipilih.',
                        bundle_too_many_files:
                            'Bundel proyek berisi terlalu banyak file.',
                        bundle_file_too_large:
                            'Sebuah file dalam bundel proyek terlalu besar.',
                        bundle_total_too_large:
                            'Bundel proyek secara keseluruhan terlalu besar.',
                        parse_failed:
                            'Skema proyek tidak dapat diurai. Periksa arsip dan coba lagi.',
                        network_failure:
                            'Permintaan impor proyek tidak dapat diselesaikan. Periksa koneksi dan coba lagi.',
                        remote_failure:
                            'Layanan impor proyek mengembalikan kesalahan tak terduga. Coba lagi nanti.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'Instruksi SSMS',
                    title: 'Instruksi',
                    step_1: 'Pergi ke Alat > Opsi > Hasil Kueri > SQL Server.',
                    step_2: 'Jika Anda menggunakan "Hasil ke Grid," ubah Jumlah Karakter yang Diterima untuk Data Non-XML (disetel ke 9999999).',
                },
            },

            cancel: 'Batal',
            back: 'Kembali',
            empty_diagram: 'Database Kosong',
            continue: 'Lanjutkan',
            import: 'Impor',
        },

        share_diagram_dialog: {
            title: 'Bagikan diagram',
            description:
                'Undang kolaborator dengan akses editor atau penampil. Mereka harus sudah memiliki akun FoxalDB.',
            share_button: 'Bagikan',
            empty_members: 'Belum ada kolaborator.',
            remove: 'Hapus',
            roles: {
                owner: 'Pemilik',
                editor: 'Editor',
                viewer: 'Penampil',
            },
            add_member: {
                title: 'Tambah kolaborator',
                email_label: 'Email',
                email_placeholder: 'Alamat email',
                add: 'Tambah',
                adding: 'Menambahkan…',
                cancel: 'Batal',
                success: 'Berbagi diperbarui.',
                helper: 'Pengguna yang sudah punya akun FoxalDB langsung mendapat akses. Jika belum, kami membuat undangan untuk alamat email ini. Peran dapat diubah dari panel berbagi.',
            },
            invitations: {
                heading: 'Undangan tertunda',
                pending: 'Tertunda',
                expired: 'Kedaluwarsa',
                expires: 'Berakhir {{date}}',
                resend: 'Kirim ulang',
                resending: 'Mengirim ulang…',
                renewed: 'Undangan diperbarui.',
                revoke: 'Cabut undangan',
                role_failed: 'Peran undangan tidak dapat diubah.',
                resend_failed: 'Undangan tidak dapat diperbarui.',
                resend_limited: 'Tunggu sebelum mengirim ulang undangan ini.',
                revoke_failed: 'Undangan tidak dapat dicabut.',
                load_failed: 'Undangan tidak dapat dimuat.',
            },
            errors: {
                load_failed: 'Tidak dapat memuat kolaborator.',
                add_failed: 'Tidak dapat menambahkan kolaborator.',
                role_failed: 'Peran kolaborator tidak dapat diubah.',
                remove_failed: 'Kolaborator tidak dapat dihapus.',
            },
        },

        diagram_invitation: {
            title: 'Undangan diagram',
            loading: 'Memuat undangan…',
            invited_by: 'Diundang oleh',
            diagram: 'Diagram',
            role: 'Peran',
            sent_to: 'Dikirim ke',
            expires: 'Kedaluwarsa',
            create_account: 'Buat akun',
            sign_in: 'Masuk',
            back: 'Kembali',
            wrong_account:
                'Undangan ini dikirim ke {{invitedEmail}}. Anda masuk sebagai {{currentEmail}}.',
            switch_account: 'Keluar dan ganti akun',
            accept: 'Terima undangan',
            accepting: 'Menerima…',
            accepted: 'Undangan ini sudah diterima.',
            open_diagram: 'Buka diagram',
            expired: 'Undangan ini sudah kedaluwarsa.',
            revoked: 'Undangan ini telah dicabut.',
            invalid: 'Tautan undangan ini tidak valid.',
            retry: 'Coba lagi',
            generic_error: 'Terjadi kesalahan. Silakan coba lagi.',
        },

        diagram_role: {
            owner: 'Pemilik',
            editor: 'Editor',
            viewer: 'Penampil',
        },

        editor_role: {
            view_only: 'Hanya lihat',
        },

        open_diagram_dialog: {
            title: 'Buka diagram',
            description: 'Pilih diagram untuk dibuka dari daftar di bawah.',
            tabs: {
                device: 'Di perangkat ini',
                online: 'Daring',
            },
            local_storage_indicator: {
                description: 'Diagram ini hanya disimpan di browser ini.',
            },
            empty: {
                device: 'Tidak ada diagram di perangkat ini.',
                online: 'Tidak ada diagram daring.',
                online_role_filter: 'Tidak ada diagram daring untuk peran ini.',
            },
            role_filter: {
                all: 'Semua peran',
                popover_title: 'Filter menurut peran',
                filter_button_aria: 'Buka filter peran',
                clear: 'Hapus filter',
            },
            guest_online_disabled: 'Masuk untuk mengakses diagram daring Anda.',
            table_columns: {
                database: 'Basis data',
                name: 'Diagram',
                role: 'Peran',
                created_at: 'Dibuat',
                last_modified: 'Diubah',
                tables_count: 'Tabel',
                actions: 'Tindakan',
            },
            cancel: 'Batal',
            open: 'Buka',
            new_diagram: 'Diagram baru',
            put_online: {
                label: 'Unggah daring',
                copy: 'Salin',
                move: 'Pindahkan',
                sign_in_required:
                    'Masuk untuk mengunggah diagram ini secara daring',
            },
            errors: {
                put_online_failed:
                    'Tidak dapat mengunggah diagram secara daring.',
                duplicate_failed: 'Tidak dapat menduplikasi diagram.',
                copy_to_device_failed:
                    'Tidak dapat menyalin diagram ke perangkat ini.',
            },
            diagram_actions: {
                open: 'Buka',
                duplicate: 'Duplikat',
                copy_to_device: 'Salin ke perangkat ini',
                delete: 'Hapus',
            },
        },

        export_wizard: {
            filter: {
                back: 'Kembali',
                mode: {
                    none: 'Tanpa filter',
                    current: 'Filter saat ini',
                    custom: 'Filter kustom',
                    saved: 'Filter tersimpan',
                },
                trigger: {
                    none: 'Filter ekspor',
                    current: 'Filter editor saat ini',
                    custom: 'Filter ekspor kustom',
                    saved: 'Filter tersimpan: {{name}}',
                    saved_missing: 'Filter tersimpan tidak tersedia',
                },
                custom: {
                    use_draft: 'Gunakan filter kustom ini',
                },
                saved: {
                    search_placeholder: 'Cari filter…',
                    search_aria: 'Cari filter tersimpan',
                    empty: 'Belum ada filter tersimpan.',
                    invalid:
                        'Filter tersimpan ini tidak valid untuk diagram ini.',
                },
                block: {
                    custom_inactive:
                        'Tambahkan kondisi lengkap atau pilih mode filter lain.',
                    current_inactive:
                        'Filter editor kosong. Pilih filter ekspor lain.',
                    saved_missing: 'Filter tersimpan ini tidak lagi tersedia.',
                    saved_invalid:
                        'Filter tersimpan ini tidak dapat diterapkan.',
                    too_complex: 'Filter ini terlalu kompleks untuk diekspor.',
                    invalid_references:
                        'Filter ini merujuk item diagram yang hilang.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} batasan CHECK dikecualikan dari ekspor ini',
                    trigger_aria_other:
                        '{{count}} batasan CHECK dikecualikan dari ekspor ini',
                },
                tooltip: {
                    title_one: '{{count}} batasan CHECK dikecualikan',
                    title_other: '{{count}} batasan CHECK dikecualikan',
                    excluded_field_one:
                        'Batasan ini memakai kolom yang dikecualikan oleh filter.',
                    excluded_field_other:
                        'Batasan ini memakai kolom yang dikecualikan oleh filter.',
                    unverified_one:
                        'Kolom yang dipakai batasan ini tidak dapat diidentifikasi dengan pasti.',
                    unverified_other:
                        'Kolom yang dipakai batasan-batasan ini tidak dapat diidentifikasi dengan pasti.',
                    invalid_expression_one:
                        'Batasan ini tidak dapat divalidasi.',
                    invalid_expression_other:
                        'Batasan-batasan ini tidak dapat divalidasi.',
                    local_policy:
                        'Analisis CHECK tidak tersedia untuk diagram lokal pada ekspor tabel sebagian.',
                    service_unavailable:
                        'Layanan analisis sementara tidak tersedia. Batasan yang belum diverifikasi dikecualikan sebagai langkah pencegahan.',
                    unsupported_dialect:
                        'Analisis CHECK tidak didukung untuk dialek basis data ini.',
                    resource_limit:
                        'Diagram terlalu besar untuk dianalisis. Batasan yang belum diverifikasi dikecualikan.',
                    show_details: 'Klik untuk detail.',
                },
                popover: {
                    title_one: 'Batasan CHECK dikecualikan ({{count}})',
                    title_other: 'Batasan CHECK dikecualikan ({{count}})',
                    close_aria: 'Tutup detail pengecualian CHECK',
                },
                detail: {
                    excluded_field_one: 'Kolom dikecualikan filter: {{field}}',
                    excluded_fields_other:
                        'Kolom dikecualikan filter: {{fields}}',
                    excluded_field_unknown:
                        'Batasan ini memakai kolom yang dikecualikan oleh filter.',
                    unverified:
                        'Dependensi batasan ini tidak dapat ditentukan.',
                    invalid_expression: 'Batasan ini tidak dapat divalidasi.',
                    unsupported_dialect:
                        'Analisis CHECK tidak didukung untuk dialek basis data ini.',
                    analysis_unavailable:
                        'Batasan ini tidak dapat diverifikasi untuk ekspor ini.',
                    resource_limit:
                        'Batasan ini tidak dapat dianalisis karena diagram melampaui batas analisis.',
                },
            },
            title: 'Ekspor',
            description: 'Pilih format untuk mengekspor diagram Anda.',
            back: 'Kembali',
            export: 'Ekspor',
            generated_files: {
                close_preview: 'Tutup pratinjau',
                close_preview_aria: 'Tutup pratinjau file',
            },
            sql: {
                target_step: {
                    title: 'Ekspor SQL',
                    description:
                        'Pilih database target untuk diagram {{database}} Anda.',
                    source_label: 'Database sumber: {{database}}',
                    same_dialect_description: 'Ekspor sebagai DDL {{database}}',
                    cross_dialect_description:
                        'Konversi dari {{source}} ke {{target}}',
                },
                unsupported_source: {
                    title: 'Ekspor SQL tidak tersedia untuk {{database}}',
                    description:
                        'Ekspor SQL deterministik tidak didukung untuk jenis database ini di FoxalDB.',
                },
                preview_step: {
                    title: 'Pratinjau SQL',
                    description: 'Tinjau skrip {{database}} yang dihasilkan.',
                    target_label: 'Target: {{database}}',
                    generating: 'Membuat SQL {{database}}...',
                    download: 'Unduh SQL',
                    error: 'Tidak dapat membuat SQL. Silakan coba lagi.',
                    empty: 'Tidak ada SQL yang dibuat untuk diagram saat ini.',
                },
            },
            sections: {
                database: 'Basis data',
                framework: 'Framework',
                portable: 'Skema',
                visual: 'Visual',
            },
            targets: {
                unsupported_framework:
                    'Ekspor {{framework}} tidak kompatibel dengan DBMS diagram',
                sql: {
                    title: 'SQL',
                    description: 'Skrip DDL basis data untuk diagram saat ini',
                    description_generic: 'Skrip DDL basis data',
                },
                dbml: {
                    title: 'DBML',
                    description: 'File skema DBML portabel',
                    coming_soon:
                        'Ekspor file segera hadir. Lihat dan salin DBML di panel samping.',
                },
                framework: {
                    coming_soon: 'Direncanakan untuk tonggak ekspor mendatang.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'File diagram FoxalDB portabel',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Arsip ZIP migrasi Laravel',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Ekspor skema Prisma',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Ekspor Entity Framework Core',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ekspor skema Ruby on Rails',
                },
                django: {
                    title: 'Django',
                    description: 'Ekspor aplikasi Django 6.1 siap integrasi',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Ekspor paket skema Drizzle 0.45',
                },
                png: {
                    title: 'PNG',
                    description: 'Gambar raster',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Gambar raster',
                },
                svg: {
                    title: 'SVG',
                    description: 'Snapshot SVG diagram',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Tinjau skema DBML yang dihasilkan.',
                    generating: 'Membuat DBML...',
                    download: 'Unduh DBML',
                    error: 'Tidak dapat membuat DBML. Silakan coba lagi.',
                    empty: 'Tidak ada DBML yang dibuat untuk diagram saat ini.',
                },
            },
            json: {
                download_step: {
                    description: 'Ekspor salinan portabel diagram ini.',
                    explanation:
                        'Seluruh diagram diekspor. Mengimpor file ini membuat diagram baru; diagram saat ini tidak ditimpa.',
                    filename_label: 'Nama file: {{filename}}',
                    download: 'Unduh JSON',
                    loading: 'Memuat pratinjau JSON...',
                    empty: 'Tidak ada tabel atau tampilan yang cocok dengan filter ekspor saat ini.',
                },
            },
            visual: {
                preview: {
                    title: 'Pratinjau',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Tidak ada tabel atau tampilan yang cocok dengan filter ekspor saat ini.',
                },
                options_step: {
                    description: 'Pilih cara mengekspor gambar {{format}} ini.',
                    explanation:
                        'Ekspor gambar diagram terfilter dengan pratinjau langsung.',
                    show_views: 'Tampilkan tampilan',
                    show_views_description:
                        'Sertakan tampilan database yang lolos filter ekspor.',
                    show_areas: 'Tampilkan area',
                    show_areas_description:
                        'Gambar bingkai area di sekitar tabel yang dikelompokkan. Menyembunyikan area tidak memindahkan tabel.',
                    show_notes: 'Tampilkan catatan',
                    show_notes_description:
                        'Sertakan catatan diagram pada gambar yang diekspor.',

                    filename_label: 'Nama file: {{filename}}',
                    extent_label: 'Area ekspor',
                    extent_diagram: 'Diagram lengkap',
                    extent_diagram_description:
                        'Sertakan seluruh diagram yang sedang ditampilkan, termasuk tabel di luar tampilan saat ini.',
                    extent_viewport: 'Tampilan saat ini',
                    extent_viewport_description:
                        'Hanya ekspor apa yang sedang terlihat di kanvas.',
                    scale_label: 'Skala',
                    scale_description:
                        'Kalikan resolusi ekspor.\n2x menggandakan lebar dan tinggi dalam piksel.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Sertakan pola latar belakang',
                    pattern_description:
                        'Tambahkan pola kisi halus ke latar belakang.',
                    transparent: 'Latar belakang transparan',
                    transparent_description:
                        'Ekspor PNG tanpa warna latar belakang solid.',
                    svg_limitation:
                        'SVG ini adalah snapshot diagram untuk peramban,\nbukan file vektor yang sepenuhnya dapat diedit.',
                    svg_limitation_aria: 'Tentang batasan ekspor SVG',
                    export: 'Ekspor',
                    generating: 'Membuat gambar...',
                    error: 'Tidak dapat mengekspor gambar. Silakan coba lagi.',
                    error_canvas:
                        'Kanvas diagram untuk diekspor tidak ditemukan.',
                    error_too_large:
                        'Diagram ini terlalu besar untuk diekspor pada {{scale}}. Turunkan skalanya atau ekspor tampilan saat ini.',
                    error_empty: 'Tidak ada yang bisa diekspor di kanvas.',
                },
            },
            prisma: {
                unsupported_database:
                    'Ekspor Prisma tidak tersedia untuk jenis database saat ini.',
                version_step: {
                    title: 'Versi Prisma',
                    description:
                        'Pilih versi utama Prisma untuk ekspor schema.prisma Anda.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Disarankan',
                    prisma_6: 'Prisma 6',
                    continue: 'Lanjutkan',
                },
                preview_step: {
                    description: 'Tinjau skema Prisma yang dihasilkan.',
                    generating: 'Menghasilkan skema Prisma...',
                    download: 'Unduh schema.prisma',
                    generation_error:
                        'Tidak dapat menghasilkan skema Prisma. Silakan coba lagi.',
                    empty: 'Tidak ada skema Prisma yang dihasilkan untuk diagram saat ini.',
                    limitations: 'Keterbatasan',
                    errors: {
                        unsupported_database:
                            'Ekspor Prisma tidak didukung untuk jenis database ini.',
                        empty_diagram:
                            'Diagram tidak memiliki tabel yang dapat diekspor.',
                        invalid_primary_key:
                            'Sebuah tabel memiliki konfigurasi kunci utama yang tidak valid.',
                        unsupported_structural_field:
                            'Kunci utama atau asing menggunakan jenis bidang yang tidak didukung.',
                        invalid_enum: 'Definisi enum tidak dapat diekspor.',
                    },
                    notes: {
                        view_skipped:
                            'Tampilan database tidak diekspor ke skema Prisma.',
                        schema_namespace_unsupported:
                            'Skema/namespace tabel tidak dipetakan dalam ekspor ini.',
                        unsupported_field_omitted:
                            'Beberapa bidang yang tidak didukung dihilangkan.',
                        unsupported_default_omitted:
                            'Beberapa nilai default yang tidak didukung dihilangkan.',
                        unsupported_index_omitted:
                            'Beberapa indeks dihilangkan.',
                        relation_skipped: 'Sebuah relasi tidak dapat diekspor.',
                        relation_degraded:
                            'Sebuah relasi diekspor dengan fidelitas lebih rendah.',
                        composite_fk_unsupported:
                            'Kunci asing komposit tidak didukung.',
                        many_to_many_label_only:
                            'Relasi banyak-ke-banyak tanpa tabel penghubung diekspor hanya sebagai label.',
                        set_null_omitted:
                            'ON DELETE SET NULL dihilangkan jika tidak didukung.',
                        enum_skipped: 'Enum tidak dapat diekspor.',
                        composite_type_skipped:
                            'Jenis komposit tidak dapat diekspor.',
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
                    'Ekspor EF Core tidak tersedia untuk jenis basis data saat ini.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'Tentang ekspor EF Core ini',
                    export_info:
                        'Ekspor ini menghasilkan proyek model EF Core 10 (.NET 10).\nMigrasi tidak disertakan.\nBuat secara lokal dengan EF Core CLI dari proyek yang diekspor.',
                    explanation:
                        'Ekspor proyek model EF Core 10 (.NET 10). Penyedia basis data disimpulkan dari diagram saat ini. Migrasi tidak dibuat; Anda dapat membuatnya secara lokal dari proyek yang diekspor.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Penyedia: {{provider}}',
                    migrations_not_generated:
                        'Ekspor ini tidak menyertakan migrasi. Gunakan proyek yang dihasilkan untuk membuat migrasi secara lokal dengan CLI EF Core.',
                    namespace: 'Namespace',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Namespace C# akar untuk proyek yang dihasilkan.\nBiarkan kosong agar server memilih dari nama diagram.',
                    namespace_help_aria: 'Bantuan namespace',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'Nama kelas DbContext.\nBiarkan kosong untuk menggunakan AppDbContext.',
                    db_context_help_aria: 'Bantuan DbContext',
                    export: 'Ekspor',
                    generating: 'Menghasilkan proyek EF Core…',
                    error_rate_limited:
                        'Terlalu banyak permintaan ekspor. Tunggu sebentar lalu coba lagi.',
                    error_unexpected:
                        'Tidak dapat mengekspor proyek EF Core. Silakan coba lagi.',
                    error_semantic: 'Proyek EF Core tidak dapat dihasilkan.',
                    error_unauthenticated:
                        'Anda harus masuk untuk mengekspor proyek EF Core.',

                    errors: {
                        empty_diagram:
                            'Diagram tidak memiliki tabel yang dapat diekspor.',
                    },
                },
                result_step: {
                    description: 'Tinjau proyek EF Core yang dihasilkan.',
                    success: 'Proyek EF Core dihasilkan.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Penyedia: {{provider}}',
                    generated_files: 'Berkas yang dihasilkan ({{count}})',
                    notes: 'Catatan',
                    download_zip: 'Unduh ZIP',
                    error_unsafe_path:
                        'Ekspor berisi jalur berkas yang tidak aman dan tidak diunduh.',
                    error_empty_files:
                        'Ekspor tidak menyertakan berkas apa pun.',
                },
            },
            rails: {
                unsupported_database:
                    'Ekspor Rails tidak tersedia untuk jenis basis data saat ini.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'Tentang ekspor Rails ini',
                    export_info:
                        'Ekspor ini adalah baseline skema saat ini untuk Rails 8.1, bukan riwayat migrasi yang direkonstruksi. Terapkan ke aplikasi Rails baru atau yang sudah ada sesuai README yang dihasilkan.',
                    explanation:
                        'Ekspor ini adalah baseline skema saat ini untuk Rails 8.1, bukan riwayat migrasi yang direkonstruksi. Terapkan ke aplikasi Rails baru atau yang sudah ada sesuai README yang dihasilkan.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Penyedia: {{provider}}',
                    generating: 'Menghasilkan paket Rails...',
                    success: 'Paket Rails 8.1 dihasilkan.',
                    generated_files: 'Berkas yang dihasilkan ({{count}})',
                    notes_heading: 'Catatan',
                    notes: railsExportNoteMessages,
                    download_zip: 'Unduh ZIP',
                    retry: 'Coba lagi',
                    error_semantic: 'Paket Rails tidak dapat dihasilkan.',
                    error_unauthenticated:
                        'Anda harus masuk untuk mengekspor paket Rails.',
                    error_invalid_request:
                        'Diagram tidak dapat diekspor. Mungkin tidak valid atau terlalu besar.',
                    error_rate_limited:
                        'Terlalu banyak permintaan ekspor. Tunggu sebentar lalu coba lagi.',
                    error_unexpected:
                        'Paket Rails tidak dapat diekspor. Silakan coba lagi.',
                    error_unsafe_path:
                        'Ekspor berisi jalur berkas yang tidak aman dan tidak diunduh.',
                    error_empty_files:
                        'Ekspor tidak menyertakan berkas apa pun.',
                    error_invalid_package:
                        'Paket yang dihasilkan tidak valid dan tidak diunduh.',

                    errors: {
                        empty_diagram:
                            'Diagram tidak memiliki tabel yang dapat diekspor.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Ekspor Django saat ini mendukung PostgreSQL, MySQL, MariaDB, dan SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'Tentang ekspor Django ini',
                    export_info:
                        'Ekspor ini adalah aplikasi Django siap integrasi (`foxaldb_models`). 0001_initial.py adalah migrasi awal skema saat ini, bukan riwayat migrasi Django yang direkonstruksi. Validasi runtime terhadap Django 6.1.3 mencakup SQLite, PostgreSQL, MySQL, dan MariaDB.',
                    explanation:
                        'Ekspor ini adalah aplikasi Django siap integrasi (`foxaldb_models`). 0001_initial.py adalah migrasi awal skema saat ini, bukan riwayat migrasi Django yang direkonstruksi. Validasi runtime terhadap Django 6.1.3 mencakup SQLite, PostgreSQL, MySQL, dan MariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Penyedia: {{provider}}',
                    package_type:
                        'Paket: aplikasi Django siap integrasi (`foxaldb_models`)',
                    generating: 'Menghasilkan paket Django…',
                    success: 'Paket Django 6.1 dihasilkan.',
                    generated_files: 'File yang dihasilkan ({{count}})',
                    notes_heading: 'Catatan',
                    warnings_heading: 'Peringatan ({{count}})',
                    adaptations_heading_one: 'Adaptasi teknis',
                    adaptations_heading_other: 'Adaptasi teknis ({{count}})',
                    path_label: 'Jalur: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'Unduh ZIP',
                    retry: 'Coba lagi',
                    error_semantic: 'Paket Django tidak dapat dihasilkan.',
                    error_unauthenticated:
                        'Anda perlu masuk untuk mengekspor paket Django.',
                    error_invalid_request:
                        'Diagram tidak dapat diekspor. Mungkin tidak valid atau terlalu besar.',
                    error_rate_limited:
                        'Terlalu banyak permintaan ekspor. Tunggu sebentar lalu coba lagi.',
                    error_unexpected:
                        'Ekspor Django gagal di server. Silakan coba lagi.',
                    error_network:
                        'Tidak dapat menjangkau server. Periksa koneksi Anda lalu coba lagi.',
                    error_unsafe_path:
                        'Ekspor berisi jalur file yang tidak aman dan tidak diunduh.',
                    error_empty_files: 'Ekspor tidak menyertakan file apa pun.',
                    error_invalid_package:
                        'Paket yang dihasilkan tidak valid dan tidak diunduh.',
                    errors: {
                        unsupported_database:
                            'Ekspor Django tidak tersedia untuk jenis basis data ini.',
                        empty_diagram:
                            'Diagram tidak memiliki tabel yang dapat diekspor.',
                        unsupported_structural_field:
                            'Field kunci utama pada «{{path}}» tidak dapat direpresentasikan di Django.',
                        mysql_catalog_collision:
                            'Katalog MySQL bentrok setelah penghapusan katalog untuk «{{path}}».',
                        mariadb_catalog_collision:
                            'Katalog MariaDB bentrok setelah penghapusan katalog untuk «{{path}}».',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Ekspor Drizzle saat ini mendukung PostgreSQL, MySQL, MariaDB, dan SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'Tentang ekspor Drizzle ini',
                    export_info:
                        'Ekspor ini adalah paket skema Drizzle. schema.ts adalah sumber kebenaran. drizzle.config.ts bebas kredensial (hanya dialek, jalur skema, dan direktori keluaran). Riwayat migrasi SQL tidak direkonstruksi. Validasi runtime drizzle-kit mencakup SQLite, PostgreSQL, MySQL, dan MariaDB.',
                    explanation:
                        'Ekspor ini adalah paket skema Drizzle. schema.ts adalah sumber kebenaran. drizzle.config.ts bebas kredensial (hanya dialek, jalur skema, dan direktori keluaran). Riwayat migrasi SQL tidak direkonstruksi. Validasi runtime drizzle-kit mencakup SQLite, PostgreSQL, MySQL, dan MariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Penyedia: {{provider}}',
                    package_type:
                        'Paket: skema Drizzle (schema.ts + drizzle.config.ts)',
                    generating: 'Menghasilkan paket Drizzle…',
                    success: 'Paket Drizzle dihasilkan.',
                    generated_files: 'File yang dihasilkan ({{count}})',
                    notes_heading: 'Catatan',
                    warnings_heading: 'Peringatan ({{count}})',
                    adaptations_heading_one: 'Adaptasi teknis',
                    adaptations_heading_other: 'Adaptasi teknis ({{count}})',
                    path_label: 'Jalur: {{path}}',
                    unknown_note:
                        'Catatan ekspor tambahan dikembalikan dan tidak dapat dilokalkan.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'Unduh ZIP',
                    retry: 'Coba lagi',
                    error_semantic: 'Paket Drizzle tidak dapat dihasilkan.',
                    error_unauthenticated:
                        'Anda harus masuk untuk mengekspor paket Drizzle.',
                    error_invalid_request:
                        'Diagram tidak dapat diekspor. Mungkin tidak valid atau terlalu besar.',
                    error_rate_limited:
                        'Terlalu banyak permintaan ekspor. Tunggu sebentar lalu coba lagi.',
                    error_unexpected:
                        'Ekspor Drizzle gagal di server. Silakan coba lagi.',
                    error_network:
                        'Tidak dapat menjangkau server. Periksa koneksi Anda lalu coba lagi.',
                    error_unsafe_path:
                        'Ekspor berisi jalur file yang tidak aman dan tidak diunduh.',
                    error_empty_files: 'Ekspor tidak menyertakan file apa pun.',
                    error_invalid_package:
                        'Paket yang dihasilkan tidak valid dan tidak diunduh.',
                    errors: {
                        unsupported_database:
                            'Ekspor Drizzle tidak tersedia untuk jenis basis data ini.',
                        empty_diagram:
                            'Diagram tidak memiliki tabel yang dapat diekspor.',
                        unsupported_structural_field:
                            'Bidang kunci primer atau struktural pada «{{path}}» tidak dapat direpresentasikan di Drizzle.',
                        mysql_catalog_collision:
                            'Beberapa katalog MySQL berisi tabel fisik yang sama «{{path}}» dan tidak dapat diratakan dengan aman menjadi satu skema Drizzle MySQL.',
                        mariadb_catalog_collision:
                            'Beberapa katalog MariaDB berisi tabel fisik yang sama «{{path}}» dan tidak dapat diratakan dengan aman menjadi satu skema Drizzle MariaDB.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description: 'Pilih cara mengekspor migrasi Laravel.',
                    explanation:
                        'Buat ZIP file migrasi Laravel dari diagram saat ini.',
                    filename_label: 'Nama file: {{filename}}',
                    laravel_version: 'Versi Laravel',
                    version_recommended: 'Direkomendasikan',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Versi Legacy',
                    legacy_warning_description:
                        'Versi Laravel ini tidak lagi menerima perbaikan keamanan. Struktur migrasi diperiksa, tetapi eksekusi pada versi ini tidak lagi diuji secara otomatis.',
                    include_indexes: 'Sertakan indeks tabel',
                    include_indexes_description:
                        'Ekspor definisi indeks tabel eksplisit.\nBatasan unique tingkat field selalu disertakan.',
                    include_foreign_keys: 'Sertakan kunci asing',
                    include_foreign_keys_description:
                        'Ekspor file migrasi terpisah untuk kunci asing.',
                    export: 'Ekspor',
                    generating: 'Membuat migrasi Laravel...',
                    error: 'Tidak dapat mengekspor migrasi Laravel. Silakan coba lagi.',
                    error_unauthenticated:
                        'Anda harus masuk untuk mengekspor migrasi Laravel.',
                    error_forbidden:
                        'Anda tidak memiliki izin untuk mengekspor diagram ini.',
                    error_not_found: 'Diagram ini tidak ditemukan.',
                    error_empty:
                        'Diagram ini tidak memiliki tabel yang dapat diekspor.',
                    error_invalid:
                        'Diagram tidak dapat diekspor. Periksa skema lalu coba lagi.',
                    error_network:
                        'Tidak dapat menghubungi server. Periksa koneksi lalu coba lagi.',
                },
            },
        },

        export_dialog: {
            title: 'Ekspor',
            description: 'Pilih format untuk mengekspor diagram Anda.',
            schema_code_section: 'Skema / Kode',
            visual_section: 'Visual',
            sql: {
                title: 'SQL',
                description: 'Skrip DDL database untuk diagram saat ini',
                description_generic: 'Skrip DDL database',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'Ekspor file segera hadir. Lihat dan salin DBML di panel samping.',
            },
            diagram_json: {
                title: 'Diagram JSON',
                description: 'File diagram FoxalDB portabel',
            },
            laravel_migrations: {
                title: 'Migrasi Laravel',
                description: 'Arsip ZIP migrasi Laravel',
            },
            png: {
                title: 'PNG',
                description: 'Gambar raster',
            },
            jpg: {
                title: 'JPG',
                description: 'Gambar raster',
            },
            svg: {
                title: 'SVG',
                description: 'Gambar vektor',
            },
        },

        export_sql_dialog: {
            title: 'Ekspor SQL',
            description: 'Ekspor skema diagram Anda ke skrip {{databaseType}}',
            close: 'Tutup',
            loading: {
                text: 'AI sedang membuat SQL untuk {{databaseType}}...',
                description: 'Ini akan memakan waktu hingga 30 detik.',
            },
            error: {
                message:
                    'Kesalahan saat menghasilkan skrip SQL. Silakan coba lagi nanti.',
                description:
                    'Silakan gunakan OPENAI_TOKEN Anda, lihat petunjuk <0>di sini</0>.',
            },
        },

        create_relationship_dialog: {
            title: 'Buat Hubungan',
            primary_table: 'Tabel Primer',
            primary_field: 'Kolom Primer',
            referenced_table: 'Tabel Referensi',
            referenced_field: 'Kolom Referensi',
            primary_table_placeholder: 'Pilih tabel',
            primary_field_placeholder: 'Pilih kolom',
            referenced_table_placeholder: 'Pilih tabel',
            referenced_field_placeholder: 'Pilih kolom',
            no_tables_found: 'Tidak ada tabel yang ditemukan',
            no_fields_found: 'Tidak ada kolom yang ditemukan',
            create: 'Buat',
            cancel: 'Batal',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Skema ini terlihat seperti {{detected}}, tetapi diagram ini adalah {{selected}}.',
                    description: 'Impor lintas database belum didukung.',
                    cancel: 'Batal',
                },
                ambiguous: {
                    description:
                        'Dialek SQL tidak dapat diidentifikasi secara otomatis. Konfirmasikan cara menafsirkan skema ini untuk diagram {{selected}} saat ini.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'Pilih Skema',
            description:
                'Skema yang sedang ditampilkan. Pilih salah satu untuk tabel baru.',
            cancel: 'Batal',
            confirm: 'Konfirmasi',
        },

        update_table_schema_dialog: {
            title: 'Ubah Skema',
            description: 'Perbarui skema tabel "{{tableName}}"',
            cancel: 'Batal',
            confirm: 'Ubah',
        },

        create_table_schema_dialog: {
            title: 'Buat Skema Baru',
            description:
                'Belum ada skema yang tersedia. Buat skema pertama Anda untuk mengatur tabel-tabel Anda.',
            create: 'Buat',
            cancel: 'Batal',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Diagram ini tidak dapat dibuka. Periksa koneksi Anda dan coba lagi.',
                load_local_failed:
                    'Diagram di perangkat ini tidak dapat dimuat. Silakan coba lagi.',
                load_remote_failed:
                    'Diagram online Anda tidak dapat dimuat. Silakan coba lagi.',
                session_restore_failed:
                    'Sesi Anda tidak dapat dipulihkan. Silakan coba lagi.',
            },
            recovery: {
                retry: 'Coba lagi',
            },
        },
        export_diagram_dialog: {
            title: 'Ekspor Diagram',
            description: 'Pilih format untuk ekspor:',
            format_json: 'JSON',
            cancel: 'Batal',
            export: 'Ekspor',
            error: {
                title: 'Error ekspor diagram',
                description: 'Terjadi kesalahan. Silakan coba lagi.',
            },
        },

        import_diagram_dialog: {
            title: 'Pulihkan diagram',
            description:
                'Unggah file JSON cadangan diagram. Ini membuat diagram baru; tidak mengganti atau menggabungkan diagram yang terbuka.',
            cancel: 'Batal',
            import: 'Pulihkan',
            error: {
                title: 'Diagram tidak dapat dipulihkan',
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
            one_to_one: 'Satu ke Satu',
            one_to_many: 'Satu ke Banyak',
            many_to_one: 'Banyak ke Satu',
            many_to_many: 'Banyak ke Banyak',
        },

        canvas_context_menu: {
            new_table: 'Tabel Baru',
            new_view: 'Tampilan Baru',
            new_relationship: 'Hubungan Baru',
            // TODO: Translate
            new_area: 'Area Baru',
            new_note: 'Catatan Baru',
        },

        table_node_context_menu: {
            edit_table: 'Ubah Tabel',
            delete_table: 'Hapus Tabel',
            duplicate_table: 'Duplikasi tabel',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'Pindahkan ke Area',
            no_area: 'Tanpa Area',
        },

        snap_to_grid_tooltip: 'Snap ke Kisi (Tahan {{key}})',

        editing_conflict: {
            one: '{{name}} juga sedang mengedit ini.',
            two: '{{name1}} dan {{name2}} juga sedang mengedit ini.',
            many: '{{name}} dan {{count}} lainnya juga sedang mengedit ini.',
            fallback_name: 'Kolaborator',
            last_writer_wins:
                'Perubahan tidak dikunci. Suntingan tersimpan terakhir yang menang.',
        },

        tool_tips: {
            double_click_to_edit: 'Klik ganda untuk mengedit',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Rancang, visualisasikan, dan bagikan diagram basis data Anda.',
                support:
                    'Mulai langsung di browser, atau masuk untuk menyimpan diagram secara online dan berkolaborasi.',
                guest_note: 'Tanpa akun, diagram tetap ada di browser ini.',
                online_diagram: 'Masuk untuk membuka diagram online ini.',
            },
            dialog: {
                account_title: 'Akun',
                login_title: 'Masuk ke FoxalDB',
                register_title: 'Buat akun FoxalDB',
                account_description: 'Kelola sesi Anda saat ini.',
                login_description:
                    'Masuk untuk menyimpan lebih banyak diagram dan menyinkronkannya.',
                register_description:
                    'Buat akun untuk menyimpan lebih banyak diagram.',
                checking_session: 'Memeriksa sesi...',
                continue_without_account: 'Lanjutkan tanpa akun',
                back: 'Kembali',
            },
            login: {
                title: 'Masuk',
                email_label: 'Email',
                password_label: 'Kata sandi',
                submit: 'Masuk',
                submitting: 'Sedang masuk...',
                switch_to_register: 'Daftar',
                forgot_password: 'Lupa kata sandi?',
                no_account: 'Belum punya akun?',
            },
            password_visibility: {
                show: 'Tampilkan kata sandi',
                hide: 'Sembunyikan kata sandi',
            },
            register: {
                title: 'Daftar',
                first_name_label: 'Nama depan',
                last_name_label: 'Nama belakang',
                email_label: 'Email',
                password_label: 'Kata sandi',
                password_confirmation_label: 'Konfirmasi kata sandi',
                submit: 'Buat akun',
                submitting: 'Membuat akun...',
                switch_to_login: 'Masuk',
                already_have_account: 'Sudah punya akun?',
                accept_terms:
                    'Saya menerima <terms>Ketentuan penggunaan</terms> dan menyatakan telah membaca <privacy>Kebijakan privasi</privacy>.',
                accept_terms_required:
                    'Terima Ketentuan penggunaan untuk membuat akun.',
            },
            account: {
                signed_in_as: 'Masuk sebagai',
                logout: 'Keluar',
                back_to_editor: 'Kembali ke editor',
            },
            settings: {
                title: 'Pengaturan pengguna',
                description: 'Perbarui informasi pribadi dan kata sandi Anda.',
                change_password_heading: 'Ubah kata sandi',
                current_password_label: 'Kata sandi saat ini',
                new_password_label: 'Kata sandi baru',
                password_confirmation_label: 'Konfirmasi kata sandi baru',
                first_name_label: 'Nama depan',
                last_name_label: 'Nama belakang',
                email_label: 'Alamat email',
                email_change_password_hint:
                    'Masukkan kata sandi saat ini untuk mengubah alamat email. Alamat baru harus diverifikasi.',
                email_change_success_description:
                    'Alamat email telah diperbarui. Verifikasi alamat baru sebelum memakai fitur yang memerlukan email terverifikasi.',
                submit: 'Simpan perubahan',
                submitting: 'Menyimpan...',
                success_title: 'Profil diperbarui',
                success_description: 'Profil Anda telah disimpan.',
                diagram_creation: {
                    heading: 'Diagram baru',
                    description:
                        'Saat Anda masuk dan membuat diagram, FoxalDB dapat memakai lokasi simpan default atau bertanya setiap kali.',
                    ask_each_time: 'Tanyakan setiap kali',
                    prefer_device: 'Default: perangkat ini (browser)',
                    prefer_online: 'Default: akun FoxalDB saya (online)',
                    saving: 'Menyimpan preferensi…',
                    reset_success_title: 'Preferensi diperbarui',
                    reset_success_description:
                        'Lain kali Anda membuat diagram, kami akan bertanya di mana menyimpannya.',
                    save_error_title: 'Tidak dapat menyimpan preferensi',
                    save_error_description:
                        'Tidak dapat memperbarui preferensi. Coba lagi.',
                },
                danger_zone: {
                    title: 'Zona berbahaya',
                    description:
                        'Akses langsung dinonaktifkan. Data akun daring dapat dipulihkan selama 90 hari. Setelah itu, data dihapus secara permanen.',
                    device_warning:
                        'Diagram yang hanya tersimpan di perangkat ini tidak dihapus saat Anda menutup akun FoxalDB.',
                    delete_account: 'Hapus akun',
                    confirm_title: 'Hapus akun',
                    confirm_description:
                        'Akses Anda berakhir segera. Anda dapat memulihkan akun ini dan diagram daring yang memenuhi syarat selama 90 hari. Setelah itu, akun dihapus secara permanen. Diagram yang hanya tersimpan di perangkat ini tetap ada di browser ini.',
                    current_password_label: 'Kata sandi saat ini',
                    current_password_invalid: 'Kata sandi saat ini salah.',
                    submit: 'Hapus akun',
                    submitting: 'Menghapus akun...',
                    failure: 'Akun tidak dapat dihapus. Coba lagi.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Alamat ini terkait dengan akun yang baru dihapus.',
                recoverable_until: 'Akun ini dapat dipulihkan hingga {{date}}.',
                restore_action: 'Pulihkan akun saya',
                requesting: 'Mengirim...',
                instructions_sent:
                    'Jika akun ini dapat dipulihkan, kami telah mengirim petunjuk pemulihan ke alamat email ini.',
                unavailable:
                    'Alamat ini tidak dapat digunakan untuk membuat akun.',
                request_error:
                    'Petunjuk pemulihan tidak dapat dikirim. Coba lagi.',
                page_title: 'FoxalDB — Pulihkan akun',
                confirm_title: 'Pulihkan akun Anda',
                confirm_description:
                    'Pemulihan mengaktifkan kembali akun Anda dan mengembalikan diagram daring yang memenuhi syarat. Setelah itu Anda masih perlu masuk.',
                restoring: 'Memulihkan...',
                restored_title: 'Akun Anda telah dipulihkan.',
                restored_description:
                    'Masuk dengan kata sandi yang sudah ada untuk melanjutkan.',
                sign_in: 'Masuk',
                invalid_title:
                    'Tautan pemulihan ini tidak valid atau sudah kedaluwarsa.',
                invalid_description:
                    'Minta email pemulihan baru dari halaman pendaftaran.',
            },
            nav: {
                sign_in: 'Masuk',
                logout: 'Keluar',
                loading: '...',
                user_menu: 'Akun',
                settings: 'Pengaturan',
                change_language: 'Bahasa',
            },
            pages: {
                login_title: 'FoxalDB — Masuk',
                register_title: 'FoxalDB — Daftar',
                checking_session: 'Memeriksa sesi…',
            },
            verify: {
                page_title: 'FoxalDB — Verifikasi email',
                title: 'Verifikasi email Anda',
                description:
                    'Konfirmasi alamat email sebelum memakai fitur daring FoxalDB. Anda tetap masuk agar dapat mengirim ulang email atau keluar.',
                email_label: 'Email',
                resend: 'Kirim ulang email',
                sending: 'Mengirim…',
                sent: 'Email verifikasi terkirim.',
                resend_failure:
                    'Email verifikasi tidak dapat dikirim. Coba lagi.',
                cooldown: 'Anda dapat mengirim ulang dalam {{seconds}} detik.',
                verified_title: 'Email terverifikasi',
                verified_description:
                    'Alamat email Anda sudah terverifikasi. Fitur daring FoxalDB kini dapat dipakai.',
                verified_continue: 'Lanjutkan',
                invalid_title: 'Tautan verifikasi tidak valid',
                invalid_description:
                    'Tautan ini tidak valid atau sudah kedaluwarsa. Minta email baru jika Anda masih masuk.',
                sign_in: 'Masuk',
                logout: 'Keluar',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Lupa kata sandi',
                    title: 'Lupa kata sandi?',
                    description:
                        'Masukkan email akun FoxalDB Anda. Jika akun ada, kami akan mengirim tautan reset.',
                    email_label: 'Email',
                    send: 'Kirim tautan',
                    sending: 'Mengirim…',
                    sent: 'Jika akun untuk email ini ada, tautan reset telah dikirim.',
                    back_to_sign_in: 'Kembali ke masuk',
                },
                reset: {
                    page_title: 'FoxalDB — Reset kata sandi',
                    title: 'Reset kata sandi',
                    email_label: 'Email',
                    password_label: 'Kata sandi baru',
                    password_confirmation_label: 'Konfirmasi kata sandi baru',
                    submit: 'Reset kata sandi',
                    submitting: 'Mereset…',
                    success_title: 'Kata sandi diperbarui',
                    success_description:
                        'Kata sandi Anda direset. Masuk dengan kata sandi baru.',
                    invalid_title: 'Tautan tidak valid',
                    invalid_description:
                        'Tautan reset tidak valid atau kedaluwarsa. Minta tautan baru untuk melanjutkan.',
                    sign_in: 'Masuk',
                },
                errors: {
                    rate_limit:
                        'Terlalu banyak permintaan. Tunggu dan coba lagi.',
                    server: 'Permintaan tidak dapat diselesaikan. Coba lagi.',
                },
            },
            errors: {
                first_name_required: 'Nama depan wajib diisi.',
                last_name_required: 'Nama belakang wajib diisi.',
                generic: 'Terjadi kesalahan.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Gaya referensi',
                inline: 'Ref inline',
                standard: 'Ref standar',
                show_inline: 'Tampilkan ref inline',
                show_standard: 'Tampilkan ref standar',
                hint: 'Pilih cara penulisan relasi dalam DBML yang diekspor.',
            },
        },

        merge_wizard: {
            title: 'Gabungkan',
            description: 'Sumber untuk dibandingkan',
            source_label: 'Sumber',
            source_hint: 'Format terdeteksi secara otomatis.',
            choose_file: 'Impor file',
            change_file_aria: 'File dipilih: {{name}}. Pilih file lain.',
            analyzing: 'Mendeteksi sumber…',
            detection: {
                unsupported_description:
                    'Format ini tidak didukung untuk penggabungan.',
            },
            compare: 'Bandingkan',
            comparing: 'Membandingkan…',
            cancel: 'Batal',
            applying: 'Menerapkan…',
            applied: 'Penggabungan diterapkan',
            unavailable: 'Penggabungan tersedia untuk diagram yang tersimpan.',
            include_deletions: {
                label: 'Usulkan penghapusan',
                description:
                    'Usulkan menghapus dari diagram elemen yang tidak ada di sumber yang dibandingkan.',
                warning:
                    'Sumber yang tidak lengkap dapat mengusulkan penghapusan elemen yang tidak ada di dalamnya.',
                warning_info_aria:
                    'Informasi penghapusan dengan sumber sebagian',
            },
            errors: {
                unable_to_detect: 'Sumber ini tidak dikenali.',
                unsupported_source: 'Sumber ini tidak didukung.',
                unsupported_file_extension: 'Jenis file ini tidak didukung.',
                malformed_source: 'Sumber ini tidak dapat dibaca.',
                invalid_diagram_json:
                    'JSON diagram tidak valid. Periksa file dan coba lagi.',
                malformed_archive: 'Arsip ini tidak dapat dibaca.',
                unreadable_file: 'File yang dipilih tidak dapat dibaca.',
                file_too_large: 'File ini terlalu besar.',
                malformed_diagram: 'Sumber ini tidak dapat dibandingkan.',
                database_type_mismatch:
                    'Sumber ini tidak cocok dengan basis data diagram.',
                payload_too_large: 'Perbandingan terlalu besar.',
                analysis_failed: 'Perbandingan gagal.',
                rate_limit:
                    'Terlalu banyak perbandingan. Coba lagi sebentar lagi.',
                unauthenticated: 'Masuk untuk membandingkan.',
                forbidden: 'Anda tidak dapat membandingkan diagram ini.',
                unexpected: 'Perbandingan gagal.',
                autosave_failed:
                    'Diagram tidak dapat disimpan sebelum dibandingkan.',
                stale_comparison: 'Diagram berubah. Bandingkan lagi.',
                incomplete_selection:
                    'Perbandingan ini sudah tidak berlaku. Bandingkan lagi.',
                project_unreadable: 'Proyek ini tidak dapat dibaca.',
                invalid_resolution: 'Pilih opsi yang valid untuk melanjutkan.',
            },
            apply_errors: {
                malformed_diagram: 'Penggabungan tidak dapat diterapkan.',
                database_type_mismatch:
                    'Sumber ini tidak sesuai dengan basis data diagram.',
                payload_too_large: 'Penggabungan terlalu besar.',
                unsupported_source: 'Sumber ini tidak didukung.',
                analysis_failed: 'Penggabungan gagal.',
                rate_limit:
                    'Terlalu banyak percobaan penggabungan. Coba lagi sebentar lagi.',
                unauthenticated: 'Masuk untuk menggabungkan.',
                forbidden: 'Anda tidak dapat menggabungkan diagram ini.',
                unexpected: 'Penggabungan gagal.',
            },
            preview: {
                canvas_aria: 'Pratinjau diagram penggabungan skema',
            },
            result: {
                summary: 'Tinjau perubahan sebelum menggabungkan.',
                change_legend_aria: 'Keterangan ikon perubahan',
                change_legend_title: 'Legenda',
                operation_detail_aria: 'Detail perubahan',
                changes: 'Perubahan',
                preview: 'Pratinjau',
                no_differences: 'Tidak ada perbedaan',
                done: 'Selesai',
                views_not_compared:
                    'Format sumber ini tidak dapat membandingkan tampilan secara andal.',
                analysis_error: 'Perbandingan ini tidak dapat ditinjau.',
                empty_section: 'Tidak ada perubahan',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} properti berubah',
                properties_changed_other: '{{count}} properti berubah',
                merge_one: 'Gabungkan {{count}} perubahan',
                merge_other: 'Gabungkan {{count}} perubahan',
                select_change: 'Pilih perubahan: {{description}}',
                select_all_section: 'Pilih semua perubahan {{section}}',
                attribute_changed: '{{attribute}} berubah',
                empty_value: 'tidak ada',
                sections: {
                    table: 'Tabel',
                    field: 'Kolom',
                    relationship: 'Relasi',
                    index: 'Indeks',
                    check: 'Batasan CHECK',
                    view: 'Tampilan',
                },
                merge_disabled_empty:
                    'Pilih setidaknya satu perubahan untuk digabung.',
                merge_disabled_conflict:
                    'Selesaikan konflik yang dipilih sebelum menggabungkan.',
                merge_disabled_conflicts_one:
                    '{{count}} konflik harus diselesaikan sebelum menggabungkan.',
                merge_disabled_conflicts_other:
                    '{{count}} konflik harus diselesaikan sebelum menggabungkan.',
                section_conflict:
                    'Kategori ini berisi konflik yang harus diselesaikan.',
                pk_confirm_title: 'Konfirmasi perubahan kunci utama',
                pk_confirm_description:
                    'Penggabungan ini mengurangi kunci utama gabungan dan dapat mengubah aturan keunikan tabel.',
                pk_confirm_tables: 'Tabel yang terdampak: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'Batasan CHECK yang ada tetap karena penghapusan dinonaktifkan. Pilih penambahan ini hanya jika independen.',
                    ambiguous_index_replacement:
                        'Indeks yang ada tetap karena penghapusan dinonaktifkan. Pilih penambahan ini hanya jika independen.',
                    invalid_check:
                        'Ekspresi CHECK ini tidak valid dan tidak dapat diterapkan.',
                    unresolved_check:
                        'Kolom yang digunakan batasan ini tidak dapat ditentukan.',
                    check_resource_limit:
                        'Ekspresi CHECK ini terlalu besar untuk dianalisis dan tidak dapat diterapkan.',
                    surviving_check_requires_deletion:
                        'Perubahan ini memerlukan penghapusan batasan CHECK.',
                    surviving_check_blocks_field_change:
                        'Perubahan ini diblokir karena batasan CHECK yang tersisa tidak dapat dihapus.',
                    unresolved_check_requires_deletion:
                        'Perubahan ini memerlukan penghapusan batasan CHECK yang belum terselesaikan.',
                    unresolved_check_blocks_field_change:
                        'Perubahan ini diblokir karena batasan CHECK yang belum terselesaikan tidak dapat dibuktikan kompatibel.',
                    unresolved_check_conflicts_with_field_change:
                        'Operasi ini tidak kompatibel dengan perubahan lain yang dipilih.',
                    mutual_field_check:
                        'Pemeriksaan bidang baru ini saling bergantung dan keduanya harus dipilih.',
                    blocked_prerequisite:
                        'Perubahan ini bergantung pada operasi yang diblokir.',
                    composite_primary_key_reduction:
                        'Perubahan ini mengurangi kunci utama gabungan.',
                    composite_primary_key_change:
                        'Perubahan ini mengubah kunci utama gabungan.',
                    active_conflict:
                        'Operasi ini tidak kompatibel dengan perubahan lain yang dipilih.',
                    blocked: 'Operasi ini tidak dapat diterapkan.',
                },
                change: {
                    add: 'Tambah',
                    modify: 'Ubah',
                    rename: 'Ganti nama',
                    delete: 'Hapus',
                },
                action_description: {
                    add: 'Tambah {{label}}',
                    modify: 'Ubah {{label}}',
                    rename: 'Ganti nama {{from}} menjadi {{to}}',
                    delete: 'Hapus {{label}}',
                },
                entity: {
                    table: 'Tabel {{name}}',
                    view: 'Tampilan {{name}}',
                },
                cardinality: {
                    one: 'satu',
                    many: 'banyak',
                },
                attributes: {
                    type: 'Tipe',
                    nullable: 'Boleh kosong',
                    primaryKey: 'Kunci utama',
                    unique: 'Unik',
                    increment: 'Penambahan otomatis',
                    isArray: 'Array',
                    length: 'Panjang',
                    precision: 'Presisi',
                    scale: 'Skala',
                    default: 'Nilai bawaan',
                    comment: 'Komentar',
                    check: 'Pemeriksaan',
                    collation: 'Kolasi',
                    name: 'Nama',
                    onDelete: 'Saat dihapus',
                    onUpdate: 'Saat diperbarui',
                    sourceCardinality: 'Kardinalitas sumber',
                    targetCardinality: 'Kardinalitas target',
                    materialized: 'Termaterialisasi',
                    indexes: 'Indeks berubah',
                    checks: 'Pemeriksaan berubah',
                    dependencies: 'Dependensi berubah',
                    sourceFields: 'Kolom sumber berubah',
                    targetFields: 'Kolom target berubah',
                },
            },
        },

        legal: {
            nav: {
                label: 'Informasi hukum',
                legal: 'Pemberitahuan hukum',
                privacy: 'Kebijakan privasi',
                terms: 'Ketentuan penggunaan',
                source: 'Kode sumber',
                home: 'Beranda',
            },
            last_updated: 'Terakhir diperbarui: {{date}}',
            pages: {
                legal_title: 'FoxalDB pemberitahuan hukum',
                privacy_title: 'FoxalDB kebijakan privasi',
                terms_title: 'FoxalDB ketentuan penggunaan',
            },
        },

        language_select: {
            change_language: 'Bahasa',
        },

        on: 'Aktif',
        off: 'Nonaktif',
    },
};

export const id_IDMetadata: LanguageMetadata = {
    name: 'Indonesian (Indonesia)',
    nativeName: 'Bahasa Indonesia',
    code: 'id_ID',
    countryCode: 'id',
};
