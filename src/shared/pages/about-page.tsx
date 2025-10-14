import React from 'react';
import './about-page.css';
import { Link } from 'react-router-dom';
import women from '../../../src/assets/images/portrait-two-african-females-holding-shopping-bags-while-reacting-something-their-smartphone 1.png';
import one from '../../../src/assets/images/Services.svg';
import two from '../../../src/assets/images/Services (1).svg';
import three from '../../../src/assets/images/Services (2).svg';
import four from '../../../src/assets/images/Services (3).svg';
import person1 from '../../../src/assets/images/Frame 874.png';
import person2 from '../../../src/assets/images/Frame 875.png';
import person3 from '../../../src/assets/images/Frame 876.png';
import tw from '../../../src/assets/images/Icon-Twitter.svg'; 
import ins from '../../../src/assets/images/icon-instagram (1).svg'; 
import ln from '../../../src/assets/images/Icon-Linkedin.svg'; 
import onenew from '../../../src/assets/images/Services (4).svg'; 
import twonew from '../../../src/assets/images/Services (5).svg'; 
import threenew from '../../../src/assets/images/Services (6).svg'; 

const AboutPage: React.FC = () => {
  return (
    <div className="page-container">
       <nav className="breadcrumb">
              <Link to="/home">Home</Link> / <span>About</span>
            </nav>
      <div className="content-section story-section">
        <div className="story-text-container"> 
          <h1>Our Story</h1>
          <p>Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. </p>
          <p className="about-info-text">Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
        </div>

        <div className="image-section">
          <img src={women} className="page-image" alt="Women with shopping bags" />
        </div>
      </div>
      
      {/* Statistics Section */}
      <div className="border-icon">
        <div className='pp1'>
          <img src={one} className="page-one" alt="" />
          <h1>10.5k</h1>
          <p>Sellers active our site</p>
        </div>
        <div className='pp2'>
          <img src={two} className="page-two" alt="" />
          <h1>33k</h1>
          <p>Monthly Product Sale</p>
        </div>
        <div className='pp3'>
          <img src={three} className="page-three" alt="" />
          <h1>45.5k</h1>
          <p>Customer active in our site</p>
        </div>
        <div className='pp4'>
          <img src={four} className="page-four" alt="" />
          <h1>25k</h1>
          <p>Anual gross sale in our site</p>
        </div>
      </div>
      
      {/* Team Members Section */}
      <div className="persons">
        <div className='p1'>
          <img src={person1} className="page1" alt="" />
          <h1>Tom Cruise</h1>
          <p>Founder & Chairman</p>
          <div className='icons'>
            <img src={tw} className="icon" alt="" /> 
            <img src={ins} className="icon" alt="" /> 
            <img src={ln} className="icon" alt="" /> 
          </div>
        </div>
        <div className='p2'>
          <img src={person2} className="page2" alt="" />
          <h1>Emma Watson</h1>
          <p>Managing Director</p>
          <div className='icons'>
            <img src={tw} className="icon" alt="" /> 
            <img src={ins} className="icon" alt="" /> 
            <img src={ln} className="icon" alt="" /> 
          </div>
        </div>
        <div className='p3'>
          <img src={person3} className="page3" alt="" />
          <h1>Will Smith</h1>
          <p>Product Designer</p>
          <div className='icons'>
            <img src={tw} className="icon" alt="" /> 
            <img src={ins} className="icon" alt="" /> 
            <img src={ln} className="icon" alt="" /> 
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="features-section">
        <div className='b1'>
          <img src={onenew} className="page-one" alt="" />
          <h1>FREE AND FAST DELIVERY</h1>
          <p>Free delivery for all orders over $140</p>
        </div>
        <div className='b2'>
          <img src={twonew} className="page-two" alt="" />
          <h1>24/7 CUSTOMER SERVICE</h1>
          <p>Friendly 24/7 customer support</p>
        </div>
        <div className='b3'>
          <img src={threenew} className="page-three" alt="" />
          <h1>MONEY BACK GUARANTEE</h1>
          <p>We reurn money within 30 days</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
