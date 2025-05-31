import React, { useEffect, useRef, useState } from 'react';
import { Code, LayoutDashboard, Layers, Database, FileText, BookOpen } from 'lucide-react';

// Simulation de GSAP pour la démo
const gsap = {
  timeline: (options = {}) => ({
    fromTo: (target, from, to) => {
      const element = typeof target === 'string' ? document.querySelector(target) : target;
      if (!element) return;
      
      Object.assign(element.style, from);
      
      setTimeout(() => {
        Object.keys(to).forEach(key => {
          if (key === 'x') {
            element.style.transform = `translateX(${to[key]}px) ${element.style.transform?.replace(/translateX\([^)]*\)/, '') || ''}`;
          } else if (key === 'y') {
            element.style.transform = `translateY(${to[key]}px) ${element.style.transform?.replace(/translateY\([^)]*\)/, '') || ''}`;
          } else if (key === 'scale') {
            element.style.transform = `scale(${to[key]}) ${element.style.transform?.replace(/scale\([^)]*\)/, '') || ''}`;
          } else if (key === 'rotateY') {
            element.style.transform = `rotateY(${to[key]}) ${element.style.transform?.replace(/rotateY\([^)]*\)/, '') || ''}`;
          } else if (key === 'rotateX') {
            element.style.transform = `rotateX(${to[key]}) ${element.style.transform?.replace(/rotateX\([^)]*\)/, '') || ''}`;
          } else if (key === 'rotateZ') {
            element.style.transform = `rotateZ(${to[key]}) ${element.style.transform?.replace(/rotateZ\([^)]*\)/, '') || ''}`;
          } else if (key !== 'duration' && key !== 'ease' && key !== 'repeat' && key !== 'onComplete') {
            element.style[key] = to[key];
          }
        });
        
        if (to.onComplete) {
          setTimeout(to.onComplete, (to.duration || 1) * 1000);
        }
      }, 50);
      
      return this;
    },
    to: (target, options) => {
      const element = typeof target === 'string' ? document.querySelector(target) : target;
      if (!element) return;
      
      Object.keys(options).forEach(key => {
        if (key === 'x') {
          element.style.transform = `translateX(${options[key]}px) ${element.style.transform?.replace(/translateX\([^)]*\)/, '') || ''}`;
        } else if (key === 'y') {
          element.style.transform = `translateY(${options[key]}px) ${element.style.transform?.replace(/translateY\([^)]*\)/, '') || ''}`;
        } else if (key === 'scale') {
          element.style.transform = `scale(${options[key]}) ${element.style.transform?.replace(/scale\([^)]*\)/, '') || ''}`;
        } else if (key === 'rotateY') {
          element.style.transform = `rotateY(${options[key]}) ${element.style.transform?.replace(/rotateY\([^)]*\)/, '') || ''}`;
        } else if (key !== 'duration' && key !== 'ease' && key !== 'repeat' && key !== 'yoyo' && key !== 'delay') {
          element.style[key] = options[key];
        }
      });
      
      return this;
    },
    kill: () => {}
  }),
  to: (target, options) => {
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (!element) return;
    
    element.style.transition = `all ${options.duration || 1}s ${options.ease || 'ease'}`;
    
    setTimeout(() => {
      Object.keys(options).forEach(key => {
        if (key === 'x') {
          element.style.transform = `translateX(${options[key]}px) ${element.style.transform?.replace(/translateX\([^)]*\)/, '') || ''}`;
        } else if (key === 'y') {
          element.style.transform = `translateY(${options[key]}px) ${element.style.transform?.replace(/translateY\([^)]*\)/, '') || ''}`;
        } else if (key === 'scale') {
          element.style.transform = `scale(${options[key]}) ${element.style.transform?.replace(/scale\([^)]*\)/, '') || ''}`;
        } else if (key === 'rotateY') {
          element.style.transform = `rotateY(${options[key]}) ${element.style.transform?.replace(/rotateY\([^)]*\)/, '') || ''}`;
        } else if (key === 'rotateX') {
          element.style.transform = `rotateX(${options[key]}) ${element.style.transform?.replace(/rotateX\([^)]*\)/, '') || ''}`;
        } else if (key === 'rotateZ') {
          element.style.transform = `rotateZ(${options[key]}) ${element.style.transform?.replace(/rotateZ\([^)]*\)/, '') || ''}`;
        } else if (key !== 'duration' && key !== 'ease' && key !== 'repeat' && key !== 'yoyo' && key !== 'delay') {
          element.style[key] = options[key];
        }
      });
    }, (options.delay || 0) * 1000);
  },
  set: (target, options) => {
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (!element) return;
    
    Object.keys(options).forEach(key => {
      if (key === 'x') {
        element.style.transform = `translateX(${options[key]}px) ${element.style.transform?.replace(/translateX\([^)]*\)/, '') || ''}`;
      } else if (key === 'y') {
        element.style.transform = `translateY(${options[key]}px) ${element.style.transform?.replace(/translateY\([^)]*\)/, '') || ''}`;
      } else {
        element.style[key] = options[key];
      }
    });
  },
  utils: {
    random: (min, max) => Math.random() * (max - min) + min
  }
};

const categories = [
  {
    title: "Développement Web",
    icon: Code,
    courseCount: 230,
    color: "bg-blue-500",
    href: "/categories/web",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "Cybersécurité",
    icon: LayoutDashboard,
    courseCount: 145,
    color: "bg-red-500",
    href: "/categories/cybersecurity",
    gradient: "from-red-500 to-pink-500"
  },
  {
    title: "Design",
    icon: Layers,
    courseCount: 120,
    color: "bg-purple-500",
    href: "/categories/design",
    gradient: "from-purple-500 to-indigo-500"
  },
  {
    title: "Data Science",
    icon: Database,
    courseCount: 180,
    color: "bg-green-500",
    href: "/categories/data-science",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    title: "Développement Mobile",
    icon: FileText,
    courseCount: 95,
    color: "bg-orange-500",
    href: "/categories/mobile",
    gradient: "from-orange-500 to-yellow-500"
  },
  {
    title: "DevOps",
    icon: BookOpen,
    courseCount: 75,
    color: "bg-teal-500",
    href: "/categories/devops",
    gradient: "from-teal-500 to-cyan-500"
  },
];

const CategoriesSection = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const wrapperRef = useRef(null);
  const titleRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Dupliquer les catégories pour créer un effet de carrousel infini
  const displayCategories = [...categories, ...categories, ...categories];

  useEffect(() => {
    // Observer d'intersection pour déclencher les animations quand la section est visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (wrapperRef.current) {
      observer.observe(wrapperRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    const cards = cardsRef.current.filter(card => card);
    const title = titleRef.current;
    
    if (!wrapper || !container || cards.length === 0) return;

    // Animation d'entrée du titre
    gsap.to(title, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "elastic.out(1, 0.8)",
      delay: 0.2
    });

    // Animation d'entrée des cartes avec effet de vague
    cards.slice(0, categories.length).forEach((card, index) => {
      gsap.to(card, {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateY: 0,
        duration: 1.5,
        ease: "elastic.out(1.2, 0.5)",
        delay: 0.5 + index * 0.15
      });
    });

    // Animation de carrousel automatique
    const autoSlide = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % categories.length);
    }, 4000);

    // Animation de flottement continu pour les cartes
    cards.forEach((card, index) => {
      const animateFloat = () => {
        gsap.to(card, {
          y: gsap.utils.random(-10, 10),
          rotateX: gsap.utils.random(-5, 5),
          rotateZ: gsap.utils.random(-3, 3),
          duration: gsap.utils.random(3, 5),
          ease: "sine.inOut",
          onComplete: animateFloat
        });
      };
      
      setTimeout(animateFloat, index * 200);
    });

    return () => {
      clearInterval(autoSlide);
    };
  }, [isVisible]);

  // Animation de transition du carrousel
  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.to(containerRef.current, {
      x: -currentIndex * 320, // 300px width + 20px gap
      duration: 1,
      ease: "power2.out"
    });
  }, [currentIndex]);

  const handleCardHover = (index, isEntering) => {
    const card = cardsRef.current[index];
    if (!card) return;

    if (isEntering) {
      gsap.to(card, {
        scale: 1.1,
        rotateY: 15,
        y: -20,
        duration: 0.6,
        ease: "elastic.out(1, 0.8)"
      });
      
      // Animation de l'icône
      const icon = card.querySelector('.category-icon');
      if (icon) {
        gsap.to(icon, {
          rotateY: 360,
          scale: 1.2,
          duration: 0.8,
          ease: "back.out(1.7)"
        });
      }
      
      // Animation du texte
      const title = card.querySelector('.category-title');
      if (title) {
        gsap.to(title, {
          color: "#ffffff",
          textShadow: "0 0 20px rgba(255,255,255,0.8)",
          duration: 0.3
        });
      }
    } else {
      gsap.to(card, {
        scale: 1,
        rotateY: 0,
        y: 0,
        duration: 0.4,
        ease: "power2.out"
      });
      
      const icon = card.querySelector('.category-icon');
      if (icon) {
        gsap.to(icon, {
          rotateY: 0,
          scale: 1,
          duration: 0.4
        });
      }
      
      const title = card.querySelector('.category-title');
      if (title) {
        gsap.to(title, {
          color: "#1f2937",
          textShadow: "none",
          duration: 0.3
        });
      }
    }
  };

  const handleCardClick = (index) => {
    const card = cardsRef.current[index];
    if (!card) return;

    // Animation de clic avec effet de rebond
    gsap.to(card, {
      scale: 0.95,
      duration: 0.1,
      ease: "power2.out",
      onComplete: () => {
        gsap.to(card, {
          scale: 1.05,
          duration: 0.2,
          ease: "elastic.out(1, 0.3)",
          onComplete: () => {
            gsap.to(card, {
              scale: 1,
              duration: 0.2
            });
          }
        });
      }
    });

    // Effet de particules (simulation)
    const rect = card.getBoundingClientRect();
    createParticleEffect(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  const createParticleEffect = (x, y) => {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'];
    
    for (let i = 0; i < 12; i++) {
      const particle = document.createElement('div');
      particle.style.position = 'fixed';
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      particle.style.width = '6px';
      particle.style.height = '6px';
      particle.style.borderRadius = '50%';
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '1000';
      
      document.body.appendChild(particle);
      
      const angle = (i / 12) * Math.PI * 2;
      const velocity = 100 + Math.random() * 100;
      
      gsap.to(particle, {
        x: Math.cos(angle) * velocity,
        y: Math.sin(angle) * velocity,
        opacity: 0,
        scale: 0,
        duration: 1,
        ease: "power2.out",
        onComplete: () => {
          document.body.removeChild(particle);
        }
      });
    }
  };

  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % categories.length);
  };

  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + categories.length) % categories.length);
  };

  return (
    <section 
      ref={wrapperRef}
      className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 overflow-hidden relative"
    >
      {/* Particules de fond animées */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-300 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6">
        {/* Titre principal */}
        <div 
          ref={titleRef}
          className="text-center mb-16 opacity-0 transform translate-y-10"
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-6">
            Explorez Nos Catégories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez un monde de possibilités avec nos formations spécialisées, 
            conçues pour transformer votre passion en expertise professionnelle.
          </p>
        </div>

        {/* Carrousel de catégories */}
        <div className="relative">
          <div className="overflow-hidden">
            <div 
              ref={containerRef}
              className="flex gap-8 transition-transform duration-1000 ease-out"
              style={{ width: `${displayCategories.length * 320}px` }}
            >
              {displayCategories.map((category, index) => {
                const IconComponent = category.icon;
                const realIndex = index % categories.length;
                
                return (
                  <div
                    key={`${category.title}-${index}`}
                    ref={el => cardsRef.current[index] = el}
                    className="flex-shrink-0 w-80 opacity-0 transform translate-y-20 scale-90 cursor-pointer"
                    style={{ transformStyle: 'preserve-3d' }}
                    onMouseEnter={() => handleCardHover(index, true)}
                    onMouseLeave={() => handleCardHover(index, false)}
                    onClick={() => handleCardClick(index)}
                  >
                    <div className={`bg-gradient-to-br ${category.gradient} p-8 rounded-3xl shadow-2xl relative overflow-hidden group h-64`}>
                      {/* Effet de brillance */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-1000" />
                      
                      {/* Icône */}
                      <div className="category-icon mb-6 transform-gpu">
                        <IconComponent size={48} className="text-white drop-shadow-lg" />
                      </div>
                      
                      {/* Contenu */}
                      <div>
                        <h3 className="category-title text-2xl font-bold text-white mb-3 transform-gpu">
                          {category.title}
                        </h3>
                        <div className="flex items-center justify-between">
                          <span className="text-white/90 text-lg font-medium">
                            {category.courseCount} cours
                          </span>
                          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <div className="w-6 h-6 bg-white rounded-full opacity-80" />
                          </div>
                        </div>
                      </div>
                      
                      {/* Motif décoratif */}
                      <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full" />
                      <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/20 rounded-full" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Contrôles de navigation */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 -translate-y-1/2 -left-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-50 transition-colors group"
          >
            <div className="w-0 h-0 border-t-4 border-b-4 border-r-6 border-transparent border-r-gray-600 group-hover:border-r-blue-600 transition-colors -ml-1" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute top-1/2 -translate-y-1/2 -right-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-50 transition-colors group"
          >
            <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent border-l-gray-600 group-hover:border-l-blue-600 transition-colors ml-1" />
          </button>
        </div>

        {/* Indicateurs de pagination */}
        <div className="flex justify-center mt-12 gap-3">
          {categories.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index 
                  ? 'bg-blue-600 w-8' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Statistiques */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">1000+</div>
            <div className="text-gray-600">Étudiants Actifs</div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">850+</div>
            <div className="text-gray-600">Cours Disponibles</div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-cyan-600 mb-2">98%</div>
            <div className="text-gray-600">Taux de Satisfaction</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>
    </section>
  );
};

export default CategoriesSection;