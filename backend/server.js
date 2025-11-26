import express from "express";
const app = express();
const port = 3000;
import mongoose from "mongoose";
const cors = require('cors');
import morgan from "morgan";
import winston from "winston";



app.use(express.json());

app.get("/",(req,res) => {
    
})

app.listen(port,() => console.log(`Server is running on the port ${port}`));