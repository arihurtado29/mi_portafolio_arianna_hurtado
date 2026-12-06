import './App.css'
import Navbar from './components/Navbar'
import { useEffect, useLayoutEffect, useState, useRef } from 'react'
import { proyectosData } from './data/proyectosData'
import { ProyectoDetalle } from './pages/ProyectoDetalle'
import { proyectosSoftwareData } from './data/proyectosSoftwareData'
import { ProyectosSoftwareDetalle } from './pages/ProyectosSoftwareDetalle'
import Footer from './components/Footer';

/**
 * Recupera el identificador del proyecto solicitado mediante el parámetro "proyecto" de la URL.
 * Comprueba que el identificador exista en la base de datos antes de devolverlo, Si no existe, devuelve null.
 * @returns {string|null} - Identificador del proyecto o null si no existe
 */

const obtenerProyectoDeURL = () => {
  const parametros = new URLSearchParams(window.location.search)
  const proyecto = parametros.get('proyecto')

  // Comprueba si el proyecto pertenece a alguna de las dos categorías.
  const existeEnDatos = proyecto &&
    (
      Object.prototype.hasOwnProperty.call(proyectosData, proyecto) ||
      Object.prototype.hasOwnProperty.call(proyectosSoftwareData, proyecto)
    )

  return existeEnDatos ? proyecto : null
}

/**
 * Abre el detalle de un proyecto y actualiza la URL del navegador.
 * Guarda el identificador del proyecto para permitir recuperar la vista al recargar la página.
 * @param {string} idProyecto - Identificador del proyecto seleccionado
 */

function App() {
  // Estado que identifica el proyecto activo. Recupera desde la URL el proyecto que se estaba consultando o utiliza null para mostrar la vista principal del portafolio
  const [proyectoActivo, setProyectoActivo] = useState(obtenerProyectoDeURL)
  
  // Guarda la posición de desplazamiento antes de abrir un proyecto.
  const posicionScrollAnterior = useRef(null)

  // Guarda la sección a la que debe regresar la persona.
  const seccionRegreso = useRef(null)

  // Indica cuándo se debe iniciar un detalle desde arriba.
  const desplazarDetalleAlInicio = useRef(false)

  // Desplaza al inicio únicamente cuando se abre un proyecto desde una tarjeta.
  useLayoutEffect(() => {
    if (proyectoActivo && desplazarDetalleAlInicio.current) {

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      })

      desplazarDetalleAlInicio.current = false
    }
  }, [proyectoActivo])

  // Sincroniza la vista del portafolio con las flechas Atrás y Adelante.
  useEffect(() => {

    const manejarCambioHistorial = () => {

      // Comprueba qué proyecto corresponde a la URL actual.
      const proyectoEnURL = obtenerProyectoDeURL()

      // Actualiza la vista según el historial del navegador.
      setProyectoActivo(proyectoEnURL)

    }

    // Escucha los cambios del historial.
    window.addEventListener('popstate', manejarCambioHistorial)

    return () => {
      window.removeEventListener('popstate', manejarCambioHistorial)
    }

  }, [])

  // Abre el detalle de un proyecto y actualiza la URL del navegador.
  const abrirProyecto = (idProyecto) => {
    // Guarda la posición actual antes de abrir el proyecto.
    posicionScrollAnterior.current = window.scrollY

    // Identifica desde qué sección se abrió el proyecto.
    seccionRegreso.current = Object.prototype.hasOwnProperty.call(
      proyectosSoftwareData,
      idProyecto
    )
      ? 'otros_proyectos'
      : 'proyectos'

    const nuevaURL = new URL(window.location.href)

    nuevaURL.searchParams.set('proyecto', idProyecto)

    // Registra la navegación en el historial del navegador.
    window.history.pushState({}, '', nuevaURL)

    // Actualiza el estado para mostrar el detalle seleccionado.
    desplazarDetalleAlInicio.current = true
    setProyectoActivo(idProyecto)
  }

  // Cierra el detalle del proyecto y regresa a la vista principal. también elimina el parámetro del proyecto de la URL
  const cerrarProyecto = () => {

    // Si el proyecto se abrió desde una tarjeta del portafolio, regresa a la entrada anterior del historial.
    if (posicionScrollAnterior.current !== null) {
      window.history.back()
      return
    }

    // Si el proyecto se abrió directamente mediante su URL, identifica la sección correspondiente.
    const destino = seccionRegreso.current ||
      (Object.prototype.hasOwnProperty.call(proyectosSoftwareData, proyectoActivo)
        ? 'otros_proyectos'
        : 'proyectos')

    const nuevaURL = new URL(window.location.href)

    // Elimina el identificador del proyecto.
    nuevaURL.searchParams.delete('proyecto')

    // Actualiza la URL sin crear una nueva entrada en el historial.
    window.history.replaceState({}, '', nuevaURL)

    // Regresa a la vista principal.
    setProyectoActivo(null)

    // Desplaza la página hasta la categoría correspondiente.
    setTimeout(() => {
      document.getElementById(destino)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }, 100)

  }

  // Función para navegar desde el detalle de un proyecto hacia una sección del portafolio.
  // Actualiza la URL para eliminar el proyecto activ y conservar la sección seleccionada
  const navegarDesdeDetalle = (destino) => {
    const nuevaURL = new URL(window.location.href);

    // Elimina el identificador del proyecto y establece la sección de destino
    nuevaURL.searchParams.delete('proyecto');
    nuevaURL.hash = destino;

    // Registra la navegación en el historia del navegador
    window.history.pushState({}, '', nuevaURL);

    // Cierra la vista de detalle y recupera a la página princial
    setProyectoActivo(null);

    // Espera a que React renderice nuevamente las secciones del portafolio
    setTimeout(() => {
      // Busca la sección solicitada y desplaza la página hasta ella
      document.querySelector(destino)?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 100)
  };

  {/* Navbar con la misma apariencia que la página principal */}

  // Si hay un proyecto seleccionado, renderiza únicamente su caso de estudio
  if (proyectoActivo) {
    return (
      <>
      {/* Navbar con la misma apariencia que la página principal*/}
      <header>
        <Navbar 
        enDetalle={true}
        onNavegarDesdeDetalle={navegarDesdeDetalle}/>
      </header> 
      
      {/* Muestra el componente correspondiente al tipo de proyectos */}
      {proyectosSoftwareData[proyectoActivo] ? (

        // Detalle de los proyectos de Ingeniería de Software
        <ProyectosSoftwareDetalle
          proyecto={proyectosSoftwareData[proyectoActivo]}
          onVolver={cerrarProyecto}
        />
      ) : (
        // Detalle de los proyectos de Análisis de Datos
        <ProyectoDetalle
          proyecto={proyectosData[proyectoActivo]}
          onVolver={cerrarProyecto}
        />
      )}

        <Footer
          enDetalle={true}
          onNavegarDesdeDetalle={navegarDesdeDetalle}
        />
      </>
    )
  }

  // Vista principal del portafolio
  return (
    <>
      <header>
        <Navbar />
      </header>
      
      <main>
        {/* Presentación principal del portafolio */}
        <section id='inicio' className='hero'>
          <div className='hero_contenido'>
            <p className='hero_etiqueta'>
              ESTUDIANTE DE INGENIERÍA DE SOFTWARE
            </p>

            <h1>
              Datos, ideas
              <br />
              y soluciones.
            </h1>

            <p className='hero_perfil'>
              Análisis de datos · Visualización · Machine Learning
            </p>

            <p className='hero_descripcion'>
              Estudiante de Ingeniería de Software en la Universidad de Colima, con interés en el análisis de datos, la visualización y el Machine Learning. He desarrollado proyectos académicos de análisis exploratorio de datos y pronóstico de series temporales utilizando Python y herramientas de análisis y visualización.
            </p>
            
            <div className='hero_acciones'>
              <a className='hero_boton-principal' href='#proyectos'>
                Ver proyectos
              </a>

              <a
                className='hero_boton-secundario'
                href='/documents/CV_Arianna_Hurtado.pdf'
                target='_blank'
                rel='noreferrer'
              >
                Ver CV ↗
              </a>

              <a
                className='hero_boton-secundario'
                href='/documents/CV_Arianna_Hurtado.pdf'
                download={"CV_Arianna_Hurtado.pdf"}
              >
                Descargar CV ↓
              </a>

              <a
                className='hero_boton-secundario'
                href='https://github.com/arihurtado29'
                target='_blank'
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className='hero_retrato'>
            <div className='hero_retrato-marco'>
              <img
                src='/images/Mi_fotografia.jpeg'
                alt='Fotografía de Arianna Hurtado Ramos'
              />
            </div>
            <p>Ingeniería de Software · Universidad de Colima</p>
          </div>
        </section>

        {/* Información sobre mi formación e intereses profesionales */}
        <section id='sobre_mi' className='sobre_mi'>
          <div className='sobre_mi-contenido'>
            <p className='sobre_mi-etiqueta'>UN POCO SOBRE MÍ</p>

            <h2>Mi formación y mis intereses</h2>

            <p>
              Mi interés profesional está orientado al análisis de datos. A través de mis proyectos académicos, he trabajado en análisis exploratorio de datos, visualización, Machine Learning y pronóstico de series temporales.
            </p>

            <p>
              A lo largo de mi formación, también he trabajado en proyectos de desarrollo web, aplicaciones móviles, bases de datos e Interacción Humano-Computadora. Estas experiencias me han permitido explorar distintas áreas de la Ingeniería de Software y complementar mi perfil con conocimientos de desarrollo y diseño de soluciones tecnológicas.
            </p>
          </div>

          <div className='sobre_mi-destacado'>
            <div className='sobre_mi-destacado-icono' aria-hidden='true'>
              <i className='bi bi-graph-up'></i>
            </div> 

            <h3>Análisis de datos</h3>

            <p>
              Visualización · Machine Learning · Series temporales
            </p>
          </div>
        </section>

        {/* Proyectos destacados de análisis de datos */}
        <section id='proyectos' className='proyectos'>
          <div className='proyectos_encabezado'>
            <p className='proyecto_etiqueta'>MIS PROYECTOS</p>
            <h2>Proyectos de análisis de datos</h2>
            <p className='proyecto_descripcion'>
              Una selección de proyectos en los que exploro datos, comparo resultados y busco obtener información útil a partir de ellos.
            </p>
          </div> 

          <div className='proyectos_lista'>
            {/* Proyecto 1: Comparativa de modelos para el pronóstico de series temporales */}
            <article className='proyecto_tarjeta proyecto_tarjeta-principal'>
              <div className='proyecto_imagen'>
                <img
                src='/images/DeepLearning_Comparativa_Bitcoin.png'
                alt='Comparativa de los pronósticos LSTM y Transformer frente a los valores reales del S&P 500'
                />
              </div>
              
              <div className='proyecto_contenido'>
                <div className='proyecto_numero'>01 - MODELOS PREDICTIVOS</div>
                <h3>Comparativa de Modelos para el Pronóstico de Series Temporales</h3>
                <p>
                  Evaluación comparativa interdominio de 6 modelos (Media Móvil, ARIMA, Prophet, LSTM, Transformer y Gemini 2.5 Flash) sobre 9 datasets de salud pública, finanzas y educación, integrando análisis de explicabilidad (XAI).
                </p>

                <div className='proyecto_datos'>
                  <span><strong>6</strong> Modelos </span>
                  <span><strong>9</strong> Datasets </span>
                  <span><strong>3</strong> Ámbitos </span>
                </div>  

                <div className='proyecto_tecnologías'>
                  <span>Python</span>
                  <span>Media Móvil</span>
                  <span>ARIMA</span>
                  <span>Prophet</span>
                  <span>LSTM</span>
                  <span>Transformer</span>
                  <span>Gemini</span>
                </div>
                
                <div className='proyecto_acciones'>
                  {/* Abre el detalle del proyecto y registra su identificador en la URL */}
                  <a
                    className='proyecto_enlace'
                    href='?proyecto=series-temporales'
                    onClick={(e) => {
                      e.preventDefault();
                      abrirProyecto('series-temporales');
                    }}
                  >
                    Explorar proyecto ↗
                  </a>

                  <a
                    className='proyecto_enlace'
                    href='https://github.com/arihurtado29/comparativa-modelos-series-temporales'
                    target='_blank'
                    rel='noreferrer'
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>

            {/* Proyecto 2: Predicción de la progresión de la diabetes */}
            <article className='proyecto_tarjeta'>
              <div className='proyecto_imagen'>
                <img 
                 src='/images/grafica_diabetes.png'
                 alt='Gráfica de regresión lineal sobre la relación entre edad y progresión de la diabetes'
                 />
              </div>

              <div className='proyecto_contenido'>
                <div className='proyecto_numero'>02 - MACHINE LEARNING</div>
                <h3>Predicción de la Progresión de la Diabetes</h3>
                <p>
                  Modelo de regresión lineal para analizar la progresión de la diabetes mediante variables clínicas. Se comparó un modelo basado en la edad con otro que incorporó cinco características seleccionadas mediante RFE (BMI, BP, S1, S2 y S5).
                </p> 

                <div className='proyecto_tecnologías'>
                  <span>Python</span>
                  <span>Scikit-learn</span>
                  <span>Pandas</span>
                  <span>RFE</span>
                </div>
                
                <div className='proyecto_acciones'>
                  {/* Abre el detalle del proyecto y registra su identificador en la URL */}
                  <a
                    className='proyecto_enlace'
                    href='?proyecto=prediccion-diabetes'
                    onClick={(e) => {
                      e.preventDefault();
                      abrirProyecto('prediccion-diabetes');
                    }}
                  >
                    Explorar proyecto ↗
                  </a>

                  <a
                    className='proyecto_enlace'
                    href='https://github.com/arihurtado29/prediccion-progresion-diabetes'
                    target='_blank'
                    rel='noreferrer'
                  >
                    GitHub ↗
                  </a>
                 </div> 
                </div>
            </article>

            {/* Proyecto 3: Análisis de sentimientos sobre el impacto del COVID-19 */}
            <article className='proyecto_tarjeta'>
              <div className='proyecto_imagen'>
                <img 
                 src='/images/grafica_covid-19.png'
                 alt='Distribucción porcentual de sentimientos y molestias experimentadas durante la pandemia por COVID-19'
                 />
              </div>

              <div className='proyecto_contenido'>
                <div className='proyecto_numero'>03 - ANÁLISIS EXPLORATORIO</div>
                <h3>Análisis de Sentimientos sobre el Impacto del COVID-19</h3>
                <p>
                  Análisis exporatorio de datos realizado sobre una encuesta de 200 respuestas para identificar tendencias en la percepción y el impacto emocional durante la pandemia, utilizando tablas de frecuencias, escala de Likert y visualizaciones.
                </p> 

                <div className='proyecto_tecnologías'>
                  <span>Python</span>
                  <span>Pandas</span>
                  <span>Matplotlib</span>
                  <span>Escalas de Likert</span>
                </div>
                
                <div className='proyecto_acciones'>
                  {/* Abre el detalle del proyecto y registra su identificador en la URL */}
                  <a
                    className='proyecto_enlace'
                    href='?proyecto=impacto-covid19'
                    onClick={(e) => {
                      e.preventDefault();
                      abrirProyecto('impacto-covid19');
                    }}
                  >
                    Explorar proyecto ↗
                  </a>

                  <a
                    className='proyecto_enlace'
                    href='https://github.com/arihurtado29/analisis-sentimientos-covid19'
                    target='_blank'
                    rel='noreferrer'
                  >
                    GitHub ↗
                  </a>
                 </div> 
                </div>
            </article>
          </div>
        </section>

        {/* Proyectos complementarios de Ingeniería de Software */}
        <section id='otros_proyectos' className='otros_proyectos'>
          <div className='otros_proyectos_encabezado'>
            <span className='otros_proyectos_etiqueta'>
              OTROS PROYECTOS
            </span>

            <h2>Proyectos de ingeniería de software</h2>

            <p>Una selección de proyectos en los que he aplicado conocimientos de diseño y desarrollo de software, creando interfaces y soluciones para diferentes necesidades.</p>
          </div>

          <div className='otros_proyectos_lista'>
            {/* Proyecto 04: Maison Éclat */}
            <article className='otro_proyecto_tarjeta otro_proyecto_principal'>
              <div className='otro_proyecto_imagen'>
                <img 
                  src='/images/maison_portada.png'
                  alt='Página web Maison Éclat'
                />
              </div>

              <div className='otro_proyecto_contenido'>
                <span className='otro_proyecto_categoria'>
                  04 - DESARROLLO WEB · ACCESIBILIDAD
                </span>

                <h3>Maison Éclat</h3>

                <div className='otro_proyecto_enlaces'>
                  <a
                    href='?proyecto=maison-eclat'
                    className='otro_proyecto_enlace'
                    onClick={(e) => {
                      e.preventDefault()
                      abrirProyecto('maison-eclat')
                    }}>
                    Ver proyecto
                    <span>↗</span>
                  </a>

                  <a
                    href='https://pagweb-accesibilidadcontenido.netlify.app/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='otro_proyecto_enlace'
                  >
                    Ver sitio web
                    <span>↗</span>
                  </a>
                </div>

              </div>
            </article>

            {/* Proyecto 05: ControlLab */}
            <article className='otro_proyecto_tarjeta otro_proyecto_secundario'>
              <div className='otro_proyecto_imagen'>
                <img
                  src='/images/ControlLab_portada.png'
                  alt='Sistema de gestión de laboratorio ControlLab'
                />
              </div>
                
              <div className='otro_proyecto_contenido'>
                <span className='otro_proyecto_categoria'>
                  05 - DESARROLLO DE SOFTWARE · CRUD · BASES DE DATOS
                </span>
                
                <h3>ControlLab</h3>
                
                <a
                  href='?proyecto=controllab'
                  className='otro_proyecto_enlace'
                  onClick={(e) => {
                    e.preventDefault()
                    abrirProyecto('controllab')
                  }}>
                  Ver proyecto
                  <span>↗</span>
                </a>
              </div>
            </article>

            {/* Proyecto 06: MARCA */}
            <article className='otro_proyecto_tarjeta otro_proyecto_secundario'>
              <div className='otro_proyecto_imagen'>
                <img
                  src='/images/MARCA_portada.png'
                  alt='Página web adaptable MARCA'
                />
              </div>

              <div className='otro_proyecto_contenido'>

                <span className='otro_proyecto_categoria'>
                  06 - DESARROLLO WEB · DISEÑO RESPONSIVE · MEJORAS DE ADAPTABILIDAD
                </span>

                <h3>MARCA</h3>

                <div className='otro_proyecto_enlaces'>
                  <a
                    href='?proyecto=marca'
                    className='otro_proyecto_enlace'
                    onClick={(e) => {
                      e.preventDefault()
                      abrirProyecto('marca')
                    }}>
                    Ver proyecto
                    <span>↗</span>
                  </a>

                  <a
                    href='https://arihurtado29.github.io/PRACTICA_B1/practicaB4.html'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='otro_proyecto_enlace'
                  >
                    Ver sitio web
                    <span>↗</span>
                  </a>
                </div>

                {/* https://arihurtado29.github.io/PRACTICA_B1/practicaB4.html */}

              </div>
            </article>


            {/* Proyecto 07: API Food */}
            <article className='otro_proyecto_tarjeta otro_proyecto_principal'>

              <div className='otro_proyecto_imagen'>
                <img
                  src='/images/APIFOOD_portada.png'
                  alt='Diseño y desarrollo de la aplicación móvil API Food'
                />
              </div>

              <div className='otro_proyecto_contenido'>
                <span className='otro_proyecto_categoria'>
                  07 - DISEÑO UI/UX · DESARROLLO MÓVIL · INTEGRACIÓN DE API
                </span>

                <h3>API Food</h3>

                <a
                    href='?proyecto=api-food'
                    className='otro_proyecto_enlace'
                    onClick={(e) => {
                      e.preventDefault()
                      abrirProyecto('api-food')
                    }}>
                    Ver proyecto
                    <span>↗</span>
                  </a>
              </div>
              </article>

          </div>
        </section>

          
        {/* Concursos y reconocimientos */}
        <section id='logro' className='logro'>

          {/* Encabezado de la sección */}
          <div className='logro_encabezado'>
            <p className='logro_etiqueta'>CONCURSOS Y RECONOCIMIENTOS</p>
            <h2>Segundo lugar · CLIHC 2026</h2>
            <p>
              Student Design Competition · XII Latin American Conference on Human-Computer Interaction.
            </p>
            <span>Oaxaca de Juárez, México · 27–29 de mayo de 2026</span>
          </div>

          {/* Reconocimiento obtenido */}
          <div className='logro_reconocimiento'>
            <div className='logro_reconocimiento-contenido'>
              <span>SEGUNDO LUGAR</span>
              <h3>Student Design Competition</h3>
              <p>
                Distinción otorgada por la creatividad, innovación y aplicación de principios de diseño centrado en el usuario en el desarrollo de CareBites.
              </p>
            </div>

            <div className='logro_reconocimiento-imagen'>
              <img
                src='/images/reconocimiento.jpeg'
                alt='Certificado de Segundo Lugar en Student Design Competition - CLIHC 2026'
              />
            </div>
          </div>

          {/* Presentación del proyecto */}
          <div className='logro_proyecto'>
            <div className='logro_proyecto-encabezado'>
              <span>PROYECTO RECONOCIDO</span>
              <h3>CareBites</h3>
              <h4>Plataforma Digital para la Reducción del Desperdicio Alimentario</h4>
            </div>

            <p>
              CareBites es una propuesta digital cuyo objetivo es reducir
              el desperdicio alimentario mediante la conexión entre
              negocios que cuentan con excedentes de alimentos y personas
              u organizaciones que los necesitan. La plataforma permite
              aprovechar estos alimentos mediante opciones de donación
              y adquisición a bajo costo.
            </p>

            <div className='logro_ods'>
              <span>ODS 2 · Hambre Cero</span>
              <span>ODS 12 · Producción y Consumo Responsables</span>
            </div>
          </div>

          {/* Proceso de desarrollo */}
          <div className='logro_proceso'>
            <div className='logro_subtitulo'>
              <span>PROCESO DE DESARROLLO</span>
              <h3>Del problema a la propuesta</h3>
            </div>

            <p>
              El proyecto se desarrolló mediante la metodología
              Design Thinking, considerando las necesidades de donantes,
              beneficiarios individuales y beneficiarios colectivos.
            </p>

            <div className='logro_proceso-datos'>
              <div>
                <strong>52</strong>
                <span>Estudiantes encuestados</span>
              </div>

              <div>
                <strong>4</strong>
                <span>Organizaciones entrevistadas</span>
              </div>

              <div>
                <strong>3</strong>
                <span>Etapas de prototipado</span>
              </div>
            </div>

            <p>
              El proceso incluyó investigación con usuarios, identificación
              de necesidades, ideación, desarrollo de prototipos iterativos
              y evaluación de usabilidad.
            </p>
          </div>

          {/* Evaluación y resultados */}
          <div className='logro_resultados'>
            <div className='logro_subtitulo'>
              <span>EVALUACIÓN DEL PROTOTIPO</span>
              <h3>Pruebas de usabilidad</h3>
            </div>

            <div className='logro_resultados-destacado'>
              <strong>20</strong>
              <span>Participantes en las pruebas de usabilidad</span>
            </div>

            <div className='logro_perfiles'>
              <div>
                <strong>10</strong>
                <span>Beneficiarios individuales</span>
              </div>

              <div>
                <strong>5</strong>
                <span>Beneficiarios colectivos</span>
              </div>

              <div>
                <strong>5</strong>
                <span>Donantes (negocios)</span>
              </div>
            </div>

            <p>
              Las pruebas permitieron identificar oportunidades de mejora
              relacionadas con la claridad de la interfaz, el inicio de
              sesión y la visibilidad de las opciones para editar publicaciones.
            </p>
          </div>

          {/* Galería del proyecto y del concurso */}
          <div className='logro_galeria'>
            <div className='logro_subtitulo'>
              <span>EXPERIENCIA Y PARTICIPACIÓN</span>
              <h3>El proyecto en imágenes</h3>
            </div>


            <div className='logro_galeria-evento'>
              <figure>
                <img
                  src='/images/poster.jpeg'
                  alt='Póster científico de CareBites presentado en CLIHC 2026'
                />
                <figcaption>Póster científico con la metodología Design Thinking y resultados de evaluación.</figcaption>
              </figure>

              <figure>
                <img
                  src='/images/poster_equipo.jpeg'
                  alt='Equipo de investigación y asesora junto al póster científico de CareBites'
                />
                <figcaption>Equipo de autoras junto a nuestra asesora en la sesión de pósteres en Oaxaca.</figcaption>
              </figure>

              <figure>
                <img
                  src='/images/presentacion.jpeg'
                  alt='Exposición oral del proyecto CareBites durante la competencia de diseño'
                />
                <figcaption>Presentación de perfiles de usuario y propuesta de valor ante el jurado.</figcaption>
              </figure>

              <figure>
                <img
                  src='/images/presentacion2.jpeg'
                  alt='Equipo presentando CareBites en el escenario principal de CLIHC 2026'
                />
                <figcaption>Participación en la final de la Student Design Competition en CLIHC 2026.</figcaption>
              </figure>
            </div>

            <div className='logro_galeria-interfaz'>
              <h4>Diseño de la interfaz móvil</h4>

              <div className='logro_galeria-pantallas'>
                <figure>
                  <img
                    src='/images/pantalla1.jpeg'
                    alt='Pantalla de detalle y reserva de producto en CareBites'
                  />
                  <figcaption>Detalle y reserva de producto con disponibilidad, horario y alérgenos.</figcaption>
                </figure>

                <figure>
                  <img
                    src='/images/pantalla2.jpeg'
                    alt='Pantalla de carrito de alimentos en CareBites'
                  />
                  <figcaption>Carrito con combinación de alimentos en donación y a bajo costo.</figcaption>
                </figure>

                <figure>
                  <img
                    src='/images/pantalla3.jpeg'
                    alt='Pantalla para completar orden y puntos de recolección en CareBites'
                  />
                  <figcaption>Selección de método de pago y resumen por punto de recolección.</figcaption>
                </figure>

                <figure>
                  <img
                    src='/images/pantalla4.jpeg'
                    alt='Pantalla de seguimiento de solicitud y ruta de recolección en CareBites'
                  />
                  <figcaption>Seguimiento activo de solicitud con temporizador y progreso de entrega.</figcaption>
                </figure>
              </div>
            </div>
          </div>

          {/* Autoras y asesoría */}
          <div className='logro_equipo'>
            <div className='logro_subtitulo'>
              <h3>Equipo de trabajo</h3>
            </div>

            <p>
              <strong>Autoras:</strong> Bárbara Daria Rivera-Anguiano,
              Arianna Monserratt Hurtado-Ramos y Fernanda Nataly
              Iglesias-Rincón.
            </p>

            <p>
              <strong>Asesora:</strong> Silvia Berenice Fajardo-Flores.
            </p>
          </div>

        </section>


        {/* Habilidades técnicas y profesionales */}
        <section id='habilidades' className='habilidades'>

          {/* Encabezado */}
          <div className='habilidades_encabezado'>
            <p className='habilidades_etiqueta'>HABILIDADES Y CONOCIMIENTOS</p>
            <h2>Herramientas para crear, analizar y resolver.</h2>
            <p>
              Tecnologías y herramientas que he utilizado en proyectos
              académicos, de desarrollo e investigación, y que continúo
              fortaleciendo a lo largo de mi formación profesional.
            </p>
          </div>

          {/* Habilidades técnicas */}
          <div className='habilidades_contenedor'>

            {/* Lenguajes de programación */}
            <article className='habilidad_tarjeta habilidad_principal'>
              <span className='habilidad_numero'>01 / PROGRAMACIÓN</span>
              <h3>Lenguajes de programación</h3>
              <div className='habilidad_etiquetas'>
                <span>JavaScript</span>
                <span>TypeScript</span>
                <span>Python</span>
                <span>C++</span>
                <span>Kotlin</span>
                <span>C#</span>
                <span>SQL</span>
              </div>
            </article>

            {/* Desarrollo web */}
            <article className='habilidad_tarjeta'>
              <span className='habilidad_numero'>02 / DESARROLLO</span>
              <h3>Desarrollo web</h3>
              <div className='habilidad_etiquetas'>
                <span>HTML5</span>
                <span>CSS3</span>
                <span>React</span>
                <span>Bootstrap</span>
                <span>Blazor</span>
              </div>
            </article>

            {/* Desarrollo móvil */}
            <article className='habilidad_tarjeta'>
              <span className='habilidad_numero'>03 / APLICACIONES</span>
              <h3>Desarrollo móvil</h3>
              <div className='habilidad_etiquetas'>
                <span>Android Studio</span>
                <span>Kotlin</span>
                <span>Jetpack Compose</span>
              </div>
            </article>

            {/* Frameworks y tecnologías */}
            <article className='habilidad_tarjeta'>
              <span className='habilidad_numero'>04 / TECNOLOGÍAS</span>
              <h3>Frameworks y librerías</h3>
              <div className='habilidad_etiquetas'>
                <span>.NET</span>
                <span>Entity Framework Core</span>
                <span>Retrofit</span>
                <span>Gson</span>
              </div>
            </article>

            {/* Análisis de datos */}
            <article className='habilidad_tarjeta'>
              <span className='habilidad_numero'>05 / ANÁLISIS</span>
              <h3>Análisis de datos</h3>
              <div className='habilidad_etiquetas'>
                <span>Python</span>
                <span>Pandas</span>
                <span>NumPy</span>
                <span>Matplotlib</span>
                <span>Scikit-learn</span>
                <span>Jupyter Notebook</span>
              </div>
            </article>

            {/* Herramientas de análisis y visualización */}
            <article className='habilidad_tarjeta'>
              <span className='habilidad_numero'>06 / VISUALIZACIÓN</span>
              <h3>Herramientas de análisis</h3>
              <div className='habilidad_etiquetas'>
                <span>Excel</span>
                <span>Power BI</span>
              </div>
            </article>

            {/* Bases de datos y herramientas de diseño y desarrollo */}
            <article className='habilidad_tarjeta'>
              <span className='habilidad_numero'>07 / ENTORNO DE TRABAJO</span>
              <h3>Bases de datos y herramientas</h3>
              <div className='habilidad_etiquetas'>
                <span>SQL Server</span>
                <span>Git</span>
                <span>GitHub</span>
                <span>Figma</span>
                <span>Visual Studio Code</span>
                <span>Jupyter Notebook</span>
                <span>Figma</span>
              </div>
            </article>

          </div>

          {/* Habilidades profesionales e idiomas */}
          <div className='habilidades_complementarias'>

            <div className='habilidades_profesionales'>
              <span className='habilidad_numero'>08 / FORMA DE TRABAJO</span>
              <h3>Habilidades profesionales</h3>
              <div className='habilidad_etiquetas'>
                <span>Trabajo en equipo</span>
                <span>Comunicación</span>
                <span>Resolución de problemas</span>
              </div>
            </div>

            <div className='habilidades_idiomas'>
              <span className='habilidad_numero'>09 / IDIOMAS</span>
              <h3>Idiomas</h3>
              <p>Español <span>· Nativo</span></p>
              <p>Inglés <span>· A2</span></p>
            </div>

          </div>
        </section>


        {/* Formación académica y certificaciones */}
        <section id='educacion' className='educacion'>

          {/* Encabezado */}
          <div className='educacion_encabezado'>
            <p className='educacion_etiqueta'>MI FORMACIÓN</p>

            <h2>
              Aprendizaje que construye mi camino profesional.
            </h2>

            <p>
              Mi formación en Ingeniería de Software se complementa
              con cursos y experiencias de aprendizaje que me permiten
              ampliar mis conocimientos y desarrollar nuevas habilidades.
            </p>
          </div>

          {/* Formación académica */}
          <div className='educacion_principal'>

            <div className='educacion_principal_encabezado'>
              <span className='educacion_numero'>
                01 / FORMACIÓN ACADÉMICA
              </span>

              <span className='educacion_estado'>
                En curso
              </span>
            </div>

            <div className='educacion_principal_contenido'>
              <div>
                <h3>Ingeniería de Software</h3>

                <p className='educacion_institucion'>
                  Universidad de Colima
                </p>

                <p className='educacion_facultad'>
                  Facultad de Telemática
                </p>
              </div>

              <div className='educacion_periodo'>
                <span>2023 — 2027</span>
                <p>Licenciatura</p>
              </div>
            </div>

            <div className='educacion_principal_pie'>
              <span>EGRESO PREVISTO 2027</span>
            </div>

          </div>

          {/* Formación complementaria */}
          <div className='educacion_complementaria'>

            <div className='educacion_complementaria_encabezado'>
              <span className='educacion_numero'>
                02 / FORMACIÓN COMPLEMENTARIA
              </span>

              <h3>Cursos y conocimientos en desarrollo.</h3>
            </div>

            <div className='educacion_cursos'>

              {/* Excel */}
              <article className='educacion_curso'>
                <span className='educacion_curso_numero'>01</span>

                <div className='educacion_curso_contenido'>
                  <h4>Excel intermedio-avanzado</h4>

                  <p>Santander Open Academy</p>

                  <span>Septiembre 2026</span>
                </div>
              </article>

              {/* Power BI */}
              <article className='educacion_curso'>
                <span className='educacion_curso_numero'>02</span>

                <div className='educacion_curso_contenido'>
                  <h4>Power BI + AI</h4>

                  <p>DAXUS LATAM</p>

                  <span>Abril 2026</span>
                </div>
              </article>

              {/* Tecnolochicas */}
              <article className='educacion_curso'>
                <span className='educacion_curso_numero'>03</span>

                <div className='educacion_curso_contenido'>
                  <h4>Tecnolochicas PRO Ciencia de Datos 2</h4>

                  <p>Fundación Televisa · Tecnolochicas PRO</p>

                  <span>Septiembre 2026</span>
                </div>
              </article>

            </div>

          </div>

        </section>


        
        {/* Información de contacto */}
        <section id='contacto' className='contacto'>

          {/* Encabezado */}
          <div className='contacto_encabezado'>

            <p className='contacto_etiqueta'>
              INFORMACIÓN DE CONTACTO
            </p>

            <h2>Contacto</h2>

            <p>
              Si deseas conocer más sobre mi perfil profesional,
              mis proyectos o tienes alguna oportunidad relacionada
              con mi formación, puedes contactarme a través de los
              siguientes medios.
            </p>

          </div>

          {/* Contenido principal */}
          <div className='contacto_contenedor'>

            {/* Presentación */}
            <div className='contacto_mensaje'>

              <span className='contacto_numero'>
                DISPONIBILIDAD PROFESIONAL
              </span>

              <h3>Información profesional</h3>

              <p>
                Estudiante de Ingeniería de Software interesada en
                oportunidades de prácticas profesionales y posiciones
                junior en análisis de datos y áreas relacionadas con
                el desarrollo de software.
              </p>

              <a
                href='mailto:arianna.hurtado.r@gmail.com'
                className='contacto_boton'
              >
                Enviar correo electrónico
                <span>↗</span>
              </a>

            </div>

            {/* Medios de contacto */}
            <div className='contacto_datos'>

              <div className='contacto_dato'>
                <span className='contacto_dato_etiqueta'>
                  CORREO ELECTRÓNICO
                </span>

                <a href='mailto:arianna.hurtado.r@gmail.com'>
                  arianna.hurtado.r@gmail.com
                </a>
              </div>

              <div className='contacto_dato'>
                <span className='contacto_dato_etiqueta'>
                  TELÉFONO
                </span>

                <a href='tel:+523151106744'>
                  315-110-6744
                </a>
              </div>

              <div className='contacto_dato'>
                <span className='contacto_dato_etiqueta'>
                  LINKEDIN
                </span>

                <a
                  href='https://www.linkedin.com/in/ari-hurtado'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  linkedin.com/in/ari-hurtado
                  <span>↗</span>
                </a>
              </div>

              <div className='contacto_dato'>
                <span className='contacto_dato_etiqueta'>
                  GITHUB
                </span>

                <a
                  href='https://github.com/arihurtado29'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  github.com/arihurtado29
                  <span>↗</span>
                </a>
              </div>

            </div>

          </div>

        </section>
 
      </main>

      {/* Pie de página del portafolio */}
      <Footer />

    </>
  )
}

export default App