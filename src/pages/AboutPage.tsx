import React, { useEffect, useRef, useState } from 'react';

export default function ModernAboutPageGSAP() {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const featuresRef = useRef(null);
  const teamRef = useRef(null);
  const ctaRef = useRef(null);
  const cursorRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Custom cursor follow with enhanced effects
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Advanced GSAP-like animations with incredible effects
    const initAnimations = () => {
      // Hero section staggered animation with enhanced timing
      setTimeout(() => {
        const heroElements = heroRef.current?.querySelectorAll('.hero-animate');
        heroElements?.forEach((el, index) => {
          setTimeout(() => {
            el.style.transform = 'translateY(0) rotateX(0) scale(1)';
            el.style.opacity = '1';
            el.style.filter = 'blur(0px)';
          }, index * 300);
        });
      }, 300);

      // Enhanced floating elements animation
      const floatingElements = document.querySelectorAll('.floating-shape');
      floatingElements.forEach((el, index) => {
        const randomDelay = Math.random() * 3000;
        const randomDuration = 4000 + Math.random() * 3000;
        
        setTimeout(() => {
          el.style.animation = `floatAnimation ${randomDuration}ms ease-in-out infinite, pulseGlow 2s ease-in-out infinite alternate`;
          el.style.animationDelay = `${randomDelay}ms`;
        }, 200);
      });

      // Parallax scroll effect
      const handleScroll = () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        parallaxElements.forEach((element, index) => {
          const speed = 0.1 + (index * 0.05);
          const yPos = -(scrolled * speed);
          element.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.02}deg)`;
        });
      };

      window.addEventListener('scroll', handleScroll);

      // Advanced Intersection Observer with enhanced effects
      const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -100px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const target = entry.target;
            
            if (target.classList.contains('stats-section')) {
              const cards = target.querySelectorAll('.stat-card');
              cards.forEach((card, index) => {
                setTimeout(() => {
                  card.style.transform = 'translateY(0) rotateY(0) scale(1)';
                  card.style.opacity = '1';
                  card.style.filter = 'blur(0px)';
                  
                  // Enhanced counter animation
                  const counter = card.querySelector('.counter');
                  if (counter) {
                    const finalValue = parseInt(counter.textContent.replace(/\D/g, ''));
                    let currentValue = 0;
                    const increment = finalValue / 150;
                    
                    const countInterval = setInterval(() => {
                      currentValue += increment;
                      if (currentValue >= finalValue) {
                        currentValue = finalValue;
                        clearInterval(countInterval);
                      }
                      const suffix = counter.textContent.includes('+') ? '+' : 
                                   counter.textContent.includes('%') ? '%' : 
                                   counter.textContent.includes('k') ? 'k' : '';
                      counter.textContent = Math.floor(currentValue) + suffix;
                    }, 15);
                  }
                }, index * 200);
              });
            }

            if (target.classList.contains('features-section')) {
              const featureCards = target.querySelectorAll('.feature-card');
              featureCards.forEach((card, index) => {
                setTimeout(() => {
                  card.style.transform = 'translateX(0) rotateZ(0) scale(1)';
                  card.style.opacity = '1';
                  card.style.filter = 'blur(0px)';
                }, index * 250);
              });
            }

            if (target.classList.contains('team-section')) {
              const teamCards = target.querySelectorAll('.team-member');
              teamCards.forEach((card, index) => {
                setTimeout(() => {
                  card.style.transform = 'translateY(0) rotateX(0) scale(1)';
                  card.style.opacity = '1';
                  card.style.filter = 'blur(0px)';
                }, index * 300);
              });
            }

            if (target.classList.contains('cta-section')) {
              const ctaElements = target.querySelectorAll('.cta-animate');
              ctaElements.forEach((el, index) => {
                setTimeout(() => {
                  el.style.transform = 'translateY(0) scale(1) rotateX(0)';
                  el.style.opacity = '1';
                  el.style.filter = 'blur(0px)';
                }, index * 400);
              });
            }
          }
        });
      }, observerOptions);

      document.querySelectorAll('.animate-section').forEach(section => {
        observer.observe(section);
      });

      return () => {
        observer.disconnect();
        document.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('scroll', handleScroll);
      };
    };

    return initAnimations();
  }, []);

  const stats = [
    { number: "250k", suffix: "+", label: "Utilisateurs Actifs", icon: "👥", color: "from-white/90 to-white/60" },
    { number: "95", suffix: "%", label: "Satisfaction Client", icon: "⭐", color: "from-white/80 to-white/50" },
    { number: "180", suffix: "+", label: "Pays Couverts", icon: "🌍", color: "from-white/85 to-white/55" },
    { number: "50k", suffix: "+", label: "Heures de Formation", icon: "🎓", color: "from-white/90 to-white/65" }
  ];

  const features = [
    {
      title: "Intelligence Artificielle",
      description: "Parcours d'apprentissage personnalisés grâce à l'IA avancée qui s'adapte à votre rythme et style d'apprentissage unique.",
      icon: "🤖",
      color: "from-white/70 to-white/40"
    },
    {
      title: "Réalité Virtuelle",
      description: "Immersion totale dans des environnements 3D interactifs pour une expérience d'apprentissage révolutionnaire.",
      icon: "🥽",
      color: "from-white/65 to-white/35"
    },
    {
      title: "Apprentissage Social",
      description: "Connectez-vous avec une communauté mondiale d'apprenants et partagez vos connaissances en temps réel.",
      icon: "🤝",
      color: "from-white/75 to-white/45"
    },
    {
      title: "Analytics Avancés",
      description: "Suivez vos progrès avec des métriques détaillées et des insights personnalisés pour optimiser votre apprentissage.",
      icon: "📊",
      color: "from-white/80 to-white/50"
    }
  ];

  const team = [
    { 
      name: "Alexandra Chen", 
      role: "CEO & Fondatrice", 
      description: "Visionnaire de l'éducation numérique",
      avatar: "AC",
      color: "from-white/85 to-white/60"
    },
    { 
      name: "Marcus Rodriguez", 
      role: "CTO", 
      description: "Architecte de l'innovation technique",
      avatar: "MR",
      color: "from-white/80 to-white/55"
    },
    { 
      name: "Sarah Johnson", 
      role: "Head of Design", 
      description: "Créatrice d'expériences exceptionnelles",
      avatar: "SJ",
      color: "from-white/90 to-white/65"
    },
    { 
      name: "David Kim", 
      role: "Lead AI Engineer", 
      description: "Pionnier de l'intelligence artificielle",
      avatar: "DK",
      color: "from-white/75 to-white/50"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden relative">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }

        .custom-cursor {
          position: fixed;
          width: 24px;
          height: 24px;
          background: radial-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.4) 100%);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transition: all 0.15s cubic-bezier(0.25, 0.8, 0.25, 1);
          backdrop-filter: blur(15px);
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
          animation: cursorPulse 2s ease-in-out infinite;
        }

        @keyframes cursorPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.2); opacity: 1; }
        }

        .hero-section {
          min-height: 100vh;
          background: 
            radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.05) 0%, transparent 70%),
            radial-gradient(circle at 80% 60%, rgba(255, 255, 255, 0.03) 0%, transparent 70%),
            radial-gradient(circle at 40% 80%, rgba(255, 255, 255, 0.04) 0%, transparent 70%),
            linear-gradient(135deg, #0f172a 0%, #1e293b 30%, #334155 70%, #475569 100%);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .floating-shape {
          position: absolute;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02));
          backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .floating-shape-1 {
          width: 400px;
          height: 400px;
          top: 5%;
          left: 5%;
        }

        .floating-shape-2 {
          width: 280px;
          height: 280px;
          top: 55%;
          right: 10%;
        }

        .floating-shape-3 {
          width: 200px;
          height: 200px;
          bottom: 15%;
          left: 65%;
        }

        @keyframes floatAnimation {
          0%, 100% {
            transform: translateY(0px) rotate(0deg) scale(1);
            opacity: 0.6;
          }
          25% {
            transform: translateY(-30px) rotate(90deg) scale(1.1);
            opacity: 0.8;
          }
          50% {
            transform: translateY(-15px) rotate(180deg) scale(0.95);
            opacity: 1;
          }
          75% {
            transform: translateY(20px) rotate(270deg) scale(1.05);
            opacity: 0.7;
          }
        }

        @keyframes pulseGlow {
          0% {
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
          }
          100% {
            box-shadow: 0 0 40px rgba(255, 255, 255, 0.3);
          }
        }

        .hero-animate {
          opacity: 0;
          transform: translateY(120px) rotateX(30deg) scale(0.7);
          filter: blur(10px);
          transition: all 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .hero-title {
          font-size: 7rem;
          font-weight: 900;
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 30%, #e2e8f0 70%, #cbd5e1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-align: center;
          line-height: 1;
          letter-spacing: -0.05em;
          margin-bottom: 2rem;
          text-shadow: 0 0 40px rgba(255, 255, 255, 0.1);
          animation: titleGlow 3s ease-in-out infinite alternate;
        }

        @keyframes titleGlow {
          0% {
            filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.1));
          }
          100% {
            filter: drop-shadow(0 0 30px rgba(255, 255, 255, 0.3));
          }
        }

        .hero-subtitle {
          font-size: 1.6rem;
          background: linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-align: center;
          max-width: 850px;
          margin: 0 auto 3rem;
          line-height: 1.6;
          font-weight: 400;
        }

        .gradient-btn {
          padding: 1.2rem 3rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          border: none;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .gradient-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.6s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .gradient-btn:hover::before {
          left: 100%;
        }

        .primary-gradient {
          background: linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%);
          color: #1e293b;
          box-shadow: 0 10px 30px rgba(255, 255, 255, 0.2);
        }

        .primary-gradient:hover {
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 25px 50px rgba(255, 255, 255, 0.4);
          background: linear-gradient(135deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.9) 100%);
        }

        .secondary-gradient {
          background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
          color: #ffffff;
          border: 2px solid rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(15px);
        }

        .secondary-gradient:hover {
          background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%);
          border-color: rgba(255, 255, 255, 0.5);
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 20px 40px rgba(255, 255, 255, 0.2);
        }

        .stat-card {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 28px;
          padding: 3.5rem 2.5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
          transform: translateY(150px) rotateY(45deg) scale(0.6);
          opacity: 0;
          filter: blur(15px);
          transition: all 1.2s cubic-bezier(0.23, 1, 0.32, 1);
          backdrop-filter: blur(25px);
        }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--card-gradient);
          opacity: 0.8;
        }

        .stat-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--card-gradient);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .stat-card:hover::after {
          opacity: 0.05;
        }

        .stat-card:hover {
          transform: translateY(-25px) rotateY(0deg) scale(1.08);
          border-color: rgba(255, 255, 255, 0.3);
          box-shadow: 0 30px 60px rgba(255, 255, 255, 0.1);
        }

        .stat-icon {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          filter: drop-shadow(0 8px 16px rgba(255, 255, 255, 0.1));
          animation: iconFloat 3s ease-in-out infinite;
        }

        @keyframes iconFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }

        .counter {
          font-size: 4rem;
          font-weight: 900;
          background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
          line-height: 1;
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.2);
        }

        .stat-label {
          background: linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-size: 1.1rem;
          font-weight: 500;
        }

        .feature-card {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 24px;
          padding: 3rem;
          position: relative;
          overflow: hidden;
          transform: translateX(-150px) rotateZ(-10deg) scale(0.8);
          opacity: 0;
          filter: blur(12px);
          transition: all 1.2s cubic-bezier(0.23, 1, 0.32, 1);
          backdrop-filter: blur(20px);
        }

        .feature-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--feature-gradient);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .feature-card:hover::before {
          opacity: 0.08;
        }

        .feature-card:hover {
          transform: translateX(10px) rotateZ(2deg) scale(1.05);
          border-color: rgba(255, 255, 255, 0.25);
          box-shadow: 0 25px 50px rgba(255, 255, 255, 0.1);
        }

        .feature-icon {
          font-size: 3.5rem;
          margin-bottom: 2rem;
          filter: drop-shadow(0 8px 16px rgba(255, 255, 255, 0.1));
          animation: featureIconSpin 4s linear infinite;
        }

        @keyframes featureIconSpin {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(360deg); }
        }

        .feature-title {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          background: linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .feature-description {
          background: linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.7;
        }

        .team-member {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.03) 100%);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 28px;
          padding: 3rem;
          text-align: center;
          position: relative;
          overflow: hidden;
          transform: translateY(120px) rotateX(45deg) scale(0.7);
          opacity: 0;
          filter: blur(10px);
          transition: all 1.2s cubic-bezier(0.23, 1, 0.32, 1);
          backdrop-filter: blur(25px);
        }

        .team-member:hover {
          transform: translateY(-20px) rotateX(0deg) scale(1.05);
          border-color: rgba(255, 255, 255, 0.3);
          box-shadow: 0 30px 60px rgba(255, 255, 255, 0.15);
        }

        .team-avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          margin: 0 auto 2rem;
          background: var(--avatar-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          color: #1e293b;
          font-weight: 900;
          position: relative;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(255, 255, 255, 0.2);
          border: 3px solid rgba(255, 255, 255, 0.2);
        }

        .team-avatar::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(135deg, transparent, rgba(255,255,255,0.4), transparent);
          transform: rotate(45deg);
          transition: all 0.8s ease;
          opacity: 0;
        }

        .team-member:hover .team-avatar::before {
          opacity: 1;
          animation: shimmer 1.2s ease-in-out;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }

        .team-name {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .team-role {
          background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.6) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .team-description {
          background: linear-gradient(135deg, #94a3b8 0%, #64748b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-size: 0.9rem;
        }

        .cta-animate {
          opacity: 0;
          transform: translateY(80px) scale(0.8) rotateX(20deg);
          filter: blur(8px);
          transition: all 1.5s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .section-title {
          font-size: 4rem;
          font-weight: 900;
          text-align: center;
          margin-bottom: 1.5rem;
          background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 50%, #e2e8f0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 0 0 30px rgba(255, 255, 255, 0.1);
        }

        .section-subtitle {
          background: linear-gradient(135deg, #94a3b8 0%, #64748b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-size: 1.3rem;
          text-align: center;
          margin-bottom: 4rem;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }

        .cta-title {
          font-size: 5rem;
          font-weight: 900;
          margin-bottom: 2rem;
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 30%, #e2e8f0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 0 0 40px rgba(255, 255, 255, 0.2);
        }

        .cta-description {
          font-size: 1.8rem;
          margin-bottom: 3rem;
          background: linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 4.5rem; }
          .hero-subtitle { font-size: 1.3rem; }
          .section-title { font-size: 3rem; }
          .cta-title { font-size: 3.5rem; }
          .counter { font-size: 3rem; }
          .floating-shape-1, .floating-shape-2, .floating-shape-3 {
            opacity: 0.3;
            transform: scale(0.6);
          }
        }
      `}</style>

      {/* Custom Cursor */}
      <div ref={cursorRef} className="custom-cursor"></div>

      {/* Hero Section */}
      <section className="hero-section relative" ref={heroRef}>
        <div className="floating-shape floating-shape-1 parallax-element"></div>
        <div className="floating-shape floating-shape-2 parallax-element"></div>
        <div className="floating-shape floating-shape-3 parallax-element"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="hero-title hero-animate">
            TechnoLearn
          </h1>
          <p className="hero-subtitle hero-animate">
            Révolutionnez votre apprentissage avec l'intelligence artificielle, 
            la réalité virtuelle et une communauté d'experts passionnés.
          </p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center hero-animate">
            <button className="gradient-btn primary-gradient">
              Commencer l'Aventure
            </button>
            <button className="gradient-btn secondary-gradient">
              Découvrir la Démo
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 stats-section animate-section" ref={statsRef}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">Performances Exceptionnelles</h2>
            <p className="section-subtitle">
              Des chiffres qui témoignent de notre impact global
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="stat-card"
                style={{'--card-gradient': `linear-gradient(135deg, ${stat.color.split(' ')[0].replace('from-', 'rgba(255,255,255,0.9)')}, ${stat.color.split(' ')[1].replace('to-', 'rgba(255,255,255,0.6)')})`}}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="counter">{stat.number}{stat.suffix}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 features-section animate-section" ref={featuresRef}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">Technologies Avancées</h2>
            <p className="section-subtitle">
              Des outils révolutionnaires pour transformer votre expérience d'apprentissage
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card"
                style={{'--feature-gradient': `linear-gradient(135deg, ${feature.color.split(' ')[0].replace('from-', 'rgba(255,255,255,0.7)')}, ${feature.color.split(' ')[1].replace('to-', 'rgba(255,255,255,0.4)')})`}}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 team-section animate-section" ref={teamRef}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">Équipe d'Exception</h2>
            <p className="section-subtitle">
              Les visionnaires qui construisent l'avenir de l'éducation
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="team-member">
                <div 
                  className="team-avatar"
                  style={{'--avatar-gradient': `linear-gradient(135deg, ${member.color.split(' ')[0].replace('from-', 'rgba(255,255,255,0.85)')}, ${member.color.split(' ')[1].replace('to-', 'rgba(255,255,255,0.6)')})`}}
                >
                  {member.avatar}
                </div>
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-description">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </div>
  );
}