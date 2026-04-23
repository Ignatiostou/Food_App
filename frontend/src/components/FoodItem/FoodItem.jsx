import React from "react";
import "./FoodItem.css";
import { assets } from "../../assets/assets";
import { useContext} from "react";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {

  
  const { cartItems, addToCart, removefromCart, setCartItems,url } = useContext(StoreContext);

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img src={url+"/images/"+image} alt={name} className="food-item-img" />
        {!cartItems[id] ? (
          <img
            src={assets.add_icon_white}
            alt="Add"
            className="food-item-add-icon"
            onClick={() => addToCart(id)}
          />
        ) : (
          <div className="food-item-quantity-control">
            <img
              src={assets.remove_icon_red}
              alt="Remove"
              onClick={() => removefromCart(id)}
            />
            <p>{cartItems[id]}</p>
            <img
              src={assets.add_icon_green}
              alt="Add"
              onClick={() => addToCart(id)}
            />
          </div>
        )}
      </div>
      <div className="food-item-details">
        <div className="food-item-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="Rating" />
        </div>
        <p className="food-item-description">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
