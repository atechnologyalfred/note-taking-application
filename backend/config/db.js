import mongoose from 'mongoose';
export const connectDB = async () => {
    try {
        // await mongoose.connect(process.env.MONGODB_CONNECTION);
        await mongoose.connect(process.env.MONGODB_CONNECTION);
        console.log(`Mongodb connection successfully`)
    } catch (err) {
        console.log(err.message)
        process.exit(1);
    }

}