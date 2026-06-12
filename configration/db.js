import mongoose from 'mongoose';
import 'dotenv/config';
const MONGO_URI= process.env.MONGO_URI;

const connectionDb=async()=>{
    try{
        await mongoose.connect(MONGO_URI);
        console.log('Database connected successfully');
    }catch(err){
        console.log('Database error', err);
    }
};

export default connectionDb;