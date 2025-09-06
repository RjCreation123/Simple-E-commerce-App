import React from "react";
import ProductCard from "../productCard/ProductCard";

const ProductGrid = ({ products }) => {

  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <div className="product-grid-container">
      {categories.map((category) => (
        <div key={category} className="category-section">
          <h2 className="category-title">{category.toUpperCase()}</h2>
          <div className="products-grid">
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
