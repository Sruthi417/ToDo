import express from "express";
import { toDo } from "../models/todo.js";

export const createtodos=async(req,res)=>{
    try{

        const {todo}=req.body
        if(!todo||todo.trim()===""){
            return res.status(400).json({message:"please fill the todo"})
        }

        const newtodo=await toDo.create({
            todo:todo,
            completed:false
        });
        res.status(200).json(newtodo);
    }
    catch(error){
        console.error("create Todo error:",error.message);
        res.status(500).json({message:"server error"});
    }

};


export const gettodos=async(req,res)=>{
    try{

        const fetchtodo=await toDo.find()
        return res.status(201).send(fetchtodo)

    }
    catch(error){
        console.error("not able to fetch",error.message);
        res.status(500).json({message:"server error"});
        
    }
}
export const updatetodos = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await toDo.findByIdAndUpdate(
      id,         // find todo by id
      req.body,   // update values sent by frontend
      { new: true } // return updated object instead of old one
    );

    if (!updated) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json(updated);  // send updated todo back
  } catch (error) {
    console.error("no able to update", error.message);
    res.status(500).json({ message: "server error" });
  }
};

    



    


export const deletetodos=async(req,res)=>{
    try{
        const todo=await toDo.findByIdAndDelete({_id:req.params.id})
        if(todo){
            res.status(200).json({message:"Requested todo successfully deleted"})
        }

    }
    catch(error){
        console.error("no able to delete",error.message)
        res.status(200).json({message:"server error"})
        
    }
}

