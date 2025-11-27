// kullanıcının sepetine ürün eklemek, ürün çıkarmak ve sepet bilgilerini almak için kullanılan API işlevlerini içerir.

import userModel from  "../models/userModel.js"

const addToCart = async (req, res) => {
    try {
        let cartData;

        if (!req.body.userId) {
            // Kullanıcı ID'si eksikse manuel işlem yapıldığını varsayıyoruz
            console.log("Kullanıcı ID'si eksik. İşlem manuel olarak yapılıyor.");
            cartData = {}; // Boş bir cartData ile çalış
        } else {
            // Kullanıcıyı veritabanında bul
            const userData = await userModel.findById(req.body.userId);
            if (!userData) {
                return res.status(404).json({ success: false, message: "Kullanıcı bulunamadı." });
            }
            cartData = userData.cartData || {};
        }

        // Sepeti güncelle
        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1; // Yeni ürün ekle
        } else {
            cartData[req.body.itemId] += 1; // Mevcut ürün sayısını artır
        }

        // Kullanıcı ID varsa, veritabanını güncelle
        if (req.body.userId) {
            await userModel.findByIdAndUpdate(req.body.userId, { cartData });
        }

        res.status(200).json({ success: true, message: "Added To Cart", cartData });
    } catch (error) {
        console.error("addToCart Hatası:", error);
        res.status(500).json({ success: false, message: "Error6" });
    }
};



  // remove items from user cart
  const removeFromCart = async (req,res) => {
   try {
    let userData = await userModel.findById(req.body.userId);
    let cartData = await userData.cartData;
    if(cartData[req.body.itemId] > 0){
        cartData[req.body.itemId] -= 1;
    }
    await userModel.findByIdAndUpdate(req.body.userId,{cartData})
    res.json({success:true,message:"Removed From Cart"})
   } catch (error) {
    console.log(error);
    res.json({success:false,message:"Error7"})
   }
  }

  // fetch user cart data 
  const getCart = async (req,res) => {
     try {
        let userData = await userModel.findById(req.body.userId);
        let cartData = await userData.cartData;
        res.json({success:true,cartData})
     } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error8"})
        
     }
  }

  export {addToCart,removeFromCart,getCart}