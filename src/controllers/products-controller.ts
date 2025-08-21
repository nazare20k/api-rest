import { Request, Response  } from "express"
import { AppError } from "../utils/app-error"
import { z } from "zod"



class ProductsController {

    /**
     * index - GET para listar varios registros.
     * show - GET para exibir um registro especifico.
     * create - POST para criar um registro.
     * update - PUT para atualizar um registro.
     * delete - DELETE para remover um registro.
     */

    index (request: Request, response: Response){
        const { page, limit } = request.query
    

    response.send(`Página ${page} de ${limit}`)
    }

     create(request: Request, response: Response) {
        const bodySchema = z.object({
            name: z
            .string({required_error:"Name is required!"})
            .trim()
            .min(6, {message:"Nome tem que ter mais de 6 caracteres"})
            .min (6, {message:"Nome tem que ter mais de 6 caracteres"}),

            price: z.number({required_error:"Price is required!"}).
            positive({message:"O preço deve ser positivo!"})
            //.gte(10)
        })

        const {name, price} = bodySchema.parse(request.body)

        /*
        if (!name){
            throw new AppError("O nome e  obrigatório")
        }
        if (name.trim().length < 6){
            throw new AppError("O nome deve ter no minimo 6 caracteres")
        }
         if (!price){
            throw new AppError("O  preço e obrigatório")
        }
        if (price < 0) {
            throw new AppError("O  preço não pode ser menor do 0")
        } 
            */




        //throw new Error("ERRO DE EXEMPLO!")
        //throw new AppError("Erro ao criar produto")

        response.status(201).json({ name, price, user_id: request.user_id })
    }
    
}

export {ProductsController}