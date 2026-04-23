import express from 'express';
import {createFoodItem,getFoodItems,deleteFoodItem} from '../controllers/foodController.js';
import multer from 'multer';

const router = express.Router();

//Image Storage Engine

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

router.post('/add', upload.single('image'), createFoodItem);
router.get('/all', getFoodItems);
router.delete('/delete/:id', deleteFoodItem);
    

export default router;