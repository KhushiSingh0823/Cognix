import "dotenv/config"
import express, { Router } from "express"
import connectDb from "./config/db.js";
import router from "./routes/agent.route.js"


const port = process.env.PORT || 8001;

const app = express();
app.use(express.json());

app.use("/",router)
app.get("/",(req, res) =>{
    res.status(200).json({message : "hello from agent"});
})

app.listen(port, ()=>{
    console.log(`agent started at PORT: ${port}`);
    connectDb();
})