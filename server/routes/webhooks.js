import express from "express"
import bodyParser from "body-parser"
import {clerckWebHook} from "../controllers/webhooksController.js"

const router = express.Router();

router.post("/clerck", bodyParser.raw({type: "application/json"}), clerckWebHook )

export default router   