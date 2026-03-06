import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { MessageCircle, Send, CheckCircle2, User as UserIcon } from 'lucide-react';

export const PendingAccess: React.FC = () => {
    const { currentUser, updateProfile, logout } = useAuth();
    const { requestCafeAccess } = useStore();

    // Local state for profile form
    const [name, setName] = useState(currentUser?.name || '');
    const [phone, setPhone] = useState(currentUser?.phone || '');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [accessRequested, setAccessRequested] = useState(false);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await updateProfile({ name, phone, profileCompleted: true });
        } catch (error) {
            console.error("Failed to update profile", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleRequestAccess = async () => {
        setIsSubmitting(true);
        try {
            await requestCafeAccess();
            setAccessRequested(true);
        } catch (error) {
            console.error("Failed to request access", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-cafe-900 flex items-center justify-center p-6 text-cafe-text">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-serif font-bold text-white mb-2">Welcome to Lumière</h1>
                    <p className="text-cafe-muted">Partner Dashboard Setup</p>
                </div>

                <div className="bg-cafe-800 border border-cafe-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cafe-accent to-amber-500" />

                    {!currentUser?.profileCompleted ? (
                        <>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-cafe-900 rounded-lg text-cafe-accent border border-cafe-700">
                                    <UserIcon className="w-5 h-5" />
                                </div>
                                <h2 className="text-xl font-bold text-white">Complete Profile</h2>
                            </div>
                            <form onSubmit={handleUpdateProfile} className="space-y-4">
                                <div>
                                    <label className="block text-sm text-cafe-muted mb-1">Full Name</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-cafe-muted mb-1">WhatsApp / Phone Number</label>
                                    <input
                                        required
                                        type="tel"
                                        className="w-full bg-cafe-900 border border-cafe-700 rounded-lg p-3 text-white focus:border-cafe-accent outline-none"
                                        value={phone}
                                        onChange={e => setPhone(e.target.value)}
                                        placeholder="+91..."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-cafe-accent text-white font-bold rounded-xl hover:bg-cafe-accentHover transition-colors disabled:opacity-50 mt-4"
                                >
                                    {isSubmitting ? 'Saving...' : 'Save Profile'}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="space-y-6 text-center">
                            <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
                                <CheckCircle2 className="w-8 h-8" />
                            </div>
                            <h2 className="text-2xl font-bold text-white">Profile Ready</h2>
                            <p className="text-cafe-muted">Your profile is complete. The final step is to request system access from our team.</p>

                            {accessRequested ? (
                                <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 rounded-xl text-sm mt-6">
                                    Your request has been submitted to the Super Admin. You will be notified once your cafe goes live.
                                </div>
                            ) : (
                                <button
                                    onClick={handleRequestAccess}
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-cafe-accent text-white font-bold rounded-xl hover:bg-cafe-accentHover transition-colors flex items-center justify-center gap-2"
                                >
                                    <Send className="w-5 h-5" />
                                    {isSubmitting ? 'Requesting...' : 'Request Access'}
                                </button>
                            )}

                            <div className="pt-6 mt-6 border-t border-cafe-700">
                                <p className="text-sm text-cafe-muted mb-4">Need help or want to fast-track?</p>
                                <a
                                    href="https://wa.me/9381871936?text=Hi!%20I%20just%20signed%20up%20for%20Lumiere%20and%20need%20access."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full py-3 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2"
                                >
                                    <MessageCircle className="w-5 h-5" />
                                    Chat with Admin
                                </a>
                            </div>
                        </div>
                    )}
                </div>

                <div className="text-center mt-6">
                    <button onClick={logout} className="text-sm text-cafe-muted hover:text-white transition-colors">
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
};
