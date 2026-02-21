export const getJsonMessage = (req,res) =>{
    res.json({
        "shop": "Open",
        "counter":"Replies in json",
        "to": "customers"
        });
}
export const postJsonMessage = (req,res) =>{
    res.status(200).json({"messsage":"Counter has its first request"});
}
export const putJsonMessage = (req,res) =>{
    res.status(200).json({"messsage":"Counter has a request for updating"});
}
export const deleteJsonMessage = (req,res) =>{
    res.status(200).json({"messsage":"Counter has a request for deleting"});
}