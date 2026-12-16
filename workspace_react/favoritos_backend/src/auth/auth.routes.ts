import { Router } from "express"
import { register } from "./auth.controller.js"

// Este enrutador solo redirige al controlador correspondiente
export const authRouter = Router()
authRouter.post("api/register", register)
// authRouter.post("api/login", login)
