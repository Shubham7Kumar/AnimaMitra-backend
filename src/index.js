import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import ChatRouter from './routes/chat.routes.js'
dotenv.config({ path:'../.env' })
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/health",(req,res) =>{
    res.json({
        success:true,
        message:"Server Running Successfully"
    });
});

app.use("/api/v1/ai",ChatRouter);

app.use((req,res) =>{
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
})