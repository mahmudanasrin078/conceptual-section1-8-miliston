import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet, useNavigation } from "react-router";
import LoadingSpinner from "../Components/LoadingSpinner";
import { CartContext } from "../Providers/CartContext";
///context api


const RootLayout = () => {
  //context api
  const [cart, setCart] = useState([]);

  // -------------------------
  const navigation = useNavigation();

  console.log(navigation.state);

  return (
    <CartContext.Provider value={{cart, setCart}}>
      <Navbar></Navbar>
      {navigation?.state === "loading" ? (
        <LoadingSpinner></LoadingSpinner>
      ) : (
        <main className=" bg-amber-200 min-h-[calc(100vh-285px)]">
          <p>parent</p>
          <Outlet />
        </main>
      )}

      <Footer></Footer>
    </CartContext.Provider>
  );
};

export default RootLayout;
