import express from "express"//Express kütüphanesini içe aktarıp API rotalarını oluşturmak için kullancaz
import { addToCart, removeFromCart,getCart } from "../controllers/cartController.js"
import authhMiddleware from "../middleware/auth.js";

const cartRouter = express.Router();

cartRouter.post("/add",authhMiddleware,addToCart)
cartRouter.post("/remove",authhMiddleware,removeFromCart)
cartRouter.post("/get",authhMiddleware,getCart)

export default cartRouter;