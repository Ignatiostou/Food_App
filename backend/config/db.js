import mongoose from 'mongoose';



export const connectDB = async () => {
  await mongoose.connect('mongodb+srv://ignatiostou_db_user:Estercarla2003!@cluster0.kvgewua.mongodb.net/FoodApp')
  .then(() => {
    console.log('MongoDB connected');
  });
}

