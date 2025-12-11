import { NavLink } from "react-router-dom"

function Header() {
    return(  
          <header>
        <nav className="flex-container">
        <NavLink className="nav-link" to="/fotografia">Fotografía</ NavLink>
        <NavLink className="nav-logo" to="/"><img src="/assets/logo-gbosaul.png" alt=""/></ NavLink>
        <NavLink className="nav-link" to="/contacto">Contacto</ NavLink>
      </nav>
    </header>
    )
}

export default Header