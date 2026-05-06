'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface StudentProfile {
  firstName: string;
  lastName: string;
  email: string;
  program: string;
  courses: string[];
  bio: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  userEmail: string | null;
  studentProfile: StudentProfile | null;
  login: (email: string) => void;
  register: (email: string) => void;
  logout: () => void;
  saveStudentProfile: (profile: StudentProfile) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('auth');
    if (savedAuth) {
      const { isAuthenticated: auth, userEmail: email, studentProfile: profile } = JSON.parse(savedAuth);
      setIsAuthenticated(auth);
      setUserEmail(email);
      setStudentProfile(profile ?? null);
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    localStorage.setItem(
      'auth',
      JSON.stringify({ isAuthenticated, userEmail, studentProfile })
    );
  }, [isAuthenticated, userEmail, studentProfile, isHydrated]);

  const login = (email: string) => {
    setIsAuthenticated(true);
    setUserEmail(email);
  };

  const register = (email: string) => {
    setIsAuthenticated(true);
    setUserEmail(email);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserEmail(null);
    setStudentProfile(null);
  };

  const saveStudentProfile = (profile: StudentProfile) => {
    setIsAuthenticated(true);
    setStudentProfile(profile);
    setUserEmail(profile.email);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userEmail, studentProfile, login, register, logout, saveStudentProfile }}>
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
