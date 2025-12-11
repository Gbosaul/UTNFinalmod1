import React from 'react'
import Formulario from '../components/Form'



function Contacto() {

  
  return (
    <>
          <div id='contacto' className="form-wrapper">
    
            <Formulario />
        
        <div className="form-about">
            <h2>CONTACTAME</h2>
        <div className="f-social">
        <h3>Redes Sociales</h3>
        <ul>
          <li>
            <a href="https://www.behance.net/gbosaul"><img src="/assets/icon-behance-w.svg" alt="" /></a>
          </li>
          <li>
            <a href=""><img src="/assets/icon-ig-w.svg" alt="" /></a>
          </li>
          <li>
            <a href=""><img src="/assets/icon-Linkedin-w.svg" alt="" /></a>
          </li>
        </ul>
      </div>
        </div>
    </div>
    </>
  )
}

export default Contacto