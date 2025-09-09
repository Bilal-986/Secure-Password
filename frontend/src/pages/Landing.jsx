import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  useEffect(() => {
    // Create floating particles
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.width = particle.style.height = Math.random() * 4 + 2 + 'px';
      particle.style.animationDelay = Math.random() * 20 + 's';
      particle.style.animationDuration = Math.random() * 10 + 20 + 's';
      document.querySelector('.particles')?.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, 30000);
    };

    const particleInterval = setInterval(createParticle, 300);
    return () => clearInterval(particleInterval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 animate-pulse-slow"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-indigo-600 via-purple-600 to-pink-600 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      
      {/* Particles */}
      <div className="particles"></div>

      {/* Hero Section */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-5xl mx-auto animate-fade-in">
          {/* Floating Logo */}
          <div className="mb-8 animate-float">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto shadow-2xl border border-white/30">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight text-shadow animate-slide-up">
            <span className="gradient-text">Secure</span>
            <br />
            Password Manager
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 leading-relaxed max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Keep your passwords safe and organized with our secure password manager. 
            Generate strong passwords, store them encrypted, and access them anywhere.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Link 
              to="/register" 
              className="group relative overflow-hidden bg-white/20 backdrop-blur-xl text-white font-bold text-lg px-10 py-4 rounded-2xl border border-white/30 hover:bg-white/30 transition-all duration-300 shadow-2xl hover:shadow-[0_35px_60px_-12px_rgba(0,0,0,0.25)] transform hover:-translate-y-2"
            >
              <span className="relative z-10">Get Started Free</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </Link>
            
            <Link 
              to="/login" 
              className="group bg-white/10 backdrop-blur-xl text-white font-semibold text-lg px-10 py-4 rounded-2xl border border-white/30 hover:bg-white/20 transition-all duration-300 shadow-2xl hover:shadow-[0_35px_60px_-12px_rgba(0,0,0,0.25)] transform hover:-translate-y-2"
            >
              Sign In
            </Link>
          </div>

          {/* Floating Features */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="glass-card p-6 text-center animate-float" style={{ animationDelay: '0s' }}>
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-white font-semibold mb-2">Military-Grade Encryption</h3>
              <p className="text-white/70 text-sm">Your data is never stored in plain text</p>
            </div>

            <div className="glass-card p-6 text-center animate-float" style={{ animationDelay: '1s' }}>
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-white font-semibold mb-2">Smart Password Generator</h3>
              <p className="text-white/70 text-sm">Generate strong, unique passwords</p>
            </div>

            <div className="glass-card p-6 text-center animate-float" style={{ animationDelay: '2s' }}>
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-white font-semibold mb-2">Instant Search</h3>
              <p className="text-white/70 text-sm">Find passwords in milliseconds</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 py-32 bg-white/5 backdrop-blur-xl">
        <div className="px-6">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 text-shadow">
              Powerful Features
            </h2>
            <p className="text-xl text-white/80">
              Everything you need to manage your passwords securely
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Feature Cards */}
            {[
              {
                icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
                title: "Secure Encryption",
                description: "All passwords are encrypted using military-grade encryption before being stored. Your data is never stored in plain text."
              },
              {
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
                title: "Password Generator",
                description: "Generate strong, unique passwords with customizable length and character types. Never use weak passwords again."
              },
              {
                icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
                title: "Smart Search",
                description: "Quickly find your passwords with intelligent search. Search by site name, username, or notes."
              },
              {
                icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
                title: "Organized Storage",
                description: "Keep your passwords organized with site names, usernames, and notes. Easy to manage and update."
              },
              {
                icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                title: "Easy Access",
                description: "Access your passwords from anywhere with our secure web interface. Quick copy and paste functionality."
              },
              {
                icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z",
                title: "Password Strength",
                description: "Built-in password strength checker ensures your passwords meet security standards. Get real-time feedback."
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="floating-card p-8 text-center hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 py-32">
        <div className="px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="glass-card p-16 animate-scale-in">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 text-shadow">
                Ready to Secure Your Passwords?
              </h2>
              <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
                Join thousands of users who trust our password manager to keep their accounts safe.
              </p>
              <Link 
                to="/register" 
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-xl px-12 py-6 rounded-2xl shadow-2xl hover:shadow-[0_35px_60px_-12px_rgba(0,0,0,0.25)] transform hover:-translate-y-2 transition-all duration-300 inline-block"
              >
                <span className="relative z-10">Start Free Today</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing; 