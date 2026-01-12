import axios from "axios";
import React, {useEffect, useState } from "react";

const App = () => {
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
 return (
  <div>
    <h1 className="text-center text-4xl font-bold py-10 text-green-700 uppercase">
      Products list from api
    </h1>

    <div className="grid xl:grid-cols-4  lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-3 flex-wrap w-[85%] m-auto">
      {products.map((p) => (
        <div className="h-80  bg-gray-200 p-2 shadow-lg rounded-lg">
          <img
            className="w-full h-2/4 object-cover rounded-md"
            src={p["image"]}
            alt=""
          />

          <div className="bg-gray-200 h-2/4">
            <spa className="flex justify-between py-2 px-1.5">
              <h3 className="text-xl line-clamp-1">
                {p["title"]}
              </h3>
              <h2 className="text-xl font-bold">
                ${p["price"]}.00
              </h2>
            </spa>

            <p className="text-xl line-clamp-1">
              {p["description"]}
            </p>

            <div className="flex justify-around mt-6">
              <button className="px-4 py-2.5 font-bold text-gray-600 rounded-sm bg-transparent border border-green-600 cursor-pointer hover:scale-100 transition-all hover:shadow">
                Buy Now
              </button>

              <button className="px-3 py-2.5 font-bold text-red-600 rounded-sm bg-transparent border border-red-600 cursor-pointer hover:scale-100 transition-all hover:shadow">
                Add to card
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

};

export default App;
