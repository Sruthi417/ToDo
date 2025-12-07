import dotenv from 'dotenv'
dotenv.config();
import express from  'express'
import cors from 'cors'
import connectdb from './config/database.js';
import todoRouter  from './routes/route.js';


connectdb();

const port=process.env.PORT||5001;
const app=express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(cors({
    origin:'http://localhost:5173',
    credentials:true,
}))

app.use('/api/v1',todoRouter)

app.get('/',(req,res)=>{
    res.send("My T0Do");
});

app.listen(port,()=>console.log(`server statrted successfully on port:${port}`));
