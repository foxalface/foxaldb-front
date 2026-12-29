import type { LanguageMetadata, LanguageTranslation } from '../types';
import { railsExportNoteMessages } from '../rails-export-notes/es';
import { djangoExportNoteMessages } from '../django-export-notes/es';
import { drizzleExportNoteMessages } from '../drizzle-export-notes/es';

export const es: LanguageTranslation = {
    translation: {
        validation: {
            required: 'Obligatorio',
            required_fields: 'Completa los campos obligatorios.',
            invalid_fields: 'Algunos campos requieren tu atención.',
            invalid_email: 'Introduce un correo electrónico válido.',
            password_confirmation: 'Las contraseñas no coinciden.',
            invalid: 'Revisa este campo.',
            too_short: 'Esto es demasiado corto.',
            too_long: 'Esto es demasiado largo.',
            already_used: 'Esto ya está en uso.',
        },
        errors: {
            network:
                'Problema de red. Comprueba tu conexión e inténtalo de nuevo.',
            forbidden: 'No tienes permiso para hacer eso.',
            not_found: 'No pudimos encontrar eso.',
            server: 'Algo salió mal de nuestro lado. Inténtalo de nuevo.',
            too_many_requests:
                'Demasiadas solicitudes. Espera e inténtalo de nuevo.',
            unauthenticated: 'Inicia sesión para continuar.',
            session_expired: 'Tu sesión ha caducado. Vuelve a iniciar sesión.',
            invalid_credentials: 'El correo o la contraseña no son correctos.',
            generic: 'Algo salió mal. Inténtalo de nuevo.',
        },
        toast: {
            close: 'Cerrar',
        },
        canvas_toasts: {
            incompatible_fields_title: 'Los tipos de campo no son compatibles',
            incompatible_fields_description:
                'Las relaciones solo pueden crearse entre tipos de campo compatibles',
        },
        dbml_toasts: {
            generate_failed_title: 'La exportación DBML falló',
            generate_failed_description: 'No se pudo generar el DBML.',
            empty_field_names:
                'Algunos campos sin nombre en {{tables}} quedaron fuera de la exportación DBML.',
        },
        editor_sidebar: {
            tables: 'Tablas',
            refs: 'Refs',
            dependencies: 'Dependencias',
            custom_types: 'Tipos Personalizados',
            conversations: 'Conversaciones',
            conversations_unread_aria:
                '{{count}} mensajes no leídos en conversaciones',
            visuals: 'Visuales',
            activities: 'Actividad',
            share: 'Compartir',
            tags: 'Etiquetas',
            filters: 'Filtros',
        },
        menu: {
            actions: {
                diagram: 'Diagrama',
                new: 'Nuevo...',
                open: 'Abrir...',
                save: 'Guardar',
                import: 'Importar Base de Datos',
                export: 'Exportar...',
                export_laravel_migrations: 'Laravel migrations',
                export_sql: 'Exportar SQL',
                export_as: 'Exportar como',
                merge: 'Fusionar...',
                delete_diagram: 'Eliminar',
            },
            edit: {
                edit: 'Editar',
                undo: 'Deshacer',
                redo: 'Rehacer',
                clear: 'Limpiar',
            },
            view: {
                view: 'Ver',
                hide_cardinality: 'Ocultar Cardinalidad',
                show_cardinality: 'Mostrar Cardinalidad',
                show_field_attributes: 'Mostrar Atributos de Campo',
                hide_field_attributes: 'Ocultar Atributos de Campo',
                show_sidebar: 'Mostrar Barra Lateral',
                hide_sidebar: 'Ocultar Barra Lateral',
                zoom_on_scroll: 'Zoom al Desplazarse',
                show_views: 'Vistas de Base de Datos',
                theme: 'Tema',
                show_dependencies: 'Mostrar dependencias',
                hide_dependencies: 'Ocultar dependencias',
                // TODO: Translate
                show_minimap: 'Show Mini Map',
                hide_minimap: 'Hide Mini Map',
            },
            help: {
                help: 'Ayuda',
                docs_website: 'Documentación',
                join_discord: 'Únete a nosotros en Discord',
            },
        },

        delete_diagram_alert: {
            title: 'Eliminar diagrama',
            description:
                'Esta acción no se puede deshacer. Esto eliminará permanentemente el diagrama.',
            description_online:
                'Este diagrama se eliminará y podrá recuperarse durante 90 días. Después, se eliminará de forma permanente.',
            cancel: 'Cancelar',
            delete: 'Eliminar',
            delete_failed: 'No se pudo eliminar el diagrama.',
        },

        clear_diagram_alert: {
            title: 'Limpiar Diagrama',
            description:
                'Esta acción no se puede deshacer. Esto eliminará permanentemente todos los datos en el diagrama.',
            cancel: 'Cancelar',
            clear: 'Limpiar',
        },

        diagram_save: {
            failed: 'No se pudieron guardar los cambios.',
            duplicate_tag_name: 'Ya existe una etiqueta con este nombre.',
            duplicate_saved_filter_name:
                'Ya existe un filtro guardado con este nombre.',
            stale_saved_filter: 'Otra persona cambió este filtro guardado.',
            invalid_saved_filter: 'Este filtro guardado no es válido.',
        },

        diagram_access: {
            removed: {
                title: 'Acceso eliminado',
                description: 'Ya no tienes acceso a este diagrama.',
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
            title: 'Organizar Diagrama Automáticamente',
            description:
                'Esta acción reorganizará todas las tablas en el diagrama. ¿Deseas continuar?',
            reorder: 'Organizar Automáticamente',
            cancel: 'Cancelar',
        },

        copy_to_clipboard_toast: {
            unsupported: {
                title: 'Copia fallida',
                description: 'Portapapeles no soportado',
            },
            failed: {
                title: 'Copia fallida',
                description: 'Algo salió mal. Por favor, inténtelo de nuevo.',
            },
        },

        theme: {
            system: 'Sistema',
            light: 'Claro',
            dark: 'Oscuro',
        },

        zoom: {
            on: 'Encendido',
            off: 'Apagado',
        },

        last_saved: 'Último guardado',
        saved: 'Guardado',
        loading_diagram: 'Cargando diagrama...',
        deselect_all: 'Deseleccionar todo',
        select_all: 'Seleccionar todo',
        delete: 'Eliminar',
        clear: 'Limpiar',
        show_more: 'Mostrar más',
        show_less: 'Mostrar menos',
        copy_to_clipboard: 'Copy to Clipboard',
        copied: 'Copied!',

        tags: {
            title: 'Etiquetas',
            assign: 'Asignar etiquetas',
            search: 'Buscar una etiqueta',
            no_results: 'Ninguna etiqueta coincidente',
            create_tag: 'Crear etiqueta',
            open_tags_panel: 'Abrir panel de etiquetas',
            empty_state: {
                title: 'Ninguna etiqueta',
                description:
                    'Las etiquetas marcan tablas, vistas, campos y relaciones para que puedas filtrar el diagrama.',
                search_description: 'Prueba otro término de búsqueda.',
            },
            create_dialog: {
                title: 'Crear etiqueta',
                description:
                    'Los nombres de etiqueta deben ser únicos en el diagrama.',
                cancel: 'Cancelar',
                confirm_create: 'Crear',
                confirm_create_and_assign: 'Crear y asignar',
                create_options: 'Más opciones de creación',
            },
        },
        side_panel: {
            view_all_options: 'Ver todas las opciones...',
            search_placeholder: 'Buscar...',
            tags_section: {
                title: 'Etiquetas',
                add_tag: 'Añadir una etiqueta',
                search: 'Buscar una etiqueta',
                collapse: 'Contraer todo',
                clear: 'Borrar filtro',
                no_results: 'Ninguna etiqueta coincide con tu búsqueda.',
                empty_state: {
                    title: 'Ninguna etiqueta',
                    description:
                        'Las etiquetas identifican tablas, vistas, campos y relaciones para filtrar el diagrama.',
                },
                name_placeholder: 'Nombre de la etiqueta',
                save_name: 'Guardar el nombre',
                empty_name: 'Introduce un nombre de etiqueta.',
                name_too_long:
                    'Los nombres de etiqueta pueden tener como máximo 255 caracteres.',
                duplicate_name: 'Ya existe una etiqueta con este nombre.',
                actions: 'Acciones de la etiqueta',
                rename: 'Renombrar la etiqueta',
                delete: 'Eliminar la etiqueta',
                assignments: 'Asignaciones',
                assignment_count_one: '1 asignación',
                assignment_count_other: '{{count}} asignaciones',
                unused: 'Sin usar',
                no_assignments: 'Ninguna asignación',
                remove_assignment: 'Quitar la asignación de {{name}}',
                locate: 'Localizar {{name}}',
                hidden: '{{name}} está oculto por los filtros actuales.',
                groups: {
                    tables: 'Tablas',
                    views: 'Vistas',
                    fields: 'Campos',
                    relationships: 'Relaciones',
                },
                delete_dialog: {
                    title: 'Eliminar la etiqueta',
                    description:
                        'La etiqueta « {{name}} » se eliminará, junto con {{count}} asignaciones. Los filtros que usan esta etiqueta pueden cambiar. Las tablas, vistas, campos y relaciones no se eliminan.',
                    confirm: 'Eliminar la etiqueta',
                    cancel: 'Cancelar',
                },
            },
            filters_section: {
                title: 'Filtros',
                match_label: 'Coincidencia',
                match: {
                    any: 'Alguna',
                    all: 'Todas',
                    none: 'Ninguna',
                    any_hint: 'Al menos una etiqueta seleccionada',
                    all_hint: 'Todas las etiquetas seleccionadas',
                    none_hint: 'Ninguna de las etiquetas seleccionadas',
                },
                summary: {
                    no_constraint: 'Sin restricción de etiquetas',
                    selected: '{{count}} seleccionadas',
                },
                clear: 'Borrar',
                empty: 'No hay etiquetas en este diagrama',
                tabs: {
                    schemas: 'Esquemas',
                },
                areas: {
                    no_constraint: 'Sin restricción de área',
                    empty: 'No hay áreas en este diagrama',
                    color: 'Color del área',
                },
                schemas: {
                    no_constraint: 'Sin restricción de esquema',
                    empty: 'No hay esquemas en este diagrama',
                },
                query: {
                    empty: 'Sin condiciones',
                    empty_state: {
                        title: 'Sin filtros',
                        description:
                            'Añada una condición o un grupo para empezar',
                        add_condition: 'Añadir condición',
                        add_group: 'Añadir grupo',
                    },
                    add: 'Añadir',
                    add_condition: 'Condición',
                    add_group: 'Grupo',
                    delete_all: 'Eliminar todo',
                    delete_condition: 'Eliminar condición',
                    delete_group: 'Eliminar grupo',
                    remove: 'Eliminar',
                    status_active: 'Condición activa',
                    status_incomplete: 'Condición incompleta no aplicada',
                    collapse_group: 'Contraer grupo',
                    expand_group: 'Expandir grupo',
                    group_incomplete_warning:
                        'Este grupo contiene condiciones incompletas',

                    group_operator: 'Operador del grupo',
                    views_hidden:
                        'Las vistas están ocultas por el menú Ver. Este filtro puede seguir apuntando a vistas, pero permanecen fuera del lienzo hasta que se active Vistas de Base de Datos.',
                    too_complex:
                        'Este filtro es demasiado complejo. Simplifíquelo antes de aplicarlo.',
                    target: {
                        label: 'Destino',
                        table: 'Tabla',
                        field: 'Campo',
                        relationship: 'Relación',
                        view: 'Vista',
                    },
                    property: {
                        label: 'Propiedad',
                        tag: 'Etiqueta',
                        area: 'Área',
                        schema: 'Esquema',
                        name: 'Nombre',
                    },
                    operator: {
                        label: 'Operador',
                        is_any_of: 'es alguno de',
                        is_all_of: 'es todos de',
                        is_none_of: 'no es ninguno de',
                        contains: 'contiene',
                        does_not_contain: 'no contiene',
                        starts_with: 'empieza por',
                        ends_with: 'termina por',
                        is: 'es',
                        is_not: 'no es',
                    },
                    operator_group: {
                        and: 'Y',
                        or: 'O',
                    },
                    value: {
                        label: 'Valor',
                        tags: 'Etiquetas',
                        areas: 'Áreas',
                        schemas: 'Esquemas',
                        name_placeholder: 'Nombre',
                        select: 'Seleccionar',
                        summary_more: '{{name}} +{{count}}',
                        none: 'Elegir valores',
                        selected: '{{count}} seleccionados',
                        empty_options: 'Nada que elegir',
                    },
                },
                saved: {
                    tab_editor: 'Editor',
                    tab_saved: 'Guardados',
                    custom_filter: 'Filtro personalizado',
                    save: 'Guardar',
                    save_as: 'Guardar como',
                    save_menu: 'Más acciones de guardado',
                    saved_state: 'Guardado',
                    unsaved_changes: 'Cambios sin guardar',
                    invalid: 'Filtro no válido',
                    invalid_tooltip:
                        'Este filtro guardado hace referencia a algo que ya no existe.',
                    missing_reference:
                        'Esta condición hace referencia a algo que ya no existe.',
                    definition_changed:
                        'El filtro guardado compartido ha cambiado.',
                    detached:
                        'Este filtro guardado se eliminó. Guárdalo como un filtro nuevo.',
                    reload: 'Recargar',
                    search_placeholder: 'Buscar filtros...',
                    empty_title: 'No hay filtros guardados',
                    empty_description:
                        'Guarda un filtro para reutilizarlo en este diagrama.',
                    no_results:
                        'Ningún filtro guardado coincide con la búsqueda.',
                    clear_search: 'Borrar',
                    active: 'Filtro activo',
                    actions: 'Acciones para {{name}}',
                    duplicate: 'Duplicar',
                    delete: 'Eliminar',
                    delete_title: 'Eliminar filtro guardado',
                    delete_description:
                        'Se eliminará el filtro guardado «{{name}}».',
                    cancel: 'Cancelar',
                    name_label: 'Nombre del filtro',
                    name_description:
                        'Elige un nombre para este filtro guardado.',
                    create_title: 'Guardar filtro',
                    save_as_title: 'Guardar como',
                    empty_name: 'Escribe un nombre.',
                    duplicate_name:
                        'Ya existe un filtro guardado con este nombre.',
                    name_too_long: 'Usa 255 caracteres como máximo.',
                    unsaved_title: 'Cambios sin guardar',
                    unsaved_description:
                        'El filtro actual tiene cambios que no se han guardado.',
                    unsaved_confirm: 'Continuar',
                    unsaved_cancel: 'Cancelar',
                },
            },
            tables_section: {
                tables: 'Tablas',
                add_table: 'Agregar Tabla',
                add_view: 'Agregar Vista',
                filter: 'Filtrar',
                collapse: 'Colapsar Todo',
                // TODO: Translate
                clear: 'Clear Filter',
                no_results: 'No tables found matching your filter.',
                // TODO: Translate
                show_list: 'Show Table List',
                show_dbml: 'Show DBML Editor',

                table: {
                    fields: 'Campos',
                    nullable: '¿Opcional?',
                    primary_key: 'Clave Primaria',
                    indexes: 'Índices',
                    check_constraints: 'Restricciones de verificación',
                    comments: 'Comentarios',
                    no_comments: 'Sin comentarios',
                    add_field: 'Agregar Campo',
                    add_index: 'Agregar Índice',
                    add_check: 'Agregar verificación',
                    index_select_fields: 'Seleccionar campos',
                    field_name: 'Nombre',
                    field_type: 'Tipo',
                    no_types_found: 'No se encontraron tipos',
                    field_actions: {
                        menu_title: 'Opciones del campo',
                        attributes: 'Atributos',
                        title: 'Atributos del Campo',
                        open_discussion: 'Abrir conversación',
                        unique: 'Único',
                        auto_increment: 'Autoincremento',
                        comments: 'Comentarios',
                        no_comments: 'Sin comentarios',
                        delete_field: 'Eliminar Campo',
                        // TODO: Translate
                        default_value: 'Default Value',
                        no_default: 'No default',
                        // TODO: Translate
                        character_length: 'Max Length',
                        precision: 'Precisión',
                        scale: 'Escala',
                    },
                    index_actions: {
                        title: 'Atributos del Índice',
                        name: 'Nombre',
                        unique: 'Único',
                        index_type: 'Tipo de Índice',
                        delete_index: 'Eliminar Índice',
                    },
                    check_constraint_actions: {
                        title: 'Restricción de verificación',
                        expression: 'Expresión',
                        delete: 'Eliminar restricción',
                    },
                    table_actions: {
                        title: 'Acciones de la Tabla',
                        open_discussion: 'Abrir conversación',
                        change_schema: 'Cambiar Esquema',
                        add_field: 'Agregar Campo',
                        add_index: 'Agregar Índice',
                        duplicate_table: 'Duplicar tabla',
                        delete_table: 'Eliminar Tabla',
                    },
                },
                empty_state: {
                    title: 'No hay tablas',
                    description: 'Crea una tabla para comenzar',
                },
            },
            refs_section: {
                refs: 'Refs',
                filter: 'Filtrar',
                clear: 'Borrar filtro',
                no_results:
                    'No se encontraron referencias que coincidan con tu filtro.',
                collapse: 'Colapsar Todo',
                add_relationship: 'Agregar Relación',
                relationships: 'Relaciones',
                dependencies: 'Dependencias',
                relationship: {
                    relationship: 'Relación',
                    primary: 'Tabla Primaria',
                    foreign: 'Tabla Relacionada',
                    cardinality: 'Cardinalidad',
                    on_delete: 'On delete',
                    on_update: 'On update',
                    delete_relationship: 'Eliminar',
                    switch_tables: 'Intercambiar tablas',
                    referential_action: {
                        none: 'No action',
                        cascade: 'Cascade',
                        set_null: 'Set null',
                        restrict: 'Restrict',
                    },
                    relationship_actions: {
                        title: 'Acciones',
                        open_discussion: 'Abrir conversación',
                        delete_relationship: 'Eliminar',
                    },
                },
                dependency: {
                    dependency: 'Dependencia',
                    table: 'Tabla',
                    dependent_table: 'Vista Dependiente',
                    delete_dependency: 'Eliminar',
                    dependency_actions: {
                        title: 'Acciones',
                        delete_dependency: 'Eliminar',
                    },
                },
                empty_state: {
                    title: 'Sin relaciones',
                    description: 'Crea una relación para comenzar',
                },
            },

            areas_section: {
                areas: 'Áreas',
                add_area: 'Agregar Área',
                filter: 'Filtrar',
                clear: 'Limpiar Filtro',
                no_results:
                    'No se encontraron áreas que coincidan con tu filtro.',

                area: {
                    area_actions: {
                        title: 'Acciones del Área',
                        edit_name: 'Editar Nombre',
                        delete_area: 'Eliminar Área',
                    },
                },
                empty_state: {
                    title: 'Sin áreas',
                    description: 'Crea un área para comenzar',
                },
            },

            visuals_section: {
                visuals: 'Visuales',
                tabs: {
                    areas: 'Áreas',
                    notes: 'Notas',
                },
            },

            notes_section: {
                filter: 'Filtrar',
                add_note: 'Agregar Nota',
                no_results: 'No se encontraron notas',
                clear: 'Limpiar Filtro',
                empty_state: {
                    title: 'Sin Notas',
                    description:
                        'Crea una nota para agregar anotaciones de texto en el lienzo',
                },
                note: {
                    empty_note: 'Nota vacía',
                    note_actions: {
                        title: 'Acciones de Nota',
                        edit_content: 'Editar Contenido',
                        delete_note: 'Eliminar Nota',
                    },
                },
            },

            custom_types_section: {
                custom_types: 'Tipos Personalizados',
                filter: 'Filtrar',
                clear: 'Limpiar Filtro',
                no_results:
                    'No se encontraron tipos personalizados que coincidan con tu filtro.',
                new_type: 'Nuevo Tipo',
                empty_state: {
                    title: 'Sin tipos personalizados',
                    description:
                        'Los tipos personalizados aparecerán aquí cuando estén disponibles en tu base de datos',
                },
                custom_type: {
                    kind: 'Tipo',
                    enum_values: 'Valores Enum',
                    composite_fields: 'Campos',
                    no_fields: 'Sin campos definidos',
                    no_values: 'No hay valores de enum definidos',
                    field_name_placeholder: 'Nombre del campo',
                    field_type_placeholder: 'Seleccionar tipo',
                    add_field: 'Agregar Campo',
                    no_fields_tooltip:
                        'Sin campos definidos para este tipo personalizado',
                    custom_type_actions: {
                        title: 'Acciones',
                        highlight_fields: 'Resaltar Campos',
                        delete_custom_type: 'Eliminar',
                        clear_field_highlight: 'Quitar Resaltado',
                    },
                    delete_custom_type: 'Eliminar Tipo',
                },
            },
            conversations_section: {
                title: 'Conversaciones',
                tabs_label: 'Conversaciones',
                tabs: {
                    active: 'Activas',
                    archives: 'Archivadas',
                },
                loading: 'Cargando conversaciones…',
                filter: 'Filtrar',
                clear: 'Borrar filtro',
                no_results_title: 'Sin resultados',
                no_results_description:
                    'No se encontraron conversaciones que coincidan con su filtro.',

                type_filter: {
                    trigger: 'Tipo',
                    label: 'Filtrar por tipo',
                    trigger_aria: 'Filtrar por tipo de conversación',
                },
                loading_more: 'Loading more…',
                load_more: 'Load more',
                retry: 'Reintentar',
                dismiss: 'Dismiss',
                read_only: 'Solo lectura',
                deleted_user: 'Usuario eliminado',
                unread: {
                    badge_aria: '{{count}} mensajes no leídos',
                },
                inactive: {
                    title: 'Conversaciones unavailable',
                    description:
                        'Conversaciones are only available on authenticated cloud diagrams.',
                },
                empty: {
                    active_title: 'Ninguna conversación',
                    active_description: 'Crea una conversación para empezar',
                    archives_title: 'No archived conversaciones',
                    archives_description:
                        'Archived conversaciones will appear here when you close a thread.',
                },
                errors: {
                    load_title: 'Could not load conversaciones',
                    load_description:
                        'Something went wrong while loading conversaciones. Please try again.',
                },
                mutation_errors: {
                    generic:
                        'Could not update the conversation. Please try again.',
                },
                target_entry: {
                    open: 'Abrir conversación',
                    start: 'Iniciar conversación',
                    pending: 'Iniciando conversación…',
                    diagram_name: 'Diagrama',
                    open_aria: 'Abrir conversación para {{name}}',
                    start_aria: 'Iniciar conversación para {{name}}',
                    open_tooltip: 'Abrir conversación para {{name}}',
                    start_tooltip: 'Iniciar conversación para {{name}}',
                    pending_tooltip: 'Iniciando conversación para {{name}}…',
                    action_tooltip: 'Conversación',
                    unavailable_description:
                        'No puede iniciar conversaciones en este diagrama.',
                    errors: {
                        validation:
                            'Este objetivo no es válido para una conversación.',
                        forbidden:
                            'No tiene permiso para iniciar esta conversación.',
                        not_found:
                            'Este objetivo ya no está disponible en el diagrama.',
                        conflict:
                            'No se pudo iniciar esta conversación ahora. Inténtelo de nuevo.',
                        generic:
                            'No se pudo abrir esta conversación. Inténtelo de nuevo.',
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
                    message_count: '{{count}} mensajes',
                    no_messages: 'Aún no hay mensajes',
                    last_activity: 'Última actividad',
                    open_aria: 'Abrir conversación de {{target}}',
                    focus_target_aria: 'Mostrar {{target}} en el diagrama',
                    author_tooltip: 'Último mensaje de {{name}}',
                    author_missing_tooltip: 'Sin información del autor',
                    actions: {
                        menu_aria: 'Opciones de la conversación',
                        open: 'Abrir',
                        delete: 'Eliminar',
                    },
                    delete_dialog: {
                        title: '¿Eliminar conversación?',
                        description:
                            'Esto eliminará permanentemente esta conversación y todos sus mensajes.',
                        cancel: 'Cancelar',
                        confirm: 'Eliminar',
                        deleting: 'Eliminando…',
                        errors: {
                            delete_failed:
                                'No se pudo eliminar esta conversación. Inténtalo de nuevo.',
                            forbidden:
                                'No tienes permiso para eliminar esta conversación.',
                            not_found:
                                'Esta conversación ya no está disponible.',
                        },
                    },
                },
                detail: {
                    back: 'Volver',
                    back_aria: 'Volver a la lista de conversaciones',
                    loading: 'Cargando mensajes…',
                    loading_more: 'Cargando mensajes más antiguos…',
                    load_older: 'Cargar mensajes más antiguos',
                    new_messages_badge_one: '1 mensaje nuevo',
                    new_messages_badge_other: '{{count}} mensajes nuevos',
                    new_messages_badge_label_one: 'mensaje nuevo',
                    new_messages_badge_label_other: 'mensajes nuevos',
                    new_messages_badge_aria_one: 'Ir al mensaje nuevo',
                    new_messages_badge_aria_other:
                        'Ir a {{count}} mensajes nuevos',
                    empty: {
                        title: 'Ningún mensaje',
                        description: 'Esta conversación no tiene mensajes.',
                    },
                    errors: {
                        load_title: 'No se pudieron cargar los mensajes',
                        load_description:
                            'Algo salió mal al cargar los mensajes. Inténtalo de nuevo.',
                    },
                    archive_banner: {
                        title: 'Conversación archivada',
                        description:
                            'Esta conversación es de solo lectura. No se pueden añadir, editar ni eliminar mensajes.',
                    },
                    metadata: {
                        status_label: 'Estado',
                        status_active: 'Activa',
                        status_archived: 'Archivada',
                        message_count_label: 'Número de mensajes',
                        message_count: '{{count}} mensajes',
                    },
                    message: {
                        edited: '(editado)',
                        edited_aria: 'Mensaje editado',
                        day_separator: {
                            today: 'Hoy',
                            yesterday: 'Ayer',
                        },
                        actions: {
                            title: 'Acciones del mensaje',
                            edit: 'Editar',
                            delete: 'Eliminar',
                        },
                        reactions: {
                            add_aria: 'Añadir reacción',
                            add_tooltip: 'Añadir reacción',
                            picker_loading: 'Cargando selector de emojis…',
                            picker_aria_label: 'Selector de emojis',
                            picker_search_placeholder: 'Buscar emoji…',
                            picker_empty: 'No se encontró ningún emoji.',
                            chip_aria: 'Reacción {{emoji}}, {{count}}',
                            preview_and_others_one: 'y {{count}} más',
                            preview_and_others_other: 'y {{count}} más',
                            errors: {
                                generic:
                                    'No se pudo actualizar la reacción. Inténtalo de nuevo.',
                                forbidden:
                                    'No tienes permiso para reaccionar a este mensaje.',
                                archived:
                                    'Esta conversación está archivada y las reacciones son de solo lectura.',
                                not_found:
                                    'Este mensaje ya no está disponible.',
                                invalid_emoji: 'Este emoji no es válido.',
                            },
                        },
                    },
                    composer: {
                        label: 'Mensaje',
                        placeholder: 'Escribe un mensaje…',
                        submit: 'Enviar',
                        submitting: 'Enviando…',
                        form_aria_label: 'Nuevo mensaje de conversación',
                        keyboard_hint:
                            'Pulsa Intro para enviar. Mayús+Intro añade una nueva línea.',
                        counter_aria_label:
                            '{{count}} de {{max}} caracteres usados',
                        errors: {
                            empty: 'Introduce un mensaje para enviar.',
                            too_long:
                                'Los mensajes no pueden superar los 2000 caracteres.',
                            create_failed:
                                'No se pudo enviar el mensaje. Inténtalo de nuevo.',
                        },
                    },
                    edit: {
                        label: 'Mensaje',
                        form_aria_label: 'Editar mensaje de conversación',
                        save: 'Guardar',
                        saving: 'Guardando…',
                        cancel: 'Cancelar',
                        counter_aria_label:
                            '{{count}} de {{max}} caracteres usados',
                        errors: {
                            empty: 'Introduce un mensaje para guardar.',
                            too_long:
                                'Los mensajes no pueden superar los 2000 caracteres.',
                            update_failed:
                                'No se pudo actualizar el mensaje. Inténtalo de nuevo.',
                        },
                    },
                    delete_dialog: {
                        title: 'Eliminar mensaje',
                        description:
                            '¿Seguro que quieres eliminar este mensaje? Esta acción no se puede deshacer.',
                        cancel: 'Cancelar',
                        confirm: 'Eliminar',
                        deleting: 'Eliminando…',
                        errors: {
                            delete_failed:
                                'No se pudo eliminar este mensaje. Inténtalo de nuevo.',
                        },
                    },
                    mutation_errors: {
                        forbidden:
                            'No tienes permiso para cambiar este mensaje.',
                        archived:
                            'Esta conversación está archivada y es de solo lectura.',
                        not_found:
                            'Esta conversación o mensaje ya no está disponible.',
                    },
                },

                targets: {
                    diagram: 'Diagrama',
                    table: 'Tabla',
                    field: 'Campo',
                    relationship: 'Relación',
                    unknown: 'Conversación',
                },
                target_labels: {
                    diagram: 'Diagrama',
                    field: '{{table}}.{{field}}',
                    relationship_endpoints: '{{source}} → {{target}}',
                    missing_table: 'Tabla eliminada',
                    missing_field: 'Campo eliminado',
                    missing_relationship: 'Relación eliminada',
                    unknown: 'Conversación',
                },
            },
            activities_section: {
                title: 'Actividad',
                filter: 'Filtrar',
                clear: 'Borrar filtro',
                no_results:
                    'No se encontró actividad que coincida con tu filtro.',
                loading: 'Cargando actividad…',
                retry: 'Reintentar',
                type_filter: {
                    trigger: 'Tipo',
                    label: 'Filtrar por tipo',
                    trigger_aria: 'Filtrar por tipo de actividad',
                },
                types: {
                    diagram: 'Diagrama',
                    table: 'Tabla',
                    field: 'Campo',
                    relationship: 'Relación',
                    note: 'Nota',
                    area: 'Área',
                    dependency: 'Dependencia',
                },
                you: 'Tú',
                unknown_user: 'Alguien',
                empty_state: {
                    title: 'Aún no hay actividad',
                    description:
                        'Empieza a editar para ver los cambios recientes.',
                },
                errors: {
                    load_failed: 'No se pudo cargar la actividad.',
                },
                actions: {
                    add_tables: '{{user}} añadió la tabla {{table}}',
                    remove_tables: '{{user}} eliminó una tabla',
                    add_field: '{{user}} añadió el campo {{field}}',
                    remove_field: '{{user}} eliminó un campo',
                    update_field: '{{user}} actualizó el campo {{field}}',
                    add_relationships: '{{user}} añadió una relación',
                    remove_relationships: '{{user}} eliminó una relación',
                    update_relationship: '{{user}} actualizó una relación',
                    add_notes: '{{user}} añadió una nota',
                    remove_notes: '{{user}} eliminó una nota',
                    add_areas: '{{user}} añadió un área',
                    remove_areas: '{{user}} eliminó un área',
                    add_dependencies: '{{user}} añadió una dependencia',
                    remove_dependencies: '{{user}} eliminó una dependencia',
                    fallback: '{{user}} actualizó el diagrama',
                },
            },
            share_section: {
                title: 'Compartir',
                tabs_label: 'Opciones para compartir',
                tabs: {
                    collaborators: 'Colaboradores',
                    public_link: 'Enlace público',
                },
                collaborators: {
                    description:
                        'Invita colaboradores con acceso de editor o lector. Ya deben tener una cuenta de FoxalDB.',
                    filter: 'Filtrar',
                    clear: 'Borrar filtro',
                    no_results_title: 'Sin resultados',
                    no_results_description:
                        'Ningún colaborador coincide con tu filtro.',
                    role_filter: {
                        trigger: 'Rol',
                        label: 'Filtrar por rol',
                        trigger_aria: 'Filtrar por rol de colaborador',
                    },
                },
                public_link: {
                    title: 'Enlace público',
                    description:
                        'Comparte una instantánea de solo lectura de tu diagrama con cualquiera que tenga el enlace.',
                    coming_soon: 'Próximamente.',
                },
                loading: 'Cargando colaboradores…',
                retry: 'Reintentar',
                errors: {
                    load_failed: 'No se pudieron cargar los colaboradores.',
                },
                member_actions: {
                    title: 'Acciones del colaborador',
                    trigger_aria: 'Acciones del colaborador',
                    role: 'Rol',
                    remove: 'Eliminar colaborador',
                },
            },
        },

        toolbar: {
            zoom_in: 'Acercar',
            zoom_out: 'Alejar',
            save: 'Guardar',
            show_all: 'Mostrar Todo',
            undo: 'Deshacer',
            redo: 'Rehacer',
            reorder_diagram: 'Organizar Diagrama Automáticamente',
            // TODO: Translate
            clear_custom_type_highlight: 'Clear highlight for "{{typeName}}"',
            custom_type_highlight_tooltip:
                'Highlighting "{{typeName}}" - Click to clear',
            highlight_overlapping_tables: 'Resaltar tablas superpuestas',
        },

        new_diagram_dialog: {
            database_selection: {
                title: 'Elija su SGBD',
                description:
                    'Seleccione el sistema de base de datos para su nuevo diagrama.',
                search_placeholder: 'Buscar sistemas de bases de datos…',
                search_no_results:
                    'Ningún sistema de bases de datos coincide con tu búsqueda.',
                clear_search: 'Borrar búsqueda',
                primary_group: 'Bases de datos principales',
                other_group: 'Otras bases de datos',
            },

            destination: {
                aria_label: 'Dónde guardar el nuevo diagrama',
            },

            choose_creation_destination: {
                title: '¿Dónde quieres guardar este diagrama?',
                description:
                    'Elige mantenerlo solo en este dispositivo o sincronizarlo con tu cuenta de FoxalDB.',
                device_description:
                    'Guardado solo en este navegador. Ideal para borradores rápidos sin conexión.',
                online_description:
                    'Guardado en tu cuenta y disponible al iniciar sesión en otros dispositivos.',
                remember_choice: 'Recordar mi elección la próxima vez',
                back: 'Atrás',
                create: 'Crear diagrama',
                save_preference_error_title: 'No se guardó la preferencia',
                save_preference_error_description:
                    'El diagrama se creó, pero no pudimos guardar el destino predeterminado. Puedes cambiarlo en Ajustes.',
            },

            choose_intent: {
                title: '¿Qué le gustaría hacer?',
                description: 'Cree un nuevo diagrama para {{database}}.',
                create_empty: 'Crear un diagrama vacío',
                create_empty_description:
                    'Empiece desde cero añadiendo sus propias tablas.',
                import: 'Importar',
                import_description:
                    'Desde un archivo, texto pegado o su base de datos.',
                back: 'Atrás',
            },

            choose_import_method: {
                title: '¿Cómo desea importar?',
                description:
                    'Elija una fuente para su diagrama de {{database}}.',
                from_file: 'Archivo o texto pegado',
                from_file_description:
                    'SQL, DBML, JSON o archivo de proyecto (.zip).',
                from_database: 'Base de datos existente',
                from_database_description:
                    'Ejecute una consulta en su base de datos y pegue el resultado.',
                back: 'Volver',
            },

            import_from_database: {
                title: 'Importar desde una base de datos existente',
                description:
                    'Úselo cuando no tenga un archivo de esquema SQL o DBML. Ejecute la consulta en su base de datos y pegue el resultado abajo.',
                database_edition: 'Edición de la base de datos',
                edition_regular: 'Estándar',
                run_query: 'Ejecute esta consulta en su base de datos',
                client_sql: 'SQL',
                paste_result: 'Pegue el resultado',
                paste_result_placeholder:
                    'Pegue el resultado de la consulta aquí…',
                check_result: 'Comprobar resultado',
                valid_result: 'El resultado parece válido.',
                invalid_result:
                    'No se pudo validar el resultado. Compruebe el contenido e inténtelo de nuevo.',
                truncated_result:
                    'El resultado puede estar truncado. Ajuste la configuración de su cliente SQL y vuelva a ejecutar la consulta.',
                waiting_for_result:
                    'Pegue el resultado de la consulta para continuar.',
                unsupported_database:
                    'La extracción de esquema no está disponible para este tipo de base de datos.',
                import_failed:
                    'No se pudo importar el esquema de la base de datos. Compruebe el resultado e inténtelo de nuevo.',
                back: 'Atrás',
                import: 'Importar',
            },

            import_schema: {
                title: 'Pegue su esquema',
                textarea_label: 'Contenido del esquema',
                source_placeholder:
                    'Pega SQL, DBML o JSON, o suelta un archivo…',
                auto_detect_hint: 'Detectaremos el formato automáticamente.',
                or_divider: 'O',
                choose_file: 'Elegir un archivo',
                choose_file_or_project: 'Elegir un archivo o proyecto',
                supported_formats_hint:
                    'Compatible: SQL, DBML, JSON, archivo de proyecto (.zip)',
                privacy_info: {
                    link_label: 'Más información…',
                    title: 'Privacidad y formatos compatibles',
                    intro_import:
                        'Antes de elegir un archivo, así es como FoxalDB trata sus datos durante la importación.',
                    intro_merge:
                        'Antes de elegir un archivo, así es como FoxalDB trata sus datos para la fusión. Los archivos de proyecto permanecen en su dispositivo; solo el esquema preparado se envía para la comparación.',
                    highlights: {
                        no_execution:
                            'Las importaciones usan solo análisis estático: su código nunca se ejecuta.',
                        no_full_upload:
                            'Los archivos completos del proyecto nunca se suben al servidor.',
                        filtered_files:
                            'Solo se conservan los archivos relevantes para el esquema; se excluyen .env, vendor/, node_modules/ y tests/.',
                    },
                    simple_formats_title: 'SQL, DBML y JSON',
                    simple_formats_description:
                        'Procesados íntegramente en su navegador. Tamaño máximo del archivo: {{sizeMb}} MB.',
                    project_archives_title: 'Archivos de proyecto (.zip)',
                    project_archives_description:
                        'El archivo se abre localmente y solo se extraen los archivos relevantes para el esquema. Tamaño máximo del archivo: {{sizeMb}} MB.',
                    excluded_paths:
                        'Nunca incluidos: .env, vendor/, node_modules/, tests/ y otros archivos fuente no relacionados con el esquema.',
                    table: {
                        framework: 'Framework',
                        files: 'Archivos analizados',
                        processing: 'Procesamiento',
                        processing_local: 'Solo en el navegador',
                        processing_remote:
                            'Servidor (inicio de sesión requerido)',
                    },
                    frameworks: {
                        laravel: { files: 'database/migrations/*.php' },
                        prisma: { files: 'prisma/schema.prisma' },
                        rails: { files: 'db/schema.rb' },
                        drizzle: { files: 'drizzle/**/*.sql' },
                        entity_framework_core: { files: '*ModelSnapshot.cs' },
                        django: { files: '*/migrations/*.py' },
                    },
                    back: 'Volver',
                },
                change_file_aria: 'Cambiar archivo, actualmente {{name}}',
                selected_file: 'Archivo seleccionado: {{name}}',
                back: 'Atrás',
                import: 'Importar',
                mismatch: {
                    title: 'Este esquema parece {{detected}}, pero seleccionó {{selected}}.',
                    description:
                        'Cambie al tipo de base detectado o vuelva atrás para elegir otro.',
                    switch: 'Cambiar a {{database}}',
                    go_back: 'Atrás',
                },
                ambiguous: {
                    title: 'Elija el SGBD de origen',
                    multiple_dbms_title: 'Varios SGBD detectados',
                    selection_help_percentages:
                        'Los porcentajes indican el índice de coincidencia del dialecto SQL para cada SGBD.',
                    selection_help_recommended:
                        'La estrella marca el SGBD recomendado.',
                    selection_help_aria:
                        'Ayuda sobre porcentajes y recomendación',
                    confidence_explanation:
                        'Los porcentajes indican el índice de coincidencia del dialecto SQL para cada SGBD.',
                    description:
                        'No pudimos identificar automáticamente el dialecto SQL. Confirme de qué SGBD proviene este esquema.',
                    choose_source: 'Elegir SGBD de origen',
                    confidence_badge: '{{percent}}%',
                    candidate_with_confidence:
                        '{{database}} ({{percent}}% confidence)',
                    candidate_recommended:
                        '{{database}} ({{percent}}% de confianza, detección automática)',
                    recommended_tooltip: 'SGBD recomendado',
                    recommended_aria: '{{database}}, SGBD recomendado',
                    candidate: '{{database}}',
                },
                diagram_json: {
                    detection: {
                        success: 'Listo para importar este diagrama.',
                        mismatch_title: 'Conflicto de SGBD',
                        mismatch_description:
                            'El archivo indica {{detected}}, pero seleccionó {{selected}}.',
                        unsupported_existing:
                            'El JSON de diagrama restaura un diagrama completo y no puede fusionarse en el actual.',
                    },
                    ambiguous: {
                        title: 'Elija el SGBD del diagrama',
                        description:
                            'Seleccione la opción que se aplicará para esta importación.',
                        selection_help_percentages:
                            'Los porcentajes indican el índice de coincidencia para cada SGBD.',
                        selection_help_recommended:
                            'La estrella marca el SGBD indicado en el archivo.',
                        selection_help_aria:
                            'Ayuda sobre porcentajes y recomendación',
                        choose_source: 'Elegir SGBD del diagrama',
                        candidate: '{{database}}',
                        candidate_with_confidence:
                            '{{database}} ({{percent}}%)',
                        candidate_recommended:
                            '{{database}} (del archivo, recomendado)',
                        confidence_badge: '{{percent}}%',
                        recommended_tooltip: 'SGBD del archivo de diagrama',
                        recommended_aria:
                            '{{database}}, SGBD del archivo de diagrama',
                    },
                },
                detection: {
                    dialect: '{{database}} detectado',
                    dbml: 'DBML detectado',
                    metadata_json: 'Metadatos JSON detectados',
                    diagram_json: 'JSON de diagrama detectado',
                    invalid_diagram_json: 'JSON de diagrama no válido',
                    sql_ambiguous_title: 'SQL detectado',
                    sql_ambiguous_description:
                        'No se pudo identificar el SGBD automáticamente.',
                    clickhouse_unsupported: 'SQL de ClickHouse detectado',
                    unsupported: 'Formato no compatible',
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
                    analyzing_project: 'Analizando el archivo del proyecto…',
                    detected: 'Proyecto {{framework}} detectado',
                    migrations_found_one: '{{count}} migración encontrada',
                    migrations_found_other: '{{count}} migraciones encontradas',
                    schema_files_found_one:
                        '{{count}} archivo de esquema encontrado',
                    schema_files_found_other:
                        '{{count}} archivos de esquema encontrados',
                    model_snapshots_found_one:
                        '{{count}} instantánea de modelo encontrada',
                    model_snapshots_found_other:
                        '{{count}} instantáneas de modelo encontradas',
                    sql_migrations_found_one:
                        '{{count}} migración SQL encontrada',
                    sql_migrations_found_other:
                        '{{count}} migraciones SQL encontradas',
                    migrations_button_one: '{{count}} migración',
                    migrations_button_other: '{{count}} migraciones',
                    schema_files_button_one: '{{count}} archivo de esquema',
                    schema_files_button_other: '{{count}} archivos de esquema',
                    model_snapshots_button_one:
                        '{{count}} instantánea de modelo',
                    model_snapshots_button_other:
                        '{{count}} instantáneas de modelo',
                    sql_migrations_button_one: '{{count}} migración',
                    sql_migrations_button_other: '{{count}} migraciones',
                    multiple_projects_title:
                        'Se detectaron varios esquemas de base de datos',
                    multiple_projects_description:
                        'Este archivo contiene más de un proyecto de base de datos compatible. Elija cuál importar.',
                    multiple_database_groups_title:
                        'Se detectaron varios esquemas de base de datos',
                    multiple_database_groups_description:
                        'Este proyecto contiene varios esquemas de base de datos. Elija cuál importar.',
                    choose_database_group: 'Elegir esquema de base de datos',
                    group_recommended_aria: '{{label}} recomendado',
                    group_recommended_tooltip: 'Esquema recomendado',
                    choose_project: 'Elegir proyecto',
                    unsupported_project: 'Archivo de proyecto no compatible',
                    unsupported_project_description:
                        'No se encontró un proyecto de base de datos compatible (Laravel, Prisma, Drizzle, Rails, Entity Framework Core o Django) en este archivo.',
                    project_root: 'Raíz del proyecto: {{path}}',
                    sign_in_to_import_framework:
                        'Inicie sesión para importar proyectos {{framework}} cuando la importación esté disponible.',
                    remote_processing_notice:
                        'Cuando la importación esté disponible, solo se procesarán los archivos relevantes del esquema.',
                    remote_processing_scope:
                        'Nunca se sube el archivo completo ni el código fuente no relacionado.',
                    remote_processing_security:
                        'El análisis es estático y no ejecuta el código subido.',
                },
                errors: {
                    unreadable_file: 'No se pudo leer el archivo seleccionado.',
                    malformed_json: 'No se pudo analizar el contenido JSON.',
                    unsupported:
                        'Este formato no es compatible con la importación de esquemas.',
                    diagram_json:
                        'El JSON de diagrama se puede importar desde la opción de archivo de diagrama.',
                    clickhouse_unsupported:
                        'La importación DDL SQL no es compatible con ClickHouse. Use DBML o importe desde una base existente.',
                    file_too_large: 'El archivo seleccionado supera los 5 MB.',
                    archive_too_large:
                        'El archivo del proyecto seleccionado supera los 50 MB.',
                    archive_invalid:
                        'El archivo seleccionado no es un archivo de proyecto válido.',
                    unsupported_file_extension:
                        'Solo se admiten archivos .sql, .dbml, .json y archivos de proyecto .zip.',
                    import_failed:
                        'No se pudo importar el esquema. Revise el contenido e inténtelo de nuevo.',
                    invalid_diagram_json:
                        'El JSON del diagrama no es válido. Compruebe el archivo e inténtelo de nuevo.',
                    invalid_diagram_json_hint:
                        'Comprueba el archivo e inténtalo de nuevo.',
                    project_import: {
                        unauthenticated:
                            'Inicia sesión para importar este framework de proyecto.',
                        parser_unavailable:
                            'Este framework de proyecto no se puede importar ahora. Inténtalo más tarde.',
                        unsafe_path:
                            'Una ruta de archivo de este paquete de proyecto no está permitida.',
                        duplicate_path:
                            'Este paquete de proyecto contiene rutas de archivo duplicadas.',
                        disallowed_file:
                            'Este paquete incluye un archivo no permitido para el framework seleccionado.',
                        missing_evidence:
                            'Este paquete no incluye suficientes archivos de esquema para el framework seleccionado.',
                        bundle_too_many_files:
                            'Este paquete de proyecto contiene demasiados archivos.',
                        bundle_file_too_large:
                            'Un archivo de este paquete de proyecto es demasiado grande.',
                        bundle_total_too_large:
                            'Este paquete de proyecto es demasiado grande en total.',
                        parse_failed:
                            'No se pudo analizar el esquema del proyecto. Revisa el archivo e inténtalo de nuevo.',
                        network_failure:
                            'No se pudo completar la solicitud de importación del proyecto. Comprueba tu conexión e inténtalo de nuevo.',
                        remote_failure:
                            'El servicio de importación del proyecto devolvió un error inesperado. Inténtalo más tarde.',
                    },
                },
            },

            import_database: {
                ssms_instructions: {
                    button_text: 'Instrucciones SSMS',
                    title: 'Instrucciones',
                    step_1: 'Ve a Herramientas > Opciones > Resultados de Consulta > SQL Server.',
                    step_2: 'Si estás usando "Resultados en Cuadrícula", cambia el Máximo de Caracteres Recuperados para Datos No XML (configúralo en 9999999).',
                },
            },

            cancel: 'Cancelar',
            back: 'Atrás',
            // TODO: Translate
            empty_diagram: 'Base de datos vacía',
            continue: 'Continuar',
            import: 'Importar',
        },

        share_diagram_dialog: {
            title: 'Compartir diagrama',
            description:
                'Invita colaboradores con acceso de editor o lector. Ya deben tener una cuenta de FoxalDB.',
            share_button: 'Compartir',
            empty_members: 'Aún no hay colaboradores.',
            remove: 'Eliminar',
            roles: {
                owner: 'Propietario',
                editor: 'Editor',
                viewer: 'Lector',
            },
            add_member: {
                title: 'Añadir colaborador',
                email_label: 'Correo electrónico',
                email_placeholder: 'Dirección de correo electrónico',
                add: 'Añadir',
                adding: 'Añadiendo…',
                cancel: 'Cancelar',
                success: 'Uso compartido actualizado.',
                helper: 'Quienes ya tienen una cuenta de FoxalDB obtienen acceso de inmediato. Si no, crearemos una invitación para este correo. Los roles se cambian desde el panel de uso compartido.',
            },
            invitations: {
                heading: 'Invitaciones pendientes',
                pending: 'Pendiente',
                expired: 'Caducada',
                expires: 'Caduca el {{date}}',
                resend: 'Reenviar',
                resending: 'Reenviando…',
                renewed: 'Invitación renovada.',
                revoke: 'Revocar invitación',
                role_failed: 'No se pudo cambiar el rol de la invitación.',
                resend_failed: 'No se pudo renovar la invitación.',
                resend_limited: 'Espera antes de reenviar esta invitación.',
                revoke_failed: 'No se pudo revocar la invitación.',
                load_failed: 'No se pudieron cargar las invitaciones.',
            },
            errors: {
                load_failed: 'No se pudieron cargar los colaboradores.',
                add_failed: 'No se pudo añadir el colaborador.',
                role_failed: 'No se pudo cambiar el rol del colaborador.',
                remove_failed: 'No se pudo quitar al colaborador.',
            },
        },

        diagram_invitation: {
            title: 'Invitación al diagrama',
            loading: 'Cargando la invitación…',
            invited_by: 'Invitado por',
            diagram: 'Diagrama',
            role: 'Rol',
            sent_to: 'Enviada a',
            expires: 'Caduca',
            create_account: 'Crear cuenta',
            sign_in: 'Iniciar sesión',
            back: 'Volver',
            wrong_account:
                'Esta invitación se envió a {{invitedEmail}}. Has iniciado sesión como {{currentEmail}}.',
            switch_account: 'Cerrar sesión y cambiar de cuenta',
            accept: 'Aceptar invitación',
            accepting: 'Aceptando…',
            accepted: 'Esta invitación ya fue aceptada.',
            open_diagram: 'Abrir diagrama',
            expired: 'Esta invitación ha caducado.',
            revoked: 'Esta invitación fue revocada.',
            invalid: 'Este enlace de invitación no es válido.',
            retry: 'Reintentar',
            generic_error: 'Algo salió mal. Inténtalo de nuevo.',
        },

        diagram_role: {
            owner: 'Propietario',
            editor: 'Editor',
            viewer: 'Lector',
        },

        editor_role: {
            view_only: 'Solo lectura',
        },

        open_diagram_dialog: {
            title: 'Abrir diagrama',
            description:
                'Seleccione un diagrama para abrir en la lista siguiente.',
            tabs: {
                device: 'En este dispositivo',
                online: 'En línea',
            },
            local_storage_indicator: {
                description: 'Este diagrama se guarda solo en este navegador.',
            },
            empty: {
                device: 'No hay diagramas en este dispositivo.',
                online: 'No hay diagramas en línea.',
                online_role_filter: 'No hay diagramas en línea para este rol.',
            },
            role_filter: {
                all: 'Todos los roles',
                popover_title: 'Filtrar por rol',
                filter_button_aria: 'Abrir filtro de rol',
                clear: 'Borrar filtro',
            },
            guest_online_disabled:
                'Inicie sesión para acceder a sus diagramas en línea.',
            table_columns: {
                database: 'Base de datos',
                name: 'Diagrama',
                role: 'Rol',
                created_at: 'Creado',
                last_modified: 'Modificado',
                tables_count: 'Tablas',
                actions: 'Acciones',
            },
            cancel: 'Cancelar',
            open: 'Abrir',
            new_diagram: 'Nuevo diagrama',
            put_online: {
                label: 'Poner en línea',
                copy: 'Copiar',
                move: 'Mover',
                sign_in_required:
                    'Inicie sesión para poner este diagrama en línea',
            },
            errors: {
                put_online_failed: 'No se pudo poner el diagrama en línea.',
                duplicate_failed: 'No se pudo duplicar el diagrama.',
                copy_to_device_failed:
                    'No se pudo copiar el diagrama a este dispositivo.',
            },
            diagram_actions: {
                open: 'Abrir',
                duplicate: 'Duplicar',
                copy_to_device: 'Copiar a este dispositivo',
                delete: 'Eliminar',
            },
        },

        export_wizard: {
            filter: {
                back: 'Atrás',
                mode: {
                    none: 'Sin filtro',
                    current: 'Filtro actual',
                    custom: 'Filtro personalizado',
                    saved: 'Filtro guardado',
                },
                trigger: {
                    none: 'Filtro de exportación',
                    current: 'Filtro actual del editor',
                    custom: 'Filtro de exportación personalizado',
                    saved: 'Filtro guardado: {{name}}',
                    saved_missing: 'Filtro guardado no disponible',
                },
                custom: {
                    use_draft: 'Usar este filtro personalizado',
                },
                saved: {
                    search_placeholder: 'Buscar filtros…',
                    search_aria: 'Buscar filtros guardados',
                    empty: 'Aún no hay filtros guardados.',
                    invalid:
                        'Este filtro guardado no es válido para este diagrama.',
                },
                block: {
                    custom_inactive:
                        'Añada una condición completa o elija otro modo de filtro.',
                    current_inactive:
                        'El filtro del editor está vacío. Elija otro filtro de exportación.',
                    saved_missing:
                        'Este filtro guardado ya no está disponible.',
                    saved_invalid: 'Este filtro guardado no se puede aplicar.',
                    too_complex:
                        'Este filtro es demasiado complejo para exportar.',
                    invalid_references:
                        'Este filtro hace referencia a elementos ausentes del diagrama.',
                },
            },
            check_omission: {
                warning: {
                    trigger_aria_one:
                        '{{count}} restricción CHECK excluida de esta exportación',
                    trigger_aria_other:
                        '{{count}} restricciones CHECK excluidas de esta exportación',
                },
                tooltip: {
                    title_one: '{{count}} restricción CHECK excluida',
                    title_other: '{{count}} restricciones CHECK excluidas',
                    excluded_field_one:
                        'Esta restricción usa un campo excluido por el filtro.',
                    excluded_field_other:
                        'Estas restricciones usan campos excluidos por el filtro.',
                    unverified_one:
                        'Los campos usados por esta restricción no pudieron identificarse con certeza.',
                    unverified_other:
                        'Los campos usados por estas restricciones no pudieron identificarse con certeza.',
                    invalid_expression_one:
                        'Esta restricción no pudo validarse.',
                    invalid_expression_other:
                        'Estas restricciones no pudieron validarse.',
                    local_policy:
                        'El análisis CHECK no está disponible para diagramas locales en exportaciones parciales de tablas.',
                    service_unavailable:
                        'El servicio de análisis no está disponible temporalmente. Las restricciones no verificadas se excluyeron por precaución.',
                    unsupported_dialect:
                        'El análisis CHECK no es compatible con este dialecto de base de datos.',
                    resource_limit:
                        'El diagrama era demasiado grande para analizarlo. Se excluyeron las restricciones no verificadas.',
                    show_details: 'Haga clic para ver los detalles.',
                },
                popover: {
                    title_one: 'Restricción CHECK excluida ({{count}})',
                    title_other: 'Restricciones CHECK excluidas ({{count}})',
                    close_aria: 'Cerrar detalles de exclusiones CHECK',
                },
                detail: {
                    excluded_field_one:
                        'Campo excluido por el filtro: {{field}}',
                    excluded_fields_other:
                        'Campos excluidos por el filtro: {{fields}}',
                    excluded_field_unknown:
                        'Esta restricción usa campos excluidos por el filtro.',
                    unverified:
                        'No se pudieron determinar las dependencias de esta restricción.',
                    invalid_expression: 'Esta restricción no pudo validarse.',
                    unsupported_dialect:
                        'El análisis CHECK no es compatible con este dialecto de base de datos.',
                    analysis_unavailable:
                        'Esta restricción no pudo verificarse para esta exportación.',
                    resource_limit:
                        'Esta restricción no pudo analizarse porque el diagrama superó los límites de análisis.',
                },
            },
            title: 'Exportar',
            description: 'Elija un formato para exportar su diagrama.',
            back: 'Atrás',
            export: 'Exportar',
            generated_files: {
                close_preview: 'Cerrar vista previa',
                close_preview_aria: 'Cerrar vista previa del archivo',
            },
            sql: {
                target_step: {
                    title: 'Exportar SQL',
                    description:
                        'Elige una base de datos de destino para tu diagrama {{database}}.',
                    source_label: 'Base de datos de origen: {{database}}',
                    same_dialect_description:
                        'Exportar como DDL de {{database}}',
                    cross_dialect_description:
                        'Convertir de {{source}} a {{target}}',
                },
                unsupported_source: {
                    title: 'La exportación SQL no está disponible para {{database}}',
                    description:
                        'La exportación SQL determinista no es compatible con este tipo de base de datos en FoxalDB.',
                },
                preview_step: {
                    title: 'Vista previa de SQL',
                    description: 'Revisa el script {{database}} generado.',
                    target_label: 'Destino: {{database}}',
                    generating: 'Generando SQL de {{database}}...',
                    download: 'Descargar SQL',
                    error: 'No se pudo generar el SQL. Inténtalo de nuevo.',
                    empty: 'No se generó SQL para el diagrama actual.',
                },
            },
            sections: {
                database: 'Base de datos',
                framework: 'Framework',
                portable: 'Esquema',
                visual: 'Visual',
            },
            targets: {
                unsupported_framework:
                    'Exportación {{framework}} incompatible con el SGBD del diagrama',
                sql: {
                    title: 'SQL',
                    description:
                        'Script DDL de la base de datos para el diagrama actual',
                    description_generic: 'Script DDL de base de datos',
                },
                dbml: {
                    title: 'DBML',
                    description: 'Archivo de esquema DBML portable',
                    coming_soon:
                        'Exportación de archivo próximamente. Vea y copie DBML en el panel lateral.',
                },
                framework: {
                    coming_soon:
                        'Planificado para un hito de exportación futuro.',
                },
                diagram_json: {
                    title: 'JSON',
                    description: 'Archivo de diagrama FoxalDB portable',
                },
                laravel: {
                    title: 'Laravel',
                    description: 'Archivo ZIP de migraciones Laravel',
                },
                prisma: {
                    title: 'Prisma',
                    description: 'Exportación de esquema Prisma',
                },
                ef_core: {
                    title: 'EF Core',
                    description: 'Exportación de Entity Framework Core',
                },
                rails: {
                    title: 'Rails',
                    description: 'Exportación de esquema Ruby on Rails',
                },
                django: {
                    title: 'Django',
                    description:
                        'Exportación de app Django 6.1 lista para integrar',
                },
                drizzle: {
                    title: 'Drizzle',
                    description:
                        'Exportación de paquete de esquema Drizzle 0.45',
                },
                png: {
                    title: 'PNG',
                    description: 'Imagen raster',
                },
                jpg: {
                    title: 'JPG',
                    description: 'Imagen raster',
                },
                svg: {
                    title: 'SVG',
                    description: 'Instantánea SVG del diagrama',
                },
            },
            dbml: {
                preview_step: {
                    description: 'Revisa el esquema DBML generado.',
                    generating: 'Generando DBML...',
                    download: 'Descargar DBML',
                    error: 'No se pudo generar el DBML. Inténtalo de nuevo.',
                    empty: 'No se generó DBML para el diagrama actual.',
                },
            },
            json: {
                download_step: {
                    description: 'Exporte una copia portable de este diagrama.',
                    explanation:
                        'Se exporta el diagrama completo. Importar este archivo crea un diagrama nuevo; no sobrescribe el diagrama actual.',
                    filename_label: 'Nombre de archivo: {{filename}}',
                    download: 'Descargar JSON',
                    loading: 'Cargando vista previa JSON...',
                    empty: 'Ninguna tabla ni vista coincide con el filtro de exportación actual.',
                },
            },
            visual: {
                preview: {
                    title: 'Vista previa',
                    dimensions_raster: '{{width}} × {{height}} px',
                    dimensions_svg: '{{width}} × {{height}} px',
                    empty: 'Ninguna tabla ni vista coincide con el filtro de exportación actual.',
                },
                options_step: {
                    description: 'Elija cómo exportar esta imagen {{format}}.',
                    explanation:
                        'Exporte una imagen filtrada del diagrama con vista previa en vivo.',
                    show_views: 'Mostrar vistas',
                    show_views_description:
                        'Incluir vistas de base de datos que cumplan el filtro de exportación.',
                    show_areas: 'Mostrar áreas',
                    show_areas_description:
                        'Dibujar marcos de área alrededor de tablas agrupadas. Ocultar áreas no mueve las tablas.',
                    show_notes: 'Mostrar notas',
                    show_notes_description:
                        'Incluir las notas del diagrama en la imagen exportada.',

                    filename_label: 'Nombre de archivo: {{filename}}',
                    extent_label: 'Área de exportación',
                    extent_diagram: 'Diagrama completo',
                    extent_diagram_description:
                        'Incluir todo el diagrama renderizado actualmente, incluidas las tablas fuera de la vista actual.',
                    extent_viewport: 'Vista actual',
                    extent_viewport_description:
                        'Exportar solo lo que se muestra ahora en el lienzo.',
                    scale_label: 'Escala',
                    scale_description:
                        'Multiplica la resolución de exportación.\n2x duplica el ancho y el alto en píxeles.',
                    scale_1x: '1x',
                    scale_2x: '2x',
                    scale_4x: '4x',
                    pattern: 'Incluir patrón de fondo',
                    pattern_description:
                        'Añadir un sutil patrón de cuadrícula al fondo.',
                    transparent: 'Fondo transparente',
                    transparent_description:
                        'Exportar el PNG sin un color de fondo sólido.',
                    svg_limitation:
                        'Este SVG es una instantánea del diagrama para el navegador.\nNo es un archivo vectorial totalmente editable.',
                    svg_limitation_aria:
                        'Acerca de las limitaciones de exportación SVG',
                    export: 'Exportar',
                    generating: 'Generando imagen...',
                    error: 'No se pudo exportar la imagen. Inténtelo de nuevo.',
                    error_canvas:
                        'No se encontró el lienzo del diagrama para exportar.',
                    error_too_large:
                        'Este diagrama es demasiado grande para exportarlo a {{scale}}. Baje la escala o exporte la vista actual.',
                    error_empty: 'No hay nada que exportar en el lienzo.',
                },
            },
            prisma: {
                unsupported_database:
                    'La exportación Prisma no está disponible para el tipo de base de datos actual.',
                version_step: {
                    title: 'Versión de Prisma',
                    description:
                        'Elija la versión principal de Prisma para su exportación schema.prisma.',
                    prisma_7: 'Prisma 7',
                    prisma_7_recommended: 'Recomendado',
                    prisma_6: 'Prisma 6',
                    continue: 'Continuar',
                },
                preview_step: {
                    description: 'Revise el esquema Prisma generado.',
                    generating: 'Generando esquema Prisma...',
                    download: 'Descargar schema.prisma',
                    generation_error:
                        'No se pudo generar el esquema Prisma. Inténtelo de nuevo.',
                    empty: 'No se generó ningún esquema Prisma para el diagrama actual.',
                    limitations: 'Limitaciones',
                    errors: {
                        unsupported_database:
                            'La exportación Prisma no es compatible con este tipo de base de datos.',
                        empty_diagram:
                            'El diagrama no tiene tablas exportables.',
                        invalid_primary_key:
                            'Una tabla tiene una configuración de clave primaria no válida.',
                        unsupported_structural_field:
                            'Una clave primaria o foránea usa un tipo de campo no compatible.',
                        invalid_enum:
                            'No se pudo exportar una definición de enumeración.',
                    },
                    notes: {
                        view_skipped:
                            'Las vistas de base de datos no se exportan a esquemas Prisma.',
                        schema_namespace_unsupported:
                            'Los esquemas/espacios de nombres de tablas no se mapean en esta exportación.',
                        unsupported_field_omitted:
                            'Se omitieron algunos campos no compatibles.',
                        unsupported_default_omitted:
                            'Se omitieron algunos valores predeterminados no compatibles.',
                        unsupported_index_omitted:
                            'Se omitieron algunos índices.',
                        relation_skipped: 'No se pudo exportar una relación.',
                        relation_degraded:
                            'Una relación se exportó con menor fidelidad.',
                        composite_fk_unsupported:
                            'Las claves foráneas compuestas no son compatibles.',
                        many_to_many_label_only:
                            'Las relaciones muchos a muchos sin tabla de unión se exportan solo como etiqueta.',
                        set_null_omitted:
                            'ON DELETE SET NULL se omitió donde no es compatible.',
                        enum_skipped: 'No se pudo exportar una enumeración.',
                        composite_type_skipped:
                            'No se pudo exportar un tipo compuesto.',
                    },
                    notes_grouped: {
                        schema_namespace_unsupported:
                            'Los esquemas/namespaces de tabla no se mapean en esta exportación. ({{count}} tablas)',
                        relation_skipped:
                            'Algunas relaciones no se pudieron exportar. ({{count}})',
                        relation_degraded:
                            'Algunas relaciones se exportaron con fidelidad reducida. ({{count}})',
                        composite_fk_unsupported:
                            'Las claves foráneas compuestas no son compatibles. ({{count}})',
                        many_to_many_label_only:
                            'Las relaciones muchos a muchos sin tabla de unión se exportan solo como etiqueta. ({{count}})',
                        set_null_omitted:
                            'ON DELETE SET NULL se omitió donde no es compatible. ({{count}})',
                        view_skipped:
                            'Las vistas de base de datos no se exportan a esquemas Prisma. ({{count}})',
                        unsupported_field_omitted:
                            'Se omitieron algunos campos no compatibles. ({{count}})',
                        unsupported_default_omitted:
                            'Se omitieron algunos valores predeterminados no compatibles. ({{count}})',
                        unsupported_index_omitted:
                            'Se omitieron algunos índices. ({{count}})',
                        enum_skipped:
                            'Algunas enumeraciones no se pudieron exportar. ({{count}})',
                        composite_type_skipped:
                            'Algunos tipos compuestos no se pudieron exportar. ({{count}})',
                        with_count: '{{message}} ({{count}})',
                    },
                },
            },
            ef_core: {
                unsupported_database:
                    'La exportación de EF Core no está disponible para el tipo de base de datos actual.',
                options_step: {
                    description: '{{provider}} · EF Core 10 (.NET 10)',
                    export_info_aria: 'Acerca de esta exportación de EF Core',
                    export_info:
                        'Esta exportación genera un proyecto de modelo EF Core 10 (.NET 10).\nNo incluye migraciones.\nCréelas localmente con la CLI de EF Core desde el proyecto exportado.',
                    explanation:
                        'Exporte un proyecto de modelo de EF Core 10 (.NET 10). El proveedor de base de datos se infiere del diagrama actual. No se generan migraciones; puede crearlas localmente a partir del proyecto exportado.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Proveedor: {{provider}}',
                    migrations_not_generated:
                        'Esta exportación no incluye migraciones. Use el proyecto generado para crear migraciones localmente con la CLI de EF Core.',
                    namespace: 'Espacio de nombres',
                    namespace_placeholder: 'Acme.Catalog',
                    namespace_help:
                        'Espacio de nombres C# raíz del proyecto generado.\nDéjelo en blanco para que el servidor elija uno a partir del nombre del diagrama.',
                    namespace_help_aria: 'Ayuda del espacio de nombres',
                    db_context: 'DbContext',
                    db_context_placeholder: 'CatalogDbContext',
                    db_context_help:
                        'Nombre de la clase DbContext.\nDéjelo en blanco para usar AppDbContext.',
                    db_context_help_aria: 'Ayuda del DbContext',
                    export: 'Exportar',
                    generating: 'Generando el proyecto EF Core…',
                    error_rate_limited:
                        'Demasiadas solicitudes de exportación. Espere un momento e inténtelo de nuevo.',
                    error_unexpected:
                        'No se pudo exportar el proyecto EF Core. Inténtelo de nuevo.',
                    error_semantic: 'No se pudo generar el proyecto EF Core.',
                    error_unauthenticated:
                        'Debe iniciar sesión para exportar proyectos EF Core.',

                    errors: {
                        empty_diagram:
                            'El diagrama no tiene tablas exportables.',
                    },
                },
                result_step: {
                    description: 'Revise el proyecto EF Core generado.',
                    success: 'Proyecto EF Core generado.',
                    ef_core_10: 'EF Core 10 (.NET 10)',
                    provider_label: 'Proveedor: {{provider}}',
                    generated_files: 'Archivos generados ({{count}})',
                    notes: 'Notas',
                    download_zip: 'Descargar ZIP',
                    error_unsafe_path:
                        'La exportación contiene una ruta de archivo no segura y no se descargó.',
                    error_empty_files:
                        'La exportación no incluyó ningún archivo.',
                },
            },
            rails: {
                unsupported_database:
                    'La exportación a Rails no está disponible para el tipo de base de datos actual.',
                result_step: {
                    description: '{{provider}} · Rails 8.1',
                    export_info_aria: 'Acerca de esta exportación Rails',
                    export_info:
                        'Esta exportación es una base del esquema actual para Rails 8.1, no un historial de migraciones reconstruido. Aplíquela a una aplicación Rails nueva o existente según el README generado.',
                    explanation:
                        'Esta exportación es una base del esquema actual para Rails 8.1, no un historial de migraciones reconstruido. Aplíquela a una aplicación Rails nueva o existente según el README generado.',
                    rails_8_1: 'Rails 8.1',
                    provider_label: 'Proveedor: {{provider}}',
                    generating: 'Generando el paquete Rails...',
                    success: 'Paquete Rails 8.1 generado.',
                    generated_files: 'Archivos generados ({{count}})',
                    notes_heading: 'Notas',
                    notes: railsExportNoteMessages,
                    download_zip: 'Descargar ZIP',
                    retry: 'Reintentar',
                    error_semantic: 'No se pudo generar el paquete Rails.',
                    error_unauthenticated:
                        'Debe iniciar sesión para exportar paquetes Rails.',
                    error_invalid_request:
                        'No se pudo exportar el diagrama. Puede ser inválido o demasiado grande.',
                    error_rate_limited:
                        'Demasiadas solicitudes de exportación. Espere un momento e inténtelo de nuevo.',
                    error_unexpected:
                        'No se pudo exportar el paquete Rails. Inténtelo de nuevo.',
                    error_unsafe_path:
                        'La exportación contiene una ruta de archivo no segura y no se descargó.',
                    error_empty_files:
                        'La exportación no incluyó ningún archivo.',
                    error_invalid_package:
                        'El paquete generado no es válido y no se descargó.',

                    errors: {
                        empty_diagram:
                            'El diagrama no tiene tablas exportables.',
                    },
                },
            },
            django: {
                unsupported_database:
                    'La exportación Django admite actualmente PostgreSQL, MySQL, MariaDB y SQLite.',
                result_step: {
                    description: '{{provider}} · Django {{version}}',
                    export_info_aria: 'Acerca de esta exportación Django',
                    export_info:
                        'Esta exportación es una app Django lista para integrar (`foxaldb_models`). 0001_initial.py es una migración inicial del esquema actual, no un historial de migraciones Django reconstruido. La validación en tiempo de ejecución contra Django 6.1.3 cubre SQLite, PostgreSQL, MySQL y MariaDB.',
                    explanation:
                        'Esta exportación es una app Django lista para integrar (`foxaldb_models`). 0001_initial.py es una migración inicial del esquema actual, no un historial de migraciones Django reconstruido. La validación en tiempo de ejecución contra Django 6.1.3 cubre SQLite, PostgreSQL, MySQL y MariaDB.',
                    django_version: 'Django {{version}}',
                    provider_label: 'Proveedor: {{provider}}',
                    package_type:
                        'Paquete: app Django lista para integrar (`foxaldb_models`)',
                    generating: 'Generando el paquete Django...',
                    success: 'Paquete Django 6.1 generado.',
                    generated_files: 'Archivos generados ({{count}})',
                    notes_heading: 'Notas',
                    warnings_heading: 'Advertencias ({{count}})',
                    adaptations_heading_one: 'Adaptación técnica',
                    adaptations_heading_other:
                        'Adaptaciones técnicas ({{count}})',
                    path_label: 'Ruta: {{path}}',
                    notes: djangoExportNoteMessages,
                    download_zip: 'Descargar ZIP',
                    retry: 'Reintentar',
                    error_semantic: 'No se pudo generar el paquete Django.',
                    error_unauthenticated:
                        'Debe iniciar sesión para exportar paquetes Django.',
                    error_invalid_request:
                        'No se pudo exportar el diagrama. Puede ser inválido o demasiado grande.',
                    error_rate_limited:
                        'Demasiadas solicitudes de exportación. Espere un momento e inténtelo de nuevo.',
                    error_unexpected:
                        'La exportación Django falló en el servidor. Inténtelo de nuevo.',
                    error_network:
                        'No se pudo contactar el servidor. Compruebe su conexión e inténtelo de nuevo.',
                    error_unsafe_path:
                        'La exportación contiene una ruta de archivo no segura y no se descargó.',
                    error_empty_files:
                        'La exportación no incluyó ningún archivo.',
                    error_invalid_package:
                        'El paquete generado no es válido y no se descargó.',
                    errors: {
                        unsupported_database:
                            'La exportación Django no está disponible para este tipo de base de datos.',
                        empty_diagram:
                            'El diagrama no tiene tablas exportables.',
                        unsupported_structural_field:
                            'Un campo de clave primaria en «{{path}}» no puede representarse en Django.',
                        mysql_catalog_collision:
                            'Los catálogos MySQL colisionan tras eliminar el catálogo para «{{path}}».',
                        mariadb_catalog_collision:
                            'Los catálogos MariaDB colisionan tras eliminar el catálogo para «{{path}}».',
                    },
                },
            },
            drizzle: {
                unsupported_database:
                    'La exportación Drizzle admite actualmente PostgreSQL, MySQL, MariaDB y SQLite.',
                result_step: {
                    description:
                        '{{provider}} · drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    export_info_aria: 'Acerca de esta exportación Drizzle',
                    export_info:
                        'Esta exportación es un paquete de esquema Drizzle. schema.ts es la fuente de verdad. drizzle.config.ts no incluye credenciales (solo dialecto, ruta del esquema y directorio de salida). No se reconstruye el historial de migraciones SQL. La validación en tiempo de ejecución con drizzle-kit cubre SQLite, PostgreSQL, MySQL y MariaDB.',
                    explanation:
                        'Esta exportación es un paquete de esquema Drizzle. schema.ts es la fuente de verdad. drizzle.config.ts no incluye credenciales (solo dialecto, ruta del esquema y directorio de salida). No se reconstruye el historial de migraciones SQL. La validación en tiempo de ejecución con drizzle-kit cubre SQLite, PostgreSQL, MySQL y MariaDB.',
                    drizzle_version:
                        'drizzle-orm {{orm}} / drizzle-kit {{kit}}',
                    provider_label: 'Proveedor: {{provider}}',
                    package_type:
                        'Paquete: esquema Drizzle (schema.ts + drizzle.config.ts)',
                    generating: 'Generando el paquete Drizzle...',
                    success: 'Paquete Drizzle generado.',
                    generated_files: 'Archivos generados ({{count}})',
                    notes_heading: 'Notas',
                    warnings_heading: 'Advertencias ({{count}})',
                    adaptations_heading_one: 'Adaptación técnica',
                    adaptations_heading_other:
                        'Adaptaciones técnicas ({{count}})',
                    path_label: 'Ruta: {{path}}',
                    unknown_note:
                        'Se devolvió una nota de exportación adicional y no se pudo localizar.',
                    notes: drizzleExportNoteMessages,
                    download_zip: 'Descargar ZIP',
                    retry: 'Reintentar',
                    error_semantic: 'No se pudo generar el paquete Drizzle.',
                    error_unauthenticated:
                        'Debe iniciar sesión para exportar paquetes Drizzle.',
                    error_invalid_request:
                        'No se pudo exportar el diagrama. Puede ser inválido o demasiado grande.',
                    error_rate_limited:
                        'Demasiadas solicitudes de exportación. Espere un momento e inténtelo de nuevo.',
                    error_unexpected:
                        'La exportación Drizzle falló en el servidor. Inténtelo de nuevo.',
                    error_network:
                        'No se pudo contactar el servidor. Compruebe su conexión e inténtelo de nuevo.',
                    error_unsafe_path:
                        'La exportación contiene una ruta de archivo no segura y no se descargó.',
                    error_empty_files:
                        'La exportación no incluyó ningún archivo.',
                    error_invalid_package:
                        'El paquete generado no es válido y no se descargó.',
                    errors: {
                        unsupported_database:
                            'La exportación Drizzle no está disponible para este tipo de base de datos.',
                        empty_diagram:
                            'El diagrama no tiene tablas exportables.',
                        unsupported_structural_field:
                            'Un campo de clave primaria o estructural en «{{path}}» no puede representarse en Drizzle.',
                        mysql_catalog_collision:
                            'Varios catálogos MySQL contienen la misma tabla física «{{path}}» y no pueden aplanarse de forma segura en un único esquema Drizzle MySQL.',
                        mariadb_catalog_collision:
                            'Varios catálogos MariaDB contienen la misma tabla física «{{path}}» y no pueden aplanarse de forma segura en un único esquema Drizzle MariaDB.',
                    },
                },
            },
            laravel: {
                options_step: {
                    description:
                        'Elija cómo exportar las migraciones de Laravel.',
                    explanation:
                        'Genere un ZIP de archivos de migración de Laravel a partir del diagrama actual.',
                    filename_label: 'Nombre de archivo: {{filename}}',
                    laravel_version: 'Versión de Laravel',
                    version_recommended: 'Recomendada',
                    version_legacy: 'Legacy',
                    legacy_warning_title: 'Versión Legacy',
                    legacy_warning_description:
                        'Esta versión de Laravel ya no recibe correcciones de seguridad. Se comprueba la estructura de las migraciones, pero su ejecución en esta versión ya no se prueba automáticamente.',
                    include_indexes: 'Incluir índices de tabla',
                    include_indexes_description:
                        'Exportar las definiciones explícitas de índices.\nLas restricciones unique a nivel de campo siempre se incluyen.',
                    include_foreign_keys: 'Incluir claves foráneas',
                    include_foreign_keys_description:
                        'Exportar archivos de migración separados para las claves foráneas.',
                    export: 'Exportar',
                    generating: 'Generando migraciones de Laravel...',
                    error: 'No se pudieron exportar las migraciones de Laravel. Inténtelo de nuevo.',
                    error_unauthenticated:
                        'Debe iniciar sesión para exportar migraciones de Laravel.',
                    error_forbidden:
                        'No tiene permiso para exportar este diagrama.',
                    error_not_found: 'No se encontró este diagrama.',
                    error_empty: 'Este diagrama no tiene tablas exportables.',
                    error_invalid:
                        'No se pudo exportar el diagrama. Revise el esquema e inténtelo de nuevo.',
                    error_network:
                        'No se pudo contactar el servidor. Compruebe su conexión e inténtelo de nuevo.',
                },
            },
        },

        export_dialog: {
            title: 'Exportar',
            description: 'Elija un formato para exportar su diagrama.',
            schema_code_section: 'Esquema / Código',
            visual_section: 'Visual',
            sql: {
                title: 'SQL',
                description:
                    'Script DDL de la base de datos del diagrama actual',
                description_generic: 'Script DDL de base de datos',
            },
            dbml: {
                title: 'DBML',
                coming_soon:
                    'La exportación de archivo llegará pronto. Vea y copie DBML en el panel lateral.',
            },
            diagram_json: {
                title: 'Diagrama JSON',
                description: 'Archivo de diagrama FoxalDB portable',
            },
            laravel_migrations: {
                title: 'Migraciones Laravel',
                description: 'Archivo ZIP de migraciones Laravel',
            },
            png: {
                title: 'PNG',
                description: 'Imagen raster',
            },
            jpg: {
                title: 'JPG',
                description: 'Imagen raster',
            },
            svg: {
                title: 'SVG',
                description: 'Imagen vectorial',
            },
        },

        export_sql_dialog: {
            title: 'Exportar SQL',
            description:
                'Exporta el esquema de tu diagrama a un script {{databaseType}}',
            close: 'Cerrar',
            loading: {
                text: 'La IA está generando SQL para {{databaseType}}...',
                description:
                    'Seleccione el sistema de base de datos para su nuevo diagrama.',
            },
            error: {
                message:
                    'Error al generar el script SQL. Por favor, intenta nuevamente más tarde o.',
                description:
                    'Siéntete libre de usar tu OPENAI_TOKEN, consulta el manual <0>aquí</0>.',
            },
        },

        create_relationship_dialog: {
            cancel: 'Cancelar',
            create: 'Crear',
            no_fields_found: 'No se encontraron campos',
            no_tables_found: 'No se encontraron tablas',
            primary_field: 'Campo Primario',
            primary_table: 'Tabla Primaria',
            primary_table_placeholder: 'Seleccionar tabla',
            primary_field_placeholder: 'Seleccionar campo',
            referenced_field: 'Campo Referenciado',
            referenced_field_placeholder: 'Seleccionar campo',
            referenced_table: 'Tabla Referenciada',
            referenced_table_placeholder: 'Seleccionar tabla',
            title: 'Crear Relación',
        },

        import_database_dialog: {
            import_schema: {
                mismatch: {
                    title: 'Este esquema parece {{detected}}, pero este diagrama es {{selected}}.',
                    description:
                        'La importación entre bases de datos aún no es compatible.',
                    cancel: 'Cancelar',
                },
                ambiguous: {
                    description:
                        'No se pudo identificar el dialecto SQL automáticamente. Confirme cómo interpretar este esquema para el diagrama {{selected}} actual.',
                },
            },
        },
        new_table_schema_dialog: {
            title: 'Seleccionar Esquema',
            description:
                'Actualmente se muestran múltiples esquemas. Selecciona uno para la nueva tabla.',
            cancel: 'Cancelar',
            confirm: 'Confirmar',
        },

        update_table_schema_dialog: {
            title: 'Cambiar Esquema',
            description: 'Actualizar esquema de la tabla "{{tableName}}"',
            cancel: 'Cancelar',
            confirm: 'Cambiar',
        },
        create_table_schema_dialog: {
            title: 'Crear Nuevo Esquema',
            description:
                'Aún no existen esquemas. Crea tu primer esquema para organizar tus tablas.',
            create: 'Crear',
            cancel: 'Cancelar',
        },

        // TODO: Translate
        entry_flow: {
            errors: {
                open_diagram_failed:
                    'No se pudo abrir este diagrama. Comprueba tu conexión e inténtalo de nuevo.',
                load_local_failed:
                    'No se pudo cargar el diagrama en este dispositivo. Inténtalo de nuevo.',
                load_remote_failed:
                    'No se pudieron cargar tus diagramas en línea. Inténtalo de nuevo.',
                session_restore_failed:
                    'No se pudo restaurar tu sesión. Inténtalo de nuevo.',
            },
            recovery: {
                retry: 'Reintentar',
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
                description: 'Ha ocurrido un error. Inténtalo de nuevo.',
            },
        },
        import_diagram_dialog: {
            title: 'Restaurar diagrama',
            description:
                'Suba un archivo JSON de copia de seguridad del diagrama. Crea un diagrama nuevo; no reemplaza ni fusiona con el diagrama abierto.',
            cancel: 'Cancelar',
            import: 'Restaurar',
            error: {
                title: 'No se pudo restaurar el diagrama',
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
            one_to_one: 'Uno a Uno',
            one_to_many: 'Uno a Muchos',
            many_to_one: 'Muchos a Uno',
            many_to_many: 'Muchos a Muchos',
        },

        canvas_context_menu: {
            new_table: 'Nueva Tabla',
            new_view: 'Nueva Vista',
            new_relationship: 'Nueva Relación',
            new_area: 'Nueva Área',
            new_note: 'Nueva Nota',
        },

        table_node_context_menu: {
            edit_table: 'Editar Tabla',
            duplicate_table: 'Duplicar tabla',
            delete_table: 'Eliminar Tabla',
            add_relationship: 'Add Relationship', // TODO: Translate
            move_to_area: 'Mover a Área',
            no_area: 'Sin Área',
        },

        // TODO: Add translations
        snap_to_grid_tooltip: 'Snap to Grid (Hold {{key}})',

        editing_conflict: {
            one: '{{name}} también está editando esto.',
            two: '{{name1}} y {{name2}} también están editando esto.',
            many: '{{name}} y {{count}} más también están editando esto.',
            fallback_name: 'Colaborador',
            last_writer_wins:
                'Los cambios no están bloqueados. Se impone la última edición guardada.',
        },

        tool_tips: {
            double_click_to_edit: 'Doble clic para editar',
        },

        auth: {
            welcome: {
                brand: 'FoxalDB',
                lead: 'Diseña, visualiza y comparte tus diagramas de base de datos.',
                support:
                    'Empieza directamente en el navegador, o inicia sesión para guardar tus diagramas en línea y colaborar.',
                guest_note:
                    'Sin una cuenta, tus diagramas permanecen en este navegador.',
                online_diagram:
                    'Inicia sesión para abrir este diagrama en línea.',
            },
            dialog: {
                account_title: 'Cuenta',
                login_title: 'Iniciar sesión en FoxalDB',
                register_title: 'Crear una cuenta de FoxalDB',
                account_description: 'Administra tu sesión actual.',
                login_description:
                    'Inicia sesión para guardar más diagramas y mantenerlos sincronizados.',
                register_description:
                    'Crea una cuenta para guardar más diagramas.',
                checking_session: 'Comprobando la sesión...',
                continue_without_account: 'Continuar sin cuenta',
                back: 'Volver',
            },
            login: {
                title: 'Iniciar sesión',
                email_label: 'Correo electrónico',
                password_label: 'Contraseña',
                submit: 'Iniciar sesión',
                submitting: 'Iniciando sesión...',
                switch_to_register: 'Registrarse',
                forgot_password: '¿Olvidaste tu contraseña?',
                no_account: '¿No tienes cuenta?',
            },
            password_visibility: {
                show: 'Mostrar contraseña',
                hide: 'Ocultar contraseña',
            },
            register: {
                title: 'Registrarse',
                first_name_label: 'Nombre',
                last_name_label: 'Apellido',
                email_label: 'Correo electrónico',
                password_label: 'Contraseña',
                password_confirmation_label: 'Confirmar contraseña',
                submit: 'Crear cuenta',
                submitting: 'Creando cuenta...',
                switch_to_login: 'Iniciar sesión',
                already_have_account: '¿Ya tienes una cuenta?',
                accept_terms:
                    'Acepto las <terms>Condiciones de uso</terms> y confirmo que he leído la <privacy>Política de privacidad</privacy>.',
                accept_terms_required:
                    'Acepta las Condiciones de uso para crear una cuenta.',
            },
            account: {
                signed_in_as: 'Sesión iniciada como',
                logout: 'Cerrar sesión',
                back_to_editor: 'Volver al editor',
            },
            settings: {
                title: 'Configuración de usuario',
                description:
                    'Actualiza tu información personal y tu contraseña.',
                change_password_heading: 'Cambiar contraseña',
                current_password_label: 'Contraseña actual',
                new_password_label: 'Nueva contraseña',
                password_confirmation_label: 'Confirmar nueva contraseña',
                first_name_label: 'Nombre',
                last_name_label: 'Apellido',
                email_label: 'Correo electrónico',
                email_change_password_hint:
                    'Introduce tu contraseña actual para cambiar tu correo electrónico. Tendrás que verificar la nueva dirección.',
                email_change_success_description:
                    'Tu correo electrónico se ha actualizado. Verifica la nueva dirección antes de usar las funciones que requieren un correo verificado.',
                submit: 'Guardar cambios',
                submitting: 'Guardando...',
                success_title: 'Perfil actualizado',
                success_description: 'Tu perfil se ha guardado.',
                diagram_creation: {
                    heading: 'Diagramas nuevos',
                    description:
                        'Al crear un diagrama con la sesión iniciada, FoxalDB puede usar una ubicación predeterminada o preguntarte cada vez.',
                    ask_each_time: 'Preguntarme cada vez',
                    prefer_device: 'Este dispositivo (navegador) por defecto',
                    prefer_online: 'Mi cuenta FoxalDB (en línea) por defecto',
                    saving: 'Guardando preferencia…',
                    reset_success_title: 'Preferencia actualizada',
                    reset_success_description:
                        'La próxima vez que crees un diagrama te preguntaremos dónde guardarlo.',
                    save_error_title: 'No se pudo guardar la preferencia',
                    save_error_description:
                        'No se pudo actualizar la preferencia. Inténtalo de nuevo.',
                },
                danger_zone: {
                    title: 'Zona de peligro',
                    description:
                        'El acceso se desactiva de inmediato. Los datos en línea de la cuenta se pueden restaurar durante 90 días. Después se eliminan de forma permanente.',
                    device_warning:
                        'Los diagramas guardados solo en este dispositivo no se eliminan cuando cierras tu cuenta de FoxalDB.',
                    delete_account: 'Eliminar cuenta',
                    confirm_title: 'Eliminar cuenta',
                    confirm_description:
                        'Tu acceso termina de inmediato. Puedes restaurar esta cuenta y sus diagramas en línea elegibles durante 90 días. Después, la cuenta se elimina de forma permanente. Los diagramas guardados solo en este dispositivo permanecen en este navegador.',
                    current_password_label: 'Contraseña actual',
                    current_password_invalid:
                        'La contraseña actual es incorrecta.',
                    submit: 'Eliminar cuenta',
                    submitting: 'Eliminando la cuenta...',
                    failure:
                        'No pudimos eliminar tu cuenta. Inténtalo de nuevo.',
                },
            },
            account_recovery: {
                recoverable_description:
                    'Esta dirección está asociada a una cuenta eliminada recientemente.',
                recoverable_until:
                    'Esta cuenta se puede restaurar hasta el {{date}}.',
                restore_action: 'Restaurar mi cuenta',
                requesting: 'Enviando...',
                instructions_sent:
                    'Si esta cuenta se puede restaurar, hemos enviado las instrucciones a esta dirección de correo.',
                unavailable:
                    'Esta dirección no se puede usar para crear una cuenta.',
                request_error:
                    'No pudimos enviar las instrucciones de recuperación. Inténtalo de nuevo.',
                page_title: 'FoxalDB — Restaurar cuenta',
                confirm_title: 'Restaurar tu cuenta',
                confirm_description:
                    'La restauración reactiva tu cuenta y recupera los diagramas en línea elegibles. Después tendrás que iniciar sesión.',
                restoring: 'Restaurando...',
                restored_title: 'Tu cuenta ha sido restaurada.',
                restored_description:
                    'Inicia sesión con tu contraseña actual para continuar.',
                sign_in: 'Iniciar sesión',
                invalid_title:
                    'Este enlace de restauración no es válido o ha caducado.',
                invalid_description:
                    'Solicita un nuevo correo de restauración desde la página de registro.',
            },
            nav: {
                sign_in: 'Iniciar sesión',
                logout: 'Cerrar sesión',
                loading: '...',
                user_menu: 'Cuenta',
                settings: 'Configuración',
                change_language: 'Idioma',
            },
            pages: {
                login_title: 'FoxalDB — Iniciar sesión',
                register_title: 'FoxalDB — Registrarse',
                checking_session: 'Comprobando la sesión…',
            },
            verify: {
                page_title: 'FoxalDB — Verificar correo',
                title: 'Verifica tu correo',
                description:
                    'Confirma tu correo antes de usar las funciones en línea de FoxalDB. Sigues con la sesión iniciada para reenviar el mensaje o cerrar sesión.',
                email_label: 'Correo',
                resend: 'Reenviar correo',
                sending: 'Enviando…',
                sent: 'Correo de verificación enviado.',
                resend_failure:
                    'No se pudo enviar el correo de verificación. Inténtalo de nuevo.',
                cooldown: 'Puedes reenviar en {{seconds}} segundos.',
                verified_title: 'Correo verificado',
                verified_description:
                    'Tu correo está verificado. Ya puedes usar las funciones en línea de FoxalDB.',
                verified_continue: 'Continuar',
                invalid_title: 'Enlace de verificación no válido',
                invalid_description:
                    'Este enlace no es válido o ha caducado. Pide otro correo si sigues con la sesión iniciada.',
                sign_in: 'Iniciar sesión',
                logout: 'Cerrar sesión',
            },
            password_reset: {
                forgot: {
                    page_title: 'FoxalDB — Contraseña olvidada',
                    title: '¿Olvidaste tu contraseña?',
                    description:
                        'Introduce el correo de tu cuenta FoxalDB. Si existe una cuenta, enviaremos un enlace de restablecimiento.',
                    email_label: 'Correo electrónico',
                    send: 'Enviar enlace',
                    sending: 'Enviando…',
                    sent: 'Si existe una cuenta para este correo, se ha enviado un enlace de restablecimiento.',
                    back_to_sign_in: 'Volver a iniciar sesión',
                },
                reset: {
                    page_title: 'FoxalDB — Restablecer contraseña',
                    title: 'Restablece tu contraseña',
                    email_label: 'Correo electrónico',
                    password_label: 'Nueva contraseña',
                    password_confirmation_label: 'Confirmar nueva contraseña',
                    submit: 'Restablecer contraseña',
                    submitting: 'Restableciendo…',
                    success_title: 'Contraseña actualizada',
                    success_description:
                        'Tu contraseña se ha restablecido. Inicia sesión con la nueva contraseña.',
                    invalid_title: 'Enlace no válido',
                    invalid_description:
                        'Este enlace de restablecimiento no es válido o ha caducado. Solicita un nuevo enlace para continuar.',
                    sign_in: 'Iniciar sesión',
                },
                errors: {
                    rate_limit:
                        'Demasiadas solicitudes. Espera e inténtalo de nuevo.',
                    server: 'No se pudo completar la solicitud. Inténtalo de nuevo.',
                },
            },
            errors: {
                first_name_required: 'El nombre es obligatorio.',
                last_name_required: 'El apellido es obligatorio.',
                generic: 'Algo salió mal.',
            },
        },

        dbml: {
            ref_format: {
                label: 'Estilo de referencias',
                inline: 'Refs inline',
                standard: 'Refs estándar',
                show_inline: 'Mostrar refs inline',
                show_standard: 'Mostrar refs estándar',
                hint: 'Elige cómo se escriben las relaciones en el DBML exportado.',
            },
        },

        merge_wizard: {
            title: 'Fusionar',
            description: 'Fuente para comparar',
            source_label: 'Fuente',
            source_hint: 'El formato se detecta automáticamente.',
            choose_file: 'Importar un archivo',
            change_file_aria: 'Archivo seleccionado: {{name}}. Elegir otro.',
            analyzing: 'Detectando la fuente…',
            detection: {
                unsupported_description:
                    'Este formato no se admite para la fusión.',
            },
            compare: 'Comparar',
            comparing: 'Comparando…',
            cancel: 'Cancelar',
            applying: 'Aplicando…',
            applied: 'Fusión aplicada',
            unavailable: 'La fusión está disponible para diagramas guardados.',
            include_deletions: {
                label: 'Proponer eliminaciones',
                description:
                    'Proponer quitar del diagrama los elementos que faltan en la fuente comparada.',
                warning:
                    'Una fuente parcial puede proponer eliminaciones de elementos que no contiene.',
                warning_info_aria:
                    'Información sobre eliminaciones con fuente parcial',
            },
            errors: {
                unable_to_detect: 'No se pudo reconocer esta fuente.',
                unsupported_source: 'Esta fuente no está admitida.',
                unsupported_file_extension:
                    'Este tipo de archivo no está admitido.',
                malformed_source: 'No se pudo leer esta fuente.',
                invalid_diagram_json:
                    'El JSON del diagrama no es válido. Compruebe el archivo e inténtelo de nuevo.',
                malformed_archive: 'No se pudo leer este archivo comprimido.',
                unreadable_file: 'No se pudo leer el archivo seleccionado.',
                file_too_large: 'Este archivo es demasiado grande.',
                malformed_diagram: 'No se pudo comparar esta fuente.',
                database_type_mismatch:
                    'Esta fuente no coincide con la base del diagrama.',
                payload_too_large: 'La comparación es demasiado grande.',
                analysis_failed: 'La comparación falló.',
                rate_limit:
                    'Demasiadas comparaciones. Inténtalo de nuevo en un momento.',
                unauthenticated: 'Inicia sesión para comparar.',
                forbidden: 'No puedes comparar este diagrama.',
                unexpected: 'La comparación falló.',
                autosave_failed:
                    'No se pudo guardar el diagrama antes de comparar.',
                stale_comparison: 'El diagrama cambió. Compara de nuevo.',
                incomplete_selection:
                    'Esta comparación ya no es válida. Compara de nuevo.',
                project_unreadable: 'No se pudo leer este proyecto.',
                invalid_resolution: 'Elige una opción válida para continuar.',
            },
            apply_errors: {
                malformed_diagram: 'No se pudo aplicar la fusión.',
                database_type_mismatch:
                    'Esta fuente no coincide con la base del diagrama.',
                payload_too_large: 'La fusión es demasiado grande.',
                unsupported_source: 'Esta fuente no es compatible.',
                analysis_failed: 'La fusión falló.',
                rate_limit:
                    'Demasiados intentos de fusión. Inténtalo en un momento.',
                unauthenticated: 'Inicia sesión para fusionar.',
                forbidden: 'No puedes fusionar este diagrama.',
                unexpected: 'La fusión falló.',
            },
            preview: {
                canvas_aria: 'Vista previa del diagrama de fusión de esquema',
            },
            result: {
                summary: 'Revisa los cambios antes de fusionar.',
                change_legend_aria: 'Leyenda de los iconos de cambio',
                change_legend_title: 'Leyenda',
                operation_detail_aria: 'Detalles del cambio',
                changes: 'Cambios',
                preview: 'Vista previa',
                no_differences: 'No se encontraron diferencias',
                done: 'Terminar',
                views_not_compared:
                    'Este formato de origen no permite comparar vistas de forma fiable.',
                analysis_error: 'No se pudo revisar esta comparación.',
                empty_section: 'Sin cambios',
                counter: '{{selected}} / {{total}}',
                properties_changed_one: '{{count}} propiedad cambiada',
                properties_changed_other: '{{count}} propiedades cambiadas',
                merge_one: 'Fusionar {{count}} cambio',
                merge_other: 'Fusionar {{count}} cambios',
                select_change: 'Seleccionar cambio: {{description}}',
                select_all_section:
                    'Seleccionar todos los cambios de {{section}}',
                attribute_changed: '{{attribute}} cambiado',
                empty_value: 'ninguno',
                sections: {
                    table: 'Tablas',
                    field: 'Campos',
                    relationship: 'Relaciones',
                    index: 'Índices',
                    check: 'Restricciones CHECK',
                    view: 'Vistas',
                },
                merge_disabled_empty:
                    'Seleccione al menos un cambio para fusionar.',
                merge_disabled_conflict:
                    'Resuelva el conflicto seleccionado antes de fusionar.',
                merge_disabled_conflicts_one:
                    'Debe resolverse {{count}} conflicto antes de fusionar.',
                merge_disabled_conflicts_other:
                    'Deben resolverse {{count}} conflictos antes de fusionar.',
                section_conflict:
                    'Esta categoría contiene un conflicto que debe resolverse.',
                pk_confirm_title: 'Confirmar cambio de clave primaria',
                pk_confirm_description:
                    'Esta fusión reduce una clave primaria compuesta y puede cambiar las reglas de unicidad de la tabla.',
                pk_confirm_tables: 'Tablas afectadas: {{tables}}.',
                warnings: {
                    ambiguous_check_replacement:
                        'La restricción CHECK existente se conserva porque las eliminaciones están desactivadas. Seleccione esta adición solo si es independiente.',
                    ambiguous_index_replacement:
                        'El índice existente se conserva porque las eliminaciones están desactivadas. Seleccione esta adición solo si es independiente.',
                    invalid_check:
                        'Esta expresión CHECK no es válida y no se puede aplicar.',
                    unresolved_check:
                        'No se pudieron determinar las columnas usadas por esta restricción.',
                    check_resource_limit:
                        'Esta expresión CHECK es demasiado grande para analizarla y no se puede aplicar.',
                    surviving_check_requires_deletion:
                        'Este cambio requiere eliminar una restricción CHECK.',
                    surviving_check_blocks_field_change:
                        'Este cambio está bloqueado porque no se puede eliminar una restricción CHECK conservada.',
                    unresolved_check_requires_deletion:
                        'Este cambio requiere eliminar una restricción CHECK no resuelta.',
                    unresolved_check_blocks_field_change:
                        'Este cambio está bloqueado porque no se puede demostrar que una restricción CHECK no resuelta sea compatible.',
                    unresolved_check_conflicts_with_field_change:
                        'Esta operación es incompatible con otro cambio seleccionado.',
                    mutual_field_check:
                        'Estas nuevas comprobaciones de campo dependen entre sí y deben seleccionarse ambas.',
                    blocked_prerequisite:
                        'Este cambio depende de una operación bloqueada.',
                    composite_primary_key_reduction:
                        'Este cambio reduce una clave primaria compuesta.',
                    composite_primary_key_change:
                        'Este cambio modifica una clave primaria compuesta.',
                    active_conflict:
                        'Esta operación es incompatible con otro cambio seleccionado.',
                    blocked: 'Esta operación no se puede aplicar.',
                },
                change: {
                    add: 'Añadir',
                    modify: 'Modificar',
                    rename: 'Renombrar',
                    delete: 'Eliminar',
                },
                action_description: {
                    add: 'Añadir {{label}}',
                    modify: 'Modificar {{label}}',
                    rename: 'Renombrar {{from}} a {{to}}',
                    delete: 'Eliminar {{label}}',
                },
                entity: {
                    table: 'Tabla {{name}}',
                    view: 'Vista {{name}}',
                },
                cardinality: {
                    one: 'uno',
                    many: 'varios',
                },
                attributes: {
                    type: 'Tipo',
                    nullable: 'Admite nulos',
                    primaryKey: 'Clave primaria',
                    unique: 'Único',
                    increment: 'Autoincremento',
                    isArray: 'Arreglo',
                    length: 'Longitud',
                    precision: 'Precisión',
                    scale: 'Escala',
                    default: 'Valor predeterminado',
                    comment: 'Comentario',
                    check: 'Comprobación',
                    collation: 'Cotejamiento',
                    name: 'Nombre',
                    onDelete: 'Al eliminar',
                    onUpdate: 'Al actualizar',
                    sourceCardinality: 'Cardinalidad de origen',
                    targetCardinality: 'Cardinalidad de destino',
                    materialized: 'Materializada',
                    indexes: 'Índices cambiados',
                    checks: 'Comprobaciones cambiadas',
                    dependencies: 'Dependencias cambiadas',
                    sourceFields: 'Campos de origen cambiados',
                    targetFields: 'Campos de destino cambiados',
                },
            },
        },

        legal: {
            nav: {
                label: 'Información legal',
                legal: 'Aviso legal',
                privacy: 'Política de privacidad',
                terms: 'Condiciones de uso',
                source: 'Código fuente',
                home: 'Inicio',
            },
            last_updated: 'Última actualización: {{date}}',
            pages: {
                legal_title: 'FoxalDB aviso legal',
                privacy_title: 'FoxalDB política de privacidad',
                terms_title: 'FoxalDB condiciones de uso',
            },
        },

        language_select: {
            change_language: 'Idioma',
        },

        on: 'Encendido',
        off: 'Apagado',
    },
};

export const esMetadata: LanguageMetadata = {
    name: 'Spanish (Spain)',
    nativeName: 'Español (España)',
    code: 'es',
    countryCode: 'es',
};
