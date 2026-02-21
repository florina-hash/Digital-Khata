import express from "express";
import route from "./routes/routes.js";
import jsonRoute from "./routes/jsonroutes.js"
import ownerRoute from "./routes/owner.js";
const app = express();

app.use("/", route);
app.use("/json",jsonRoute);
app.use("/Owner",ownerRoute);
app.get('/customers/:id', (req, res) => {
    const customerId = req.params.id;
    res.send(`Looking for Customer ID: ${customerId}`);
});
app.use(express.json());
app.post('/customer',(req,res)=> {
    const newCustomer=req.body;
    console.log('New Customer:', newCustomer);
    res.status(201).json({ message: 'Customer saved', data: newCustomer });
});
app.listen(5001,()=>{
    console.log("🚀Counter Running at port 5001");
});