import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signInEmail: (email: string, pass: string) => Promise<void>;
  signUpEmail: (email: string, pass: string, name: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserData: (data: { displayName?: string; email?: string }) => Promise<void>;
  updateProfilePicture: (file: File) => Promise<void>;
  logOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // Only set user if email is verified (if they signed in with email)
      // or if they used Google (which is usually verified)
      if (user && !user.emailVerified && user.providerData.some(p => p.providerId === 'password')) {
        setUser(null);
      } else {
        setUser(user);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Sign in failed", error);
      throw error;
    }
  };

  const signInEmail = async (email: string, pass: string) => {
    const result = await signInWithEmailAndPassword(auth, email, pass);
    if (result.user && !result.user.emailVerified) {
      await signOut(auth);
      const error = new Error('Please verify your email address before logging in.');
      (error as any).code = 'auth/email-not-verified';
      throw error;
    }
  };

  const signUpEmail = async (email: string, pass: string, name: string) => {
    const result = await createUserWithEmailAndPassword(auth, email, pass);
    if (result.user) {
      await updateProfile(result.user, { displayName: name });
      await sendEmailVerification(result.user);
      await signOut(auth); // Don't auto-login
    }
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const updateUserData = async (data: { displayName?: string; email?: string }) => {
    if (!auth.currentUser) return;
    
    if (data.displayName) {
      await updateProfile(auth.currentUser, { displayName: data.displayName });
    }
    
    if (data.email && data.email !== auth.currentUser.email) {
      // Note: This might require recent login
      const { updateEmail } = await import('firebase/auth');
      await updateEmail(auth.currentUser, data.email);
    }
    
    // Refresh user state manually if needed, or rely on internal firebase event
    setUser({ ...auth.currentUser });
  };

  const updateProfilePicture = async (file: File) => {
    if (!auth.currentUser) return;
    const { ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
    const { storage } = await import('../lib/firebase');
    
    const storageRef = ref(storage, `profile_pictures/${auth.currentUser.uid}`);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    await updateProfile(auth.currentUser, { photoURL: downloadURL });
    setUser({ ...auth.currentUser });
  };

  const logOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign out failed", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signInEmail, signUpEmail, resetPassword, updateUserData, updateProfilePicture, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
