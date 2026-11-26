import { useState } from "react"

/**
 * Componente de navegación principal del portafolio
 * Permite desplazarse entre la secciones y gestionar el menú despegable en dispositivos móviles.
 * 
 * @param {boolean} enDetalle - Indica si se está mostrando el detalle de un proyecto. 
 * @param {Function} onNavegarDesdeDetalle - Función para regresar al portafolio y navegar a la sección seleccionada. 
 */

function Navbar({ enDetalle = false, onNavegarDesdeDetalle}) {
    // Controla el estado de apertura y cierre del menú de navegación
    const [menuAbierto, setMenuAbierto] = useState(false)

    // Define los enlaces disponibles de la navegación principal
    const enlaces = [
        { texto: 'Inicio', destino: '#inicio' },
        { texto: 'Sobre mí', destino: '#sobre_mi' },
        { texto: 'Proyectos', destino: '#proyectos' },
        { texto: 'Habilidades', destino: '#habilidades' },
        { texto: 'Educación', destino: '#educacion' },
        { texto: 'Contacto', destino: '#contacto' },
    ]

    // Cierra el menú desplegable
    const cerrarMenu = () => {
        setMenuAbierto(false)
    }


    // Gestiona la navegación de los enlaces de la barra principal
    const manejarNavegacion = (e, destino) => {
        // Cierra el menú después de seleccionar una opción
        cerrarMenu()

        // Si estamos en la vista de detalle de un proyecto, delega la navegación al componente primcipal
        if (enDetalle && onNavegarDesdeDetalle) {
            e.preventDefault()
            onNavegarDesdeDetalle(destino)
        }
    }

    return (
        <nav className="navbar" aria-label="Navegación principal">
            {/* Enlace de identidad que permite regresar al inicio del protafolio */}
            <a 
                className="navbar_marca"
                href="#inicio"
                aria-label="Ir al inicio"
                onClick={(e) => manejarNavegacion(e, '#inicio')}
            >
                <span className="navbar_monograma" aria-hidden="true">
                    AH
                </span>

                <span className="navbar_nombre">
                    Arianna Hurtado Ramos
                </span>
            </a>

            {/* Botón que controla la apertura y el cierre del menú en dispositivos móviles */}
            <button
                className="navbar_boton"
                type="button"
                aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={menuAbierto}
                aria-controls="menu-principal"
                onClick={() => setMenuAbierto(!menuAbierto)}
            >
                <i
                    className={`bi ${menuAbierto ? 'bi-x-lg' : 'bi-list'}`}
                    aria-hidden="true"
                />
            </button>

            {/* Lista de enlaces generada a partir del arreglo de navegación */}
            <ul
                id="menu-principal"
                className={`navbar_enlaces ${menuAbierto ? 'navbar_enlaces-abiertos' : ''}`}
            >
                {enlaces.map((enlace) => (
                    <li key={enlace.destino}>
                        <a 
                            href={enlace.destino}
                            onClick={(e) => manejarNavegacion(e, enlace.destino)}>
                            {enlace.texto}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navbar