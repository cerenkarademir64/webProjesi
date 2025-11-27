import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"//E-posta doğrulama ve diğer veri doğrulama işlemleri için.


//Kullanıcı Girişi (loginUser)
const loginUser = async (req,res) =>{
   const {email,password} = req.body;//Kullanıcıdan alınan giriş bilgileri e-posta ve şifre
   try {
       const user = await userModel.findOne({email});//Veritabanında kullanıcıyı e-posta ile arar.

       if(!user){
              return res.json({success:false,message:"Kullanıcı bulunamadı."})
       }
       //Şifreyi Doğrulama
       const isMatch = await bcrypt.compare(password,user.password);// bcrypt.compare Kullanıcının girdiği şifreyi, veritabanındaki hashlenmiş şifreyle karşılaştırır.

       if(!isMatch){
              return res.json({success:false,message:"Geçersiz kimlik bilgileri"})
       }

       const token = createToken(user._id);
       res.json({success:true,token})

   } catch (error) {
       console.log(error);
       res.json({success:false,message:"Error5"})
   }
}
//JWT TOKEN OLUŞTURUR
const createToken = (id) => {
       return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
     };
     

// Kullanıcı Kaydı (registerUser)
const registerUser = async (req,res) =>{
       const {name,password,email} = req.body;
       try {
              // Kullanıcıyı Kontrol Etme
              const exist = await userModel.findOne({email});
              if(exist){
                     return res.json({success:false, message:"Kullanıcı zaten mevcut"})
              }
               
              // E-posta ve Şifre Doğrulama

              if(!validator.isEmail(email)){
                     return res.json({success:false, message:"Lütfen geçerli bir e-posta girin"})     
              }
              if(password.length<8){
                     return res.json({success:false,message:"Lütfen güçlü bir şifre girin"})
              }    

              // Şifre Hashleme
              const salt = await bcrypt.genSalt(10)//Şifre hashleme işlemi için bir salt oluşturur
              const hashedPassword = await bcrypt.hash(password,salt);//Kullanıcının şifresini hashler
              //Yeni Kullanıcı Oluşturma ve Kaydetme
              const newUser = new userModel({
                     name:name,
                     email:email,
                     password:hashedPassword
              })

              const user = await newUser.save()
              const token = createToken(user._id)
              res.json({success:true , token});
       } catch (error) {
              console.log(error);
              res.json({success:false , message:"Error4"})
       }
}

export {loginUser,registerUser}