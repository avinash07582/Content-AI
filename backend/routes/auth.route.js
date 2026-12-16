import express from "express"
import { createUser, getCurrentUser, loginUser, logoutUser } from "../controllers/authController.js"
import { isAuth } from "../middleware/isAuth.js"


const authRouter = express.Router()


authRouter.post("/signup",createUser)
authRouter.post("/login",loginUser)
authRouter.delete("/logout",logoutUser)
authRouter.get("/get-user",isAuth,getCurrentUser)

export default authRouter