import express from "express"
import { isAuth } from "../middleware/isAuth.js"
import { generateContent, getMyContent } from "../controllers/content.controller.js"



const contentRouter = express.Router()


contentRouter.post("/generate",isAuth,generateContent)
contentRouter.get("/my-content",isAuth,getMyContent)

export default contentRouter