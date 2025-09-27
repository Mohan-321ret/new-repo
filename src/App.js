import React, { useState, useMemo, useEffect, useRef } from 'react';
import LoginPage from './LoginPage';
import { Search, Zap, Star, Package, TrendingUp, ShoppingCart, X, Plus, Minus, User, History, Settings, LogOut, MapPin, CreditCard, ChevronDown, CheckCircle, Truck, Clock, Sun, Moon, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

// --- Mock Data ---
const mockProducts = [
  { id: 1, name: 'ELE-1 by Inc', category: 'Electronics', price: 49.27, stock: 78, img: '🔌', tags: ['electronics', 'new'], description: 'High-quality electronic accessory to complement your devices. Built for durability and performance.' },
  { id: 2, name: 'ELE-2 by LLC', category: 'Electronics', price: 29.65, stock: 120, img: '🎧', tags: ['electronics', 'audio'], description: 'Experience crisp and clear audio with these modern electronic accessories. Perfect for music and calls.' },
  { id: 3, name: 'FAS-3 by PLC', category: 'Fashion', price: 55.60, stock: 65, img: '👕', tags: ['fashion', 'apparel'], description: 'Stay in style with this trendy fashion item. Made from premium materials for ultimate comfort.' },
  { id: 4, name: 'BEV-4 by and Sons', category: 'Beverages', price: 111.99, stock: 40, img: '🥤', tags: ['beverages', 'refreshing'], description: 'A refreshing beverage to quench your thirst and delight your senses. Serve chilled for the best experience.' },
  { id: 5, name: 'STA-5 by LLC', category: 'Stationery', price: 27.46, stock: 200, img: '✏️', tags: ['stationery', 'office'], description: 'Essential stationery for your office or school needs. High-quality and reliable for daily use.' },
  { id: 6, name: 'ELE-6 by LLC', category: 'Electronics', price: 27.46, stock: 150, img: '🖱️', tags: ['electronics', 'computer'], description: 'Enhance your productivity with this reliable electronic accessory. Designed for comfort and efficiency.' },
  { id: 7, name: 'STA-7 by and Sons', category: 'Stationery', price: 117.14, stock: 90, img: '📓', tags: ['stationery', 'premium'], description: 'Premium stationery set for professionals and students. Includes everything you need to stay organized.' },
  { id: 8, name: 'HEA-8 by PLC', category: 'Health', price: 61.19, stock: 85, img: '⚕️', tags: ['health', 'wellness'], description: 'Support your health and wellness with this essential product. Made from trusted ingredients.' },
  { id: 9, name: 'PER-9 by PLC', category: 'Personal Care', price: 22.75, stock: 110, img: '🧴', tags: ['personalcare', 'skincare'], description: 'Gentle and effective personal care product for your daily routine. Leaves you feeling fresh and clean.' },
  { id: 10, name: 'STA-10 by LLC', category: 'Stationery', price: 51.11, stock: 130, img: '📎', tags: ['stationery', 'essentials'], description: 'A complete collection of stationery essentials to keep your workspace tidy and efficient.' },
  { id: 11, name: 'SNA-11 by Group', category: 'Snacks', price: 22.86, stock: 300, img: '🍿', tags: ['snacks', 'tasty'], description: 'A delicious and crunchy snack for any time of the day. Perfect for sharing with friends and family.' },
  { id: 12, name: 'HEA-12 by LLC', category: 'Health', price: 22.81, stock: 180, img: '💊', tags: ['health', 'vitamins'], description: 'Boost your well-being with our range of health products. Your daily dose of essential nutrients.' },
  { id: 13, name: 'KIT-13 by and Sons', category: 'Kitchen', price: 40.19, stock: 70, img: '🍳', tags: ['kitchen', 'utensils'], description: 'Durable and stylish kitchenware to make your cooking experience enjoyable. A must-have for every home chef.' },
  { id: 14, name: 'BEV-14 by Ltd', category: 'Beverages', price: 7.17, stock: 500, img: '🧃', tags: ['beverages', 'juice'], description: 'A tasty and convenient beverage, perfect for on-the-go refreshment. Available in various flavors.' },
  { id: 15, name: 'FAS-15 by PLC', category: 'Fashion', price: 88.48, stock: 55, img: '👜', tags: ['fashion', 'accessories'], description: 'Complete your look with this elegant fashion accessory. A perfect blend of style and functionality.' },
  { id: 16, name: 'SNA-16 by LLC', category: 'Snacks', price: 4.41, stock: 600, img: '🥨', tags: ['snacks', 'salty'], description: 'The perfect savory snack to satisfy your cravings. Ideal for parties or a quick bite.' },
  { id: 17, name: 'ELE-17 by PLC', category: 'Electronics', price: 115.30, stock: 45, img: '📷', tags: ['electronics', 'camera'], description: 'Capture your precious moments with this high-performance electronic device. User-friendly and packed with features.' },
  { id: 18, name: 'SNA-18 by Group', category: 'Snacks', price: 13.56, stock: 450, img: '🍬', tags: ['snacks', 'sweet'], description: 'A delightful sweet treat to brighten your day. Made with high-quality ingredients for a rich taste.' },
  { id: 19, name: 'PER-19 by and Sons', category: 'Personal Care', price: 6.35, stock: 250, img: '🧼', tags: ['personalcare', 'hygiene'], description: 'Basic personal care essentials for daily hygiene. Gentle on the skin and effective.' },
  { id: 20, name: 'KIT-20 by Group', category: 'Kitchen', price: 34.42, stock: 95, img: '🔪', tags: ['kitchen', 'tools'], description: 'High-quality kitchen tools designed to make your food preparation easier and faster.' },
  { id: 21, name: 'Festive Gift Hamper', category: 'Gifts', price: 599.00, stock: 50, img: '🎁', description: 'A curated hamper with assorted sweets, nuts, and a decorative candle. Perfect for Diwali gifting.' },
  { id: 22, name: 'Silk Saree', category: 'Fashion', price: 1250.00, stock: 30, img: '🥻', description: 'An elegant silk saree, perfect for festive occasions and celebrations. Available in various colors.' },
  { id: 23, name: 'LED String Lights', category: 'Household', price: 250.00, stock: 100, img: '✨', description: 'Brighten up your home with these beautiful LED string lights. Ideal for decorating during festivals.' },
  { id: 24, name: 'Cashew & Almond Mix', category: 'Snacks', price: 450.00, stock: 80, img: '🌰', description: 'A premium mix of roasted cashews and almonds. A healthy and delicious snack for the festive season.' },
  { id: 25, name: 'Puja Thali Set', category: 'Household', price: 350.00, stock: 60, img: '🕉️', description: 'A complete puja thali set with all the essentials for your festive rituals.' }
];

const mockUser = {
  name: 'Mahesh Kumar',
  email: 'retailer-mahesh@example.com',
  address: '123, Bazaar Street, Coimbatore, Tamil Nadu, 641001',
  spentAmount: 75890.50,
  avatar: '/Gemini_Generated_Image_vg6bimvg6bimvg6b.png' // <-- updated image path
};

const mockOrders = [
    { 
        id: 'QWP-84351', 
        date: '2023-10-15', 
        status: 'Delivered', 
        total: 1446.00,
        items: [
            { ...mockProducts[5], quantity: 5 },
            { ...mockProducts[1], quantity: 3 },
            { ...mockProducts[4], quantity: 4 },
        ]
    },
    { 
        id: 'QWP-83992', 
        date: '2023-09-28', 
        status: 'Delivered', 
        total: 940.50,
        items: [
            { ...mockProducts[0], quantity: 2 },
            { ...mockProducts[6], quantity: 1 },
            { ...mockProducts[2], quantity: 6 },
        ]
    },
     { 
        id: 'QWP-91023', 
        date: '2023-11-02', 
        status: 'Shipped', 
        total: 790.00,
        items: [
            { ...mockProducts[8], quantity: 2 },
            { ...mockProducts[11], quantity: 1 },
            { ...mockProducts[7], quantity: 4 },
        ]
    },
];

const categories = [
    { name: 'Electronics', img: '🔌' },
    { name: 'Fashion', img: '👕' },
    { name: 'Beverages', img: '🥤' },
    { name: 'Stationery', img: '✏️' },
    { name: 'Health', img: '⚕️' },
    { name: 'Personal Care', img: '🧴' },
    { name: 'Snacks', img: '🍿' },
    { name: 'Kitchen', img: '🍳' },
    { name: 'Gifts', img: '🎁' },
    { name: 'Household', img: '🏠' },
];

const recommendationSections = {
  frequentlyPurchased: { title: 'Frequently Purchased', icon: <Star className="w-6 h-6" />, ids: [2, 3, 5, 4, 12, 16] },
  recommendedForYou: { title: 'AI Recommendations for You', icon: <Zap className="w-6 h-6" />, ids: [1, 6, 8, 11, 14, 18, 19] },
  trendingInArea: { title: 'Trending in Your Area', icon: <TrendingUp className="w-6 h-6" />, ids: [7, 10, 12, 9, 15, 20] },
  seasonalProducts: { title: 'Seasonal Products', icon: <Sparkles className="w-6 h-6" />, ids: [21, 22, 23, 24, 25, 18] },
  newArrivals: { title: 'New Arrivals', icon: <Package className="w-6 h-6" />, ids: [9, 11, 1, 7, 13, 17] },
};

// --- Components ---

const ProductDetailModal = ({ isOpen, onClose, product, onAddToCart }) => {
  if (!isOpen) return null;

  const handleAddToCartClick = () => {
    onAddToCart(product);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg relative transform transition-all duration-300 scale-95 animate-slide-up flex flex-col max-h-[90vh]">
        <header className="flex items-center justify-end p-4 border-b border-gray-200 dark:border-gray-700">
          <button onClick={onClose} className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-800 dark:hover:text-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>
        
        <div className="p-8 text-center overflow-y-auto">
            <div className="text-8xl bg-gray-100 dark:bg-gray-700 w-40 h-40 mx-auto rounded-2xl flex items-center justify-center mb-6">
                {product.img}
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{product.name}</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-2">{product.category}</p>
            <p className="text-2xl font-bold text-[#2596be] mb-4">₹{product.price.toFixed(2)}</p>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-left">{product.description}</p>
        </div>

        <footer className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl flex gap-4 mt-auto">
            <button 
                onClick={handleAddToCartClick}
                style={{ backgroundColor: '#DE3163' }}
                className="flex-1 text-white font-bold py-3 rounded-lg hover:bg-pink-600 transition-colors duration-300 flex items-center justify-center gap-2"
            >
                <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
            <button 
                onClick={onClose}
                className="flex-1 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors duration-300"
            >
                Close
            </button>
        </footer>
      </div>
    </div>
  );
};

const SettingsModal = ({ isOpen, onClose, user, onSaveAddress, theme, onChangeTheme }) => {
    const [address, setAddress] = useState(user.address);

    if (!isOpen) return null;

    const handleSave = () => {
        onSaveAddress(address);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg relative transform transition-all duration-300 scale-95 animate-slide-up flex flex-col">
                <header className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Settings</h2>
                    <button onClick={onClose} className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-800 dark:hover:text-gray-100">
                        <X className="w-6 h-6" />
                    </button>
                </header>

                <div className="p-8 space-y-8">
                    <div>
                        <label className="font-semibold text-gray-800 dark:text-gray-200 block mb-2">Delivery Address</label>
                        <textarea
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 border-2 border-gray-300 dark:border-gray-600 focus:border-[#2596be] dark:focus:border-[#2596be] rounded-lg p-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#2596be]/50"
                            rows="3"
                        ></textarea>
                         <button onClick={handleSave} className="mt-3 bg-[#2596be] text-white font-bold py-2 px-5 rounded-lg hover:bg-[#1e7898] transition-colors duration-300">
                            Save Address
                        </button>
                    </div>
                    <div>
                        <label className="font-semibold text-gray-800 dark:text-gray-200 block mb-2">Theme</label>
                        <div className="flex gap-4">
                            <button 
                                onClick={() => onChangeTheme('light')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 transition-all ${theme === 'light' ? 'bg-[#2596be] text-white border-[#2596be]' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-[#2596be]/50'}`}
                            >
                                <Sun className="w-5 h-5" /> Light
                            </button>
                            <button 
                                onClick={() => onChangeTheme('dark')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 transition-all ${theme === 'dark' ? 'bg-[#2596be] text-white border-[#2596be]' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-[#2596be]/50'}`}
                            >
                                <Moon className="w-5 h-5" /> Dark
                            </button>
                        </div>
                    </div>
                </div>

                <footer className="p-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl text-right">
                    <button onClick={onClose} className="bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors duration-300">
                        Done
                    </button>
                </footer>
            </div>
        </div>
    );
};

const OrderStatus = ({ status }) => {
    const statusMap = {
        Delivered: { icon: <CheckCircle className="w-5 h-5" />, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/50' },
        Shipped: { icon: <Truck className="w-5 h-5" />, color: 'text-[#2596be]', bg: 'bg-[#2596be]/20' },
        Processing: { icon: <Clock className="w-5 h-5" />, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/50' },
    };
    const { icon, color, bg } = statusMap[status] || statusMap.Processing;
    return (
        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${color} ${bg}`}>
            {icon} {status}
        </span>
    );
};

const OrderHistoryModal = ({ isOpen, onClose, orders }) => {
    const [expandedOrderId, setExpandedOrderId] = useState(null);

    if (!isOpen) return null;

    const toggleOrder = (orderId) => {
        setExpandedOrderId(prevId => (prevId === orderId ? null : orderId));
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl relative transform transition-all duration-300 scale-95 animate-slide-up flex flex-col max-h-[90vh]">
                <header className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Order History</h2>
                    <button onClick={onClose} className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-800 dark:hover:text-gray-100">
                        <X className="w-6 h-6" />
                    </button>
                </header>

                <div className="p-6 overflow-y-auto">
                    {orders.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-center py-10">You have no past orders.</p>
                    ) : (
                        <ul className="space-y-4">
                            {orders.map(order => (
                                <li key={order.id} className="bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                                    <div className="flex items-center justify-between p-4 cursor-pointer" onClick={() => toggleOrder(order.id)}>
                                        <div>
                                            <p className="font-bold text-gray-800 dark:text-gray-200">Order ID: {order.id}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{order.date}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <p className="font-bold text-lg text-[#2596be]">₹{order.total.toFixed(2)}</p>
                                            <OrderStatus status={order.status} />
                                            <ChevronDown className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${expandedOrderId === order.id ? 'rotate-180' : ''}`} />
                                        </div>
                                    </div>
                                    {expandedOrderId === order.id && (
                                        <div className="bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700 animate-fade-in-down">
                                            <h4 className="font-semibold mb-3 text-gray-700 dark:text-gray-200">Items in this order:</h4>
                                            <ul className="space-y-3">
                                                {order.items.map(item => (
                                                    <li key={item.id} className="flex items-center gap-4">
                                                        <div className="text-3xl bg-gray-100 dark:bg-gray-700 p-2 rounded-md">{item.img}</div>
                                                        <div className="flex-grow">
                                                            <p className="font-semibold text-gray-800 dark:text-gray-200">{item.name}</p>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">₹{item.price.toFixed(2)} x {item.quantity}</p>
                                                        </div>
                                                        <p className="font-bold text-gray-800 dark:text-gray-200">₹{(item.price * item.quantity).toFixed(2)}</p>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <footer className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl text-right flex-shrink-0">
                    <button onClick={onClose} className="bg-[#2596be] text-white font-bold py-2 px-6 rounded-lg hover:bg-[#1e7898] transition-colors duration-300">
                        Close
                    </button>
                </footer>
            </div>
        </div>
    );
};

const ProfileModal = ({ isOpen, onClose, user }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg relative transform transition-all duration-300 scale-95 animate-slide-up">
        <header className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">My Profile</h2>
          <button onClick={onClose} className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-800 dark:hover:text-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>

        <div className="p-8">
          <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6 mb-8">
            <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-[#2596be] object-cover" />
            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{user.name}</h3>
              <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
            </div>
          </div>
          <div className="space-y-4">
             <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <MapPin className="w-6 h-6 text-[#2596be] mt-1 flex-shrink-0" />
                <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">Address</p>
                    <p className="text-gray-600 dark:text-gray-300">{user.address}</p>
                </div>
             </div>
             <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <CreditCard className="w-6 h-6 text-[#2596be] mt-1 flex-shrink-0" />
                <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">Total Spent</p>
                    <p className="text-gray-600 dark:text-gray-300 text-xl font-bold">₹{user.spentAmount.toLocaleString('en-IN')}</p>
                </div>
             </div>
          </div>
        </div>

        <footer className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl text-right">
            <button onClick={onClose} className="bg-[#2596be] text-white font-bold py-2 px-6 rounded-lg hover:bg-[#1e7898] transition-colors duration-300">
                Close
            </button>
        </footer>
      </div>
    </div>
  );
};

const ProfileDropdown = ({ isOpen, onProfileClick, onHistoryClick, onSettingsClick }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute top-14 right-0 w-60 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden animate-fade-in-down">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <p className="font-bold text-gray-800 dark:text-gray-100">Retailer Inc.</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">retailer-mahesh@example.com</p>
      </div>
      <ul className="py-2">
        <li onClick={onProfileClick} className="flex items-center gap-3 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors duration-150">
          <User className="w-5 h-5 text-gray-500 dark:text-gray-400" /> My Profile
        </li>
        <li onClick={onHistoryClick} className="flex items-center gap-3 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors duration-150">
          <History className="w-5 h-5 text-gray-500 dark:text-gray-400" /> Order History
        </li>
        <li onClick={onSettingsClick} className="flex items-center gap-3 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors duration-150">
          <Settings className="w-5 h-5 text-gray-500 dark:text-gray-400" /> Settings
        </li>
      </ul>
      <div className="p-2 border-t border-gray-200 dark:border-gray-700">
         <button className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md cursor-pointer transition-colors duration-150">
           <LogOut className="w-5 h-5" /> Logout
         </button>
      </div>
    </div>
  );
};

const CategoryCard = ({ category }) => (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 text-center cursor-pointer flex flex-col items-center justify-center">
        <div className="bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 text-5xl mb-4">
            {category.img}
        </div>
        <h3 className="font-semibold text-gray-700 dark:text-gray-200 text-sm sm:text-base">{category.name}</h3>
    </div>
);

const CategorySection = ({ categories, onCategorySelect }) => (
  <section className="mb-12">
    <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">Categories</h2>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
      {categories.map(c => 
        <div key={c.name} onClick={() => onCategorySelect(c.name)}>
          <CategoryCard category={c} />
        </div>
      )}
    </div>
  </section>
);

const ProductCard = ({ product, onAddToCart, onProductSelect }) => {
    const handleButtonClick = (e) => {
        e.stopPropagation();
        onAddToCart(product);
    };

    return (
        <div 
            className="bg-transparent rounded-2xl p-4 flex flex-col group border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
            onClick={() => onProductSelect(product)}
        >
            <div className="relative">
              <div className="aspect-square w-full bg-[rgba(37,150,190)] rounded-xl flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300">
                {product.img}
              </div>
              <div className="absolute top-2 right-2 bg-white/90 text-[#1e7898] text-xs font-bold px-2 py-1 rounded-full">₹{product.price.toFixed(2)}</div>
            </div>
            <div className="flex-grow mt-4">
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 truncate">{product.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
            </div>
            <button
              onClick={handleButtonClick}
              style={{ backgroundColor: '#DE3163' }}
              className="w-full mt-4 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transform group-hover:scale-105 transition-transform duration-300 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-300/50 shadow-lg"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Cart</span>
            </button>
        </div>
    );
};

const RecommendationSection = ({ title, icon, products, onAddToCart, onProductSelect, onPrev, onNext, canGoPrev, canGoNext }) => (
  <section className="mb-12">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center">
        <span className="text-[#2596be]">{icon}</span>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 ml-3">{title}</h2>
      </div>
      <div className="flex gap-2">
        <button onClick={onPrev} disabled={!canGoPrev} className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={onNext} disabled={!canGoNext} className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map(p => p ? <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onProductSelect={onProductSelect} /> : null)}
    </div>
  </section>
);

const CartNotification = ({ item, visible, onDismiss }) => {
  if (!visible) return null;
  return (
    <div className="fixed bottom-5 right-5 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-4 rounded-xl shadow-2xl flex items-center gap-4 animate-fade-in-up border border-gray-200 dark:border-gray-700">
      <div className="text-2xl">{item.img}</div>
      <div>
        <p className="font-bold">{item.name} added to cart!</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">You have great taste.</p>
      </div>
      <button onClick={onDismiss} className="ml-4 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-100">&times;</button>
    </div>
  );
};

const CartSidebar = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveFromCart }) => {
  const subtotal = useMemo(() => 
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems]
  );
  const total = subtotal;

  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-gray-100 dark:bg-gray-900 shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <header className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Your Cart</h2>
            <button onClick={onClose} className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-800 dark:hover:text-gray-100">
              <X className="w-6 h-6" />
            </button>
          </header>

          <div className="flex-grow p-6 overflow-y-auto">
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 mt-20">
                <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
                <p className="text-lg">Your cart is empty.</p>
                <p>Add some products to get started!</p>
              </div>
            ) : (
              <ul className="space-y-4">
                {cartItems.map(item => (
                  <li key={item.id} className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm">
                    <div className="text-4xl bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">{item.img}</div>
                    <div className="flex-grow">
                      <p className="font-bold text-gray-800 dark:text-gray-100">{item.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">₹{item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1.5 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"><Minus className="w-4 h-4"/></button>
                      <span className="font-bold w-6 text-center text-gray-800 dark:text-gray-100">{item.quantity}</span>
                       <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1.5 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"><Plus className="w-4 h-4"/></button>
                    </div>
                    <button onClick={() => onRemoveFromCart(item.id)} className="text-gray-400 hover:text-red-500 p-1.5 rounded-md hover:bg-red-100 dark:hover:bg-red-900/20">
                      <X className="w-5 h-5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
          {cartItems.length > 0 && (
            <footer className="p-6 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 space-y-4">
              <div className="flex justify-between text-lg">
                <span className="text-gray-600 dark:text-gray-300">Subtotal</span>
                <span className="font-bold text-gray-800 dark:text-gray-100">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold">
                <span className="text-gray-800 dark:text-gray-100">Total</span>
                <span className="text-[#2596be]">₹{total.toFixed(2)}</span>
              </div>
              <button className="w-full bg-[#2596be] text-white font-bold py-3 rounded-xl hover:bg-[#1e7898] transition-colors duration-300">
                Proceed to Checkout
              </button>
            </footer>
          )}
        </div>
      </div>
    </div>
  );
};

const SearchSuggestions = ({ suggestions, onSelect, searchTerm }) => {
  if (!suggestions.length) return null;

  const getHighlightedText = (text, highlight) => {
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <strong key={i}>{part}</strong>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <ul className="absolute top-full left-0 right-0 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-2xl mt-2 shadow-lg z-50 overflow-hidden">
      {suggestions.map(product => (
        <li
          key={product.id}
          onClick={() => onSelect(product)}
          className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <div className="text-4xl bg-gray-100 dark:bg-gray-700 p-2 rounded-lg">
            {product.img}
          </div>
          <div>
            <p className="font-semibold text-gray-800 dark:text-gray-100">
              {getHighlightedText(product.name, searchTerm)}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {product.category}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [currentUser, setCurrentUser] = useState(mockUser);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isOrderHistoryModalOpen, setIsOrderHistoryModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [theme, setTheme] = useState('light');
  const [pagination, setPagination] = useState({
    frequentlyPurchased: 0,
    recommendedForYou: 0,
    trendingInArea: 0,
    seasonalProducts: 0,
    newArrivals: 0,
  });
  
  const PRODUCTS_PER_PAGE = 4;

  const profileRef = useRef(null);
  const searchRef = useRef(null);
  
  const sectionOrder = ['frequentlyPurchased', 'recommendedForYou', 'trendingInArea', 'seasonalProducts', 'newArrivals'];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSuggestionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
        setSuggestions([]);
        setIsSuggestionsOpen(false);
        return;
    }
    const filtered = mockProducts.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 5);
    setSuggestions(filtered);
    setIsSuggestionsOpen(true);
  }, [searchTerm]);

  const handlePaginate = (sectionKey, direction) => {
    setPagination(prev => {
        const currentStartIndex = prev[sectionKey];
        const newStartIndex = direction === 'next' ? currentStartIndex + PRODUCTS_PER_PAGE : currentStartIndex - PRODUCTS_PER_PAGE;
        return { ...prev, [sectionKey]: newStartIndex };
    });
  };

  const handleAddToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });

    setLastAddedItem(product);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };
  
  const handleProductSelect = (product) => {
    setSelectedProduct(product);
  };
  
  const handleSuggestionSelect = (product) => {
    setSearchTerm('');
    setSuggestions([]);
    setIsSuggestionsOpen(false);
    setSelectedProduct(product);
  };

  const handleSaveAddress = (newAddress) => {
    setCurrentUser(prevUser => ({...prevUser, address: newAddress}));
  };

  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const handleCategorySelect = (category) => {
    const validCategories = [...new Set(mockProducts.map(p => p.category))];
    if (validCategories.includes(category)) {
        setSelectedCategory(category);
        setSearchTerm('');
    } else {
        console.log("Selected category:", category);
        setSelectedCategory(null);
    }
  };

  const handleBackToHome = () => {
    setSearchTerm('');
    setSelectedCategory(null);
  };



  const filteredProducts = useMemo(() => {
    let products = mockProducts;
    if (selectedCategory) {
        products = products.filter(p => p.category === selectedCategory);
    }
    if (searchTerm && !isSuggestionsOpen) {
        products = products.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    return products;
  }, [searchTerm, selectedCategory, isSuggestionsOpen]);

  const totalCartItems = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const displayMode = (searchTerm && !isSuggestionsOpen) ? 'search' : selectedCategory ? 'category' : 'default';

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-12">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
               Qwipo B2B
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Your Personalized Retailer Dashboard</p>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              {totalCartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalCartItems}
                </span>
              )}
            </div>
            <div className="relative" ref={profileRef}>
              <img 
                src={currentUser.avatar} 
                alt="Retailer Profile" 
                className="w-10 h-10 rounded-full border-2 border-[#2596be] cursor-pointer object-cover"
                onClick={() => setIsProfileMenuOpen(prev => !prev)}
              />
              <ProfileDropdown 
                isOpen={isProfileMenuOpen} 
                onProfileClick={() => {
                  setIsProfileModalOpen(true);
                  setIsProfileMenuOpen(false);
                }} 
                onHistoryClick={() => {
                    setIsOrderHistoryModalOpen(true);
                    setIsProfileMenuOpen(false);
                }}
                onSettingsClick={() => {
                    setIsSettingsModalOpen(true);
                    setIsProfileMenuOpen(false);
                }}
              />
            </div>
          </div>
        </header>

        <div className="relative mb-12" ref={searchRef}>
          <div className="relative">
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setSelectedCategory(null); }}
              onFocus={() => setIsSuggestionsOpen(true)}
              className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 border-2 border-gray-300 dark:border-gray-600 focus:border-[#2596be] dark:focus:border-[#2596be] rounded-full py-3 pl-12 pr-4 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#2596be]/50"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
          </div>
          {isSuggestionsOpen && <SearchSuggestions suggestions={suggestions} onSelect={handleSuggestionSelect} searchTerm={searchTerm} />}
        </div>

        <main>
          {displayMode === 'default' && (
            <>
              <CategorySection categories={categories} onCategorySelect={handleCategorySelect} />
              {sectionOrder.map(key => {
                const section = recommendationSections[key];
                const startIndex = pagination[key];
                const totalProducts = section.ids.length;
                const paginatedProducts = section.ids
                    .slice(startIndex, startIndex + PRODUCTS_PER_PAGE)
                    .map(id => mockProducts.find(p => p.id === id));
                return (
                  <RecommendationSection
                    key={key}
                    title={section.title}
                    icon={section.icon}
                    products={paginatedProducts}
                    onAddToCart={handleAddToCart}
                    onProductSelect={handleProductSelect}
                    onPrev={() => handlePaginate(key, 'prev')}
                    onNext={() => handlePaginate(key, 'next')}
                    canGoPrev={startIndex > 0}
                    canGoNext={startIndex + PRODUCTS_PER_PAGE < totalProducts}
                  />
                );
              })}
            </>
          )}

          {(displayMode === 'search' || displayMode === 'category') && (
            <div>
              <div className="flex items-center gap-4 mb-8">
                <button
                  onClick={handleBackToHome}
                  className="flex items-center gap-2 px-4 py-2 font-semibold text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Back</span>
                </button>
                <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                  {displayMode === 'search' ? `Search: "${searchTerm}"` : selectedCategory}
                </h2>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredProducts.map(p => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onAddToCart={handleAddToCart}
                      onProductSelect={handleProductSelect}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-xl text-gray-500 dark:text-gray-400">No products found for your query.</p>
                </div>
              )}
            </div>
          )}
        </main>

        <CartNotification 
          item={lastAddedItem}
          visible={showNotification}
          onDismiss={() => setShowNotification(false)} 
        />
        
        <CartSidebar
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveFromCart={handleRemoveFromCart}
        />

        <ProfileModal 
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          user={currentUser}
        />

        <OrderHistoryModal
            isOpen={isOrderHistoryModalOpen}
            onClose={() => setIsOrderHistoryModalOpen(false)}
            orders={mockOrders}
        />

        <SettingsModal
            isOpen={isSettingsModalOpen}
            onClose={() => setIsSettingsModalOpen(false)}
            user={currentUser}
            onSaveAddress={handleSaveAddress}
            theme={theme}
            onChangeTheme={setTheme}
        />

        <ProductDetailModal
            isOpen={!!selectedProduct}
            onClose={() => setSelectedProduct(null)}
            product={selectedProduct}
            onAddToCart={handleAddToCart}
        />
        
        <footer className="text-center mt-16 text-gray-500 dark:text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Qwipo. Revolutionizing B2B Commerce.</p>
        </footer>
      </div>
    </div>
  );
}