// import React from 'react';
// import type { ReactElement } from 'react';
import './style.css';
import sent from '../../../assets/images/icon-send.svg'; 
import qr from '../../../assets/images/Qr Code.svg'; 
import play from '../../../assets/images/png-transparent-google-play-store-logo-google-play-app-store-android-wallets-text-label-logo.svg'; 
import store from '../../../assets/images/download-appstore.svg'; 
import fa from '../../../assets/images/Vector (3).svg'; 
import tw from '../../../assets/images/Vector (2).svg'; 
import ins from '../../../assets/images/icon-instagram.svg'; 
import ln from '../../../assets/images/Vector (1).svg';




const footerData = {
    
    brandTitle: "Exclusive",
    subscribeTitle: "Subscribe",
    description: "Get 10% off your first order",

    
    support: {
        title: "Support",
        address: "111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.",
        email: "aalhalabi517@gmail.com",
        phone: "+963-99166-7426",
    },
    account: {
        title: "Account",
        links: ["My Account", "Login / Register", "Cart", "Wishlist", "Shop"],
    },
    quickLink: {
        title: "Quick Link",
        links: ["Privacy Policy", "Terms Of Use", "FAQ", "Contact"],
    },
    downloadApp: {
        title: "Download App",
        text: "Save $3 with App New User Only",
        socialIcons: [
            { id: "facebook"},
            { id: "twitter"},
            { id: "instagram"},
            { id: "linkedin"},
        ],
    },
     copyright: "© Copyright Rimel 2022. All right reserved",
};

export default function Footer() {
    return (
        <footer className="app-footer">
            <div className="footer-container">


                <div className="footer-col brand-col">
                    <h3 className="brand-title">{footerData.brandTitle}</h3>
                    <p className="small-title">Subscribe</p>
                    <p className="desc">Get 10% off your first order</p>

                    <form className="subscribe-box" >
                        <input
                            type="email"
                            placeholder="Enter your email"
                            aria-label="email"
                            required
                        />
                        <button type="submit" aria-label="subscribe button">

                           <img src={sent} className="icon" alt="" />
                        </button>
                    </form>
                </div>
                
                
                <div className="footer-col">
                    <h4>Support</h4>
                    <ul className="link-list support-details">
                        <li>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</li>
                        <li>aalhalabi517@gmail.com</li>
                        <li>+963991667426</li>
                    </ul>
                </div>

              
                <div className="footer-col">
                    <h4>Account</h4>
                    <ul className="link-list">
                        <li><a href="/not-found-page">My Account</a></li>
                        <li><a href="/sign-up">Login / Register</a></li>
                        <li><a href="/cart">Cart</a></li>
                        <li><a href="/wishlist">Wishlist</a></li>
                        <li><a href="/all-products">Shop</a></li>
                    </ul>
                </div>

                
                <div className="footer-col">
                    <h4>Quick Link</h4>
                    <ul className="link-list">
                        <li><a href="/not-found-page">Privacy Policy</a></li>
                        <li><a href="/not-found-page">Terms Of Use</a></li>
                        <li><a href="/not-found-page">FAQ</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>


                <div className="footer-col download-col">
                    <h4>Download App</h4>
                    <p className="download-text">Save $3 with App New User Only</p>

                    <div className="app-download-area">
                       <img src={qr} className="icon" alt="" />


                        <div className="store-badges">
                          <img src={play} className="icon" alt="" />
                            <a href="" aria-label="Google Play">

                            </a>
                            <img src={store} className="icon" alt="" />
                            <a href="" aria-label="App Store">

                            </a>
                        </div>
                    </div>


                    <div className="social-links">
                       <img src={fa} className="icon" alt="" />
                   <img src={tw} className="icon" alt="" />
                   <img src={ins} className="icon" alt="" />
                    <img src={ln} className="icon" alt="" />
                    </div>


                </div>

            </div>
            <div className="footer-bottom">
                <p className="copyright">Copyright Rimel 2022. All right reserved</p>
            </div>
        </footer>
    );
}
