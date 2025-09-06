import React, { useEffect, useState } from "react";
import ProductGrid from "./components/productGrid/ProductGrid";
import products from "../public/products.json"

const App = () => {

  const [productList, setProductList] = useState([]);

  useEffect(() => {
    setProductList(products)
  }, []);

  return (
    <div>
      <h1>Simple E-commerce App</h1>
      <ProductGrid products={productList}/>
    </div>
  );
};

export default App;
