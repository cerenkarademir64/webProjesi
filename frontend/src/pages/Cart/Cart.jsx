import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'


const Cart= () => {

  const {cartItems,food_list,removeFromCart ,getTotalCartAmount ,url}=useContext(StoreContext);
  const navigate = useNavigate();
  
   return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Ürün Fotoğrafı</p>
          <p>Ürün Adı</p>
          <p>Birim Fiyat</p>
          <p>Adet</p>
          <p>Toplam Fiyat</p>
          <p>Ürünü Sil</p>
        </div>
          <br />
          <hr />
          {food_list.map((item,index)=>{
             if (cartItems?.[item._id] > 0)//Eğer ürün, sepette varsa (miktarı 0'dan büyükse), listelenir.
            {
              return(
                <div key={item._id}>
                      <div className='cart-items-title cart-items-item'>
                  <img src={url+"/images/"+item.image} alt="" />
                  <p>{item.name}</p>
                  <p>₺{item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>₺{item.price*cartItems[item._id]}</p>
                  <p onClick={()=>removeFromCart(item._id)} className='cross'>x</p>
                </div>
                <hr />
                </div>
              )
            }
          })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Sepet Toplamı</h2>
          <div>
            <div className="cart-total-details">
              <p>Alt Toplam</p>
              <p>₺{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
                <p>Teslimat Ücreti</p>
                <p>{getTotalCartAmount()===0?0:0.99}</p>
            </div>
            <hr />
            <div className="cart-total-details">
                <b>Toplam</b>
                <b>₺{getTotalCartAmount()===0?0:getTotalCartAmount()+0.99}</b>
            </div>
          </div>
          <button onClick={()=>navigate('/order')}>Devam Et</button>
        </div>
        
      </div>
    </div>
  )
}

export default Cart