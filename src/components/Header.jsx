import React from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src={logo} 
              alt="TH TECH Logo" 
              className="w-10 h-10 floating-animation"
            />
            <h1 className="text-2xl font-bold text-gradient">TH TECH</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover-glow px-4 py-2 rounded-lg transition-all">
              Início
            </a>
            <a href="#news" className="hover-glow px-4 py-2 rounded-lg transition-all">
              Notícias
            </a>
            <a href="#manus" className="hover-glow px-4 py-2 rounded-lg transition-all">
              Manus
            </a>
            <a href="#chatgpt" className="hover-glow px-4 py-2 rounded-lg transition-all">
              ChatGPT
            </a>
            <a href="#about" className="hover-glow px-4 py-2 rounded-lg transition-all">
              Sobre
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover-glow"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 glass-effect rounded-lg">
            <div className="flex flex-col space-y-2 p-4">
              <a href="#home" className="hover-glow px-4 py-2 rounded-lg transition-all">
                Início
              </a>
              <a href="#news" className="hover-glow px-4 py-2 rounded-lg transition-all">
                Notícias
              </a>
              <a href="#manus" className="hover-glow px-4 py-2 rounded-lg transition-all">
                Manus
              </a>
              <a href="#chatgpt" className="hover-glow px-4 py-2 rounded-lg transition-all">
                ChatGPT
              </a>
              <a href="#about" className="hover-glow px-4 py-2 rounded-lg transition-all">
                Sobre
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;

