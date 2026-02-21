import express from "express";
import route from "./routes/routes.js";
import jsonRoute from "./routes/jsonroutes.js"

const apple = express();

apple.use("/", route);
apple.use("/json",jsonRoute);
apple.use("/Owner",(req,res) => {
    res.json({name:"Ramesh Kaka"});
});
apple.listen(5001,()=>{
    console.log("🚀Counter Running at port 5001");
});