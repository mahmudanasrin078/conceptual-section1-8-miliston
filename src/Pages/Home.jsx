// import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import PlantCard from "../Components/PlantCard";

const Home = () => {
  // url theke data ber korar  process 1no
  //   const [plants, setPlants] = useState([]);
  //   useEffect(() => {
  //     fetch("https://openapi.programming-hero.com/api/plants")
  //       .then((res) => res.json())
  //       //   .then((data) => console.log(data?.plants));
  //       .then((data) => setPlants(data?.plants));
  //   }, []);

  const {plants} = useLoaderData();
  console.log(plants);
  return (
    <div>
      <p>Plant Card</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-9 py-8">
        {plants.map((plant) => (
          <PlantCard key={plant?.id} plant={plant}></PlantCard>
        ))}
      </div>
    </div>
  );
};

export default Home;
