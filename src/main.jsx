import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "./Layout/RootLayout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import PlantDetails from "./Components/PlantDetails";
import axios from "axios";
import LoadingSpinner from "./Components/LoadingSpinner";
import Cart from "./Pages/Cart";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    hydrateFallbackElement:<LoadingSpinner></LoadingSpinner>,
    children: [
      {
        index: true,
        element: <Home></Home>,
        loader:()=>fetch('https://openapi.programming-hero.com/api/plants')
      },

     {
        path: '/',
        element: <Home></Home>,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/plant-details/:id",
        element: <PlantDetails/>,  
        loader:  ({params})=>axios(`https://openapi.programming-hero.com/api/plant/${params.id}`)
      },
       {
        path: "/cart",
        element: <Cart />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>
);
