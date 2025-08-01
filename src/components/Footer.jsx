import React from 'react';
import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logo} 
                alt="TH TECH Logo" 
                className="w-8 h-8"
              />
              <h3 className="text-xl font-bold text-gradient">TH TECH</h3>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Seu portal de referência para as últimas novidades e inovações 
              no mundo da inteligência artificial. Mantemos você atualizado 
              com o que há de mais avançado em IA.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center hover-glow transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center hover-glow transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center hover-glow transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center hover-glow transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-accent transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#news" className="text-muted-foreground hover:text-accent transition-colors">
                  Notícias
                </a>
              </li>
              <li>
                <a href="#manus" className="text-muted-foreground hover:text-accent transition-colors">
                  Manus
                </a>
              </li>
              <li>
                <a href="#chatgpt" className="text-muted-foreground hover:text-accent transition-colors">
                  ChatGPT
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-accent transition-colors">
                  Sobre
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Recursos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Tutoriais
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Documentação
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  Suporte
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm mb-4 md:mb-0">
              © 2025 TH TECH. Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <span>Feito com</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>para a comunidade de IA</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

