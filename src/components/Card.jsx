import React from 'react'
import { Link } from 'react-router-dom'


function Card({ link, imagen, titulo, descripcion, clase }) {
  return (
    
      
      <div className={`card ${clase}`}>
        
        
        <Link to={link}>
          
          <div className="side-1">
            <img
              className="portada"
              src={imagen}
              alt={titulo} 
            />
          </div>

          <div className="side-2">
            <h3>{titulo}</h3>
            <p>{descripcion}</p>
          </div>

        </Link>
      </div>
    
  )
}

export default Card