// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { useLoaderData, useParams } from "react-router";

import { use, useContext, useState } from "react";
import { useLocation } from "react-router";
import { CartContext } from "../Providers/CartContext";


const PlantDetails = () => {
  //-----total tai old model vabe kaj kora--------------

  //   const { id } = useParams();

  //   console.log(id);

  //   //url theke data ber korar  process 1no old model

  //   const [plant, setPlant] = useState({});

  //   useEffect(() => {
  //     // fetch(` https://openapi.programming-hero.com/api/plant/${id}`)
  //     //   .then((res) => res.json())
  //     //   // .then((data) => console.log(data?.plants));
  //     //   .then((data) => setPlant(data?.plants));

  //     //us9e axios for data fetch ing old model-------

  //     axios(` https://openapi.programming-hero.com/api/plant/${id}`)
  //       // .then(
  //       //   (data) => console.log(data?.data.plants)
  //       // );

  //       .then((data) => setPlant(data?.data.plants));
  //   }, [id]);

  //--------------------------------------------

  //---modern way-----useLocation()----------
  // const [cart, setCart] = useState([]);

  //context api----
  // const contextValue=useContext(CartContext)
  // console.log(contextValue)
  const { cart, setCart } = useContext(CartContext);
  

  //----------
  //---modern way-----useLocation()----------

  const location = useLocation();
  console.log(location?.state);
  const { name, image, category, price, description } = location?.state || {};

  //---modern way----- useLoaderData()----------

  //const { data } = useLoaderData();

  // console.log(useLoaderData);

  // const { name, image, category, price, description } = data.plants;
  return (
    <div className="card bg-base-100 max-w-5xl shadow-sm">
      <figure className="h-48 overflow-hidden">
        <img className="w-full h-full object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>{description}</p>
        <p>{category}</p>
        <p>Price: {price}tk </p>
        <div className="card-actions justify-end">
          <button
            onClick={() => setCart((prv) => [...prv, location?.state])}
            className="btn btn-primary"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantDetails;
