import './App.css'
import Navbar from './components/Navbar'
import { useEffect, useState } from 'react'
import { proyectosData } from './data/proyectosData'
import { ProyectoDetalle } from './pages/ProyectoDetalle'
import { proyectosSoftwareData } from './data/proyectosSoftwareData'
import { ProyectosSoftwareDetalle } from './pages/ProyectosSoftwareDetalle'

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

  // Abre el detalle de un proyecto y actualiza la URL del navegador.
  // El identificador del proyecto se guarda como parámetro para permitir recuperar la vista cuando se recargue la aplicación
  const abrirProyecto = (idProyecto) => {
    const nuevaURL = new URL(window.location.href)

    nuevaURL.searchParams.set('proyecto', idProyecto)

    // Registra la navegación en el historial del navegador
    window.history.pushState({}, '', nuevaURL)

    // Actualiza el estado para mostrar el detalle seleccionado
    setProyectoActivo(idProyecto)
  }

  // Cierra el detalle del proyecto y regresa a la vista principal. también elimina el parámetro del proyecto de la URL
  const cerrarProyecto = () => {
    const nuevaURL = new URL(window.location.href)

    nuevaURL.searchParams.delete('proyecto')
    // Registra el regreso a la página principal en el historial
    window.history.pushState({}, '', nuevaURL)
    // Restablece el estado para mostrar el portafolio completo
    setProyectoActivo(null)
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

        {/* Logro destacado en Interacción Humano-Computadora */}
        <section id='logro'>
          {/*Logro destacado de Interacción Humano-Computadora */}
        </section>

        {/* Habilidades técnicas y profesionales */}
        <section id='habilidades'>
          {/* Habilidades*/}
        </section>

        {/* Formación académica y certificaciones */}
        <section id='educacion'>
          {/* Educación y certificaciones*/}
        </section>

        {/* Información de contacto */}
        <section id='contacto'>
          {/* Información de contacto*/}
        </section> 
      </main>

      {/* Pie de página del portafolio */}
      <footer>
        {/* Pie de página*/}
      </footer>
    </>
  )
}

export default App