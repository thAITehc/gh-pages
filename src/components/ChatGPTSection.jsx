import React from 'react';
import { MessageSquare, Sparkles, Users, ArrowRight, ExternalLink } from 'lucide-react';

const ChatGPTSection = () => {
  const updates = [
    {
      title: "ChatGPT Agent",
      description: "Nova funcionalidade que permite ao ChatGPT realizar ações autônomas",
      date: "Julho 2025",
      status: "Novo"
    },
    {
      title: "Modelos Expandidos",
      description: "Suporte completo para GPT-4o em Custom GPTs para usuários Enterprise",
      date: "Junho 2025",
      status: "Atualizado"
    },
    {
      title: "Context Features",
      description: "Recursos aprimorados de contexto para conversas mais inteligentes",
      date: "Junho 2025",
      status: "Melhorado"
    }
  ];

  return (
    <section id="chatgpt" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="glass-effect rounded-2xl p-8 neon-border">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full mx-auto mb-6 flex items-center justify-center futuristic-glow">
                  <MessageSquare className="w-16 h-16 text-primary pulse-animation" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-gradient">
                  ChatGPT Evolution
                </h3>
                
                <p className="text-muted-foreground mb-6">
                  "Redefinindo conversas com IA desde 2022"
                </p>

                {/* Recent Updates */}
                <div className="space-y-3">
                  {updates.map((update, index) => (
                    <div key={index} className="glass-effect rounded-lg p-3 text-left">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-sm">{update.title}</h4>
                        <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">
                          {update.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-1">{update.description}</p>
                      <span className="text-xs text-muted-foreground">{update.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-xl floating-animation"></div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-accent/20 rounded-full blur-xl floating-animation" style={{animationDelay: '2s'}}></div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center space-x-2 glass-effect px-4 py-2 rounded-full mb-6 neon-border">
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-sm">ChatGPT</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">ChatGPT</span> em Evolução
            </h2>

            <p className="text-xl text-muted-foreground mb-8">
              O ChatGPT continua evoluindo com novas funcionalidades que expandem 
              suas capacidades além da conversação, incluindo agentes autônomos 
              e recursos empresariais avançados.
            </p>

            {/* Key Features */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Agentes autônomos com ChatGPT Agent</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Modelos expandidos para usuários Enterprise</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Recursos de contexto aprimorados</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Integração com múltiplos modelos de IA</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="glass-effect rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">100M+</div>
                <div className="text-sm text-muted-foreground">Usuários Ativos</div>
              </div>
              <div className="glass-effect rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">GPT-4o</div>
                <div className="text-sm text-muted-foreground">Modelo Atual</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-all hover-glow flex items-center space-x-2">
                <span>Experimentar ChatGPT</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group glass-effect neon-border px-6 py-3 rounded-lg font-semibold transition-all hover-glow flex items-center space-x-2">
                <ExternalLink className="w-5 h-5" />
                <span>Release Notes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatGPTSection;

