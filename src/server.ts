import express, { Request, Response, NextFunction } from "express"
import { routes } from "./routes"
import { AppError } from "./utils/app-error"
import { ZodError } from "zod"


const PORT = 3333

const app = express()

app.use(express.json())

app.use(routes)
/**
 * 400 (Bad Request): Erro do cliente.
 * 500 (Internal Server Error): Erro interno do servidor.
 * 200 (OK): Tudo certo.
 * 201 (Created): Criado com sucesso.
 * 204 (No Content): Sem conteúdo.
 * 404 (Not Found): Não encontrado.
 * 401 (Unauthorized): Não autorizado.
 * 403 (Forbidden): Proibido.)
 */

app.use((error: any, request: Request, response: Response, _: NextFunction) => {
    if(error instanceof AppError){
        return response.status(error.statuscode).json({message: error.message})
    }
    if (error instanceof ZodError){
        response.status(400).json({ message: "validation error!", issues: error.format() })

    }
    response.status(500).json({mensage: error.message})
})

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))
