import React, { createContext, useState, ReactNode, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface User {
  name: string;
  email: string;
}

interface StoredUser extends User {
  password: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => false,
  signup: async () => false,
  logout: () => {},
  loading: true,
});

const STORAGE_KEY = "auth_user";
const USERS_KEY = "auth_users";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (err) {
        console.log("Error loading user", err);
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    if (!email || !password) return false;
    if (!emailRegex.test(email)) return false;

    try {
      const usersJson = await AsyncStorage.getItem(USERS_KEY);
      const users: StoredUser[] = usersJson ? JSON.parse(usersJson) : [];

      const foundUser = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (foundUser) {
        const loggedUser = { name: foundUser.name, email: foundUser.email };
        setUser(loggedUser);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
        return true;
      }

      if (email === "test@example.com" && password === "123456") {
        const loggedUser = { name: "Test User", email };
        setUser(loggedUser);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
        return true;
      }

      return false;
    } catch (err) {
      console.log("Error during login", err);
      return false;
    }
  };

  const signup = async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    if (!name || !email || password.length < 6) return false;
    if (!emailRegex.test(email)) return false;

    try {
      const usersJson = await AsyncStorage.getItem(USERS_KEY);
      const users: StoredUser[] = usersJson ? JSON.parse(usersJson) : [];

      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return false;
      }

      const newUser: StoredUser = { name: name.trim(), email: email.trim(), password };
      users.push(newUser);
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

      const loggedUser = { name: newUser.name, email: newUser.email };
      setUser(loggedUser);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
      return true;
    } catch (err) {
      console.log("Error during signup", err);
      return false;
    }
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
