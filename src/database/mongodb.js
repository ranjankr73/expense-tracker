import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        
        if(mongoose.connection){
            console.log("DB is connected");
        }

        // if(mongoose.disconnect){
        //     console.log("DB is disconnected");
        // }

    } catch (error) {
        console.error("Error while connecting to DB");
    }
}