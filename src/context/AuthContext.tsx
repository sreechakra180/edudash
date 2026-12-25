import React, { createContext, useContext, useState } from 'react';
import { User } from '../types';
import { StorageService } from '../utils/storage';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Omit<User, 'id' | 'createdAt'>) => Promise<boolean>;
  isAuthenticated: boolean;
  checkPlanExpiry: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Read the saved session before the first render, so a reload keeps the user signed in
  const [user, setUser] = useState<User | null>(() => {
    StorageService.initializeDemoData();
    return StorageService.getCurrentUser();
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    const users = StorageService.getUsers();
    const foundUser = users.find(u => u.email === email);
    
    if (foundUser && foundUser.active) {
      // Check plan expiry
      const isExpired = new Date() > new Date(foundUser.planExpiry);
      if (isExpired && foundUser.role !== 'admin') {
        return false;
      }
      
      setUser(foundUser);
      StorageService.setCurrentUser(foundUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    StorageService.setCurrentUser(null);
  };

  const register = async (userData: Omit<User, 'id' | 'createdAt'>): Promise<boolean> => {
    const users = StorageService.getUsers();
    const existingUser = users.find(u => u.email === userData.email);
    
    if (existingUser) {
      return false;
    }

    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    StorageService.setUsers(users);
    return true;
  };

  const checkPlanExpiry = (): boolean => {
    if (!user || user.role === 'admin') return true;
    return new Date() <= new Date(user.planExpiry);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      register,
      isAuthenticated,
      checkPlanExpiry
    }}>
      {children}
    </AuthContext.Provider>
  );
};