import React from 'react';
import { Newspaper, TrendingUp } from 'lucide-react';
import NewsCard from './NewsCard';

const NewsSection = () => {
  const newsData = [
    {
      id: 1,
      title: "Google I/O 2025: 15 Novidades Insanas de IA",
      description: "O Google I/O 2025 foi um verdadeiro show de tecnologia e inovação! Descubra as 15 principais novidades apresentadas no evento, incluindo avanços em IA generativa, automação inteligente e muito mais.",
      date: "23 de Maio, 2025",
      category: "Google",
      link: "https://www.youtube.com/watch?v=iCIafpg5Xg0"
    },
    {
      id: 2,
      title: "Manus AI: A Revolução dos Agentes Autônomos",
      description: "Manus é um agente de IA geral que transforma seus pensamentos em ações. Capaz de realizar diversas tarefas no trabalho e na vida, representando o futuro da automação inteligente.",
      date: "30 de Maio, 2025",
      category: "Manus",
      link: "https://manus.im/"
    },
    {
      id: 3,
      title: "ChatGPT Agent: Nova Era da Assistência IA",
      description: "OpenAI apresenta o ChatGPT Agent, uma evolução significativa que permite ao ChatGPT realizar ações mais complexas e autônomas, expandindo suas capacidades além da conversação.",
      date: "17 de Julho, 2025",
      category: "OpenAI",
      link: "https://openai.com/news/"
    },
    {
      id: 4,
      title: "7 Tendências de IA para 2025",
      description: "Automação inteligente, hiperpersonalização, previsão de demanda aprimorada, robótica autônoma e IA colaborativa são algumas das principais tendências que moldarão o futuro da inteligência artificial.",
      date: "5 de Dezembro, 2024",
      category: "Tendências",
      link: "https://institucional.me.com.br/tendencias-de-ia-para-2025/"
    },
    {
      id: 5,
      title: "Manus vs ChatGPT: Comparativo Completo",
      description: "Uma análise detalhada entre Manus AI e ChatGPT, explorando as capacidades únicas de cada plataforma e como elas estão redefinindo o panorama da inteligência artificial.",
      date: "29 de Maio, 2025",
      category: "Comparativo",
      link: "https://www.youtube.com/watch?v=m98AwYj_BK0"
    },
    {
      id: 6,
      title: "ChatGPT: Novidades de Julho 2025",
      description: "Descubra as últimas atualizações do ChatGPT em julho de 2025, incluindo novos modelos, recursos empresariais expandidos e melhorias na experiência do usuário.",
      date: "22 de Julho, 2025",
      category: "OpenAI",
      link: "https://ttms.com/whats-new-in-chat-gpt-july-2025/"
    }
  ];

  return (
    <section id="news" className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-effect px-4 py-2 rounded-full mb-6 neon-border">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="text-sm">Em alta</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Últimas <span className="text-gradient">Novidades</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Fique por dentro das mais recentes inovações e desenvolvimentos 
            no mundo da inteligência artificial
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map((news) => (
            <NewsCard
              key={news.id}
              title={news.title}
              description={news.description}
              date={news.date}
              category={news.category}
              link={news.link}
            />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="group glass-effect neon-border px-8 py-4 rounded-lg font-semibold transition-all hover-glow flex items-center space-x-2 mx-auto">
            <Newspaper className="w-5 h-5" />
            <span>Ver Mais Notícias</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;

