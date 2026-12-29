import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/vi';
import { djangoExportNoteMessages } from '../django-export-notes/vi';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/vi';

export const vi: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Bắt buộc',
            required_fields: 'Vui lòng điền các trường bắt buộc.',
            invalid_fields: 'Một số trường cần bạn chú ý.',
            invalid_email: 'Nhập địa chỉ email hợp lệ.',
            password_confirmation: 'Mật khẩu không khớp.',
            invalid: 'Hãy kiểm tra trường này.',
            too_short: 'Nội dung này quá ngắn.',
            too_long: 'Nội dung này quá dài.',
            already_used: 'Giá trị này đã được dùng.',
        },
        errors: {
            network: 'Lỗi mạng. Kiểm tra kết nối và thử lại.',
            forbidden: 'Bạn không có quyền thực hiện việc này.',
            not_found: 'Chúng tôi không tìm thấy mục đó.',
            server: 'Đã xảy ra lỗi từ phía chúng tôi. Hãy thử lại.',
            too_many_requests: 'Quá nhiều yêu cầu. Vui lòng đợi và thử lại.',
            unauthenticated: 'Đăng nhập để tiếp tục.',
            session_expired: 'Phiên của bạn đã hết hạn. Hãy đăng nhập lại.',
            invalid_credentials: 'Email hoặc mật khẩu không đúng.',
            generic: 'Đã xảy ra lỗi. Hãy thử lại.',
        },
        toast: {
            close: 'Đóng',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Các kiểu trường không tương thích',
            incompatible_fields_description:
                'Quan hệ chỉ có thể tạo giữa các kiểu trường tương thích',
        },
        dbml_toasts: {
            generate_failed_title: 'Xuất DBML không thành công',
            generate_failed_description: 'Không thể tạo DBML.',
            empty_field_names:
                'Các trường không có tên trong {{tables}} đã được loại khỏi bản xuất DBML.',
        },
        editor_sidebar: {
            tables: 'Bảng',
            refs: 'Refs',
            dependencies: 'Phụ thuộc',
            custom_types: 'Kiểu tùy chỉnh',
            conversations: 'Cuộc trò chuyện',
            conversations_unread_aria:
                '{{count}} tin nhắn chưa đọc trong hội thoại',
            visuals: 'Hình ảnh',
            activities: 'Hoạt động',
            share: 'Chia sẻ',
            tags: 'Thẻ',
            filters: 'Bộ lọc',
        },
        menu: {
            actions: {
                diagram: 'Sơ đồ',
                new: 'Mới...',
                open: 'Mở...',
                save: 'Lưu',
                import: 'Nhập cơ sở dữ liệu',
                export: 'Xuất...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'Xuất SQL',
                export_as: 'Xuất thành',
                merge: 'Hợp nhất...',
                delete_diagram: 'Xóa',
            },
            edit: {
                edit: 'Sửa',
                undo: 'Hoàn tác',
                redo: 'Làm lại',
                clear: 'Xóa',
            },
            view: {
                view: 'Xem',
                show_sidebar: 'Hiển thị thanh bên',
                hide_sidebar: 'Ẩn thanh bên',
                hide_cardinality: 'Ẩn số lượng',
                show_cardinality: 'Hiển thị số lượng',
                show_field_attributes: 'Hiển thị thuộc tính trường',
                hide_field_attributes: 'Ẩn thuộc tính trường',
                zoom_on_scroll: 'Thu phóng khi cuộn',
                show_views: 'Chế độ xem Cơ sở dữ liệu',
                theme: 'Chủ đề',
                show_dependencies: 'Hiển thị các phụ thuộc',
                hide_dependencies: 'Ẩn các phụ thuộc',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'Trợ giúp',
                docs_website: 'Tài liệu',
                join_discord: 'Tham gia Discord',
            },
        },

        delete_diagram_alert: {
            title: 'Xóa sơ đồ',
            description:
                'Không thể hoàn tác hành động này. Sơ đồ sẽ bị xóa vĩnh viễn.',
            description_online:
                'Sơ đồ này sẽ bị xóa và có thể khôi phục trong 90 ngày. Sau thời gian đó, sơ đồ sẽ bị xóa vĩnh viễn.',
            cancel: 'Hủy',
            delete: 'Xóa',
            delete_failed: 'Không thể xóa sơ đồ.',
        },

        clear_diagram_alert: {
            title: 'Xóa dữ liệu trong sơ đồ',
            description:
                'Không thể hoàn tác hành động này. Thao tác này sẽ xóa vĩnh viễn mọi dữ liệu trong sơ đồ.',
            cancel: 'Hủy',
            clear: 'Xóa',
        },

        diagram_save: {
            failed: 'Không thể lưu thay đổi của bạn.',
            duplicate_tag_name: 'Đã có một thẻ với tên này.',
            duplicate_saved_filter_name: 'Đã có bộ lọc đã lưu với tên này.',
            stale_saved_filter: 'Người khác đã thay đổi bộ lọc đã lưu này.',
            invalid_saved_filter: 'Bộ lọc đã lưu này không hợp lệ.',
        },

        diagram_access: {
            removed: {
                title: 'Đã xóa quyền truy cập',
                description: 'Bạn không còn quyền truy cập sơ đồ này.',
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
            title: 'Tự động sắp xếp sơ đồ',
            description:
                'Hành động này sẽ sắp xếp lại tất cả các bảng trong sơ đồ. Bạn có muốn tiếp tục không?',
            reorder: 'Tự động sắp xếp',
            cancel: 'Hủy',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Sao chép thất bại',
                description: 'Không hỗ trợ bảng tạm',
            },
            failed: {
                title: 'Sao chép thất bại',
                description: 'Đã xảy ra lỗi. Vui lòng thử lại.',
            },
        },

        theme: {
            system: 'Hệ thống',
            light: 'Sáng',
            dark: 'Tối',
        },

        zoom: {
            on: 'Bật',
            off: 'Tất',
        },

        last_saved: 'Đã lưu lần cuối',
        saved: 'Đã lưu',
        loading_diagram: 'Đang tải sơ đồ...',
        deselect_all: 'Bỏ chọn tất cả',
        select_all: 'Chọn tất cả',
        delete: 'Xóa',
        clear: 'Xóa',
        show_more: 'Hiển thị thêm',
        show_less: 'Hiển thị ít hơn',
        copy_to_clipboard: 'Sao chép vào bảng tạm',
        copied: 'Đã sao chép!',

        tags: {
            title: 'Thẻ',
            assign: 'Gán thẻ',
            search: 'Tìm thẻ',
            no_results: 'Không có thẻ phù hợp',
            create_tag: 'Tạo thẻ',
            open_tags_panel: 'Mở bảng thẻ',
            empty_state: {
                title: 'Không có thẻ',
                description:
                    'Thẻ gắn nhãn bảng, view, trường và quan hệ để bạn lọc sơ đồ.',
                search_description: 'Hãy thử một từ khóa khác.',
            },
            create_dialog: {
                title: 'Tạo thẻ',
                description: 'Tên thẻ phải là duy nhất trong sơ đồ.',
                cancel: 'Hủy',
                confirm_create: 'Tạo',
                confirm_create_and_assign: 'Tạo và gán',
                create_options: 'Tùy chọn tạo khác',
            },
        },
        side_panel: {
            view_all_options: 'Xem tất cả tùy chọn...',
            search_placeholder: 'Tìm kiếm...',
            tags_section: {
                title: 'Thẻ',
                add_tag: 'Thêm thẻ',
                search: 'Tìm thẻ',
                collapse: 'Thu gọn tất cả',
                clear: 'Xóa bộ lọc',
                no_results: 'Không có thẻ nào khớp với tìm kiếm.',
                empty_state: {
                    title: 'Không có thẻ',
                    description:
                        'Thẻ đánh dấu bảng, khung nhìn, trường và quan hệ để lọc sơ đồ.',
                },
                name_placeholder: 'Tên thẻ',
                save_name: 'Lưu tên thẻ',
                empty_name: 'Nhập tên thẻ.',
                name_too_long: 'Tên thẻ tối đa 255 ký tự.',
                duplicate_name: 'Đã có một thẻ với tên này.',
                actions: 'Thao tác thẻ',
                rename: 'Đổi tên thẻ',
                delete: 'Xóa thẻ',
                assignments: 'Gán',
                assignment_count_one: '1 lượt gán',
                assignment_count_other: '{{count}} lượt gán',
                unused: 'Chưa dùng',
                no_assignments: 'Không có lượt gán',
                remove_assignment: 'Gỡ gán khỏi {{name}}',
                locate: 'Định vị {{name}}',
                hidden: '{{name}} đang bị bộ lọc hiện tại ẩn.',
                groups: {
                    tables: 'Bảng',
                    views: 'Khung nhìn',
                    fields: 'Trường',
                    relationships: 'Quan hệ',
                },
                delete_dialog: {
                    title: 'Xóa thẻ',
                    description:
                        'Thẻ "{{name}}" sẽ bị xóa cùng {{count}} lượt gán. Bộ lọc dùng thẻ này có thể thay đổi. Bảng, khung nhìn, trường và quan hệ không bị xóa.',
                    confirm: 'Xóa thẻ',
                    cancel: 'Hủy',
                },
            },
            filters_section: {
                title: 'Bộ lọc',
                match_label: 'Khớp',
                match: {
                    any: 'Bất kỳ',
                    all: 'Tất cả',
                    none: 'Không',
                    any_hint: 'Ít nhất một thẻ đã chọn',
                    all_hint: 'Mọi thẻ đã chọn',
                    none_hint: 'Không có thẻ đã chọn',
                },
                summary: {
                    no_constraint: 'Không có ràng buộc thẻ',
                    selected: 'Đã chọn {{count}}',
                },
                clear: 'Xóa',
                empty: 'Sơ đồ này chưa có thẻ',
                tabs: {
                    schemas: 'Lược đồ',
                },
                areas: {
                    no_constraint: 'Không ràng buộc khu vực',
                    empty: 'Sơ đồ này không có khu vực',
                    color: 'Màu khu vực',
                },
                schemas: {
                    no_constraint: 'Không ràng buộc lược đồ',
                    empty: 'Sơ đồ này không có lược đồ',
                },
                query: {
                    empty: 'Không có điều kiện',
                    empty_state: {
                        title: 'Không có bộ lọc',
                        description: 'Thêm điều kiện hoặc nhóm để bắt đầu',
                        add_condition: 'Thêm điều kiện',
                        add_group: 'Thêm nhóm',
                    },
                    add: 'Thêm',
                    add_condition: 'Điều kiện',
                    add_group: 'Nhóm',
                    delete_all: 'Xóa tất cả',
                    delete_condition: 'Xóa điều kiện',
                    delete_group: 'Xóa nhóm',
                    remove: 'Xóa',
                    status_active: 'Điều kiện hoạt động',
                    status_incomplete: 'Điều kiện chưa đầy đủ không áp dụng',
                    collapse_group: 'Thu gọn nhóm',
                    expand_group: 'Mở rộng nhóm',
                    group_incomplete_warning:
                        'Nhóm này chứa các điều kiện chưa đầy đủ',

                    group_operator: 'Toán tử nhóm',
                    views_hidden:
                        'Chế độ xem đang bị ẩn bởi menu Xem. Bộ lọc này vẫn có thể nhắm tới chế độ xem, nhưng chúng nằm ngoài khung vẽ cho đến khi bật Chế độ xem Cơ sở dữ liệu.',
                    too_complex:
                        'Bộ lọc này quá phức tạp. Hãy đơn giản hóa trước khi áp dụng.',
                    target: {
                        label: 'Đối tượng',
                        table: 'Bảng',
                        field: 'Trường',
                        relationship: 'Quan hệ',
                        view: 'Chế độ xem',
                    },
                    property: {
                        label: 'Thuộc tính',
                        tag: 'Thẻ',
                        area: 'Vùng',
                        schema: 'Lược đồ',
                        name: 'Tên',
                    },
                    operator: {
                        label: 'Toán tử',
                        is_any_of: 'là một trong',
                        is_all_of: 'là tất cả',
                        is_none_of: 'không là bất kỳ',
                        contains: 'chứa',
                        does_not_contain: 'không chứa',
                        starts_with: 'bắt đầu bằng',
                        ends_with: 'kết thúc bằng',
                        is: 'là',
                        is_not: 'không là',
                    },
                    operator_group: {
                        and: 'VÀ',
                        or: 'HOẶC',
                    },
                    value: {
                        label: 'Giá trị',
                        tags: 'Thẻ',
                        areas: 'Vùng',
                        schemas: 'Lược đồ',
                        name_placeholder: 'Tên',
                        select: 'Chọn',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Chọn giá trị',
                        selected: 'Đã chọn {{count}}',
                        empty_options: 'Không có gì để chọn',
                    },
                },
                saved: {
                    tab_editor: 'Trình chỉnh sửa',
                    tab_saved: 'Đã lưu',
                    custom_filter: 'Bộ lọc tùy chỉnh',
                    save: 'Lưu',
                    save_as: 'Lưu thành',
                    save_menu: 'Thêm thao tác lưu',
                    saved_state: 'Đã lưu',
                    unsaved_changes: 'Thay đổi chưa lưu',
                    invalid: 'Bộ lọc không hợp lệ',
                    invalid_tooltip:
                        'Bộ lọc đã lưu này tham chiếu đến thứ không còn tồn tại.',
                    missing_reference:
                        'Điều kiện này tham chiếu đến thứ không còn tồn tại.',
                    definition_changed: 'Bộ lọc đã lưu dùng chung đã thay đổi.',
                    detached:
                        'Bộ lọc đã lưu này đã bị xóa. Hãy lưu thành bộ lọc mới.',
                    reload: 'Tải lại',
                    search_placeholder: 'Tìm bộ lọc...',
                    empty_title: 'Không có bộ lọc đã lưu',
                    empty_description: 'Lưu bộ lọc để dùng lại trên sơ đồ này.',
                    no_results: 'Không có bộ lọc đã lưu nào khớp với tìm kiếm.',
                    clear_search: 'Xóa',
                    active: 'Bộ lọc đang dùng',
                    actions: 'Thao tác cho {{name}}',
                    duplicate: 'Nhân bản',
                    delete: 'Xóa',
                    delete_title: 'Xóa bộ lọc đã lưu',
                    delete_description: 'Bộ lọc đã lưu "{{name}}" sẽ bị xóa.',
                    cancel: 'Hủy',
                    name_label: 'Tên bộ lọc',
                    name_description: 'Chọn tên cho bộ lọc đã lưu này.',
                    create_title: 'Lưu bộ lọc',
                    save_as_title: 'Lưu thành',
                    empty_name: 'Nhập tên.',
                    duplicate_name: 'Đã có bộ lọc đã lưu với tên này.',
                    name_too_long: 'Dùng tối đa 255 ký tự.',
                    unsaved_title: 'Thay đổi chưa lưu',
                    unsaved_description:
                        'Bộ lọc hiện tại có thay đổi chưa được lưu.',
                    unsaved_confirm: 'Tiếp tục',
                    unsaved_cancel: 'Hủy',
                },
            },
            tables_section: {
                tables: 'Bảng',
                add_table: 'Thêm bảng',
                add_view: 'Thêm Chế độ xem',
                filter: 'Lọc',
                collapse: 'Thu gọn tất cả',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'Trường',
                    nullable: 'Có thể NULL?',
                    primary_key: 'Khóa chính',
                    indexes: 'Chỉ mục',
                    check_constraints: 'Ràng buộc kiểm tra',
                    comments: 'Bình luận',
                    no_comments: 'Không có bình luận',
                    add_field: 'Thêm trường',
                    add_index: 'Thêm chỉ mục',
                    add_check: 'Thêm kiểm tra',
                    index_select_fields: 'Chọn trường',
                    no_types_found: 'Không tìm thấy',
                    field_name: 'Tên trường',
                    field_type: 'Loại trường',
                    field_actions: {
                        menu_title: 'Tùy chọn trường',
                        attributes: 'Thuộc tính',
                        title: 'Thuộc tính trường',
                        open_discussion: 'Mở cuộc trò chuyện',
                        unique: 'Giá trị duy nhất',
                        auto_increment: 'Tự động tăng',
                        comments: 'Bình luận',
                        no_comments: 'Không có bình luận',
                        delete_field: 'Xóa trường',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'Độ chính xác',
                        scale: 'Tỷ lệ',
                    },
                    index_actions: {
                        title: 'Thuộc tính chỉ mục',
                        name: 'Tên',
                        unique: 'Giá trị duy nhất',
                        index_type: 'Loại chỉ mục',
                        delete_index: 'Xóa chỉ mục',
                    },
                    check_constraint_actions: {
                        title: 'Ràng buộc kiểm tra',
                        expression: 'Biểu thức',
                        delete: 'Xóa ràng buộc',
                    },
                    table_actions: {
                        title: 'Hành động',
                        open_discussion: 'Mở cuộc trò chuyện',
                        change_schema: 'Thay đổi lược đồ',
                        add_field: 'Thêm trường',
                        add_index: 'Thêm chỉ mục',
                        duplicate_table: 'Nhân đôi bảng',
                        delete_table: 'Xóa bảng',
                    },
                },
                empty_state: {
                    title: 'Không có bảng',
                    description: 'Tạo một bảng để bắt đầu',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Lọc',
                clear: 'Xóa bộ lọc',
                no_results: 'Không tìm thấy tham chiếu nào phù hợp với bộ lọc.',
                collapse: 'Thu gọn tất cả',
                add_relationship: 'Thêm quan hệ',
                relationships: 'Quan hệ',
                dependencies: 'Phụ thuộc',
                relationship: {
                    relationship: 'Quan hệ',
                    primary: 'Bảng chính',
                    foreign: 'Bảng liên quan',
                    cardinality: 'Quan hệ',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Xóa',
                    switch_tables: 'Đổi Bảng',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Hành động',
                        open_discussion: 'Mở cuộc trò chuyện',
                        delete_relationship: 'Xóa',
                    },
                },
                dependency: {
                    dependency: 'Phụ thuộc',
                    table: 'Bảng',
                    dependent_table: 'Bảng xem phụ thuộc',
                    delete_dependency: 'Xóa',
                    dependency_actions: {
                        title: 'Hành động',
                        delete_dependency: 'Xóa',
                    },
                },
                empty_state: {
                    title: 'Không có quan hệ',
                    description: 'Tạo một quan hệ để bắt đầu',
                },
            },

            areas_section: {
                areas: 'Khu vực',
                add_area: 'Thêm Khu vực',
                filter: 'Lọc',
                clear: 'Xóa Bộ Lọc',
                no_results: 'Không tìm thấy khu vực nào phù hợp với bộ lọc.',

                area: {
                    area_actions: {
                        title: 'Hành động Khu vực',
                        edit_name: 'Sửa Tên',
                        delete_area: 'Xóa Khu vực',
                    },
                },
                empty_state: {
                    title: 'Không có khu vực',
                    description: 'Tạo khu vực để bắt đầu',
                },
            },

            visuals_section: {
                visuals: 'Hình ảnh',
                tabs: {
                    areas: 'Khu vực',
                    notes: 'Ghi chú',
                },
            },

            notes_section: {
                filter: 'Lọc',
                add_note: 'Thêm Ghi Chú',
                no_results: 'Không tìm thấy ghi chú',
                clear: 'Xóa Bộ Lọc',
                empty_state: {
                    title: 'Không Có Ghi Chú',
                    description:
                        'Tạo ghi chú để thêm chú thích văn bản trên canvas',
                },
                note: {
                    empty_note: 'Ghi chú trống',
                    note_actions: {
                        title: 'Hành Động Ghi Chú',
                        edit_content: 'Chỉnh Sửa Nội Dung',
                        delete_note: 'Xóa Ghi Chú',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Loại Tùy Chỉnh',
                filter: 'Lọc',
                clear: 'Xóa Bộ Lọc',
                no_results:
                    'Không tìm thấy loại tùy chỉnh nào phù hợp với bộ lọc.',
                new_type: 'Loại Mới',
                empty_state: {
                    title: 'Không có loại tùy chỉnh',
                    description:
                        'Các loại tùy chỉnh sẽ xuất hiện ở đây khi có sẵn trong cơ sở dữ liệu của bạn',
                },
                custom_type: {
                    kind: 'Loại',
                    enum_values: 'Giá Trị Enum',
                    composite_fields: 'Trường',
                    no_fields: 'Chưa định nghĩa trường',
                    no_values: 'Không có giá trị enum được định nghĩa',
                    field_name_placeholder: 'Tên trường',
                    field_type_placeholder: 'Chọn loại',
                    add_field: 'Thêm Trường',
                    no_fields_tooltip:
                        'Chưa định nghĩa trường cho loại tùy chỉnh này',
                    custom_type_actions: {
                        title: 'Hành động',
                        highlight_fields: 'Làm Nổi Bật Trường',
                        delete_custom_type: 'Xóa',
                        clear_field_highlight: 'Xóa Làm Nổi Bật',
                    },
                    delete_custom_type: 'Xóa Loại',
                },
            },
            conversations_section: {
                title: 'Cuộc trò chuyện',
                tabs_label: 'Cuộc trò chuyện',
                tabs: {
                    active: 'Đang hoạt động',
                    archives: 'Đã lưu trữ',
                },
                loading: 'Đang tải cuộc trò chuyện…',
                filter: 'Lọc',
                clear: 'Xóa bộ lọc',
                no_results_title: 'Không có kết quả',
                no_results_description:
                    'Không tìm thấy cuộc trò chuyện phù hợp với bộ lọc.',

                type_filter: {
                    trigger: 'Loại',
                    label: 'Lọc theo loại',
                    trigger_aria: 'Lọc theo loại cuộc trò chuyện',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'Thử lại',
                dismiss: 'Dismiss',
                read_only: 'Chỉ đọc',
                deleted_user: 'Người dùng đã xóa',
                unread: {
                    badge_aria: '{{count}} tin nhắn chưa đọc',
                },
                inactive: {
                    title: 'Cuộc trò chuyện unavailable',
                    description:
                        'Cuộc trò chuyện are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'Không có cuộc trò chuyện',
                    active_description: 'Tạo một cuộc trò chuyện để bắt đầu',
                    archives_title: 'No archived cuộc trò chuyện',
                    archives_description:
                        'Archived cuộc trò chuyện will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load cuộc trò chuyện',
                    load_description:
                        'Something went wrong while loading cuộc trò chuyện. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'Mở cuộc trò chuyện',
                    start: 'Bắt đầu cuộc trò chuyện',
                    pending: 'Đang bắt đầu cuộc trò chuyện…',
                    diagram_name: 'Sơ đồ',
                    open_aria: 'Mở cuộc trò chuyện cho {{name}}',
                    start_aria: 'Bắt đầu cuộc trò chuyện cho {{name}}',
                    open_tooltip: 'Mở cuộc trò chuyện cho {{name}}',
                    start_tooltip: 'Bắt đầu cuộc trò chuyện cho {{name}}',
                    pending_tooltip:
                        'Đang bắt đầu cuộc trò chuyện cho {{name}}…',
                    action_tooltip: 'Trò chuyện',
                    unavailable_description:
                        'Bạn không thể bắt đầu cuộc trò chuyện trên sơ đồ này.',
                    errors: {
                        validation:
                            'Mục tiêu này không hợp lệ cho cuộc trò chuyện.',
                        forbidden:
                            'Bạn không có quyền bắt đầu cuộc trò chuyện này.',
                        not_found: 'Mục tiêu này không còn trên sơ đồ.',
                        conflict:
                            'Không thể bắt đầu cuộc trò chuyện lúc này. Vui lòng thử lại.',
                        generic:
                            'Không thể mở cuộc trò chuyện này. Vui lòng thử lại.',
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
                    message_count: '{{count}} tin nhắn',
                    no_messages: 'Chưa có tin nhắn',
                    last_activity: 'Hoạt động gần nhất',
                    open_aria: 'Mở cuộc trò chuyện cho {{target}}',
                    focus_target_aria: 'Hiển thị {{target}} trên sơ đồ',
                    author_tooltip: 'Tin nhắn cuối của {{name}}',
                    author_missing_tooltip: 'Không có thông tin tác giả',
                    actions: {
                        menu_aria: 'Tùy chọn cuộc trò chuyện',
                        open: 'Mở',
                        delete: 'Xóa',
                    },
                    delete_dialog: {
                        title: 'Xóa cuộc trò chuyện?',
                        description:
                            'Thao tác này sẽ xóa vĩnh viễn cuộc trò chuyện và tất cả tin nhắn của nó.',
                        cancel: 'Hủy',
                        confirm: 'Xóa',
                        deleting: 'Đang xóa…',
                        errors: {
                            delete_failed:
                                'Không thể xóa cuộc trò chuyện này. Vui lòng thử lại.',
                            forbidden:
                                'Bạn không có quyền xóa cuộc trò chuyện này.',
                            not_found:
                                'Cuộc trò chuyện này không còn khả dụng.',
                        },
                    },
                },
                detail: {
                    back: 'Quay lại',
                    back_aria: 'Quay lại danh sách cuộc trò chuyện',
                    loading: 'Đang tải tin nhắn…',
                    loading_more: 'Đang tải tin nhắn cũ hơn…',
                    load_older: 'Tải tin nhắn cũ hơn',
                    new_messages_badge_one: '1 tin nhắn mới',
                    new_messages_badge_other: '{{count}} tin nhắn mới',
                    new_messages_badge_label_one: 'tin nhắn mới',
                    new_messages_badge_label_other: 'tin nhắn mới',
                    new_messages_badge_aria_one: 'Cuộn đến tin nhắn mới',
                    new_messages_badge_aria_other:
                        'Cuộn đến {{count}} tin nhắn mới',
                    empty: {
                        title: 'Không có tin nhắn',
                        description:
                            'Cuộc trò chuyện này chưa có tin nhắn nào.',
                    },
                    errors: {
                        load_title: 'Không thể tải tin nhắn',
                        load_description:
                            'Đã xảy ra lỗi khi tải tin nhắn. Vui lòng thử lại.',
                    },
                    archive_banner: {
                        title: 'Cuộc trò chuyện đã lưu trữ',
                        description:
                            'Cuộc trò chuyện này chỉ đọc. Không thể thêm, chỉnh sửa hoặc xóa tin nhắn.',
                    },
                    metadata: {
                        status_label: 'Trạng thái',
                        status_active: 'Đang hoạt động',
                        status_archived: 'Đã lưu trữ',
                        message_count_label: 'Số lượng tin nhắn',
                        message_count: '{{count}} tin nhắn',
                    },
                    message: {
                        edited: '(đã chỉnh sửa)',
                        edited_aria: 'Tin nhắn đã được chỉnh sửa',
                        day_separator: {
                            today: 'Hôm nay',
                            yesterday: 'Hôm qua',
                        },
                        actions: {
                            title: 'Thao tác tin nhắn',
                            edit: 'Chỉnh sửa',
                            delete: 'Xóa',
                        },
                        reactions: {
                            add_aria: 'Thêm phản ứng',
                            add_tooltip: 'Thêm phản ứng',
                            picker_loading: 'Đang tải bộ chọn emoji…',
                            picker_aria_label: 'Bộ chọn emoji',
                            picker_search_placeholder: 'Tìm emoji…',
                            picker_empty: 'Không tìm thấy emoji.',
                            chip_aria: 'Phản ứng {{emoji}}, {{count}}',
                            preview_and_others_one: 'và {{count}} người khác',
                            preview_and_others_other: 'và {{count}} người khác',
                            errors: {
                                generic:
                                    'Không thể cập nhật phản ứng. Vui lòng thử lại.',
                                forbidden:
                                    'Bạn không được phép phản ứng với tin nhắn này.',
                                archived:
                                    'Cuộc trò chuyện này đã được lưu trữ và phản ứng chỉ đọc.',
                                not_found: 'Tin nhắn này không còn khả dụng.',
                                invalid_emoji: 'Emoji này không hợp lệ.',
                            },
                        },
                    },
                    composer: {
                        label: 'Tin nhắn',
                        placeholder: 'Viết tin nhắn…',
                        submit: 'Gửi',
                        submitting: 'Đang gửi…',
                        form_aria_label: 'Tin nhắn hội thoại mới',
                        keyboard_hint:
                            'Nhấn Enter để gửi. Shift+Enter để xuống dòng.',
                        counter_aria_label: 'Đã dùng {{count}} / {{max}} ký tự',
                        errors: {
                            empty: 'Nhập tin nhắn để gửi.',
                            too_long:
                                'Tin nhắn không được vượt quá 2000 ký tự.',
                            create_failed:
                                'Không thể gửi tin nhắn. Vui lòng thử lại.',
                        },
                    },
                    edit: {
                        label: 'Tin nhắn',
                        form_aria_label: 'Chỉnh sửa tin nhắn hội thoại',
                        save: 'Lưu',
                        saving: 'Đang lưu…',
                        cancel: 'Hủy',
                        counter_aria_label: 'Đã dùng {{count}} / {{max}} ký tự',
                        errors: {
                            empty: 'Nhập tin nhắn để lưu.',
                            too_long:
                                'Tin nhắn không được vượt quá 2000 ký tự.',
                            update_failed:
                                'Không thể cập nhật tin nhắn. Vui lòng thử lại.',
                        },
                    },
                    delete_dialog: {
                        title: 'Xóa tin nhắn',
                        description:
                            'Bạn có chắc muốn xóa tin nhắn này? Hành động này không thể hoàn tác.',
                        cancel: 'Hủy',
                        confirm: 'Xóa',
                        deleting: 'Đang xóa…',
                        errors: {
                            delete_failed:
                                'Không thể xóa tin nhắn này. Vui lòng thử lại.',
                        },
                    },
                    mutation_errors: {
                        forbidden: 'Bạn không có quyền thay đổi tin nhắn này.',
                        archived: 'Hội thoại này đã được lưu trữ và chỉ đọc.',
                        not_found:
                            'Hội thoại hoặc tin nhắn này không còn khả dụng.',
                    },
                },

                targets: {
                    diagram: 'Sơ đồ',
                    table: 'Bảng',
                    field: 'Trường',
                    relationship: 'Quan hệ',
                    unknown: 'Cuộc trò chuyện',
                },
                target_labels: {
                    diagram: 'Sơ đồ',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Bảng đã xóa',
                    missing_field: 'Trường đã xóa',
                    missing_relationship: 'Quan hệ đã xóa',
                    unknown: 'Cuộc trò chuyện',
                },
            },
            activities_section: {
                title: 'Hoạt động',
                filter: 'Lọc',
                clear: 'Xóa bộ lọc',
                no_results:
                    'Không tìm thấy hoạt động nào khớp với bộ lọc của bạn.',
                loading: 'Đang tải hoạt động…',
                retry: 'Thử lại',
                type_filter: {
                    trigger: 'Loại',
                    label: 'Lọc theo loại',
                    trigger_aria: 'Lọc theo loại hoạt động',
                },
                types: {
                    diagram: 'Sơ đồ',
                    table: 'Bảng',
                    field: 'Trường',
                    relationship: 'Quan hệ',
                    note: 'Ghi chú',
                    area: 'Vùng',
                    dependency: 'Phụ thuộc',
                },
                you: 'Bạn',
                unknown_user: 'Ai đó',
                empty_state: {
                    title: 'Chưa có hoạt động',
                    description:
                        'Bắt đầu chỉnh sửa để xem các thay đổi gần đây.',
                },
                errors: {
                    load_failed: 'Không thể tải hoạt động.',
                },
                actions: {
                    add_tables: '{{user}} đã thêm bảng {{table}}',
                    remove_tables: '{{user}} đã xóa một bảng',
                    add_field: '{{user}} đã thêm trường {{field}}',
                    remove_field: '{{user}} đã xóa một trường',
                    update_field: '{{user}} đã cập nhật trường {{field}}',
                    add_relationships: '{{user}} đã thêm quan hệ',
                    remove_relationships: '{{user}} đã xóa quan hệ',
                    update_relationship: '{{user}} đã cập nhật quan hệ',
                    add_notes: '{{user}} đã thêm ghi chú',
                    remove_notes: '{{user}} đã xóa ghi chú',
                    add_areas: '{{user}} đã thêm vùng',
                    remove_areas: '{{user}} đã xóa vùng',
                    add_dependencies: '{{user}} đã thêm phụ thuộc',
                    remove_dependencies: '{{user}} đã xóa phụ thuộc',
                    fallback: '{{user}} đã cập nhật sơ đồ',
                },
            },
            share_section: {
                title: 'Chia sẻ',
                tabs_label: 'Tùy chọn chia sẻ',
                tabs: {
                    collaborators: 'Cộng tác viên',
                    public_link: 'Liên kết công khai',
                },
                collaborators: {
                    description:
                        'Mời cộng tác viên với quyền chỉnh sửa hoặc xem. Họ phải đã có tài khoản FoxalDB.',
                    filter: 'Lọc',
                    clear: 'Xóa bộ lọc',
                    no_results_title: 'Không có kết quả',
                    no_results_description:
                        'Không có cộng tác viên nào khớp với bộ lọc của bạn.',
                    role_filter: {
                        trigger: 'Vai trò',
                        label: 'Lọc theo vai trò',
                        trigger_aria: 'Lọc theo vai trò cộng tác viên',
                    },
                },
                public_link: {
                    title: 'Liên kết công khai',
                    description:
                        'Chia sẻ ảnh chụp chỉ đọc của sơ đồ với bất kỳ ai có liên kết.',
                    coming_soon: 'Sắp ra mắt.',
                },
                loading: 'Đang tải cộng tác viên…',
                retry: 'Thử lại',
                errors: {
                    load_failed: 'Không thể tải cộng tác viên.',
                },
                member_actions: {
                    title: 'Thao tác cộng tác viên',
                    trigger_aria: 'Thao tác cộng tác viên',
                    role: 'Vai trò',
                    remove: 'Xóa cộng tác viên',
                },
            },
        },

        toolbar: {
            zoom_in: 'Phóng to',
            zoom_out: 'Thu nhỏ',
            save: 'Lưu',
            show_all: 'Hiển thị tất cả',
            undo: 'Hoàn tác',
            redo: 'Làm lại',
            reorder_diagram: 'Tự động sắp xếp sơ đồ',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'Làm nổi bật các bảng chồng chéo',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Chọn DBMS của bạn',
                description:
                    'Chọn hệ quản trị cơ sở dữ liệu cho sơ đồ mới của bạn.',
                search_placeholder: 'Tìm hệ quản trị cơ sở dữ liệu…',
                search_no_results:
                    'Không có hệ quản trị cơ sở dữ liệu nào khớp với tìm kiếm của bạn.',
                clear_search: 'Xóa tìm kiếm',
                primary_group: 'Cơ sở dữ liệu chính',
                other_group: 'Cơ sở dữ liệu khác',
            },

            destination: {
                aria_label: 'Nơi lưu sơ đồ mới',
            },

            choose_creation_destination: {
                title: 'Lưu sơ đồ này ở đâu?',
                description:
                    'Chọn chỉ giữ trên thiết bị này hay đồng bộ với tài khoản FoxalDB của bạn.',
                device_description:
                    'Chỉ lưu trong trình duyệt này. Phù hợp bản nháp nhanh khi ngoại tuyến.',
                online_description:
                    'Lưu vào tài khoản và dùng được khi đăng nhập trên thiết bị khác.',
                remember_choice: 'Ghi nhớ lựa chọn cho lần sau',
                back: 'Quay lại',
                create: 'Tạo sơ đồ',
                save_preference_error_title: 'Chưa lưu tùy chọn',
                save_preference_error_description:
                    'Sơ đồ đã được tạo nhưng không lưu được vị trí mặc định. Bạn có thể đổi trong Cài đặt.',
            },

            choose_intent: {
                title: 'Bạn muốn làm gì?',
                description: 'Tạo sơ đồ mới cho {{database}}.',
                create_empty: 'Tạo sơ đồ trống',
                create_empty_description:
                    'Bắt đầu từ đầu bằng cách tự thêm bảng.',
                import: 'Nhập',
                import_description:
                    'Từ tệp, văn bản dán hoặc cơ sở dữ liệu của bạn.',
                back: 'Quay lại',
            },

            choose_import_method: {
                title: 'Bạn muốn nhập như thế nào?',
                description: 'Chọn nguồn cho sơ đồ {{database}} của bạn.',
                from_file: 'Tệp hoặc văn bản dán',
                from_file_description:
                    'SQL, DBML, JSON, kho lưu trữ dự án (.zip).',
                from_database: 'Cơ sở dữ liệu hiện có',
                from_database_description:
                    'Chạy truy vấn trong cơ sở dữ liệu và dán kết quả.',
                back: 'Quay lại',
            },

            import_from_database: {
                title: 'Nhập từ cơ sở dữ liệu hiện có',
                description:
                    'Dùng khi bạn không có tệp lược đồ SQL hoặc DBML. Chạy truy vấn trong cơ sở dữ liệu, rồi dán kết quả bên dưới.',
                database_edition: 'Phiên bản cơ sở dữ liệu',
                edition_regular: 'Thường',
                run_query: 'Chạy truy vấn này trong cơ sở dữ liệu',
                client_sql: 'SQL',
                paste_result: 'Dán kết quả',
                paste_result_placeholder: 'Dán kết quả truy vấn tại đây…',
                check_result: 'Kiểm tra kết quả',
                valid_result: 'Kết quả có vẻ hợp lệ.',
                invalid_result:
                    'Không thể xác thực kết quả. Kiểm tra nội dung và thử lại.',
                truncated_result:
                    'Kết quả có thể bị cắt ngắn. Điều chỉnh cài đặt SQL client và chạy lại truy vấn.',
                waiting_for_result: 'Dán kết quả truy vấn để tiếp tục.',
                unsupported_database:
                    'Không hỗ trợ trích xuất lược đồ cho loại cơ sở dữ liệu này.',
                import_failed:
                    'Không thể nhập lược đồ cơ sở dữ liệu. Kiểm tra kết quả và thử lại.',
                back: 'Quay lại',
                import: 'Nhập',
            },

            import_schema: {
                title: 'Dán lược đồ của bạn',
                textarea_label: 'Nội dung lược đồ',
                source_placeholder:
                    'Dán SQL, DBML hoặc JSON, hoặc thả tệp vào đây…',
                auto_detect_hint: 'Chúng tôi sẽ tự động phát hiện định dạng.',
                or_divider: 'HOẶC',
                choose_file: 'Chọn tệp',
                choose_file_or_project: 'Chọn tệp hoặc dự án',
                supported_formats_hint:
                    'Hỗ trợ: SQL, DBML, JSON, kho lưu trữ dự án (.zip)',
                privacy_info: {
                    link_label: 'Thêm thông tin…',
                    title: 'Quyền riêng tư và định dạng được hỗ trợ',
                    intro_import:
                        'Trước khi chọn tệp, đây là cách FoxalDB xử lý dữ liệu của bạn trong quá trình nhập.',
                    intro_merge:
                        'Trước khi chọn tệp, đây là cách FoxalDB xử lý dữ liệu của bạn khi hợp nhất. Lưu trữ dự án ở trên thiết bị của bạn; chỉ lược đồ đã chuẩn bị được gửi để so sánh.',
                    highlights: {
                        no_execution:
                            'Nhập chỉ sử dụng phân tích tĩnh — mã của bạn không bao giờ được thực thi.',
                        no_full_upload:
                            'Toàn bộ kho lưu trữ dự án không bao giờ được tải lên máy chủ.',
                        filtered_files:
                            'Chỉ giữ lại các tệp liên quan đến lược đồ; .env, vendor/, node_modules/ và tests/ bị loại trừ.',
                    },
                    simple_formats_title: 'SQL, DBML và JSON',
                    simple_formats_description:
                        'Được xử lý hoàn toàn trong trình duyệt của bạn. Kích thước tệp tối đa: {{sizeMb}} MB.',
                    project_archives_title: 'Kho lưu trữ dự án (.zip)',
                    project_archives_description:
                        'Kho lưu trữ được mở cục bộ và chỉ các tệp liên quan đến lược đồ được trích xuất. Kích thước kho lưu trữ tối đa: {{sizeMb}} MB.',
                    excluded_paths:
                        'Không bao giờ bao gồm: .env, vendor/, node_modules/, tests/ và các tệp nguồn không liên quan đến lược đồ khác.',
                    table: {
                        framework: 'Framework',
                        files: 'Tệp được phân tích',
                        processing: 'Xử lý',
                        processing_local: 'Chỉ trình duyệt',
                        processing_remote: 'Máy chủ (cần đăng nhập)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'Quay lại',
                },
                change_file_aria: 'Đổi tệp, hiện tại: {{name}}',
                selected_file: 'Tệp đã chọn: {{name}}',
                back: 'Quay lại',
                import: 'Nhập',
                mismatch: {
                    title: 'Lược đồ này trông giống {{detected}}, nhưng bạn đã chọn {{selected}}.',
                    description:
                        'Chuyển sang loại cơ sở dữ liệu được phát hiện hoặc quay lại để chọn loại khác.',
                    switch: 'Chuyển sang {{database}}',
                    go_back: 'Quay lại',
                },
                ambiguous: {
                    title: 'Chọn DBMS nguồn',
                    multiple_dbms_title: 'Phát hiện nhiều DBMS',
                    selection_help_percentages:
                        'Phần trăm cho biết chỉ số khớp phương ngữ SQL cho từng DBMS.',
                    selection_help_recommended:
                        'Ngôi sao đánh dấu DBMS được đề xuất.',
                    selection_help_aria: 'Trợ giúp về phần trăm và đề xuất',
                    confidence_explanation:
                        'Phần trăm cho biết chỉ số khớp với phương ngữ SQL được phát hiện cho từng DBMS.',
                    description:
                        'Không thể tự động xác định phương ngữ SQL. Xác nhận lược đồ này đến từ DBMS nào.',
                    choose_source: 'Chọn DBMS nguồn',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% tin cậy, tự động phát hiện)',
                    recommended_tooltip: 'DBMS được đề xuất',
                    recommended_aria: '{{database}}, DBMS được đề xuất',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'Không khớp DBMS',
                        mismatch_description:
                            'Tệp cho biết {{detected}}, nhưng bạn đã chọn {{selected}}.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description:
                            'Chọn tùy chọn sẽ được áp dụng cho lần nhập này.',
                        selection_help_percentages:
                            'Phần trăm cho biết chỉ số khớp cho từng DBMS.',
                        selection_help_recommended:
                            'Ngôi sao đánh dấu DBMS được chỉ định trong tệp.',
                        selection_help_aria: 'Trợ giúp về phần trăm và đề xuất',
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
                    dialect: 'Đã phát hiện {{database}}',
                    dbml: 'Đã phát hiện DBML',
                    metadata_json: 'Đã phát hiện siêu dữ liệu JSON',
                    diagram_json: 'Đã phát hiện JSON sơ đồ',
                    invalid_diagram_json: 'JSON sơ đồ không hợp lệ',
                    sql_ambiguous_title: 'Đã phát hiện SQL',
                    sql_ambiguous_description:
                        'Không thể tự động xác định DBMS.',
                    clickhouse_unsupported: 'Đã phát hiện SQL ClickHouse',
                    unsupported: 'Định dạng không được hỗ trợ',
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
                    analyzing_project: 'Đang phân tích kho lưu trữ dự án…',
                    detected: 'Đã phát hiện dự án {{framework}}',
                    migrations_found_one: 'Tìm thấy {{count}} migration',
                    migrations_found_other: 'Tìm thấy {{count}} migration',
                    schema_files_found_one: 'Tìm thấy {{count}} tệp schema',
                    schema_files_found_other: 'Tìm thấy {{count}} tệp schema',
                    model_snapshots_found_one:
                        'Tìm thấy {{count}} snapshot mô hình',
                    model_snapshots_found_other:
                        'Tìm thấy {{count}} snapshot mô hình',
                    sql_migrations_found_one:
                        'Tìm thấy {{count}} migration SQL',
                    sql_migrations_found_other:
                        'Tìm thấy {{count}} migration SQL',
                    migrations_button_one: 'Tìm thấy {{count}} migration',
                    migrations_button_other: 'Tìm thấy {{count}} migration',
                    schema_files_button_one: 'Tìm thấy {{count}} tệp schema',
                    schema_files_button_other: 'Tìm thấy {{count}} tệp schema',
                    model_snapshots_button_one:
                        'Tìm thấy {{count}} snapshot mô hình',
                    model_snapshots_button_other:
                        'Tìm thấy {{count}} snapshot mô hình',
                    sql_migrations_button_one: 'Tìm thấy {{count}} migration',
                    sql_migrations_button_other: 'Tìm thấy {{count}} migration',
                    multiple_projects_title:
                        'Phát hiện nhiều schema cơ sở dữ liệu',
                    multiple_projects_description:
                        'Kho lưu trữ này chứa nhiều dự án cơ sở dữ liệu được hỗ trợ. Chọn dự án cần nhập.',
                    multiple_database_groups_title:
                        'Phát hiện nhiều lược đồ cơ sở dữ liệu',
                    multiple_database_groups_description:
                        'Dự án này chứa nhiều lược đồ cơ sở dữ liệu. Chọn lược đồ để nhập.',
                    choose_database_group: 'Chọn lược đồ cơ sở dữ liệu',
                    group_recommended_aria: '{{label}} được đề xuất',
                    group_recommended_tooltip: 'Lược đồ được đề xuất',
                    choose_project: 'Chọn dự án',
                    unsupported_project: 'Kho lưu trữ dự án không được hỗ trợ',
                    unsupported_project_description:
                        'Không tìm thấy dự án cơ sở dữ liệu Laravel, Prisma, Drizzle, Rails, Entity Framework Core hoặc Django được hỗ trợ trong kho lưu trữ này.',
                    project_root: 'Gốc dự án: {{path}}',
                    sign_in_to_import_framework:
                        'Đăng nhập để nhập dự án {{framework}} khi tính năng nhập khả dụng.',
                    remote_processing_notice:
                        'Khi tính năng nhập khả dụng, chỉ các tệp liên quan đến schema sẽ được xử lý.',
                    remote_processing_scope:
                        'Toàn bộ kho lưu trữ và mã nguồn không liên quan không bao giờ được tải lên.',
                    remote_processing_security:
                        'Phân tích là tĩnh và không thực thi mã đã tải lên.',
                },
                errors: {
                    unreadable_file: 'Không thể đọc tệp đã chọn.',
                    malformed_json: 'Không thể phân tích nội dung JSON.',
                    unsupported:
                        'Định dạng này không được hỗ trợ để nhập lược đồ.',
                    diagram_json:
                        'JSON sơ đồ có thể được nhập từ tùy chọn tệp sơ đồ.',
                    clickhouse_unsupported:
                        'Nhập DDL SQL không được hỗ trợ cho ClickHouse. Hãy dùng DBML hoặc nhập từ cơ sở dữ liệu hiện có.',
                    file_too_large: 'Tệp đã chọn lớn hơn 5 MB.',
                    archive_too_large:
                        'Kho lưu trữ dự án đã chọn lớn hơn 50 MB.',
                    archive_invalid:
                        'Tệp đã chọn không phải là kho lưu trữ dự án hợp lệ.',
                    unsupported_file_extension:
                        'Chỉ hỗ trợ tệp .sql, .dbml, .json và kho lưu trữ dự án .zip.',
                    import_failed:
                        'Không thể nhập lược đồ. Kiểm tra nội dung và thử lại.',
                    invalid_diagram_json:
                        'JSON sơ đồ không hợp lệ. Kiểm tra tệp và thử lại.',
                    invalid_diagram_json_hint: 'Kiểm tra tệp và thử lại.',
                    project_import: {
                        unauthenticated: 'Đăng nhập để nhập khung dự án này.',
                        parser_unavailable:
                            'Khung dự án này hiện không thể nhập. Thử lại sau.',
                        unsafe_path:
                            'Đường dẫn tệp trong gói dự án này không được phép.',
                        duplicate_path:
                            'Gói dự án này chứa đường dẫn tệp trùng lặp.',
                        disallowed_file:
                            'Gói chứa tệp không được phép cho khung đã chọn.',
                        missing_evidence:
                            'Gói không có đủ tệp lược đồ cho khung đã chọn.',
                        bundle_too_many_files: 'Gói dự án chứa quá nhiều tệp.',
                        bundle_file_too_large:
                            'Một tệp trong gói dự án quá lớn.',
                        bundle_total_too_large:
                            'Gói dự án quá lớn trong tổng thể.',
                        parse_failed:
                            'Không thể phân tích lược đồ dự án. Kiểm tra kho lưu trữ và thử lại.',
                        network_failure:
                            'Không thể hoàn tất yêu cầu nhập dự án. Kiểm tra kết nối và thử lại.',
                        remote_failure:
                            'Dịch vụ nhập dự án trả về lỗi không mong đợi. Thử lại sau.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'Hướng dẫn SSMS',
                    title: 'Hướng dẫn',
                    step_1: 'Đi đến Tools > Options > Query Results > SQL Server.',
                    step_2: 'Nếu bạn đang sử dụng "Results to Grid," thay đổi Maximum Characters Retrieved cho Non-XML (đặt thành 9999999).',
                },
            },

            cancel: 'Hủy',
            back: 'Trở lại',
            empty_diagram: 'Cơ sở dữ liệu trống',
            continue: 'Tiếp tục',
            import: 'Nhập',
        },

        share_diagram_dialog: {
            title: 'Chia sẻ sơ đồ',
            description:
                'Mời cộng tác viên với quyền biên tập hoặc xem. Họ phải đã có tài khoản FoxalDB.',
            share_button: 'Chia sẻ',
            empty_members: 'Chưa có cộng tác viên.',
            remove: 'Xóa',
            roles: {
                owner: 'Chủ sở hữu',
                editor: 'Biên tập viên',
                viewer: 'Người xem',
            },
            add_member: {
                title: 'Thêm cộng tác viên',
                email_label: 'Email',
                email_placeholder: 'Địa chỉ email',
                add: 'Thêm',
                adding: 'Đang thêm…',
                cancel: 'Hủy',
                success: 'Đã cập nhật chia sẻ.',
                helper: 'Người đã có tài khoản FoxalDB được truy cập ngay. Nếu chưa, chúng tôi tạo lời mời cho địa chỉ email này. Vai trò đổi được từ bảng chia sẻ.',
            },
            invitations: {
                heading: 'Lời mời đang chờ',
                pending: 'Đang chờ',
                expired: 'Hết hạn',
                expires: 'Hết hạn {{date}}',
                resend: 'Gửi lại',
                resending: 'Đang gửi lại…',
                renewed: 'Đã làm mới lời mời.',
                revoke: 'Thu hồi lời mời',
                role_failed: 'Không đổi được vai trò của lời mời.',
                resend_failed: 'Không làm mới được lời mời.',
                resend_limited: 'Hãy chờ trước khi gửi lại lời mời này.',
                revoke_failed: 'Không thu hồi được lời mời.',
                load_failed: 'Không tải được lời mời.',
            },
            errors: {
                load_failed: 'Không thể tải cộng tác viên.',
                add_failed: 'Không thể thêm cộng tác viên.',
                role_failed: 'Không thể đổi vai trò của cộng tác viên.',
                remove_failed: 'Không thể xóa cộng tác viên.',
            },
        },

        diagram_invitation: {
            title: 'Lời mời sơ đồ',
            loading: 'Đang tải lời mời…',
            invited_by: 'Người mời',
            diagram: 'Sơ đồ',
            role: 'Vai trò',
            sent_to: 'Gửi tới',
            expires: 'Hết hạn',
            create_account: 'Tạo tài khoản',
            sign_in: 'Đăng nhập',
            back: 'Quay lại',
            wrong_account:
                'Lời mời này được gửi tới {{invitedEmail}}. Bạn đang đăng nhập bằng {{currentEmail}}.',
            switch_account: 'Đăng xuất và đổi tài khoản',
            accept: 'Chấp nhận lời mời',
            accepting: 'Đang chấp nhận…',
            accepted: 'Lời mời này đã được chấp nhận.',
            open_diagram: 'Mở sơ đồ',
            expired: 'Lời mời này đã hết hạn.',
            revoked: 'Lời mời này đã bị thu hồi.',
            invalid: 'Liên kết lời mời này không hợp lệ.',
            retry: 'Thử lại',
            generic_error: 'Đã xảy ra lỗi. Vui lòng thử lại.',
        },

        diagram_role: {
            owner: 'Chủ sở hữu',
            editor: 'Biên tập viên',
            viewer: 'Người xem',
        },

        editor_role: {
            view_only: 'Chỉ xem',
        },

        open_diagram_dialog: {
            title: 'Mở sơ đồ',
            description: 'Chọn một sơ đồ để mở trong danh sách bên dưới.',
            tabs: {
                device: 'Trên thiết bị này',
                online: 'Trực tuyến',
            },
            local_storage_indicator: {
                description: 'Sơ đồ này chỉ được lưu trong trình duyệt này.',
            },
            empty: {
                device: 'Không có sơ đồ trên thiết bị này.',
                online: 'Không có sơ đồ trực tuyến.',
                online_role_filter:
                    'Không có sơ đồ trực tuyến cho vai trò này.',
            },
            role_filter: {
                all: 'Tất cả vai trò',
                popover_title: 'Lọc theo vai trò',
                filter_button_aria: 'Mở bộ lọc vai trò',
                clear: 'Xóa bộ lọc',
            },
            guest_online_disabled:
                'Đăng nhập để truy cập sơ đồ trực tuyến của bạn.',
            table_columns: {
                database: 'Cơ sở dữ liệu',
                name: 'Sơ đồ',
                role: 'Vai trò',
                created_at: 'Đã tạo',
                last_modified: 'Đã sửa',
                tables_count: 'Bảng',
                actions: 'Thao tác',
            },
            cancel: 'Hủy',
            open: 'Mở',
            new_diagram: 'Sơ đồ mới',
            put_online: {
                label: 'Đưa lên trực tuyến',
                copy: 'Sao chép',
                move: 'Di chuyển',
                sign_in_required: 'Đăng nhập để đưa sơ đồ này lên trực tuyến',
            },
            errors: {
                put_online_failed: 'Không thể đưa sơ đồ lên trực tuyến.',
                duplicate_failed: 'Không thể nhân bản sơ đồ.',
                copy_to_device_failed:
                    'Không thể sao chép sơ đồ vào thiết bị này.',
            },
            diagram_actions: {
                open: 'Mở',
                duplicate: 'Nhân bản',
                copy_to_device: 'Sao chép vào thiết bị này',
                delete: 'Xóa',
            },
        },

        export_wizard: {
            filter: {
                back: 'Quay lại',
                mode: {
                    none: 'Không lọc',
                    current: 'Bộ lọc hiện tại',
                    custom: 'Bộ lọc tùy chỉnh',
                    saved: 'Bộ lọc đã lưu',
                },
                trigger: {
                    none: 'Bộ lọc xuất',
                    current: 'Bộ lọc hiện tại của trình soạn',
                    custom: 'Bộ lọc xuất tùy chỉnh',
                    saved: 'Bộ lọc đã lưu: {{name}}',
                    saved_missing: 'Bộ lọc đã lưu không khả dụng',
                },
                custom: {
                    use_draft: 'Dùng bộ lọc tùy chỉnh này',
                },
                saved: {
                    search_placeholder: 'Tìm bộ lọc…',
                    search_aria: 'Tìm bộ lọc đã lưu',
                    empty: 'Chưa có bộ lọc đã lưu.',
                    invalid: 'Bộ lọc đã lưu này không hợp lệ cho sơ đồ này.',
                },
                block: {
                    custom_inactive:
                        'Thêm điều kiện đầy đủ hoặc chọn chế độ lọc khác.',
                    current_inactive:
                        'Bộ lọc trình soạn trống. Chọn bộ lọc xuất khác.',
                    saved_missing: 'Bộ lọc đã lưu này không còn khả dụng.',
                    saved_invalid: 'Không thể áp dụng bộ lọc đã lưu này.',
                    too_complex: 'Bộ lọc này quá phức tạp để xuất.',
                    invalid_references:
                        'Bộ lọc này tham chiếu các mục thiếu trong sơ đồ.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} ràng buộc CHECK bị loại khỏi lần xuất này',
                    trigger_aria_other:
                        '{{count}} ràng buộc CHECK bị loại khỏi lần xuất này',
                },
                tooltip: {
                    title_one: '{{count}} ràng buộc CHECK bị loại',
                    title_other: '{{count}} ràng buộc CHECK bị loại',
                    excluded_field_one:
                        'Ràng buộc này dùng một trường bị bộ lọc loại.',
                    excluded_field_other:
                        'Các ràng buộc này dùng các trường bị bộ lọc loại.',
                    unverified_one:
                        'Không thể xác định chắc chắn các trường mà ràng buộc này sử dụng.',
                    unverified_other:
                        'Không thể xác định chắc chắn các trường mà các ràng buộc này sử dụng.',
                    invalid_expression_one: 'Không thể xác thực ràng buộc này.',
                    invalid_expression_other:
                        'Không thể xác thực các ràng buộc này.',
                    local_policy:
                        'Phân tích CHECK không khả dụng cho sơ đồ cục bộ khi xuất một phần bảng.',
                    service_unavailable:
                        'Dịch vụ phân tích tạm thời không khả dụng. Các ràng buộc chưa xác minh đã bị loại để phòng ngừa.',
                    unsupported_dialect:
                        'Phân tích CHECK không được hỗ trợ cho phương ngữ cơ sở dữ liệu này.',
                    resource_limit:
                        'Sơ đồ quá lớn để phân tích. Các ràng buộc chưa xác minh đã bị loại.',
                    show_details: 'Nhấp để xem chi tiết.',
                },
                popover: {
                    title_one: 'Ràng buộc CHECK bị loại ({{count}})',
                    title_other: 'Các ràng buộc CHECK bị loại ({{count}})',
                    close_aria: 'Đóng chi tiết loại trừ CHECK',
                },
                detail: {
                    excluded_field_one: 'Trường bị bộ lọc loại: {{field}}',
                    excluded_fields_other:
                        'Các trường bị bộ lọc loại: {{fields}}',
                    excluded_field_unknown:
                        'Ràng buộc này dùng các trường bị bộ lọc loại.',
                    unverified:
                        'Không thể xác định phụ thuộc của ràng buộc này.',
                    invalid_expression: 'Không thể xác thực ràng buộc này.',
                    unsupported_dialect:
                        'Phân tích CHECK không được hỗ trợ cho phương ngữ cơ sở dữ liệu này.',
                    analysis_unavailable:
                        'Không thể xác minh ràng buộc này cho lần xuất này.',
                    resource_limit:
                        'Không thể phân tích ràng buộc này vì sơ đồ vượt giới hạn phân tích.',
                },
            },
            title: 'Xuất',
            description: 'Chọn định dạng để xuất sơ đồ của bạn.',
            back: 'Quay lại',
            export: 'Xuất',
            generated_files: {
                close_preview: 'Đóng xem trước',
                close_preview_aria: 'Đóng xem trước tệp',
            },
            sql: {
                target_step: {
                    title: 'Xuất SQL',
                    description:
                        'Chọn cơ sở dữ liệu đích cho sơ đồ {{database}} của bạn.',
                    source_label: 'Cơ sở dữ liệu nguồn: {{database}}',
                    same_dialect_description: 'Xuất dưới dạng DDL {{database}}',
                    cross_dialect_description:
                        'Chuyển đổi từ {{source}} sang {{target}}',
                },
                unsupported_source: {
                    title: 'Xuất SQL không khả dụng cho {{database}}',
                    description:
                        'Xuất SQL xác định không được hỗ trợ cho loại cơ sở dữ liệu này trong FoxalDB.',
                },
                preview_step: {
                    title: 'Xem trước SQL',
                    description: 'Xem lại script {{database}} đã tạo.',
                    target_label: 'Đích: {{database}}',
                    generating: 'Đang tạo SQL {{database}}...',
                    download: 'Tải SQL',
                    error: 'Không thể tạo SQL. Vui lòng thử lại.',
                    empty: 'Không có SQL được tạo cho sơ đồ hiện tại.',
                },
            },
            sections: {
                database: 'Cơ sở dữ liệu',
                framework: 'Framework',
                portable: 'Lược đồ',
                visual: 'Hình ảnh',
            },
            targets: {
                unsupported_framework:
                    'Xuất {{framework}} không tương thích với hệ quản trị CSDL của sơ đồ',
                sql: {
                    title: 'SQL',
                    description: 'Script DDL cơ sở dữ liệu cho sơ đồ hiện tại',
                    description_generic: 'Script DDL cơ sở dữ liệu',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Tệp lược đồ DBML di động',
                    coming_soon:
                        'Xuất tệp sắp có. Xem và sao chép DBML trong bảng điều khiển bên.',
                },
                framework: {
                    coming_soon: 'Dự kiến cho giai đoạn xuất trong tương lai.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Tệp sơ đồ FoxalDB di động',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Tệp ZIP migration Laravel',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Xuất lược đồ Prisma',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Xuất Entity Framework Core',
                },
                rails: {
                    title: 'Rails',
                    description: 'Xuất lược đồ Ruby on Rails',
                },
                django: {
                    title: 'Django',
                    description: 'Xuất ứng dụng Django 6.1 tích hợp trực tiếp',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Xuất gói lược đồ Drizzle 0.45',
                },
                png: {
                    title: 'PNG',
                    description: 'Ảnh raster',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Ảnh raster',
                },
                svg: {
                    title: 'SVG',
                    description: 'Ảnh chụp SVG của sơ đồ',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Xem lại schema DBML đã tạo.',
                    generating: 'Đang tạo DBML...',
                    download: 'Tải DBML',
                    error: 'Không thể tạo DBML. Vui lòng thử lại.',
                    empty: 'Không có DBML được tạo cho sơ đồ hiện tại.',
                },
            },
            json: {
                download_step: {
                    description: 'Xuất bản sao di động của sơ đồ này.',
                    explanation:
                        'Toàn bộ sơ đồ được xuất. Nhập tệp này sẽ tạo một sơ đồ mới; sơ đồ hiện tại không bị ghi đè.',
                    filename_label: 'Tên tệp: {{filename}}',
                    download: 'Tải JSON',
                    loading: 'Đang tải xem trước JSON...',
                    empty: 'Không có bảng hoặc khung nhìn nào khớp với bộ lọc xuất hiện tại.',
                },
            },
            visual: {
                preview: {
                    title: 'Xem trước',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Không có bảng hoặc khung nhìn nào khớp với bộ lọc xuất hiện tại.',
                },
                options_step: {
                    description: 'Chọn cách xuất ảnh {{format}} này.',
                    explanation:
                        'Xuất ảnh sơ đồ đã lọc với xem trước trực tiếp.',
                    show_views: 'Hiển thị khung nhìn',
                    show_views_description:
                        'Bao gồm các khung nhìn cơ sở dữ liệu khi chúng vượt qua bộ lọc xuất.',
                    show_areas: 'Hiển thị vùng',
                    show_areas_description:
                        'Vẽ khung vùng quanh các bảng được nhóm. Ẩn vùng không di chuyển các bảng.',
                    show_notes: 'Hiển thị ghi chú',
                    show_notes_description:
                        'Bao gồm ghi chú sơ đồ trên ảnh được xuất.',

                    filename_label: 'Tên tệp: {{filename}}',
                    extent_label: 'Vùng xuất',
                    extent_diagram: 'Toàn bộ sơ đồ',
                    extent_diagram_description:
                        'Bao gồm toàn bộ sơ đồ đang hiển thị, kể cả các bảng ngoài tầm nhìn hiện tại.',
                    extent_viewport: 'Chế độ xem hiện tại',
                    extent_viewport_description:
                        'Chỉ xuất những gì đang hiển thị trên canvas.',
                    scale_label: 'Tỷ lệ',
                    scale_description:
                        'Nhân độ phân giải xuất.\n2x nhân đôi chiều rộng và chiều cao tính theo pixel.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Bao gồm họa tiết nền',
                    pattern_description: 'Thêm họa tiết lưới nhẹ vào nền.',
                    transparent: 'Nền trong suốt',
                    transparent_description: 'Xuất PNG không có màu nền đặc.',
                    svg_limitation:
                        'SVG này là ảnh chụp sơ đồ dành cho trình duyệt,\nkhông phải tệp vector chỉnh sửa đầy đủ.',
                    svg_limitation_aria: 'Giới hạn xuất SVG',
                    export: 'Xuất',
                    generating: 'Đang tạo ảnh...',
                    error: 'Không thể xuất ảnh. Vui lòng thử lại.',
                    error_canvas: 'Không tìm thấy canvas sơ đồ để xuất.',
                    error_too_large:
                        'Sơ đồ này quá lớn để xuất ở {{scale}}. Hãy giảm tỷ lệ hoặc xuất chế độ xem hiện tại.',
                    error_empty: 'Không có gì để xuất trên canvas.',
                },
            },
            prisma: {
                unsupported_database:
                    'Xuất Prisma không khả dụng cho loại cơ sở dữ liệu hiện tại.',
                version_step: {
                    title: 'Phiên bản Prisma',
                    description:
                        'Chọn phiên bản chính Prisma cho xuất schema.prisma.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Đề xuất',
                    prisma_6: 'Prisma 6',
                    continue: 'Tiếp tục',
                },
                preview_step: {
                    description: 'Xem lại schema Prisma đã tạo.',
                    generating: 'Đang tạo schema Prisma...',
                    download: 'Tải xuống schema.prisma',
                    generation_error:
                        'Không thể tạo schema Prisma. Vui lòng thử lại.',
                    empty: 'Không có schema Prisma được tạo cho sơ đồ hiện tại.',
                    limitations: 'Hạn chế',
                    errors: {
                        unsupported_database:
                            'Xuất Prisma không được hỗ trợ cho loại cơ sở dữ liệu này.',
                        empty_diagram: 'Sơ đồ không có bảng có thể xuất.',
                        invalid_primary_key:
                            'Một bảng có cấu hình khóa chính không hợp lệ.',
                        unsupported_structural_field:
                            'Khóa chính hoặc khóa ngoại dùng kiểu trường không được hỗ trợ.',
                        invalid_enum: 'Không thể xuất định nghĩa enum.',
                    },
                    notes: {
                        view_skipped:
                            'View cơ sở dữ liệu không được xuất sang schema Prisma.',
                        schema_namespace_unsupported:
                            'Schema/namespace bảng không được ánh xạ trong xuất này.',
                        unsupported_field_omitted:
                            'Một số trường không được hỗ trợ đã bị bỏ qua.',
                        unsupported_default_omitted:
                            'Một số giá trị mặc định không được hỗ trợ đã bị bỏ qua.',
                        unsupported_index_omitted:
                            'Một số chỉ mục đã bị bỏ qua.',
                        relation_skipped: 'Không thể xuất một quan hệ.',
                        relation_degraded:
                            'Một quan hệ được xuất với độ chính xác thấp hơn.',
                        composite_fk_unsupported:
                            'Khóa ngoại tổ hợp không được hỗ trợ.',
                        many_to_many_label_only:
                            'Quan hệ nhiều-nhiều không có bảng nối được xuất chỉ dưới dạng nhãn.',
                        set_null_omitted:
                            'ON DELETE SET NULL đã bị bỏ qua khi không được hỗ trợ.',
                        enum_skipped: 'Không thể xuất enum.',
                        composite_type_skipped: 'Không thể xuất kiểu tổ hợp.',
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
                    'Xuất EF Core không khả dụng với loại cơ sở dữ liệu hiện tại.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'Giới thiệu về xuất EF Core này',
                    export_info:
                        'Xuất này tạo dự án mô hình EF Core 10 (.NET 10).\nKhông bao gồm migration.\nTạo cục bộ bằng EF Core CLI từ dự án đã xuất.',
                    explanation:
                        'Xuất một dự án mô hình EF Core 10 (.NET 10). Nhà cung cấp cơ sở dữ liệu được suy ra từ sơ đồ hiện tại. Không tạo migration; bạn có thể tạo chúng cục bộ từ dự án đã xuất.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Nhà cung cấp: {{provider}}',
                    migrations_not_generated:
                        'Bản xuất này không bao gồm migration. Dùng dự án đã tạo để tạo migration cục bộ bằng CLI của EF Core.',
                    namespace: 'Không gian tên',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Không gian tên C# gốc của dự án được tạo.\nĐể trống để máy chủ chọn từ tên sơ đồ.',
                    namespace_help_aria: 'Trợ giúp namespace',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'Tên lớp DbContext.\nĐể trống để dùng AppDbContext.',
                    db_context_help_aria: 'Trợ giúp DbContext',
                    export: 'Xuất',
                    generating: 'Đang tạo dự án EF Core…',
                    error_rate_limited:
                        'Quá nhiều yêu cầu xuất. Vui lòng đợi một chút rồi thử lại.',
                    error_unexpected:
                        'Không thể xuất dự án EF Core. Vui lòng thử lại.',
                    error_semantic: 'Không thể tạo dự án EF Core.',
                    error_unauthenticated:
                        'Bạn cần đăng nhập để xuất dự án EF Core.',

                    errors: {
                        empty_diagram: 'Sơ đồ không có bảng có thể xuất.',
                    },
                },
                result_step: {
                    description: 'Xem lại dự án EF Core đã tạo.',
                    success: 'Đã tạo dự án EF Core.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Nhà cung cấp: {{provider}}',
                    generated_files: 'Tệp đã tạo ({{count}})',
                    notes: 'Ghi chú',
                    download_zip: 'Tải ZIP',
                    error_unsafe_path:
                        'Bản xuất chứa đường dẫn tệp không an toàn và không được tải xuống.',
                    error_empty_files: 'Bản xuất không chứa tệp nào.',
                },
            },
            rails: {
                unsupported_database:
                    'Xuất Rails không khả dụng với loại cơ sở dữ liệu hiện tại.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'Giới thiệu xuất Rails này',
                    export_info:
                        'Bản xuất này là đường cơ sở lược đồ hiện tại cho Rails 8.1, không phải lịch sử migration được dựng lại. Áp dụng vào ứng dụng Rails mới hoặc hiện có theo README đã tạo.',
                    explanation:
                        'Bản xuất này là đường cơ sở lược đồ hiện tại cho Rails 8.1, không phải lịch sử migration được dựng lại. Áp dụng vào ứng dụng Rails mới hoặc hiện có theo README đã tạo.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Nhà cung cấp: {{provider}}',
                    generating: 'Đang tạo gói Rails...',
                    success: 'Đã tạo gói Rails 8.1.',
                    generated_files: 'Tệp đã tạo ({{count}})',
                    notes_heading: 'Ghi chú',
                    notes: railsExportNoteMessages,
                    download_zip: 'Tải ZIP',
                    retry: 'Thử lại',
                    error_semantic: 'Không thể tạo gói Rails.',
                    error_unauthenticated:
                        'Bạn cần đăng nhập để xuất gói Rails.',
                    error_invalid_request:
                        'Không thể xuất sơ đồ. Sơ đồ có thể không hợp lệ hoặc quá lớn.',
                    error_rate_limited:
                        'Quá nhiều yêu cầu xuất. Vui lòng đợi một chút rồi thử lại.',
                    error_unexpected:
                        'Không thể xuất gói Rails. Vui lòng thử lại.',
                    error_unsafe_path:
                        'Bản xuất chứa đường dẫn tệp không an toàn nên không được tải xuống.',
                    error_empty_files: 'Bản xuất không chứa tệp nào.',
                    error_invalid_package:
                        'Gói đã tạo không hợp lệ nên không được tải xuống.',

                    errors: {
                        empty_diagram: 'Sơ đồ không có bảng có thể xuất.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Xuất Django hiện hỗ trợ PostgreSQL, MySQL, MariaDB và SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'Giới thiệu xuất Django này',
                    export_info:
                        'Bản xuất này là ứng dụng Django tích hợp trực tiếp (`foxaldb_models`). 0001_initial.py là migration ban đầu của schema hiện tại, không phải lịch sử migration Django được tái tạo. Xác thực runtime với Django 6.1.3 bao gồm SQLite, PostgreSQL, MySQL và MariaDB.',
                    explanation:
                        'Bản xuất này là ứng dụng Django tích hợp trực tiếp (`foxaldb_models`). 0001_initial.py là migration ban đầu của schema hiện tại, không phải lịch sử migration Django được tái tạo. Xác thực runtime với Django 6.1.3 bao gồm SQLite, PostgreSQL, MySQL và MariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Nhà cung cấp: {{provider}}',
                    package_type:
                        'Gói: ứng dụng Django tích hợp trực tiếp (`foxaldb_models`)',
                    generating: 'Đang tạo gói Django…',
                    success: 'Đã tạo gói Django 6.1.',
                    generated_files: 'Tệp đã tạo ({{count}})',
                    notes_heading: 'Ghi chú',
                    warnings_heading: 'Cảnh báo ({{count}})',
                    adaptations_heading_one: 'Điều chỉnh kỹ thuật',
                    adaptations_heading_other:
                        'Điều chỉnh kỹ thuật ({{count}})',
                    path_label: 'Đường dẫn: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'Tải ZIP',
                    retry: 'Thử lại',
                    error_semantic: 'Không thể tạo gói Django.',
                    error_unauthenticated:
                        'Bạn cần đăng nhập để xuất gói Django.',
                    error_invalid_request:
                        'Không thể xuất sơ đồ. Sơ đồ có thể không hợp lệ hoặc quá lớn.',
                    error_rate_limited:
                        'Quá nhiều yêu cầu xuất. Vui lòng đợi một lát rồi thử lại.',
                    error_unexpected:
                        'Xuất Django thất bại trên máy chủ. Vui lòng thử lại.',
                    error_network:
                        'Không thể kết nối tới máy chủ. Kiểm tra kết nối rồi thử lại.',
                    error_unsafe_path:
                        'Bản xuất chứa đường dẫn tệp không an toàn và không được tải xuống.',
                    error_empty_files: 'Bản xuất không bao gồm tệp nào.',
                    error_invalid_package:
                        'Gói đã tạo không hợp lệ nên không được tải xuống.',
                    errors: {
                        unsupported_database:
                            'Xuất Django không khả dụng cho loại cơ sở dữ liệu này.',
                        empty_diagram: 'Sơ đồ không có bảng có thể xuất.',
                        unsupported_structural_field:
                            'Trường khóa chính trên «{{path}}» không thể biểu diễn trong Django.',
                        mysql_catalog_collision:
                            'Catalog MySQL xung đột sau khi loại bỏ catalog cho «{{path}}».',
                        mariadb_catalog_collision:
                            'Catalog MariaDB xung đột sau khi loại bỏ catalog cho «{{path}}».',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Xuất Drizzle hiện hỗ trợ PostgreSQL, MySQL, MariaDB và SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'Giới thiệu xuất Drizzle này',
                    export_info:
                        'Bản xuất này là gói lược đồ Drizzle. schema.ts là nguồn sự thật. drizzle.config.ts không chứa thông tin đăng nhập (chỉ dialect, đường dẫn lược đồ và thư mục đầu ra). Lịch sử migration SQL không được tái tạo. Kiểm tra drizzle-kit lúc chạy bao gồm SQLite, PostgreSQL, MySQL và MariaDB.',
                    explanation:
                        'Bản xuất này là gói lược đồ Drizzle. schema.ts là nguồn sự thật. drizzle.config.ts không chứa thông tin đăng nhập (chỉ dialect, đường dẫn lược đồ và thư mục đầu ra). Lịch sử migration SQL không được tái tạo. Kiểm tra drizzle-kit lúc chạy bao gồm SQLite, PostgreSQL, MySQL và MariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Nhà cung cấp: {{provider}}',
                    package_type:
                        'Gói: lược đồ Drizzle (schema.ts + drizzle.config.ts)',
                    generating: 'Đang tạo gói Drizzle…',
                    success: 'Đã tạo gói Drizzle.',
                    generated_files: 'Tệp đã tạo ({{count}})',
                    notes_heading: 'Ghi chú',
                    warnings_heading: 'Cảnh báo ({{count}})',
                    adaptations_heading_one: 'Điều chỉnh kỹ thuật',
                    adaptations_heading_other:
                        'Điều chỉnh kỹ thuật ({{count}})',
                    path_label: 'Đường dẫn: {{path}}',
                    unknown_note:
                        'Một ghi chú xuất bổ sung đã được trả về và không thể bản địa hóa.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'Tải ZIP',
                    retry: 'Thử lại',
                    error_semantic: 'Không thể tạo gói Drizzle.',
                    error_unauthenticated:
                        'Bạn cần đăng nhập để xuất các gói Drizzle.',
                    error_invalid_request:
                        'Không thể xuất sơ đồ. Nó có thể không hợp lệ hoặc quá lớn.',
                    error_rate_limited:
                        'Quá nhiều yêu cầu xuất. Vui lòng đợi một lát rồi thử lại.',
                    error_unexpected:
                        'Xuất Drizzle thất bại trên máy chủ. Vui lòng thử lại.',
                    error_network:
                        'Không thể kết nối tới máy chủ. Kiểm tra kết nối rồi thử lại.',
                    error_unsafe_path:
                        'Bản xuất chứa đường dẫn tệp không an toàn và không được tải xuống.',
                    error_empty_files: 'Bản xuất không bao gồm tệp nào.',
                    error_invalid_package:
                        'Gói đã tạo không hợp lệ nên không được tải xuống.',
                    errors: {
                        unsupported_database:
                            'Xuất Drizzle không khả dụng cho loại cơ sở dữ liệu này.',
                        empty_diagram: 'Sơ đồ không có bảng có thể xuất.',
                        unsupported_structural_field:
                            'Trường khóa chính hoặc trường cấu trúc trên «{{path}}» không thể biểu diễn trong Drizzle.',
                        mysql_catalog_collision:
                            'Nhiều catalog MySQL chứa cùng một bảng vật lý «{{path}}» và không thể được làm phẳng an toàn thành một lược đồ Drizzle MySQL.',
                        mariadb_catalog_collision:
                            'Nhiều catalog MariaDB chứa cùng một bảng vật lý «{{path}}» và không thể được làm phẳng an toàn thành một lược đồ Drizzle MariaDB.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description: 'Chọn cách xuất các migration Laravel.',
                    explanation:
                        'Tạo file ZIP các migration Laravel từ sơ đồ hiện tại.',
                    filename_label: 'Tên tệp: {{filename}}',
                    laravel_version: 'Phiên bản Laravel',
                    version_recommended: 'Được đề xuất',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Phiên bản Legacy',
                    legacy_warning_description:
                        'Phiên bản Laravel này không còn nhận bản vá bảo mật. Cấu trúc migration được kiểm tra, nhưng việc thực thi trên phiên bản này không còn được kiểm thử tự động.',
                    include_indexes: 'Bao gồm chỉ mục bảng',
                    include_indexes_description:
                        'Xuất các định nghĩa chỉ mục tường minh.\nRàng buộc unique cấp trường luôn được bao gồm.',
                    include_foreign_keys: 'Bao gồm khóa ngoại',
                    include_foreign_keys_description:
                        'Xuất các file migration riêng cho khóa ngoại.',
                    export: 'Xuất',
                    generating: 'Đang tạo migration Laravel...',
                    error: 'Không thể xuất migration Laravel. Vui lòng thử lại.',
                    error_unauthenticated:
                        'Bạn cần đăng nhập để xuất migration Laravel.',
                    error_forbidden: 'Bạn không có quyền xuất sơ đồ này.',
                    error_not_found: 'Không tìm thấy sơ đồ này.',
                    error_empty: 'Sơ đồ này không có bảng nào có thể xuất.',
                    error_invalid:
                        'Không thể xuất sơ đồ. Hãy kiểm tra schema rồi thử lại.',
                    error_network:
                        'Không thể kết nối máy chủ. Hãy kiểm tra mạng rồi thử lại.',
                },
            },
        },

        export_dialog: {
            title: 'Xuất',
            description: 'Chọn định dạng để xuất sơ đồ của bạn.',
            schema_code_section: 'Lược đồ / Mã',
            visual_section: 'Hình ảnh',
            sql: {
                title: 'SQL',
                description: 'Script DDL cơ sở dữ liệu cho sơ đồ hiện tại',
                description_generic: 'Script DDL cơ sở dữ liệu',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'Xuất tệp sẽ có sớm. Xem và sao chép DBML trong bảng điều khiển bên.',
            },
            diagram_json: {
                title: 'Sơ đồ JSON',
                description: 'Tệp sơ đồ FoxalDB có thể di chuyển',
            },
            laravel_migrations: {
                title: 'Migration Laravel',
                description: 'Tệp ZIP migration Laravel',
            },
            png: {
                title: 'PNG',
                description: 'Ảnh raster',
            },
            jpg: {
                title: 'JPG',
                description: 'Ảnh raster',
            },
            svg: {
                title: 'SVG',
                description: 'Ảnh vector',
            },
        },

        export_sql_dialog: {
            title: 'Xuất SQL',
            description: 'Xuất sơ đồ của bạn sang {{databaseType}}',
            close: 'Đóng',
            loading: {
                text: 'AI đang tạo SQL cho {{databaseType}}...',
                description: 'Việc này có thể mất khoảng 30 giây.',
            },
            error: {
                message: 'Lỗi khi tạo SQL. Vui lòng thử lại sau.',
                description:
                    'Bạn có thể sử dụng OPENAI_TOKEN, xem hướng dẫn <0>tại đây</0>.',
            },
        },

        create_relationship_dialog: {
            title: 'Tạo quan hệ',
            primary_table: 'Bảng chính',
            primary_field: 'Khóa chính',
            referenced_table: 'Bảng tham chiếu',
            referenced_field: 'Khóa tham chiếu',
            primary_table_placeholder: 'Chọn bảng',
            primary_field_placeholder: 'Chọn trường',
            referenced_table_placeholder: 'Chọn bảng',
            referenced_field_placeholder: 'Chọn trường',
            no_tables_found: 'Không tìm thấy bảng',
            no_fields_found: 'Không tìm thấy trường',
            create: 'Tạo',
            cancel: 'Hủy',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Lược đồ này trông giống {{detected}}, nhưng sơ đồ này là {{selected}}.',
                    description:
                        'Nhập giữa các cơ sở dữ liệu khác nhau chưa được hỗ trợ.',
                    cancel: 'Hủy',
                },
                ambiguous: {
                    description:
                        'Không thể tự động xác định phương ngữ SQL. Xác nhận cách diễn giải lược đồ này cho sơ đồ {{selected}} hiện tại.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'Chọn lược đồ',
            description:
                'Nhiều lược đồ hiện đang được hiển thị. Chọn một lược đồ cho bảng mới.',
            cancel: 'Hủy',
            confirm: 'Xác nhận',
        },

        update_table_schema_dialog: {
            title: 'Thay đổi lược đồ',
            description: 'Cập nhật lược đồ bảng "{{tableName}}"',
            cancel: 'Hủy',
            confirm: 'Xác nhận',
        },

        create_table_schema_dialog: {
            title: 'Tạo lược đồ mới',
            description:
                'Chưa có lược đồ nào. Tạo lược đồ đầu tiên của bạn để tổ chức các bảng.',
            create: 'Tạo',
            cancel: 'Hủy',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Không thể mở sơ đồ này. Kiểm tra kết nối và thử lại.',
                load_local_failed:
                    'Không thể tải sơ đồ trên thiết bị này. Vui lòng thử lại.',
                load_remote_failed:
                    'Không thể tải sơ đồ trực tuyến của bạn. Vui lòng thử lại.',
                session_restore_failed:
                    'Không thể khôi phục phiên của bạn. Vui lòng thử lại.',
            },
            recovery: {
                retry: 'Thử lại',
            },
        },
        export_diagram_dialog: {
            title: 'Xuất sơ đồ',
            description: 'Chọn định dạng để xuất:',
            format_json: 'JSON',
            cancel: 'Hủy',
            export: 'Xuất',
            error: {
                title: 'Lỗi khi xuất sơ đồ',
                description: 'Có gì đó không ổn. Vui lòng thử lại.',
            },
        },

        import_diagram_dialog: {
            title: 'Khôi phục sơ đồ',
            description:
                'Tải lên tệp JSON sao lưu sơ đồ. Thao tác này tạo sơ đồ mới; không thay thế hoặc hợp nhất với sơ đồ đang mở.',
            cancel: 'Hủy',
            import: 'Khôi phục',
            error: {
                title: 'Không thể khôi phục sơ đồ',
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
            one_to_one: 'Quan hệ một-một',
            one_to_many: 'Quan hệ một-nhiều',
            many_to_one: 'Quan hệ nhiều-một',
            many_to_many: 'Quan hệ nhiều-nhiều',
        },

        canvas_context_menu: {
            new_table: 'Tạo bảng mới',
            new_view: 'Chế độ xem Mới',
            new_relationship: 'Tạo quan hệ mới',
            // TODO: Translate
            new_area: 'Khu vực mới',
            new_note: 'Ghi Chú Mới',
        },

        table_node_context_menu: {
            edit_table: 'Sửa bảng',
            duplicate_table: 'Nhân đôi bảng',
            delete_table: 'Xóa bảng',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'Di chuyển đến Khu vực',
            no_area: 'Không có Khu vực',
        },

        snap_to_grid_tooltip: 'Căn lưới (Giữ phím {{key}})',

        editing_conflict: {
            one: '{{name}} cũng đang chỉnh sửa mục này.',
            two: '{{name1}} và {{name2}} cũng đang chỉnh sửa mục này.',
            many: '{{name}} và {{count}} người khác cũng đang chỉnh sửa mục này.',
            fallback_name: 'Cộng tác viên',
            last_writer_wins:
                'Thay đổi không bị khóa. Bản chỉnh sửa được lưu sau cùng sẽ thắng.',
        },

        tool_tips: {
            double_click_to_edit: 'Nhấp đúp để chỉnh sửa',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Thiết kế, trực quan hóa và chia sẻ sơ đồ cơ sở dữ liệu của bạn.',
                support:
                    'Bắt đầu ngay trong trình duyệt, hoặc đăng nhập để lưu sơ đồ trực tuyến và cộng tác.',
                guest_note:
                    'Nếu không có tài khoản, sơ đồ vẫn nằm trong trình duyệt này.',
                online_diagram: 'Đăng nhập để mở sơ đồ trực tuyến này.',
            },
            dialog: {
                account_title: 'Tài khoản',
                login_title: 'Đăng nhập vào FoxalDB',
                register_title: 'Tạo tài khoản FoxalDB',
                account_description: 'Quản lý phiên hiện tại của bạn.',
                login_description:
                    'Đăng nhập để lưu thêm sơ đồ và đồng bộ chúng.',
                register_description: 'Tạo tài khoản để lưu thêm sơ đồ.',
                checking_session: 'Đang kiểm tra phiên...',
                continue_without_account: 'Tiếp tục không cần tài khoản',
                back: 'Quay lại',
            },
            login: {
                title: 'Đăng nhập',
                email_label: 'Email',
                password_label: 'Mật khẩu',
                submit: 'Đăng nhập',
                submitting: 'Đang đăng nhập...',
                switch_to_register: 'Đăng ký',
                forgot_password: 'Quên mật khẩu?',
                no_account: 'Chưa có tài khoản?',
            },
            password_visibility: {
                show: 'Hiện mật khẩu',
                hide: 'Ẩn mật khẩu',
            },
            register: {
                title: 'Đăng ký',
                first_name_label: 'Tên',
                last_name_label: 'Họ',
                email_label: 'Email',
                password_label: 'Mật khẩu',
                password_confirmation_label: 'Xác nhận mật khẩu',
                submit: 'Tạo tài khoản',
                submitting: 'Đang tạo tài khoản...',
                switch_to_login: 'Đăng nhập',
                already_have_account: 'Đã có tài khoản?',
                accept_terms:
                    'Tôi chấp nhận <terms>Điều khoản sử dụng</terms> và xác nhận đã đọc <privacy>Chính sách quyền riêng tư</privacy>.',
                accept_terms_required:
                    'Hãy chấp nhận Điều khoản sử dụng để tạo tài khoản.',
            },
            account: {
                signed_in_as: 'Đã đăng nhập với tư cách',
                logout: 'Đăng xuất',
                back_to_editor: 'Quay lại trình chỉnh sửa',
            },
            settings: {
                title: 'Cài đặt người dùng',
                description: 'Cập nhật thông tin cá nhân và mật khẩu của bạn.',
                change_password_heading: 'Đổi mật khẩu',
                current_password_label: 'Mật khẩu hiện tại',
                new_password_label: 'Mật khẩu mới',
                password_confirmation_label: 'Xác nhận mật khẩu mới',
                first_name_label: 'Tên',
                last_name_label: 'Họ',
                email_label: 'Địa chỉ email',
                email_change_password_hint:
                    'Nhập mật khẩu hiện tại để đổi địa chỉ email. Bạn cần xác minh địa chỉ mới.',
                email_change_success_description:
                    'Địa chỉ email đã được cập nhật. Hãy xác minh địa chỉ mới trước khi dùng các tính năng yêu cầu email đã xác minh.',
                submit: 'Lưu thay đổi',
                submitting: 'Đang lưu...',
                success_title: 'Đã cập nhật hồ sơ',
                success_description: 'Hồ sơ của bạn đã được lưu.',
                diagram_creation: {
                    heading: 'Sơ đồ mới',
                    description:
                        'Khi đã đăng nhập và tạo sơ đồ, FoxalDB có thể dùng vị trí lưu mặc định hoặc hỏi mỗi lần.',
                    ask_each_time: 'Hỏi tôi mỗi lần',
                    prefer_device: 'Mặc định: thiết bị này (trình duyệt)',
                    prefer_online:
                        'Mặc định: tài khoản FoxalDB của tôi (trực tuyến)',
                    saving: 'Đang lưu tùy chọn…',
                    reset_success_title: 'Đã cập nhật tùy chọn',
                    reset_success_description:
                        'Lần sau khi tạo sơ đồ, chúng tôi sẽ hỏi nơi lưu.',
                    save_error_title: 'Không thể lưu tùy chọn',
                    save_error_description:
                        'Không thể cập nhật tùy chọn. Thử lại.',
                },
                danger_zone: {
                    title: 'Vùng nguy hiểm',
                    description:
                        'Quyền truy cập bị tắt ngay lập tức. Dữ liệu tài khoản trực tuyến có thể được khôi phục trong 90 ngày. Sau đó, dữ liệu bị xóa vĩnh viễn.',
                    device_warning:
                        'Sơ đồ chỉ lưu trên thiết bị này không bị xóa khi bạn đóng tài khoản FoxalDB.',
                    delete_account: 'Xóa tài khoản',
                    confirm_title: 'Xóa tài khoản',
                    confirm_description:
                        'Quyền truy cập của bạn kết thúc ngay lập tức. Bạn có thể khôi phục tài khoản này và các sơ đồ trực tuyến đủ điều kiện trong 90 ngày. Sau đó, tài khoản bị xóa vĩnh viễn. Sơ đồ chỉ lưu trên thiết bị này vẫn ở trong trình duyệt này.',
                    current_password_label: 'Mật khẩu hiện tại',
                    current_password_invalid: 'Mật khẩu hiện tại không đúng.',
                    submit: 'Xóa tài khoản',
                    submitting: 'Đang xóa tài khoản...',
                    failure: 'Không thể xóa tài khoản. Hãy thử lại.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Địa chỉ này gắn với một tài khoản vừa bị xóa.',
                recoverable_until:
                    'Tài khoản này có thể được khôi phục đến {{date}}.',
                restore_action: 'Khôi phục tài khoản của tôi',
                requesting: 'Đang gửi...',
                instructions_sent:
                    'Nếu tài khoản này có thể được khôi phục, chúng tôi đã gửi hướng dẫn đến địa chỉ email này.',
                unavailable: 'Không thể dùng địa chỉ này để tạo tài khoản.',
                request_error:
                    'Không thể gửi hướng dẫn khôi phục. Hãy thử lại.',
                page_title: 'FoxalDB — Khôi phục tài khoản',
                confirm_title: 'Khôi phục tài khoản của bạn',
                confirm_description:
                    'Việc khôi phục kích hoạt lại tài khoản và lấy lại các sơ đồ trực tuyến đủ điều kiện. Sau đó bạn vẫn cần đăng nhập.',
                restoring: 'Đang khôi phục...',
                restored_title: 'Tài khoản của bạn đã được khôi phục.',
                restored_description:
                    'Đăng nhập bằng mật khẩu hiện có để tiếp tục.',
                sign_in: 'Đăng nhập',
                invalid_title:
                    'Liên kết khôi phục này không hợp lệ hoặc đã hết hạn.',
                invalid_description:
                    'Hãy yêu cầu email khôi phục mới từ trang đăng ký.',
            },
            nav: {
                sign_in: 'Đăng nhập',
                logout: 'Đăng xuất',
                loading: '...',
                user_menu: 'Tài khoản',
                settings: 'Cài đặt',
                change_language: 'Ngôn ngữ',
            },
            pages: {
                login_title: 'FoxalDB — Đăng nhập',
                register_title: 'FoxalDB — Đăng ký',
                checking_session: 'Đang kiểm tra phiên…',
            },
            verify: {
                page_title: 'FoxalDB — Xác minh email',
                title: 'Xác minh email của bạn',
                description:
                    'Xác nhận địa chỉ email trước khi dùng các tính năng trực tuyến của FoxalDB. Bạn vẫn đăng nhập để gửi lại thư hoặc đăng xuất.',
                email_label: 'Email',
                resend: 'Gửi lại email',
                sending: 'Đang gửi…',
                sent: 'Đã gửi email xác minh.',
                resend_failure: 'Không gửi được email xác minh. Hãy thử lại.',
                cooldown: 'Bạn có thể gửi lại sau {{seconds}} giây.',
                verified_title: 'Đã xác minh email',
                verified_description:
                    'Email của bạn đã được xác minh. Bạn có thể dùng các tính năng trực tuyến của FoxalDB.',
                verified_continue: 'Tiếp tục',
                invalid_title: 'Liên kết xác minh không hợp lệ',
                invalid_description:
                    'Liên kết này không hợp lệ hoặc đã hết hạn. Hãy yêu cầu email mới nếu bạn vẫn đăng nhập.',
                sign_in: 'Đăng nhập',
                logout: 'Đăng xuất',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Quên mật khẩu',
                    title: 'Quên mật khẩu?',
                    description:
                        'Nhập email tài khoản FoxalDB. Nếu tài khoản tồn tại, chúng tôi sẽ gửi liên kết đặt lại.',
                    email_label: 'Email',
                    send: 'Gửi liên kết',
                    sending: 'Đang gửi…',
                    sent: 'Nếu có tài khoản cho email này, liên kết đặt lại đã được gửi.',
                    back_to_sign_in: 'Quay lại đăng nhập',
                },
                reset: {
                    page_title: 'FoxalDB — Đặt lại mật khẩu',
                    title: 'Đặt lại mật khẩu',
                    email_label: 'Email',
                    password_label: 'Mật khẩu mới',
                    password_confirmation_label: 'Xác nhận mật khẩu mới',
                    submit: 'Đặt lại mật khẩu',
                    submitting: 'Đang đặt lại…',
                    success_title: 'Đã cập nhật mật khẩu',
                    success_description:
                        'Mật khẩu đã được đặt lại. Đăng nhập bằng mật khẩu mới.',
                    invalid_title: 'Liên kết không hợp lệ',
                    invalid_description:
                        'Liên kết đặt lại không hợp lệ hoặc đã hết hạn. Yêu cầu liên kết mới để tiếp tục.',
                    sign_in: 'Đăng nhập',
                },
                errors: {
                    rate_limit: 'Quá nhiều yêu cầu. Vui lòng đợi và thử lại.',
                    server: 'Không thể hoàn tất yêu cầu. Thử lại.',
                },
            },
            errors: {
                first_name_required: 'Tên là bắt buộc.',
                last_name_required: 'Họ là bắt buộc.',
                generic: 'Đã xảy ra lỗi.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Kiểu tham chiếu',
                inline: 'Ref inline',
                standard: 'Ref chuẩn',
                show_inline: 'Hiển thị ref inline',
                show_standard: 'Hiển thị ref chuẩn',
                hint: 'Chọn cách viết quan hệ trong DBML được xuất.',
            },
        },

        merge_wizard: {
            title: 'Hợp nhất',
            description: 'Nguồn để so sánh',
            source_label: 'Nguồn',
            source_hint: 'Định dạng được nhận diện tự động.',
            choose_file: 'Nhập một tệp',
            change_file_aria: 'Tệp đã chọn: {{name}}. Chọn tệp khác.',
            analyzing: 'Đang nhận diện nguồn…',
            detection: {
                unsupported_description:
                    'Định dạng này không được hỗ trợ để hợp nhất.',
            },
            compare: 'So sánh',
            comparing: 'Đang so sánh…',
            cancel: 'Hủy',
            applying: 'Đang áp dụng…',
            applied: 'Đã áp dụng hợp nhất',
            unavailable: 'Hợp nhất chỉ dùng cho sơ đồ đã lưu.',
            include_deletions: {
                label: 'Đề xuất xóa',
                description:
                    'Đề xuất gỡ khỏi sơ đồ các phần tử không có trong nguồn được so sánh.',
                warning:
                    'Nguồn không đầy đủ có thể đề xuất xóa các phần tử mà nó không chứa.',
                warning_info_aria: 'Thông tin về xóa với nguồn không đầy đủ',
            },
            errors: {
                unable_to_detect: 'Không nhận ra nguồn này.',
                unsupported_source: 'Nguồn này không được hỗ trợ.',
                unsupported_file_extension: 'Loại tệp này không được hỗ trợ.',
                malformed_source: 'Không đọc được nguồn này.',
                invalid_diagram_json:
                    'JSON sơ đồ không hợp lệ. Kiểm tra tệp và thử lại.',
                malformed_archive: 'Không đọc được kho lưu trữ này.',
                unreadable_file: 'Không đọc được tệp đã chọn.',
                file_too_large: 'Tệp này quá lớn.',
                malformed_diagram: 'Không so sánh được nguồn này.',
                database_type_mismatch:
                    'Nguồn này không khớp cơ sở dữ liệu của sơ đồ.',
                payload_too_large: 'Bản so sánh quá lớn.',
                analysis_failed: 'So sánh thất bại.',
                rate_limit: 'Quá nhiều lần so sánh. Hãy thử lại sau ít phút.',
                unauthenticated: 'Đăng nhập để so sánh.',
                forbidden: 'Bạn không thể so sánh sơ đồ này.',
                unexpected: 'So sánh thất bại.',
                autosave_failed: 'Không thể lưu sơ đồ trước khi so sánh.',
                stale_comparison: 'Sơ đồ đã thay đổi. Hãy so sánh lại.',
                incomplete_selection: 'Bản so sánh này đã cũ. Hãy so sánh lại.',
                project_unreadable: 'Không đọc được dự án này.',
                invalid_resolution: 'Chọn một tùy chọn hợp lệ để tiếp tục.',
            },
            apply_errors: {
                malformed_diagram: 'Không thể áp dụng hợp nhất.',
                database_type_mismatch:
                    'Nguồn này không khớp với cơ sở dữ liệu của sơ đồ.',
                payload_too_large: 'Bản hợp nhất quá lớn.',
                unsupported_source: 'Nguồn này không được hỗ trợ.',
                analysis_failed: 'Hợp nhất thất bại.',
                rate_limit: 'Quá nhiều lần hợp nhất. Hãy thử lại sau giây lát.',
                unauthenticated: 'Đăng nhập để hợp nhất.',
                forbidden: 'Bạn không thể hợp nhất sơ đồ này.',
                unexpected: 'Hợp nhất thất bại.',
            },
            preview: {
                canvas_aria: 'Xem trước sơ đồ gộp lược đồ',
            },
            result: {
                summary: 'Xem lại các thay đổi trước khi hợp nhất.',
                change_legend_aria: 'Giải thích biểu tượng thay đổi',
                change_legend_title: 'Chú giải',
                operation_detail_aria: 'Chi tiết thay đổi',
                changes: 'Thay đổi',
                preview: 'Xem trước',
                no_differences: 'Không có khác biệt',
                done: 'Hoàn tất',
                views_not_compared:
                    'Định dạng nguồn này không so sánh khung nhìn một cách đáng tin cậy.',
                analysis_error: 'Không thể xem lại phép so sánh này.',
                empty_section: 'Không có thay đổi',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} thuộc tính đã thay đổi',
                properties_changed_other: '{{count}} thuộc tính đã thay đổi',
                merge_one: 'Hợp nhất {{count}} thay đổi',
                merge_other: 'Hợp nhất {{count}} thay đổi',
                select_change: 'Chọn thay đổi: {{description}}',
                select_all_section: 'Chọn mọi thay đổi của {{section}}',
                attribute_changed: '{{attribute}} đã thay đổi',
                empty_value: 'không có',
                sections: {
                    table: 'Bảng',
                    field: 'Trường',
                    relationship: 'Quan hệ',
                    index: 'Chỉ mục',
                    check: 'Ràng buộc CHECK',
                    view: 'Khung nhìn',
                },
                merge_disabled_empty: 'Chọn ít nhất một thay đổi để hợp nhất.',
                merge_disabled_conflict:
                    'Hãy giải quyết xung đột đã chọn trước khi hợp nhất.',
                merge_disabled_conflicts_one:
                    'Cần giải quyết {{count}} xung đột trước khi hợp nhất.',
                merge_disabled_conflicts_other:
                    'Cần giải quyết {{count}} xung đột trước khi hợp nhất.',
                section_conflict: 'Danh mục này có xung đột cần giải quyết.',
                pk_confirm_title: 'Xác nhận thay đổi khóa chính',
                pk_confirm_description:
                    'Lần hợp nhất này thu hẹp khóa chính tổng hợp và có thể đổi quy tắc duy nhất của bảng.',
                pk_confirm_tables: 'Các bảng bị ảnh hưởng: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'Ràng buộc CHECK hiện có được giữ vì xóa đang tắt. Chỉ chọn phần thêm này nếu nó độc lập.',
                    ambiguous_index_replacement:
                        'Chỉ mục hiện có được giữ vì xóa đang tắt. Chỉ chọn phần thêm này nếu nó độc lập.',
                    invalid_check:
                        'Biểu thức CHECK này không hợp lệ và không thể áp dụng.',
                    unresolved_check:
                        'Không xác định được các cột mà ràng buộc này dùng.',
                    check_resource_limit:
                        'Biểu thức CHECK này quá lớn để phân tích và không thể áp dụng.',
                    surviving_check_requires_deletion:
                        'Thay đổi này cần xóa một ràng buộc CHECK.',
                    surviving_check_blocks_field_change:
                        'Thay đổi này bị chặn vì không thể xóa ràng buộc CHECK còn lại.',
                    unresolved_check_requires_deletion:
                        'Thay đổi này cần xóa một ràng buộc CHECK chưa phân giải.',
                    unresolved_check_blocks_field_change:
                        'Thay đổi này bị chặn vì không chứng minh được ràng buộc CHECK chưa phân giải là tương thích.',
                    unresolved_check_conflicts_with_field_change:
                        'Thao tác này không tương thích với một thay đổi đã chọn khác.',
                    mutual_field_check:
                        'Các kiểm tra trường mới này phụ thuộc lẫn nhau và phải chọn cả hai.',
                    blocked_prerequisite:
                        'Thay đổi này phụ thuộc vào một thao tác bị chặn.',
                    composite_primary_key_reduction:
                        'Thay đổi này thu hẹp khóa chính tổng hợp.',
                    composite_primary_key_change:
                        'Thay đổi này sửa khóa chính tổng hợp.',
                    active_conflict:
                        'Thao tác này không tương thích với một thay đổi đã chọn khác.',
                    blocked: 'Không thể áp dụng thao tác này.',
                },
                change: {
                    add: 'Thêm',
                    modify: 'Sửa',
                    rename: 'Đổi tên',
                    delete: 'Xóa',
                },
                action_description: {
                    add: 'Thêm {{label}}',
                    modify: 'Sửa {{label}}',
                    rename: 'Đổi tên {{from}} thành {{to}}',
                    delete: 'Xóa {{label}}',
                },
                entity: {
                    table: 'Bảng {{name}}',
                    view: 'Khung nhìn {{name}}',
                },
                cardinality: {
                    one: 'một',
                    many: 'nhiều',
                },
                attributes: {
                    type: 'Kiểu',
                    nullable: 'Cho phép null',
                    primaryKey: 'Khóa chính',
                    unique: 'Duy nhất',
                    increment: 'Tự tăng',
                    isArray: 'Mảng',
                    length: 'Độ dài',
                    precision: 'Độ chính xác',
                    scale: 'Tỷ lệ',
                    default: 'Giá trị mặc định',
                    comment: 'Chú thích',
                    check: 'Ràng buộc kiểm tra',
                    collation: 'Đối chiếu',
                    name: 'Tên',
                    onDelete: 'Khi xóa',
                    onUpdate: 'Khi cập nhật',
                    sourceCardinality: 'Bản số nguồn',
                    targetCardinality: 'Bản số đích',
                    materialized: 'Được vật chất hóa',
                    indexes: 'Chỉ mục đã thay đổi',
                    checks: 'Ràng buộc kiểm tra đã thay đổi',
                    dependencies: 'Phụ thuộc đã thay đổi',
                    sourceFields: 'Trường nguồn đã thay đổi',
                    targetFields: 'Trường đích đã thay đổi',
                },
            },
        },

        legal: {
            nav: {
                label: 'Thông tin pháp lý',
                legal: 'Thông báo pháp lý',
                privacy: 'Chính sách quyền riêng tư',
                terms: 'Điều khoản sử dụng',
                source: 'Mã nguồn',
                home: 'Trang chủ',
            },
            last_updated: 'Cập nhật lần cuối: {{date}}',
            pages: {
                legal_title: 'FoxalDB thông báo pháp lý',
                privacy_title: 'FoxalDB chính sách quyền riêng tư',
                terms_title: 'FoxalDB điều khoản sử dụng',
            },
        },

        language_select: {
            change_language: 'Ngôn ngữ',
        },

        on: 'Bật',
        off: 'Tắt',
    },
};

export const viMetadata: LanguageMetadata = {
    name: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    code: 'vi',
    countryCode: 'vn',
};
