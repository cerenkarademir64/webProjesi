import React, { useState }from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from "axios"
import { useContext } from 'react';
const LoginPopup = ({setShowLogin}) => {
 

  const {url,setToken} = useContext(StoreContext)


    const [currState,setCurrState] = useState("Login")
    const [data,setData] = useState({
      name:"",
      email:"",
      password:""
    })

   const onChangeHandler = (event) => {// Kullanıcı form alanlarında bir şey yazdığında çalışır.
       const name = event.target.name;
       const value = event.target.value;
       setData(data=>({...data,[name]:value}))
   }

      const onLogin = async (event) => {//Girişi kontrol etme
            event.preventDefault()
            let newUrl = url;
            if(currState==="Login") {
               newUrl += "/api/user/login"
            }
            else{
              newUrl += "/api/user/register"
            }

            const response = await axios.post(newUrl,data);//Giriş ya da kayıt işlemini yapmak için sunucuya istek gönderir.


            if(response.data.success) {
              setToken(response.data.token);//yeni tokeni alıyoruz
              localStorage.setItem('token',data.token);//yeni tokeni burda saklıyoruz.
              setShowLogin(false)
            }
            else{
              alert(response.data.message)
            }
            // Mevcut token'i kontrol et
let oldToken = localStorage.getItem("token");

// Yeni bir token belirle-
let newToken =  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3NzFkMDBhMjU0MGYzNzA1NWYwMzI3MSIsImlhdCI6MTczNTgyNjkyNSwiZXhwIjoxNzM1ODMwNTI1fQ.UDStVJYm_Fj7jQa9w_YtPyByCm2OSK3dbZICzQJbNUs"


// Eski token'i güncelle
localStorage.setItem("token", newToken);

console.log("Token başarıyla güncellendi:", localStorage.getItem("token"));

      }




  return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
            <h2>{currState}</h2>
            <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-inputs">
            {currState==="Login"?<></>:<input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='İsminizi girin' required />}
            <input name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email adresinizi girin.' required />
            <input name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='Şifre' required />
        </div>
        <button type='submit' >{currState==="Sign Up"?"Create account":"Login"}</button>
        <div className="login-popup-condition">
            <input type="checkbox" required/>
            <p>Okudum,anladım.Kullanım koşullarını ve gizlilik politikasını kabul ediyorum.</p>
        </div>
        {currState==="Login"
        ?<p>Yeni bir hesap oluşturulsun mu? <span onClick={()=>setCurrState("Üye Ol")}>Buraya tıklayın</span></p>
        :<p>Zaten bir hesabınız var mı? <span onClick={()=>setCurrState("Giriş Yap")}>Buradan giriş yapın</span></p>
    }
        
        
      </form>
    </div>
  )
  
}

export default LoginPopup