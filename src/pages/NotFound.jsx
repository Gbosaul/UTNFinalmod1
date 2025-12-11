import { NavLink } from "react-router-dom";

export const NotFound = () => {
    return (
        <div className="error-page" >
            <h2>Página no Encontrada</h2>
            <NavLink className="button-1" to="/" > Volver al Home </ NavLink>
        </div>
    );
};