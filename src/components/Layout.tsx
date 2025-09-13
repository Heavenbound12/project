import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Cart from './Cart';
import { useProducts } from '../hooks/useProducts';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { setSelectedCategory } = useProducts();
  const navigate = useNavigate();

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    navigate('/');
  };

  const handleGoHome = () => {
    setSelectedCategory('all');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header
        onCategoryChange={handleCategoryChange}
        onGoHome={handleGoHome}
      />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <Cart />
    </div>
  );
};

export default Layout;