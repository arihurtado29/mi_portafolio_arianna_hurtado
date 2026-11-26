import React, {useEffect} from "react";

/**
 * Componente encargado de mostrar la vista de detalle de un proyecto.
 * Renderiza dinámicamente la información disponible, como la ficha técnica, tecnologías. contexto, metodología, resultados, gráficas, hallazgos y enlace al repositorio.

 * @param {Object} proyecto - Objeto con la información del proyecto seleccionado.
 * @param {Function} onVolver - Función para regresar a la vista principal del portafolio.
*/


export function ProyectoDetalle({ proyecto, onVolver }) {
    // Desplaza la página al inicio cada vez que cambia el proyecto seleccionado
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [proyecto]);

    // Evita renderizar el componente cuando no se proporciona información del proyecto
    if (!proyecto) return null;

    return (
        <section className="detalle_proyecto">
            <div className="detalle_contenedor">

                {/* Botón para regresar a la vista principal del portafolio */}
                <button type="button" className="detalle_volver" onClick={onVolver}>
                    <i className="bi bi-arrow-left" aria-hidden="true"></i>
                    <span>Volver a proyectos</span>
                </button>

                {/* Encabezado principal con el número, título, descripción e imagen de portada */}
                <header className="detalle_hero">
                    <div className="detalle_hero_texto">
                        <div className="proyecto_numero">{proyecto.numero}</div>
                        <h1 className="detalle_titulo">{proyecto.titulo}</h1>
                        {proyecto.subtitulo && (
                            <p className="detalle_subtitulo">{proyecto.subtitulo}</p>
                        )}
                    </div>
                    
                    {/* Muestra la imagen de portada  únicamente si está disponible */}
                    {proyecto.imagenPortada && (
                        <div className="detalle_hero_imagen">
                            <img src={proyecto.imagenPortada} alt={"Imagen de portada: ${proyecto.titulo}"} />
                        </div>
                    )}
                </header>

                {/* Ficha técnica con los datos generales del proyecto */}
                {proyecto.ficha?.length > 0 && (
                    <div className="detalle_ficha">
                        {proyecto.ficha.map((item, idx) => (
                           <div key={idx} className="detalle_ficha_item">
                                <span className="detalle_ficha_icono" aria-hidden='true'>
                                    <i className={`bi ${item.icono}`}></i>
                                </span>

                                 <div>
                                    <span className="detalle_ficha_etiqueta">{item.etiqueta}</span>
                                    <strong className="detalle_ficha_valor">{item.valor}</strong>
                                </div>
                            </div>
                        ))}
                    </div>    
                )}

                {/* Lista de tecnologías, herramientas y modelos utilizad0s*/}
                {proyecto.tecnologias?.length > 0 && (
                    <div className="detalle_tecnologias">
                        <span className="detalle_tecnologia_titulo">Tecnologías y herramientas</span>
                        <div className="detalle_tecnologias_lista">
                            {proyecto.tecnologias.map((tech, idx) => (
                                <span key={idx}>{tech}</span>
                            ))}
                        </div>
                    </div>
                )}
                

                {/* Seción de contexto y metodología del proyecto */}
                {(proyecto.contexto || proyecto.metodologia?.length > 0) && (
                    <div className="detalle_dos_columnas">

                        {/* Presenta el contexto del problema y los objetivos del proyecto */}
                        {proyecto.contexto && (
                            <div className="detalle_columna">
                                <span className="detalle_linea_acento"></span>
                                
                                <h2>Contexto y objetivos</h2>
                                <p className="detalle_texto">{proyecto.contexto}</p>
                            </div>
                        )}
                            
                        {/* Presenta las etapas y actividades del procedimiento metodológicp */}
                        {proyecto.metodologia?.length > 0 && (
                            <div className="detalle_columna">
                                <span className="detalle_linea_acento"></span>
                                
                                <h2>Metodología</h2>
                                <div className="detalle_pasos_lista">
                                    {proyecto.metodologia.map((paso, idx) => (
                                        <div key={idx} className="detalle_paso_item">
                                            <span className="detalle_paso_numero">{idx + 1}</span>
                                            
                                            <div>
                                                <h3>{paso.titulo}</h3>
                                                <p>{paso.descripcion}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div> 
                        )}
                    </div>
                )}

                {/* Tabla con los resultados comparativos del proyecto */}
                {proyecto.tablaResultados && (
                    <div className="detalle_bloque">
                        <span className="detalle_linea_acento"></span>
                        <h2>{proyecto.tablaResultados.titulo}</h2>
                        <div className="detalle_tabla_scroll">
                            <table className="detalle_tabla">
                                <thead>
                                    <tr>
                                        {proyecto.tablaResultados.columnas.map((col, idx) => (
                                            <th key={idx}>{col}</th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {proyecto.tablaResultados.filas.map((fila, rIdx) => (
                                        <tr key={rIdx}>
                                            {fila.map((celda, cIdx) => (
                                                <td key={cIdx}>{celda}</td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Muestra una aclaración adicional cuando está disponible */}
                        {proyecto.tablaResultados.nota && (
                            <p className="detalle_tabla_nota">{proyecto.tablaResultados.nota}</p>
                        )}
                    </div>
                )}

                {/* Galería de gráficas con sus títulos e interpretaciones*/}
                {proyecto.imagenes?.length > 0 && (
                    <div className="detalle_bloque">
                        <span className="detalle_linea_acento"></span>
                        <h2>Gráficas y análisis</h2>
                        <div className="detalle_galeria_grid">
                            {proyecto.imagenes.map((img, idx) => (
                                <figure key={idx} className="detalle_tarjeta_grafica">
                                    {img.titulo && <h3>{img.titulo}</h3>}
                                    <div className="detalle_grafica_marco">
                                        <img src={img.src} alt={img.pie} />
                                    </div>
        
                                    <figcaption>{img.pie}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                )}

                {/* Sección final con los hallazgos y el acceso al repositorio */}
                {(proyecto.hallazgos?.length > 0 || proyecto.github) && (
                    <div className="detalle_cierre">

                        {/* Lista de principales de hallazgos y conclusiones del proyecto */}
                        {proyecto.hallazgos?.length > 0 && (
                            <div className="detalle_conclusiones">
                                <span className="detalle_linea_acento"></span>
                                <h2>Hallazgos y conclusiones</h2>

                                <ul className="detalle_lista_checks">
                                    {proyecto.hallazgos.map((punto, idx) => (
                                        <li key={idx}>
                                            <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
                                            <span>{punto}</span>
                                        </li>
                                    ))}
                                </ul>
                         </div>
                        )}

                        {/* Enlace externo al repositorio del proyecto en Github */}
                        {proyecto.github && (
                            <a
                                className="detalle_boton_hithub"
                                href={proyecto.github}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="bi bi-github" aria-hidden="true"></i>
                                <span>Ver en GitHub ↗</span>
                            </a>
                        )}

                    </div>
                )}
            </div>
        </section>
    );
}