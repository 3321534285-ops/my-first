import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Star, MessageCircle, BookOpen, Eye, Heart, ThumbsUp } from 'lucide-react';

// --- Types ---
type Tab = 'Home' | 'Products' | 'Reviews' | 'Brand';

interface Product {
  id: number;
  name: string;
  price: number | string;
  rating: number;
  category: string;
  image: string;
  bgColor: string;
  likes?: number;
}

interface Review {
  id: number;
  name: string;
  text: string;
  rating: number;
  avatarColor: string;
  likes?: number;
}

// --- Mock Data ---
const PRODUCTS: Product[] = [
  { id: 1, name: "蕾丝边吊带上衣\n碎花半身裙", price: "99\n179", rating: 4.9, category: "Accessories", image: "/健一1.jpg", bgColor: "bg-[#ffe4e6]", likes: 128 },
  { id: 2, name: "格纹撞色吊带背心\n格纹拼接牛仔裤", price: "149\n229", rating: 4.9, category: "Accessories", image: "/健一2.jpg", bgColor: "bg-[#ffe4e6]", likes: 256 },
  { id: 3, name: "镂空流苏几代长袖衬衣\n白色荷叶边半身裙", price: "179\n159", rating: 4.9, category: "Accessories", image: "/健一3.jpg", bgColor: "bg-[#ffe4e6]", likes: 89 },
  { id: 4, name: "Glow Tonic", price: 24.00, rating: 4.8, category: "Exfoliator", image: "https://picsum.photos/seed/skincare1/400/400", bgColor: "bg-white", likes: 342 },
  { id: 5, name: "Vit-C Booster", price: 42.00, rating: 5.0, category: "Brightening", image: "https://picsum.photos/seed/skincare2/400/400", bgColor: "bg-white", likes: 175 },
  { id: 6, name: "Barrier Repair", price: 38.00, rating: 4.9, category: "Moisturizer", image: "https://picsum.photos/seed/skincare3/400/400", bgColor: "bg-white", likes: 204 },
];

const REVIEWS: Review[] = [
  { id: 1, name: "Sarah Chen", text: "Their clothes fit my body perfectly, are very flattering for curvier girls, and have great cuts. I've bought from them many times already, and I'm super excited about the new arrivals.", rating: 5, avatarColor: "bg-linear-to-br from-pink-400 to-red-500", likes: 89 },
  { id: 2, name: "Maya Rodriguez", text: "平价品牌里的天花板了！对我这个梨形身材很友好，衣服质感面料什么都是在线的，就是有的裤子长度不太够，但是店里面装修超级漂亮，店员小姐姐服务也超好，总体来说是非常棒的购物体验", rating: 5, avatarColor: "bg-linear-to-br from-blue-200 to-indigo-300", likes: 145 },
  { id: 3, name: "Zoe Williams", text: "上次买了件上衣，回去之后发现开线了，拿到店里面工作人员立刻给我换了一件，感觉售后态度蛮好的，有什么问题都能给你及时解决，不会拖着你或者不处理这样的。", rating: 5, avatarColor: "bg-linear-to-br from-pink-100 to-red-200", likes: 67 },
];

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: Tab, setActiveTab: (t: Tab) => void }) => {
  const tabs: Tab[] = ['Home', 'Products', 'Brand'];
  
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 glass-nav rounded-full px-8 py-4 flex items-center justify-between shadow-sm">
      <div className="text-2xl font-serif font-bold tracking-tight">W.managment</div>
      
      <div className="hidden md:flex items-center gap-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              if (tab === 'Home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className={`text-sm font-medium transition-colors hover:text-brand-green cursor-pointer ${activeTab === tab ? 'text-brand-green' : 'text-gray-500'}`}
          >
            {tab === 'Reviews' ? 'Testimonials' : tab === 'Brand' ? 'Our Brand' : tab}
          </button>
        ))}
      </div>
      
      <button className="bg-brand-green text-white px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer">
        Discover
      </button>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-brand-dark text-white pt-20 pb-10 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
      <div className="space-y-6">
        <div className="text-2xl font-bold whitespace-nowrap">W.managment</div>
        <p className="text-gray-400 max-w-xs leading-relaxed">
          Follow us for more updates!
          <br />
          Add WeChat to buy: wxid_tv2htg0ny72222
        </p>
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
            <MessageCircle size={18} />
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
            <BookOpen size={18} />
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors">
            <Eye size={18} />
          </div>
        </div>
      </div>
      
      <div>
        <h4 className="font-sans font-bold text-lg mb-6">Products</h4>
        <ul className="space-y-4 text-gray-400">
          <li className="hover:text-white cursor-pointer transition-colors">Tops</li>
          <li className="hover:text-white cursor-pointer transition-colors">Bottoms</li>
          <li className="hover:text-white cursor-pointer transition-colors">Outerwear</li>
          <li className="hover:text-white cursor-pointer transition-colors">All products</li>
        </ul>
      </div>
      
      <div>
        <h4 className="font-sans font-bold text-lg mb-6">Company</h4>
        <ul className="space-y-4 text-gray-400">
          <li className="hover:text-white cursor-pointer transition-colors">Our story</li>
          <li className="hover:text-white cursor-pointer transition-colors">Part-time</li>
          <li className="hover:text-white cursor-pointer transition-colors">KOL</li>
          <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
        </ul>
      </div>
      
      <div>
        <h4 className="font-sans font-bold text-lg mb-6">Resources</h4>
        <ul className="space-y-4 text-gray-400">
          <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
          <li className="hover:text-white cursor-pointer transition-colors">FAQ</li>
          <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
          <li className="hover:text-white cursor-pointer transition-colors">Press</li>
        </ul>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
      <p>© 2025 Biometric. All rights reserved.</p>
      <div className="flex gap-8">
        <span className="hover:text-white cursor-pointer transition-colors">Legal notice</span>
        <span className="hover:text-white cursor-pointer transition-colors">Privacy policy</span>
        <span className="hover:text-white cursor-pointer transition-colors">Terms of sale</span>
      </div>
    </div>
  </footer>
);

const Hero = () => (
  <section className="relative h-screen w-full flex items-center px-6 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="/wm1.jpg" 
        alt="Hero Background" 
        className="w-full h-full object-cover brightness-75"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="relative z-10 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl text-white"
      >
        <span className="tracking-[0.2em] text-xs font-bold mb-6 block">Zhengjia Flagship Store, Guangzhou</span>
        <h1 className="text-7xl md:text-8xl mb-8 leading-[0.9]">
          New arrivals <br />
          <span className="text-brand-accent italic">natural balance</span>
        </h1>
        <p className="text-lg mb-10 text-white/80 max-w-lg leading-relaxed">
          Check out your spring-summer new arrivals guide! Available online and in stores.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="btn-primary cursor-pointer">
            Start your journey <ArrowRight size={18} />
          </button>
          <button className="btn-secondary cursor-pointer">
            Learn more
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const ProductGrid = ({ title, products, showSeeAll = true }: { title: string, products: Product[], showSeeAll?: boolean }) => {
  const [likedProducts, setLikedProducts] = useState<Record<number, boolean>>({});

  const toggleLike = (id: number) => {
    setLikedProducts(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
  <section className="py-24 px-6 max-w-7xl mx-auto">
    <div className="flex justify-between items-end mb-12">
      <h2 className="text-4xl md:text-5xl">{title}</h2>
      {showSeeAll && (
        <button className="text-sm font-medium underline underline-offset-4 hover:text-brand-green transition-colors cursor-pointer">
          See All Products
        </button>
      )}
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <motion.div 
          key={product.id}
          whileHover={{ y: -10 }}
          className="product-card group"
        >
          <div className={`${product.bgColor} aspect-[4/5] relative flex items-center justify-center p-8 overflow-hidden`}>
            <motion.img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover rounded-2xl shadow-sm"
              referrerPolicy="no-referrer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
          <div className={`${product.bgColor === 'bg-white' ? 'bg-white' : 'bg-[#ffe4e6]'} p-8 h-40 flex justify-between items-start relative`}>
            <div className={`text-left absolute left-8 ${product.name === "" ? "top-8" : "-top-1"}`}>
              {product.name !== "" && (
                <h3 className="text-lg mb-1 whitespace-pre-line leading-relaxed min-h-[3.5rem]">{product.name}</h3>
              )}
              <div className="text-xl font-mono font-medium text-brand-green mt-1 leading-tight">
                {String(product.price).split('\n').map((p, i) => (
                  <div key={i}>
                    <span className="text-xs align-top mr-1">¥</span>
                    {p}
                  </div>
                ))}
              </div>
            </div>
            <button className="bg-white text-brand-dark px-4 py-2 rounded-full text-sm font-bold shadow-sm hover:bg-brand-green hover:text-white transition-all cursor-pointer absolute top-8 right-8">
              Add to Cart
            </button>
            <motion.button 
              className="absolute bottom-4 right-8 cursor-pointer flex items-center gap-1"
              onClick={() => toggleLike(product.id)}
              whileTap={{ scale: 0.8 }}
              animate={likedProducts[product.id] ? {
                scale: [1, 1.2, 1],
                transition: { duration: 0.3 }
              } : {}}
            >
              <Heart 
                size={24} 
                className={`transition-colors duration-300 ${likedProducts[product.id] ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-gray-600'}`} 
              />
              <span className={`text-sm font-medium transition-colors duration-300 ${likedProducts[product.id] ? 'text-red-500' : 'text-gray-400'}`}>
                {(product.likes || 0) + (likedProducts[product.id] ? 1 : 0)}
              </span>
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
  );
};

const ReviewsSection = () => {
  const [likedReviews, setLikedReviews] = useState<Record<number, boolean>>({});

  const toggleLike = (id: number) => {
    setLikedReviews(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
  <section className="py-24 px-6 bg-brand-light">
    <div className="max-w-7xl mx-auto text-center mb-16">
      <h2 className="text-5xl md:text-6xl mb-4">
        Loved by <span className="italic text-pink-400">Thousands</span>
      </h2>
      <p className="text-gray-500">Real results from real people</p>
    </div>
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      {REVIEWS.map((review) => (
        <div key={review.id} className="relative bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-lg leading-relaxed text-gray-700 mb-8 italic">
              "{review.text}"
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full ${review.avatarColor}`} />
            <div>
              <div className="font-bold">{review.name}</div>
              <div className="text-xs text-gray-400">Verified Buyer</div>
            </div>
          </div>
          <motion.button 
            className="absolute top-10 right-10 cursor-pointer flex items-center gap-1"
            onClick={() => toggleLike(review.id)}
            whileTap={{ scale: 0.8 }}
            animate={likedReviews[review.id] ? {
              scale: [1, 1.2, 1],
              transition: { duration: 0.3 }
            } : {}}
          >
            <ThumbsUp 
              size={24} 
              className={`transition-colors duration-300 ${likedReviews[review.id] ? 'fill-orange-500 text-orange-500' : 'text-gray-300 hover:text-gray-500'}`} 
            />
            <span className={`text-sm font-medium transition-colors duration-300 ${likedReviews[review.id] ? 'text-orange-500' : 'text-gray-400'}`}>
              {(review.likes || 0) + (likedReviews[review.id] ? 1 : 0)}
            </span>
          </motion.button>
        </div>
      ))}
    </div>
  </section>
  );
};

const BrandSection = () => (
  <section className="py-24 px-6 max-w-7xl mx-auto">
    <div className="rounded-[48px] overflow-hidden bg-brand-dark text-white grid grid-cols-1 lg:grid-cols-2">
      <div className="relative h-[500px] lg:h-auto">
        <img 
          src="/wm2.jpg" 
          alt="Brand Vision" 
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-12 md:p-20 flex flex-col justify-center">
        <span className="uppercase tracking-[0.2em] text-xs font-bold mb-6 text-brand-accent">Our Vision</span>
        <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
          A “freedom-of-dressing'”<br />girls' department store
        </h2>
        <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
          <p>
            W.management was founded in 2023, focusing on apparel for young women aged 18–35. The brand conveys the philosophy of 'freedom of dressing' through its clothing, which has made it deeply popular among young women. W.management offers a rich product range, including women's wear, men's wear, bags, hats, accessories, and socks. The brand's store design is simple yet full of texture, with great attention to detail and comfort, striving to provide consumers with a high-quality clothing experience.
          </p>
          <p>
            The first store in South China is located at the Northwest Gate of Zhengjia Plaza, the central shopping district of Tianhe District, Guangzhou. The two-story store features a custom-designed spatial style that blends architectural aesthetics with humanistic art, merging retro and trendy elements. Spanning over 3,000 square meters across two levels, the space pays homage to Britain's Downton Abbey, combining medieval classical architectural beauty with multi-style fashion trends to showcase vintage elegance and modern chic.
          </p>
        </div>
        <button className="mt-12 bg-white text-brand-dark px-8 py-4 rounded-full font-medium flex items-center gap-2 w-fit hover:bg-brand-accent transition-colors cursor-pointer">
          Discover our story <ArrowRight size={18} />
        </button>
      </div>
    </div>
  </section>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('Home');

  return (
    <div className="min-h-screen">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pt-0">
        <AnimatePresence mode="wait">
          {activeTab === 'Home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero />
              <ProductGrid title="New Collection" products={[
                { ...PRODUCTS[0], image: "/念1.jpg", likes: 142 },
                { ...PRODUCTS[1], image: "/念2.jpg", likes: 86 },
                { ...PRODUCTS[2], image: "/念3.jpg", likes: 215 }
              ]} />
              <ProductGrid title="New Collection" products={[
                { ...PRODUCTS[0], name: "荷叶边褶皱衬衣\n格子刺绣半身裙", price: "169\n199", image: "/楠1.jpg", likes: 198 },
                { ...PRODUCTS[1], name: "深蓝长袖针织衫\n卡其色直筒牛仔裤", price: "239\n259", image: "/楠2.jpg", likes: 312 },
                { ...PRODUCTS[2], name: "无袖v领刺绣上衣\n蓝色修身微喇裤", price: "159\n259", image: "/楠3.jpg", likes: 156 }
              ]} />
              <ProductGrid title="New Collection" products={[
                { ...PRODUCTS[0], name: "蓝色翻领夹克", price: 259, likes: 278 },
                { ...PRODUCTS[1], name: "深棕色翻领针织衫", price: 329, likes: 145 },
                { ...PRODUCTS[2], name: "黑色v领系带上衣", price: 279, likes: 192 }
              ]} />
              <ReviewsSection />
              <BrandSection />
            </motion.div>
          )}

          {activeTab === 'Products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-32"
            >
              <ProductGrid title="Trending Now" products={[
                { ...PRODUCTS[3], image: "/w1.jpg", price: "159", name: "" },
                { ...PRODUCTS[4], image: "/w2.jpg", price: "199", name: "" },
                { ...PRODUCTS[5], image: "/w3.jpg", price: "179", name: "" }
              ]} showSeeAll={false} />
              <section className="py-24 px-6 bg-brand-accent/20">
                <div className="max-w-7xl mx-auto text-center">
                  <h2 className="text-4xl mb-6">Need a personalized outfit?</h2>
                  <p className="text-gray-600 mb-10">Take our 2-minute quiz to find the perfect products for your outfit type.</p>
                  <button className="btn-primary mx-auto cursor-pointer">Start Outfit Quiz</button>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'Reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-32"
            >
              <ReviewsSection />
              <section className="py-24 px-6 max-w-4xl mx-auto text-center">
                <h2 className="text-4xl mb-12">Share your experience</h2>
                <div className="bg-brand-light p-12 rounded-[40px] space-y-6">
                  <div className="flex justify-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={32} className="text-gray-300 hover:text-yellow-400 cursor-pointer transition-colors" />
                    ))}
                  </div>
                  <textarea 
                    placeholder="Tell us what you think..."
                    className="w-full bg-white rounded-2xl p-6 h-32 focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                  />
                  <button className="btn-primary mx-auto cursor-pointer">Submit Review</button>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'Brand' && (
            <motion.div
              key="brand"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-32"
            >
              <BrandSection />
              <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">🌱</span>
                  </div>
                  <h3 className="text-2xl">Wechat</h3>
                  <p className="text-gray-500">wxid_tv2htg0ny72222（for purchases）</p>
                </div>
                <div className="text-center space-y-4 flex flex-col items-center">
                  <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center mb-6">
                    <span className="text-2xl">🔬</span>
                  </div>
                  <h3 className="text-2xl">Redbook</h3>
                  <p className="text-gray-500 text-left w-fit">
                    @WM广州正佳店<br/>
                    @WM广州小助理
                  </p>
                </div>
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">🤝</span>
                  </div>
                  <h3 className="text-2xl">Weibo</h3>
                  <p className="text-gray-500">@WManagment</p>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
