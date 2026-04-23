import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className="footer" id="footer">
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo} alt="Logo" className="footer-logo"/>
                <p>Delivering favorite foods right to your doorstep.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="Facebook"/>
                    <img src={assets.twitter_icon} alt="Twitter"/>
                    <img src={assets.linkedin_icon} alt="LinkedIn"/>
                </div>
            </div>
            <div className="footer-content-center">
                <h3>Quick Links</h3>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                    <li>Terms of Service</li>
                </ul>
                
            </div>
            <div className="footer-content-right">
                <h3>Contact Us</h3>
                <ul>
                    <li>Email:food@food.com</li>
                    <li>Phone: +1 234 567 890</li>
                    <li>Address: 123 Food St, Flavor Town, USA</li>

                </ul>
               
            </div>

                
        </div>
        <div className="footer-copyright">
            <p>© 2026 FoodApp. All rights reserved.</p>
        </div>
    </div>
  )
}

export default Footer