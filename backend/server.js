import express from "express";
import mongoose from "mongoose";
import cors from "cors";
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(
  "mongodb+srv://admin:0PRv2uclBIUiAveI@ecommereceappfinale.yxa9bby.mongodb.net/BlockChainProject"
);

// Simple route
app.get("/", (req, res) => {
  res.send("Hello from DApp backend");
});

const PORT = process.env.PORT || 2000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
