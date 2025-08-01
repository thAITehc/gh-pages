import React from 'react';
import { Info, Target, Users, Zap } from 'lucide-react';

const AboutSection = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Missão",
      description: "Democratizar o acesso às informações mais recentes sobre inteligência artificial, mantendo nossa comunidade sempre atualizada."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Comunidade",
      description: "Construir uma comunidade engajada de entusiastas, desenvolvedores e profissionais interessados no futuro da IA."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Inovação",
      description: "Destacar as inovações mais impactantes e revolucionárias que estão moldando o futuro da tecnologia."
    }
  ];

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-effect px-4 py-2 rounded-full mb-6 neon-border">
            <Info className="w-4 h-4 text-accent" />
            <span className="text-sm">Sobre nós</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Sobre a <span className="text-gradient">TH TECH</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            A TH TECH é seu portal de referência para as últimas novidades e inovações 
            no mundo da inteligência artificial. Nossa missão é manter você sempre 
            atualizado com o que há de mais avançado em IA.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <div key={index} className="glass-effect rounded-xl p-8 text-center hover-glow transition-all">
              <div className="w-16 h-16 bg-accent/20 rounded-full mx-auto mb-6 flex items-center justify-center text-accent">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className="glass-effect rounded-2xl p-8 md:p-12">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Nossa História
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              Fundada em 2025, a TH TECH nasceu da necessidade de criar um espaço 
              dedicado às novidades mais relevantes do mundo da inteligência artificial. 
              Com o rápido avanço da tecnologia, percebemos que era essencial ter uma 
              fonte confiável e atualizada de informações.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Desde então, temos acompanhado de perto os desenvolvimentos da Manus AI, 
              as evoluções do ChatGPT, e todas as principais inovações que estão 
              transformando nossa sociedade. Nosso compromisso é trazer essas 
              informações de forma clara, acessível e sempre em primeira mão.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">2025</div>
                <div className="text-sm text-muted-foreground">Fundação</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">100+</div>
                <div className="text-sm text-muted-foreground">Artigos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">50K+</div>
                <div className="text-sm text-muted-foreground">Leitores</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Atualizações</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

