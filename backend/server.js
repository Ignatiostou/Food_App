import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import router from './routes/router.js';
import userRouter from './routes/userRouter.js';
import 'dotenv/config';


//app config

const app = express();
const PORT = 9000;

//middlewares
app.use(express.json());
app.use(cors());

//db connection

connectDB();

//api routes


app.use('/api/food', router);
app.use('/api/user', userRouter);
app.use('/images', express.static('uploads'));



app.get('/', (req, res) => {
    res.status(200).send('Welcome to the backend server!');
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


//mongodb+srv://ignatiostou_db_user:Estercarla2003!@cluster0.kvgewua.mongodb.net/?