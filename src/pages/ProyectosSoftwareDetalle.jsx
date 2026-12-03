
import React, { useEffect, useState } from "react";

/**
 * Componente encargado de mostrar el detalle de los proyectos de Ingeniería de Software.
 *
 * @param {Object} proyecto - Información del proyecto seleccionado.
 * @param {Function} onVolver - Función para regresar a los proyectos.
 */

export function ProyectosSoftwareDetalle({ proyecto, onVolver }) {

    // Guarda la imagen activa de cada galería.
    const [imagenesActivas, setImagenesActivas] = useState({});

    // Desplaza la página al inicio cuando cambia el proyecto.
    useEffect(() => {
        window.scrollTo(0, 0);
        setImagenesActivas({});
    }, [proyecto]);

    // Evita mostrar el componente si no hay información.
    if (!proyecto) return null;

    // Avanza o retrocede entre las imágenes de una galería.
    const cambiarImagen = (indiceGaleria, totalImagenes, direccion) => {
        setImagenesActivas((estadoActual) => {
            const imagenActual = estadoActual[indiceGaleria] || 0;

            const nuevaImagen =
                (imagenActual + direccion + totalImagenes) % totalImagenes;

            return {
                ...estadoActual,
                [indiceGaleria]: nuevaImagen
            };
        });
    };

    return (
        <section className="detalle_software">
            <div className="detalle_software_contenedor">

                {/* Botón para regresar a los proyectos */}
                <button
                    type="button"
                    className="detalle_software_volver"
                    onClick={onVolver}
                >
                    <i className="bi bi-arrow-left" aria-hidden="true"></i>
                    <span>Volver a proyectos</span>
                </button>

                {/* Encabezado principal del proyecto */}
                <header className="detalle_software_hero">

                    <div className="detalle_software_hero_texto">

                        <span className="detalle_software_numero">
                            {proyecto.numero}
                        </span>

                        <span className="detalle_software_categoria">
                            {proyecto.categoria}
                        </span>

                        <h1>{proyecto.titulo}</h1>

                        {/* Descripción general */}
                        <div className="detalle_software_descripcion">
                            <p>{proyecto.descripcion}</p>
                        </div>

                    </div>

                    {/* Imagen de portada */}
                    {proyecto.imagenPortada && (
                        <div className="detalle_software_hero_imagen">
                            <img
                                src={proyecto.imagenPortada}
                                alt={`Portada de ${proyecto.titulo}`}
                            />
                        </div>
                    )}

                </header>

                
                {/* Galerías del proyecto */}
                {proyecto.galerias?.length > 0 && (
                    <section className="detalle_software_galerias">
                        {proyecto.galerias.map((galeria, indiceGaleria) => {
                            
                            const totalImagenes = galeria.imagenes?.length || 0;
                            const imagenActiva = imagenesActivas[indiceGaleria] || 0;
                            
                            if (totalImagenes === 0) return null;
                            const imagen = galeria.imagenes[imagenActiva];
                            
                            return (
                                <article
                                    className={`detalle_software_galeria detalle_software_galeria_${galeria.tipo}`}
                                    key={`${galeria.titulo}-${indiceGaleria}`}
                                >
                                    
                                    <h2>{galeria.titulo}</h2>
                                    
                                    <p className="detalle_software_galeria_descripcion">
                                        {galeria.descripcion}
                                    </p>
                                    
                                    <div className={`detalle_software_marco detalle_software_marco_${galeria.tipo}`}>
                                        {galeria.tipo === "desktop" && (
                                            
                                            <div className="detalle_software_monitor">
                                                <div className="detalle_software_monitor_pantalla">
                                                    <img
                                                        src={imagen.src}
                                                        alt={imagen.titulo}
                                                    />
                                                </div>
                                                <div className="detalle_software_monitor_base"></div>
                                            </div>
                                        )}
                                    
                                        {galeria.tipo === "mobile" && (
                                            <div className="detalle_software_telefono">
                                                <div className="detalle_software_telefono_pantalla">
                                                    <img
                                                        src={imagen.src}
                                                        alt={imagen.titulo}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="detalle_software_imagen_info">
                                        <h3>{imagen.titulo}</h3>
                                        <p>{imagen.descripcion}</p>
                                    </div>

                                    <div className="detalle_software_controles">
                                        <button
                                            type="button"
                                            className="detalle_software_flecha"
                                            onClick={() =>
                                                cambiarImagen(indiceGaleria, totalImagenes, -1)
                                            }
                                            aria-label="Imagen anterior"
                                        >
                                            <i className="bi bi-arrow-left" aria-hidden="true"></i>
                                        </button>

                                        <span className="detalle_software_indicador">
                                            {String(imagenActiva + 1).padStart(2, "0")}
                                            {" / "}
                                            {String(totalImagenes).padStart(2, "0")}
                                        </span>

                                        <button
                                            type="button"
                                            className="detalle_software_flecha"
                                            onClick={() =>
                                                cambiarImagen(indiceGaleria, totalImagenes, 1)
                                            }
                                            aria-label="Imagen siguiente"
                                        >
                                            <i className="bi bi-arrow-right" aria-hidden="true"></i>
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </section>
                )}


                {/* Tecnologías y herramientas */}
                {(proyecto.tecnologias?.length > 0 ||
                  proyecto.herramientas?.length > 0) && (
                    <section className="detalle_software_recursos">

                        <div className="detalle_software_recursos_encabezado">
                            <span>RECURSOS DEL PROYECTO</span>
                            <h2>Tecnologías y herramientas</h2>
                            <p>
                                Recursos utilizados durante el diseño y desarrollo
                                de este proyecto.
                            </p>
                        </div>

                        <div className="detalle_software_recursos_lista">

                            {proyecto.tecnologias?.length > 0 && (
                                <article className="detalle_software_recurso">
                                    <h3>Tecnologías</h3>

                                    <div className="detalle_software_recurso_items">
                                        {proyecto.tecnologias.map((tecnologia) => (
                                            <span key={tecnologia}>
                                                {tecnologia}
                                            </span>
                                        ))}
                                    </div>
                                </article>
                            )}

                            {proyecto.herramientas?.length > 0 && (
                                <article className="detalle_software_recurso">
                                    <h3>Herramientas</h3>

                                    <div className="detalle_software_recurso_items">
                                        {proyecto.herramientas.map((herramienta) => (
                                            <span key={herramienta}>
                                                {herramienta}
                                            </span>
                                        ))}
                                    </div>
                                </article>
                            )}

                        </div>
                    </section>
                )}

                {/* Aspectos de accesibilidad */}
                {proyecto.accesibilidad && (
                    <section className="detalle_software_accesibilidad">

                        <div className="detalle_software_accesibilidad_encabezado">
                            <span>REVISIÓN DE ACCESIBILIDAD</span>
                            <h2>Aspectos de accesibilidad</h2>
                            <p>
                                Criterios revisados durante la evaluación de accesibilidad del sitio web.
                            </p>
                        </div>

                        <div className="detalle_software_accesibilidad_resumen">

                            <div>
                                <span>Estándar de referencia</span>
                                <strong>{proyecto.accesibilidad.estandar}</strong>
                            </div>

                            <div>
                                <span>Resultado obtenido</span>
                                <strong>{proyecto.accesibilidad.resultado}</strong>
                            </div>

                            <div>
                                <span>Herramienta de evaluación</span>
                                <strong>{proyecto.accesibilidad.herramienta}</strong>
                            </div>

                        </div>

                        <ul className="detalle_software_accesibilidad_lista">
                            {proyecto.accesibilidad.aspectos.map((aspecto, indice) => (
                                <li key={indice}>
                                    <i className="bi bi-check2" aria-hidden="true"></i>
                                    <span>{aspecto}</span>
                                </li>
                            ))}
                        </ul>

                    </section>
                )}



                {/* Enlaces del proyecto */}
                {(proyecto.enlaces?.sitioWeb || proyecto.enlaces?.github) && (
                    <section className="detalle_software_enlaces">

                        <h2>Consultar proyecto</h2>

                        <div className="detalle_software_enlaces_lista">

                            {proyecto.enlaces.sitioWeb && (
                                <a
                                    href={proyecto.enlaces.sitioWeb}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <i className="bi bi-globe" aria-hidden="true"></i>
                                    Visitar sitio web
                                    <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                                </a>
                            )}
                            
                            {proyecto.enlaces.github && (
                                <a
                                    href={proyecto.enlaces.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <i className="bi bi-github" aria-hidden="true"></i>
                                    Ver repositorio en GitHub
                                    <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                                </a>
                            )}
                        </div>
                    </section>
                )}

            </div>
        </section>
    );
}
