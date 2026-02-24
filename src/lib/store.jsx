import { useState, useEffect, createContext, useContext } from 'react';

// Keys used for session storage only (token)
const KEYS = {
    TOKEN: 'authToken',
    USER: 'userData'
};

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for existing session
        const storedUser = localStorage.getItem(KEYS.USER);
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (username, password) => {
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();

            if (res.ok) {
                localStorage.setItem(KEYS.TOKEN, data.token);
                localStorage.setItem(KEYS.USER, JSON.stringify(data.user));
                setUser(data.user);
                return { success: true, role: data.user.role };
            }
            return { success: false, error: data.error };
        } catch (e) {
            return { success: false, error: 'Login failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem(KEYS.TOKEN);
        localStorage.removeItem(KEYS.USER);
        setUser(null);
        // Force redirect if needed, but state update should trigger re-render in App
    };

    const signup = async (userData) => {
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });
            const data = await res.json();

            if (res.ok) {
                return { success: true };
            }
            return { success: false, error: data.error };
        } catch (e) {
            return { success: false, error: 'Signup failed' };
        }
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, signup }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

export const useData = () => {
    // Helper to get raw data
    // Note: These now return Promises!
    const getRecords = async () => {
        try {
            const res = await fetch('/api/data/records');
            if (res.ok) return await res.json();
            return [];
        } catch { return []; }
    };

    // Keep sessions local for now as no schema defined
    const getSessions = () => {
        try {
            return JSON.parse(localStorage.getItem('measurementSessions') || '[]');
        } catch { return []; }
    };

    // We also need a way to fetch users now
    const getUsers = async () => {
        try {
            const res = await fetch('/api/data/users');
            if (res.ok) return await res.json();
            return [];
        } catch { return []; }
    }

    const getLocations = async () => {
        try {
            const res = await fetch('/api/locations');
            if (res.ok) return await res.json();
            return [];
        } catch { return []; }
    }

    const addLocation = async (data) => {
        try {
            const res = await fetch('/api/locations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return res.ok;
        } catch { return false; }
    }

    const deleteLocation = async (id) => {
        try {
            await fetch(`/api/locations/${id}`, { method: 'DELETE' });
            return true;
        } catch { return false; }
    }

    const getNotifications = async (userId) => {
        try {
            const url = userId ? `/api/notifications?user_id=${userId}` : '/api/notifications';
            const res = await fetch(url);
            if (res.ok) return await res.json();
            return [];
        } catch { return []; }
    }

    const getMaintenanceRequests = async (userId) => {
        try {
            const url = userId ? `/api/maintenance?user_id=${userId}` : '/api/maintenance';
            const res = await fetch(url);
            if (res.ok) return await res.json();
            return [];
        } catch { return []; }
    }

    const addMaintenanceRequest = async (data) => {
        try {
            const res = await fetch('/api/maintenance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return res.ok;
        } catch { return false; }
    }

    const getSchedules = async (userId) => {
        try {
            const url = userId ? `/api/schedules?user_id=${userId}` : '/api/schedules';
            const res = await fetch(url);
            if (res.ok) return await res.json();
            return [];
        } catch { return []; }
    }

    const addRecord = async (data) => {
        try {
            const res = await fetch('/api/data/records', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return res.ok;
        } catch { return false; }
    }

    return {
        getRecords,
        addRecord,
        getSessions,
        getUsers,
        getLocations,
        addLocation,
        deleteLocation,
        getNotifications,
        getMaintenanceRequests,
        addMaintenanceRequest,
        getSchedules
    };
}
