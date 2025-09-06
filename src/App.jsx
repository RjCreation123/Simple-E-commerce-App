import React, { useEffect, useState } from "react";
import ProductGrid from "./components/productGrid/ProductGrid";
import products from "../public/products.json"
import Cart from "./components/cart/Cart";

const App = () => {

  const [productList, setProductList] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    setProductList(products)
  }, []);

  const addToCart = (product) => {
    console.log("Adding Item to cart", product.title);
    setCartCount(cartCount+1);
  }

  return (
    <div>
      <h1>Simple E-commerce App</h1>
      <Cart cartCount={cartCount}/>
      <ProductGrid products={productList} onAddToCart={addToCart}/>
    </div>
  );
};

export default App;
