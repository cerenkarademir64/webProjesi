import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';
export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const [cartItems, setCartItems] = useState({});
    const url = "http://localhost:4000";
    const [token, setToken] = useState("");
    const [food_list, setFoodList] = useState([]);

    console.log(food_list); // Liste burada doğru mu geliyor?

    const addToCart = async (itemId) => {
        console.log("Gönderilen itemId:", itemId);

        // Yerel state'i güncelle
        setCartItems((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));

        try {
            const token =  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3NzFkMDBhMjU0MGYzNzA1NWYwMzI3MSIsImlhdCI6MTczNTgyNjkyNSwiZXhwIjoxNzM1ODMwNTI1fQ.UDStVJYm_Fj7jQa9w_YtPyByCm2OSK3dbZICzQJbNUs";

            // API isteği
            const response = await axios.post(url + "/api/cart/add", {
                itemId,
                token // Tokeni body'de gönderiyoruz
            });

            console.log("Sepete başarıyla eklendi:", response.data);
        } catch (error) {
            console.error("Sepete ekleme sırasında hata:", error);
        }
    };

    const removeFromCart = async (itemId) => {
        // Yerel state güncellemesi
        setCartItems((prev) => {
            const updatedCart = { ...prev };
            if (updatedCart[itemId] > 1) {
                updatedCart[itemId] -= 1; // Adedi azalt
            } else {
                delete updatedCart[itemId]; // Adet 1 ise ürünü tamamen kaldır
            }
            return updatedCart;
        });

        try {
            const token =  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3NzFkMDBhMjU0MGYzNzA1NWYwMzI3MSIsImlhdCI6MTczNTgyNjkyNSwiZXhwIjoxNzM1ODMwNTI1fQ.UDStVJYm_Fj7jQa9w_YtPyByCm2OSK3dbZICzQJbNUs";

            // API isteği ile veritabanını güncelle
            const response = await axios.post(url + "/api/cart/remove", {
                itemId,
                token // Tokeni body ile gönderiyoruz
            });

            console.log("Ürün başarıyla çıkarıldı:", response.data);
        } catch (error) {
            console.error("Ürün çıkarma sırasında hata:", error);
        }
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find((product) => product._id === item);

                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                }
            }
        }
        return totalAmount;
    };

    const fetchFoodList = async () => {
        try {
            const response = await axios.get(url + "/api/food/list");
            if (response.data.success) {
                setFoodList(response.data.data);
                console.log("API başarılı");
            } else {
                console.log("API hatası: ");
            }
        } catch (error) {
            console.log("API yok");
        }
    };

    const loadCartData = async (token) => {
        try {
            const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } });
            setCartItems(response.data.cartData);
        } catch (error) {
            console.error("Sepet verisi yüklenirken hata oluştu:", error);
        }
    };

    useEffect(() => {
        fetchFoodList();
    }, []);

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
