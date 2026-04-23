import React from "react";
import "./FoodDisplay.css";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {food_list.map((food_item, index) => {
          if (category !== "All" && food_item.category !== category) {
            return null;
          }
          return (
            <FoodItem
              key={food_item._id || index}
              id={food_item._id || index}
              name={food_item.name}
              description={food_item.description}
              price={food_item.price}
              image={food_item.image}
            />
          );
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
