import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import Fotografia from "./pages/Fotografia";
import Contacto from "./pages/Contacto";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "fotografia",
                element: <Fotografia />
            },
            {
                path: "contacto",
                element: <Contacto />
            },
            {
                path: "*",
                element: <NotFound />
            }
        ]
    }

])
