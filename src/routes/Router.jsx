import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import About from "../pages/About";
import Career from "../pages/Career";
import SingUp from "../pages/SingUp";
import Login from "../pages/Login";

const router = createBrowserRouter([
  {
    path: '/',
    Component: HomeLayout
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