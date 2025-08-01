import React from 'react';
import { Calendar, ExternalLink, Tag } from 'lucide-react';

const NewsCard = ({ title, description, date, category, link, image }) => {
  return (
    <div className="glass-effect rounded-xl p-6 hover-glow transition-all duration-300 group">
      {/* Image */}
      {image && (
        <div className="mb-4 overflow-hidden rounded-lg">
          <img 
            src={image} 
            alt={title}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      {/* Category Badge */}
      <div className="flex items-center space-x-2 mb-3">
        <div className="inline-flex items-center space-x-1 bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">
          <Tag className="w-3 h-3" />
          <span>{category}</span>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground mb-4 line-clamp-3">
        {description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{date}</span>
        </div>

        {link && (
          <a 
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 text-accent hover:text-accent/80 transition-colors"
          >
            <span className="text-sm">Ler mais</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </div>
  );
};

export default NewsCard;

