import React from "react";

const ProductCard = ({ product, onAddToCart }) => {
  const handleViewDetails = () => {
    console.log("View Details", product.title);
  };

  const handleAddToCart = () => {
    console.log("Added to cart", product.title);
    onAddToCart(product);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.title}</h3>
        <p className="product-price">₹ {product.price}</p>
        <p className="product-rating">
          ⭐ {product.rating.rate} ({product.rating.count} reviews)
        </p>
        <div className="product-actions">
          <button className="btn-details" onClick={handleViewDetails}>
            View Details
          </button>
          <button className="btn-cart" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
