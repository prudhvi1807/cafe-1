import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Cafe, CafeFeatures } from '../types';
import { Plus, Edit2, Trash2, ShieldCheck, X, Check } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const SuperAdminCafes: React.FC = () => {
    const { cafes, cafeFeatures, addCafe, updateCafe, deleteCafe, updateCafeFeatures, approveCafeRequest } = useStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isFeatureModalOpen, setIsFeatureModalOpen] = useState(false);

    const [editingCafe, setEditingCafe] = useState<Partial<Cafe> | null>(null);
    const [editingFeatures, setEditingFeatures] = useState<CafeFeatures | null>(null);

    const handleCafeSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingCafe) return;

        if (editingCafe.id) {
            updateCafe(editingCafe as Cafe);
        } else {
            const newCafe: Cafe = {
                ...editingCafe as Cafe,
                id: `cafe-${Date.now()}`,
                createdAt: Date.now()
            };
            addCafe(newCafe);
        }
        setIsModalOpen(false);
    };

    const handleFeatureSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingFeatures) {
            updateCafeFeatures(editingFeatures);
        }
        setIsFeatureModalOpen(false);
    };

    const openAddModal = () => {
        setEditingCafe({
            name: '',
            ownerId: `owner-${Date.now()}`,
            address: '',
            status: 'live',
            subscriptionPlan: 'basic'
        });
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-white mb-2">Cafe Management</h2>
                    <p className="text-cafe-muted">Manage tenant cafes and their subscriptions.</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="flex items-center gap-2 px-4 py-2 bg-cafe-accent text-white rounded-lg hover:bg-cafe-accentHover transition-colors font-bold shadow-lg shadow-amber-900/20"
                >
                    <Plus className="w-5 h-5" /> Add Cafe
                </button>
            </div>

            <div className="bg-cafe-800 rounded-xl border border-cafe-700 overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-cafe-700 bg-cafe-900/50 text-cafe-muted text-sm uppercase tracking-wider">
                                <th className="p-4 font-medium">Cafe Details</th>
                                <th className="p-4 font-medium">Owner ID</th>
                                <th className="p-4 font-medium">Status / Plan</th>
                                <th className="p-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-cafe-700/50">
                            {cafes.map(cafe => (
                                <tr key={cafe.id} className="text-white hover:bg-cafe-700/20 transition-colors">
                                    <td className="p-4">
                                        <div className="font-bold text-lg">{cafe.name}</div>
                                        <div className="text-sm text-cafe-muted flex items-center gap-2 mt-1">
                                            <span className="font-mono text-xs">{cafe.id}</span>
                                            <span>•</span>
                                            <span>{cafe.address}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 font-mono text-sm text-gray-400">{cafe.ownerId}</td>
                                    <td className="p-4">
                                        <div className="flex flex-col items-start gap-2">
                                            <span className={`px-2 py-0.5 text-xs rounded font-bold uppercase border ${cafe.status === 'live' ? 'border-green-500/30 text-green-400 bg-green-500/10' : cafe.status === 'pending' ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10' : 'border-red-500/30 text-red-400 bg-red-500/10'}`}>
                                                {cafe.status}
                                            </span>
                                            <span className="px-2 py-0.5 text-xs rounded font-bold uppercase border border-blue-500/30 text-blue-400 bg-blue-500/10">
                                                {cafe.subscriptionPlan}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex justify-end gap-2">
                                            {cafe.status === 'pending' && (
                                                <button
                                                    onClick={() => {
                                                        if (window.confirm(`Approve ${cafe.name} and grant owner access?`)) {
                                                            approveCafeRequest(cafe.id, cafe.ownerId);
                                                        }
                                                    }}
                                                    className="p-2 bg-green-500/10 hover:bg-green-500/20 text-green-400 rounded transition-colors"
                                                    title="Approve Cafe Request"
                                                >
                                                    <Check className="w-5 h-5" />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => {
                                                    const features = cafeFeatures.find(f => f.cafeId === cafe.id);
                                                    if (features) {
                                                        setEditingFeatures({ ...features });
                                                        setIsFeatureModalOpen(true);
                                                    }
                                                }}
                                                className="p-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded transition-colors"
                                                title="Manage Features"
                                            >
                                                <ShieldCheck className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setEditingCafe({ ...cafe });
                                                    setIsModalOpen(true);
                                                }}
                                                className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded transition-colors"
                                                title="Edit Cafe"
                                            >
                                                <Edit2 className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (window.confirm(`Are you sure you want to delete ${cafe.name}? This removes all their data.`)) {
                                                        deleteCafe(cafe.id);
                                                    }
                                                }}
                                                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded transition-colors"
                                                title="Delete Cafe"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {cafes.length === 0 && (
                        <div className="text-center py-12 text-cafe-muted">No cafes registered. Click 'Add Cafe' to create one.</div>
                    )}
                </div>
            </div>

            {/* Cafe Edit Modal */}
            {isModalOpen && editingCafe && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-cafe-800 w-full max-w-lg rounded-2xl border border-cafe-700 shadow-2xl overflow-hidden animate-fade-in">
                        <div className="p-6 border-b border-cafe-700 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-white">
                                {editingCafe.id ? 'Edit Cafe' : 'New Cafe'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-cafe-muted hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleCafeSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm text-cafe-muted mb-1">Cafe Name</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                    value={editingCafe.name}
                                    onChange={e => setEditingCafe({ ...editingCafe, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-cafe-muted mb-1">Address</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                    value={editingCafe.address}
                                    onChange={e => setEditingCafe({ ...editingCafe, address: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-cafe-muted mb-1">Status</label>
                                    <select
                                        className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                        value={editingCafe.status}
                                        onChange={e => setEditingCafe({ ...editingCafe, status: e.target.value as 'live' | 'pending' | 'suspended' })}
                                    >
                                        <option value="live">Live</option>
                                        <option value="pending">Pending</option>
                                        <option value="suspended">Suspended</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm text-cafe-muted mb-1">Subscription Plan</label>
                                    <select
                                        className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                        value={editingCafe.subscriptionPlan}
                                        onChange={e => setEditingCafe({ ...editingCafe, subscriptionPlan: e.target.value as 'basic' | 'pro' | 'enterprise' })}
                                    >
                                        <option value="basic">Basic</option>
                                        <option value="pro">Pro</option>
                                        <option value="enterprise">Enterprise</option>
                                    </select>
                                </div>
                            </div>
                            <div className="pt-4 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-lg border border-cafe-700 text-cafe-muted hover:bg-cafe-700 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" className="flex-1 py-3 rounded-lg bg-cafe-accent text-white font-bold hover:bg-cafe-accentHover transition-colors">
                                    Save Cafe
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Feature Toggles Modal */}
            {isFeatureModalOpen && editingFeatures && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-cafe-800 w-full max-w-md rounded-2xl border border-cafe-700 shadow-2xl overflow-hidden animate-fade-in">
                        <div className="p-6 border-b border-cafe-700 flex justify-between items-center bg-purple-900/20">
                            <div>
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <ShieldCheck className="w-6 h-6 text-purple-400" /> Feature Toggles
                                </h3>
                                <p className="text-xs text-cafe-muted mt-1 font-mono">Cafe ID: {editingFeatures.cafeId}</p>
                            </div>
                            <button onClick={() => setIsFeatureModalOpen(false)} className="text-cafe-muted hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleFeatureSubmit} className="p-6 space-y-6">

                            <div className="space-y-4">
                                {[
                                    { key: 'menuManagement', label: 'Menu Management' },
                                    { key: 'orderManagement', label: 'Order Management' },
                                    { key: 'posSystem', label: 'POS System (Walk-in)' },
                                    { key: 'qrMenu', label: 'QR Ordering System' },
                                    { key: 'analytics', label: 'Advanced Analytics Dashboard' },
                                    { key: 'revenueDashboard', label: 'Revenue & Earnings Reports' },
                                ].map(({ key, label }) => (
                                    <label key={key} className="flex items-center justify-between cursor-pointer group">
                                        <span className="text-gray-300 group-hover:text-white transition-colors">{label}</span>
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                className="sr-only peer"
                                                checked={(editingFeatures as any)[key]}
                                                onChange={e => setEditingFeatures({ ...editingFeatures, [key]: e.target.checked })}
                                            />
                                            <div className="w-11 h-6 bg-cafe-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500 border border-cafe-700"></div>
                                        </div>
                                    </label>
                                ))}
                            </div>

                            <div className="pt-4 flex gap-3 border-t border-cafe-700 mt-6">
                                <button type="button" onClick={() => setIsFeatureModalOpen(false)} className="flex-1 py-3 rounded-lg border border-cafe-700 text-cafe-muted hover:bg-cafe-700 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" className="flex-1 py-3 rounded-lg bg-purple-600 text-white font-bold hover:bg-purple-500 transition-colors">
                                    Save Features
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};
