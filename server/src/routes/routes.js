import express from "express";
import {getMessage} from "../controllers/Controllers.js";
const routes = express.Router();
routes.get("/", getMessage);

export default routes;

