import React from 'react';
import { MenuItem, Category } from '../types';
import { Plus } from 'lucide-react';

interface MenuGridProps {
  items: MenuItem[];
  onAdd: (item: MenuItem) => void;
  filterCategory?: Category | 'All';
  isAdminView?: boolean;
}

export const MenuGrid: React.FC<MenuGridProps> = ({ items, onAdd, filterCategory = 'All', isAdminView = false }) => {
  const filteredItems = filterCategory === 'All' 
    ? items 
    : items.filter(i => i.category === filterCategory);

  if (filteredItems.length === 0) {
    return (
      <div className="text-center py-20 text-cafe-muted">
        <p>No items found in this category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredItems.map(item => (
        <div 
          key={item.id} 
          className={`group bg-cafe-800 rounded-xl overflow-hidden border border-cafe-700 hover:border-cafe-accent transition-all duration-300 shadow-xl ${!item.available ? 'opacity-60 grayscale' : ''}`}
        >
          <div className="h-48 overflow-hidden relative">
            <img 
              src={item.image} 
              alt={item.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {!item.available && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="bg-red-500 text-white px-3 py-1 text-sm font-bold rounded uppercase">Sold Out</span>
              </div>
            )}
            <div className="absolute top-2 right-2 bg-cafe-900/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-white border border-cafe-700">
              {item.category}
            </div>
          </div>
          
          <div className="p-5">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-bold font-serif text-white">{item.name}</h3>
              <span className="text-cafe-accent font-bold">₹{item.price.toFixed(2)}</span>
            </div>
            <p className="text-cafe-muted text-sm mb-4 line-clamp-2 h-10">{item.description}</p>
            
            <button
              onClick={() => item.available && onAdd(item)}
              disabled={!item.available}
              className={`w-full py-2.5 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors ${
                item.available 
                  ? 'bg-white text-cafe-900 hover:bg-cafe-accent hover:text-white' 
                  : 'bg-cafe-700 text-cafe-muted cursor-not-allowed'
              }`}
            >
              {isAdminView ? 'Add to Order' : 'Add to Cart'}
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};