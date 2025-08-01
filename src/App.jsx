import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import NewsSection from './components/NewsSection';
import ManusSection from './components/ManusSection';
import ChatGPTSection from './components/ChatGPTSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <NewsSection />
        <ManusSection />
        <ChatGPTSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
