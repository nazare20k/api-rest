import { Router } from "express"
import { myMiddleware } from "../middlewares/my-middleware"


import { productsRoutes } from "./products-routes"

const  routes = Router()

routes.use("/products", productsRoutes)


export { routes }