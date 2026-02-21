import {Router} from "express";
import {getJsonMessage, postJsonMessage, putJsonMessage, deleteJsonMessage} from "../controllers/jsonControllers.js";
const route = Router();
route.get("/", getJsonMessage);

route.post("/",postJsonMessage );

route.put("/", putJsonMessage);

route.delete("/", deleteJsonMessage);

export default route;