
import React from 'react';
import './Footer.css';

function Footer({ enDetalle = false, onNavegarDesdeDetalle }) {

  // Gestiona el regreso al inicio desde el monograma AH.
  const manejarRegresoInicio = (e) => {
    if (enDetalle && onNavegarDesdeDetalle) {
      e.preventDefault();
      onNavegarDesdeDetalle('#inicio');
    }
  };

  return (
    <footer className='footer'>
      <div className='footer_contenedor'>

        <div className='footer_identidad'>
          <a
            href='#inicio'
            className='footer_marca'
            onClick={manejarRegresoInicio}
          >
            AH.
          </a>

          <p>Arianna Monserratt Hurtado Ramos</p>
          <span>Estudiante de Ingeniería de Software</span>
        </div>

        <div className='footer_navegacion'>
          <span className='footer_titulo'>NAVEGACIÓN</span>
          <a href='/#inicio'>Inicio</a>
          <a href='/#sobre_mi'>Sobre mí</a>
          <a href='/#proyectos'>Proyectos</a>
          <a href='/#habilidades'>Habilidades</a>
          <a href='/#educacion'>Formación</a>
          <a href='/#contacto'>Contacto</a>
        </div>

        <div className='footer_perfiles'>
          <span className='footer_titulo'>PERFILES PROFESIONALES</span>

          <a
            href='https://www.linkedin.com/in/ari-hurtado'
            target='_blank'
            rel='noopener noreferrer'
          >
            LinkedIn ↗
          </a>

          <a
            href='https://github.com/arihurtado29'
            target='_blank'
            rel='noopener noreferrer'
          >
            GitHub ↗
          </a>
        </div>

      </div>

      <div className='footer_pie'>
        <p>© {new Date().getFullYear()} Arianna Monserratt Hurtado Ramos</p>
      </div>
    </footer>
  );
}

export default Footer;
