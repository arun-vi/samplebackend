import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./lib/db.js";
import movieRoutes from "./routes/movies.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 6969;

// CORS - Allow all origins in development
app.use(cors());

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB Atlas
connectDB();

app.get("/", (req, res) => {
    res.json({ msg: "Hello students!" })
});

app.use("/movies", movieRoutes);

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on http://localhost:${PORT}`);
})
