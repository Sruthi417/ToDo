import { Router } from "express";
import { gettodos ,createtodos,updatetodos,deletetodos } from "../controllers/todo.controller.js";


const todoRouter=Router();
todoRouter.get('/',gettodos);
todoRouter.post('/',createtodos);
todoRouter.put('/:id',updatetodos);
todoRouter.delete('/:id',deletetodos);

export default todoRouter;