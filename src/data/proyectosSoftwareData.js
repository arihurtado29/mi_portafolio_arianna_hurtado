
/*
 * Información de los proyectos de Software Engineering.
 * En este archivo se organizan los datos que se mostrarán en las páginas individuales de cada proyecto.
 *
 * Cada proyecto contiene su descripción, portada, galerías, tecnologías, herramientas y enlaces disponibles.
 */

export const proyectosSoftwareData = {

    // PROYECTO 04 — MAISON ÉCLAT
    'maison-eclat': {

        numero: '04',
        titulo: 'Maison Éclat',
        categoria: 'Desarrollo web · Accesibilidad web',

        // Descripción general del proyecto.
        descripcion:
            'Desarrollé una landing page para Maison Éclat, una marca ficticia de moda consciente. El objetivo fue crear una página con una estética editorial y minimalista, cuidando la organización del contenido, la navegación y algunos aspectos importantes de accesibilidad web.',

        // Imagen utilizada como fondo del encabezado del proyecto.
        imagenPortada: '/images/maison_portada.png',

        // Capturas organizadas en galerías según el trabajo realizado.
        galerias: [

            // GALERÍA 1 — DESARROLLO DEL SITIO WEB
            {
                titulo: 'Desarrollo del sitio web',
                descripcion:
                    'Recorrido por las principales secciones de Maison Éclat, desde su portada hasta el formulario de suscripción, destacando la estructura del contenido y los elementos de accesibilidad implementados.',

                // Las capturas se mostrarán dentro de un marco de computadora.
                tipo: 'desktop',

                imagenes: [
                    {
                        titulo: 'Portada principal y barra de navegación',
                        src: '/images/maison_portada.png',
                        descripcion:
                            'Vista inicial estructurada con regiones semánticas (header, nav y main), jerarquía encabezada por un único h1, degradado lateral para asegurar alto contraste entre la tipografía y la fotografía de fondo, y enlaces con estados de enfoque visibles (:focus) para navegación por teclado.',
                    },
                    {
                        titulo: 'Propuesta de valor y materiales (Sección Beneficios)',
                        src: '/images/maison_éclat_1.png',
                        descripcion:
                            'Cuadrícula de tres columnas con encabezados jerárquicos (h2 y h3), tipografía de alto contraste y atributos alt vacíos en imágenes decorativas para evitar ruido redundante en lectores de pantalla.',
                    },
                    {
                        titulo: 'Guía de tallas accesible (XS a XL)',
                        src: '/images/maison_éclat2.png',
                        descripcion:
                            'Tabla de datos estructurada con título descriptivo (caption) y atributos scope="col" y scope="row" en sus encabezados, permitiendo que las tecnologías de asistencia asocien correctamente cada medida con su talla correspondiente.',
                    },
                    {
                        titulo: 'Prueba social e indicadores de satisfacción',
                        src: '/images/maison_éclat_3.png',
                        descripcion:
                            'Bloque de testimonios e indicadores clave diseñado con espaciado amplio, tamaños de fuente legibles y contraste de color validado bajo estándares WCAG 2.1 AA para facilitar la lectura.',
                    },
                    {
                        titulo: 'Formulario del Club Éclat y pie de página',
                        src: '/images/maison_éclat_4.png',
                        descripcion:
                            'Formulario de suscripción construido con etiquetas explícitas (label vinculadas por id), autocompletado en correo electrónico, bordes de alto contraste en campos oscuros y atributo aria-label en el botón de envío, cerrado con la región semántica footer.',
                    },
                ]
            },

            // GALERÍA 2 — REVISIÓN DE ACCESIBILIDAD
            {
                titulo: 'Evaluación de accesibilidad',
                descripcion:
                    'Después de desarrollar el sitio, realicé una revisión de accesibilidad utilizando herramientas de evaluación y pruebas manuales. Esto me permitió comprobar aspectos como la estructura de la página, la visibilidad de los elementos y la navegación mediante teclado.',

                // Se mantiene el mismo marco de computadora.
                tipo: 'desktop',

                imagenes: [
                    {
                        titulo: 'Evaluación con Google Lighthouse',
                        src: '/images/accesibilidad_maison_éclat.png',
                        descripcion:
                            'Realicé una evaluación con Google Lighthouse desde Chrome DevTools, en la que el sitio obtuvo una puntuación de 100/100 en accesibilidad. La revisión permitió comprobar aspectos como el contraste, la jerarquía de encabezados y el uso de etiquetas en los formularios.',
                    },
                    {
                        titulo: 'Revisión con Silktide Accessibility Checker',
                        src: '/images/chekeo_accesibilidad_maison.png',
                        descripcion:
                            'Utilicé Silktide Accessibility Checker para revisar diferentes criterios relacionados con WCAG 2.1 nivel AA. La herramienta mostró que se superaron las comprobaciones automatizadas realizadas, sin señalar errores en los aspectos evaluados.',
                    },
                    {
                        titulo: 'Orden de navegación por teclado (Focus Order)',
                        src: '/images/focus_order_maison.png',
                        descripcion:
                            'Revisé el orden en que se recorren los elementos interactivos al utilizar la tecla Tab. La secuencia comienza en la barra de navegación, continúa con los botones principales y llega hasta los campos del formulario, siguiendo un recorrido lógico por la página.',
                    },
                    {
                        titulo: 'Regiones semánticas (Landmarks)',
                        src: '/images/landmarks_maison.png',
                        descripcion:
                            'Comprobé la estructura semántica de la página mediante sus regiones principales: banner, navigation, main y contentinfo. Esto ayuda a que los lectores de pantalla puedan identificar las diferentes áreas del sitio y desplazarse entre ellas.',
                    },
                ],
            },
        ],

        // Tecnologías utilizadas durante el desarrollo.
        tecnologias: [
            'HTML5',
            'CSS3',
            'JavaScript',
            'CSS Grid',
            'Flexbox'
        ],

        // Herramientas y estándares de referencia.
        herramientas: [
            'Google Lighthouse',
            'Silktide',
            'WCAG 2.1 AA'
        ],

        // Aspectos de accesibilidad trabajados y revisados.
        accesibilidad: {
            estandar: 'WCAG 2.1 nivel AA',
            resultado: '100/100',
            herramienta: 'Google Lighthouse',

            aspectos: [
                'Uso de etiquetas semánticas de HTML5.',
                'Organización y jerarquía de encabezados.',
                'Etiquetas asociadas a los campos del formulario.',
                'Encabezados descriptivos en la tabla de tallas.',
                'Indicadores visibles al seleccionar elementos.',
                'Navegación mediante teclado.',
                'Identificación de las regiones principales del sitio.'
            ]
        },

        // Enlaces para consultar el proyecto.
        enlaces: {
            sitioWeb: 'https://pagweb-accesibilidadcontenido.netlify.app/',
            github: 'https://github.com/arihurtado29/Pagina-Web-Accesibilidad-de-Contenidos'
        }
    },

    
    // PROYECTO 05 — CONTROLLAB
    'controllab': {

        numero: '05',
        titulo: 'ControlLab — Sistema Web de Gestión de Análisis Clínicos',
        categoria: 'Desarrollo de software · CRUD · Bases de datos',

        // Descripción general del proyecto.
        descripcion:
            'Desarrollé ControlLab, una aplicación web para la gestión de un laboratorio de análisis clínicos. El sistema permite administrar los registros de pacientes, el personal químico responsable y los estudios clínicos mediante operaciones de creación, consulta, actualización y eliminación. También implementé validaciones para mantener la información organizada y evitar inconsistencias en los registros.',

        // Imagen utilizada como fondo del encabezado del proyecto.
        imagenPortada: '/images/ControlLab_portada.png',

        // Galería de capturas del sistema.
        galerias: [

            // GALERÍA ÚNICA — INTERFAZ Y FUNCIONALIDADES DE CONTROLLAB
            {
                titulo: 'Sistema de gestión de laboratorio',
                descripcion:
                    'Recorrido por la interfaz principal y los diferentes módulos de ControlLab. Se muestran las tablas de consulta de pacientes, químicos y análisis clínicos, así como los formularios utilizados para registrar y actualizar información, incluyendo las validaciones implementadas en cada apartado.',

                // Todas las capturas se mostrarán dentro de un marco de computadora.
                tipo: 'desktop',

                imagenes: [
                    {
                        titulo: 'Pantalla de inicio (ControlLab)',
                        src: '/images/ControlLab_portada.png',
                        descripcion:
                            'Vista principal de bienvenida con la identidad gráfica del laboratorio y navegación lateral hacia los módulos de Análisis Clínicos, Pacientes y Químicos.',
                    },
                    {
                        titulo: 'Panel de Análisis Clínicos',
                        src: '/images/analisis_clinicos_controLab.png',
                        descripcion:
                            'Listado general de estudios clínicos que integra fecha, nombre del estudio, tipo de muestra, resultados multilínea formateados, paciente atendido y químico responsable.',
                    },
                    {
                        titulo: 'Registro de Nuevo Análisis Clínico',
                        src: '/images/agregar_analisis_controlLab.png',
                        descripcion:
                            'Formulario de alta con fecha inicializada al día actual, selección de tipo de muestra mediante botones de radio (Sangre, Orina, Heces), área de texto para resultados y selectores desplegables vinculados a pacientes y químicos.',
                    },
                    {
                        titulo: 'Modificación de Análisis Clínico existente',
                        src: '/images/actualizar_Analisis_controlLab.png',
                        descripcion:
                            'Formulario en modo edición (/analisisClinicos/editar/{id}) que precarga los datos del estudio seleccionado (Urea en sangre) junto con el paciente y químico asociados para actualizar su información.',
                    },
                    {
                        titulo: 'Padrón de Pacientes registrados',
                        src: '/images/pacientes_controlLab.png',
                        descripcion:
                            'Tabla de consulta del expediente de pacientes con fecha de registro, nombre completo, edad, sexo, teléfono de 10 dígitos, correo electrónico y controles de acción rápida por fila.',
                    },
                    {
                        titulo: 'Registro de Nuevo Paciente',
                        src: '/images/agregar_paciente_controlLab.png',
                        descripcion:
                            'Verificación declarativa mediante DataAnnotationsValidator que resalta en rojo los campos obligatorios omitidos (nombre, sexo, teléfono y correo) antes de permitir guardar el registro.',
                    },
                    {
                        titulo: 'Actualización de datos del Paciente',
                        src: '/images/actualizar_paciente_controlLab.png',
                        descripcion:
                            'Comprobación de reglas de negocio durante la actualización de un expediente, alertando cuando el nombre queda vacío o el teléfono no cumple con la longitud exacta de 10 dígitos.',
                    },
                    {
                        titulo: 'Directorio de Químicos responsables',
                        src: '/images/quimicos_controLab.png',
                        descripcion:
                            'Catálogo del personal químico autorizado para realizar y validar estudios clínicos, mostrando nombre completo, número de cédula profesional y botones de gestión.',
                    },
                    {
                        titulo: 'Registro de Nuevo Químico',
                        src: '/images/agregar_quimico_controLab.png',
                        descripcion:
                            'Formulario de captura para incorporar personal químico al laboratorio validando caracteres alfabéticos en el nombre y formato numérico estricto en la cédula.',
                    },
                    {
                        titulo: 'Modificación de Químico registrado',
                        src: '/images/modificar_quimicos_controlLab.png',
                        descripcion:
                            'Vista de edición (/quimicos/editar/{id}) que recupera los datos del químico seleccionado para actualizar su nombre o cédula profesional en la base de datos.',
                    },
                ],
            },
        ],

        // Tecnologías utilizadas durante el desarrollo.
        tecnologias: [
            'C#',
            '.NET 9.0',
            'Blazor Interactive Server',
            'Entity Framework Core',
            'SQL Server',
            'Bootstrap 5'
        ],

        // Herramientas y recursos utilizados.
        herramientas: [
            'Visual Studio',
            'DataAnnotations',
            'Migraciones de Entity Framework Core',
            'Arquitectura en capas'
        ],

        // Enlaces para consultar el proyecto.
        enlaces: {
            github: 'https://github.com/arihurtado29/ControlLab'
        }
    },



    // PROYECTO 06 — MARCA
    'marca': {

        numero: '06',
        titulo: 'MARCA — Réplica Editorial Deportiva Multi-dispositivo',
        categoria: 'Desarrollo web · Diseño responsive · Mejoras de adaptabilidad',

        // Descripción general del proyecto.
        descripcion:
            'Realicé la recreación de la portada digital del diario deportivo MARCA utilizando HTML5 y Bootstrap 4. El proyecto consistió en reproducir su estructura editorial, incluyendo la navegación, las secciones de noticias y los componentes informativos, procurando conservar la apariencia del sitio original. También trabajé en la adaptación responsive para que la distribución del contenido funcionara en pantallas de escritorio, tablet y dispositivos móviles.',

        // Imagen utilizada como fondo del encabezado del proyecto.
        imagenPortada: '/images/MARCA_portada.png',

        // Galerías de capturas del proyecto.
        galerias: [

            // GALERÍA 1 — VISTA DE ESCRITORIO
            {
                titulo: 'Diseño editorial en escritorio',
                descripcion:
                    'Reconstrucción de la portada de MARCA en pantallas amplias, conservando su cabecera institucional, la barra roja de navegación, la tira de escudos deportivos y las diferentes distribuciones de noticias.',

                tipo: 'desktop',

                imagenes: [
                    {
                        titulo: 'Portada principal, cabecera y bloque destacado',
                        src: '/images/MARCA_portada.png',
                        descripcion:
                            'Vista superior en escritorio con accesos rápidos, logotipo central, botones de suscripción, barra roja con buscador, tira de escudos deportivos, agenda en directo y noticia principal distribuida en 8 columnas junto a tres notas secundarias.',
                    },
                    {
                        titulo: 'Grillas intermedias de noticias y cintillo de actualidad',
                        src: '/images/MARCA_1_pantalladesktop.png',
                        descripcion:
                            'Distribución de noticias en bloques de 3 y 2 columnas, con titulares deportivos, firmas de autores, contadores de comentarios y la barra horizontal de actualidad "Es noticia".',
                    },
                ],
            },

            // GALERÍA 2 — ADAPTACIÓN RESPONSIVE EN MÓVIL
            {
                titulo: 'Adaptación responsive en dispositivo móvil',
                descripcion:
                    'Reorganización de los componentes en pantallas pequeñas utilizando las herramientas responsive de Bootstrap 4. Se adaptaron los menús, las secciones de noticias y el pie de página para facilitar la navegación y lectura desde el teléfono.',

                tipo: 'mobile',

                imagenes: [
                    {
                        titulo: 'Menú hamburguesa desplegado y buscador integrado',
                        src: '/images/MARCA_1_pantalla_movil.jpeg',
                        descripcion:
                            'Navegación principal desplegable que agrupa las categorías deportivas (Fútbol, Baloncesto, Motor, Polideportivo y Más), junto con el campo de búsqueda adaptado al ancho del teléfono.',
                    },
                    {
                        titulo: 'Agenda colapsable y noticia principal apilada',
                        src: '/images/MARCA_2_pantalla_movil.jpeg',
                        descripcion:
                            'Transformación de la agenda horizontal en un menú compacto, acompañada de la noticia principal a ancho completo y la reorganización vertical de las notas secundarias.',
                    },
                    {
                        titulo: 'Lectura vertical de noticias en una columna',
                        src: '/images/MARCA_3_pantalla_movil.jpeg',
                        descripcion:
                            'Reorganización de las tarjetas de noticias mediante el sistema de rejilla de Bootstrap 4, mostrando el contenido en una sola columna y conservando la relación entre imágenes, titulares, autores y comentarios.',
                    },
                    {
                        titulo: 'Pie de página adaptado a dispositivo móvil',
                        src: '/images/MARCA_4_pantalla_movil.jpeg',
                        descripcion:
                            'Adaptación del pie de página, donde las cuatro columnas de escritorio se transforman en un acordeón interactivo para organizar los apartados de Marca, Ocio y Moda, Unidad Editorial y Formación y Empleo.',
                    },
                ],
            },
        ],

        // Tecnologías utilizadas durante el desarrollo.
        tecnologias: [
            'HTML5',
            'Bootstrap 4',
            'JavaScript',
            'jQuery',
            'Font Awesome'
        ],

        // Herramientas y recursos utilizados.
        herramientas: [],

        // Enlaces para consultar el proyecto.
        enlaces: {
            sitioWeb: 'https://arihurtado29.github.io/PRACTICA_B1/practicaB4.html',
            github: 'https://github.com/arihurtado29/PRACTICA_B1'
        }
    },



    // PROYECTO 07 — API FOOD
    'api-food': {

        numero: '07',
        titulo: 'API Food — Diseño e Implementación de Aplicación Móvil',
        categoria: 'Diseño UI/UX · Desarrollo móvil · Integración de API',

        // Descripción general del proyecto.
        descripcion:
            'Desarrollé API Food, un proyecto que abarcó desde el diseño de interfaces en Figma hasta la implementación de una aplicación móvil para Android utilizando Kotlin y Jetpack Compose. La aplicación consume información de una API externa para mostrar un catálogo de alimentos con sus imágenes, nombres y precios, permitiendo explorar y filtrar los productos por categorías.',

        // Imagen utilizada como fondo del encabezado del proyecto.
        imagenPortada: '/images/APIFOOD_portada.png',

        // Galerías de capturas del proyecto.
        galerias: [

            // GALERÍA 1 — DISEÑO UI/UX EN FIGMA
            {
                titulo: 'Diseño UI/UX en Figma',
                descripcion:
                    'Prototipos de alta fidelidad diseñados en Figma antes de pasar a código, estableciendo la paleta cálida, la jerarquía tipográfica y la estructura de tarjetas de productos organizadas por categoría.',

                tipo: 'mobile',

                imagenes: [
                    {
                        titulo: 'Pantalla de Bienvenida (Prototipo Figma)',
                        src: '/images/food_1_diseño.png',
                        descripcion:
                            'Diseño inicial a pantalla completa con fotografía de cafetería y etiqueta central "BIENVENIDO!" en tono café oscuro para dar identidad inmediata a la aplicación.',
                    },
                    {
                        titulo: 'Catálogo — Categoría Cafés (Prototipo Figma)',
                        src: '/images/food_2_diseño.png',
                        descripcion:
                            'Propuesta visual de la vista principal con encabezado curvo, barra de categorías con indicador activo en "Cafés" y tarjetas verticales con fotografías circulares y precios destacados.',
                    },
                    {
                        titulo: 'Catálogo — Categoría Donas (Prototipo Figma)',
                        src: '/images/food_3_diseño.png',
                        descripcion:
                            'Variación de la vista al seleccionar la pestaña "Donas", manteniendo la consistencia del encabezado y actualizando el carrusel horizontal de productos.',
                    },
                    {
                        titulo: 'Catálogo — Categoría Galletas (Prototipo Figma)',
                        src: '/images/food_4_diseño.png',
                        descripcion:
                            'Vista diseñada para la sección "Galletas" con tarjetas blancas de bordes redondeados, sombra suave y contraste legible entre título y precio.',
                    },
                    {
                        titulo: 'Catálogo — Categoría Hamburguesas (Prototipo Figma)',
                        src: '/images/food_5_diseño.png',
                        descripcion:
                            'Adaptación del sistema de tarjetas a alimentos salados, validando que el formato circular de imagen y la tipografía funcionaran en las diferentes categorías del menú.',
                    },
                ],
            },

            // GALERÍA 2 — DESARROLLO DE APLICACIÓN MÓVIL
            {
                titulo: 'Desarrollo de aplicación móvil',
                descripcion:
                    'Capturas reales de la aplicación ejecutándose en Android, mostrando la implementación de las interfaces diseñadas en Figma y el funcionamiento del catálogo con información obtenida mediante una API externa.',

                tipo: 'mobile',

                imagenes: [
                    {
                        titulo: 'Splash Screen en ejecución',
                        src: '/images/food_1_app.jpeg',
                        descripcion:
                            'Pantalla de bienvenida funcionando en Android que permanece activa durante 7 segundos antes de navegar automáticamente hacia el catálogo de productos.',
                    },
                    {
                        titulo: 'Catálogo en funcionamiento — Categoría Cafés',
                        src: '/images/food_3_app.jpeg',
                        descripcion:
                            'Vista principal ejecutándose en el teléfono con productos de la categoría "Cafés", como Café Caramel con Chocolate y Café Frío, cargados desde la API y presentados mediante tarjetas deslizables.',
                    },
                    {
                        titulo: 'Filtrado dinámico — Categoría Hamburguesas',
                        src: '/images/food_2_app.jpeg',
                        descripcion:
                            'Barra horizontal de categorías con la pestaña "Hamburguesas" activa, actualizando el carrusel para mostrar los productos correspondientes a la categoría seleccionada.',
                    },
                ],
            },
        ],

        // Tecnologías utilizadas durante el desarrollo.
        tecnologias: [
            'Kotlin',
            'Jetpack Compose',
            'Material Design',
            'Consumo de API'
        ],

        // Herramientas utilizadas.
        herramientas: [
            'Android Studio',
            'Figma'
        ],

        // Este proyecto no cuenta con enlaces externos.
        enlaces: {}
    },

};
