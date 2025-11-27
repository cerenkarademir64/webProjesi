import orderModel from "../models/orderModel.js";
import userModel from '../models/userModel.js'
import Stripe from "stripe"//Ödeme işlemleri için kullanılan Stripe kütüphanesini ekiyoz

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)//Stripe ile ödeme işlemlerini gerçekleştirmek i.in secret key ekledik

//  frontendden kullanıcı sipariş verme kısmı
const placeOrder = async (req,res) =>{
     
    const frontend_url = "http://localhost:5173";

    try {
        const newOrder = new orderModel({
            userId:req.body.userId,
            items:req.body.items,
            amount:req.body.amount,
            address:req.body.address
        })
        await newOrder.save();
        await userModel.findByIdAndUpdate(req.body.userId,{cartData:{}});//Sipariş verildikten sonra kullanıcının sepeti sıfırlıyoz (cartData: {}).
        
        //Stripe Ödeme Verilerinin Oluşturulması
        const line_items = req.body.items.map((item)=>({
            price_data:{
                currency:"inr",
                product_data:{
                    name:item.name
                },
                unit_amount:item.price*100*80
            },
            quantity:item.quantity
        }))
        //Teslimat Ücreti Eklenmesi
        line_items.push({
            price_data:{
                currency:"inr",
                product_data:{
                    name:"Delivery Charges"
                },
                unit_amount:2*100*80
            },
            quantity:1
        })
        //Stripe Oturumu Oluşturma
        const session = await stripe.checkout.sessions.create({
            line_items:line_items,
            mode:'payment',
            success_url:`${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url:`${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
        })

         res.json({success:true,session_url:session.url})  
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

// Sipariş Doğrulama
const verifyOrder = async (req,res) => {
  const {orderId,success} = req.body;
  try {
    if(success=="true"){
        await orderModel.findByIdAndUpdate(orderId,{payment:true});
        res.json({success:true,message:"paid"})
    }
    else{
        await orderModel.findByIdAndDelete(orderId);
        res.json({success:false,message:"Not Paid"})
    }
  } catch (error) {
    res.json({success:false,message:"Error"})
  }
}

//Kullanıcı Siparişlerini Getirme (userOrders)
const userOrders = async (req,res) => {
    try {
        const orders = await orderModel.find({userId:req.body.userId});//orderModel.find kullanıcı ID'sine göre siparişleri getircek
        res.json({success:true,data:orders})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}
//  Siparişleri Listeleme (listOrders)
const listOrders = async (req,res) => {
            try {
                const orders = await orderModel.find({});
                res.json({success:true,data:orders})
            } catch (error) {
                console.log(error);
                res.json({success:false,message:"Error"})
            }
}

// Sipariş Durumunu Güncelleme (updateStatus)
const updateStatus = async (req,res) =>{
try {
    await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status})
    res.json({success:true,message:"Status Updated"})
} catch (error) {
    console.log(error);
    res.json({success:false,message:"Error"})
}
}


export {placeOrder,verifyOrder,userOrders,listOrders,updateStatus}