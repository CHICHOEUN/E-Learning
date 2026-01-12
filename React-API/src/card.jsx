import axios from "axios";
import React, {useEffect, useState } from "react";

const card = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    // using axios to fetch data instead of fetch API
    // fetch("https://fakestoreapi.com/products")
    //   .then((res) => res.json())
    //   .then((data) => setProducts(data));

    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);
  console.log(products);
  
  return (
    <div>
      <div className="flex gap-3">
        <div className=" h-80 w-[250px]  p-2 shadow-lg rounded-lg">
          <img
            className="w-full h-2/4 object-fit-cover rounded-md"
            src={products["image"] }
            alt=""
          />
          <div className=" h-2/4">
            <span className="flex justify-between py-2 px-1.5">
              <h3 className="text-2xl">Shoes</h3>
              <p className="text-2xl font-bold">$299</p>
            </span>
            <p className="px-1.5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              quod.
            </p>
            <div className="flex justify-around mt-4">
              <button className="bg-blue-500 text-white px-4 py-2.5 rounded font-bold cursor-pointer hover:bg-blue-600 scale-105">
                buy now
              </button>
              <button className="bg-green-500 text-white px-4 py-2 rounded font-bold cursor-pointer hover:bg-green-600 scale-105">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default card;
