import foodModel from "../models/foodModel.js";
import fs from 'fs'


// add food item

const addFood = async (req,res) => {

      let image_filename = `${req.file.filename}`;

//yeni yemek Verisi Oluşturma      
const food = new foodModel({
    name:req.body.name,
    description:req.body.description,
    price:req.body.price,
    category:req.body.category,
    image:image_filename
})
try {
    await food.save();// Yemek kaydını MongoDB'ye kaydet
    res.json({success:true,message:"Ürün Eklendi"})
} catch (error) {
    console.log(error)
    res.json({success:false,message:"Error1"})    
}
}
// all food list
const listFood = async(req, res)=>{
try {
    const foods = await foodModel.find({});//Veritabanındaki tüm yemek kayıtlarını getirir.
    res.json({success:true,data:foods})
} catch (error) {
    console.log(error);
    res.json({success:false,message:"Error2"})
}
}

// remove food item
const removeFood = async (req,res)=>{
try {
    const food = await foodModel.findById(req.body.id);//Verilen ID ile yemeği veritabanından bulur.
    fs.unlink(`uploads/${food.image}`,()=>{})
//veritabanından sil
    await foodModel.findByIdAndDelete(req.body.id);
    res.json({success:true, message:"Ürün Silindi"})
} catch (error) {
    console.log(error);
    res.json({success:false,message:"Error3"})
}
}

export {addFood,listFood,removeFood}