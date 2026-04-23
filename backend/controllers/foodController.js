import FoodModel from "../models/FoodModel.js";
import fs from 'fs';

// Create a new food item

export const createFoodItem = async (req, res) => {

    if (!req.file) {
        return res.status(400).json({ message: "Image file is required" });
    }

    let image_filename = `${req.file.filename}`;

    const food = new FoodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        image: image_filename,
        category: req.body.category,
    });

    try {
        await food.save();
        res.status(201).json(food);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
  }

  //Show all food items

export const getFoodItems = async (req, res) => {
    try {
        const foodItems = await FoodModel.find();
        console.log("Food items found:", foodItems.length);
        res.status(200).json(foodItems);
    }
    catch (error) {
        console.error("Error in getFoodItems:", error);
        res.status(500).json({ message: error.message });
    }
}

//Delete

export const deleteFoodItem = async (req, res) => {
    try {
        const foodId = req.params.id;

        const foodItem = await FoodModel.findByIdAndDelete(foodId);

        if (!foodItem) {
            return res.status(404).json({ message: "Food item not found" });
        }

        // Delete the image file if it exists
        const imagePath = `uploads/${foodItem.image}`;
        fs.access(imagePath, fs.constants.F_OK, (err) => {
            if (!err) {
                fs.unlink(imagePath, (unlinkErr) => {
                    if (unlinkErr) console.error("Error deleting image:", unlinkErr);
                });
            }
        });

        return res.status(200).json({ message: "Food item deleted successfully" });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};
