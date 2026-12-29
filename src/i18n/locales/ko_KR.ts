import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/ko_KR';
import { djangoExportNoteMessages } from '../django-export-notes/ko_KR';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/ko_KR';

export const ko_KR: LanguageTranslation = {
    translation: {
        validation: {
            required: '필수',
            required_fields: '필수 항목을 입력해 주세요.',
            invalid_fields: '확인이 필요한 항목이 있습니다.',
            invalid_email: '유효한 이메일 주소를 입력하세요.',
            password_confirmation: '비밀번호가 일치하지 않습니다.',
            invalid: '이 항목을 확인해 주세요.',
            too_short: '너무 짧습니다.',
            too_long: '너무 깁니다.',
            already_used: '이미 사용 중입니다.',
        },
        errors: {
            network: '네트워크 문제입니다. 연결을 확인한 뒤 다시 시도하세요.',
            forbidden: '이 작업을 할 권한이 없습니다.',
            not_found: '찾을 수 없습니다.',
            server: '서버에서 문제가 발생했습니다. 다시 시도하세요.',
            too_many_requests: '요청이 너무 많습니다. 잠시 후 다시 시도하세요.',
            unauthenticated: '계속하려면 로그인하세요.',
            session_expired: '세션이 만료되었습니다. 다시 로그인하세요.',
            invalid_credentials: '이메일 또는 비밀번호가 올바르지 않습니다.',
            generic: '문제가 발생했습니다. 다시 시도하세요.',
        },
        toast: {
            close: '닫기',
        },
        canvas_toasts: {
            incompatible_fields_title: '필드 형식이 호환되지 않습니다',
            incompatible_fields_description:
                '관계는 호환되는 필드 형식 사이에만 만들 수 있습니다',
        },
        dbml_toasts: {
            generate_failed_title: 'DBML 내보내기에 실패했습니다',
            generate_failed_description: 'DBML을 생성할 수 없습니다.',
            empty_field_names:
                '{{tables}}의 이름 없는 필드는 DBML 내보내기에서 제외되었습니다.',
        },
        editor_sidebar: {
            tables: '테이블',
            refs: 'Refs',
            dependencies: '종속성',
            custom_types: '사용자 지정 타입',
            conversations: '대화',
            conversations_unread_aria: '대화의 읽지 않은 메시지 {{count}}개',
            visuals: '시각화',
            activities: '활동',
            share: '공유',
            tags: '태그',
            filters: '필터',
        },
        menu: {
            actions: {
                diagram: '다이어그램',
                new: '새로 만들기...',
                open: '열기...',
                save: '저장',
                import: '데이터베이스 가져오기',
                export: '내보내기...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'SQL로 저장',
                export_as: '다른 형식으로 저장',
                merge: '병합...',
                delete_diagram: '삭제',
            },
            edit: {
                edit: '편집',
                undo: '실행 취소',
                redo: '다시 실행',
                clear: '모두 지우기',
            },
            view: {
                view: '보기',
                show_sidebar: '사이드바 보이기',
                hide_sidebar: '사이드바 숨기기',
                hide_cardinality: '카디널리티 숨기기',
                show_cardinality: '카디널리티 보이기',
                hide_field_attributes: '필드 속성 숨기기',
                show_field_attributes: '필드 속성 보이기',
                zoom_on_scroll: '스크롤 시 확대',
                show_views: '데이터베이스 뷰',
                theme: '테마',
                show_dependencies: '종속성 보이기',
                hide_dependencies: '종속성 숨기기',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: '도움말',
                docs_website: '선적 서류 비치',
                join_discord: 'Discord 가입',
            },
        },

        delete_diagram_alert: {
            title: '다이어그램 삭제',
            description:
                '이 작업은 되돌릴 수 없습니다. 다이어그램이 영구적으로 삭제됩니다.',
            description_online:
                '이 다이어그램은 삭제되며 90일 동안 복구할 수 있습니다. 그 이후에는 영구적으로 삭제됩니다.',
            cancel: '취소',
            delete: '삭제',
            delete_failed: '다이어그램을 삭제할 수 없습니다.',
        },

        clear_diagram_alert: {
            title: '다이어그램 지우기',
            description:
                '이 작업은 되돌릴 수 없으며 다이어그램의 모든 데이터가 지워집니다.',
            cancel: '취소',
            clear: '지우기',
        },

        diagram_save: {
            failed: '변경 사항을 저장할 수 없습니다.',
            duplicate_tag_name: '같은 이름의 태그가 이미 있습니다.',
            duplicate_saved_filter_name:
                '같은 이름의 저장된 필터가 이미 있습니다.',
            stale_saved_filter: '다른 사람이 이 저장된 필터를 변경했습니다.',
            invalid_saved_filter: '이 저장된 필터는 잘못되었습니다.',
        },

        diagram_access: {
            removed: {
                title: '액세스가 제거됨',
                description: '이 다이어그램에 더 이상 액세스할 수 없습니다.',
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
            title: '다이어그램 자동 정렬',
            description:
                '이 작업은 모든 다이어그램이 재정렬됩니다. 계속하시겠습니까?',
            reorder: '자동 정렬',
            cancel: '취소',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: '복사 실패',
                description: '클립보드가 지원되지 않습니다"',
            },
            failed: {
                title: '복사 실패',
                description: '문제가 발생했습니다. 다시 시도해주세요.',
            },
        },

        theme: {
            system: '시스템 설정에 따름',
            light: '밝게',
            dark: '어둡게',
        },

        zoom: {
            on: '활성화',
            off: '비활성화',
        },

        last_saved: '최근 저장일시: ',
        saved: '저장됨',
        loading_diagram: '다이어그램 로딩중...',
        deselect_all: '모두 선택 해제',
        select_all: '모두 선택',
        delete: '삭제',
        clear: '지우기',
        show_more: '더 보기',
        show_less: '간략히',
        copy_to_clipboard: '클립보드에 복사',
        copied: '복사됨!',

        tags: {
            title: '태그',
            assign: '태그 지정',
            search: '태그 검색',
            no_results: '일치하는 태그 없음',
            create_tag: '태그 만들기',
            open_tags_panel: '태그 패널 열기',
            empty_state: {
                title: '태그 없음',
                description:
                    '태그는 테이블, 뷰, 필드, 관계에 레이블을 붙여 다이어그램을 필터링할 수 있게 합니다.',
                search_description: '다른 검색어를 시도해 보세요.',
            },
            create_dialog: {
                title: '태그 만들기',
                description: '태그 이름은 다이어그램에서 고유해야 합니다.',
                cancel: '취소',
                confirm_create: '만들기',
                confirm_create_and_assign: '만들고 지정',
                create_options: '추가 만들기 옵션',
            },
        },
        side_panel: {
            view_all_options: '전체 옵션 보기...',
            search_placeholder: '검색...',
            tags_section: {
                title: '태그',
                add_tag: '태그 추가',
                search: '태그 검색',
                collapse: '모두 접기',
                clear: '필터 지우기',
                no_results: '검색과 일치하는 태그가 없습니다.',
                empty_state: {
                    title: '태그 없음',
                    description:
                        '태그는 테이블, 뷰, 필드, 관계에 붙여 다이어그램을 필터링하는 데 사용합니다.',
                },
                name_placeholder: '태그 이름',
                save_name: '태그 이름 저장',
                empty_name: '태그 이름을 입력하세요.',
                name_too_long: '태그 이름은 최대 255자까지 가능합니다.',
                duplicate_name: '같은 이름의 태그가 이미 있습니다.',
                actions: '태그 작업',
                rename: '태그 이름 바꾸기',
                delete: '태그 삭제',
                assignments: '지정',
                assignment_count_one: '지정 1개',
                assignment_count_other: '지정 {{count}}개',
                unused: '사용 안 함',
                no_assignments: '지정 없음',
                remove_assignment: '{{name}} 지정 제거',
                locate: '{{name}} 찾아가기',
                hidden: '{{name}}은(는) 현재 필터에 가려져 있습니다.',
                groups: {
                    tables: '테이블',
                    views: '뷰',
                    fields: '필드',
                    relationships: '관계',
                },
                delete_dialog: {
                    title: '태그 삭제',
                    description:
                        '태그 "{{name}}"과(와) 지정 {{count}}개가 삭제됩니다. 이 태그를 쓰는 필터는 바뀔 수 있습니다. 테이블, 뷰, 필드, 관계 자체는 삭제되지 않습니다.',
                    confirm: '태그 삭제',
                    cancel: '취소',
                },
            },
            filters_section: {
                title: '필터',
                match_label: '일치',
                match: {
                    any: '하나 이상',
                    all: '모두',
                    none: '없음',
                    any_hint: '선택한 태그 중 하나 이상',
                    all_hint: '선택한 모든 태그',
                    none_hint: '선택한 태그가 없음',
                },
                summary: {
                    no_constraint: '태그 조건 없음',
                    selected: '{{count}}개 선택',
                },
                clear: '지우기',
                empty: '이 다이어그램에 태그가 없습니다',
                tabs: {
                    schemas: '스키마',
                },
                areas: {
                    no_constraint: '영역 제약 없음',
                    empty: '이 다이어그램에 영역이 없습니다',
                    color: '영역 색',
                },
                schemas: {
                    no_constraint: '스키마 제약 없음',
                    empty: '이 다이어그램에 스키마가 없습니다',
                },
                query: {
                    empty: '조건 없음',
                    empty_state: {
                        title: '필터 없음',
                        description: '시작하려면 조건 또는 그룹을 추가하세요',
                        add_condition: '조건 추가',
                        add_group: '그룹 추가',
                    },
                    add: '추가',
                    add_condition: '조건',
                    add_group: '그룹',
                    delete_all: '모두 삭제',
                    delete_condition: '조건 삭제',
                    delete_group: '그룹 삭제',
                    remove: '제거',
                    status_active: '활성 조건',
                    status_incomplete: '불완전한 조건 미적용',
                    collapse_group: '그룹 접기',
                    expand_group: '그룹 펼치기',
                    group_incomplete_warning:
                        '이 그룹에 불완전한 조건이 있습니다',

                    group_operator: '그룹 연산자',
                    views_hidden:
                        '뷰는 보기 메뉴에서 숨겨져 있습니다. 이 필터는 뷰를 조건으로 쓸 수 있지만, 데이터베이스 뷰를 켜기 전에는 캔버스에 나오지 않습니다.',
                    too_complex:
                        '이 필터는 너무 복잡합니다. 적용하기 전에 단순하게 만드세요.',
                    target: {
                        label: '대상',
                        table: '테이블',
                        field: '필드',
                        relationship: '관계',
                        view: '뷰',
                    },
                    property: {
                        label: '속성',
                        tag: '태그',
                        area: '영역',
                        schema: '스키마',
                        name: '이름',
                    },
                    operator: {
                        label: '연산자',
                        is_any_of: '다음 중 하나',
                        is_all_of: '다음을 모두',
                        is_none_of: '다음이 아님',
                        contains: '포함',
                        does_not_contain: '포함하지 않음',
                        starts_with: '다음으로 시작',
                        ends_with: '다음으로 끝남',
                        is: '같음',
                        is_not: '같지 않음',
                    },
                    operator_group: {
                        and: '그리고',
                        or: '또는',
                    },
                    value: {
                        label: '값',
                        tags: '태그',
                        areas: '영역',
                        schemas: '스키마',
                        name_placeholder: '이름',
                        select: '선택',
                        summary_more: '{{name}} +{{count}}',
                        none: '값 선택',
                        selected: '{{count}}개 선택됨',
                        empty_options: '선택할 항목이 없습니다',
                    },
                },
                saved: {
                    tab_editor: '편집기',
                    tab_saved: '저장됨',
                    custom_filter: '사용자 지정 필터',
                    save: '저장',
                    save_as: '다른 이름으로 저장',
                    save_menu: '추가 저장 작업',
                    saved_state: '저장됨',
                    unsaved_changes: '저장되지 않은 변경',
                    invalid: '잘못된 필터',
                    invalid_tooltip:
                        '이 저장된 필터는 더 이상 없는 항목을 참조합니다.',
                    missing_reference:
                        '이 조건은 더 이상 없는 항목을 참조합니다.',
                    definition_changed: '공유된 저장 필터가 변경되었습니다.',
                    detached:
                        '이 저장된 필터는 삭제되었습니다. 새 필터로 저장할 수 있습니다.',
                    reload: '다시 불러오기',
                    search_placeholder: '필터 검색...',
                    empty_title: '저장된 필터 없음',
                    empty_description:
                        '필터를 저장하면 이 다이어그램에서 다시 사용할 수 있습니다.',
                    no_results: '검색과 일치하는 저장된 필터가 없습니다.',
                    clear_search: '지우기',
                    active: '활성 필터',
                    actions: '{{name}} 작업',
                    duplicate: '복제',
                    delete: '삭제',
                    delete_title: '저장된 필터 삭제',
                    delete_description:
                        '저장된 필터 "{{name}}"이(가) 삭제됩니다.',
                    cancel: '취소',
                    name_label: '필터 이름',
                    name_description: '이 저장된 필터의 이름을 입력하세요.',
                    create_title: '필터 저장',
                    save_as_title: '다른 이름으로 저장',
                    empty_name: '이름을 입력하세요.',
                    duplicate_name: '같은 이름의 저장된 필터가 이미 있습니다.',
                    name_too_long: '255자 이하로 입력하세요.',
                    unsaved_title: '저장되지 않은 변경',
                    unsaved_description:
                        '현재 필터에 저장되지 않은 변경이 있습니다.',
                    unsaved_confirm: '계속',
                    unsaved_cancel: '취소',
                },
            },
            tables_section: {
                tables: '테이블',
                add_table: '테이블 추가',
                add_view: '뷰 추가',
                filter: '필터',
                collapse: '모두 접기',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: '필드',
                    nullable: 'null 여부',
                    primary_key: '기본키',
                    indexes: '인덱스',
                    check_constraints: '체크 제약조건',
                    comments: '주석',
                    no_comments: '주석 없음',
                    add_field: '필드 추가',
                    add_index: '인덱스 추가',
                    add_check: '체크 추가',
                    index_select_fields: '필드 선택',
                    no_types_found: '타입을 찾을 수 없습니다.',
                    field_name: '이름',
                    field_type: '타입',
                    field_actions: {
                        menu_title: '필드 옵션',
                        attributes: '속성',
                        title: '필드 속성',
                        open_discussion: '대화 열기',
                        unique: '유니크 여부',
                        auto_increment: '자동 증가',
                        comments: '주석',
                        no_comments: '주석 없음',
                        delete_field: '필드 삭제',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: '정밀도',
                        scale: '소수점 자릿수',
                    },
                    index_actions: {
                        title: '인덱스 속성',
                        name: '인덱스 명',
                        unique: '유니크 여부',
                        index_type: '인덱스 타입',
                        delete_index: '인덱스 삭제',
                    },
                    check_constraint_actions: {
                        title: '체크 제약조건',
                        expression: '표현식',
                        delete: '체크 제약조건 삭제',
                    },
                    table_actions: {
                        title: '테이블 작업',
                        open_discussion: '대화 열기',
                        change_schema: '스키마 변경',
                        add_field: '필드 추가',
                        add_index: '인덱스 추가',
                        duplicate_table: '테이블 복제',
                        delete_table: '테이블 삭제',
                    },
                },
                empty_state: {
                    title: '테이블 없음',
                    description: '테이블을 만들어 시작하세요.',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: '필터',
                clear: '필터 지우기',
                no_results: '필터와 일치하는 참조를 찾을 수 없습니다.',
                collapse: '모두 접기',
                add_relationship: '연관 관계 추가',
                relationships: '연관 관계',
                dependencies: '종속성',
                relationship: {
                    relationship: '연관 관계',
                    primary: '주 테이블',
                    foreign: '관련 테이블',
                    cardinality: '카디널리티',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: '제거',
                    switch_tables: '테이블 전환',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: '연관 관계 작업',
                        open_discussion: '대화 열기',
                        delete_relationship: '연관 관계 삭제',
                    },
                },
                dependency: {
                    dependency: '종속성',
                    table: '테이블',
                    dependent_table: '뷰 테이블',
                    delete_dependency: '삭제',
                    dependency_actions: {
                        title: '종속성 작업',
                        delete_dependency: '뷰 테이블 삭제',
                    },
                },
                empty_state: {
                    title: '연관 관계 없음',
                    description: '연관 관계를 만들어 시작하세요.',
                },
            },

            areas_section: {
                areas: '영역',
                add_area: '영역 추가',
                filter: '필터',
                clear: '필터 지우기',
                no_results: '필터와 일치하는 영역을 찾을 수 없습니다.',

                area: {
                    area_actions: {
                        title: '영역 작업',
                        edit_name: '이름 편집',
                        delete_area: '영역 삭제',
                    },
                },
                empty_state: {
                    title: '영역 없음',
                    description: '영역을 만들어 시작하세요',
                },
            },

            visuals_section: {
                visuals: '시각화',
                tabs: {
                    areas: '영역',
                    notes: '메모',
                },
            },

            notes_section: {
                filter: '필터',
                add_note: '메모 추가',
                no_results: '메모를 찾을 수 없습니다',
                clear: '필터 지우기',
                empty_state: {
                    title: '메모 없음',
                    description:
                        '캔버스에 텍스트 주석을 추가하려면 메모를 만드세요',
                },
                note: {
                    empty_note: '빈 메모',
                    note_actions: {
                        title: '메모 작업',
                        edit_content: '내용 편집',
                        delete_note: '메모 삭제',
                    },
                },
            },

            custom_types_section: {
                custom_types: '사용자 정의 타입',
                filter: '필터',
                clear: '필터 지우기',
                no_results:
                    '필터와 일치하는 사용자 정의 타입을 찾을 수 없습니다.',
                new_type: '새 타입',
                empty_state: {
                    title: '사용자 정의 타입 없음',
                    description:
                        '데이터베이스에서 사용 가능한 사용자 정의 타입이 여기에 표시됩니다',
                },
                custom_type: {
                    kind: '종류',
                    enum_values: '열거형 값',
                    composite_fields: '필드',
                    no_fields: '정의된 필드 없음',
                    no_values: '정의된 열거형 값이 없습니다',
                    field_name_placeholder: '필드 이름',
                    field_type_placeholder: '타입 선택',
                    add_field: '필드 추가',
                    no_fields_tooltip:
                        '이 사용자 정의 타입에 정의된 필드가 없습니다',
                    custom_type_actions: {
                        title: '작업',
                        highlight_fields: '필드 강조 표시',
                        delete_custom_type: '삭제',
                        clear_field_highlight: '강조 표시 지우기',
                    },
                    delete_custom_type: '타입 삭제',
                },
            },
            conversations_section: {
                title: '대화',
                tabs_label: '대화',
                tabs: {
                    active: '활성',
                    archives: '보관됨',
                },
                loading: '대화 불러오는 중…',
                filter: '필터',
                clear: '필터 지우기',
                no_results_title: '결과 없음',
                no_results_description:
                    '필터와 일치하는 대화를 찾을 수 없습니다.',

                type_filter: {
                    trigger: '유형',
                    label: '유형별 필터',
                    trigger_aria: '대화 유형으로 필터',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: '다시 시도',
                dismiss: 'Dismiss',
                read_only: '읽기 전용',
                deleted_user: '삭제된 사용자',
                unread: {
                    badge_aria: '읽지 않은 메시지 {{count}}개',
                },
                inactive: {
                    title: '대화 unavailable',
                    description:
                        '대화 are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: '대화 없음',
                    active_description: '대화를 만들어 시작하세요',
                    archives_title: 'No archived 대화',
                    archives_description:
                        'Archived 대화 will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load 대화',
                    load_description:
                        'Something went wrong while loading 대화. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: '대화 열기',
                    start: '대화 시작',
                    pending: '대화를 시작하는 중…',
                    diagram_name: '다이어그램',
                    open_aria: '{{name}} 대화 열기',
                    start_aria: '{{name}} 대화 시작',
                    open_tooltip: '{{name}} 대화 열기',
                    start_tooltip: '{{name}} 대화 시작',
                    pending_tooltip: '{{name}} 대화를 시작하는 중…',
                    action_tooltip: '대화',
                    unavailable_description:
                        '이 다이어그램에서는 대화를 시작할 수 없습니다.',
                    errors: {
                        validation: '이 대상은 대화에 사용할 수 없습니다.',
                        forbidden: '이 대화를 시작할 권한이 없습니다.',
                        not_found:
                            '이 대상은 다이어그램에서 더 이상 사용할 수 없습니다.',
                        conflict:
                            '지금은 대화를 시작할 수 없습니다. 다시 시도하세요.',
                        generic: '대화를 열 수 없습니다. 다시 시도하세요.',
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
                    message_count: '메시지 {{count}}개',
                    no_messages: '아직 메시지가 없습니다',
                    last_activity: '마지막 활동',
                    open_aria: '{{target}} 대화 열기',
                    focus_target_aria: '다이어그램에서 {{target}} 표시',
                    author_tooltip: '{{name}}의 최근 메시지',
                    author_missing_tooltip: '작성자 정보 없음',
                    actions: {
                        menu_aria: '대화 옵션',
                        open: '열기',
                        delete: '삭제',
                    },
                    delete_dialog: {
                        title: '대화를 삭제하시겠습니까?',
                        description:
                            '이 대화와 모든 메시지가 영구적으로 삭제됩니다.',
                        cancel: '취소',
                        confirm: '삭제',
                        deleting: '삭제 중…',
                        errors: {
                            delete_failed:
                                '이 대화를 삭제할 수 없습니다. 다시 시도해 주세요.',
                            forbidden: '이 대화를 삭제할 권한이 없습니다.',
                            not_found: '이 대화를 더 이상 사용할 수 없습니다.',
                        },
                    },
                },
                detail: {
                    back: '뒤로',
                    back_aria: '대화 목록으로 돌아가기',
                    loading: '메시지 불러오는 중…',
                    loading_more: '이전 메시지 불러오는 중…',
                    load_older: '이전 메시지 불러오기',
                    new_messages_badge_one: '새 메시지 1개',
                    new_messages_badge_other: '새 메시지 {{count}}개',
                    new_messages_badge_label_one: '새 메시지',
                    new_messages_badge_label_other: '새 메시지',
                    new_messages_badge_aria_one: '새 메시지로 이동',
                    new_messages_badge_aria_other:
                        '새 메시지 {{count}}개로 이동',
                    empty: {
                        title: '메시지 없음',
                        description: '이 대화에는 메시지가 없습니다.',
                    },
                    errors: {
                        load_title: '메시지를 불러올 수 없습니다',
                        load_description:
                            '메시지를 불러오는 중 문제가 발생했습니다. 다시 시도해 주세요.',
                    },
                    archive_banner: {
                        title: '보관된 대화',
                        description:
                            '이 대화는 읽기 전용입니다. 메시지를 추가, 수정 또는 삭제할 수 없습니다.',
                    },
                    metadata: {
                        status_label: '상태',
                        status_active: '활성',
                        status_archived: '보관됨',
                        message_count_label: '메시지 수',
                        message_count: '메시지 {{count}}개',
                    },
                    message: {
                        edited: '(수정됨)',
                        edited_aria: '메시지가 수정되었습니다',
                        day_separator: {
                            today: '오늘',
                            yesterday: '어제',
                        },
                        actions: {
                            title: '메시지 작업',
                            edit: '편집',
                            delete: '삭제',
                        },
                        reactions: {
                            add_aria: '반응 추가',
                            add_tooltip: '반응 추가',
                            picker_loading: '이모지 선택기를 불러오는 중…',
                            picker_aria_label: '이모지 선택기',
                            picker_search_placeholder: '이모지 검색…',
                            picker_empty: '이모지를 찾을 수 없습니다.',
                            chip_aria: '{{emoji}} 반응, {{count}}',
                            preview_and_others_one: '외 {{count}}명',
                            preview_and_others_other: '외 {{count}}명',
                            errors: {
                                generic:
                                    '반응을 업데이트할 수 없습니다. 다시 시도해 주세요.',
                                forbidden:
                                    '이 메시지에 반응할 권한이 없습니다.',
                                archived:
                                    '이 대화는 보관되어 반응은 읽기 전용입니다.',
                                not_found:
                                    '이 메시지를 더 이상 사용할 수 없습니다.',
                                invalid_emoji: '유효하지 않은 이모지입니다.',
                            },
                        },
                    },
                    composer: {
                        label: '메시지',
                        placeholder: '메시지를 입력하세요…',
                        submit: '보내기',
                        submitting: '보내는 중…',
                        form_aria_label: '새 대화 메시지',
                        keyboard_hint:
                            'Enter로 보냅니다. Shift+Enter로 줄바꿈합니다.',
                        counter_aria_label: '{{count}} / {{max}}자 사용됨',
                        errors: {
                            empty: '보낼 메시지를 입력하세요.',
                            too_long: '메시지는 2000자를 초과할 수 없습니다.',
                            create_failed:
                                '메시지를 보낼 수 없습니다. 다시 시도하세요.',
                        },
                    },
                    edit: {
                        label: '메시지',
                        form_aria_label: '대화 메시지 편집',
                        save: '저장',
                        saving: '저장 중…',
                        cancel: '취소',
                        counter_aria_label: '{{count}} / {{max}}자 사용됨',
                        errors: {
                            empty: '저장할 메시지를 입력하세요.',
                            too_long: '메시지는 2000자를 초과할 수 없습니다.',
                            update_failed:
                                '메시지를 업데이트할 수 없습니다. 다시 시도하세요.',
                        },
                    },
                    delete_dialog: {
                        title: '메시지 삭제',
                        description:
                            '이 메시지를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.',
                        cancel: '취소',
                        confirm: '삭제',
                        deleting: '삭제 중…',
                        errors: {
                            delete_failed:
                                '이 메시지를 삭제할 수 없습니다. 다시 시도하세요.',
                        },
                    },
                    mutation_errors: {
                        forbidden: '이 메시지를 변경할 권한이 없습니다.',
                        archived: '이 대화는 보관되어 읽기 전용입니다.',
                        not_found:
                            '이 대화 또는 메시지를 더 이상 사용할 수 없습니다.',
                    },
                },

                targets: {
                    diagram: '다이어그램',
                    table: '테이블',
                    field: '필드',
                    relationship: '관계',
                    unknown: '대화',
                },
                target_labels: {
                    diagram: '다이어그램',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: '삭제된 테이블',
                    missing_field: '삭제된 필드',
                    missing_relationship: '삭제된 관계',
                    unknown: '대화',
                },
            },
            activities_section: {
                title: '활동',
                filter: '필터',
                clear: '필터 지우기',
                no_results: '필터와 일치하는 활동이 없습니다.',
                loading: '활동을 불러오는 중…',
                retry: '다시 시도',
                type_filter: {
                    trigger: '유형',
                    label: '유형별 필터',
                    trigger_aria: '활동 유형별로 필터',
                },
                types: {
                    diagram: '다이어그램',
                    table: '테이블',
                    field: '필드',
                    relationship: '관계',
                    note: '메모',
                    area: '영역',
                    dependency: '종속성',
                },
                you: '나',
                unknown_user: '누군가',
                empty_state: {
                    title: '아직 활동이 없습니다',
                    description: '편집을 시작하면 최근 변경 사항이 표시됩니다.',
                },
                errors: {
                    load_failed: '활동을 불러올 수 없습니다.',
                },
                actions: {
                    add_tables:
                        '{{user}}님이 테이블 {{table}}을(를) 추가했습니다',
                    remove_tables: '{{user}}님이 테이블을 삭제했습니다',
                    add_field: '{{user}}님이 필드 {{field}}을(를) 추가했습니다',
                    remove_field: '{{user}}님이 필드를 삭제했습니다',
                    update_field:
                        '{{user}}님이 필드 {{field}}을(를) 업데이트했습니다',
                    add_relationships: '{{user}}님이 관계를 추가했습니다',
                    remove_relationships: '{{user}}님이 관계를 삭제했습니다',
                    update_relationship: '{{user}}님이 관계를 업데이트했습니다',
                    add_notes: '{{user}}님이 메모를 추가했습니다',
                    remove_notes: '{{user}}님이 메모를 삭제했습니다',
                    add_areas: '{{user}}님이 영역을 추가했습니다',
                    remove_areas: '{{user}}님이 영역을 삭제했습니다',
                    add_dependencies: '{{user}}님이 종속성을 추가했습니다',
                    remove_dependencies: '{{user}}님이 종속성을 삭제했습니다',
                    fallback: '{{user}}님이 다이어그램을 업데이트했습니다',
                },
            },
            share_section: {
                title: '공유',
                tabs_label: '공유 옵션',
                tabs: {
                    collaborators: '협업자',
                    public_link: '공개 링크',
                },
                collaborators: {
                    description:
                        '편집자 또는 뷰어 권한으로 협업자를 초대합니다. FoxalDB 계정이 있어야 합니다.',
                    filter: '필터',
                    clear: '필터 지우기',
                    no_results_title: '결과 없음',
                    no_results_description:
                        '필터와 일치하는 협업자가 없습니다.',
                    role_filter: {
                        trigger: '역할',
                        label: '역할별 필터',
                        trigger_aria: '협업자 역할별 필터',
                    },
                },
                public_link: {
                    title: '공개 링크',
                    description:
                        '링크가 있는 누구나 읽기 전용 스냅샷을 공유할 수 있습니다.',
                    coming_soon: '곧 제공됩니다.',
                },
                loading: '협업자 불러오는 중…',
                retry: '다시 시도',
                errors: {
                    load_failed: '협업자를 불러올 수 없습니다.',
                },
                member_actions: {
                    title: '협업자 작업',
                    trigger_aria: '협업자 작업',
                    role: '역할',
                    remove: '협업자 제거',
                },
            },
        },

        toolbar: {
            zoom_in: '확대',
            zoom_out: '축소',
            save: '저장',
            show_all: '전체 저장',
            undo: '실행 취소',
            redo: '다시 실행',
            reorder_diagram: '다이어그램 자동 정렬',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: '겹치는 테이블 강조 표시',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'DBMS를 선택하세요',
                description:
                    '새 다이어그램에 사용할 데이터베이스 시스템을 선택하세요.',
                search_placeholder: '데이터베이스 관리 시스템 검색…',
                search_no_results:
                    '검색과 일치하는 데이터베이스 관리 시스템이 없습니다.',
                clear_search: '검색 지우기',
                primary_group: '주요 데이터베이스',
                other_group: '기타 데이터베이스',
            },

            destination: {
                aria_label: '새 다이어그램 저장 위치',
            },

            choose_creation_destination: {
                title: '이 다이어그램을 어디에 저장할까요?',
                description:
                    '이 기기에만 둘지 FoxalDB 계정과 동기화할지 선택하세요.',
                device_description:
                    '이 브라우저에만 저장됩니다. 오프라인에서 빠르게 초안을 작성할 때 적합합니다.',
                online_description:
                    '계정에 저장되어 다른 기기에서 로그인하면 사용할 수 있습니다.',
                remember_choice: '다음에도 내 선택을 기억하기',
                back: '뒤로',
                create: '다이어그램 만들기',
                save_preference_error_title: '기본 설정이 저장되지 않았습니다',
                save_preference_error_description:
                    '다이어그램은 만들어졌지만 기본 저장 위치를 저장하지 못했습니다. 설정에서 변경할 수 있습니다.',
            },

            choose_intent: {
                title: '무엇을 하시겠습니까?',
                description: '{{database}}용 새 다이어그램을 만듭니다.',
                create_empty: '빈 다이어그램 만들기',
                create_empty_description:
                    '직접 테이블을 추가하며 처음부터 시작합니다.',
                import: '가져오기',
                import_description:
                    '파일, 붙여넣은 텍스트 또는 데이터베이스에서.',
                back: '뒤로',
            },

            choose_import_method: {
                title: '어떻게 가져오시겠습니까?',
                description: '{{database}} 다이어그램의 소스를 선택하세요.',
                from_file: '파일 또는 붙여넣은 텍스트',
                from_file_description:
                    'SQL, DBML, JSON, 프로젝트 아카이브(.zip).',
                from_database: '기존 데이터베이스',
                from_database_description:
                    '데이터베이스에서 쿼리를 실행하고 결과를 붙여넣으세요.',
                back: '뒤로',
            },

            import_from_database: {
                title: '기존 데이터베이스에서 가져오기',
                description:
                    'SQL 또는 DBML 스키마 파일이 없을 때 사용하세요. 데이터베이스에서 쿼리를 실행한 뒤 아래에 결과를 붙여넣으세요.',
                database_edition: '데이터베이스 에디션',
                edition_regular: '일반',
                run_query: '데이터베이스에서 이 쿼리 실행',
                client_sql: 'SQL',
                paste_result: '결과 붙여넣기',
                paste_result_placeholder: '쿼리 결과를 여기에 붙여넣으세요…',
                check_result: '결과 확인',
                valid_result: '결과가 유효해 보입니다.',
                invalid_result:
                    '결과를 검증할 수 없습니다. 내용을 확인하고 다시 시도하세요.',
                truncated_result:
                    '결과가 잘렸을 수 있습니다. SQL 클라이언트 설정을 조정하고 쿼리를 다시 실행하세요.',
                waiting_for_result: '계속하려면 쿼리 결과를 붙여넣으세요.',
                unsupported_database:
                    '이 데이터베이스 유형에서는 스키마 추출을 사용할 수 없습니다.',
                import_failed:
                    '데이터베이스 스키마를 가져올 수 없습니다. 결과를 확인하고 다시 시도하세요.',
                back: '뒤로',
                import: '가져오기',
            },

            import_schema: {
                title: '스키마 붙여넣기',
                textarea_label: '스키마 내용',
                source_placeholder:
                    'SQL, DBML 또는 JSON을 붙여넣거나 파일을 놓으세요…',
                auto_detect_hint: '형식을 자동으로 감지합니다.',
                or_divider: '또는',
                choose_file: '파일 선택',
                choose_file_or_project: '파일 또는 프로젝트 선택',
                supported_formats_hint:
                    '지원: SQL, DBML, JSON, 프로젝트 아카이브(.zip)',
                privacy_info: {
                    link_label: '자세히 보기…',
                    title: '개인정보 보호 및 지원 형식',
                    intro_import:
                        '파일을 선택하기 전에 가져오기 중 FoxalDB가 데이터를 처리하는 방식을 확인하세요.',
                    intro_merge:
                        '파일을 선택하기 전에 병합 시 FoxalDB가 데이터를 처리하는 방식을 확인하세요. 프로젝트 아카이브는 기기에 남고, 비교를 위해 준비된 스키마만 전송됩니다.',
                    highlights: {
                        no_execution:
                            '가져오기는 정적 분석만 사용합니다 — 코드는 절대 실행되지 않습니다.',
                        no_full_upload:
                            '전체 프로젝트 아카이브는 서버에 업로드되지 않습니다.',
                        filtered_files:
                            '스키마 관련 파일만 유지됩니다. .env, vendor/, node_modules/, tests/는 제외됩니다.',
                    },
                    simple_formats_title: 'SQL, DBML, JSON',
                    simple_formats_description:
                        '브라우저에서 완전히 처리됩니다. 최대 파일 크기: {{sizeMb}}MB.',
                    project_archives_title: '프로젝트 아카이브(.zip)',
                    project_archives_description:
                        '아카이브는 로컬에서 열리며 스키마 관련 파일만 추출됩니다. 최대 아카이브 크기: {{sizeMb}}MB.',
                    excluded_paths:
                        '포함되지 않음: .env, vendor/, node_modules/, tests/ 및 스키마와 관련 없는 기타 소스 파일.',
                    table: {
                        framework: '프레임워크',
                        files: '분석 파일',
                        processing: '처리',
                        processing_local: '브라우저만',
                        processing_remote: '서버(로그인 필요)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: '뒤로',
                },
                change_file_aria: '파일 변경, 현재: {{name}}',
                selected_file: '선택한 파일: {{name}}',
                back: '뒤로',
                import: '가져오기',
                mismatch: {
                    title: '이 스키마는 {{detected}}처럼 보이지만 {{selected}}를 선택했습니다.',
                    description:
                        '감지된 데이터베이스 유형으로 전환하거나 돌아가 다른 유형을 선택하세요.',
                    switch: '{{database}}(으)로 전환',
                    go_back: '뒤로',
                },
                ambiguous: {
                    title: '소스 DBMS 선택',
                    multiple_dbms_title: '여러 DBMS가 감지되었습니다',
                    selection_help_percentages:
                        '백분율은 각 DBMS의 SQL 방언 일치 지수를 나타냅니다.',
                    selection_help_recommended:
                        '별표는 권장 DBMS를 표시합니다.',
                    selection_help_aria: '백분율 및 추천 도움말',
                    confidence_explanation:
                        '백분율은 각 DBMS에 대한 SQL 방언 일치 지수를 나타냅니다.',
                    description:
                        'SQL 방언을 자동으로 식별할 수 없습니다. 이 스키마가 어떤 DBMS에서 왔는지 확인하세요.',
                    choose_source: '소스 DBMS 선택',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} (신뢰도 {{percent}}%, 자동 감지)',
                    recommended_tooltip: '권장 DBMS',
                    recommended_aria: '{{database}}, 권장 DBMS',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Ready to import this diagram.',
                        mismatch_title: 'DBMS 불일치',
                        mismatch_description:
                            '파일은 {{detected}}를 나타내지만 {{selected}}를 선택했습니다.',
                        unsupported_existing:
                            'Diagram JSON restores a full diagram and cannot be merged into the current one. Export or create a new diagram instead.',
                    },
                    ambiguous: {
                        title: 'Choose the diagram DBMS',
                        description: '이 가져오기에 적용할 옵션을 선택하세요.',
                        selection_help_percentages:
                            '백분율은 각 DBMS의 일치 지수를 나타냅니다.',
                        selection_help_recommended:
                            '별표는 파일에 표시된 DBMS를 나타냅니다.',
                        selection_help_aria: '백분율 및 추천 도움말',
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
                    dialect: '{{database}} 감지됨',
                    dbml: 'DBML 감지됨',
                    metadata_json: '메타데이터 JSON 감지됨',
                    diagram_json: '다이어그램 JSON 감지됨',
                    invalid_diagram_json: '잘못된 다이어그램 JSON',
                    sql_ambiguous_title: 'SQL 감지됨',
                    sql_ambiguous_description:
                        'DBMS를 자동으로 식별할 수 없습니다.',
                    clickhouse_unsupported: 'ClickHouse SQL 감지됨',
                    unsupported: '지원되지 않는 형식',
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
                    analyzing_project: '프로젝트 아카이브를 분석하는 중…',
                    detected: '{{framework}} 프로젝트가 감지되었습니다',
                    migrations_found_one:
                        '마이그레이션 {{count}}개를 찾았습니다',
                    migrations_found_other:
                        '마이그레이션 {{count}}개를 찾았습니다',
                    schema_files_found_one:
                        '스키마 파일 {{count}}개를 찾았습니다',
                    schema_files_found_other:
                        '스키마 파일 {{count}}개를 찾았습니다',
                    model_snapshots_found_one:
                        '모델 스냅샷 {{count}}개를 찾았습니다',
                    model_snapshots_found_other:
                        '모델 스냅샷 {{count}}개를 찾았습니다',
                    sql_migrations_found_one:
                        'SQL 마이그레이션 {{count}}개를 찾았습니다',
                    sql_migrations_found_other:
                        'SQL 마이그레이션 {{count}}개를 찾았습니다',
                    migrations_button_one:
                        '마이그레이션 {{count}}개를 찾았습니다',
                    migrations_button_other:
                        '마이그레이션 {{count}}개를 찾았습니다',
                    schema_files_button_one:
                        '스키마 파일 {{count}}개를 찾았습니다',
                    schema_files_button_other:
                        '스키마 파일 {{count}}개를 찾았습니다',
                    model_snapshots_button_one:
                        '모델 스냅샷 {{count}}개를 찾았습니다',
                    model_snapshots_button_other:
                        '모델 스냅샷 {{count}}개를 찾았습니다',
                    sql_migrations_button_one:
                        'SQL 마이그레이션 {{count}}개를 찾았습니다',
                    sql_migrations_button_other:
                        'SQL 마이그레이션 {{count}}개를 찾았습니다',
                    multiple_projects_title:
                        '여러 데이터베이스 스키마가 감지되었습니다',
                    multiple_projects_description:
                        '이 아카이브에는 지원되는 데이터베이스 프로젝트가 여러 개 있습니다. 가져올 항목을 선택하세요.',
                    multiple_database_groups_title:
                        '여러 데이터베이스 스키마가 감지되었습니다',
                    multiple_database_groups_description:
                        '이 프로젝트에는 여러 데이터베이스 스키마가 포함되어 있습니다. 가져올 스키마를 선택하세요.',
                    choose_database_group: '데이터베이스 스키마 선택',
                    group_recommended_aria: '{{label}} 권장',
                    group_recommended_tooltip: '권장 스키마',
                    choose_project: '프로젝트 선택',
                    unsupported_project: '지원되지 않는 프로젝트 아카이브',
                    unsupported_project_description:
                        '이 아카이브에서 Laravel, Prisma, Drizzle, Rails, Entity Framework Core 또는 Django 데이터베이스 프로젝트를 찾을 수 없습니다.',
                    project_root: '프로젝트 루트: {{path}}',
                    sign_in_to_import_framework:
                        '가져오기가 가능해지면 {{framework}} 프로젝트를 가져오려면 로그인하세요.',
                    remote_processing_notice:
                        '가져오기가 가능해지면 스키마 관련 파일만 처리됩니다.',
                    remote_processing_scope:
                        '전체 아카이브나 관련 없는 소스 파일은 업로드되지 않습니다.',
                    remote_processing_security:
                        '분석은 정적이며 업로드된 코드를 실행하지 않습니다.',
                },
                errors: {
                    unreadable_file: '선택한 파일을 읽을 수 없습니다.',
                    malformed_json: 'JSON 내용을 구문 분석할 수 없습니다.',
                    unsupported:
                        '이 형식은 스키마 가져오기를 지원하지 않습니다.',
                    diagram_json:
                        '다이어그램 JSON은 다이어그램 파일 옵션에서 가져올 수 있습니다.',
                    clickhouse_unsupported:
                        'ClickHouse에서는 SQL DDL 가져오기가 지원되지 않습니다. DBML을 사용하거나 기존 데이터베이스에서 가져오세요.',
                    file_too_large: '선택한 파일이 5MB를 초과합니다.',
                    archive_too_large:
                        '선택한 프로젝트 아카이브가 50MB를 초과합니다.',
                    archive_invalid:
                        '선택한 파일은 유효한 프로젝트 아카이브가 아닙니다.',
                    unsupported_file_extension:
                        '.sql, .dbml, .json 및 .zip 프로젝트 아카이브만 지원됩니다.',
                    import_failed:
                        '스키마를 가져올 수 없습니다. 내용을 확인하고 다시 시도하세요.',
                    invalid_diagram_json:
                        '다이어그램 JSON이 유효하지 않습니다. 파일을 확인한 후 다시 시도하세요.',
                    invalid_diagram_json_hint:
                        '파일을 확인한 후 다시 시도하세요.',
                    project_import: {
                        unauthenticated:
                            '이 프로젝트 프레임워크를 가져오려면 로그인하세요.',
                        parser_unavailable:
                            '이 프로젝트 프레임워크는 지금 가져올 수 없습니다. 나중에 다시 시도하세요.',
                        unsafe_path:
                            '이 프로젝트 번들의 파일 경로가 허용되지 않습니다.',
                        duplicate_path:
                            '이 프로젝트 번들에 중복된 파일 경로가 있습니다.',
                        disallowed_file:
                            '선택한 프레임워크에 허용되지 않는 파일이 번들에 포함되어 있습니다.',
                        missing_evidence:
                            '선택한 프레임워크에 필요한 스키마 파일이 번들에 충분하지 않습니다.',
                        bundle_too_many_files:
                            '프로젝트 번들에 파일이 너무 많습니다.',
                        bundle_file_too_large:
                            '프로젝트 번들의 파일이 너무 큽니다.',
                        bundle_total_too_large:
                            '프로젝트 번들의 전체 크기가 너무 큽니다.',
                        parse_failed:
                            '프로젝트 스키마를 구문 분석할 수 없습니다. 아카이브를 확인하고 다시 시도하세요.',
                        network_failure:
                            '프로젝트 가져오기 요청을 완료할 수 없습니다. 연결을 확인하고 다시 시도하세요.',
                        remote_failure:
                            '프로젝트 가져오기 서비스가 예기치 않은 오류를 반환했습니다. 나중에 다시 시도하세요.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'SSMS을 사용하시는 경우',
                    title: '지침',
                    step_1: '도구 > 옵션 > 쿼리 응답 > SQL Server',
                    step_2: '"결과를 그리드로 표시"를 사용하는 경우 비 XML 데이터에 대해 검색되는 최대 문자 수를 변경합니다. (9999999로 설정)',
                },
            },

            cancel: '취소',
            back: '뒤로가기',
            empty_diagram: '빈 데이터베이스',
            continue: '계속',
            import: '가져오기',
        },

        share_diagram_dialog: {
            title: '다이어그램 공유',
            description:
                '편집자 또는 뷰어 권한으로 협업자를 초대하세요. FoxalDB 계정이 있어야 합니다.',
            share_button: '공유',
            empty_members: '아직 협업자가 없습니다.',
            remove: '제거',
            roles: {
                owner: '소유자',
                editor: '편집자',
                viewer: '뷰어',
            },
            add_member: {
                title: '협업자 추가',
                email_label: '이메일',
                email_placeholder: '이메일 주소',
                add: '추가',
                adding: '추가 중…',
                cancel: '취소',
                success: '공유가 업데이트되었습니다.',
                helper: '이미 FoxalDB 계정이 있는 사람은 바로 접근할 수 있습니다. 그렇지 않으면 이 이메일로 초대를 만듭니다. 역할은 공유 패널에서 바꿀 수 있습니다.',
            },
            invitations: {
                heading: '대기 중인 초대',
                pending: '대기 중',
                expired: '만료됨',
                expires: '{{date}}에 만료',
                resend: '다시 보내기',
                resending: '다시 보내는 중…',
                renewed: '초대가 갱신되었습니다.',
                revoke: '초대 취소',
                role_failed: '초대 역할을 바꾸지 못했습니다.',
                resend_failed: '초대를 갱신하지 못했습니다.',
                resend_limited:
                    '이 초대를 다시 보내기 전에 잠시 기다려 주세요.',
                revoke_failed: '초대를 취소하지 못했습니다.',
                load_failed: '초대를 불러오지 못했습니다.',
            },
            errors: {
                load_failed: '협업자를 불러올 수 없습니다.',
                add_failed: '협업자를 추가할 수 없습니다.',
                role_failed: '협업자의 역할을 변경할 수 없습니다.',
                remove_failed: '협업자를 제거할 수 없습니다.',
            },
        },

        diagram_invitation: {
            title: '다이어그램 초대',
            loading: '초대를 불러오는 중…',
            invited_by: '초대한 사람',
            diagram: '다이어그램',
            role: '역할',
            sent_to: '받는 사람',
            expires: '만료',
            create_account: '계정 만들기',
            sign_in: '로그인',
            back: '뒤로',
            wrong_account:
                '이 초대는 {{invitedEmail}} 주소로 보냈습니다. 현재 {{currentEmail}} 계정으로 로그인되어 있습니다.',
            switch_account: '로그아웃하고 계정 전환',
            accept: '초대 수락',
            accepting: '수락하는 중…',
            accepted: '이 초대는 이미 수락되었습니다.',
            open_diagram: '다이어그램 열기',
            expired: '이 초대는 만료되었습니다.',
            revoked: '이 초대는 취소되었습니다.',
            invalid: '이 초대 링크는 유효하지 않습니다.',
            retry: '다시 시도',
            generic_error: '문제가 발생했습니다. 다시 시도해 주세요.',
        },

        diagram_role: {
            owner: '소유자',
            editor: '편집자',
            viewer: '뷰어',
        },

        editor_role: {
            view_only: '보기 전용',
        },

        open_diagram_dialog: {
            title: '다이어그램 열기',
            description: '아래 목록에서 열 다이어그램을 선택하세요.',
            tabs: {
                device: '이 기기',
                online: '온라인',
            },
            local_storage_indicator: {
                description: '이 다이어그램은 이 브라우저에만 저장됩니다.',
            },
            empty: {
                device: '이 기기에 다이어그램이 없습니다.',
                online: '온라인 다이어그램이 없습니다.',
                online_role_filter: '이 역할의 온라인 다이어그램이 없습니다.',
            },
            role_filter: {
                all: '모든 역할',
                popover_title: '역할별 필터',
                filter_button_aria: '역할 필터 열기',
                clear: '필터 지우기',
            },
            guest_online_disabled:
                '온라인 다이어그램에 액세스하려면 로그인하세요.',
            table_columns: {
                database: '데이터베이스',
                name: '다이어그램',
                role: '역할',
                created_at: '생성됨',
                last_modified: '수정됨',
                tables_count: '테이블',
                actions: '작업',
            },
            cancel: '취소',
            open: '열기',
            new_diagram: '새 다이어그램',
            put_online: {
                label: '온라인으로 올리기',
                copy: '복사',
                move: '이동',
                sign_in_required:
                    '이 다이어그램을 온라인으로 올리려면 로그인하세요',
            },
            errors: {
                put_online_failed: '다이어그램을 온라인으로 올릴 수 없습니다.',
                duplicate_failed: '다이어그램을 복제할 수 없습니다.',
                copy_to_device_failed:
                    '다이어그램을 이 기기에 복사할 수 없습니다.',
            },
            diagram_actions: {
                open: '열기',
                duplicate: '복제',
                copy_to_device: '이 기기에 복사',
                delete: '삭제',
            },
        },

        export_wizard: {
            filter: {
                back: '뒤로',
                mode: {
                    none: '필터 없음',
                    current: '현재 필터',
                    custom: '사용자 지정 필터',
                    saved: '저장된 필터',
                },
                trigger: {
                    none: '내보내기 필터',
                    current: '편집기 현재 필터',
                    custom: '사용자 지정 내보내기 필터',
                    saved: '저장된 필터: {{name}}',
                    saved_missing: '저장된 필터를 사용할 수 없음',
                },
                custom: {
                    use_draft: '이 사용자 지정 필터 사용',
                },
                saved: {
                    search_placeholder: '필터 검색…',
                    search_aria: '저장된 필터 검색',
                    empty: '저장된 필터가 없습니다.',
                    invalid:
                        '이 저장된 필터는 이 다이어그램에 유효하지 않습니다.',
                },
                block: {
                    custom_inactive:
                        '완전한 조건을 추가하거나 다른 필터 모드를 선택하세요.',
                    current_inactive:
                        '편집기 필터가 비어 있습니다. 다른 내보내기 필터를 선택하세요.',
                    saved_missing:
                        '이 저장된 필터를 더 이상 사용할 수 없습니다.',
                    saved_invalid: '이 저장된 필터를 적용할 수 없습니다.',
                    too_complex: '이 필터는 내보내기에 너무 복잡합니다.',
                    invalid_references:
                        '이 필터가 누락된 다이어그램 항목을 참조합니다.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '이 내보내기에서 제외된 CHECK 제약이 {{count}}개 있습니다',
                    trigger_aria_other:
                        '이 내보내기에서 제외된 CHECK 제약이 {{count}}개 있습니다',
                },
                tooltip: {
                    title_one: '제외된 CHECK 제약 {{count}}개',
                    title_other: '제외된 CHECK 제약 {{count}}개',
                    excluded_field_one:
                        '이 제약은 필터로 제외된 필드를 사용합니다.',
                    excluded_field_other:
                        '이 제약들은 필터로 제외된 필드를 사용합니다.',
                    unverified_one:
                        '이 제약에서 사용하는 필드를 확실히 식별할 수 없었습니다.',
                    unverified_other:
                        '이 제약들에서 사용하는 필드를 확실히 식별할 수 없었습니다.',
                    invalid_expression_one: '이 제약을 검증할 수 없었습니다.',
                    invalid_expression_other:
                        '이 제약들을 검증할 수 없었습니다.',
                    local_policy:
                        '로컬 다이어그램의 부분 테이블 내보내기에서는 CHECK 분석을 사용할 수 없습니다.',
                    service_unavailable:
                        '분석 서비스를 일시적으로 사용할 수 없습니다. 검증되지 않은 제약은 안전을 위해 제외되었습니다.',
                    unsupported_dialect:
                        '이 데이터베이스 방언에서는 CHECK 분석이 지원되지 않습니다.',
                    resource_limit:
                        '다이어그램이 너무 커서 분석할 수 없었습니다. 검증되지 않은 제약이 제외되었습니다.',
                    show_details: '자세히 보려면 클릭하세요.',
                },
                popover: {
                    title_one: '제외된 CHECK 제약 ({{count}})',
                    title_other: '제외된 CHECK 제약 ({{count}})',
                    close_aria: 'CHECK 제외 세부 정보 닫기',
                },
                detail: {
                    excluded_field_one: '필터로 제외된 필드: {{field}}',
                    excluded_fields_other: '필터로 제외된 필드: {{fields}}',
                    excluded_field_unknown:
                        '이 제약은 필터로 제외된 필드를 사용합니다.',
                    unverified: '이 제약의 종속성을 확인할 수 없었습니다.',
                    invalid_expression: '이 제약을 검증할 수 없었습니다.',
                    unsupported_dialect:
                        '이 데이터베이스 방언에서는 CHECK 분석이 지원되지 않습니다.',
                    analysis_unavailable:
                        '이 내보내기에서 이 제약을 검증할 수 없었습니다.',
                    resource_limit:
                        '다이어그램이 분석 한도를 초과하여 이 제약을 분석할 수 없었습니다.',
                },
            },
            title: '보내기',
            description: '다이어그램을보낼 형식을 선택하세요.',
            back: '뒤로',
            export: '내보내기',
            generated_files: {
                close_preview: '미리보기 닫기',
                close_preview_aria: '파일 미리보기 닫기',
            },
            sql: {
                target_step: {
                    title: 'SQL보내기',
                    description:
                        '{{database}} 다이어그램의 대상 데이터베이스를 선택하세요.',
                    source_label: '소스 데이터베이스: {{database}}',
                    same_dialect_description: '{{database}} DDL로보내기',
                    cross_dialect_description:
                        '{{source}}에서 {{target}}로 변환',
                },
                unsupported_source: {
                    title: '{{database}}에 대한 SQL보내기를 사용할 수 없습니다',
                    description:
                        'FoxalDB에서는 이 데이터베이스 유형에 대한 결정론적 SQL보내기를 지원하지 않습니다.',
                },
                preview_step: {
                    title: 'SQL 미리보기',
                    description: '생성된 {{database}} 스크립트를 검토하세요.',
                    target_label: '대상: {{database}}',
                    generating: '{{database}} SQL 생성 중...',
                    download: 'SQL 다운로드',
                    error: 'SQL을 생성할 수 없습니다. 다시 시도하세요.',
                    empty: '현재 다이어그램에 대해 생성된 SQL이 없습니다.',
                },
            },
            sections: {
                database: '데이터베이스',
                framework: '프레임워크',
                portable: '스키마',
                visual: '시각',
            },
            targets: {
                unsupported_framework:
                    '{{framework}}보내기는 다이어그램의 DBMS와 호환되지 않습니다',
                sql: {
                    title: 'SQL',
                    description: '현재 다이어그램의 데이터베이스 DDL 스크립트',
                    description_generic: '데이터베이스 DDL 스크립트',
                },
                dbml: {
                    title: 'DBML',
                    description: '이식 가능한 DBML 스키마 파일',
                    coming_soon:
                        '파일보내기가 곧 제공됩니다. 사이드 패널에서 DBML을 보고 복사할 수 있습니다.',
                },
                framework: {
                    coming_soon: '향후보내기 마일스톤에서 제공될 예정입니다.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: '이식 가능한 FoxalDB 다이어그램 파일',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Laravel 마이그레이션 ZIP 아카이브',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Prisma 스키마보내기',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Entity Framework Core보내기',
                },
                rails: {
                    title: 'Rails',
                    description: 'Ruby on Rails 스키마보내기',
                },
                django: {
                    title: 'Django',
                    description: 'Django 6.1 즉시 통합 앱 내보내기',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Drizzle 0.45 스키마 패키지 내보내기',
                },
                png: {
                    title: 'PNG',
                    description: '래스터 이미지',
                },
                jpg: {
                    title: 'JPG',
                    description: '래스터 이미지',
                },
                svg: {
                    title: 'SVG',
                    description: '다이어그램의 SVG 스냅샷',
                },
            },
            dbml: {
                preview_step: {
                    description: '생성된 DBML 스키마를 검토하세요.',
                    generating: 'DBML 생성 중...',
                    download: 'DBML 다운로드',
                    error: 'DBML을 생성할 수 없습니다. 다시 시도하세요.',
                    empty: '현재 다이어그램에 대해 생성된 DBML이 없습니다.',
                },
            },
            json: {
                download_step: {
                    description: '이 다이어그램의 휴대용 복사본을 내보냅니다.',
                    explanation:
                        '전체 다이어그램이 내보내집니다. 이 파일을 가져오면 새 다이어그램이 만들어지며 현재 다이어그램은 덮어쓰지 않습니다.',
                    filename_label: '파일 이름: {{filename}}',
                    download: 'JSON 다운로드',
                    loading: 'JSON 미리보기 로딩 중...',
                    empty: '현재 내보내기 필터와 일치하는 테이블이나 뷰가 없습니다.',
                },
            },
            visual: {
                preview: {
                    title: '미리보기',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: '현재 내보내기 필터와 일치하는 테이블이나 뷰가 없습니다.',
                },
                options_step: {
                    description:
                        '이 {{format}} 이미지를 내보내는 방법을 선택하세요.',
                    explanation:
                        '라이브 미리보기와 함께 필터링된 다이어그램 이미지를 내보냅니다.',
                    show_views: '뷰 표시',
                    show_views_description:
                        '내보내기 필터를 통과하는 데이터베이스 뷰를 포함합니다.',
                    show_areas: '영역 표시',
                    show_areas_description:
                        '그룹화된 테이블 주위에 영역 프레임을 그립니다. 영역을 숨겨도 테이블은 이동하지 않습니다.',
                    show_notes: '메모 표시',
                    show_notes_description:
                        '내보낸 이미지에 다이어그램 메모를 포함합니다.',

                    filename_label: '파일 이름: {{filename}}',
                    extent_label: '내보내기 영역',
                    extent_diagram: '전체 다이어그램',
                    extent_diagram_description:
                        '현재 화면 밖의 테이블을 포함해 렌더링된 다이어그램 전체를 포함합니다.',
                    extent_viewport: '현재 보기',
                    extent_viewport_description:
                        '캔버스에 현재 보이는 내용만 내보냅니다.',
                    scale_label: '배율',
                    scale_description:
                        '보내기 해상도 배율입니다.\n2x는 픽셀 너비와 높이를 두 배로 만듭니다.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: '배경 패턴 포함',
                    pattern_description:
                        '배경에 은은한 격자 패턴을 추가합니다.',
                    transparent: '투명 배경',
                    transparent_description: '단색 배경 없이 PNG를 내보냅니다.',
                    svg_limitation:
                        '이 SVG는 브라우저용 다이어그램 스냅샷이며\n완전히 편집 가능한 벡터 파일이 아닙니다.',
                    svg_limitation_aria: 'SVG보내기 제한 안내',
                    export: '내보내기',
                    generating: '이미지를 생성하는 중...',
                    error: '이미지를 내보낼 수 없습니다. 다시 시도하세요.',
                    error_canvas:
                        '내보낼 다이어그램 캔버스를 찾을 수 없습니다.',
                    error_too_large:
                        '이 다이어그램은 {{scale}}로 내보내기에는 너무 큽니다. 배율을 낮추거나 현재 보기를 내보내세요.',
                    error_empty: '캔버스에 내보낼 내용이 없습니다.',
                },
            },
            prisma: {
                unsupported_database:
                    '현재 데이터베이스 유형에서는 Prisma보내기를 사용할 수 없습니다.',
                version_step: {
                    title: 'Prisma 버전',
                    description:
                        'schema.prisma보내기용 Prisma 주 버전을 선택하세요.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: '권장',
                    prisma_6: 'Prisma 6',
                    continue: '계속',
                },
                preview_step: {
                    description: '생성된 Prisma 스키마를 검토하세요.',
                    generating: 'Prisma 스키마를 생성하는 중...',
                    download: 'schema.prisma 다운로드',
                    generation_error:
                        'Prisma 스키마를 생성할 수 없습니다. 다시 시도하세요.',
                    empty: '현재 다이어그램에 대해 Prisma 스키마가 생성되지 않았습니다.',
                    limitations: '제한 사항',
                    errors: {
                        unsupported_database:
                            '이 데이터베이스 유형에서는 Prisma보내기가 지원되지 않습니다.',
                        empty_diagram:
                            '다이어그램에보낼 수 있는 테이블이 없습니다.',
                        invalid_primary_key:
                            '테이블의 기본 키 설정이 유효하지 않습니다.',
                        unsupported_structural_field:
                            '기본 키 또는 외래 키에 지원되지 않는 필드 유형이 사용되었습니다.',
                        invalid_enum: '열거형 정의를보낼 수 없습니다.',
                    },
                    notes: {
                        view_skipped:
                            '데이터베이스 뷰는 Prisma 스키마로보내지지 않습니다.',
                        schema_namespace_unsupported:
                            '이보내기에서는 테이블 스키마/네임스페이스가 매핑되지 않습니다.',
                        unsupported_field_omitted:
                            '지원되지 않는 일부 필드가 생략되었습니다.',
                        unsupported_default_omitted:
                            '지원되지 않는 일부 기본값이 생략되었습니다.',
                        unsupported_index_omitted:
                            '일부 인덱스가 생략되었습니다.',
                        relation_skipped: '관계를보낼 수 없습니다.',
                        relation_degraded: '관계가 낮은 정확도로보내졌습니다.',
                        composite_fk_unsupported:
                            '복합 외래 키는 지원되지 않습니다.',
                        many_to_many_label_only:
                            '조인 테이블 없는 다대다 관계는 라벨만으로보내집니다.',
                        set_null_omitted:
                            '지원되지 않는 경우 ON DELETE SET NULL이 생략되었습니다.',
                        enum_skipped: '열거형을보낼 수 없습니다.',
                        composite_type_skipped: '복합 유형을보낼 수 없습니다.',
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
                    '현재 데이터베이스 유형에서는 EF Core 내보내기를 사용할 수 없습니다.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: '이 EF Core보내기 정보',
                    export_info:
                        '이보내기는 EF Core 10 (.NET 10) 모델 프로젝트를 생성합니다.\n마이그레이션은 포함되지 않습니다.\n보낸 프로젝트에서 EF Core CLI로 로컬에서 생성하세요.',
                    explanation:
                        'EF Core 10(.NET 10) 모델 프로젝트를 내보냅니다. 데이터베이스 공급자는 현재 다이어그램에서 추론됩니다. 마이그레이션은 생성되지 않으며, 내보낸 프로젝트에서 로컬로 만들 수 있습니다.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: '공급자: {{provider}}',
                    migrations_not_generated:
                        '이 내보내기에는 마이그레이션이 포함되지 않습니다. 생성된 프로젝트를 사용해 EF Core CLI로 로컬에서 마이그레이션을 만드세요.',
                    namespace: '네임스페이스',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        '생성된 프로젝트의 루트 C# 네임스페이스입니다.\n비워 두면 서버가 다이어그램 이름에서 선택합니다.',
                    namespace_help_aria: '네임스페이스 도움말',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'DbContext 클래스 이름입니다.\n비워 두면 AppDbContext가 사용됩니다.',
                    db_context_help_aria: 'DbContext 도움말',
                    export: '내보내기',
                    generating: 'EF Core 프로젝트를 생성하는 중…',
                    error_rate_limited:
                        '내보내기 요청이 너무 많습니다. 잠시 기다렸다가 다시 시도하세요.',
                    error_unexpected:
                        'EF Core 프로젝트를 내보낼 수 없습니다. 다시 시도하세요.',
                    error_semantic: 'EF Core 프로젝트를 생성할 수 없습니다.',
                    error_unauthenticated:
                        'EF Core 프로젝트를 내보내려면 로그인해야 합니다.',

                    errors: {
                        empty_diagram:
                            '다이어그램에보낼 수 있는 테이블이 없습니다.',
                    },
                },
                result_step: {
                    description: '생성된 EF Core 프로젝트를 검토하세요.',
                    success: 'EF Core 프로젝트가 생성되었습니다.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: '공급자: {{provider}}',
                    generated_files: '생성된 파일({{count}})',
                    notes: '메모',
                    download_zip: 'ZIP 다운로드',
                    error_unsafe_path:
                        '내보내기에 안전하지 않은 파일 경로가 있어 다운로드하지 않았습니다.',
                    error_empty_files: '내보내기에 파일이 포함되지 않았습니다.',
                },
            },
            rails: {
                unsupported_database:
                    '현재 데이터베이스 유형에서는 Rails 보내기를 사용할 수 없습니다.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: '이 Rails보내기 정보',
                    export_info:
                        '이 보내기는 Rails 8.1용 현재 스키마 기준선이며, 재구성된 마이그레이션 기록이 아닙니다. 생성된 README에 따라 새 Rails 앱 또는 기존 앱에 적용하세요.',
                    explanation:
                        '이 보내기는 Rails 8.1용 현재 스키마 기준선이며, 재구성된 마이그레이션 기록이 아닙니다. 생성된 README에 따라 새 Rails 앱 또는 기존 앱에 적용하세요.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: '공급자: {{provider}}',
                    generating: 'Rails 패키지를 생성하는 중...',
                    success: 'Rails 8.1 패키지가 생성되었습니다.',
                    generated_files: '생성된 파일 ({{count}})',
                    notes_heading: '참고',
                    notes: railsExportNoteMessages,
                    download_zip: 'ZIP 다운로드',
                    retry: '다시 시도',
                    error_semantic: 'Rails 패키지를 생성할 수 없습니다.',
                    error_unauthenticated:
                        'Rails 패키지를 보내려면 로그인해야 합니다.',
                    error_invalid_request:
                        '다이어그램을 보낼 수 없습니다. 잘못되었거나 너무 클 수 있습니다.',
                    error_rate_limited:
                        '보내기 요청이 너무 많습니다. 잠시 후 다시 시도하세요.',
                    error_unexpected:
                        'Rails 패키지를 보낼 수 없습니다. 다시 시도하세요.',
                    error_unsafe_path:
                        '보내기에 안전하지 않은 파일 경로가 있어 다운로드하지 않았습니다.',
                    error_empty_files: '보내기에 파일이 포함되지 않았습니다.',
                    error_invalid_package:
                        '생성된 패키지가 잘못되어 다운로드하지 않았습니다.',

                    errors: {
                        empty_diagram:
                            '다이어그램에보낼 수 있는 테이블이 없습니다.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'Django 내보내기는 현재 PostgreSQL, MySQL, MariaDB, SQLite를 지원합니다.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: '이 Django보내기 정보',
                    export_info:
                        '이 내보내기는 즉시 통합 가능한 Django 앱(`foxaldb_models`)입니다. 0001_initial.py는 현재 스키마의 초기 마이그레이션이며, 재구성된 Django 마이그레이션 기록이 아닙니다. Django 6.1.3에 대한 런타임 검증은 SQLite, PostgreSQL, MySQL, MariaDB를 대상으로 수행되었습니다.',
                    explanation:
                        '이 내보내기는 즉시 통합 가능한 Django 앱(`foxaldb_models`)입니다. 0001_initial.py는 현재 스키마의 초기 마이그레이션이며, 재구성된 Django 마이그레이션 기록이 아닙니다. Django 6.1.3에 대한 런타임 검증은 SQLite, PostgreSQL, MySQL, MariaDB를 대상으로 수행되었습니다.',
                    django_version: 'Django {{version}}',
                    provider_label: '제공자: {{provider}}',
                    package_type:
                        '패키지: 즉시 통합 Django 앱(`foxaldb_models`)',
                    generating: 'Django 패키지 생성 중…',
                    success: 'Django 6.1 패키지가 생성되었습니다.',
                    generated_files: '생성된 파일({{count}})',
                    notes_heading: '메모',
                    warnings_heading: '경고 ({{count}})',
                    adaptations_heading_one: '기술적 적응',
                    adaptations_heading_other: '기술적 적응 ({{count}})',
                    path_label: '경로: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'ZIP 다운로드',
                    retry: '다시 시도',
                    error_semantic: 'Django 패키지를 생성할 수 없습니다.',
                    error_unauthenticated:
                        'Django 패키지를 내보내려면 로그인해야 합니다.',
                    error_invalid_request:
                        '다이어그램을 내보낼 수 없습니다. 유효하지 않거나 너무 클 수 있습니다.',
                    error_rate_limited:
                        '내보내기 요청이 너무 많습니다. 잠시 후 다시 시도하세요.',
                    error_unexpected:
                        '서버에서 Django 내보내기에 실패했습니다. 다시 시도해 주세요.',
                    error_network:
                        '서버에 연결할 수 없습니다. 연결을 확인한 뒤 다시 시도해 주세요.',
                    error_unsafe_path:
                        '내보내기에 안전하지 않은 파일 경로가 포함되어 다운로드되지 않았습니다.',
                    error_empty_files: '내보내기에 파일이 포함되지 않았습니다.',
                    error_invalid_package:
                        '생성된 패키지가 잘못되어 다운로드하지 않았습니다.',
                    errors: {
                        unsupported_database:
                            '이 데이터베이스 유형에서는 Django 내보내기를 사용할 수 없습니다.',
                        empty_diagram:
                            '다이어그램에 내보낼 수 있는 테이블이 없습니다.',
                        unsupported_structural_field:
                            '«{{path}}»의 기본 키 필드는 Django에서 표현할 수 없습니다.',
                        mysql_catalog_collision:
                            '«{{path}}»의 catalog 제거 후 MySQL catalog가 충돌합니다.',
                        mariadb_catalog_collision:
                            '«{{path}}»의 catalog 제거 후 MariaDB catalog가 충돌합니다.',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'Drizzle 보내기는 현재 PostgreSQL, MySQL, MariaDB, SQLite를 지원합니다.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: '이 Drizzle보내기 정보',
                    export_info:
                        '이 보내기는 Drizzle 스키마 패키지입니다. schema.ts가 신뢰 원본입니다. drizzle.config.ts는 자격 증명이 없습니다(dialect, 스키마 경로, 출력 디렉터리만). SQL 마이그레이션 기록은 재구성되지 않습니다. drizzle-kit 런타임 검증은 SQLite, PostgreSQL, MySQL, MariaDB를 대상으로 수행되었습니다.',
                    explanation:
                        '이 보내기는 Drizzle 스키마 패키지입니다. schema.ts가 신뢰 원본입니다. drizzle.config.ts는 자격 증명이 없습니다(dialect, 스키마 경로, 출력 디렉터리만). SQL 마이그레이션 기록은 재구성되지 않습니다. drizzle-kit 런타임 검증은 SQLite, PostgreSQL, MySQL, MariaDB를 대상으로 수행되었습니다.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: '제공자: {{provider}}',
                    package_type:
                        '패키지: Drizzle 스키마(schema.ts + drizzle.config.ts)',
                    generating: 'Drizzle 패키지 생성 중…',
                    success: 'Drizzle 패키지가 생성되었습니다.',
                    generated_files: '생성된 파일({{count}})',
                    notes_heading: '메모',
                    warnings_heading: '경고 ({{count}})',
                    adaptations_heading_one: '기술적 적응',
                    adaptations_heading_other: '기술적 적응 ({{count}})',
                    path_label: '경로: {{path}}',
                    unknown_note:
                        '추가 보내기 메모가 반환되었지만 지역화할 수 없습니다.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'ZIP 다운로드',
                    retry: '다시 시도',
                    error_semantic: 'Drizzle 패키지를 생성할 수 없습니다.',
                    error_unauthenticated:
                        'Drizzle 패키지를 보내려면 로그인해야 합니다.',
                    error_invalid_request:
                        '다이어그램을 내보낼 수 없습니다. 유효하지 않거나 너무 클 수 있습니다.',
                    error_rate_limited:
                        '내보내기 요청이 너무 많습니다. 잠시 후 다시 시도하세요.',
                    error_unexpected:
                        '서버에서 Drizzle 내보내기에 실패했습니다. 다시 시도해 주세요.',
                    error_network:
                        '서버에 연결할 수 없습니다. 연결을 확인한 뒤 다시 시도해 주세요.',
                    error_unsafe_path:
                        '내보내기에 안전하지 않은 파일 경로가 포함되어 다운로드되지 않았습니다.',
                    error_empty_files: '내보내기에 파일이 포함되지 않았습니다.',
                    error_invalid_package:
                        '생성된 패키지가 잘못되어 다운로드하지 않았습니다.',
                    errors: {
                        unsupported_database:
                            '이 데이터베이스 유형에서는 Drizzle 보내기를 사용할 수 없습니다.',
                        empty_diagram:
                            '다이어그램에 내보낼 수 있는 테이블이 없습니다.',
                        unsupported_structural_field:
                            '«{{path}}»의 기본 키 또는 구조 필드는 Drizzle에서 표현할 수 없습니다.',
                        mysql_catalog_collision:
                            '여러 MySQL catalog가 동일한 물리 테이블 «{{path}}»을(를) 포함하고 있어 하나의 Drizzle MySQL 스키마로 안전하게 평탄화할 수 없습니다.',
                        mariadb_catalog_collision:
                            '여러 MariaDB catalog가 동일한 물리 테이블 «{{path}}»을(를) 포함하고 있어 하나의 Drizzle MariaDB 스키마로 안전하게 평탄화할 수 없습니다.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Laravel 마이그레이션을 내보내는 방법을 선택하세요.',
                    explanation:
                        '현재 다이어그램에서 Laravel 마이그레이션 파일 ZIP을 생성합니다.',
                    filename_label: '파일 이름: {{filename}}',
                    laravel_version: 'Laravel 버전',
                    version_recommended: '권장',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Legacy 버전',
                    legacy_warning_description:
                        '이 Laravel 버전은 더 이상 보안 수정을 받지 않습니다. 마이그레이션 구조는 검사하지만, 이 버전에서의 실행은 더 이상 자동으로 테스트하지 않습니다.',
                    include_indexes: '테이블 인덱스 포함',
                    include_indexes_description:
                        '명시적 테이블 인덱스 정의를 내보냅니다.\n필드 수준 고유 제약은 항상 포함됩니다.',
                    include_foreign_keys: '외래 키 포함',
                    include_foreign_keys_description:
                        '외래 키 마이그레이션 파일을 별도로 내보냅니다.',
                    export: '내보내기',
                    generating: 'Laravel 마이그레이션 생성 중...',
                    error: 'Laravel 마이그레이션을 내보낼 수 없습니다. 다시 시도하세요.',
                    error_unauthenticated:
                        'Laravel 마이그레이션을 내보내려면 로그인해야 합니다.',
                    error_forbidden: '이 다이어그램을 내보낼 권한이 없습니다.',
                    error_not_found: '이 다이어그램을 찾을 수 없습니다.',
                    error_empty: '이 다이어그램에는 내보낼 테이블이 없습니다.',
                    error_invalid:
                        '다이어그램을 내보낼 수 없습니다. 스키마를 확인한 뒤 다시 시도하세요.',
                    error_network:
                        '서버에 연결할 수 없습니다. 네트워크를 확인한 뒤 다시 시도하세요.',
                },
            },
        },

        export_dialog: {
            title: '보내기',
            description: '다이어그램을보낼 형식을 선택하세요.',
            schema_code_section: '스키마 / 코드',
            visual_section: '시각',
            sql: {
                title: 'SQL',
                description: '현재 다이어그램용 데이터베이스 DDL 스크립트',
                description_generic: '데이터베이스 DDL 스크립트',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    '파일보내기는 곧 제공됩니다. 사이드 패널에서 DBML을 보고 복사할 수 있습니다.',
            },
            diagram_json: {
                title: '다이어그램 JSON',
                description: '이식 가능한 FoxalDB 다이어그램 파일',
            },
            laravel_migrations: {
                title: 'Laravel 마이그레이션',
                description: 'Laravel 마이그레이션 ZIP 파일',
            },
            png: {
                title: 'PNG',
                description: '래스터 이미지',
            },
            jpg: {
                title: 'JPG',
                description: '래스터 이미지',
            },
            svg: {
                title: 'SVG',
                description: '벡터 이미지',
            },
        },

        export_sql_dialog: {
            title: 'SQL로 내보내기',
            description: '다이어그램 스키마를 {{databaseType}} SQL로 내보내기',
            close: '닫기',
            loading: {
                text: '{{databaseType}} SQL을 AI가 생성하고 있습니다...',
                description: '30초 정도 걸릴 수 있습니다.',
            },
            error: {
                message: 'SQL 생성에 실패하였습니다. 잠시후 다시 시도해주세요.',
                description:
                    '당신의 OPENAI_TOKEN가 있는 경우, <0>여기에서</0> 메뉴얼을 참고하여 사용하실 수 있습니다.',
            },
        },

        create_relationship_dialog: {
            title: '연관 관계 생성',
            primary_table: '주 테이블',
            primary_field: '주 필드',
            referenced_table: '참조 테이블',
            referenced_field: '참조 필드',
            primary_table_placeholder: '테이블 선택',
            primary_field_placeholder: '필드 선택',
            referenced_table_placeholder: '테이블 선택',
            referenced_field_placeholder: '필드 선택',
            no_tables_found: '테이블을 찾을 수 없습니다',
            no_fields_found: '필드를 찾을 수 없습니다',
            create: '생성',
            cancel: '취소',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: '이 스키마는 {{detected}}처럼 보이지만, 이 다이어그램은 {{selected}}입니다.',
                    description:
                        '서로 다른 데이터베이스 간 가져오기는 아직 지원되지 않습니다.',
                    cancel: '취소',
                },
                ambiguous: {
                    description:
                        'SQL 방언을 자동으로 식별할 수 없습니다. 현재 {{selected}} 다이어그램에 이 스키마를 어떻게 해석할지 확인하세요.',
                },
            },
        },
        new_table_schema_dialog: {
            title: '스키마 선택',
            description:
                '현재 여러 스키마가 표시됩니다. 새 테이블을 위해 하나를 선택합니다.',
            cancel: '취소',
            confirm: 'Confirm',
        },

        update_table_schema_dialog: {
            title: '스키마 변경',
            description: '"{{tableName}}" 테이블 스키마를 수정합니다',
            cancel: '취소',
            confirm: '변경',
        },

        create_table_schema_dialog: {
            title: '새 스키마 생성',
            description:
                '아직 스키마가 없습니다. 테이블을 정리하기 위해 첫 번째 스키마를 생성하세요.',
            create: '생성',
            cancel: '취소',
        },
        entry_flow: {
            errors: {
                open_diagram_failed:
                    '이 다이어그램을 열 수 없습니다. 연결을 확인하고 다시 시도하세요.',
                load_local_failed:
                    '이 기기의 다이어그램을 불러올 수 없습니다. 다시 시도하세요.',
                load_remote_failed:
                    '온라인 다이어그램을 불러올 수 없습니다. 다시 시도하세요.',
                session_restore_failed:
                    '세션을 복원할 수 없습니다. 다시 시도하세요.',
            },
            recovery: {
                retry: '다시 시도',
            },
        },
        export_diagram_dialog: {
            title: '다이어그램 내보내기',
            description: '내보낼 형식을 선택해주세요:',
            format_json: 'JSON',
            cancel: '취소',
            export: '내보내기',
            error: {
                title: '다이어그램 내보내기 오류',
                description: '문제가 발생했습니다. 다시 시도해 주세요.',
            },
        },
        import_diagram_dialog: {
            title: '다이어그램 복원',
            description:
                '다이어그램 백업 JSON 파일을 업로드하세요. 새 다이어그램을 만들며, 열린 다이어그램을 대체하거나 병합하지 않습니다.',
            cancel: '취소',
            import: '복원',
            error: {
                title: '다이어그램을 복원할 수 없습니다',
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
            one_to_one: '일대일 (1:1)',
            one_to_many: '일대다 (1:N)',
            many_to_one: '다대일 (N:1)',
            many_to_many: '다대다 (N:N)',
        },

        canvas_context_menu: {
            new_table: '새 테이블',
            new_view: '새 뷰',
            new_relationship: '새 연관관계',
            new_area: '새 영역',
            new_note: '새 메모',
        },

        table_node_context_menu: {
            edit_table: '테이블 수정',
            duplicate_table: '테이블 복제',
            delete_table: '테이블 삭제',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: '영역으로 이동',
            no_area: '영역 없음',
        },

        snap_to_grid_tooltip: '그리드에 맞추기 ({{key}}를 누른채 유지)',

        editing_conflict: {
            one: '{{name}}도 이것을 편집하고 있습니다.',
            two: '{{name1}} 및 {{name2}}도 이것을 편집하고 있습니다.',
            many: '{{name}} 외 {{count}}명도 이것을 편집하고 있습니다.',
            fallback_name: '공동 작업자',
            last_writer_wins:
                '변경 사항은 잠기지 않습니다. 마지막으로 저장된 편집이 적용됩니다.',
        },

        tool_tips: {
            double_click_to_edit: '더블클릭하여 편집',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: '데이터베이스 다이어그램을 설계하고, 시각화하고, 공유하세요.',
                support:
                    '브라우저에서 바로 시작하거나, 로그인하여 다이어그램을 온라인에 저장하고 협업하세요.',
                guest_note:
                    '계정이 없으면 다이어그램은 이 브라우저에 남습니다.',
                online_diagram: '이 온라인 다이어그램을 열려면 로그인하세요.',
            },
            dialog: {
                account_title: '계정',
                login_title: 'FoxalDB에 로그인',
                register_title: 'FoxalDB 계정 만들기',
                account_description: '현재 세션을 관리합니다.',
                login_description:
                    '로그인하여 더 많은 다이어그램을 저장하고 동기화하세요.',
                register_description:
                    '계정을 만들어 더 많은 다이어그램을 저장하세요.',
                checking_session: '세션 확인 중...',
                continue_without_account: '계정 없이 계속',
                back: '뒤로',
            },
            login: {
                title: '로그인',
                email_label: '이메일',
                password_label: '비밀번호',
                submit: '로그인',
                submitting: '로그인 중...',
                switch_to_register: '회원가입',
                forgot_password: '비밀번호를 잊으셨나요?',
                no_account: '계정이 없으신가요?',
            },
            password_visibility: {
                show: '비밀번호 표시',
                hide: '비밀번호 숨기기',
            },
            register: {
                title: '회원가입',
                first_name_label: '이름',
                last_name_label: '성',
                email_label: '이메일',
                password_label: '비밀번호',
                password_confirmation_label: '비밀번호 확인',
                submit: '계정 만들기',
                submitting: '계정 생성 중...',
                switch_to_login: '로그인',
                already_have_account: '이미 계정이 있으신가요?',
                accept_terms:
                    '<terms>이용약관</terms>에 동의하며 <privacy>개인정보 처리방침</privacy>을 읽었음을 확인합니다.',
                accept_terms_required: '계정을 만들려면 이용약관에 동의하세요.',
            },
            account: {
                signed_in_as: '로그인됨',
                logout: '로그아웃',
                back_to_editor: '편집기로 돌아가기',
            },
            settings: {
                title: '사용자 설정',
                description: '개인 정보와 비밀번호를 업데이트하세요.',
                change_password_heading: '비밀번호 변경',
                current_password_label: '현재 비밀번호',
                new_password_label: '새 비밀번호',
                password_confirmation_label: '새 비밀번호 확인',
                first_name_label: '이름',
                last_name_label: '성',
                email_label: '이메일 주소',
                email_change_password_hint:
                    '이메일 주소를 변경하려면 현재 비밀번호를 입력하세요. 새 주소는 인증해야 합니다.',
                email_change_success_description:
                    '이메일 주소가 업데이트되었습니다. 인증된 이메일이 필요한 기능을 사용하기 전에 새 주소를 인증하세요.',
                submit: '변경 사항 저장',
                submitting: '저장 중...',
                success_title: '프로필이 업데이트되었습니다',
                success_description: '프로필이 저장되었습니다.',
                diagram_creation: {
                    heading: '새 다이어그램',
                    description:
                        '로그인한 상태에서 다이어그램을 만들 때 FoxalDB는 기본 저장 위치를 사용하거나 매번 물을 수 있습니다.',
                    ask_each_time: '매번 물어보기',
                    prefer_device: '기본값: 이 기기(브라우저)',
                    prefer_online: '기본값: 내 FoxalDB 계정(온라인)',
                    saving: '기본 설정 저장 중…',
                    reset_success_title: '기본 설정이 업데이트되었습니다',
                    reset_success_description:
                        '다음에 다이어그램을 만들 때 저장 위치를 묻습니다.',
                    save_error_title: '기본 설정을 저장할 수 없습니다',
                    save_error_description:
                        '기본 설정을 업데이트할 수 없습니다. 다시 시도하세요.',
                },
                danger_zone: {
                    title: '위험 영역',
                    description:
                        '접근은 즉시 중단됩니다. 온라인 계정 데이터는 90일 동안 복원할 수 있습니다. 그 후에는 영구적으로 삭제됩니다.',
                    device_warning:
                        '이 기기에만 저장된 다이어그램은 FoxalDB 계정을 닫아도 삭제되지 않습니다.',
                    delete_account: '계정 삭제',
                    confirm_title: '계정 삭제',
                    confirm_description:
                        '접근은 즉시 종료됩니다. 이 계정과 복원 가능한 온라인 다이어그램은 90일 동안 되돌릴 수 있습니다. 그 후 계정은 영구적으로 삭제됩니다. 이 기기에만 저장된 다이어그램은 이 브라우저에 남습니다.',
                    current_password_label: '현재 비밀번호',
                    current_password_invalid:
                        '현재 비밀번호가 올바르지 않습니다.',
                    submit: '계정 삭제',
                    submitting: '계정을 삭제하는 중...',
                    failure: '계정을 삭제하지 못했습니다. 다시 시도하세요.',
                },
            },
            account_recovery: {
                recoverable_description:
                    '이 주소는 최근에 삭제된 계정과 연결되어 있습니다.',
                recoverable_until: '이 계정은 {{date}}까지 복원할 수 있습니다.',
                restore_action: '내 계정 복원',
                requesting: '보내는 중...',
                instructions_sent:
                    '이 계정을 복원할 수 있다면 복구 안내를 이 이메일 주소로 보냈습니다.',
                unavailable: '이 주소로는 계정을 만들 수 없습니다.',
                request_error:
                    '복구 안내를 보내지 못했습니다. 다시 시도하세요.',
                page_title: 'FoxalDB — 계정 복원',
                confirm_title: '계정 복원',
                confirm_description:
                    '복원하면 계정이 다시 활성화되고 복원 가능한 온라인 다이어그램이 돌아옵니다. 이후에는 로그인해야 합니다.',
                restoring: '복원하는 중...',
                restored_title: '계정이 복원되었습니다.',
                restored_description:
                    '계속하려면 기존 비밀번호로 로그인하세요.',
                sign_in: '로그인',
                invalid_title: '이 복원 링크는 유효하지 않거나 만료되었습니다.',
                invalid_description:
                    '가입 페이지에서 새 복원 메일을 요청하세요.',
            },
            nav: {
                sign_in: '로그인',
                logout: '로그아웃',
                loading: '...',
                user_menu: '계정',
                settings: '설정',
                change_language: '언어',
            },
            pages: {
                login_title: 'FoxalDB — 로그인',
                register_title: 'FoxalDB — 회원가입',
                checking_session: '세션 확인 중…',
            },
            verify: {
                page_title: 'FoxalDB — 이메일 확인',
                title: '이메일을 확인하세요',
                description:
                    'FoxalDB 온라인 기능을 사용하기 전에 이메일 주소를 확인하세요. 다시 보내거나 로그아웃할 수 있도록 로그인 상태가 유지됩니다.',
                email_label: '이메일',
                resend: '이메일 다시 보내기',
                sending: '보내는 중…',
                sent: '확인 이메일을 보냈습니다.',
                resend_failure:
                    '확인 이메일을 보내지 못했습니다. 다시 시도하세요.',
                cooldown: '{{seconds}}초 후에 다시 보낼 수 있습니다.',
                verified_title: '이메일이 확인되었습니다',
                verified_description:
                    '이메일 주소가 확인되었습니다. FoxalDB 온라인 기능을 사용할 수 있습니다.',
                verified_continue: '계속',
                invalid_title: '확인 링크가 유효하지 않습니다',
                invalid_description:
                    '이 링크는 유효하지 않거나 만료되었습니다. 로그인 상태라면 새 이메일을 요청하세요.',
                sign_in: '로그인',
                logout: '로그아웃',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — 비밀번호 찾기',
                    title: '비밀번호를 잊으셨나요?',
                    description:
                        'FoxalDB 계정 이메일을 입력하세요. 계정이 있으면 재설정 링크를 보냅니다.',
                    email_label: '이메일',
                    send: '링크 보내기',
                    sending: '보내는 중…',
                    sent: '해당 이메일에 계정이 있으면 재설정 링크를 보냈습니다.',
                    back_to_sign_in: '로그인으로 돌아가기',
                },
                reset: {
                    page_title: 'FoxalDB — 비밀번호 재설정',
                    title: '비밀번호 재설정',
                    email_label: '이메일',
                    password_label: '새 비밀번호',
                    password_confirmation_label: '새 비밀번호 확인',
                    submit: '비밀번호 재설정',
                    submitting: '재설정 중…',
                    success_title: '비밀번호 업데이트됨',
                    success_description:
                        '비밀번호가 재설정되었습니다. 새 비밀번호로 로그인하세요.',
                    invalid_title: '링크가 유효하지 않음',
                    invalid_description:
                        '재설정 링크가 유효하지 않거나 만료되었습니다. 새 링크를 요청하세요.',
                    sign_in: '로그인',
                },
                errors: {
                    rate_limit:
                        '요청이 너무 많습니다. 잠시 후 다시 시도하세요.',
                    server: '요청을 완료할 수 없습니다. 다시 시도하세요.',
                },
            },
            errors: {
                first_name_required: '이름은 필수입니다.',
                last_name_required: '성은 필수입니다.',
                generic: '문제가 발생했습니다.',
            },
        },

        dbml: {
            ref_format: {
                label: '참조 스타일',
                inline: '인라인 참조',
                standard: '표준 참조',
                show_inline: '인라인 참조 표시',
                show_standard: '표준 참조 표시',
                hint: 'DBML에서 관계를 작성하는 방식을 선택하세요.',
            },
        },

        merge_wizard: {
            title: '병합',
            description: '비교할 원본',
            source_label: '원본',
            source_hint: '형식은 자동으로 감지됩니다.',
            choose_file: '파일 가져오기',
            change_file_aria: '선택한 파일: {{name}}. 다른 파일을 선택하세요.',
            analyzing: '원본을 감지하는 중…',
            detection: {
                unsupported_description:
                    '이 형식은 병합에서 지원되지 않습니다.',
            },
            compare: '비교',
            comparing: '비교하는 중…',
            cancel: '취소',
            applying: '적용하는 중…',
            applied: '병합을 적용했습니다',
            unavailable: '병합은 저장된 다이어그램에서 사용할 수 있습니다.',
            include_deletions: {
                label: '삭제 제안',
                description:
                    '비교한 원본에 없는 요소를 다이어그램에서 제거하도록 제안합니다.',
                warning:
                    '일부만 담긴 원본은 포함되지 않은 요소의 삭제를 제안할 수 있습니다.',
                warning_info_aria: '부분 원본 삭제 관련 정보',
            },
            errors: {
                unable_to_detect: '이 원본을 인식할 수 없습니다.',
                unsupported_source: '이 원본은 지원되지 않습니다.',
                unsupported_file_extension: '이 파일 형식은 지원되지 않습니다.',
                malformed_source: '이 원본을 읽을 수 없습니다.',
                invalid_diagram_json:
                    '다이어그램 JSON이 유효하지 않습니다. 파일을 확인한 후 다시 시도하세요.',
                malformed_archive: '이 아카이브를 읽을 수 없습니다.',
                unreadable_file: '선택한 파일을 읽을 수 없습니다.',
                file_too_large: '이 파일은 너무 큽니다.',
                malformed_diagram: '이 원본을 비교할 수 없습니다.',
                database_type_mismatch:
                    '이 원본은 다이어그램 데이터베이스와 맞지 않습니다.',
                payload_too_large: '비교 내용이 너무 큽니다.',
                analysis_failed: '비교에 실패했습니다.',
                rate_limit: '비교가 너무 많습니다. 잠시 후 다시 시도하세요.',
                unauthenticated: '비교하려면 로그인하세요.',
                forbidden: '이 다이어그램은 비교할 수 없습니다.',
                unexpected: '비교에 실패했습니다.',
                autosave_failed:
                    '비교하기 전에 다이어그램을 저장하지 못했습니다.',
                stale_comparison:
                    '다이어그램이 변경되었습니다. 다시 비교하세요.',
                incomplete_selection:
                    '이 비교는 최신이 아닙니다. 다시 비교하세요.',
                project_unreadable: '이 프로젝트를 읽을 수 없습니다.',
                invalid_resolution: '계속하려면 올바른 옵션을 선택하세요.',
            },
            apply_errors: {
                malformed_diagram: '병합을 적용할 수 없습니다.',
                database_type_mismatch:
                    '이 원본이 다이어그램의 데이터베이스와 일치하지 않습니다.',
                payload_too_large: '병합이 너무 큽니다.',
                unsupported_source: '이 원본은 지원되지 않습니다.',
                analysis_failed: '병합에 실패했습니다.',
                rate_limit:
                    '병합 시도가 너무 많습니다. 잠시 후 다시 시도하세요.',
                unauthenticated: '병합하려면 로그인하세요.',
                forbidden: '이 다이어그램을 병합할 수 없습니다.',
                unexpected: '병합에 실패했습니다.',
            },
            preview: {
                canvas_aria: '스키마 병합 다이어그램 미리보기',
            },
            result: {
                summary: '병합하기 전에 변경 내용을 검토하세요.',
                change_legend_aria: '변경 아이콘 안내',
                change_legend_title: '범례',
                operation_detail_aria: '변경 세부 정보',
                changes: '변경',
                preview: '미리보기',
                no_differences: '차이점이 없습니다',
                done: '완료',
                views_not_compared:
                    '이 원본 형식은 뷰를 안정적으로 비교할 수 없습니다.',
                analysis_error: '이 비교를 검토할 수 없습니다.',
                empty_section: '변경 없음',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '속성 {{count}}개가 변경됨',
                properties_changed_other: '속성 {{count}}개가 변경됨',
                merge_one: '변경 {{count}}개 병합',
                merge_other: '변경 {{count}}개 병합',
                select_change: '변경 선택: {{description}}',
                select_all_section: '{{section}} 변경 모두 선택',
                attribute_changed: '{{attribute}} 변경됨',
                empty_value: '없음',
                sections: {
                    table: '테이블',
                    field: '필드',
                    relationship: '관계',
                    index: '인덱스',
                    check: 'CHECK 제약 조건',
                    view: '뷰',
                },
                merge_disabled_empty: '병합할 변경을 하나 이상 선택하세요.',
                merge_disabled_conflict:
                    '병합하기 전에 선택한 충돌을 해결하세요.',
                merge_disabled_conflicts_one:
                    '병합하기 전에 충돌 {{count}}개를 해결해야 합니다.',
                merge_disabled_conflicts_other:
                    '병합하기 전에 충돌 {{count}}개를 해결해야 합니다.',
                section_conflict: '이 범주에 해결해야 할 충돌이 있습니다.',
                pk_confirm_title: '기본 키 변경 확인',
                pk_confirm_description:
                    '이 병합은 복합 기본 키를 줄이며 테이블 고유성 규칙을 바꿀 수 있습니다.',
                pk_confirm_tables: '영향받는 테이블: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        '삭제가 꺼져 있어 기존 CHECK 제약 조건이 유지됩니다. 독립적인 추가일 때만 선택하세요.',
                    ambiguous_index_replacement:
                        '삭제가 꺼져 있어 기존 인덱스가 유지됩니다. 독립적인 추가일 때만 선택하세요.',
                    invalid_check:
                        '이 CHECK 식은 유효하지 않아 적용할 수 없습니다.',
                    unresolved_check:
                        '이 제약 조건이 사용하는 열을 확인할 수 없습니다.',
                    check_resource_limit:
                        '이 CHECK 식은 너무 커서 분석할 수 없으며 적용할 수 없습니다.',
                    surviving_check_requires_deletion:
                        '이 변경에는 CHECK 제약 조건 삭제가 필요합니다.',
                    surviving_check_blocks_field_change:
                        '유지되는 CHECK 제약 조건을 삭제할 수 없어 이 변경이 차단되었습니다.',
                    unresolved_check_requires_deletion:
                        '이 변경에는 확인되지 않은 CHECK 제약 조건 삭제가 필요합니다.',
                    unresolved_check_blocks_field_change:
                        '확인되지 않은 CHECK 제약 조건의 호환성을 입증할 수 없어 이 변경이 차단되었습니다.',
                    unresolved_check_conflicts_with_field_change:
                        '이 작업은 선택된 다른 변경과 호환되지 않습니다.',
                    mutual_field_check:
                        '이 새 필드 검사는 서로 의존하므로 둘 다 선택해야 합니다.',
                    blocked_prerequisite: '이 변경은 차단된 작업에 의존합니다.',
                    composite_primary_key_reduction:
                        '이 변경은 복합 기본 키를 줄입니다.',
                    composite_primary_key_change:
                        '이 변경은 복합 기본 키를 수정합니다.',
                    active_conflict:
                        '이 작업은 선택된 다른 변경과 호환되지 않습니다.',
                    blocked: '이 작업은 적용할 수 없습니다.',
                },
                change: {
                    add: '추가',
                    modify: '수정',
                    rename: '이름 변경',
                    delete: '삭제',
                },
                action_description: {
                    add: '{{label}} 추가',
                    modify: '{{label}} 수정',
                    rename: '{{from}}을(를) {{to}}(으)로 이름 변경',
                    delete: '{{label}} 삭제',
                },
                entity: {
                    table: '테이블 {{name}}',
                    view: '뷰 {{name}}',
                },
                cardinality: {
                    one: '하나',
                    many: '여러',
                },
                attributes: {
                    type: '형식',
                    nullable: '널 허용',
                    primaryKey: '기본 키',
                    unique: '고유',
                    increment: '자동 증가',
                    isArray: '배열',
                    length: '길이',
                    precision: '정밀도',
                    scale: '스케일',
                    default: '기본값',
                    comment: '설명',
                    check: '검사',
                    collation: '데이터 정렬',
                    name: '이름',
                    onDelete: '삭제 시',
                    onUpdate: '업데이트 시',
                    sourceCardinality: '원본 카디널리티',
                    targetCardinality: '대상 카디널리티',
                    materialized: '구체화됨',
                    indexes: '인덱스가 변경됨',
                    checks: '검사가 변경됨',
                    dependencies: '종속성이 변경됨',
                    sourceFields: '원본 필드가 변경됨',
                    targetFields: '대상 필드가 변경됨',
                },
            },
        },

        legal: {
            nav: {
                label: '법적 정보',
                legal: '법적 고지',
                privacy: '개인정보 처리방침',
                terms: '이용약관',
                source: '소스 코드',
                home: '홈',
            },
            last_updated: '최종 업데이트: {{date}}',
            pages: {
                legal_title: 'FoxalDB 법적 고지',
                privacy_title: 'FoxalDB 개인정보 처리방침',
                terms_title: 'FoxalDB 이용약관',
            },
        },

        language_select: {
            change_language: '언어',
        },

        on: '켜기',
        off: '끄기',
    },
};

export const ko_KRMetadata: LanguageMetadata = {
    name: 'Korean (South Korea)',
    nativeName: '한국어 (대한민국)',
    code: 'ko_KR',
    countryCode: 'kr',
};
