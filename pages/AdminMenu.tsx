import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Category, MenuItem } from '../types';
import { Edit2, Trash2, Plus, X, Image as ImageIcon } from 'lucide-react';

export const AdminMenu: React.FC = () => {
    const { menu, activeCafeId, addMenuItem, updateMenuItem, deleteMenuItem } = useStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Partial<MenuItem> | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingItem || !activeCafeId) return;

        if (editingItem.id) {
            updateMenuItem(editingItem as MenuItem);
        } else {
            const newItem: MenuItem = {
                ...editingItem as MenuItem,
                id: `m${Date.now()}`,
                cafeId: activeCafeId,
                available: true,
                // Fallback image if empty
                image: editingItem.image || 'https://picsum.photos/400/400'
            };
            addMenuItem(newItem);
        }
        closeModal();
    };

    const openAddModal = () => {
        setEditingItem({
            name: '',
            description: '',
            price: 0,
            category: Category.BIRYANI,
            image: '',
            available: true
        });
        setIsModalOpen(true);
    };

    const openEditModal = (item: MenuItem) => {
        setEditingItem({ ...item });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-serif font-bold text-white">Menu Management</h2>
                <button
                    onClick={openAddModal}
                    className="flex items-center gap-2 px-4 py-2 bg-cafe-accent text-white rounded-lg hover:bg-cafe-accentHover transition-colors"
                >
                    <Plus className="w-5 h-5" /> Add Item
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menu.map(item => (
                    <div key={item.id} className="bg-cafe-800 rounded-xl overflow-hidden border border-cafe-700 flex flex-col group">
                        <div className="h-48 relative overflow-hidden">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-2 right-2 flex gap-2">
                                <button
                                    onClick={() => openEditModal(item)}
                                    className="p-2 bg-white/10 backdrop-blur rounded-full hover:bg-white/20 text-white"
                                >
                                    <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => {
                                        if (window.confirm('Are you sure?')) deleteMenuItem(item.id);
                                    }}
                                    className="p-2 bg-red-500/80 backdrop-blur rounded-full hover:bg-red-500 text-white"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-bold text-white">{item.name}</h3>
                                <span className="font-mono text-cafe-accent">₹{item.price.toFixed(2)}</span>
                            </div>
                            <p className="text-sm text-cafe-muted mb-4 line-clamp-2 flex-1">{item.description}</p>
                            <div className="flex justify-between items-center text-xs mt-auto">
                                <span className="px-2 py-1 bg-cafe-700 rounded text-gray-300">{item.category}</span>
                                <div className="flex items-center gap-2">
                                    <span className={item.available ? 'text-green-500' : 'text-red-500'}>
                                        {item.available ? '● Available' : '● Sold Out'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {isModalOpen && editingItem && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-cafe-800 w-full max-w-lg rounded-2xl border border-cafe-700 shadow-2xl overflow-hidden animate-fade-in">
                        <div className="p-6 border-b border-cafe-700 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-white">
                                {editingItem.id ? 'Edit Item' : 'New Item'}
                            </h3>
                            <button onClick={closeModal} className="text-cafe-muted hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm text-cafe-muted mb-1">Item Name</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                    value={editingItem.name}
                                    onChange={e => setEditingItem({ ...editingItem, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-cafe-muted mb-1">Price (₹)</label>
                                    <input
                                        required
                                        type="number"
                                        step="0.01"
                                        className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                        value={editingItem.price}
                                        onChange={e => setEditingItem({ ...editingItem, price: parseFloat(e.target.value) })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-cafe-muted mb-1">Category</label>
                                    <select
                                        className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                        value={editingItem.category}
                                        onChange={e => setEditingItem({ ...editingItem, category: e.target.value as Category })}
                                    >
                                        {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-cafe-muted mb-1">Description</label>
                                <textarea
                                    required
                                    rows={3}
                                    className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none resize-none"
                                    value={editingItem.description}
                                    onChange={e => setEditingItem({ ...editingItem, description: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-cafe-muted mb-1">Image URL</label>
                                <div className="flex gap-2">
                                    <div className="p-3 bg-cafe-900 border border-cafe-700 rounded-lg">
                                        <ImageIcon className="w-5 h-5 text-cafe-muted" />
                                    </div>
                                    <input
                                        type="url"
                                        placeholder="https://..."
                                        className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                        value={editingItem.image}
                                        onChange={e => setEditingItem({ ...editingItem, image: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-3 pt-2">
                                <input
                                    type="checkbox"
                                    id="available"
                                    className="w-5 h-5 accent-cafe-accent"
                                    checked={editingItem.available}
                                    onChange={e => setEditingItem({ ...editingItem, available: e.target.checked })}
                                />
                                <label htmlFor="available" className="text-white cursor-pointer select-none">Available for sale</label>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button type="button" onClick={closeModal} className="flex-1 py-3 rounded-lg border border-cafe-700 text-cafe-muted hover:bg-cafe-700 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" className="flex-1 py-3 rounded-lg bg-cafe-accent text-white font-bold hover:bg-cafe-accentHover transition-colors">
                                    Save Item
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};