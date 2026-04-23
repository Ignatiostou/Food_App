import { createContext, useEffect, useState } from "react";
import axios from "axios";
export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const url = "http://localhost:9000";
    const [cartItems,setCartItems]=useState({});
    const [token, setToken] = useState("");
    const [food_list,setFoodList]=useState([]);

    const addToCart=(itemId)=>{
        if (!cartItems[itemId]) {
            setCartItems((prev)=>(({
                ...prev,
                [itemId]:1
            })))
        } else {
            setCartItems((prev)=>({
                ...prev,
                [itemId]:prev[itemId]+1
            }))
        }
    }

    const removefromCart=(itemId)=>{
        if (cartItems[itemId] && cartItems[itemId]>0) {
            setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
        }
            

    }

    const getTotalCartAmount=()=>{
        let totalAmount=0;
        for(const item in cartItems){
            if(cartItems[item]>0){
                let itemInfo=food_list.find((food)=>food._id===item);
                totalAmount+=itemInfo.price * cartItems[item];

            }
           
        }
        return totalAmount;
    }

    const fetchFoodList=async()=>{
        try {
            const response = await axios.get(url + "/api/food/all");
            console.log("Food list response:", response.data);
            setFoodList(response.data);
        } catch (error) {
            console.error("Error fetching food list:", error);
            console.error("Error details:", error.response?.data);
        }
    };


//When i reload the page i still want to be logged in
    useEffect(() => {
        if (localStorage.getItem("token")){
            setToken(localStorage.getItem("token"));
        }
        async function fetchData() {
            await fetchFoodList();
        }
        fetchData();
    }, []);


    const contextValue={
        food_list,
        cartItems,
        addToCart,
        removefromCart,
        setCartItems,
        getTotalCartAmount,
        url,
        token,
        setToken
    }
    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )

};

export default StoreContextProvider;