/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  Users, 
  Info, 
  ShoppingBag, 
  Image as ImageIcon, 
  Map as MapIcon, 
  HeartPulse,
  ChevronRight,
  ChevronLeft,
  X,
  Menu
} from 'lucide-react';

// --- Types ---

type Page = 'home' | 'introduction' | 'products' | 'image' | 'entertainment' | 'health';

interface Product {
  id: number;
  name: string;
  image: string;
  benefits: string;
  price: string;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

// --- Data ---

const TEAM_MEMBERS: TeamMember[] = [
  { id: 1, name: "孙于涵", role: "项目负责人", image: "/f194e5dd7efa7d04a8e80a6b0d6cc9c4.jpg" },
  { id: 2, name: "糜欣贝", role: "宣传与内容", image: "/7fb9af359d4d81416aba14b072362354.jpg" },
  { id: 3, name: "王裕思", role: "财务分析", image: "/4f7137a34d8673143cdd92c7d286f401.jpg" },
  { id: 4, name: "曾熙然", role: "美工设计", image: "/证件照2寸（白）.jpg" },
  { id: 5, name: "于蕊菁", role: "媒体运营", image: "/93f271f29d747525186c0c0f0161fe1e.jpg" },
];

const PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "斑兰四季养生礼盒", 
    image: "/jinianpin.png", 
    benefits: "融合四季养生理念，春养肝、夏清暑、秋润燥、冬温补。内含斑兰茶包、斑兰糕点等。",
    price: "¥109"
  },
  { 
    id: 2, 
    name: "斑兰虎皮蛋糕卷", 
    image: "/361cd31c71d9e2f816bfca245248c400.jpg", 
    benefits: "传统虎皮蛋糕与清香斑兰结合，香而不腻。",
    price: "¥15 两个"
  },
  { 
    id: 3, 
    name: "斑兰梅花小蛋糕", 
    image: "/77685317f9cdeac892025702f9fbd174.jpg", 
    benefits: "传统工艺与现代口味结合，低糖低脂，斑兰清香扑鼻。",
    price: "¥15"
  },
  { 
    id: 4, 
    name: "斑兰菠萝包", 
    image: "9f61ee044b934cf982c2da7984aa86aa.jpg", 
    benefits: "酥皮脆香，表皮酥脆，内里清香",
    price: "¥8"
  },
  {
    id: 5,
    name: "斑兰小麻花",
    image: "/jimeng-2026-03-23-4969-保留斑斓小麻花产品和包装的核心特征，将产品放置在木质托盘上，搭配新鲜的斑斓叶，增....png",
    benefits: "方便携带，随时享受斑斓清香与海苔风味",
    price: "¥20" 
  },
];

const CHARACTER_IMAGES = [
  "/ff303580f145f9aa698aefd249d79dfb.jpg",
  "/a5569e3d46e911eb6aced90b6c475401.jpg",
  "/4883e09e1ae1411e1bc1c692fc97d680.jpg",
];

// --- Components ---

const Navbar = ({ activePage, setPage }: { activePage: Page, setPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { id: Page; label: string; icon: any }[] = [
    { id: 'home', label: '首页', icon: Leaf },
    { id: 'introduction', label: '项目介绍', icon: Info },
    { id: 'products', label: '斑兰产品', icon: ShoppingBag },
    { id: 'image', label: '形象展示', icon: ImageIcon },
    { id: 'entertainment', label: '斑兰娱乐', icon: MapIcon },
    { id: 'health', label: '健康生活', icon: HeartPulse },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <Leaf className="h-8 w-8 text-green-600 mr-2" />
            <span className="text-xl font-serif font-bold text-green-900">斑兰四季</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`text-sm font-medium transition-colors hover:text-green-600 ${
                  activePage === item.id ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Nav Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-green-100 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setPage(item.id);
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [charIndex, setCharIndex] = useState(0);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage setPage={setPage} />;
      case 'introduction':
        return <IntroductionPage />;
      case 'products':
        return <ProductsPage onSelect={setSelectedProduct} />;
      case 'image':
        return <ImagePage index={charIndex} setIndex={setCharIndex} />;
      case 'entertainment':
        return <EntertainmentPage />;
      case 'health':
        return <HealthPage />;
      default:
        return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbf7] text-gray-900 font-sans selection:bg-green-200">
      <Navbar activePage={page} setPage={setPage} />
      
      <main className="pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="relative h-64">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 p-2 bg-white/80 rounded-full text-gray-800 hover:bg-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold text-green-900 mb-2">{selectedProduct.name}</h3>
                <p className="text-green-600 font-bold text-xl mb-4">{selectedProduct.price}</p>
                <div className="space-y-4">
                  <h4 className="font-bold text-gray-700 uppercase tracking-wider text-xs">产品益处</h4>
                  <p className="text-gray-600 leading-relaxed">{selectedProduct.benefits}</p>
                </div>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="mt-8 w-full py-4 bg-green-800 text-white rounded-xl font-bold hover:bg-green-900 transition-colors"
                >
                  关闭
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="bg-green-900 text-green-50 py-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center mb-4">
              <Leaf className="h-6 w-6 mr-2" />
              <span className="text-xl font-serif font-bold">斑兰四季</span>
            </div>
            <p className="text-green-200 text-sm leading-relaxed">
              立足海南特色植物资源，打造“斑兰四季，食韵琼州”的健康食品品牌。
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-widest text-xs opacity-60">快速链接</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setPage('introduction')} className="hover:text-white transition-colors">项目介绍</button></li>
              <li><button onClick={() => setPage('products')} className="hover:text-white transition-colors">斑兰产品</button></li>
              <li><button onClick={() => setPage('health')} className="hover:text-white transition-colors">健康生活</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-widest text-xs opacity-60">联系我们</h4>
            <p className="text-sm text-green-200">海南省万宁市南桥镇桥北村</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-green-800 text-center text-xs text-green-400">
          © 2026 斑兰四季项目组. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

// --- Page Components ---

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="space-y-0">
      {/* Section 1: Hero - Pandan Plantation */}
      <section className="relative h-[90vh] flex items-end overflow-hidden">
        <img 
          src="/ea99ccfe6b9bb44ed31bbf8a4fd5fac7.jpg" 
          alt="Pandan Plantation" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 leading-tight">
              斑兰四季<br />食韵琼州
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mb-8 leading-relaxed">
              本项目以海南特色植物资源斑兰叶为核心原料，深度融合食疗理念与现代食品工艺。
            </p>
            <button 
              onClick={() => setPage('introduction')}
              className="px-8 py-4 bg-white text-green-900 rounded-full font-bold hover:bg-green-50 transition-all flex items-center group"
            >
              了解更多 <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Feature - Picture Right, Text Left */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-green-900 leading-tight">
              真实研究，真实答案，<br />实时传递健康
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              依托万宁市南桥镇桥北村斑兰种植基地，我们确保每一片斑兰叶都源自天然，每一份产品都承载着大地的馈赠。
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => setPage('products')}
                className="px-6 py-3 bg-green-800 text-white rounded-xl font-bold hover:bg-green-900 transition-colors"
              >
                探索产品
              </button>
              <button 
                onClick={() => setPage('health')}
                className="px-6 py-3 border border-green-800 text-green-800 rounded-xl font-bold hover:bg-green-50 transition-colors"
              >
                健康生活
              </button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="/ea99ccfe6b9bb44ed31bbf8a4fd5fac7.jpg" 
                alt="Pandan Plant" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-green-100 rounded-full -z-10" />
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-yellow-50 rounded-full -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Section 3: Team */}
      <section className="py-24 px-4 bg-[#fcfbf7]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-4">我们的团队</h2>
            <div className="w-20 h-1 bg-green-600 mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {TEAM_MEMBERS.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="aspect-square rounded-full overflow-hidden mb-4 border-4 border-white shadow-lg group-hover:border-green-200 transition-all">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="font-bold text-green-900">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const IntroductionPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-green-900 mb-12 text-center">项目介绍</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <img src="/dd39dfe67c66c03d964368e2fb856ea5.jpg" alt="Intro 1" className="rounded-2xl shadow-lg" referrerPolicy="no-referrer" />
        <img src="/6bf400af42379093ebb1c428573c7ea6.jpg" alt="Intro 2" className="rounded-2xl shadow-lg" referrerPolicy="no-referrer" />
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-green-50">
        <p className="text-lg text-gray-700 leading-relaxed space-y-6">
          本项目以海南特色植物资源斑兰叶为核心原料，立足“健康中国”与“海南自贸港”双重国家战略背景，依托万宁市南桥镇桥北村斑兰种植基地，深度融合中医“天人相应、顺时养生”理念与现代食品工艺，打造“斑兰四季，食韵琼州”的健康食品品牌。
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mt-6">
          项目产品体系遵循“双线并行、四季分明”原则，推出“现做短保款”与“即食预包装款”两大产品矩阵，覆盖春养肝、夏清暑、秋润燥、冬温补的四季养生需求。核心产品包括“斑兰家书”四季养生礼盒、季节性现制饮品糕点及即食预包装食品，满足文旅消费、健康生活、线上传播三大场景需求。
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mt-6">
          项目构建“种植基地+加工产线+线下体验+线上销售”的全产业链商业模式，推动桥北村种植示范基地与中国热带农业科学院香料饮料研究所的深度合作，实现从田间到餐桌的全程品控与价值传递，切实助农增收，践行可持续发展理念。
        </p>
      </div>
    </div>
  );
};

const ProductsPage = ({ onSelect }: { onSelect: (p: Product) => void }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="mb-16">
        <h1 className="text-4xl font-serif font-bold text-green-900 mb-2">斑兰产品</h1>
        <p className="text-gray-500">探索斑兰的无限可能</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCTS.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ y: -10 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-green-50 cursor-pointer group"
            onClick={() => onSelect(product)}
          >
            <div className="aspect-[4/5] relative overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-green-900 mb-1">{product.name}</h3>
              <p className="text-green-600 font-bold">{product.price}</p>
              <button className="mt-4 text-sm font-bold text-gray-400 group-hover:text-green-700 transition-colors flex items-center">
                查看详情 <ChevronRight size={16} className="ml-1" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const ImagePage = ({ index, setIndex }: { index: number, setIndex: (i: number) => void }) => {
  const next = () => setIndex((index + 1) % CHARACTER_IMAGES.length);
  const prev = () => setIndex((index - 1 + CHARACTER_IMAGES.length) % CHARACTER_IMAGES.length);

  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-serif font-bold text-green-900 mb-12 text-center">形象展示</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Page Turning Animation */}
        <div className="relative aspect-[3/4] perspective-1000">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-full h-full rounded-3xl overflow-hidden shadow-2xl bg-white"
            >
              <img 
                src={CHARACTER_IMAGES[index]} 
                alt={`Character ${index + 1}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
          
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex space-x-4">
            <button onClick={prev} className="p-3 bg-white rounded-full shadow-lg hover:bg-green-50 transition-colors">
              <ChevronLeft />
            </button>
            <button onClick={next} className="p-3 bg-white rounded-full shadow-lg hover:bg-green-50 transition-colors">
              <ChevronRight />
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <div className="inline-block px-4 py-1 bg-green-100 text-green-800 rounded-full text-sm font-bold uppercase tracking-widest">
            角色设计
          </div>
          <h2 className="text-3xl font-serif font-bold text-green-900">斑兰虚拟形象设计</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            本项目采用了卡通风格，分别进行平面化和立体化设计，核心色调为绿、白、黄三色。
          </p>
          <div className="space-y-4">
            <h4 className="font-bold text-gray-700">设计理念</h4>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start"><Leaf size={16} className="mt-1 mr-2 text-green-500 flex-shrink-0" /> 头部以斑兰叶打造叶冠，搭配灵动圆眼与软萌微笑。</li>
              <li className="flex items-start"><Leaf size={16} className="mt-1 mr-2 text-green-500 flex-shrink-0" /> 服饰融合斑兰糕条纹设计，外搭半透明薄外套，搭配宽松灯笼裤与叶脉暗纹运动鞋，整体舒展松弛，辨识度拉满。</li>
              <li className="flex items-start"><Leaf size={16} className="mt-1 mr-2 text-green-500 flex-shrink-0" /> 形象以海南斑兰叶为核心载体，深度绑定地域特色与产品属性。</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const EntertainmentPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-serif font-bold text-green-900 mb-12 text-center">斑兰娱乐</h1>
      
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-green-100">
        <div className="p-8 border-b border-green-50 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-green-900">斑兰文旅地图</h2>
            <p className="text-gray-500">探索海南省万宁市南桥镇桥北村斑兰种植基地</p>
          </div>
          <MapIcon className="text-green-600 h-10 w-10" />
        </div>
        <div className="aspect-video relative bg-green-50">
          {/* Placeholder for Map */}
          <img 
            src="/微信图片_20260323104808_2489_411.jpg" 
            alt="Hainan Map" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-1/4 left-1/3 group cursor-pointer">
            <div className="bg-white px-4 py-2 rounded-full shadow-lg border border-green-200 flex items-center group-hover:scale-110 transition-transform">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse" />
              <span className="text-sm font-bold">桥北村种植基地</span>
            </div>
          </div>
        </div>
        <div className="p-8">
          <div className="p-6 bg-green-50 rounded-2xl">
            <h3 className="font-bold text-green-900 mb-2">万宁南桥镇桥北村</h3>
            <p className="text-sm text-gray-600">这里是我们的核心种植基地，您可以亲身体验斑兰叶的采摘与初加工过程，感受大自然的芬芳，也可在休闲屋体验特色美食。</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const HealthPage = () => {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="h-[70vh] bg-green-900 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/cfb9203021440c3e5498d6901ade2756.jpg" 
            alt="Health Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <motion.h1 
          initial={{ letterSpacing: '0.5em', opacity: 0 }}
          animate={{ letterSpacing: '0.1em', opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="text-[15vw] font-serif font-black text-white leading-none tracking-widest"
        >
          HEALTH
        </motion.h1>
      </section>

      {/* Content Sections */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Lifestyle */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg mb-8">
              <img src="/39ef6433af9c57f435d1502a9bfb10d5.jpg" alt="Lifestyle" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-green-900">生活方式 lifestyle</h2>
            <p className="text-gray-600 leading-relaxed">
              倡导“天人相应、顺时养生”的生活态度。在快节奏的现代生活中，寻找与自然的共鸣。
            </p>
          </motion.div>

          {/* Diet */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg mb-8">
              <img src="/3829fa753774b418d3ec079f170daf5e.jpg" alt="Diet" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-green-900">饮食健康 diet</h2>
            <p className="text-gray-600 leading-relaxed">
              斑兰叶不仅是调味品，更是天然的健康食材。通过现代工艺，我们将斑兰的营养完美保留。
            </p>
          </motion.div>

          {/* Pandan Plus */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg mb-8">
              <img src="/6953deebceb0825ebfbd33356f1c0cdd.jpg" alt="Pandan Plus" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-green-900">斑兰+ Pandan plus</h2>
            <p className="text-gray-600 leading-relaxed">
              探索斑兰与更多健康食材的跨界融合，创造出更符合现代人口味的四季养生佳品。
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
