import app from './app.js';
import { connectDB } from './database/mongodb.js';


// app.listen(process.env.PORT, async () => {
//     console.log(`Server is running on PORT ${process.env.PORT}`);
// });

app.get('/', (req, res) => {
    res.send("Welcome to the server of Expense Tracker");
});

export default async (req, res) => {
    try {
        await connectDB();
        return app(req, res);
    } catch (error) {
        console.log("MongoDB connection error: ", error);
        return res.status(500).end();
    }
}