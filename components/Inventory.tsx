import React, { useState } from 'react';
import { Filter, Search, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';
import { ProductItem } from '../types';
import { useProducts } from '../context/ProductContext';

const CATEGORIES = ['All', 'New', 'UK Used', 'Accessory'];

const Inventory: React.FC = () => {
  const { products } = useProducts();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.specs.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBuyClick = (product: ProductItem) => {
    const formattedPrice = formatCurrency(product.price);
    const message = `Hello HamzyOriginals, I am interested in buying the ${product.name} listed for ${formattedPrice}. Is it still available?`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    if (window.confirm(`Continue to WhatsApp to inquire about ${product.name}?`)) {
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Inventory</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of premium laptops, reliable UK-used machines, and essential accessories.
          </p>
        </div>

        {/* Controls Section (Filter & Search) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-8 sticky top-20 z-30">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            
            {/* Category Tabs */}
            <div className="flex overflow-x-auto pb-2 md:pb-0 w-full md:w-auto gap-2 scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-brand-blue text-white shadow-md transform scale-105'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat === 'New' || cat === 'UK Used' ? `${cat} Laptops` : cat === 'Accessory' ? 'Accessories' : cat}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-brand-blue focus:border-brand-blue sm:text-sm transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col group">
                <div className="relative h-56 bg-gray-200 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute top-2 left-2 text-white text-xs font-bold px-2 py-1 rounded shadow-sm ${
                    product.category === 'New' ? 'bg-green-600' : product.category === 'UK Used' ? 'bg-brand-blue' : 'bg-purple-600'
                  }`}>
                    {product.category}
                  </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{product.name}</h3>
                  <p className="text-xs text-gray-500 mb-4">{product.specs}</p>
                  
                  <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-lg font-bold text-brand-blue">
                      {formatCurrency(product.price)}
                    </span>
                    <button 
                      onClick={() => handleBuyClick(product)}
                      className="inline-flex items-center p-2 rounded-full bg-blue-50 text-brand-blue hover:bg-green-500 hover:text-white transition-colors" 
                      title="Buy on WhatsApp"
                    >
                      <MessageCircle size={18} className="mr-1" />
                      <span className="text-xs font-bold">Buy</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Filter size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-medium text-gray-900">No products found</h3>
            <p className="text-gray-500">Try adjusting your category or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;