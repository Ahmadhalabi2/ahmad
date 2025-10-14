import React from 'react';
import type { ReactNode } from 'react';
import Navbar from '../navbar';
import Footer from '../footer';
import { CartProvider } from '../../context/CartContext';

interface DefaultLayoutProps {
  children: ReactNode;
}
const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  return (
  
      <CartProvider>
        <div>
          <Navbar />
          <main>{children}</main>
          <Footer/>
        </div>
      </CartProvider>
    
  );
};

export default DefaultLayout;
