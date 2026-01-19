import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';
import { useProducts } from '../context/ProductContext';
import { Link } from 'react-router-dom';
import { ProductItem } from '../types';

const ProductGrid: React.FC = () => {
  const { products } = useProducts();
  
  // Show only the first 4 products on the home page
  const featuredProducts = products.slice(0, 4);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleBuyClick = (product: ProductItem) => {
    const formattedPrice = formatCurrency(product.price);
    const message = `Hello HamzyOriginals, I am interested in buying the ${product.name} listed for ${formattedPrice}. Is it still available?`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    if (window.confirm(`Continue to WhatsApp to inquire about ${product.name}?`)) {
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <section id="shop" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Laptops</h2>
            <p className="mt-2 text-gray-600">Premium UK Used & Brand New Deals</p>
          </div>
          <Link to="/inventory" className="hidden md:inline-flex text-brand-blue font-semibold hover:text-blue-800 transition-colors">
            View All Inventory &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col">
              <div className="relative h-48 bg-gray-200 overflow-hidden group">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-brand-dark text-white text-xs font-bold px-2 py-1 rounded">
                  {product.category}
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{product.name}</h3>
                <p className="text-xs text-gray-500 mb-3">{product.specs}</p>
                
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-lg font-bold text-brand-blue">
                    {formatCurrency(product.price)}
                  </span>
                  <button 
                    onClick={() => handleBuyClick(product)}
                    className="p-2 rounded-full bg-blue-50 text-brand-blue hover:bg-green-500 hover:text-white transition-colors" 
                    title="Buy on WhatsApp"
                  >
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link to="/inventory" className="inline-block py-3 px-6 rounded-lg border border-brand-blue text-brand-blue font-semibold">
            View All Inventory
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;