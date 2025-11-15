import { createBrowserRouter } from "react-router";
import Login from "../pages/Login";
import NotFound from "../pages/404";

const router= createBrowserRouter([
    {
        path:"/login",
        Component:Login
    },
    {
        path:"*",
        Component:NotFound
    }

])

export default router