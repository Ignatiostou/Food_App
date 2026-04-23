import React from 'react'
import './Cart.css'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const Cart = () => {

  const {cartItems,food_list,removefromCart,getTotalCartAmount,url} = useContext(StoreContext);

  const navigate=useNavigate();

  return (
    <>
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index)=>{
          if(cartItems[item._id]>0){
            return (
              <>
              <div className="cart-items-title cart-items-item"  key={item._id || index}>
                <img src={url+"/images/"+item.image} alt={item.name} className="cart-item-image"/>
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-price">${item.price}</p>
                <p className="cart-item-quantity">{cartItems[item._id]}</p>
                <p className="cart-item-total">${(item.price * cartItems[item._id]).toFixed(2)}</p>
                <button className="cart-item-remove-btn" onClick={()=>removefromCart(item._id)}>Remove</button>
              </div>
              <hr />
              </>
              
            )
          }
        })}
      </div>
    </div>
    <div className="cart-bottom">
      <div className="cart-summary">
        <h2>Cart Summary</h2>
        <div className="cart-summary-details">
          <p>Total Items: </p>
          <p>{Object.values(cartItems).reduce((a,b)=>a+b,0)}</p>
        </div>
        <hr />
        <div className="cart-summary-details">
          <p>Subtotal:</p>
          <p>${getTotalCartAmount().toFixed(2)}</p>
        </div>
        <hr />
        <div className="cart-summary-details">
          <p>Tax (10%):</p>
          <p>${(getTotalCartAmount() * 0.1).toFixed(2)}</p>
        </div>
        <hr />
        <div className="cart-summary-details">
          <p>Total price:</p>
          <p>${(getTotalCartAmount() * 1.1).toFixed(2)}</p>
        </div>
      </div>
      <button onClick={() => navigate('/order')} className="checkout-btn">Proceed to Checkout</button>
    </div>
    <div className="cart-promocode">
      <div>
        <p>If you have a promo code,Enter it here</p>
        <div className="promocode-input-container">
          <input type="text" placeholder="Enter promo code" className="promocode-input"/>
          <button className="apply-promocode-btn">Apply</button>
        </div>
      </div>
    </div>
    </>
   
    
  )
}
 

export default Cart;