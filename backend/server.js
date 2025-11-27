import express from "express"//Sunucu oluşturmak ve API rotalarını tanımlamak için kullanılır.
import cors from "cors"//API'ye farklı domainlerden gelen istekleri kontrol etmek için.
import { connectDB } from "./config/db.js"//Veritabanına bağlantı yapmak için bir fonksiyon. ./config/db.js dosyasından alınır.
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import 'dotenv/config'
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"



// app config
const app = express()
const port = 4000

// middleware
app.use(express.json())
app.use(cors())

//Veritabanı bağlantısını başlatır.
connectDB();

// API yolları
app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)


app.get("/",(req,res)=>{
    res.send("API Working")
})

app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`)
})

