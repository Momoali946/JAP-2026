/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  MapPin, 
  Train, 
  Camera, 
  Sparkles,
  Languages,
  Navigation,
  CheckCircle,
  Coffee,
  Car,
  Stamp,
  Moon,
  Sun,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ImageWithPrompt = ({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  return (
    <div className="relative w-full h-full group">
      <img 
        src={src} 
        alt={alt} 
        className={className} 
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState('itinerary');
  const [isDarkMode, setIsDarkMode] = useState(true);

  const theme = {
    bg: isDarkMode ? 'bg-slate-950' : 'bg-slate-50',
    card: isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100',
    text: isDarkMode ? 'text-white' : 'text-slate-900',
    subtext: isDarkMode ? 'text-slate-400' : 'text-slate-500',
    header: isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-gray-100',
    nav: isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-gray-100',
    itemBg: isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100',
  };

  const sections = {
    itinerary: {
      content: [
        {
          date: "01 - 04 Avril",
          city: "Tokyo : Nuits Électriques",
          hotel: "The Blossom Hibiya",
          desc: "Immersion. Shinjuku pour les néons, salles de jeux et bars. Vlog-friendly avec tes lunettes vidéo.",
          image: "/tokyo.png",
          tips: ["Kabukicho : Temple de la nuit", "Game Centers ouverts tard", "Sushis de minuit à Shinjuku"]
        },
        {
          date: "05 - 06 Avril",
          city: "Mont Fuji : Luxe & Onsen",
          hotel: "Onsen Konanso",
          desc: "Repos Palace. Suite avec bain privé face au Fuji. Gastronomie Poisson & Wagyu.",
          image: "/fuji.png",
          tips: ["Bain privé face au volcan", "Dîner Kaiseki Prestige", "Glande totale sur la terrasse"]
        },
        {
          date: "07 - 10 Avril",
          city: "Osaka & Nara : Sky & Deer",
          hotel: "Conrad Osaka",
          desc: "Design futuriste. USJ et excursion à Nara pour voir les cerfs sacrés en liberté.",
          image: "/nara.png",
          tips: ["Nara : Les cerfs en liberté", "USJ : Super Nintendo World", "Kobe Misono : Wagyu Halal"]
        },
        {
          date: "11 - 12 Avril",
          city: "Tokyo : Le Grand Final",
          hotel: "Aman Tokyo / Blossom",
          desc: "Dernier shopping DBZ à Akiba. Soirée Karaoké VIP et derniers verres avec vue.",
          image: "/final.png",
          tips: ["Dernier shopping Akihabara", "Karaoké VIP", "Vol retour le 12/04 soir"]
        }
      ]
    },
    transport: {
      title: "Transports",
      content: [
        {
          title: "Shinkansen Green Class",
          desc: "C'est la 1ère classe. Sièges ultra-larges, calme absolu, serviette chaude. Voyage comme un VIP.",
          icon: <Train className="text-blue-500" />
        },
        {
          title: "Taxis & Uber",
          desc: "Les taxis sont impeccables (portes automatiques). Uber existe mais commande souvent un taxi classique. Télécharge l'app 'GO'.",
          icon: <Car className="text-yellow-600" />
        },
        {
          title: "Eki-Stamps (Tampons)",
          desc: "Chaque gare a son tampon unique. Achète un petit carnet dès le début pour collectionner tes passages.",
          icon: <Stamp className="text-red-500" />
        }
      ]
    },
    konbini: {
      title: "Konbini",
      content: [
        { title: "7-Eleven", desc: "Le top pour les sushis/onigiris frais et les services bancaires." },
        { title: "Lawson", desc: "Incontournable pour leurs pâtisseries (Karaage-kun au poisson parfois dispo)." },
        { title: "FamilyMart", desc: "Célèbre pour ses snacks chauds et ses collaborations Anime." }
      ]
    },
    survival: {
      phrases: [
        { jp: "Butaniku wa dame desu", fr: "Le porc est interdit" },
        { jp: "Sutanpu wa doko desuka ?", fr: "Où est le tampon (Eki-stamp) ?" },
        { jp: "Oishii !", fr: "C'est délicieux !" },
        { jp: "Sumimasen", fr: "Excusez-moi / Pardon" }
      ]
    }
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <AnimatePresence mode="wait">
        {showWelcome ? (
          <motion.div 
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col h-screen bg-slate-950 text-white font-sans w-full overflow-hidden relative"
          >
            <div className="absolute inset-0 z-0">
                <ImageWithPrompt 
                    src="/accueil.png" 
                    alt="Welcome Background" 
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-slate-950/90"></div>
            
            <div className="relative z-20 flex flex-col items-center justify-between h-full py-20 px-10 text-center">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="space-y-4"
                >
                    <div className="flex justify-center gap-3">
                        <Sparkles className="text-pink-500 animate-pulse" />
                        <span className="text-pink-500 font-bold uppercase tracking-[0.3em] text-xs">Japon 2026</span>
                        <Sparkles className="text-pink-500 animate-pulse" />
                    </div>
                    <h1 className="text-6xl font-black italic tracking-tighter text-white drop-shadow-2xl font-display">
                        Léa <span className="text-pink-500">&</span> Ali
                    </h1>
                    <p className="text-slate-200 font-medium text-sm max-w-xs mx-auto drop-shadow-lg">
                        L'aventure ultime entre luxe, manga et néons futuristes.
                    </p>
                </motion.div>

                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowWelcome(false)}
                    className="group relative flex items-center justify-center focus:outline-none"
                >
                    <div className="absolute inset-0 bg-pink-600 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-all duration-500 animate-pulse"></div>
                    <div className="relative bg-white text-slate-950 font-black text-3xl px-12 py-6 rounded-full shadow-2xl flex items-center gap-4">
                        GO <Play fill="currentColor" size={24} />
                    </div>
                </motion.button>

                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold drop-shadow-md">
                    Appuyez pour commencer le voyage
                </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="main"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className={`flex flex-col h-screen ${theme.bg} ${theme.text} font-sans w-full overflow-hidden transition-colors duration-300`}
          >
            {/* Header */}
            <header className={`px-6 pt-10 pb-4 border-b ${theme.header} flex justify-between items-end shrink-0 sticky top-0 z-20 backdrop-blur-md`}>
              <div onClick={() => setShowWelcome(true)} className="cursor-pointer group">
                <h1 className="text-2xl font-bold tracking-tight italic text-pink-600 transition-all group-hover:scale-105 font-display">Prestige Japan</h1>
                <p className={`text-[10px] ${theme.subtext} font-bold uppercase tracking-[0.2em]`}>Léa & Ali • 30.03 — 13.04</p>
              </div>
              <div className="flex gap-2">
                  <button 
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`p-2 rounded-full ${isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-500'} transition-all`}
                  >
                      {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                  </button>
                  <div className={`p-2 rounded-full ${isDarkMode ? 'bg-slate-800 text-pink-500' : 'bg-slate-100 text-pink-500'}`}>
                      <Sparkles size={20} />
                  </div>
              </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-28">
              
              {activeTab === 'itinerary' && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="space-y-6"
                >
                  {sections.itinerary.content.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ 
                        duration: 0.6, 
                        delay: idx * 0.05,
                        ease: [0.21, 0.47, 0.32, 0.98] 
                      }}
                      className={`${theme.card} rounded-[2.5rem] overflow-hidden shadow-sm border relative`}
                    >
                      <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {item.date}
                      </div>
                      <ImageWithPrompt 
                        src={item.image} 
                        alt={item.city} 
                        className="w-full h-44 object-cover" 
                      />
                      <div className="p-6">
                        <h3 className="font-bold text-xl mb-1">{item.city}</h3>
                        <p className="text-pink-600 text-[10px] font-bold uppercase mb-2 flex items-center gap-1">
                            <Navigation size={10} /> {item.hotel}
                        </p>
                        <p className={`${theme.subtext} text-xs mb-4 leading-relaxed`}>{item.desc}</p>
                        <div className="space-y-1.5">
                          {item.tips.map((tip, i) => (
                            <div key={i} className={`flex items-center gap-2 text-[11px] ${theme.itemBg} p-2.5 rounded-2xl border transition-colors`}>
                              <CheckCircle size={12} className="text-blue-500" />
                              <span className="font-medium">{tip}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'transport' && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="space-y-6"
                >
                   <h2 className="text-lg font-semibold flex items-center gap-2 px-2 text-blue-600 uppercase tracking-widest text-xs font-bold">
                    <Train size={20} /> Se Déplacer (VIP Mode)
                  </h2>
                  {sections.transport.content.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05 }}
                      className={`${theme.card} rounded-3xl p-5 shadow-sm border flex items-start gap-4`}
                    >
                      <div className={`${theme.itemBg} p-3 rounded-2xl border`}>{item.icon}</div>
                      <div>
                          <h3 className="font-bold text-sm">{item.title}</h3>
                          <p className={`text-xs ${theme.subtext} mt-1 leading-relaxed`}>{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'konbini' && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="space-y-6"
                >
                   <h2 className="text-lg font-semibold flex items-center gap-2 px-2 text-orange-600 uppercase tracking-widest text-xs font-bold">
                    <Coffee size={20} /> Les Incontournables Konbini
                  </h2>
                  <div className="grid grid-cols-1 gap-3">
                      {sections.konbini.content.map((item, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.05 }}
                        className={`${theme.card} rounded-3xl p-5 shadow-sm border`}
                      >
                          <h3 className="font-bold text-sm">{item.title}</h3>
                          <p className={`text-xs ${theme.subtext} mt-1`}>{item.desc}</p>
                      </motion.div>
                      ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'survival' && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="space-y-6"
                >
                  <div className={`${theme.card} rounded-[2rem] border p-6 shadow-sm`}>
                    <h3 className="font-bold flex items-center gap-2 mb-4 uppercase text-xs tracking-widest text-emerald-500">
                      <Languages size={18} /> Phrases de Voyage
                    </h3>
                    <div className="grid grid-cols-1 gap-2">
                      {sections.survival.phrases.map((p, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.03 }}
                          className={`flex justify-between items-center p-3 ${theme.itemBg} rounded-2xl border`}
                        >
                          <span className="font-bold text-xs">{p.jp}</span>
                          <span className="text-xs font-semibold text-emerald-600 text-right">{p.fr}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

            </main>

            {/* Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 p-6 z-50 pointer-events-none">
              <nav className={`h-16 ${theme.nav} backdrop-blur-xl border rounded-full shadow-2xl flex items-center justify-around px-2 pointer-events-auto transition-colors duration-300 w-full`}>
                <button onClick={() => setActiveTab('itinerary')} className={`flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all ${activeTab === 'itinerary' ? (isDarkMode ? 'bg-white text-slate-950' : 'bg-slate-900 text-white') + ' scale-110 shadow-lg' : 'text-slate-400'}`}>
                  <MapPin size={20} /><span className="text-[8px] mt-1 font-bold">ITIN.</span>
                </button>
                <button onClick={() => setActiveTab('transport')} className={`flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all ${activeTab === 'transport' ? (isDarkMode ? 'bg-white text-slate-950' : 'bg-slate-900 text-white') + ' scale-110 shadow-lg' : 'text-slate-400'}`}>
                  <Train size={20} /><span className="text-[8px] mt-1 font-bold">TRANS.</span>
                </button>
                <button onClick={() => setActiveTab('konbini')} className={`flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all ${activeTab === 'konbini' ? (isDarkMode ? 'bg-white text-slate-950' : 'bg-slate-900 text-white') + ' scale-110 shadow-lg' : 'text-slate-400'}`}>
                  <Coffee size={20} /><span className="text-[8px] mt-1 font-bold">SUP.</span>
                </button>
                <button onClick={() => setActiveTab('survival')} className={`flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all ${activeTab === 'survival' ? (isDarkMode ? 'bg-white text-slate-950' : 'bg-slate-900 text-white') + ' scale-110 shadow-lg' : 'text-slate-400'}`}>
                  <Languages size={20} /><span className="text-[8px] mt-1 font-bold">MOTS</span>
                </button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
