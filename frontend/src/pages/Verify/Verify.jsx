import React, { useContext, useEffect } from 'react'
import './Verify.css'
import { useSearchParams,useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext'; 
import axios from 'axios';

const Verify = () => {
    const [searchParams,setSearchParams] = useSearchParams();
    const success = searchParams.get("success")
    const orderId = searchParams.get("orderId")
    const {url} = useContext(StoreContext);
    const navigate = useNavigate();

    //Ödeme Doğrulama İşlevi
    const verifyPaymment = async () => {
        const response = await axios.post(url+"/api/order/verify",{success,orderId})
        if(response.data.success){
            navigate("/myorders");
        }
        else{
            navigate("/")
        }
    }
    //Doğrulama İşlevinin Çalıştırılması
    useEffect(() => {
        verifyPaymment();
    },[])
  return (
    <div className='verify'>
    <div className="spinner"></div>
      
    </div>
  )
}

export default Verify