import React from 'react'
import './PlaceOrder.css'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'

const PlaceOrder = () => {

  const {getTotalCartAmount,cartItems} = useContext(StoreContext);
  return (
    <form className='place-order'>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input type="text" placeholder='First Name'/>
          <input type="text" placeholder='Last Name'/>
        </div>
        <input type="text" placeholder='Email address'/>
        <input type="text" placeholder='Street'/>
        <div className="multi-fields">
          <input type="text" placeholder='City'/>
          <input type="text" placeholder='State'/>
        </div>
        <div className="multi-fields">
          <input type="text" placeholder='Zip Code'/>
          <input type="text" placeholder='Country'/>
        </div>
        <input type="text" placeholder='Phone Number'/>
        <button className="place-order-btn">Place Order</button>
      </div>
      <div className="place-order-right">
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
      <button className="checkout-btn">Proceed to Payment</button>

      </div>
    </form>
  )
}

export default PlaceOrder