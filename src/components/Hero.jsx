import React from 'react';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 glass-effect px-4 py-2 rounded-full mb-8 neon-border">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm">Últimas novidades em IA</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            O Futuro da{' '}
            <span className="text-gradient">Inteligência Artificial</span>{' '}
            está aqui
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Descubra as últimas inovações em IA, desde os avanços revolucionários 
            da Manus até as novidades do ChatGPT e muito mais.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-all hover-glow flex items-center space-x-2">
              <span>Explorar Novidades</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="group glass-effect neon-border px-8 py-4 rounded-lg font-semibold transition-all hover-glow flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Ver Demos</span>
            </button>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl floating-animation"></div>
          <div className="absolute top-1/3 right-10 w-32 h-32 bg-accent/20 rounded-full blur-xl floating-animation" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-primary/30 rounded-full blur-xl floating-animation" style={{animationDelay: '4s'}}></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

