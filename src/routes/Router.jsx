import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import About from "../pages/About";
import Career from "../pages/Career";
import SingUp from "../pages/SingUp";
import Login from "../pages/Login";
import CategoryNews from "../pages/CategoryNews";
import Home from "../pages/Home";

const router = createBrowserRouter([
  {
    path: '/',
    Component: HomeLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "category/:id",
        loader: () => fetch('/news.json'),
        hydrateFallbackElement: <h2>Loading...</h2>,
        Component: CategoryNews
      }
    ]
  },
  {
    path: 'about',
    Component: About
  },
  {
    path: 'career',
    Component: Career
  },
  {
    path: 'singup',
    Component: SingUp
  },
  {
    path: 'login',
    Component: Login
  }
])

export default router;