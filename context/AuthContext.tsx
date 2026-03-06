import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import { auth, db } from '../lib/firebase';
import {
    signInWithPopup,
    GoogleAuthProvider,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

interface AuthContextType {
    currentUser: User | null;
    login: (email: string, password?: string) => Promise<boolean>;
    loginWithGoogle: () => Promise<void>;
    updateProfile: (data: { name: string, phone: string, profileCompleted: boolean }) => Promise<void>;
    logout: () => void;
    isSuperAdmin: boolean;
    isCafeOwner: boolean;
    isCustomer: boolean;
    isPending: boolean;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
            if (firebaseUser) {
                // Fetch user document from Firestore
                const userDocRef = doc(db, 'users', firebaseUser.uid);
                const userDoc = await getDoc(userDocRef);

                if (userDoc.exists()) {
                    setCurrentUser(userDoc.data() as User);
                } else {
                    // Should only happen if created via Auth and not yet written to DB.
                    // Handled in loginWithGoogle / SuperAdmin block
                }
            } else {
                setCurrentUser(null);
            }
            setIsLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const loginWithGoogle = async () => {
        setIsLoading(true);
        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            // Check if user exists in Firestore
            const userDocRef = doc(db, 'users', user.uid);
            const userDoc = await getDoc(userDocRef);

            if (!userDoc.exists()) {
                // Determine if it's the super admin
                const isSuper = user.email === 'thrivexlabs@gmail.com';

                const newUser: User = {
                    id: user.uid,
                    name: user.displayName || 'New Partner',
                    email: user.email || '',
                    role: isSuper ? Role.SUPER_ADMIN : Role.PENDING,
                    profileCompleted: isSuper // Super Admin doesn't need to complete profile
                };
                await setDoc(userDocRef, newUser);
                setCurrentUser(newUser);
            } else {
                setCurrentUser(userDoc.data() as User);
            }
        } catch (error) {
            console.error("Google Sign-In Error", error);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email: string, password?: string) => {
        setIsLoading(true);
        try {
            if (!password) return false;

            try {
                await signInWithEmailAndPassword(auth, email, password);
                return true;
            } catch (err: any) {
                // Auto-create Super Admin if it doesn't exist yet
                if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
                    if (email === 'thrivexlabs@gmail.com' && password === 'thrivextrio') {
                        const result = await createUserWithEmailAndPassword(auth, email, password);
                        const newUser: User = {
                            id: result.user.uid,
                            name: 'Thrivex Admin',
                            email: email,
                            role: Role.SUPER_ADMIN,
                            profileCompleted: true
                        };
                        await setDoc(doc(db, 'users', result.user.uid), newUser);
                        setCurrentUser(newUser);
                        return true;
                    }
                }
                console.error("Login Error", err);
                return false;
            }

        } finally {
            setIsLoading(false);
        }
    };

    const updateProfile = async (data: { name: string, phone: string, profileCompleted: boolean }) => {
        if (!currentUser) return;
        const userDocRef = doc(db, 'users', currentUser.id);
        await updateDoc(userDocRef, data);
        setCurrentUser(prev => prev ? { ...prev, ...data } : null);
    };

    const logout = async () => {
        setIsLoading(true);
        await signOut(auth);
        setCurrentUser(null);
        setIsLoading(false);
    };

    const isSuperAdmin = currentUser?.role === Role.SUPER_ADMIN;
    const isCafeOwner = currentUser?.role === Role.CAFE_OWNER;
    const isPending = currentUser?.role === Role.PENDING;
    const isCustomer = !currentUser || currentUser?.role === Role.CUSTOMER;

    return (
        <AuthContext.Provider value={{
            currentUser,
            login,
            loginWithGoogle,
            updateProfile,
            logout,
            isSuperAdmin,
            isCafeOwner,
            isCustomer,
            isPending,
            isLoading
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
