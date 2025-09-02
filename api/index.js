import app from '../src/app.js';
import { connectDB } from '../src/database/mongodb.js';

await connectDB();

// app.listen(process.env.PORT, async () => {
//     console.log(`Server is running on PORT ${process.env.PORT}`);
// });

app.get('/', (req, res) => {
    res.send("Welcome to the server of Expense Tracker");
});

export default app;