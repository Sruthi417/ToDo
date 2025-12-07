import mongoose from "mongoose";


const toDoschema=new mongoose.Schema({
    todo:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        default:false
    },
},
    {
    timestamps:true,

});
export const toDo=mongoose.model("Todo",toDoschema)