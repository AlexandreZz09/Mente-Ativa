import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('menteativa_user');
        return saved ? JSON.parse(saved) : null;
    });

    const [quizResult, setQuizResult] = useState(() => {
        const saved = localStorage.getItem('menteativa_quiz');
        return saved ? JSON.parse(saved) : null;
    });

    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('menteativa_favorites');
        return saved ? JSON.parse(saved) : [];
    });

    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('menteativa_history');
        return saved ? JSON.parse(saved) : [];
    });

    const [dailyCheckin, setDailyCheckin] = useState(() => {
        const saved = localStorage.getItem('menteativa_daily');
        if (!saved) return null;
        const parsed = JSON.parse(saved);
        // Reset if not today
        if (new Date(parsed.date).toDateString() !== new Date().toDateString()) {
            return null;
        }
        return parsed;
    });

    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('menteativa_settings');
        return saved ? JSON.parse(saved) : { largeText: false, sound: true, haptics: true };
    });

    useEffect(() => {
        if (user) localStorage.setItem('menteativa_user', JSON.stringify(user));
    }, [user]);

    useEffect(() => {
        if (quizResult) localStorage.setItem('menteativa_quiz', JSON.stringify(quizResult));
    }, [quizResult]);

    useEffect(() => {
        localStorage.setItem('menteativa_favorites', JSON.stringify(favorites));
    }, [favorites]);

    useEffect(() => {
        localStorage.setItem('menteativa_history', JSON.stringify(history));
    }, [history]);

    useEffect(() => {
        if (dailyCheckin) localStorage.setItem('menteativa_daily', JSON.stringify(dailyCheckin));
    }, [dailyCheckin]);

    useEffect(() => {
        localStorage.setItem('menteativa_settings', JSON.stringify(settings));
        // Apply settings
        if (settings.largeText) {
            document.documentElement.style.fontSize = '18px';
        } else {
            document.documentElement.style.fontSize = '16px';
        }
    }, [settings]);

    const saveUser = (name) => {
        setUser({ name, onboardingCompleted: false });
    };

    const completeOnboarding = () => {
        setUser(prev => ({ ...prev, onboardingCompleted: true }));
    };

    const saveQuizResult = (type) => {
        setQuizResult({ type, date: new Date().toISOString() });
    };

    const toggleFavorite = (routineId) => {
        if (favorites.includes(routineId)) {
            setFavorites(prev => prev.filter(id => id !== routineId));
        } else {
            setFavorites(prev => [...prev, routineId]);
        }
    };

    const addHistory = (session) => {
        setHistory(prev => [session, ...prev]);
    };

    const setDailyState = (state) => {
        setDailyCheckin({ state, date: new Date().toISOString() });
    };

    const setDailyIntent = (intent) => {
        setDailyCheckin(prev => ({ ...prev, intent }));
    };

    return (
        <AppContext.Provider value={{
            user,
            saveUser,
            completeOnboarding,
            quizResult,
            saveQuizResult,
            favorites,
            toggleFavorite,
            history,
            addHistory,
            dailyCheckin,
            setDailyState,
            setDailyIntent,
            settings,
            setSettings
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
