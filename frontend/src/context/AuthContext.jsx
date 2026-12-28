import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('peakdoors_token'));
  const [loading, setLoading] = useState(true);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  // Verify token on initial load
  useEffect(() => {
    const verifyUserSession = async () => {
      const storedToken = localStorage.getItem('peakdoors_token');
      if (!storedToken) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${apiUrl}/auth/me`, {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
          localStorage.setItem('peakdoors_user', JSON.stringify(data.user));
          setToken(storedToken);
        } else {
          // Token is invalid or expired
          localStorage.removeItem('peakdoors_token');
          localStorage.removeItem('peakdoors_user');
          setUser(null);
          setToken(null);
        }
      } catch (err) {
        console.warn('Auth verification network error, preserving local session if present:', err.message);
        // Fallback to cached user info in localStorage if available
        const cachedUser = localStorage.getItem('peakdoors_user');
        if (cachedUser) {
          try {
            setUser(JSON.parse(cachedUser));
          } catch {
            setUser(null);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    verifyUserSession();
  }, [apiUrl]);

  // Login action
  const login = async (email, password) => {
    const response = await fetch(`${apiUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed. Please check your credentials.');
    }

    localStorage.setItem('peakdoors_token', data.token);
    localStorage.setItem('peakdoors_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);

    return data;
  };

  // Register action
  const register = async (name, email, password, confirmPassword) => {
    const response = await fetch(`${apiUrl}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password, confirmPassword }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Registration failed.');
    }

    localStorage.setItem('peakdoors_token', data.token);
    localStorage.setItem('peakdoors_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);

    return data;
  };

  // Register owner action (requires valid OWNER_SECRET_CODE)
  const registerOwner = async (name, email, password, confirmPassword, ownerCode) => {
    const response = await fetch(`${apiUrl}/auth/register-owner`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password, confirmPassword, ownerCode }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Owner registration failed.');
    }

    localStorage.setItem('peakdoors_token', data.token);
    localStorage.setItem('peakdoors_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);

    return data;
  };

  // Logout action
  const logout = () => {
    localStorage.removeItem('peakdoors_token');
    localStorage.removeItem('peakdoors_user');
    setToken(null);
    setUser(null);
  };

  // Update profile
  const updateProfile = async (profileData) => {
    if (!token) throw new Error('Not authenticated');

    const response = await fetch(`${apiUrl}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update profile.');
    }

    if (data.token) {
      localStorage.setItem('peakdoors_token', data.token);
      setToken(data.token);
    }
    if (data.user) {
      localStorage.setItem('peakdoors_user', JSON.stringify(data.user));
      setUser(data.user);
    }

    return data;
  };

  // Sync updated session after owner edits their profile
  const syncSession = (newToken, newUser) => {
    if (newToken) {
      localStorage.setItem('peakdoors_token', newToken);
      setToken(newToken);
    }
    if (newUser) {
      localStorage.setItem('peakdoors_user', JSON.stringify(newUser));
      setUser(newUser);
    }
  };

  const isOwnerAccount = user?.role === 'owner' || user?.accountType === 'owner';

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: isOwnerAccount,
    isOwner: isOwnerAccount,
    login,
    register,
    registerOwner,
    logout,
    updateProfile,
    syncSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
