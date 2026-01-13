import { NavLink } from 'react-router-dom';
import { Home, LockOpen, List, BookOpen } from 'lucide-react';

export default function BottomNav() {
    const navItems = [
        { path: '/app/home', icon: Home, label: 'Início' },
        { path: '/app/unlock', icon: LockOpen, label: 'Destravar' },
        { path: '/app/routines', icon: List, label: 'Rotinas' },
        { path: '/app/understand', icon: BookOpen, label: 'Entender' },
    ];

    return (
        <nav style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            height: 'var(--nav-height)',
            backgroundColor: 'var(--bg-card)',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            paddingBottom: 'safe-area-inset-bottom', // iOS safe area
            zIndex: 100,
            maxWidth: '480px', // Match container
            margin: '0 auto', // Center if desktop
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            background: 'rgba(17, 26, 46, 0.95)'
        }}>
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    style={({ isActive }) => ({
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none',
                        color: isActive ? 'var(--accent)' : 'var(--text-sec)',
                        flex: 1,
                        height: '100%',
                        gap: '4px',
                        fontSize: '10px',
                        fontWeight: isActive ? 600 : 500,
                        transition: 'color 0.2s ease'
                    })}
                >
                    {({ isActive }) => (
                        <>
                            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            <span>{item.label}</span>
                        </>
                    )}
                </NavLink>
            ))}
        </nav>
    );
}
