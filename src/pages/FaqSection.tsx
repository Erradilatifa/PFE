import React, { useState, useEffect, useRef } from 'react';
import { Search, BookOpen, Sparkles, ChevronDown, Star, Users, Clock, Zap, Flame, Eye } from 'lucide-react';

const carouselItems = [
  {
    id: 1,
    img: 'https://img.freepik.com/free-photo/mystical-forest-with-glowing-magical-lights_23-2151234567.jpg',
    bgColor: 'bg-gradient-to-br from-purple-200 to-blue-300',
    title: 'Magie des Interfaces',
    description: 'Création d\'interfaces ensorcelantes et mystiques',
    element: '🔮'
  },
  {
    id: 2, 
    img: 'https://img.freepik.com/free-photo/ancient-scrolls-with-magical-runes_23-2151345678.jpg',
    bgColor: 'bg-gradient-to-br from-emerald-200 to-teal-300',
    title: 'Sorts de Qualité',
    description: 'Incantations testées par les anciens grimoires',
    element: '⚔️'
  },
  {
    id: 3,
    img: 'https://img.freepik.com/free-photo/magical-potion-bottles-glowing_23-2151456789.jpg',
    bgColor: 'bg-gradient-to-br from-pink-200 to-purple-300',
    title: 'Enchantement Ludique',
    description: 'Expériences magiques qui captivent l\'âme',
    element: '🎭'
  },
  {
    id: 4,
    img: 'https://img.freepik.com/free-photo/crystal-ball-with-mystical-energy_23-2151567890.jpg',
    bgColor: 'bg-gradient-to-br from-orange-200 to-red-300',
    title: 'Intelligence Arcane',
    description: 'Sagesse ancienne et algorithmes mystiques',
    element: '🧙‍♂️'
  }
];

const faqs = [
  {
    id: 1,
    question: "Qu'est-ce que le Grimoire Topic Listing exactement ?",
    answer: "Le Grimoire Topic Listing est un ancien parchemin magique Bootstrap 5 offert par les dieux du code. Il permet de créer des portails web mystiques avec une navigation par sujets ensorcelés. Ses composants réutilisables sont bénis par les anciens mages du développement.",
    category: "Arcanes Générales",
    popularity: 95,
    lastUpdated: "2024-01-15",
    element: "🔮",
    difficulty: "Apprenti"
  },
  {
    id: 2,
    question: "Comment invoquer la personnalisation du design mystique ?",
    answer: "Pour personnaliser votre grimoire, vous devez maîtriser les arts des variables CSS et des classes Bootstrap enchantées. Consultez les tablettes de personnalisation dans la bibliothèque interdite de la documentation. Les couleurs, polices et composants obéissent à vos incantations.",
    category: "Transmutation",
    popularity: 87,
    lastUpdated: "2024-01-10",
    element: "🎨",
    difficulty: "Adepte"
  },
  {
    id: 3,
    question: "Y a-t-il des malédictions cachées ou des restrictions magiques ?",
    answer: "Non, jeune apprenti ! La version de base est un don des dieux, totalement gratuite et sans malédiction. Nous proposons des enchantements premium optionnels pour les mages expérimentés, mais ils ne sont point nécessaires pour pratiquer la magie de base.",
    category: "Économie Mystique",
    popularity: 92,
    lastUpdated: "2024-01-12",
    element: "💰",
    difficulty: "Novice"
  },
  {
    id: 4,
    question: "Le grimoire s'adapte-t-il aux cristaux mobiles ?",
    answer: "Bien sûr ! Notre grimoire est enchanté par les esprits du responsive design. Il s'adapte parfaitement à tous les supports magiques : cristaux de vision desktop, tablettes runiques et orbes mobiles. La grille flexible obéit aux lois de l'adaptation universelle.",
    category: "Enchantements Techniques",
    popularity: 89,
    lastUpdated: "2024-01-08",
    element: "📱",
    difficulty: "Adepte"
  },
  {
    id: 5,
    question: "Puis-je invoquer l'aide des maîtres mages ?",
    answer: "Certes ! Notre conseil des mages offre un support communautaire gratuit via notre cercle mystique (forum) et notre sanctuaire Discord. Pour les quêtes professionnelles complexes, un support premium par les archimages est disponible moyennant tribut.",
    category: "Assistance Magique",
    popularity: 78,
    lastUpdated: "2024-01-14",
    element: "🆘",
    difficulty: "Maître"
  },
  {
    id: 6,
    question: "Comment débuter mon apprentissage en magie du code ?",
    answer: "Jeune âme avide de connaissance ! Commencez par méditer sur les bases : HTML est votre baguette, CSS votre livre de sorts, et JavaScript votre familier. Pratiquez quotidiennement, car même les plus grands archimages ont commencé par de simples tours de passe-passe.",
    category: "Apprentissage",
    popularity: 96,
    lastUpdated: "2024-01-16",
    element: "📚",
    difficulty: "Novice"
  },
  {
    id: 7,
    question: "Quels sont les secrets des animations magiques ?",
    answer: "Ah, les animations ! Elles sont l'âme de la magie web. Utilisez les transitions CSS comme des sorts mineurs, les keyframes comme des rituels complexes, et JavaScript pour les enchantements les plus puissants. Mais attention : trop d'animations peuvent épuiser vos utilisateurs !",
    category: "Enchantements Visuels",
    popularity: 84,
    lastUpdated: "2024-01-13",
    element: "✨",
    difficulty: "Maître"
  },
  {
    id: 8,
    question: "Comment protéger mon site des forces obscures (bugs) ?",
    answer: "Les bugs sont comme les démons du code ! Utilisez les tests unitaires comme des cercles de protection, les validateurs comme des amulettes, et gardez toujours vos dépendances à jour. Un debugger bien aiguisé vaut mille sorts de guérison.",
    category: "Protection Magique",
    popularity: 91,
    lastUpdated: "2024-01-11",
    element: "🛡️",
    difficulty: "Adepte"
  }
];

const categories = ["Toutes les Arcanes", "Arcanes Générales", "Enchantements Techniques", "Transmutation", "Économie Mystique", "Assistance Magique", "Apprentissage", "Enchantements Visuels", "Protection Magique"];

const difficultyColors = {
  "Novice": "from-green-400 to-green-600",
  "Apprenti": "from-blue-400 to-blue-600", 
  "Adepte": "from-purple-400 to-purple-600",
  "Maître": "from-red-400 to-red-600"
};

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes les Arcanes');
  const [showStats, setShowStats] = useState(false);
  const [likedQuestions, setLikedQuestions] = useState(new Set());
  const [showFloatingHelp, setShowFloatingHelp] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [magicParticles, setMagicParticles] = useState([]);
  const carouselRef = useRef(null);

  // Auto-rotation du carousel magique
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % carouselItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Suivi de la souris pour les effets magiques
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Création de particules magiques occasionnelles
      if (Math.random() < 0.02) {
        const newParticle = {
          id: Date.now(),
          x: e.clientX,
          y: e.clientY,
          life: 100
        };
        setMagicParticles(prev => [...prev.slice(-10), newParticle]);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animation des particules magiques
  useEffect(() => {
    const interval = setInterval(() => {
      setMagicParticles(prev => 
        prev.map(p => ({ ...p, life: p.life - 2 }))
            .filter(p => p.life > 0)
      );
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Affichage de l'aide du grand mage après 12 secondes
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFloatingHelp(true);
    }, 12000);
    return () => clearTimeout(timer);
  }, []);

  // Fonction pour gérer les favoris magiques
  const handleLike = (faqId, e) => {
    e.stopPropagation();
    const newLiked = new Set(likedQuestions);
    if (newLiked.has(faqId)) {
      newLiked.delete(faqId);
    } else {
      newLiked.add(faqId);
    }
    setLikedQuestions(newLiked);
  };

  // Filtrage des connaissances mystiques
  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Toutes les Arcanes' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div 
      className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 min-h-screen overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 69, 19, 0.2) 0%, transparent 50%),
          radial-gradient(circle at 20% 50%, rgba(75, 0, 130, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(25, 25, 112, 0.3) 0%, transparent 50%)
        `
      }}
    >
      {/* Particules magiques du curseur */}
      {magicParticles.map(particle => (
        <div
          key={particle.id}
          className="fixed pointer-events-none z-50 text-yellow-300"
          style={{
            left: particle.x - 10,
            top: particle.y - 10,
            opacity: particle.life / 100,
            fontSize: `${8 + (particle.life / 10)}px`
          }}
        >
          ✨
        </div>
      ))}

      {/* Éléments magiques en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Étoiles magiques flottantes */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute text-yellow-300 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
              fontSize: `${8 + Math.random() * 8}px`
            }}
          >
            {Math.random() > 0.5 ? '✨' : '⭐'}
          </div>
        ))}

        {/* Runes mystiques */}
        {['ᚱ', 'ᚢ', 'ᚾ', 'ᛖ', 'ᛋ'].map((rune, i) => (
          <div
            key={rune}
            className="absolute text-purple-300/30 text-6xl font-bold animate-float"
            style={{
              left: `${20 + i * 15}%`,
              top: `${10 + Math.sin(i) * 20}%`,
              animationDelay: `${i * 0.5}s`
            }}
          >
            {rune}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 py-16 relative">
        {/* En-tête du Grand Mage */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-800/80 to-indigo-800/80 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-purple-400/30">
            <div className="animate-spin">🔮</div>
            <span className="text-sm font-medium text-purple-200">Grimoire du Grand Mage</span>
            <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
          </div>
          
          <div className="mb-4">
            <div className="text-8xl mb-4 animate-bounce">🧙‍♂️</div>
            <h1 className="text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-400 animate-pulse">
              Sagesse Mystique
            </h1>
            <div className="text-2xl text-purple-200 mb-2">du Grand Mage Développeur</div>
          </div>
          
          <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Découvrez les secrets millénaires du développement web dans ce grimoire ancien. 
            Chaque réponse a été forgée dans les flammes de l'expérience et bénie par les anciens maîtres.
          </p>

          {/* Statistiques magiques */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center group cursor-pointer transform hover:scale-110 transition-all" onClick={() => setShowStats(!showStats)}>
              <div className="flex items-center justify-center gap-2 text-3xl font-bold text-yellow-400 mb-1">
                <Users className="w-8 h-8" />
                <span className="animate-pulse">2.5k+</span>
              </div>
              <p className="text-sm text-purple-200">Âmes Éclairées</p>
              {showStats && (
                <div className="absolute mt-2 p-3 bg-black/80 backdrop-blur-sm rounded-lg border border-purple-400/30 text-xs text-purple-200 z-10">
                  ⚡ +150 cette lune
                </div>
              )}
            </div>
            
            <div className="text-center group cursor-pointer transform hover:scale-110 transition-all" onClick={() => setShowStats(!showStats)}>
              <div className="flex items-center justify-center gap-2 text-3xl font-bold text-purple-400 mb-1">
                <BookOpen className="w-8 h-8" />
                <span className="animate-pulse">{faqs.length}</span>
              </div>
              <p className="text-sm text-purple-200">Sagesses Révélées</p>
              {showStats && (
                <div className="absolute mt-2 p-3 bg-black/80 backdrop-blur-sm rounded-lg border border-purple-400/30 text-xs text-purple-200 z-10">
                  🌟 Illumination: 94%
                </div>
              )}
            </div>
            
            <div className="text-center group cursor-pointer transform hover:scale-110 transition-all" onClick={() => setShowStats(!showStats)}>
              <div className="flex items-center justify-center gap-2 text-3xl font-bold text-emerald-400 mb-1">
                <Clock className="w-8 h-8" />
                <span>&lt;2min</span>
              </div>
              <p className="text-sm text-purple-200">Révélation Instantanée</p>
              {showStats && (
                <div className="absolute mt-2 p-3 bg-black/80 backdrop-blur-sm rounded-lg border border-purple-400/30 text-xs text-purple-200 z-10">
                  🔮 Moyenne: 1.3min
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Orbe de recherche mystique */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative mb-8">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300">
              <Search className="w-6 h-6 animate-pulse" />
            </div>
            <input
              type="text"
              placeholder="Invoquez votre quête de connaissance..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-5 bg-black/40 backdrop-blur-sm border-2 border-purple-400/30 rounded-2xl focus:border-yellow-400/50 focus:outline-none shadow-2xl transition-all duration-300 text-purple-100 placeholder-purple-300 focus:shadow-yellow-400/25 focus:scale-[1.02]"
            />
            {searchQuery && (
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <span className="text-xs bg-purple-800/80 text-purple-200 px-3 py-1 rounded-full border border-purple-400/30">
                  ✨ {filteredFaqs.length} révélation{filteredFaqs.length > 1 ? 's' : ''}
                </span>
              </div>
            )}
          </div>

          {/* Cristaux de filtrage */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25 scale-105 border-purple-400'
                    : 'bg-black/30 backdrop-blur-sm text-purple-200 hover:bg-purple-800/30 hover:scale-105 border-purple-400/30'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-16 items-start">
          {/* Cristaux de pouvoir en rotation */}
          <div className="xl:w-1/2 w-full">
            <div className="relative">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-purple-200 mb-2">🔮 Cristaux de Pouvoir</h2>
                <p className="text-purple-300 text-sm">Les quatre éléments de la magie web</p>
              </div>
              
              <div className="h-96 relative perspective-1000">
                <div 
                  ref={carouselRef}
                  className="relative w-full h-full preserve-3d transition-transform duration-1000"
                  style={{
                    transform: `rotateY(${-activeIndex * (360 / carouselItems.length)}deg)`
                  }}
                >
                  {carouselItems.map((item, index) => {
                    const angle = index * (360 / carouselItems.length);
                    const isActive = activeIndex === index;
                    return (
                      <div
                        key={item.id}
                        className={`absolute w-52 h-80 transition-all duration-700 cursor-pointer group ${
                          isActive ? 'z-20' : 'z-10'
                        }`}
                        style={{
                          transform: `rotateY(${angle}deg) translateZ(380px)`,
                          left: 'calc(50% - 104px)',
                          top: 'calc(50% - 160px)',
                        }}
                        onClick={() => setActiveIndex(index)}
                      >
                        <div className={`w-full h-full rounded-3xl overflow-hidden shadow-2xl ${item.bgColor} transform transition-all duration-500 border-2 border-purple-400/30 ${
                          isActive ? 'scale-110 shadow-purple-500/50' : 'group-hover:scale-105 opacity-70'
                        }`}>
                          <div className="relative h-3/5 overflow-hidden">
                            <div className="w-full h-full bg-gradient-to-br from-purple-800/20 to-black/40"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-6xl animate-pulse">{item.element}</div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          </div>
                          <div className="p-5 h-2/5 flex flex-col justify-center bg-black/40 backdrop-blur-sm">
                            <h3 className="font-bold text-white mb-2 text-center">{item.title}</h3>
                            <p className="text-sm text-purple-200 text-center leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Runes d'indication */}
              <div className="flex justify-center gap-3 mt-8">
                {carouselItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-4 h-4 rounded-full transition-all duration-300 border-2 ${
                      activeIndex === index 
                        ? 'bg-yellow-400 border-yellow-400 scale-125 shadow-lg shadow-yellow-400/50' 
                        : 'bg-transparent border-purple-400 hover:border-yellow-400 hover:bg-yellow-400/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Parchemins de sagesse */}
          <div className="xl:w-1/2 w-full">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-purple-200 mb-2">📜 Parchemins de Sagesse</h2>
              <p className="text-purple-300 text-sm">Connaissances ancestrales du développement mystique</p>
            </div>
            
            <div className="space-y-4">
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-8xl mb-6 animate-bounce">🔍</div>
                  <h3 className="text-2xl font-semibold text-purple-200 mb-4">Les brumes cachent la réponse</h3>
                  <p className="text-purple-300">Modifiez votre incantation de recherche ou explorez d'autres arcanes</p>
                  <div className="mt-6">
                    <button 
                      onClick={() => {setSearchQuery(''); setSelectedCategory('Toutes les Arcanes');}}
                      className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all"
                    >
                      🔮 Dissiper les brumes
                    </button>
                  </div>
                </div>
              ) : (
                filteredFaqs.map((faq, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <div 
                      key={faq.id}
                      className={`group p-6 rounded-2xl transition-all duration-700 cursor-pointer backdrop-blur-sm border-2 ${
                        isActive 
                          ? 'bg-gradient-to-r from-purple-900/80 to-indigo-900/80 border-yellow-400/50 shadow-2xl shadow-yellow-400/20 scale-[1.02]' 
                          : 'bg-black/40 border-purple-400/30 hover:bg-purple-900/40 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/25 hover:scale-[1.01]'
                      }`}
                      onClick={() => setActiveIndex(index)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-4 mb-4">
                            <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold transition-all duration-300 border-2 ${
                              isActive 
                                ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-black border-yellow-400 shadow-lg shadow-yellow-400/50' 
                                : 'bg-purple-800/50 text-purple-200 border-purple-400/30 group-hover:border-purple-400/50'
                            }`}>
                              {index + 1}
                            </span>
                            
                            <div className="flex flex-wrap gap-2">
                              <span className={`px-3 py-1 text-xs rounded-full font-medium border ${
                                isActive ? 'bg-yellow-400/20 text-yellow-300 border-yellow-400/30' : 'bg-purple-800/30 text-purple-200 border-purple-400/30'
                              }`}>
                                {faq.element} {faq.category}
                              </span>
                              
                              <span className={`px-3 py-1 text-xs rounded-full font-medium border ${difficultyColors[faq.difficulty]} text-white`}>
                                {faq.difficulty}
                              </span>
                              
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                                <span className="text-xs text-purple-300">{faq.popularity}%</span>
                              </div>
                            </div>
                          </div>
                          
                          <h3 className="text-lg font-semibold text-purple-100 mb-3 group-hover:text-yellow-300 transition-colors leading-relaxed">
                            {faq.question}
                          </h3>
                          
                          <div className={`overflow-hidden transition-all duration-700 ${
                            isActive ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                          }`}>
                            <div className="pt-3 border-t border-purple-400/30">
                              <p className="text-purple-200 leading-relaxed mb-4 text-justify">{faq.answer}</p>
                              <div className="flex items-center justify-between text-xs text-purple-300">
                                <span>📅 Révélé le {new Date(faq.lastUpdated).toLocaleDateString('fr-FR')}</span>
                                <div className="flex items-center gap-4">
                                  <button 
                                    onClick={(e) => handleLike(faq.id, e)}
                                    className={`flex items-center gap-1 transition-all hover:scale-110 ${
                                      likedQuestions.has(faq.id) 
                                        ? 'text-red-400 animate-pulse' 
                                        : 'text-purple-400 hover:text-red-400'
                                    }`}
                                  >
                                    {likedQuestions.has(faq.id) ? '❤️ Sagesse appréciée !' : '🤍 Sagesse utile ?'}
                                  </button>
                                  <button className="text-yellow-400 hover:text-yellow-300 font-medium transition-colors hover:scale-110">
                                    ✨ Partager la magie
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <ChevronDown className={`w-6 h-6 text-purple-400 transition-all duration-300 ml-4 ${
                          isActive ? 'rotate-180 text-yellow-400 animate-pulse' : 'group-hover:text-purple-300'
                        }`} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            
          </div>
        </div>

        {/* Oracle flottant */}
      

        {/* Barre de progression de l'illumination */}
        <div className="fixed top-0 left-0 w-full h-2 bg-black/50 z-50 border-b border-purple-400/30">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 via-yellow-400 to-pink-500 transition-all duration-300 shadow-lg"
            style={{ 
              width: `${Math.min(100, (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)}%` 
            }}
          ></div>
        </div>

        {/* Effet de brume au bas de page */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-purple-900/50 to-transparent pointer-events-none"></div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .preserve-3d {
          transform-style: preserve-3d;
        }
        
        kbd {
          font-family: monospace;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
};

export default FaqSection;