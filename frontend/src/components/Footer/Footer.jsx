import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'


const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt="" />
            <p>Ürünlerimiz tamamı el emeği olup küçük işletmelerin büyük özverileri sonucunda ortaya çıkmıştır.</p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
            <h2>ŞİRKET</h2>
            <ul>
                <li>Ev</li>
                <li>Hakkımızda</li>
                <li>Teslimat</li>
                <li>Gizlilik Politikası</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>İletişim</h2>
            <ul>
                <li>+90-555-555-55-55</li>
                <li>hermonie64@gmail.com</li>
               
            </ul>
        </div>
      </div>
      <hr  />
      <p className="footer-copyright">Copyright 2024 © Hermonie.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer
