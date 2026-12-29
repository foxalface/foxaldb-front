import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/pt_BR';
import { djangoExportNoteMessages } from '../django-export-notes/pt_BR';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/pt_BR';

export const pt_BR: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Obrigatório',
            required_fields: 'Preencha os campos obrigatórios.',
            invalid_fields: 'Alguns campos precisam da sua atenção.',
            invalid_email: 'Informe um e-mail válido.',
            password_confirmation: 'As senhas não coincidem.',
            invalid: 'Verifique este campo.',
            too_short: 'Isto é curto demais.',
            too_long: 'Isto é longo demais.',
            already_used: 'Isto já está em uso.',
        },
        errors: {
            network:
                'Problema de rede. Verifique sua conexão e tente novamente.',
            forbidden: 'Você não tem permissão para fazer isso.',
            not_found: 'Não encontramos isso.',
            server: 'Algo deu errado do nosso lado. Tente novamente.',
            too_many_requests:
                'Muitas solicitações. Aguarde e tente novamente.',
            unauthenticated: 'Entre para continuar.',
            session_expired: 'Sua sessão expirou. Entre novamente.',
            invalid_credentials: 'O e-mail ou a senha está incorreto.',
            generic: 'Algo deu errado. Tente novamente.',
        },
        toast: {
            close: 'Fechar',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Os tipos de campo não são compatíveis',
            incompatible_fields_description:
                'Relações só podem ser criadas entre tipos de campo compatíveis',
        },
        dbml_toasts: {
            generate_failed_title: 'A exportação DBML falhou',
            generate_failed_description: 'Não foi possível gerar o DBML.',
            empty_field_names:
                'Campos sem nome em {{tables}} ficaram de fora da exportação DBML.',
        },
        editor_sidebar: {
            tables: 'Tabelas',
            refs: 'Refs',
            dependencies: 'Dependências',
            custom_types: 'Tipos Personalizados',
            conversations: 'Conversas',
            conversations_unread_aria:
                '{{count}} mensagens não lidas em conversas',
            visuals: 'Visuais',
            activities: 'Atividade',
            share: 'Compartilhar',
            tags: 'Tags',
            filters: 'Filtros',
        },
        menu: {
            actions: {
                diagram: 'Diagrama',
                new: 'Novo...',
                open: 'Abrir...',
                save: 'Salvar',
                import: 'Importar Banco de Dados',
                export: 'Exportar...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'Exportar SQL',
                export_as: 'Exportar como',
                merge: 'Mesclar...',
                delete_diagram: 'Excluir',
            },
            edit: {
                edit: 'Editar',
                undo: 'Desfazer',
                redo: 'Refazer',
                clear: 'Limpar',
            },
            view: {
                view: 'Visualizar',
                show_sidebar: 'Mostrar Barra Lateral',
                hide_sidebar: 'Ocultar Barra Lateral',
                hide_cardinality: 'Ocultar Cardinalidade',
                show_cardinality: 'Mostrar Cardinalidade',
                hide_field_attributes: 'Ocultar Atributos de Campo',
                show_field_attributes: 'Mostrar Atributos de Campo',
                zoom_on_scroll: 'Zoom ao Rolar',
                show_views: 'Visualizações do Banco de Dados',
                theme: 'Tema',
                show_dependencies: 'Mostrar Dependências',
                hide_dependencies: 'Ocultar Dependências',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'Ajuda',
                docs_website: 'Documentação',
                join_discord: 'Junte-se a nós no Discord',
            },
        },

        delete_diagram_alert: {
            title: 'Excluir diagrama',
            description:
                'Esta ação não pode ser desfeita. Isso excluirá permanentemente o diagrama.',
            description_online:
                'Este diagrama será excluído e poderá ser recuperado por 90 dias. Depois disso, ele será excluído permanentemente.',
            cancel: 'Cancelar',
            delete: 'Excluir',
            delete_failed: 'Não foi possível excluir o diagrama.',
        },

        clear_diagram_alert: {
            title: 'Limpar Diagrama',
            description:
                'Esta ação não pode ser desfeita. Isso excluirá permanentemente todos os dados do diagrama.',
            cancel: 'Cancelar',
            clear: 'Limpar',
        },

        diagram_save: {
            failed: 'Não foi possível salvar suas alterações.',
            duplicate_tag_name: 'Já existe uma tag com este nome.',
            duplicate_saved_filter_name:
                'Já existe um filtro salvo com este nome.',
            stale_saved_filter: 'Outra pessoa alterou este filtro salvo.',
            invalid_saved_filter: 'Este filtro salvo é inválido.',
        },

        diagram_access: {
            removed: {
                title: 'Acesso removido',
                description: 'Você não tem mais acesso a este diagrama.',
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
            title: 'Organizar Diagrama Automaticamente',
            description:
                'Esta ação reorganizará todas as tabelas no diagrama. Deseja continuar?',
            reorder: 'Organizar Automaticamente',
            cancel: 'Cancelar',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Falha na cópia',
                description: 'Área de transferência não suportada',
            },
            failed: {
                title: 'Falha na cópia',
                description: 'Algo deu errado. Por favor, tente novamente.',
            },
        },

        theme: {
            system: 'Sistema',
            light: 'Claro',
            dark: 'Escuro',
        },

        zoom: {
            on: 'Ativado',
            off: 'Desativado',
        },

        last_saved: 'Última vez salvo',
        saved: 'Salvo',
        loading_diagram: 'Carregando diagrama...',
        deselect_all: 'Desmarcar Todos',
        select_all: 'Selecionar Todos',
        delete: 'Excluir',
        clear: 'Limpar',
        show_more: 'Mostrar Mais',
        show_less: 'Mostrar Menos',
        copy_to_clipboard: 'Copiar para a Área de Transferência',
        copied: 'Copiado!',

        tags: {
            title: 'Tags',
            assign: 'Atribuir tags',
            search: 'Pesquisar uma tag',
            no_results: 'Nenhuma tag correspondente',
            create_tag: 'Criar tag',
            open_tags_panel: 'Abrir painel de tags',
            empty_state: {
                title: 'Nenhuma tag',
                description:
                    'Tags rotulam tabelas, views, campos e relacionamentos para filtrar o diagrama.',
                search_description: 'Tente outro termo de busca.',
            },
            create_dialog: {
                title: 'Criar tag',
                description: 'Os nomes das tags devem ser únicos no diagrama.',
                cancel: 'Cancelar',
                confirm_create: 'Criar',
                confirm_create_and_assign: 'Criar e atribuir',
                create_options: 'Mais opções de criação',
            },
        },
        side_panel: {
            view_all_options: 'Ver todas as Opções...',
            search_placeholder: 'Pesquisar...',
            tags_section: {
                title: 'Tags',
                add_tag: 'Adicionar uma tag',
                search: 'Pesquisar uma tag',
                collapse: 'Recolher tudo',
                clear: 'Limpar filtro',
                no_results: 'Nenhuma tag corresponde à sua pesquisa.',
                empty_state: {
                    title: 'Nenhuma tag',
                    description:
                        'As tags identificam tabelas, visões, campos e relacionamentos para filtrar o diagrama.',
                },
                name_placeholder: 'Nome da tag',
                save_name: 'Salvar o nome da tag',
                empty_name: 'Informe um nome de tag.',
                name_too_long:
                    'Nomes de tag podem ter no máximo 255 caracteres.',
                duplicate_name: 'Já existe uma tag com este nome.',
                actions: 'Ações da tag',
                rename: 'Renomear a tag',
                delete: 'Excluir a tag',
                assignments: 'Atribuições',
                assignment_count_one: '1 atribuição',
                assignment_count_other: '{{count}} atribuições',
                unused: 'Não usada',
                no_assignments: 'Nenhuma atribuição',
                remove_assignment: 'Remover a atribuição de {{name}}',
                locate: 'Localizar {{name}}',
                hidden: '{{name}} está oculto pelos filtros atuais.',
                groups: {
                    tables: 'Tabelas',
                    views: 'Visões',
                    fields: 'Campos',
                    relationships: 'Relacionamentos',
                },
                delete_dialog: {
                    title: 'Excluir a tag',
                    description:
                        'A tag "{{name}}" será excluída, junto com {{count}} atribuições. Os filtros que usam esta tag podem mudar. Tabelas, visões, campos e relacionamentos não são excluídos.',
                    confirm: 'Excluir a tag',
                    cancel: 'Cancelar',
                },
            },
            filters_section: {
                title: 'Filtros',
                match_label: 'Correspondência',
                match: {
                    any: 'Qualquer',
                    all: 'Todas',
                    none: 'Nenhuma',
                    any_hint: 'Pelo menos uma tag selecionada',
                    all_hint: 'Todas as tags selecionadas',
                    none_hint: 'Nenhuma das tags selecionadas',
                },
                summary: {
                    no_constraint: 'Nenhuma restrição de tag',
                    selected: '{{count}} selecionadas',
                },
                clear: 'Limpar',
                empty: 'Nenhuma tag neste diagrama',
                tabs: {
                    schemas: 'Esquemas',
                },
                areas: {
                    no_constraint: 'Nenhuma restrição de área',
                    empty: 'Nenhuma área neste diagrama',
                    color: 'Cor da área',
                },
                schemas: {
                    no_constraint: 'Nenhuma restrição de esquema',
                    empty: 'Nenhum esquema neste diagrama',
                },
                query: {
                    empty: 'Nenhuma condição',
                    empty_state: {
                        title: 'Nenhum filtro',
                        description:
                            'Adicione uma condição ou um grupo para começar',
                        add_condition: 'Adicionar condição',
                        add_group: 'Adicionar grupo',
                    },
                    add: 'Adicionar',
                    add_condition: 'Condição',
                    add_group: 'Grupo',
                    delete_all: 'Excluir tudo',
                    delete_condition: 'Excluir condição',
                    delete_group: 'Excluir grupo',
                    remove: 'Excluir',
                    status_active: 'Condição ativa',
                    status_incomplete: 'Condição incompleta não aplicada',
                    collapse_group: 'Recolher grupo',
                    expand_group: 'Expandir grupo',
                    group_incomplete_warning:
                        'Este grupo contém condições incompletas',

                    group_operator: 'Operador do grupo',
                    views_hidden:
                        'As visualizações estão ocultas pelo menu Visualizar. Este filtro ainda pode mirar visualizações, mas elas ficam fora da tela até que Visualizações do Banco de Dados seja ativado.',
                    too_complex:
                        'Este filtro é complexo demais. Simplifique-o antes de aplicá-lo.',
                    target: {
                        label: 'Alvo',
                        table: 'Tabela',
                        field: 'Campo',
                        relationship: 'Relacionamento',
                        view: 'Visualização',
                    },
                    property: {
                        label: 'Propriedade',
                        tag: 'Tag',
                        area: 'Área',
                        schema: 'Esquema',
                        name: 'Nome',
                    },
                    operator: {
                        label: 'Operador',
                        is_any_of: 'é qualquer um de',
                        is_all_of: 'é todos de',
                        is_none_of: 'não é nenhum de',
                        contains: 'contém',
                        does_not_contain: 'não contém',
                        starts_with: 'começa com',
                        ends_with: 'termina com',
                        is: 'é',
                        is_not: 'não é',
                    },
                    operator_group: {
                        and: 'E',
                        or: 'OU',
                    },
                    value: {
                        label: 'Valor',
                        tags: 'Tags',
                        areas: 'Áreas',
                        schemas: 'Esquemas',
                        name_placeholder: 'Nome',
                        select: 'Selecionar',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Escolher valores',
                        selected: '{{count}} selecionados',
                        empty_options: 'Nada para escolher',
                    },
                },
                saved: {
                    tab_editor: 'Editor',
                    tab_saved: 'Salvos',
                    custom_filter: 'Filtro personalizado',
                    save: 'Salvar',
                    save_as: 'Salvar como',
                    save_menu: 'Mais ações de salvamento',
                    saved_state: 'Salvo',
                    unsaved_changes: 'Alterações não salvas',
                    invalid: 'Filtro inválido',
                    invalid_tooltip:
                        'Este filtro salvo referencia algo que não existe mais.',
                    missing_reference:
                        'Esta condição referencia algo que não existe mais.',
                    definition_changed: 'O filtro salvo compartilhado mudou.',
                    detached:
                        'Este filtro salvo foi excluído. Salve-o como um novo filtro.',
                    reload: 'Recarregar',
                    search_placeholder: 'Pesquisar filtros...',
                    empty_title: 'Nenhum filtro salvo',
                    empty_description:
                        'Salve um filtro para reutilizá-lo neste diagrama.',
                    no_results: 'Nenhum filtro salvo corresponde à pesquisa.',
                    clear_search: 'Limpar',
                    active: 'Filtro ativo',
                    actions: 'Ações para {{name}}',
                    duplicate: 'Duplicar',
                    delete: 'Excluir',
                    delete_title: 'Excluir filtro salvo',
                    delete_description:
                        'O filtro salvo "{{name}}" será excluído.',
                    cancel: 'Cancelar',
                    name_label: 'Nome do filtro',
                    name_description: 'Escolha um nome para este filtro salvo.',
                    create_title: 'Salvar filtro',
                    save_as_title: 'Salvar como',
                    empty_name: 'Informe um nome.',
                    duplicate_name: 'Já existe um filtro salvo com este nome.',
                    name_too_long: 'Use no máximo 255 caracteres.',
                    unsaved_title: 'Alterações não salvas',
                    unsaved_description:
                        'O filtro atual tem alterações que não foram salvas.',
                    unsaved_confirm: 'Continuar',
                    unsaved_cancel: 'Cancelar',
                },
            },
            tables_section: {
                tables: 'Tabelas',
                add_table: 'Adicionar Tabela',
                add_view: 'Adicionar Visualização',
                filter: 'Filtrar',
                collapse: 'Colapsar Todas',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'Campos',
                    nullable: 'Permite Nulo?',
                    primary_key: 'Chave Primária',
                    indexes: 'Índices',
                    check_constraints: 'Restrições de verificação',
                    comments: 'Comentários',
                    no_comments: 'Sem comentários',
                    add_field: 'Adicionar Campo',
                    add_index: 'Adicionar Índice',
                    add_check: 'Adicionar verificação',
                    index_select_fields: 'Selecionar campos',
                    no_types_found: 'Nenhum tipo encontrado',
                    field_name: 'Nome',
                    field_type: 'Tipo',
                    field_actions: {
                        menu_title: 'Opções do campo',
                        attributes: 'Atributos',
                        title: 'Atributos do Campo',
                        open_discussion: 'Abrir conversa',
                        unique: 'Único',
                        auto_increment: 'Incremento Automático',
                        comments: 'Comentários',
                        no_comments: 'Sem comentários',
                        delete_field: 'Excluir Campo',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'Precisão',
                        scale: 'Escala',
                    },
                    index_actions: {
                        title: 'Atributos do Índice',
                        name: 'Nome',
                        unique: 'Único',
                        index_type: 'Tipo de Índice',
                        delete_index: 'Excluir Índice',
                    },
                    check_constraint_actions: {
                        title: 'Restrição de verificação',
                        expression: 'Expressão',
                        delete: 'Excluir restrição',
                    },
                    table_actions: {
                        title: 'Ações da Tabela',
                        open_discussion: 'Abrir conversa',
                        change_schema: 'Alterar Esquema',
                        add_field: 'Adicionar Campo',
                        add_index: 'Adicionar Índice',
                        duplicate_table: 'Duplicar tabela',
                        delete_table: 'Excluir Tabela',
                    },
                },
                empty_state: {
                    title: 'Sem tabelas',
                    description: 'Crie uma tabela para começar',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Filtrar',
                clear: 'Limpar filtro',
                no_results:
                    'Nenhuma referência encontrada correspondente ao seu filtro.',
                collapse: 'Colapsar Todas',
                add_relationship: 'Adicionar Relacionamento',
                relationships: 'Relacionamentos',
                dependencies: 'Dependências',
                relationship: {
                    relationship: 'Relacionamento',
                    primary: 'Tabela Primária',
                    foreign: 'Tabela Relacionada',
                    cardinality: 'Cardinalidade',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Excluir',
                    switch_tables: 'Trocar Tabelas',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Ações',
                        open_discussion: 'Abrir conversa',
                        delete_relationship: 'Excluir',
                    },
                },
                dependency: {
                    dependency: 'Dependência',
                    table: 'Tabela',
                    dependent_table: 'Visualização Dependente',
                    delete_dependency: 'Excluir',
                    dependency_actions: {
                        title: 'Ações',
                        delete_dependency: 'Excluir',
                    },
                },
                empty_state: {
                    title: 'Sem relacionamentos',
                    description: 'Crie um relacionamento para começar',
                },
            },

            areas_section: {
                areas: 'Áreas',
                add_area: 'Adicionar Área',
                filter: 'Filtrar',
                clear: 'Limpar Filtro',
                no_results:
                    'Nenhuma área encontrada correspondente ao seu filtro.',

                area: {
                    area_actions: {
                        title: 'Ações da Área',
                        edit_name: 'Editar Nome',
                        delete_area: 'Excluir Área',
                    },
                },
                empty_state: {
                    title: 'Sem áreas',
                    description: 'Crie uma área para começar',
                },
            },

            visuals_section: {
                visuals: 'Visuais',
                tabs: {
                    areas: 'Áreas',
                    notes: 'Notas',
                },
            },

            notes_section: {
                filter: 'Filtrar',
                add_note: 'Adicionar Nota',
                no_results: 'Nenhuma nota encontrada',
                clear: 'Limpar Filtro',
                empty_state: {
                    title: 'Sem Notas',
                    description:
                        'Crie uma nota para adicionar anotações de texto na tela',
                },
                note: {
                    empty_note: 'Nota vazia',
                    note_actions: {
                        title: 'Ações de Nota',
                        edit_content: 'Editar Conteúdo',
                        delete_note: 'Excluir Nota',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Tipos Personalizados',
                filter: 'Filtrar',
                clear: 'Limpar Filtro',
                no_results:
                    'Nenhum tipo personalizado encontrado correspondente ao seu filtro.',
                new_type: 'Novo Tipo',
                empty_state: {
                    title: 'Sem tipos personalizados',
                    description:
                        'Os tipos personalizados aparecerão aqui quando estiverem disponíveis no seu banco de dados',
                },
                custom_type: {
                    kind: 'Tipo',
                    enum_values: 'Valores Enum',
                    composite_fields: 'Campos',
                    no_fields: 'Nenhum campo definido',
                    no_values: 'Nenhum valor de enum definido',
                    field_name_placeholder: 'Nome do campo',
                    field_type_placeholder: 'Selecionar tipo',
                    add_field: 'Adicionar Campo',
                    no_fields_tooltip:
                        'Nenhum campo definido para este tipo personalizado',
                    custom_type_actions: {
                        title: 'Ações',
                        highlight_fields: 'Destacar Campos',
                        delete_custom_type: 'Excluir',
                        clear_field_highlight: 'Remover Destaque',
                    },
                    delete_custom_type: 'Excluir Tipo',
                },
            },
            conversations_section: {
                title: 'Conversas',
                tabs_label: 'Conversas',
                tabs: {
                    active: 'Ativas',
                    archives: 'Arquivadas',
                },
                loading: 'Carregando conversas…',
                filter: 'Filtrar',
                clear: 'Limpar filtro',
                no_results_title: 'Sem resultados',
                no_results_description:
                    'Nenhuma conversa encontrada correspondente ao seu filtro.',

                type_filter: {
                    trigger: 'Tipo',
                    label: 'Filtrar por tipo',
                    trigger_aria: 'Filtrar por tipo de conversa',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'Tentar novamente',
                dismiss: 'Dismiss',
                read_only: 'Somente leitura',
                deleted_user: 'Usuário excluído',
                unread: {
                    badge_aria: '{{count}} mensagens não lidas',
                },
                inactive: {
                    title: 'Conversas unavailable',
                    description:
                        'Conversas are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'Nenhuma conversa',
                    active_description: 'Crie uma conversa para começar',
                    archives_title: 'No archived conversas',
                    archives_description:
                        'Archived conversas will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load conversas',
                    load_description:
                        'Something went wrong while loading conversas. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'Abrir conversa',
                    start: 'Iniciar conversa',
                    pending: 'Iniciando conversa…',
                    diagram_name: 'Diagrama',
                    open_aria: 'Abrir conversa para {{name}}',
                    start_aria: 'Iniciar conversa para {{name}}',
                    open_tooltip: 'Abrir conversa para {{name}}',
                    start_tooltip: 'Iniciar conversa para {{name}}',
                    pending_tooltip: 'Iniciando conversa para {{name}}…',
                    action_tooltip: 'Conversa',
                    unavailable_description:
                        'Você não pode iniciar conversas neste diagrama.',
                    errors: {
                        validation: 'Este alvo não é válido para uma conversa.',
                        forbidden:
                            'Você não tem permissão para iniciar esta conversa.',
                        not_found:
                            'Este alvo não está mais disponível no diagrama.',
                        conflict:
                            'Não foi possível iniciar esta conversa agora. Tente novamente.',
                        generic:
                            'Não foi possível abrir esta conversa. Tente novamente.',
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
                    message_count: '{{count}} mensagens',
                    no_messages: 'Ainda não há mensagens',
                    last_activity: 'Última atividade',
                    open_aria: 'Abrir conversa de {{target}}',
                    focus_target_aria: 'Mostrar {{target}} no diagrama',
                    author_tooltip: 'Última mensagem de {{name}}',
                    author_missing_tooltip: 'Sem informações do autor',
                    actions: {
                        menu_aria: 'Opções da conversa',
                        open: 'Abrir',
                        delete: 'Excluir',
                    },
                    delete_dialog: {
                        title: 'Excluir conversa?',
                        description:
                            'Isso excluirá permanentemente esta conversa e todas as suas mensagens.',
                        cancel: 'Cancelar',
                        confirm: 'Excluir',
                        deleting: 'Excluindo…',
                        errors: {
                            delete_failed:
                                'Não foi possível excluir esta conversa. Tente novamente.',
                            forbidden:
                                'Você não tem permissão para excluir esta conversa.',
                            not_found:
                                'Esta conversa não está mais disponível.',
                        },
                    },
                },
                detail: {
                    back: 'Voltar',
                    back_aria: 'Voltar para a lista de conversas',
                    loading: 'Carregando mensagens…',
                    loading_more: 'Carregando mensagens mais antigas…',
                    load_older: 'Carregar mensagens mais antigas',
                    new_messages_badge_one: '1 nova mensagem',
                    new_messages_badge_other: '{{count}} novas mensagens',
                    new_messages_badge_label_one: 'nova mensagem',
                    new_messages_badge_label_other: 'novas mensagens',
                    new_messages_badge_aria_one: 'Ir para a nova mensagem',
                    new_messages_badge_aria_other:
                        'Ir para {{count}} novas mensagens',
                    empty: {
                        title: 'Nenhuma mensagem',
                        description: 'Esta conversa não possui mensagens.',
                    },
                    errors: {
                        load_title: 'Não foi possível carregar as mensagens',
                        load_description:
                            'Algo deu errado ao carregar as mensagens. Tente novamente.',
                    },
                    archive_banner: {
                        title: 'Conversa arquivada',
                        description:
                            'Esta conversa é somente leitura. Mensagens não podem ser adicionadas, editadas ou excluídas.',
                    },
                    metadata: {
                        status_label: 'Status',
                        status_active: 'Ativa',
                        status_archived: 'Arquivada',
                        message_count_label: 'Quantidade de mensagens',
                        message_count: '{{count}} mensagens',
                    },
                    message: {
                        edited: '(editado)',
                        edited_aria: 'Mensagem editada',
                        day_separator: {
                            today: 'Hoje',
                            yesterday: 'Ontem',
                        },
                        actions: {
                            title: 'Ações da mensagem',
                            edit: 'Editar',
                            delete: 'Excluir',
                        },
                        reactions: {
                            add_aria: 'Adicionar reação',
                            add_tooltip: 'Adicionar reação',
                            picker_loading: 'Carregando seletor de emojis…',
                            picker_aria_label: 'Seletor de emojis',
                            picker_search_placeholder: 'Pesquisar emoji…',
                            picker_empty: 'Nenhum emoji encontrado.',
                            chip_aria: 'Reação {{emoji}}, {{count}}',
                            preview_and_others_one: 'e mais {{count}}',
                            preview_and_others_other: 'e mais {{count}}',
                            errors: {
                                generic:
                                    'Não foi possível atualizar a reação. Tente novamente.',
                                forbidden:
                                    'Você não tem permissão para reagir a esta mensagem.',
                                archived:
                                    'Esta conversa está arquivada e as reações são somente leitura.',
                                not_found:
                                    'Esta mensagem não está mais disponível.',
                                invalid_emoji: 'Este emoji não é válido.',
                            },
                        },
                    },
                    composer: {
                        label: 'Mensagem',
                        placeholder: 'Escreva uma mensagem…',
                        submit: 'Enviar',
                        submitting: 'Enviando…',
                        form_aria_label: 'Nova mensagem da conversa',
                        keyboard_hint:
                            'Pressione Enter para enviar. Shift+Enter adiciona uma nova linha.',
                        counter_aria_label:
                            '{{count}} de {{max}} caracteres usados',
                        errors: {
                            empty: 'Digite uma mensagem para enviar.',
                            too_long:
                                'As mensagens não podem exceder 2000 caracteres.',
                            create_failed:
                                'Não foi possível enviar a mensagem. Tente novamente.',
                        },
                    },
                    edit: {
                        label: 'Mensagem',
                        form_aria_label: 'Editar mensagem da conversa',
                        save: 'Salvar',
                        saving: 'Salvando…',
                        cancel: 'Cancelar',
                        counter_aria_label:
                            '{{count}} de {{max}} caracteres usados',
                        errors: {
                            empty: 'Digite uma mensagem para salvar.',
                            too_long:
                                'As mensagens não podem exceder 2000 caracteres.',
                            update_failed:
                                'Não foi possível atualizar a mensagem. Tente novamente.',
                        },
                    },
                    delete_dialog: {
                        title: 'Excluir mensagem',
                        description:
                            'Tem certeza de que deseja excluir esta mensagem? Esta ação não pode ser desfeita.',
                        cancel: 'Cancelar',
                        confirm: 'Excluir',
                        deleting: 'Excluindo…',
                        errors: {
                            delete_failed:
                                'Não foi possível excluir esta mensagem. Tente novamente.',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'Você não tem permissão para alterar esta mensagem.',
                        archived:
                            'Esta conversa está arquivada e é somente leitura.',
                        not_found:
                            'Esta conversa ou mensagem não está mais disponível.',
                    },
                },

                targets: {
                    diagram: 'Diagrama',
                    table: 'Tabela',
                    field: 'Campo',
                    relationship: 'Relacionamento',
                    unknown: 'Conversa',
                },
                target_labels: {
                    diagram: 'Diagrama',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Tabela excluída',
                    missing_field: 'Campo excluído',
                    missing_relationship: 'Relacionamento excluído',
                    unknown: 'Conversa',
                },
            },
            activities_section: {
                title: 'Atividade',
                filter: 'Filtrar',
                clear: 'Limpar filtro',
                no_results: 'Nenhuma atividade encontrada para o seu filtro.',
                loading: 'Carregando atividade…',
                retry: 'Tentar novamente',
                type_filter: {
                    trigger: 'Tipo',
                    label: 'Filtrar por tipo',
                    trigger_aria: 'Filtrar por tipo de atividade',
                },
                types: {
                    diagram: 'Diagrama',
                    table: 'Tabela',
                    field: 'Campo',
                    relationship: 'Relacionamento',
                    note: 'Nota',
                    area: 'Área',
                    dependency: 'Dependência',
                },
                you: 'Você',
                unknown_user: 'Alguém',
                empty_state: {
                    title: 'Nenhuma atividade ainda',
                    description:
                        'Comece a editar para ver as alterações recentes.',
                },
                errors: {
                    load_failed: 'Não foi possível carregar a atividade.',
                },
                actions: {
                    add_tables: '{{user}} adicionou a tabela {{table}}',
                    remove_tables: '{{user}} removeu uma tabela',
                    add_field: '{{user}} adicionou o campo {{field}}',
                    remove_field: '{{user}} removeu um campo',
                    update_field: '{{user}} atualizou o campo {{field}}',
                    add_relationships: '{{user}} adicionou um relacionamento',
                    remove_relationships: '{{user}} removeu um relacionamento',
                    update_relationship: '{{user}} atualizou um relacionamento',
                    add_notes: '{{user}} adicionou uma nota',
                    remove_notes: '{{user}} removeu uma nota',
                    add_areas: '{{user}} adicionou uma área',
                    remove_areas: '{{user}} removeu uma área',
                    add_dependencies: '{{user}} adicionou uma dependência',
                    remove_dependencies: '{{user}} removeu uma dependência',
                    fallback: '{{user}} atualizou o diagrama',
                },
            },
            share_section: {
                title: 'Compartilhar',
                tabs_label: 'Opções de compartilhamento',
                tabs: {
                    collaborators: 'Colaboradores',
                    public_link: 'Link público',
                },
                collaborators: {
                    description:
                        'Convide colaboradores com acesso de editor ou visualizador. Eles já devem ter uma conta FoxalDB.',
                    filter: 'Filtrar',
                    clear: 'Limpar filtro',
                    no_results_title: 'Nenhum resultado',
                    no_results_description:
                        'Nenhum colaborador corresponde ao seu filtro.',
                    role_filter: {
                        trigger: 'Função',
                        label: 'Filtrar por função',
                        trigger_aria: 'Filtrar por função do colaborador',
                    },
                },
                public_link: {
                    title: 'Link público',
                    description:
                        'Compartilhe um instantâneo somente leitura do seu diagrama com qualquer pessoa que tenha o link.',
                    coming_soon: 'Em breve.',
                },
                loading: 'Carregando colaboradores…',
                retry: 'Tentar novamente',
                errors: {
                    load_failed: 'Não foi possível carregar os colaboradores.',
                },
                member_actions: {
                    title: 'Ações do colaborador',
                    trigger_aria: 'Ações do colaborador',
                    role: 'Função',
                    remove: 'Remover colaborador',
                },
            },
        },

        toolbar: {
            zoom_in: 'Aumentar Zoom',
            zoom_out: 'Diminuir Zoom',
            save: 'Salvar',
            show_all: 'Mostrar Tudo',
            undo: 'Desfazer',
            redo: 'Refazer',
            reorder_diagram: 'Organizar Diagrama Automaticamente',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'Destacar Tabelas Sobrepostas',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Escolha seu SGBD',
                description:
                    'Selecione o sistema de banco de dados para o seu novo diagrama.',
                search_placeholder: 'Pesquisar sistemas de banco de dados…',
                search_no_results:
                    'Nenhum sistema de banco de dados corresponde à sua pesquisa.',
                clear_search: 'Limpar pesquisa',
                primary_group: 'Bancos de dados principais',
                other_group: 'Outros bancos de dados',
            },

            destination: {
                aria_label: 'Onde salvar o novo diagrama',
            },

            choose_creation_destination: {
                title: 'Onde salvar este diagrama?',
                description:
                    'Escolha mantê-lo apenas neste dispositivo ou sincronizá-lo com sua conta FoxalDB.',
                device_description:
                    'Armazenado apenas neste navegador. Ideal para rascunhos rápidos offline.',
                online_description:
                    'Salvo na sua conta e disponível quando você entrar em outros dispositivos.',
                remember_choice: 'Lembrar minha escolha da próxima vez',
                back: 'Voltar',
                create: 'Criar diagrama',
                save_preference_error_title: 'Preferência não salva',
                save_preference_error_description:
                    'O diagrama foi criado, mas não foi possível salvar o destino padrão. Você pode alterar isso em Configurações.',
            },

            choose_intent: {
                title: 'O que você gostaria de fazer?',
                description: 'Crie um novo diagrama para {{database}}.',
                create_empty: 'Criar um diagrama vazio',
                create_empty_description:
                    'Comece do zero adicionando suas próprias tabelas.',
                import: 'Importar',
                import_description:
                    'De um arquivo, texto colado ou seu banco de dados.',
                back: 'Voltar',
            },

            choose_import_method: {
                title: 'Como você deseja importar?',
                description:
                    'Escolha uma fonte para o seu diagrama {{database}}.',
                from_file: 'Arquivo ou texto colado',
                from_file_description:
                    'SQL, DBML, JSON ou arquivo de projeto (.zip).',
                from_database: 'Banco de dados existente',
                from_database_description:
                    'Execute uma consulta no seu banco e cole o resultado.',
                back: 'Voltar',
            },

            import_from_database: {
                title: 'Importar de um banco existente',
                description:
                    'Use quando não tiver um arquivo de esquema SQL ou DBML. Execute a consulta no banco e cole o resultado abaixo.',
                database_edition: 'Edição do banco',
                edition_regular: 'Padrão',
                run_query: 'Execute esta consulta no seu banco',
                client_sql: 'SQL',
                paste_result: 'Cole o resultado',
                paste_result_placeholder: 'Cole o resultado da consulta aqui…',
                check_result: 'Verificar resultado',
                valid_result: 'O resultado parece válido.',
                invalid_result:
                    'Não foi possível validar o resultado. Verifique o conteúdo e tente novamente.',
                truncated_result:
                    'O resultado pode estar truncado. Ajuste as configurações do cliente SQL e execute a consulta novamente.',
                waiting_for_result:
                    'Cole o resultado da consulta para continuar.',
                unsupported_database:
                    'A extração de esquema não está disponível para este tipo de banco.',
                import_failed:
                    'Não foi possível importar o esquema do banco. Verifique o resultado e tente novamente.',
                back: 'Voltar',
                import: 'Importar',
            },

            import_schema: {
                title: 'Cole seu esquema',
                textarea_label: 'Conteúdo do esquema',
                source_placeholder:
                    'Cole SQL, DBML ou JSON, ou solte um arquivo…',
                auto_detect_hint: 'Detectaremos o formato automaticamente.',
                or_divider: 'OU',
                choose_file: 'Escolher um arquivo',
                choose_file_or_project: 'Escolher um arquivo ou projeto',
                supported_formats_hint:
                    'Suportado: SQL, DBML, JSON, arquivo de projeto (.zip)',
                privacy_info: {
                    link_label: 'Mais informações…',
                    title: 'Privacidade e formatos suportados',
                    intro_import:
                        'Antes de escolher um arquivo, veja como o FoxalDB trata seus dados durante a importação.',
                    intro_merge:
                        'Antes de escolher um arquivo, veja como o FoxalDB trata seus dados na mesclagem. Arquivos de projeto permanecem no seu dispositivo; apenas o esquema preparado é enviado para comparação.',
                    highlights: {
                        no_execution:
                            'As importações usam apenas análise estática — seu código nunca é executado.',
                        no_full_upload:
                            'Arquivos completos do projeto nunca são enviados ao servidor.',
                        filtered_files:
                            'Apenas arquivos relevantes ao esquema são mantidos; .env, vendor/, node_modules/ e tests/ são excluídos.',
                    },
                    simple_formats_title: 'SQL, DBML e JSON',
                    simple_formats_description:
                        'Processados inteiramente no seu navegador. Tamanho máximo do arquivo: {{sizeMb}} MB.',
                    project_archives_title: 'Arquivos de projeto (.zip)',
                    project_archives_description:
                        'O arquivo é aberto localmente e apenas arquivos relevantes ao esquema são extraídos. Tamanho máximo do arquivo: {{sizeMb}} MB.',
                    excluded_paths:
                        'Nunca incluídos: .env, vendor/, node_modules/, tests/ e outros arquivos de código não relacionados ao esquema.',
                    table: {
                        framework: 'Framework',
                        files: 'Arquivos analisados',
                        processing: 'Processamento',
                        processing_local: 'Somente no navegador',
                        processing_remote: 'Servidor (login necessário)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'Voltar',
                },
                change_file_aria: 'Alterar arquivo, atualmente {{name}}',
                selected_file: 'Arquivo selecionado: {{name}}',
                back: 'Voltar',
                import: 'Importar',
                mismatch: {
                    title: 'Este esquema parece {{detected}}, mas você selecionou {{selected}}.',
                    description:
                        'Mude para o tipo de banco detectado ou volte para escolher outro.',
                    switch: 'Mudar para {{database}}',
                    go_back: 'Voltar',
                },
                ambiguous: {
                    title: 'Escolha o SGBD de origem',
                    multiple_dbms_title: 'Vários SGBDs detectados',
                    selection_help_percentages:
                        'As porcentagens indicam o índice de correspondência do dialeto SQL para cada SGBD.',
                    selection_help_recommended:
                        'A estrela marca o SGBD recomendado.',
                    selection_help_aria:
                        'Ajuda sobre porcentagens e recomendação',
                    confidence_explanation:
                        'As porcentagens indicam o índice de correspondência do dialeto SQL para cada SGBD.',
                    description:
                        'Não foi possível identificar automaticamente o dialeto SQL. Confirme de qual SGBD este esquema veio.',
                    choose_source: 'Escolher SGBD de origem',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% de confiança, detecção automática)',
                    recommended_tooltip: 'SGBD recomendado',
                    recommended_aria: '{{database}}, SGBD recomendado',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Pronto para importar este diagrama.',
                        mismatch_title: 'Incompatibilidade de SGBD',
                        mismatch_description:
                            'O arquivo indica {{detected}}, mas você selecionou {{selected}}.',
                        unsupported_existing:
                            'O JSON de diagrama restaura um diagrama completo e não pode ser mesclado no atual.',
                    },
                    ambiguous: {
                        title: 'Escolha o SGBD do diagrama',
                        description:
                            'Selecione a opção a aplicar nesta importação.',
                        selection_help_percentages:
                            'As porcentagens indicam o índice de correspondência para cada SGBD.',
                        selection_help_recommended:
                            'A estrela marca o SGBD indicado no arquivo.',
                        selection_help_aria:
                            'Ajuda sobre porcentagens e recomendação',
                        choose_source: 'Escolher SGBD do diagrama',
                        candidate: '{{database}}',
                        candidate_with_confidence:
                            '{{database}} ({{percent}}%)',
                        candidate_recommended:
                            '{{database}} (do arquivo, recomendado)',
                        confidence_badge: '{{percent}}%',
                        recommended_tooltip: 'SGBD do arquivo de diagrama',
                        recommended_aria:
                            '{{database}}, SGBD do arquivo de diagrama',
                    },
                },
                detection: {
                    dialect: '{{database}} detectado',
                    dbml: 'DBML detectado',
                    metadata_json: 'Metadados JSON detectados',
                    diagram_json: 'JSON de diagrama detectado',
                    invalid_diagram_json: 'JSON de diagrama inválido',
                    sql_ambiguous_title: 'SQL detectado',
                    sql_ambiguous_description:
                        'O SGBD não pôde ser identificado automaticamente.',
                    clickhouse_unsupported: 'SQL ClickHouse detectado',
                    unsupported: 'Formato não suportado',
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
                    analyzing_project: 'Analisando o arquivo do projeto…',
                    detected: 'Projeto {{framework}} detectado',
                    migrations_found_one: '{{count}} migração encontrada',
                    migrations_found_other: '{{count}} migrações encontradas',
                    schema_files_found_one:
                        '{{count}} arquivo de esquema encontrado',
                    schema_files_found_other:
                        '{{count}} arquivos de esquema encontrados',
                    model_snapshots_found_one:
                        '{{count}} snapshot de modelo encontrado',
                    model_snapshots_found_other:
                        '{{count}} snapshots de modelo encontrados',
                    sql_migrations_found_one:
                        '{{count}} migração SQL encontrada',
                    sql_migrations_found_other:
                        '{{count}} migrações SQL encontradas',
                    migrations_button_one: '{{count}} migração',
                    migrations_button_other: '{{count}} migrações',
                    schema_files_button_one: '{{count}} arquivo de esquema',
                    schema_files_button_other: '{{count}} arquivos de esquema',
                    model_snapshots_button_one: '{{count}} snapshot de modelo',
                    model_snapshots_button_other:
                        '{{count}} snapshots de modelo',
                    sql_migrations_button_one: '{{count}} migração SQL',
                    sql_migrations_button_other: '{{count}} migrações SQL',
                    multiple_projects_title:
                        'Vários esquemas de banco de dados detectados',
                    multiple_projects_description:
                        'Este arquivo contém mais de um projeto de banco de dados compatível. Escolha qual importar.',
                    multiple_database_groups_title:
                        'Vários esquemas de banco de dados detectados',
                    multiple_database_groups_description:
                        'Este projeto contém vários esquemas de banco de dados. Escolha qual importar.',
                    choose_database_group: 'Escolher esquema de banco de dados',
                    group_recommended_aria: '{{label}} recomendado',
                    group_recommended_tooltip: 'Esquema recomendado',
                    choose_project: 'Escolher projeto',
                    unsupported_project: 'Arquivo de projeto não compatível',
                    unsupported_project_description:
                        'Não foi encontrado um projeto de banco de dados compatível (Laravel, Prisma, Drizzle, Rails, Entity Framework Core ou Django) neste arquivo.',
                    project_root: 'Raiz do projeto: {{path}}',
                    sign_in_to_import_framework:
                        'Entre para importar projetos {{framework}} quando a importação estiver disponível.',
                    remote_processing_notice:
                        'Quando a importação estiver disponível, apenas arquivos relevantes do esquema serão processados.',
                    remote_processing_scope:
                        'O arquivo completo e código-fonte não relacionado nunca são enviados.',
                    remote_processing_security:
                        'A análise é estática e não executa o código enviado.',
                },
                errors: {
                    unreadable_file:
                        'Não foi possível ler o arquivo selecionado.',
                    malformed_json:
                        'Não foi possível analisar o conteúdo JSON.',
                    unsupported:
                        'Este formato não é suportado para importação de esquema.',
                    diagram_json:
                        'O JSON de diagrama pode ser importado pela opção de arquivo de diagrama.',
                    clickhouse_unsupported:
                        'A importação DDL SQL não é suportada para ClickHouse. Use DBML ou importe de um banco existente.',
                    file_too_large: 'O arquivo selecionado é maior que 5 MB.',
                    archive_too_large:
                        'O arquivo de projeto selecionado é maior que 50 MB.',
                    archive_invalid:
                        'O arquivo selecionado não é um arquivo de projeto válido.',
                    unsupported_file_extension:
                        'Somente arquivos .sql, .dbml, .json e arquivos de projeto .zip são compatíveis.',
                    import_failed:
                        'Não foi possível importar o esquema. Verifique o conteúdo e tente novamente.',
                    invalid_diagram_json:
                        'O JSON do diagrama é inválido. Verifique o arquivo e tente novamente.',
                    invalid_diagram_json_hint:
                        'Verifique o arquivo e tente novamente.',
                    project_import: {
                        unauthenticated:
                            'Entre para importar este framework de projeto.',
                        parser_unavailable:
                            'Este framework de projeto não pode ser importado agora. Tente novamente mais tarde.',
                        unsafe_path:
                            'Um caminho de arquivo neste pacote de projeto não é permitido.',
                        duplicate_path:
                            'Este pacote de projeto contém caminhos de arquivo duplicados.',
                        disallowed_file:
                            'O pacote inclui um arquivo não permitido para o framework selecionado.',
                        missing_evidence:
                            'O pacote não inclui arquivos de esquema suficientes para o framework selecionado.',
                        bundle_too_many_files:
                            'Este pacote de projeto contém arquivos em excesso.',
                        bundle_file_too_large:
                            'Um arquivo neste pacote de projeto é grande demais.',
                        bundle_total_too_large:
                            'Este pacote de projeto é grande demais no total.',
                        parse_failed:
                            'Não foi possível analisar o esquema do projeto. Verifique o arquivo e tente novamente.',
                        network_failure:
                            'Não foi possível concluir a solicitação de importação do projeto. Verifique sua conexão e tente novamente.',
                        remote_failure:
                            'O serviço de importação do projeto retornou um erro inesperado. Tente novamente mais tarde.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'Instruções do SSMS',
                    title: 'Instruções',
                    step_1: 'Vá para Ferramentas > Opções > Resultados da Consulta > SQL Server.',
                    step_2: 'Se estiver usando "Resultados para Grade," altere o Máximo de Caracteres para Dados Não-XML (definido para 9999999).',
                },
            },

            cancel: 'Cancelar',
            back: 'Voltar',
            // TODO: Translate
            empty_diagram: 'Banco de dados vazio',
            continue: 'Continuar',
            import: 'Importar',
        },

        share_diagram_dialog: {
            title: 'Compartilhar diagrama',
            description:
                'Convide colaboradores com acesso de editor ou visualizador. Eles já devem ter uma conta FoxalDB.',
            share_button: 'Compartilhar',
            empty_members: 'Ainda não há colaboradores.',
            remove: 'Remover',
            roles: {
                owner: 'Proprietário',
                editor: 'Editor',
                viewer: 'Visualizador',
            },
            add_member: {
                title: 'Adicionar colaborador',
                email_label: 'E-mail',
                email_placeholder: 'Endereço de e-mail',
                add: 'Adicionar',
                adding: 'Adicionando…',
                cancel: 'Cancelar',
                success: 'Compartilhamento atualizado.',
                helper: 'Quem já tem uma conta FoxalDB recebe acesso na hora. Caso contrário, criamos um convite para este e-mail. Os papéis podem ser alterados no painel de compartilhamento.',
            },
            invitations: {
                heading: 'Convites pendentes',
                pending: 'Pendente',
                expired: 'Expirado',
                expires: 'Expira em {{date}}',
                resend: 'Reenviar',
                resending: 'Reenviando…',
                renewed: 'Convite renovado.',
                revoke: 'Revogar convite',
                role_failed: 'Não foi possível alterar o papel do convite.',
                resend_failed: 'Não foi possível renovar o convite.',
                resend_limited: 'Aguarde antes de reenviar este convite.',
                revoke_failed: 'Não foi possível revogar o convite.',
                load_failed: 'Não foi possível carregar os convites.',
            },
            errors: {
                load_failed: 'Não foi possível carregar os colaboradores.',
                add_failed: 'Não foi possível adicionar o colaborador.',
                role_failed: 'Não foi possível alterar o papel do colaborador.',
                remove_failed: 'Não foi possível remover o colaborador.',
            },
        },

        diagram_invitation: {
            title: 'Convite para o diagrama',
            loading: 'Carregando o convite…',
            invited_by: 'Convidado por',
            diagram: 'Diagrama',
            role: 'Função',
            sent_to: 'Enviado para',
            expires: 'Expira em',
            create_account: 'Criar conta',
            sign_in: 'Entrar',
            back: 'Voltar',
            wrong_account:
                'Este convite foi enviado para {{invitedEmail}}. Você está conectado como {{currentEmail}}.',
            switch_account: 'Sair e trocar de conta',
            accept: 'Aceitar convite',
            accepting: 'Aceitando…',
            accepted: 'Este convite já foi aceito.',
            open_diagram: 'Abrir diagrama',
            expired: 'Este convite expirou.',
            revoked: 'Este convite foi revogado.',
            invalid: 'Este link de convite não é válido.',
            retry: 'Tentar novamente',
            generic_error: 'Algo deu errado. Tente novamente.',
        },

        diagram_role: {
            owner: 'Proprietário',
            editor: 'Editor',
            viewer: 'Visualizador',
        },

        editor_role: {
            view_only: 'Somente leitura',
        },

        open_diagram_dialog: {
            title: 'Abrir diagrama',
            description: 'Selecione um diagrama para abrir na lista abaixo.',
            tabs: {
                device: 'Neste dispositivo',
                online: 'Online',
            },
            local_storage_indicator: {
                description:
                    'Este diagrama é armazenado apenas neste navegador.',
            },
            empty: {
                device: 'Nenhum diagrama neste dispositivo.',
                online: 'Nenhum diagrama online.',
                online_role_filter: 'Nenhum diagrama online para esta função.',
            },
            role_filter: {
                all: 'Todas as funções',
                popover_title: 'Filtrar por função',
                filter_button_aria: 'Abrir filtro de função',
                clear: 'Limpar filtro',
            },
            guest_online_disabled: 'Entre para acessar seus diagramas online.',
            table_columns: {
                database: 'Banco de dados',
                name: 'Diagrama',
                role: 'Função',
                created_at: 'Criado',
                last_modified: 'Modificado',
                tables_count: 'Tabelas',
                actions: 'Ações',
            },
            cancel: 'Cancelar',
            open: 'Abrir',
            new_diagram: 'Novo diagrama',
            put_online: {
                label: 'Colocar online',
                copy: 'Copiar',
                move: 'Mover',
                sign_in_required: 'Entre para colocar este diagrama online',
            },
            errors: {
                put_online_failed:
                    'Não foi possível colocar o diagrama online.',
                duplicate_failed: 'Não foi possível duplicar o diagrama.',
                copy_to_device_failed:
                    'Não foi possível copiar o diagrama para este dispositivo.',
            },
            diagram_actions: {
                open: 'Abrir',
                duplicate: 'Duplicar',
                copy_to_device: 'Copiar para este dispositivo',
                delete: 'Excluir',
            },
        },

        export_wizard: {
            filter: {
                back: 'Voltar',
                mode: {
                    none: 'Sem filtro',
                    current: 'Filtro atual',
                    custom: 'Filtro personalizado',
                    saved: 'Filtro salvo',
                },
                trigger: {
                    none: 'Filtro de exportação',
                    current: 'Filtro atual do editor',
                    custom: 'Filtro de exportação personalizado',
                    saved: 'Filtro salvo: {{name}}',
                    saved_missing: 'Filtro salvo indisponível',
                },
                custom: {
                    use_draft: 'Usar este filtro personalizado',
                },
                saved: {
                    search_placeholder: 'Pesquisar filtros…',
                    search_aria: 'Pesquisar filtros salvos',
                    empty: 'Nenhum filtro salvo ainda.',
                    invalid: 'Este filtro salvo é inválido para este diagrama.',
                },
                block: {
                    custom_inactive:
                        'Adicione uma condição completa ou escolha outro modo de filtro.',
                    current_inactive:
                        'O filtro do editor está vazio. Escolha outro filtro de exportação.',
                    saved_missing:
                        'Este filtro salvo não está mais disponível.',
                    saved_invalid: 'Este filtro salvo não pode ser aplicado.',
                    too_complex: 'Este filtro é complexo demais para exportar.',
                    invalid_references:
                        'Este filtro referencia itens ausentes do diagrama.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} restrição CHECK excluída desta exportação',
                    trigger_aria_other:
                        '{{count}} restrições CHECK excluídas desta exportação',
                },
                tooltip: {
                    title_one: '{{count}} restrição CHECK excluída',
                    title_other: '{{count}} restrições CHECK excluídas',
                    excluded_field_one:
                        'Esta restrição usa um campo excluído pelo filtro.',
                    excluded_field_other:
                        'Estas restrições usam campos excluídos pelo filtro.',
                    unverified_one:
                        'Não foi possível identificar com certeza os campos usados por esta restrição.',
                    unverified_other:
                        'Não foi possível identificar com certeza os campos usados por estas restrições.',
                    invalid_expression_one:
                        'Não foi possível validar esta restrição.',
                    invalid_expression_other:
                        'Não foi possível validar estas restrições.',
                    local_policy:
                        'A análise CHECK não está disponível para diagramas locais em exportações parciais de tabelas.',
                    service_unavailable:
                        'O serviço de análise está temporariamente indisponível. Restrições não verificadas foram excluídas por precaução.',
                    unsupported_dialect:
                        'A análise CHECK não é suportada para este dialeto de banco de dados.',
                    resource_limit:
                        'O diagrama era grande demais para análise. Restrições não verificadas foram excluídas.',
                    show_details: 'Clique para ver detalhes.',
                },
                popover: {
                    title_one: 'Restrição CHECK excluída ({{count}})',
                    title_other: 'Restrições CHECK excluídas ({{count}})',
                    close_aria: 'Fechar detalhes de omissões CHECK',
                },
                detail: {
                    excluded_field_one: 'Campo excluído pelo filtro: {{field}}',
                    excluded_fields_other:
                        'Campos excluídos pelo filtro: {{fields}}',
                    excluded_field_unknown:
                        'Esta restrição usa campos excluídos pelo filtro.',
                    unverified:
                        'Não foi possível determinar as dependências desta restrição.',
                    invalid_expression:
                        'Não foi possível validar esta restrição.',
                    unsupported_dialect:
                        'A análise CHECK não é suportada para este dialeto de banco de dados.',
                    analysis_unavailable:
                        'Não foi possível verificar esta restrição para esta exportação.',
                    resource_limit:
                        'Não foi possível analisar esta restrição porque o diagrama excedeu os limites de análise.',
                },
            },
            title: 'Exportar',
            description: 'Escolha um formato para exportar seu diagrama.',
            back: 'Voltar',
            export: 'Exportar',
            generated_files: {
                close_preview: 'Fechar pré-visualização',
                close_preview_aria: 'Fechar pré-visualização do arquivo',
            },
            sql: {
                target_step: {
                    title: 'Exportar SQL',
                    description:
                        'Escolha um banco de dados de destino para o seu diagrama {{database}}.',
                    source_label: 'Banco de origem: {{database}}',
                    same_dialect_description: 'Exportar como DDL {{database}}',
                    cross_dialect_description:
                        'Converter de {{source}} para {{target}}',
                },
                unsupported_source: {
                    title: 'A exportação SQL não está disponível para {{database}}',
                    description:
                        'A exportação SQL determinística não é suportada para este tipo de banco de dados no FoxalDB.',
                },
                preview_step: {
                    title: 'Pré-visualização SQL',
                    description: 'Revise o script {{database}} gerado.',
                    target_label: 'Destino: {{database}}',
                    generating: 'Gerando SQL {{database}}...',
                    download: 'Baixar SQL',
                    error: 'Não foi possível gerar o SQL. Tente novamente.',
                    empty: 'Nenhum SQL foi gerado para o diagrama atual.',
                },
            },
            sections: {
                database: 'Banco de dados',
                framework: 'Framework',
                portable: 'Esquema',
                visual: 'Visual',
            },
            targets: {
                unsupported_framework:
                    'Exportação {{framework}} incompatível com o SGBD do diagrama',
                sql: {
                    title: 'SQL',
                    description:
                        'Script DDL do banco de dados para o diagrama atual',
                    description_generic: 'Script DDL de banco de dados',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Arquivo de esquema DBML portátil',
                    coming_soon:
                        'Exportação de arquivo em breve. Veja e copie DBML no painel lateral.',
                },
                framework: {
                    coming_soon:
                        'Planejado para um marco de exportação futuro.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Arquivo de diagrama FoxalDB portátil',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Arquivo ZIP de migrações Laravel',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Exportação de esquema Prisma',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Exportação do Entity Framework Core',
                },
                rails: {
                    title: 'Rails',
                    description: 'Exportação de esquema Ruby on Rails',
                },
                django: {
                    title: 'Django',
                    description:
                        'Exportação de app Django 6.1 pronta para integrar',
                },
                drizzle: {
                    title: 'Drizzle',
                    description: 'Exportação de pacote de esquema Drizzle 0.45',
                },
                png: {
                    title: 'PNG',
                    description: 'Imagem raster',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Imagem raster',
                },
                svg: {
                    title: 'SVG',
                    description: 'Instantâneo SVG do diagrama',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Revise o esquema DBML gerado.',
                    generating: 'Gerando DBML...',
                    download: 'Baixar DBML',
                    error: 'Não foi possível gerar o DBML. Tente novamente.',
                    empty: 'Nenhum DBML foi gerado para o diagrama atual.',
                },
            },
            json: {
                download_step: {
                    description: 'Exporte uma cópia portátil deste diagrama.',
                    explanation:
                        'O diagrama completo é exportado. Importar este arquivo cria um novo diagrama; ele não substitui o diagrama atual.',
                    filename_label: 'Nome do arquivo: {{filename}}',
                    download: 'Baixar JSON',
                    loading: 'Carregando visualização JSON...',
                    empty: 'Nenhuma tabela ou visão corresponde ao filtro de exportação atual.',
                },
            },
            visual: {
                preview: {
                    title: 'Visualização',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Nenhuma tabela ou visão corresponde ao filtro de exportação atual.',
                },
                options_step: {
                    description:
                        'Escolha como exportar esta imagem {{format}}.',
                    explanation:
                        'Exporte uma imagem filtrada do diagrama com visualização ao vivo.',
                    show_views: 'Mostrar visões',
                    show_views_description:
                        'Incluir visões de banco de dados que atendam ao filtro de exportação.',
                    show_areas: 'Mostrar áreas',
                    show_areas_description:
                        'Desenhar molduras de área em torno de tabelas agrupadas. Ocultar áreas não move as tabelas.',
                    show_notes: 'Mostrar notas',
                    show_notes_description:
                        'Incluir notas do diagrama na imagem exportada.',

                    filename_label: 'Nome do arquivo: {{filename}}',
                    extent_label: 'Área de exportação',
                    extent_diagram: 'Diagrama completo',
                    extent_diagram_description:
                        'Incluir todo o diagrama atualmente renderizado, inclusive tabelas fora da visualização atual.',
                    extent_viewport: 'Visualização atual',
                    extent_viewport_description:
                        'Exportar apenas o que está visível no canvas agora.',
                    scale_label: 'Escala',
                    scale_description:
                        'Multiplica a resolução da exportação.\n2x dobra a largura e a altura em pixels.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Incluir padrão de fundo',
                    pattern_description:
                        'Adicionar um padrão de grade sutil ao fundo.',
                    transparent: 'Fundo transparente',
                    transparent_description:
                        'Exportar o PNG sem uma cor de fundo sólida.',
                    svg_limitation:
                        'Este SVG é um instantâneo do diagrama para o navegador.\nNão é um arquivo vetorial totalmente editável.',
                    svg_limitation_aria:
                        'Sobre as limitações da exportação SVG',
                    export: 'Exportar',
                    generating: 'Gerando imagem...',
                    error: 'Não foi possível exportar a imagem. Tente novamente.',
                    error_canvas:
                        'Não foi possível encontrar o canvas do diagrama para exportar.',
                    error_too_large:
                        'Este diagrama é grande demais para exportar em {{scale}}. Diminua a escala ou exporte a visualização atual.',
                    error_empty: 'Não há nada para exportar no canvas.',
                },
            },
            prisma: {
                unsupported_database:
                    'A exportação Prisma não está disponível para o tipo de banco de dados atual.',
                version_step: {
                    title: 'Versão do Prisma',
                    description:
                        'Escolha a versão principal do Prisma para sua exportação schema.prisma.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Recomendado',
                    prisma_6: 'Prisma 6',
                    continue: 'Continuar',
                },
                preview_step: {
                    description: 'Revise o esquema Prisma gerado.',
                    generating: 'Gerando esquema Prisma...',
                    download: 'Baixar schema.prisma',
                    generation_error:
                        'Não foi possível gerar o esquema Prisma. Tente novamente.',
                    empty: 'Nenhum esquema Prisma foi gerado para o diagrama atual.',
                    limitations: 'Limitações',
                    errors: {
                        unsupported_database:
                            'A exportação Prisma não é compatível com este tipo de banco de dados.',
                        empty_diagram:
                            'O diagrama não possui tabelas exportáveis.',
                        invalid_primary_key:
                            'Uma tabela possui configuração de chave primária inválida.',
                        unsupported_structural_field:
                            'Uma chave primária ou estrangeira usa um tipo de campo não suportado.',
                        invalid_enum:
                            'Uma definição de enum não pôde ser exportada.',
                    },
                    notes: {
                        view_skipped:
                            'Views de banco de dados não são exportadas para esquemas Prisma.',
                        schema_namespace_unsupported:
                            'Esquemas/namespaces de tabelas não são mapeados nesta exportação.',
                        unsupported_field_omitted:
                            'Alguns campos não suportados foram omitidos.',
                        unsupported_default_omitted:
                            'Alguns valores padrão não suportados foram omitidos.',
                        unsupported_index_omitted:
                            'Alguns índices foram omitidos.',
                        relation_skipped:
                            'Um relacionamento não pôde ser exportado.',
                        relation_degraded:
                            'Um relacionamento foi exportado com fidelidade reduzida.',
                        composite_fk_unsupported:
                            'Chaves estrangeiras compostas não são suportadas.',
                        many_to_many_label_only:
                            'Relacionamentos muitos-para-muitos sem tabela de junção são exportados apenas como etiqueta.',
                        set_null_omitted:
                            'ON DELETE SET NULL foi omitido onde não é suportado.',
                        enum_skipped: 'Um enum não pôde ser exportado.',
                        composite_type_skipped:
                            'Um tipo composto não pôde ser exportado.',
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
                    'A exportação do EF Core não está disponível para o tipo de banco de dados atual.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'Sobre esta exportação do EF Core',
                    export_info:
                        'Esta exportação gera um projeto de modelo EF Core 10 (.NET 10).\nAs migrações não estão incluídas.\nCrie-as localmente com a CLI do EF Core a partir do projeto exportado.',
                    explanation:
                        'Exporte um projeto de modelo do EF Core 10 (.NET 10). O provedor de banco de dados é inferido a partir do diagrama atual. As migrations não são geradas; você pode criá-las localmente a partir do projeto exportado.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Provedor: {{provider}}',
                    migrations_not_generated:
                        'Esta exportação não inclui migrations. Use o projeto gerado para criar migrations localmente com a CLI do EF Core.',
                    namespace: 'Namespace',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Namespace C# raiz do projeto gerado.\nDeixe em branco para o servidor escolher um a partir do nome do diagrama.',
                    namespace_help_aria: 'Ajuda do namespace',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'Nome da classe DbContext.\nDeixe em branco para usar AppDbContext.',
                    db_context_help_aria: 'Ajuda do DbContext',
                    export: 'Exportar',
                    generating: 'Gerando o projeto EF Core…',
                    error_rate_limited:
                        'Muitas solicitações de exportação. Aguarde um momento e tente novamente.',
                    error_unexpected:
                        'Não foi possível exportar o projeto EF Core. Tente novamente.',
                    error_semantic: 'Não foi possível gerar o projeto EF Core.',
                    error_unauthenticated:
                        'Você precisa estar conectado para exportar projetos EF Core.',

                    errors: {
                        empty_diagram:
                            'O diagrama não possui tabelas exportáveis.',
                    },
                },
                result_step: {
                    description: 'Revise o projeto EF Core gerado.',
                    success: 'Projeto EF Core gerado.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Provedor: {{provider}}',
                    generated_files: 'Arquivos gerados ({{count}})',
                    notes: 'Notas',
                    download_zip: 'Baixar ZIP',
                    error_unsafe_path:
                        'A exportação contém um caminho de arquivo inseguro e não foi baixada.',
                    error_empty_files:
                        'A exportação não incluiu nenhum arquivo.',
                },
            },
            rails: {
                unsupported_database:
                    'A exportação para Rails não está disponível para o tipo de banco de dados atual.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'Sobre esta exportação Rails',
                    export_info:
                        'Esta exportação é uma base do esquema atual para o Rails 8.1, não um histórico de migrações reconstruído. Aplique-a a um app Rails novo ou existente conforme o README gerado.',
                    explanation:
                        'Esta exportação é uma base do esquema atual para o Rails 8.1, não um histórico de migrações reconstruído. Aplique-a a um app Rails novo ou existente conforme o README gerado.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Provedor: {{provider}}',
                    generating: 'Gerando o pacote Rails...',
                    success: 'Pacote Rails 8.1 gerado.',
                    generated_files: 'Arquivos gerados ({{count}})',
                    notes_heading: 'Observações',
                    notes: railsExportNoteMessages,
                    download_zip: 'Baixar ZIP',
                    retry: 'Tentar novamente',
                    error_semantic: 'Não foi possível gerar o pacote Rails.',
                    error_unauthenticated:
                        'Você precisa estar conectado para exportar pacotes Rails.',
                    error_invalid_request:
                        'Não foi possível exportar o diagrama. Ele pode ser inválido ou grande demais.',
                    error_rate_limited:
                        'Muitas solicitações de exportação. Aguarde um momento e tente novamente.',
                    error_unexpected:
                        'Não foi possível exportar o pacote Rails. Tente novamente.',
                    error_unsafe_path:
                        'A exportação contém um caminho de arquivo inseguro e não foi baixada.',
                    error_empty_files:
                        'A exportação não incluiu nenhum arquivo.',
                    error_invalid_package:
                        'O pacote gerado é inválido e não foi baixado.',

                    errors: {
                        empty_diagram:
                            'O diagrama não possui tabelas exportáveis.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'A exportação Django atualmente suporta PostgreSQL, MySQL, MariaDB e SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'Sobre esta exportação Django',
                    export_info:
                        'Esta exportação é um app Django pronto para integrar (`foxaldb_models`). 0001_initial.py é uma migração inicial do esquema atual, não um histórico de migrações Django reconstruído. A validação em tempo de execução contra Django 6.1.3 cobre SQLite, PostgreSQL, MySQL e MariaDB.',
                    explanation:
                        'Esta exportação é um app Django pronto para integrar (`foxaldb_models`). 0001_initial.py é uma migração inicial do esquema atual, não um histórico de migrações Django reconstruído. A validação em tempo de execução contra Django 6.1.3 cobre SQLite, PostgreSQL, MySQL e MariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Provedor: {{provider}}',
                    package_type:
                        'Pacote: app Django pronto para integrar (`foxaldb_models`)',
                    generating: 'Gerando o pacote Django...',
                    success: 'Pacote Django 6.1 gerado.',
                    generated_files: 'Arquivos gerados ({{count}})',
                    notes_heading: 'Observações',
                    warnings_heading: 'Avisos ({{count}})',
                    adaptations_heading_one: 'Adaptação técnica',
                    adaptations_heading_other:
                        'Adaptações técnicas ({{count}})',
                    path_label: 'Caminho: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'Baixar ZIP',
                    retry: 'Tentar novamente',
                    error_semantic: 'Não foi possível gerar o pacote Django.',
                    error_unauthenticated:
                        'Você precisa estar conectado para exportar pacotes Django.',
                    error_invalid_request:
                        'Não foi possível exportar o diagrama. Ele pode ser inválido ou grande demais.',
                    error_rate_limited:
                        'Muitas solicitações de exportação. Aguarde um momento e tente novamente.',
                    error_unexpected:
                        'A exportação Django falhou no servidor. Tente novamente.',
                    error_network:
                        'Não foi possível alcançar o servidor. Verifique sua conexão e tente novamente.',
                    error_unsafe_path:
                        'A exportação contém um caminho de arquivo inseguro e não foi baixada.',
                    error_empty_files:
                        'A exportação não incluiu nenhum arquivo.',
                    error_invalid_package:
                        'O pacote gerado é inválido e não foi baixado.',
                    errors: {
                        unsupported_database:
                            'A exportação Django não está disponível para este tipo de banco de dados.',
                        empty_diagram:
                            'O diagrama não tem tabelas exportáveis.',
                        unsupported_structural_field:
                            'Um campo de chave primária em «{{path}}» não pode ser representado no Django.',
                        mysql_catalog_collision:
                            'Catálogos MySQL colidem após remoção do catálogo para «{{path}}».',
                        mariadb_catalog_collision:
                            'Catálogos MariaDB colidem após remoção do catálogo para «{{path}}».',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'A exportação Drizzle atualmente oferece suporte a PostgreSQL, MySQL, MariaDB e SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'Sobre esta exportação Drizzle',
                    export_info:
                        'Esta exportação é um pacote de esquema Drizzle. schema.ts é a fonte da verdade. drizzle.config.ts não contém credenciais (apenas dialeto, caminho do esquema e diretório de saída). O histórico de migrações SQL não é reconstruído. A validação em tempo de execução com drizzle-kit cobre SQLite, PostgreSQL, MySQL e MariaDB.',
                    explanation:
                        'Esta exportação é um pacote de esquema Drizzle. schema.ts é a fonte da verdade. drizzle.config.ts não contém credenciais (apenas dialeto, caminho do esquema e diretório de saída). O histórico de migrações SQL não é reconstruído. A validação em tempo de execução com drizzle-kit cobre SQLite, PostgreSQL, MySQL e MariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Provedor: {{provider}}',
                    package_type:
                        'Pacote: esquema Drizzle (schema.ts + drizzle.config.ts)',
                    generating: 'Gerando o pacote Drizzle...',
                    success: 'Pacote Drizzle gerado.',
                    generated_files: 'Arquivos gerados ({{count}})',
                    notes_heading: 'Observações',
                    warnings_heading: 'Avisos ({{count}})',
                    adaptations_heading_one: 'Adaptação técnica',
                    adaptations_heading_other:
                        'Adaptações técnicas ({{count}})',
                    path_label: 'Caminho: {{path}}',
                    unknown_note:
                        'Uma nota de exportação adicional foi retornada e não pôde ser localizada.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'Baixar ZIP',
                    retry: 'Tentar novamente',
                    error_semantic: 'Não foi possível gerar o pacote Drizzle.',
                    error_unauthenticated:
                        'Você precisa estar conectado para exportar pacotes Drizzle.',
                    error_invalid_request:
                        'Não foi possível exportar o diagrama. Ele pode ser inválido ou grande demais.',
                    error_rate_limited:
                        'Muitas solicitações de exportação. Aguarde um momento e tente novamente.',
                    error_unexpected:
                        'A exportação Drizzle falhou no servidor. Tente novamente.',
                    error_network:
                        'Não foi possível alcançar o servidor. Verifique sua conexão e tente novamente.',
                    error_unsafe_path:
                        'A exportação contém um caminho de arquivo inseguro e não foi baixada.',
                    error_empty_files:
                        'A exportação não incluiu nenhum arquivo.',
                    error_invalid_package:
                        'O pacote gerado é inválido e não foi baixado.',
                    errors: {
                        unsupported_database:
                            'A exportação Drizzle não está disponível para este tipo de banco de dados.',
                        empty_diagram:
                            'O diagrama não tem tabelas exportáveis.',
                        unsupported_structural_field:
                            'Um campo de chave primária ou estrutural em "{{path}}" não pode ser representado no Drizzle.',
                        mysql_catalog_collision:
                            'Vários catálogos MySQL contêm a mesma tabela física "{{path}}" e não podem ser achatados com segurança em um único esquema Drizzle MySQL.',
                        mariadb_catalog_collision:
                            'Vários catálogos MariaDB contêm a mesma tabela física "{{path}}" e não podem ser achatados com segurança em um único esquema Drizzle MariaDB.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Escolha como exportar as migrations do Laravel.',
                    explanation:
                        'Gere um ZIP de arquivos de migration Laravel a partir do diagrama atual.',
                    filename_label: 'Nome do arquivo: {{filename}}',
                    laravel_version: 'Versão do Laravel',
                    version_recommended: 'Recomendada',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Versão Legacy',
                    legacy_warning_description:
                        'Esta versão do Laravel não recebe mais correções de segurança. A estrutura das migrations é verificada, mas a execução nesta versão não é mais testada automaticamente.',
                    include_indexes: 'Incluir índices da tabela',
                    include_indexes_description:
                        'Exportar as definições explícitas de índices.\nRestrições unique no nível do campo são sempre incluídas.',
                    include_foreign_keys: 'Incluir chaves estrangeiras',
                    include_foreign_keys_description:
                        'Exportar arquivos de migration separados para as chaves estrangeiras.',
                    export: 'Exportar',
                    generating: 'Gerando migrations do Laravel...',
                    error: 'Não foi possível exportar as migrations do Laravel. Tente novamente.',
                    error_unauthenticated:
                        'Você precisa estar autenticado para exportar migrations do Laravel.',
                    error_forbidden:
                        'Você não tem permissão para exportar este diagrama.',
                    error_not_found: 'Este diagrama não foi encontrado.',
                    error_empty: 'Este diagrama não tem tabelas exportáveis.',
                    error_invalid:
                        'Não foi possível exportar o diagrama. Verifique o esquema e tente novamente.',
                    error_network:
                        'Não foi possível contatar o servidor. Verifique sua conexão e tente novamente.',
                },
            },
        },

        export_dialog: {
            title: 'Exportar',
            description: 'Escolha um formato para exportar seu diagrama.',
            schema_code_section: 'Esquema / Código',
            visual_section: 'Visual',
            sql: {
                title: 'SQL',
                description: 'Script DDL do banco de dados do diagrama atual',
                description_generic: 'Script DDL de banco de dados',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'Exportação de arquivo em breve. Veja e copie DBML no painel lateral.',
            },
            diagram_json: {
                title: 'Diagrama JSON',
                description: 'Arquivo de diagrama FoxalDB portátil',
            },
            laravel_migrations: {
                title: 'Migrações Laravel',
                description: 'Arquivo ZIP de migrações Laravel',
            },
            png: {
                title: 'PNG',
                description: 'Imagem raster',
            },
            jpg: {
                title: 'JPG',
                description: 'Imagem raster',
            },
            svg: {
                title: 'SVG',
                description: 'Imagem vetorial',
            },
        },

        export_sql_dialog: {
            title: 'Exportar SQL',
            description:
                'Exporte o esquema do seu diagrama para o script {{databaseType}}',
            close: 'Fechar',
            loading: {
                text: 'A IA está gerando SQL para {{databaseType}}...',
                description: 'Isso pode levar até 30 segundos.',
            },
            error: {
                message:
                    'Erro ao gerar o script SQL. Tente novamente mais tarde.',
                description:
                    'Sinta-se à vontade para usar seu OPENAI_TOKEN, veja o manual <0>aqui</0>.',
            },
        },

        create_relationship_dialog: {
            title: 'Criar Relacionamento',
            primary_table: 'Tabela Primária',
            primary_field: 'Campo Primário',
            referenced_table: 'Tabela Referenciada',
            referenced_field: 'Campo Referenciado',
            primary_table_placeholder: 'Selecionar tabela',
            primary_field_placeholder: 'Selecionar campo',
            referenced_table_placeholder: 'Selecionar tabela',
            referenced_field_placeholder: 'Selecionar campo',
            no_tables_found: 'Nenhuma tabela encontrada',
            no_fields_found: 'Nenhum campo encontrado',
            create: 'Criar',
            cancel: 'Cancelar',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Este esquema parece {{detected}}, mas este diagrama é {{selected}}.',
                    description:
                        'A importação entre bancos de dados ainda não é suportada.',
                    cancel: 'Cancelar',
                },
                ambiguous: {
                    description:
                        'Não foi possível identificar o dialeto SQL automaticamente. Confirme como interpretar este esquema para o diagrama {{selected}} atual.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'Selecionar Esquema',
            description:
                'Múltiplos esquemas estão sendo exibidos. Selecione um para a nova tabela.',
            cancel: 'Cancelar',
            confirm: 'Confirmar',
        },

        update_table_schema_dialog: {
            title: 'Alterar Esquema',
            description: 'Atualizar o esquema da tabela "{{tableName}}"',
            cancel: 'Cancelar',
            confirm: 'Alterar',
        },

        create_table_schema_dialog: {
            title: 'Criar Novo Esquema',
            description:
                'Ainda não existem esquemas. Crie seu primeiro esquema para organizar suas tabelas.',
            create: 'Criar',
            cancel: 'Cancelar',
        },
        // TODO: Translate
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'Não foi possível abrir este diagrama. Verifique sua conexão e tente novamente.',
                load_local_failed:
                    'Não foi possível carregar o diagrama neste dispositivo. Tente novamente.',
                load_remote_failed:
                    'Não foi possível carregar seus diagramas online. Tente novamente.',
                session_restore_failed:
                    'Não foi possível restaurar sua sessão. Tente novamente.',
            },
            recovery: {
                retry: 'Tentar novamente',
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
                description: 'Algo deu errado. Tente novamente.',
            },
        },
        import_diagram_dialog: {
            title: 'Restaurar diagrama',
            description:
                'Envie um arquivo JSON de backup do diagrama. Isso cria um diagrama novo; não substitui nem mescla com o diagrama aberto.',
            cancel: 'Cancelar',
            import: 'Restaurar',
            error: {
                title: 'Não foi possível restaurar o diagrama',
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
            one_to_one: 'Um para Um',
            one_to_many: 'Um para Muitos',
            many_to_one: 'Muitos para Um',
            many_to_many: 'Muitos para Muitos',
        },

        canvas_context_menu: {
            new_table: 'Nova Tabela',
            new_view: 'Nova Visualização',
            new_relationship: 'Novo Relacionamento',
            new_area: 'Nova Área',
            new_note: 'Nova Nota',
        },

        table_node_context_menu: {
            edit_table: 'Editar Tabela',
            duplicate_table: 'Duplicar tabela',
            delete_table: 'Excluir Tabela',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'Mover para Área',
            no_area: 'Sem Área',
        },

        // TODO: Add translations
        snap_to_grid_tooltip: 'Snap to Grid (Hold {{key}})',

        editing_conflict: {
            one: '{{name}} também está editando isto.',
            two: '{{name1}} e {{name2}} também estão editando isto.',
            many: '{{name}} e mais {{count}} também estão editando isto.',
            fallback_name: 'Colaborador',
            last_writer_wins:
                'As alterações não estão bloqueadas. A última edição salva prevalece.',
        },

        tool_tips: {
            double_click_to_edit: 'Duplo clique para editar',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Projete, visualize e compartilhe seus diagramas de banco de dados.',
                support:
                    'Comece direto no navegador, ou entre para salvar seus diagramas online e colaborar.',
                guest_note:
                    'Sem uma conta, seus diagramas ficam neste navegador.',
                online_diagram: 'Entre para abrir este diagrama online.',
            },
            dialog: {
                account_title: 'Conta',
                login_title: 'Entrar no FoxalDB',
                register_title: 'Criar uma conta FoxalDB',
                account_description: 'Gerencie sua sessão atual.',
                login_description:
                    'Entre para salvar mais diagramas e mantê-los sincronizados.',
                register_description:
                    'Crie uma conta para salvar mais diagramas.',
                checking_session: 'Verificando sessão...',
                continue_without_account: 'Continuar sem conta',
                back: 'Voltar',
            },
            login: {
                title: 'Entrar',
                email_label: 'E-mail',
                password_label: 'Senha',
                submit: 'Entrar',
                submitting: 'Entrando...',
                switch_to_register: 'Cadastrar',
                forgot_password: 'Esqueceu a senha?',
                no_account: 'Não tem conta?',
            },
            password_visibility: {
                show: 'Mostrar senha',
                hide: 'Ocultar senha',
            },
            register: {
                title: 'Cadastro',
                first_name_label: 'Nome',
                last_name_label: 'Sobrenome',
                email_label: 'E-mail',
                password_label: 'Senha',
                password_confirmation_label: 'Confirmar senha',
                submit: 'Criar conta',
                submitting: 'Criando conta...',
                switch_to_login: 'Entrar',
                already_have_account: 'Já tem uma conta?',
                accept_terms:
                    'Aceito os <terms>Termos de uso</terms> e confirmo que li a <privacy>Política de privacidade</privacy>.',
                accept_terms_required:
                    'Aceite os Termos de uso para criar uma conta.',
            },
            account: {
                signed_in_as: 'Conectado como',
                logout: 'Sair',
                back_to_editor: 'Voltar ao editor',
            },
            settings: {
                title: 'Configurações do usuário',
                description: 'Atualize suas informações pessoais e sua senha.',
                change_password_heading: 'Alterar senha',
                current_password_label: 'Senha atual',
                new_password_label: 'Nova senha',
                password_confirmation_label: 'Confirmar nova senha',
                first_name_label: 'Nome',
                last_name_label: 'Sobrenome',
                email_label: 'Endereço de e-mail',
                email_change_password_hint:
                    'Informe sua senha atual para alterar o e-mail. Você precisará verificar o novo endereço.',
                email_change_success_description:
                    'Seu e-mail foi atualizado. Verifique o novo endereço antes de usar os recursos que exigem um e-mail verificado.',
                submit: 'Salvar alterações',
                submitting: 'Salvando...',
                success_title: 'Perfil atualizado',
                success_description: 'Seu perfil foi salvo.',
                diagram_creation: {
                    heading: 'Novos diagramas',
                    description:
                        'Ao criar um diagrama logado, o FoxalDB pode usar um local padrão ou perguntar sempre.',
                    ask_each_time: 'Perguntar sempre',
                    prefer_device: 'Este dispositivo (navegador) por padrão',
                    prefer_online: 'Minha conta FoxalDB (online) por padrão',
                    saving: 'Salvando preferência…',
                    reset_success_title: 'Preferência atualizada',
                    reset_success_description:
                        'Na próxima criação de um diagrama, perguntaremos onde salvar.',
                    save_error_title: 'Não foi possível salvar a preferência',
                    save_error_description:
                        'Não foi possível atualizar a preferência. Tente novamente.',
                },
                danger_zone: {
                    title: 'Zona de perigo',
                    description:
                        'O acesso é desativado imediatamente. Os dados online da conta podem ser restaurados por 90 dias. Depois disso, são excluídos permanentemente.',
                    device_warning:
                        'Os diagramas armazenados apenas neste dispositivo não são excluídos quando você fecha sua conta FoxalDB.',
                    delete_account: 'Excluir conta',
                    confirm_title: 'Excluir conta',
                    confirm_description:
                        'Seu acesso termina imediatamente. Você pode restaurar esta conta e os diagramas online elegíveis por 90 dias. Depois disso, a conta é excluída permanentemente. Os diagramas armazenados apenas neste dispositivo permanecem neste navegador.',
                    current_password_label: 'Senha atual',
                    current_password_invalid: 'A senha atual está incorreta.',
                    submit: 'Excluir conta',
                    submitting: 'Excluindo a conta...',
                    failure:
                        'Não foi possível excluir sua conta. Tente novamente.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Este endereço está associado a uma conta excluída recentemente.',
                recoverable_until:
                    'Esta conta pode ser restaurada até {{date}}.',
                restore_action: 'Restaurar minha conta',
                requesting: 'Enviando...',
                instructions_sent:
                    'Se esta conta puder ser restaurada, enviamos as instruções para este endereço de e-mail.',
                unavailable:
                    'Este endereço não pode ser usado para criar uma conta.',
                request_error:
                    'Não foi possível enviar as instruções de recuperação. Tente novamente.',
                page_title: 'FoxalDB — Restaurar conta',
                confirm_title: 'Restaurar sua conta',
                confirm_description:
                    'A restauração reativa sua conta e recupera os diagramas online elegíveis. Depois você ainda precisará entrar.',
                restoring: 'Restaurando...',
                restored_title: 'Sua conta foi restaurada.',
                restored_description:
                    'Entre com sua senha atual para continuar.',
                sign_in: 'Entrar',
                invalid_title:
                    'Este link de restauração é inválido ou expirou.',
                invalid_description:
                    'Peça um novo e-mail de restauração na página de cadastro.',
            },
            nav: {
                sign_in: 'Entrar',
                logout: 'Sair',
                loading: '...',
                user_menu: 'Conta',
                settings: 'Configurações',
                change_language: 'Idioma',
            },
            pages: {
                login_title: 'FoxalDB — Entrar',
                register_title: 'FoxalDB — Cadastro',
                checking_session: 'Verificando sessão…',
            },
            verify: {
                page_title: 'FoxalDB — Verificar e-mail',
                title: 'Verifique seu e-mail',
                description:
                    'Confirme seu e-mail antes de usar os recursos online do FoxalDB. Você continua conectado para reenviar a mensagem ou sair.',
                email_label: 'E-mail',
                resend: 'Reenviar e-mail',
                sending: 'Enviando…',
                sent: 'E-mail de verificação enviado.',
                resend_failure:
                    'Não foi possível enviar o e-mail de verificação. Tente de novo.',
                cooldown: 'Você pode reenviar em {{seconds}} segundos.',
                verified_title: 'E-mail verificado',
                verified_description:
                    'Seu e-mail foi verificado. Você pode usar os recursos online do FoxalDB.',
                verified_continue: 'Continuar',
                invalid_title: 'Link de verificação inválido',
                invalid_description:
                    'Este link é inválido ou expirou. Peça outro e-mail se ainda estiver conectado.',
                sign_in: 'Entrar',
                logout: 'Sair',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Esqueci a senha',
                    title: 'Esqueceu a senha?',
                    description:
                        'Informe o e-mail da sua conta FoxalDB. Se existir uma conta, enviaremos um link de redefinição.',
                    email_label: 'E-mail',
                    send: 'Enviar link',
                    sending: 'Enviando…',
                    sent: 'Se existir uma conta para este e-mail, um link de redefinição foi enviado.',
                    back_to_sign_in: 'Voltar para entrar',
                },
                reset: {
                    page_title: 'FoxalDB — Redefinir senha',
                    title: 'Redefinir sua senha',
                    email_label: 'E-mail',
                    password_label: 'Nova senha',
                    password_confirmation_label: 'Confirmar nova senha',
                    submit: 'Redefinir senha',
                    submitting: 'Redefinindo…',
                    success_title: 'Senha atualizada',
                    success_description:
                        'Sua senha foi redefinida. Entre com a nova senha.',
                    invalid_title: 'Link inválido',
                    invalid_description:
                        'Este link de redefinição é inválido ou expirou. Solicite um novo link para continuar.',
                    sign_in: 'Entrar',
                },
                errors: {
                    rate_limit:
                        'Muitas solicitações. Aguarde e tente novamente.',
                    server: 'Não foi possível concluir a solicitação. Tente novamente.',
                },
            },
            errors: {
                first_name_required: 'O nome é obrigatório.',
                last_name_required: 'O sobrenome é obrigatório.',
                generic: 'Algo deu errado.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Estilo de referências',
                inline: 'Refs inline',
                standard: 'Refs padrão',
                show_inline: 'Mostrar refs inline',
                show_standard: 'Mostrar refs padrão',
                hint: 'Escolha como as relações são escritas no DBML exportado.',
            },
        },

        merge_wizard: {
            title: 'Mesclar',
            description: 'Fonte para comparar',
            source_label: 'Fonte',
            source_hint: 'O formato é detectado automaticamente.',
            choose_file: 'Importar um arquivo',
            change_file_aria: 'Arquivo selecionado: {{name}}. Escolher outro.',
            analyzing: 'Detectando a fonte…',
            detection: {
                unsupported_description:
                    'Este formato não é compatível com a mesclagem.',
            },
            compare: 'Comparar',
            comparing: 'Comparando…',
            cancel: 'Cancelar',
            applying: 'Aplicando…',
            applied: 'Mesclagem aplicada',
            unavailable: 'A mesclagem está disponível para diagramas salvos.',
            include_deletions: {
                label: 'Propor exclusões',
                description:
                    'Propor remover do diagrama os elementos ausentes na fonte comparada.',
                warning:
                    'Uma fonte parcial pode propor exclusões de elementos que ela não contém.',
                warning_info_aria:
                    'Informações sobre exclusões com fonte parcial',
            },
            errors: {
                unable_to_detect: 'Não foi possível reconhecer esta fonte.',
                unsupported_source: 'Esta fonte não é suportada.',
                unsupported_file_extension:
                    'Este tipo de arquivo não é suportado.',
                malformed_source: 'Não foi possível ler esta fonte.',
                invalid_diagram_json:
                    'O JSON do diagrama é inválido. Verifique o arquivo e tente novamente.',
                malformed_archive:
                    'Não foi possível ler este arquivo compactado.',
                unreadable_file: 'Não foi possível ler o arquivo selecionado.',
                file_too_large: 'Este arquivo é grande demais.',
                malformed_diagram: 'Não foi possível comparar esta fonte.',
                database_type_mismatch:
                    'Esta fonte não corresponde ao banco do diagrama.',
                payload_too_large: 'A comparação é grande demais.',
                analysis_failed: 'A comparação falhou.',
                rate_limit: 'Comparações demais. Tente de novo em instantes.',
                unauthenticated: 'Entre para comparar.',
                forbidden: 'Você não pode comparar este diagrama.',
                unexpected: 'A comparação falhou.',
                autosave_failed:
                    'Não foi possível salvar o diagrama antes de comparar.',
                stale_comparison: 'O diagrama mudou. Compare novamente.',
                incomplete_selection:
                    'Esta comparação está desatualizada. Compare novamente.',
                project_unreadable: 'Não foi possível ler este projeto.',
                invalid_resolution: 'Escolha uma opção válida para continuar.',
            },
            apply_errors: {
                malformed_diagram: 'Não foi possível aplicar a mesclagem.',
                database_type_mismatch:
                    'Esta fonte não corresponde ao banco do diagrama.',
                payload_too_large: 'A mesclagem é grande demais.',
                unsupported_source: 'Esta fonte não é compatível.',
                analysis_failed: 'A mesclagem falhou.',
                rate_limit:
                    'Muitas tentativas de mesclagem. Tente novamente em instantes.',
                unauthenticated: 'Entre para mesclar.',
                forbidden: 'Você não pode mesclar este diagrama.',
                unexpected: 'A mesclagem falhou.',
            },
            preview: {
                canvas_aria:
                    'Pré-visualização do diagrama de mesclagem de esquema',
            },
            result: {
                summary: 'Revise as alterações antes de mesclar.',
                change_legend_aria: 'Legenda dos ícones de alteração',
                change_legend_title: 'Legenda',
                operation_detail_aria: 'Detalhes da alteração',
                changes: 'Alterações',
                preview: 'Pré-visualização',
                no_differences: 'Nenhuma diferença encontrada',
                done: 'Concluir',
                views_not_compared:
                    'Este formato de origem não permite comparar visões de forma confiável.',
                analysis_error: 'Não foi possível revisar esta comparação.',
                empty_section: 'Nenhuma alteração',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} propriedade alterada',
                properties_changed_other: '{{count}} propriedades alteradas',
                merge_one: 'Mesclar {{count}} alteração',
                merge_other: 'Mesclar {{count}} alterações',
                select_change: 'Selecionar alteração: {{description}}',
                select_all_section:
                    'Selecionar todas as alterações de {{section}}',
                attribute_changed: '{{attribute}} alterado',
                empty_value: 'nenhum',
                sections: {
                    table: 'Tabelas',
                    field: 'Campos',
                    relationship: 'Relacionamentos',
                    index: 'Índices',
                    check: 'Restrições CHECK',
                    view: 'Visões',
                },
                merge_disabled_empty:
                    'Selecione pelo menos uma alteração para mesclar.',
                merge_disabled_conflict:
                    'Resolva o conflito selecionado antes de mesclar.',
                merge_disabled_conflicts_one:
                    '{{count}} conflito deve ser resolvido antes de mesclar.',
                merge_disabled_conflicts_other:
                    '{{count}} conflitos devem ser resolvidos antes de mesclar.',
                section_conflict:
                    'Esta categoria contém um conflito que deve ser resolvido.',
                pk_confirm_title: 'Confirmar alteração da chave primária',
                pk_confirm_description:
                    'Esta mesclagem reduz uma chave primária composta e pode alterar as regras de unicidade da tabela.',
                pk_confirm_tables: 'Tabelas afetadas: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'A restrição CHECK existente permanece porque as exclusões estão desativadas. Selecione esta adição somente se ela for independente.',
                    ambiguous_index_replacement:
                        'O índice existente permanece porque as exclusões estão desativadas. Selecione esta adição somente se ela for independente.',
                    invalid_check:
                        'Esta expressão CHECK é inválida e não pode ser aplicada.',
                    unresolved_check:
                        'Não foi possível determinar as colunas usadas por esta restrição.',
                    check_resource_limit:
                        'Esta expressão CHECK é grande demais para ser analisada e não pode ser aplicada.',
                    surviving_check_requires_deletion:
                        'Esta alteração exige a exclusão de uma restrição CHECK.',
                    surviving_check_blocks_field_change:
                        'Esta alteração está bloqueada porque uma restrição CHECK mantida não pode ser removida.',
                    unresolved_check_requires_deletion:
                        'Esta alteração exige a exclusão de uma restrição CHECK não resolvida.',
                    unresolved_check_blocks_field_change:
                        'Esta alteração está bloqueada porque uma restrição CHECK não resolvida não pode ser comprovada como compatível.',
                    unresolved_check_conflicts_with_field_change:
                        'Esta operação é incompatível com outra alteração selecionada.',
                    mutual_field_check:
                        'Estas novas verificações de campo dependem uma da outra e ambas devem ser selecionadas.',
                    blocked_prerequisite:
                        'Esta alteração depende de uma operação bloqueada.',
                    composite_primary_key_reduction:
                        'Esta alteração reduz uma chave primária composta.',
                    composite_primary_key_change:
                        'Esta alteração modifica uma chave primária composta.',
                    active_conflict:
                        'Esta operação é incompatível com outra alteração selecionada.',
                    blocked: 'Esta operação não pode ser aplicada.',
                },
                change: {
                    add: 'Adicionar',
                    modify: 'Modificar',
                    rename: 'Renomear',
                    delete: 'Excluir',
                },
                action_description: {
                    add: 'Adicionar {{label}}',
                    modify: 'Modificar {{label}}',
                    rename: 'Renomear {{from}} para {{to}}',
                    delete: 'Excluir {{label}}',
                },
                entity: {
                    table: 'Tabela {{name}}',
                    view: 'Visão {{name}}',
                },
                cardinality: {
                    one: 'um',
                    many: 'vários',
                },
                attributes: {
                    type: 'Tipo',
                    nullable: 'Aceita nulo',
                    primaryKey: 'Chave primária',
                    unique: 'Único',
                    increment: 'Auto incremento',
                    isArray: 'Matriz',
                    length: 'Comprimento',
                    precision: 'Precisão',
                    scale: 'Escala',
                    default: 'Valor padrão',
                    comment: 'Comentário',
                    check: 'Verificação',
                    collation: 'Agrupamento',
                    name: 'Nome',
                    onDelete: 'Ao excluir',
                    onUpdate: 'Ao atualizar',
                    sourceCardinality: 'Cardinalidade de origem',
                    targetCardinality: 'Cardinalidade de destino',
                    materialized: 'Materializada',
                    indexes: 'Índices alterados',
                    checks: 'Verificações alteradas',
                    dependencies: 'Dependências alteradas',
                    sourceFields: 'Campos de origem alterados',
                    targetFields: 'Campos de destino alterados',
                },
            },
        },

        legal: {
            nav: {
                label: 'Informações legais',
                legal: 'Aviso legal',
                privacy: 'Política de privacidade',
                terms: 'Termos de uso',
                source: 'Código-fonte',
                home: 'Início',
            },
            last_updated: 'Última atualização: {{date}}',
            pages: {
                legal_title: 'FoxalDB aviso legal',
                privacy_title: 'FoxalDB política de privacidade',
                terms_title: 'FoxalDB termos de uso',
            },
        },

        language_select: {
            change_language: 'Idioma',
        },

        on: 'Ligado',
        off: 'Desligado',
    },
};

export const pt_BRMetadata: LanguageMetadata = {
    name: 'Portuguese (Brazil)',
    nativeName: 'Português (Brasil)',
    code: 'pt_BR',
    countryCode: 'br',
};
