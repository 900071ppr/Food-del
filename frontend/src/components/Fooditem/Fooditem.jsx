import React, { useContext } from "react";
import "./fooditem.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/Storecontext";

const Fooditem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart, url } =
    useContext(StoreContext);
  const quantity = cartItems?.[id] || 0;

  const handleImageError = (e) => {
    e.target.src = assets.default_food_image || assets.error_image || "";
  };

  return (
    <div className="food-item">
      {/* Image Section */}
      <div className="food-item-img-container">
        <img
          className="food-item-image"
          src={`${url}/images/${image}`}
          alt={name}
          onError={handleImageError}
        />

        {/* Add/Remove Button or Counter */}
        {quantity === 0 ? (
          <img
            className="add icon-button"
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="Add to cart"
            role="button"
            title="Add to cart"
          />
        ) : (
          <div className="food-item-counter">
            <img
              className="icon-button"
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt="Remove one"
              title="Remove one"
            />
            <p className="quantity">{quantity}</p>
            <img
              className="icon-button"
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt="Add one more"
              title="Add one more"
            />
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p className="food-item-name">{name}</p>
          <img
            src={assets.rating_starts}
            alt="Rating stars"
            className="rating-stars"
          />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default Fooditem;
