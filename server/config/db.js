import mongoose from 'mongoose';
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://shahbaz:19125581@cluster1.fmhmhte.mongodb.net/notes_db');
        console.log("DB is Connected");
    } catch (err) {
        console.error("DB in error", err);
    }
};
export default connectDB;