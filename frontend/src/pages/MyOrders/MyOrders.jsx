import React, { useContext, useState ,useEffect } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios';
import parcelIcon from '../../assets/parcel_icon.png';

const MyOrders = () => {

    const {url,token} = useContext(StoreContext);
    const [data,setData] = useState([]);

    const fetchOrders = async () => {
        const response = await axios.post(url+"/api/order/userorders",{},{headers:{token}});
        setData(response.data.data);
        console.log(response.data.data);
    }
    //useEffect ile Siparişleri Alma
    useEffect(()=>{
        if(token){
            fetchOrders();
        }
    },[token])
  return (
    <div className='my-orders'>
        <h2>Siparişlerim</h2>
        <div className="container">
            {data.map((order,index)=>{
                return (
                    <div key={index} className='my-orders-order'>
                    <img src={parcelIcon} alt="Parcel Icon" />
                    <p>{order.items.map((item,index)=>{
                        if(index === order.items.length-1){
                            return item.name+" X "+item.quantity
                        }
                        else{
                            return item.name+" X "+item.quantity+", " 
                        }
                    })}</p>
                    <p>₺{order.amount}.00</p>
                    <p>Adet:{order.items.length}</p>
                    <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                    <button onClick={fetchOrders} >Sipariş Detay</button>
                    </div>
                )
            })}
        </div>
      
    </div>
  )
}

export default MyOrders