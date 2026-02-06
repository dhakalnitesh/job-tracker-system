import express from "express";
import connection from "./database/sequelize.js";
const app=express();
app.get("/",(req,res)=>{
    res.send("Backend is working!!!!!!!!")
})
app.listen("8000",(req,res)=>{
    console.log("Server has started....");
    connection.authenticate();
    console.log("Database is running laaaa")
})