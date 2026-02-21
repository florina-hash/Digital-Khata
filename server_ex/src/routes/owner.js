import express from "express";

const route = express.Router();
route.get("/",(req,res) => {
    res.json({"owner":"Florina"});
});
export default route;