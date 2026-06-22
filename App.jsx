import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, MapPin, Clock, Phone, ChevronRight, Star, Info, 
  MessageCircle, X, Send, Plus, Minus, Search, CheckCircle, 
  Bike, Store, CreditCard, Banknote, ShieldCheck, UserCog,
  Menu as MenuIcon
} from 'lucide-react';

// --- CONSTANTS & DATA ---
const COLORS = {
  maroon: '#7A1113',
  maroonLight: '#A41C1F',
  gold: '#D4AF37',
  goldLight: '#F3E5AB',
  cream: '#FDFBF7',
  green: '#15803D'
};

const BIZ_INFO = {
  name: 'Nilkanth Restaurant',
  nameGu: 'નીલકંઠ રેસ્ટોરન્ટ',
  tagline: 'Pure Kathiyawadi Gujarati Thali',
  taglineGu: 'પ્યોર કાઠીયાવાડી ગુજરાતી થાળી',
  address: 'G 9/8, Vraj Chowk, Sarthana Jakat Naka, Vrajbhoomi Ground, Nana Varachha, Surat, Gujarat 395013',
  phone1: '097238 26773',
  phone2: '98980 23024',
  whatsapp: '919898023024',
  hours: '11:00 AM – 9:30 PM'
};

const TRANSLATIONS = {
  en: {
    home: 'Home', menu: 'Menu', cart: 'Cart', about: 'About', 
    orderNow: 'Order Now', openNow: 'Open Now', closed: 'Closed',
    closesAt: 'Closes 9:30 PM', opensAt: 'Opens 11:00 AM',
    addToCart: 'Add', checkout: 'Checkout', delivery: 'Home Delivery',
    pickup: 'Self Pickup', subtotal: 'Subtotal', total: 'Total',
    searchMenu: 'Search menu...', bestseller: 'Bestseller',
    paymentMethod: 'Payment Method', cod: 'Cash on Delivery', online: 'Online/Card', gpay: 'Google Pay (UPI)',
    placeOrder: 'Place Order', orderSuccess: 'Order Placed Successfully!',
    adminDash: 'Admin Dashboard', availabilityNote: 'Note: Items subject to availability (જે આઈટમ હાજર માં હશે તે મળશે)',
    chatGreeting: 'Jai Swaminarayan! I am the Nilkanth Assistant. How can I help you today?'
  },
  gu: {
    home: 'હોમ', menu: 'મેનુ', cart: 'કાર્ટ', about: 'અમારા વિશે',
    orderNow: 'ઓર્ડર કરો', openNow: 'ખુલ્લું છે', closed: 'બંધ છે',
    closesAt: 'રાત્રે 9:30 વાગ્યે બંધ થશે', opensAt: 'સવારે 11:00 વાગ્યે ખુલશે',
    addToCart: 'ઉમેરો', checkout: 'ચેકઆઉટ', delivery: 'હોમ ડિલિવરી',
    pickup: 'જાતે લઇ જાઓ (Pickup)', subtotal: 'કુલ રકમ', total: 'કુલ',
    searchMenu: 'મેનુ માં શોધો...', bestseller: 'બેસ્ટસેલર',
    paymentMethod: 'પેમેન્ટ ની રીત', cod: 'કેશ ઓન ડિલિવરી', online: 'ઓનલાઈન/કાર્ડ', gpay: 'Google Pay (UPI)',
    placeOrder: 'ઓર્ડર કન્ફર્મ કરો', orderSuccess: 'ઓર્ડર સફળતાપૂર્વક લેવાઈ ગયો છે!',
    adminDash: 'એડમિન ડેશબોર્ડ', availabilityNote: 'નોંધ: જે આઈટમ હાજર માં હશે તે મળશે',
    chatGreeting: 'જય સ્વામિનારાયણ! હું નીલકંઠ આસિસ્ટન્ટ છું. હું તમારી કેવી રીતે મદદ કરી શકું?'
  }
};

const MENU_DATA = [
  {
    id: 'c1', title: 'Paneer Sabzi (1 Kg)', titleGu: 'પનીર સબ્જી (1 Kg)',
    items: [
      { id: 'p1', name: 'Paneer Tikka Masala', nameGu: 'પનીર ટીક્કા મસાલા', price: 380, bestseller: true },
      { id: 'p2', name: 'Paneer Kadai', nameGu: 'પનીર કડાઈ', price: 380 },
      { id: 'p3', name: 'Paneer Toofani', nameGu: 'પનીર તુફાની', price: 380 },
      { id: 'p4', name: 'Paneer Butter Masala', nameGu: 'પનીર બટર મસાલા', price: 380, bestseller: true },
      { id: 'p5', name: 'Paneer Handi', nameGu: 'પનીર હાંડી', price: 380 },
      { id: 'p6', name: 'Paneer Bhurji', nameGu: 'પનીર ભુરજી', price: 380 },
      { id: 'p7', name: 'Palak Paneer Masala', nameGu: 'પાલક પનીર મસાલા', price: 380 },
      { id: 'p8', name: 'Paneer Maharaja', nameGu: 'પનીર મહારાજા', price: 380 },
      { id: 'p9', name: 'Kaju Curry', nameGu: 'કાજુ કરી', price: 450 },
      { id: 'p10', name: 'Kaju Butter Masala', nameGu: 'કાજુ બટર મસાલા', price: 450 }
    ]
  },
  {
    id: 'c2', title: 'Breads (1 Piece)', titleGu: 'રોટી (1 Piece)',
    items: [
      { id: 'b1', name: 'Fulka Rotli', nameGu: 'ફુલકા રોટલી', price: 10 },
      { id: 'b2', name: 'Bhakhri', nameGu: 'ભાખરી', price: 10 },
      { id: 'b3', name: 'Paratha', nameGu: 'પરોઠા', price: 12 },
      { id: 'b4', name: 'Thepla', nameGu: 'થેપલા', price: 12 },
      { id: 'b5', name: 'Swami Rotli', nameGu: 'સ્વામી રોટલી', price: 15, bestseller: true },
      { id: 'b6', name: 'Tandoori Roti', nameGu: 'તંદુરી રોટી', price: 25 },
      { id: 'b7', name: 'Rotla', nameGu: 'રોટલા', price: 35, bestseller: true }
    ]
  },
  {
    id: 'c3', title: 'Soup', titleGu: 'સુપ',
    items: [
      { id: 's1', name: 'Tomato Soup', nameGu: 'ટોમેટો સુપ', price: 80 },
      { id: 's2', name: 'Veg Manchow Soup', nameGu: 'વેજ મનચાઉ સુપ', price: 80 }
    ]
  },
  {
    id: 'c4', title: 'Dal / Rice (1 Plate)', titleGu: 'દાળ/રાઈસ (1 Plate)',
    items: [
      { id: 'r1', name: 'Dal Bhaat', nameGu: 'દાળ ભાત', price: 50 },
      { id: 'r2', name: 'Kadhi-Khichdi', nameGu: 'કઢી-ખીચડી', price: 50, bestseller: true },
      { id: 'r3', name: 'Jeera Rice', nameGu: 'જીરા રાઈસ', price: 60 },
      { id: 'r4', name: 'Dal Fry', nameGu: 'દાળ ફ્રાય', price: 60 },
      { id: 'r5', name: 'Veg Pulav', nameGu: 'વેજ પુલાવ', price: 120, bestseller: true }
    ]
  },
  {
    id: 'c5', title: 'Sweets', titleGu: 'સ્વીટ્સ',
    items: [
      { id: 'sw1', name: 'Churma na Laddu', nameGu: 'ચુરમા ના લાડુ', price: 20, bestseller: true },
      { id: 'sw2', name: 'Gulab Jamun', nameGu: 'ગુલાબ જાંબુ', price: 30 },
      { id: 'sw3', name: 'Keri no Ras', nameGu: 'કેરી નો રસ', price: 40 },
      { id: 'sw4', name: 'Shikhand / Matho', nameGu: 'શ્રીખંડ / મઠો', price: 40 }
    ]
  },
  {
    id: 'c6', title: 'Sides & Beverages', titleGu: 'બેવરેજીસ',
    items: [
      { id: 'sd1', name: 'Roasted Papad', nameGu: 'રોસ્ટેડ પાપડ', price: 10 },
      { id: 'sd2', name: 'Salad', nameGu: 'સલાડ', price: 10 },
      { id: 'sd3', name: 'Bhungla', nameGu: 'ભુંગળા', price: 10 },
      { id: 'sd4', name: 'Chaas', nameGu: 'છાશ', price: 20 },
      { id: 'sd5', name: 'Fry Marcha', nameGu: 'ફ્રાય મરચા', price: 20 }
    ]
  },
  {
    id: 'c7', title: 'Nasto / Breakfast (1 Piece)', titleGu: 'નાસ્તો/બ્રેકફાસ્ટ',
    items: [
      { id: 'n1', name: 'Jumbo Vada Pav', nameGu: 'જમ્બો વડાપાઉં', price: 30, bestseller: true },
      { id: 'n2', name: 'Jumbo Dabeli', nameGu: 'જમ્બો દાબેલી', price: 35 },
      { id: 'n3', name: 'Dal Pakwan', nameGu: 'દાળ પકવાન', price: 60 }
    ]
  }
];

// --- COMPONENTS ---

export default function App() {
  const [lang, setLang] = useState('en');
  const [view, setView] = useState('home'); 
  const [cart, setCart] = useState({});
  const [chatOpen, setChatOpen] = useState(false);
  const [orders, setOrders] = useState([]); 
  const [outOfStock, setOutOfStock] = useState(['n3']); 
  const [activeOrder, setActiveOrder] = useState(null);
  
  const t = (key) => TRANSLATIONS[lang][key] || key;

  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const istTime = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
      const hours = istTime.getHours();
      const minutes = istTime.getMinutes();
      const timeVal = hours + minutes / 60;
      setIsOpen(timeVal >= 11 && timeVal < 21.5);
    };
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (item, qty = 1) => {
    setCart(prev => {
      const currentQty = prev[item.id]?.qty || 0;
      const newQty = currentQty + qty;
      if (newQty <= 0) {
        const newCart = { ...prev };
        delete newCart[item.id];
        return newCart;
      }
      return { ...prev, [item.id]: { ...item, qty: newQty } };
    });
  };

  const getCartTotal = () => {
    return Object.values(cart).reduce((total, item) => total + (item.price * item.qty), 0);
  };

  const getCartCount = () => {
    return Object.values(cart).reduce((total, item) => total + item.qty, 0);
  };

  const handleCheckout = (orderData) => {
    const newOrder = {
      id: 'ORD' + Math.floor(Math.random() * 10000),
      items: Object.values(cart),
      total: getCartTotal() + (orderData.deliveryType === 'delivery' ? 40 : 0),
      status: 'Preparing',
      time: new Date().toLocaleTimeString(),
      ...orderData
    };
    setOrders([newOrder, ...orders]);
    setActiveOrder(newOrder);
    setCart({});
    setView('confirm');
  };

  return (
    <div className="font-sans text-gray-800 bg-[#FDFBF7] min-h-screen pb-20 md:pb-0 flex flex-col">
      <header className="sticky top-0 z-40 bg-[#7A1113] text-[#FDFBF7] shadow-lg">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center border-2 border-[#FDFBF7]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7A1113" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="2 20 22 20 19 4 15 9 12 3 9 9 5 4 2 20" fill="#D4AF37"></polygon>
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-wide">{lang === 'en' ? BIZ_INFO.name : BIZ_INFO.nameGu}</h1>
              <p className="text-[10px] text-[#F3E5AB] opacity-90">{lang === 'en' ? BIZ_INFO.tagline : BIZ_INFO.taglineGu}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
              className="text-xs font-semibold px-2 py-1 border border-[#D4AF37] text-[#D4AF37] rounded-md hover:bg-[#D4AF37] hover:text-[#7A1113] transition"
            >
              {lang === 'en' ? 'ગુ' : 'EN'}
            </button>
            <button className="relative" onClick={() => setView('cart')}>
              <ShoppingBag className="w-6 h-6 text-[#D4AF37]" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-2 bg-green-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#7A1113]">
                  {getCartCount()}
                </span>
              )}
            </button>
            <button className="md:hidden" onClick={() => setView('menu')}>
               <MenuIcon className="w-6 h-6 text-[#D4AF37]" />
            </button>
          </div>
        </div>
      </header>

      <div className="bg-[#D4AF37] text-[#7A1113] text-xs font-bold text-center py-1.5 px-4 animate-pulse">
        Special Notice: Festival hours might differ (e.g. Ashura). Please call to confirm!
      </div>

      <main className="flex-grow max-w-4xl mx-auto w-full">
        {view === 'home' && <HomeView setView={setView} t={t} isOpen={isOpen} lang={lang} />}
        {view === 'menu' && <MenuView t={t} cart={cart} addToCart={addToCart} outOfStock={outOfStock} lang={lang} />}
        {view === 'cart' && <CartView t={t} cart={cart} addToCart={addToCart} getCartTotal={getCartTotal} setView={setView} lang={lang} />}
        {view === 'checkout' && <CheckoutView t={t} getCartTotal={getCartTotal} handleCheckout={handleCheckout} setView={setView} />}
        {view === 'confirm' && <ConfirmView t={t} activeOrder={activeOrder} setView={setView} />}
        {view === 'admin' && <AdminView t={t} orders={orders} outOfStock={outOfStock} setOutOfStock={setOutOfStock} lang={lang} />}
      </main>

      <footer className="bg-gray-900 text-gray-300 py-8 px-4 mt-8 md:mt-12">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-[#D4AF37] font-bold text-lg mb-3">{BIZ_INFO.name}</h3>
            <p className="text-sm mb-4">{BIZ_INFO.address}</p>
            <div className="flex gap-2 text-sm mb-2">
              <Phone className="w-4 h-4 text-[#D4AF37]" /> {BIZ_INFO.phone1}, {BIZ_INFO.phone2}
            </div>
            <div className="flex gap-2 text-sm">
              <Clock className="w-4 h-4 text-[#D4AF37]" /> {BIZ_INFO.hours} Daily
            </div>
          </div>
          <div>
            <h3 className="text-[#D4AF37] font-bold text-lg mb-3">Links</h3>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setView('home')} className="hover:text-white">Home</button></li>
              <li><button onClick={() => setView('menu')} className="hover:text-white">Menu</button></li>
              <li><button onClick={() => setView('cart')} className="hover:text-white">Cart</button></li>
              <li><button onClick={() => setView('admin')} className="hover:text-white flex items-center gap-1 opacity-50"><UserCog className="w-3 h-3"/> Admin</button></li>
            </ul>
          </div>
          <div>
             <h3 className="text-[#D4AF37] font-bold text-lg mb-3">Location</h3>
             <div className="w-full h-32 bg-gray-700 rounded-lg flex items-center justify-center overflow-hidden border border-gray-600 relative">
                <MapPin className="w-8 h-8 text-[#D4AF37] absolute z-10" />
                <div className="w-full h-full opacity-20" style={{backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
             </div>
          </div>
        </div>
        <div className="max-w-4xl mx-auto mt-8 pt-4 border-t border-gray-800 text-center text-xs opacity-60">
          © 2026 Nilkanth Restaurant. All rights reserved.
        </div>
      </footer>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40 flex justify-around p-2">
        <button onClick={() => setView('home')} className={`flex flex-col items-center p-2 ${view === 'home' ? 'text-[#7A1113]' : 'text-gray-500'}`}>
          <Store className="w-5 h-5" />
          <span className="text-[10px] mt-1 font-medium">{t('home')}</span>
        </button>
        <button onClick={() => setView('menu')} className={`flex flex-col items-center p-2 ${view === 'menu' ? 'text-[#7A1113]' : 'text-gray-500'}`}>
          <MenuIcon className="w-5 h-5" />
          <span className="text-[10px] mt-1 font-medium">{t('menu')}</span>
        </button>
        <button onClick={() => setView('cart')} className={`flex flex-col items-center p-2 relative ${view === 'cart' ? 'text-[#7A1113]' : 'text-gray-500'}`}>
          <ShoppingBag className="w-5 h-5" />
          {getCartCount() > 0 && (
            <span className="absolute top-1 right-2 bg-green-600 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
              {getCartCount()}
            </span>
          )}
          <span className="text-[10px] mt-1 font-medium">{t('cart')}</span>
        </button>
      </div>

      <ChatbotWidget open={chatOpen} setOpen={setChatOpen} t={t} setView={setView} />
    </div>
  );
}

function HomeView({ setView, t, isOpen, lang }) {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="relative w-full h-64 md:h-96 bg-[#7A1113] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-20 flex flex-wrap gap-4 p-4 justify-center items-center pointer-events-none">
           <div className="w-32 h-32 rounded-full border-4 border-[#D4AF37]"></div>
           <div className="w-24 h-24 rounded-full border-4 border-[#D4AF37]"></div>
           <div className="w-40 h-40 rounded-full border-4 border-[#D4AF37]"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full mb-4 border border-[#D4AF37]/30">
            <span className={`w-2.5 h-2.5 rounded-full ${isOpen ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></span>
            <span className="text-white text-xs font-semibold tracking-wide">
              {isOpen ? `${t('openNow')} • ${t('closesAt')}` : `${t('closed')} • ${t('opensAt')}`}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-[#FDFBF7] mb-2 drop-shadow-md font-serif">
            {lang === 'en' ? 'Authentic Kathiyawadi' : 'અસલ કાઠીયાવાડી સ્વાદ'}
          </h2>
          <p className="text-[#D4AF37] text-lg md:text-xl font-medium mb-8 max-w-lg mx-auto">
            {lang === 'en' ? 'Experience the royal taste of Gujarat, straight to your home.' : 'ગુજરાત નો શાહી સ્વાદ, હવે તમારા ઘરે.'}
          </p>
          <button 
            onClick={() => setView('menu')}
            className="bg-[#D4AF37] text-[#7A1113] px-8 py-3 rounded-full font-bold text-lg shadow-[0_4px_14px_0_rgba(212,175,55,0.39)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.23)] hover:bg-[#F3E5AB] transition-all transform hover:-translate-y-1"
          >
            {t('orderNow')} <ChevronRight className="inline w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="max-w-3xl mx-auto -mt-6 relative z-20 bg-white rounded-xl shadow-lg p-4 flex justify-around text-center border border-gray-100 mx-4 md:mx-auto">
         <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-green-50 text-green-700 rounded-full flex items-center justify-center mb-1">
              <div className="w-4 h-4 border-2 border-green-700 p-0.5 rounded-sm flex items-center justify-center"><div className="w-2 h-2 bg-green-700 rounded-full"></div></div>
            </div>
            <span className="text-xs font-bold text-gray-700">100% Veg</span>
         </div>
         <div className="w-px bg-gray-200"></div>
         <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-[#7A1113]/10 text-[#7A1113] rounded-full flex items-center justify-center mb-1">
              <Bike className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-gray-700">Fast Delivery</span>
         </div>
         <div className="w-px bg-gray-200"></div>
         <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-[#D4AF37]/20 text-[#9A7F27] rounded-full flex items-center justify-center mb-1">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-gray-700">Premium Quality</span>
         </div>
      </div>
      <div className="py-10 px-4">
        <h3 className="text-2xl font-bold text-[#7A1113] text-center mb-6 border-b-2 border-[#D4AF37] w-fit mx-auto pb-2">
          {lang === 'en' ? 'Our Bestsellers' : 'અમારા બેસ્ટસેલર્સ'}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MENU_DATA.flatMap(c => c.items).filter(i => i.bestseller).slice(0, 4).map(item => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full mb-3 flex items-center justify-center text-[#7A1113] shadow-inner">
                 <Store className="w-8 h-8 opacity-20" />
              </div>
              <h4 className="font-bold text-sm text-gray-800 line-clamp-2 min-h-[40px]">{lang === 'en' ? item.name : item.nameGu}</h4>
              <p className="text-[#7A1113] font-bold mt-1">₹{item.price}</p>
              <button onClick={() => setView('menu')} className="mt-3 text-xs bg-[#7A1113] text-white px-4 py-1.5 rounded-full hover:bg-[#A41C1F] transition">{t('addToCart')}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MenuView({ t, cart, addToCart, outOfStock, lang }) {
  const [searchTerm, setSearchTerm] = useState('');
  return (
    <div className="p-4 md:py-8 animate-in slide-in-from-right duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-[#7A1113]">{t('menu')}</h2>
        <input type="text" placeholder={t('searchMenu')} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-48 bg-white border border-gray-300 rounded-full py-2 pl-4 pr-4 text-sm focus:outline-none focus:border-[#D4AF37]" />
      </div>
      <div className="space-y-8">
        {MENU_DATA.map(category => {
          const filteredItems = category.items.filter(i => i.name.toLowerCase().includes(searchTerm.toLowerCase()));
          if (filteredItems.length === 0) return null;
          return (
            <div key={category.id}>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{lang === 'en' ? category.title : category.titleGu}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredItems.map(item => {
                  const isOOS = outOfStock.includes(item.id);
                  const cartQty = cart[item.id]?.qty || 0;
                  return (
                    <div key={item.id} className={`bg-white p-4 rounded-xl border flex justify-between items-center ${isOOS ? 'opacity-60' : ''}`}>
                      <div>
                        <h4 className="font-bold text-gray-800">{lang === 'en' ? item.name : item.nameGu}</h4>
                        <p className="text-sm font-bold text-[#7A1113]">₹{item.price}</p>
                      </div>
                      {!isOOS && (
                        cartQty > 0 ? (
                           <div className="flex items-center gap-3 bg-[#7A1113] text-white rounded-lg px-2 py-1"><button onClick={() => addToCart(item, -1)}>-</button><span>{cartQty}</span><button onClick={() => addToCart(item, 1)}>+</button></div>
                        ) : <button onClick={() => addToCart(item, 1)} className="border border-[#7A1113] text-[#7A1113] px-4 py-1 rounded-lg font-bold">{t('addToCart')}</button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CartView({ t, cart, addToCart, getCartTotal, setView, lang }) {
  const cartItems = Object.values(cart);
  if (cartItems.length === 0) return <div className="p-8 text-center">Cart is empty. <button onClick={() => setView('menu')} className="text-[#7A1113] font-bold">Go to Menu</button></div>;
  return (
    <div className="p-4 md:py-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-[#7A1113] mb-6">{t('cart')}</h2>
      <ul className="divide-y mb-6">
        {cartItems.map(item => <li key={item.id} className="flex justify-between py-4"><div>{lang === 'en' ? item.name : item.nameGu} x {item.qty}</div><div className="font-bold">₹{item.price * item.qty}</div></li>)}
      </ul>
      <div className="font-bold text-xl mb-6">Total: ₹{getCartTotal()}</div>
      <button onClick={() => setView('checkout')} className="w-full bg-[#D4AF37] text-white py-3 rounded-xl font-bold">{t('checkout')}</button>
    </div>
  );
}

function CheckoutView({ t, getCartTotal, handleCheckout, setView }) {
  const [form, setForm] = useState({ name: '', phone: '', deliveryType: 'delivery', paymentMethod: 'cod' });
  const submit = (e) => { e.preventDefault(); handleCheckout(form); };
  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6">{t('checkout')}</h2>
      <form onSubmit={submit} className="space-y-4">
        <input placeholder="Name" required onChange={e => setForm({...form, name: e.target.value})} className="w-full p-3 border rounded" />
        <input placeholder="Phone" required onChange={e => setForm({...form, phone: e.target.value})} className="w-full p-3 border rounded" />
        <button type="submit" className="w-full bg-[#7A1113] text-white py-3 rounded">{t('placeOrder')}</button>
      </form>
    </div>
  );
}

function ConfirmView({ t, activeOrder, setView }) {
  return (
    <div className="p-8 text-center">
       <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
       <h2 className="text-2xl font-bold mb-2">{t('orderSuccess')}</h2>
       <p>Order ID: {activeOrder?.id}</p>
       <button onClick={() => setView('home')} className="mt-6 bg-[#7A1113] text-white px-6 py-2 rounded">Back Home</button>
    </div>
  );
}

function AdminView({ t, orders, outOfStock, setOutOfStock, lang }) {
  return (
    <div className="p-4 max-w-2xl mx-auto">
       <h2 className="text-2xl font-bold mb-6">{t('adminDash')}</h2>
       {orders.map(o => <div key={o.id} className="p-4 bg-white border mb-4">{o.id} - ₹{o.total} - {o.status}</div>)}
    </div>
  );
}

function ChatbotWidget({ open, setOpen, t, setView }) {
  return open ? (
    <div className="fixed bottom-24 right-4 w-72 h-80 bg-white border shadow-2xl rounded-2xl flex flex-col">
       <div className="bg-[#7A1113] p-4 text-white flex justify-between"><span>Support</span><button onClick={() => setOpen(false)}><X/></button></div>
       <div className="flex-grow p-4 overflow-y-auto">{t('chatGreeting')}</div>
    </div>
  ) : <button onClick={() => setOpen(true)} className="fixed bottom-6 right-6 w-14 h-14 bg-[#7A1113] text-[#D4AF37] rounded-full flex items-center justify-center"><MessageCircle /></button>;
}