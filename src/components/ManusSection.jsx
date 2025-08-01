import React from 'react';
import { Brain, Zap, Target, ArrowRight, Play } from 'lucide-react';

const ManusSection = () => {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Agente Geral de IA",
      description: "Primeiro agente de IA de propósito geral capaz de transformar pensamentos em ações concretas."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Automação Inteligente",
      description: "Executa tarefas complexas automaticamente, desde pesquisas até criação de conteúdo."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Precisão SOTA",
      description: "Alcança resultados de estado da arte em diversas tarefas, superando limitações tradicionais."
    }
  ];

  return (
    <section id="manus" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center space-x-2 glass-effect px-4 py-2 rounded-full mb-6 neon-border">
              <Brain className="w-4 h-4 text-accent" />
              <span className="text-sm">Manus AI</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Conheça a <span className="text-gradient">Manus</span>
            </h2>

            <p className="text-xl text-muted-foreground mb-8">
              A Manus representa uma revolução na inteligência artificial, sendo o primeiro 
              agente de IA verdadeiramente geral que conecta mente e ação, transformando 
              ideias em resultados tangíveis.
            </p>

            {/* Features */}
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center text-accent">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-lg font-semibold transition-all hover-glow flex items-center space-x-2">
                <span>Explorar Manus</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group glass-effect neon-border px-6 py-3 rounded-lg font-semibold transition-all hover-glow flex items-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Ver Demo</span>
              </button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="glass-effect rounded-2xl p-8 neon-border">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-accent/30 to-primary/30 rounded-full mx-auto mb-6 flex items-center justify-center futuristic-glow">
                  <Brain className="w-16 h-16 text-accent pulse-animation" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-gradient">
                  Manus AI Agent
                </h3>
                
                <p className="text-muted-foreground mb-6">
                  "Transformando pensamentos em ações desde 2025"
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-effect rounded-lg p-4">
                    <div className="text-2xl font-bold text-accent">SOTA</div>
                    <div className="text-sm text-muted-foreground">Performance</div>
                  </div>
                  <div className="glass-effect rounded-lg p-4">
                    <div className="text-2xl font-bold text-accent">24/7</div>
                    <div className="text-sm text-muted-foreground">Disponível</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-xl floating-animation"></div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-primary/20 rounded-full blur-xl floating-animation" style={{animationDelay: '3s'}}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManusSection;

