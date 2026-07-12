const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

require("dotenv").config({ path: path.join(__dirname, "..", ".env") });


const app = express();
const PORT = process.env.PORT || 5001;

app.use(
    cors({
        origin: (origin, callback) => {
            const allowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];

            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
                return;
            }

            callback(new Error("Not allowed by CORS"));
        },
        credentials: true,
    })
);
app.use(express.json());

const authRoutes = require("../Routes/auth");
const vendorRoutes = require("../Routes/vendors");
const adminRoutes = require("../Routes/admin");
app.use("/api/auth", authRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/admin", adminRoutes);

app.get("/",(req,res)=>{
    res.send("Backend is running");
});
mongoose .connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected");
    app.listen(PORT,() => {
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch((err) => {
    console.error(err);
});