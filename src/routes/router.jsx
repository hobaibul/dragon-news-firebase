import { createBrowserRouter } from "react-router";
import HomeLayouts from "../layouts/HomeLayouts";
import Home from "../layouts/Pages/Home";
import CategoryNews from "../layouts/Pages/CategoryNews";

const router = createBrowserRouter(
    [
        {
            path: '/',
            Component: HomeLayouts,

            children: [
                {
                    path: '/',
                    element: <Home></Home>
                },
                {
                    path: '/category/:id',
                    element: <CategoryNews></CategoryNews>,
                    loader: () => fetch("/public/news.json"),
                },

            ]
        },
        {
            path: '/auth',
            element: <h1>Athentication  page</h1>
        },
        {
            path: '/news',
            element: <h1>News page</h1>
        },
        {
            path: '/*',
            element: <h1>Error 404</h1>
        }

    ]
)

export default router;