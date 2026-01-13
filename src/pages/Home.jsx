import { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { Play, Coffee, Zap, Moon, Sun, Star, Settings, MessageSquare } from 'lucide-react';
import SettingsModal from '../components/SettingsModal';

import logo from '../assets/logo-menteativa.png';

export default function Home() {
    const { user, dailyCheckin, setDailyState, setDailyIntent, favorites } = useApp();
    const navigate = useNavigate();
    const [showIntentModal, setShowIntentModal] = useState(false);
    const [showSettings, setShowSettings] = useState(false);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Bom dia';
        if (hour < 18) return 'Boa tarde';
        return 'Boa noite';
    };

    const handleStateSelect = (state) => {
        setDailyState(state);
        // Logic to recommend routine is implicitly handled by what we show next
    };

    const states = [
        { id: 'travado', label: 'Travado', color: '#FF6B6B', icon: Zap, rec: { path: '/app/unlock', label: 'Destravar Agora' } },
        { id: 'acelerado', label: 'Acelerado', color: '#4D96FF', icon: Moon, rec: { path: '/app/unlock?mode=calm', label: 'Acalmar em 2 min' } }, // Need to implement modes in Unlock
        { id: 'cansado', label: 'Cansado', color: '#FFD93D', text: '#000', icon: Coffee, rec: { path: '/app/unlock?mode=small', label: 'Começar Pequeno' } },
    ];

    const activeState = dailyCheckin?.state ? states.find(s => s.id === dailyCheckin.state) : null;

    return (
        <div style={{ paddingBottom: '40px' }}>
            <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <img src={logo} alt="MenteAtiva" style={{ height: '54px', width: 'auto', marginBottom: '12px', opacity: 1 }} />
                    <p className="text-sec" style={{ fontSize: '14px' }}>{getGreeting()}, {user?.name?.split(' ')[0]}.</p>
                    <h1 style={{ fontSize: '28px' }}>Como você está agora?</h1>
                </div>
                <button onClick={() => setShowSettings(true)} style={{ padding: '8px', background: 'var(--bg-card)', borderRadius: '12px' }}>
                    <Settings size={20} color="var(--text-sec)" />
                </button>
            </header>

            {/* AI CHAT CTA */}
            <motion.div
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/chat')}
                style={{
                    background: '#4CD137',
                    borderRadius: '20px',
                    padding: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    marginBottom: '32px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(76, 209, 55, 0.2)'
                }}
            >
                <div style={{
                    width: '48px', height: '48px',
                    background: 'rgba(0,0,0,0.1)',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <MessageSquare size={24} color="#000" />
                </div>
                <div>
                    <h2 style={{ fontSize: '20px', color: '#000', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        Ajuda Agora
                    </h2>
                    <p style={{ fontSize: '14px', color: 'rgba(0,0,0,0.7)', fontWeight: 500 }}>
                        Fale com o especialista quando sua mente travar
                    </p>
                </div>
            </motion.div>

            <section style={{ marginBottom: '40px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                    {states.map((s) => (
                        <motion.button
                            key={s.id}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleStateSelect(s.id)}
                            style={{
                                background: dailyCheckin?.state === s.id ? s.color : 'var(--bg-card)',
                                color: dailyCheckin?.state === s.id ? (s.text || '#FFF') : 'var(--text-sec)',
                                padding: '16px 8px',
                                borderRadius: '16px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                border: dailyCheckin?.state === s.id ? 'none' : '1px solid rgba(255,255,255,0.05)',
                                boxShadow: dailyCheckin?.state === s.id ? `0 4px 15px ${s.color}60` : 'none',
                                height: '100px'
                            }}
                        >
                            <s.icon size={24} />
                            <span style={{ fontSize: '12px', fontWeight: 600 }}>{s.label}</span>
                        </motion.button>
                    ))}
                </div>

                <AnimatePresence>
                    {activeState && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            style={{ marginTop: '24px', overflow: 'hidden' }}
                        >
                            <div
                                onClick={() => navigate(activeState.rec.path)}
                                style={{
                                    background: 'linear-gradient(to right, #1A2438, #162032)',
                                    padding: '20px',
                                    borderRadius: '20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    border: `1px solid ${activeState.color}40`,
                                    cursor: 'pointer'
                                }}
                            >
                                <div>
                                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-sec)' }}>Recomendado agora</p>
                                    <h3 style={{ margin: 0, fontSize: '18px', color: 'white' }}>{activeState.rec.label}</h3>
                                </div>
                                <div style={{
                                    width: '40px', height: '40px', borderRadius: '50%', background: activeState.color,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: activeState.text || '#FFF'
                                }}>
                                    <Play size={20} fill="currentColor" />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            <section style={{ marginBottom: '40px' }}>
                <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Hoje</h2>
                <div className="card">
                    <p style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)' }}></span>
                        Meta mínima: 2 minutos
                    </p>

                    {dailyCheckin?.intent ? (
                        <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                            <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-sec)' }}>Foco escolhido:</p>
                            <h3 style={{ margin: '4px 0 0 0', textTransform: 'capitalize' }}>{dailyCheckin.intent}</h3>
                        </div>
                    ) : (
                        <Button variant="secondary" onClick={() => setShowIntentModal(true)}>
                            Escolher minha ação (rápido)
                        </Button>
                    )}
                </div>
            </section>

            <section>
                <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Favoritos</h2>
                {favorites.length === 0 ? (
                    <div style={{ color: 'var(--text-sec)', fontSize: '14px', fontStyle: 'italic' }}>
                        Você ainda não favoritou nenhuma rotina.
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {/* We need routine data here. Ideally mapped. For now simplified */}
                        {favorites.map(id => (
                            <div key={id} className="card" onClick={() => navigate('/app/routines')} style={{ padding: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <Star size={16} fill="var(--accent)" color="var(--accent)" />
                                <span>Rotina #{id}</span>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Modal for Intent */}
            <AnimatePresence>
                {showIntentModal && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.8)', zIndex: 2000,
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}
                        onClick={() => setShowIntentModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9 }} animate={{ scale: 1 }}
                            style={{ width: '80%', padding: '24px', background: 'var(--bg-card)', borderRadius: '24px' }}
                            onClick={e => e.stopPropagation()}
                        >
                            <h3 style={{ marginBottom: '24px', textAlign: 'center' }}>Vou focar em:</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {['Estudar', 'Trabalho', 'Casa/Vida'].map(opt => (
                                    <Button key={opt} variant="secondary" onClick={() => {
                                        setDailyIntent(opt);
                                        setShowIntentModal(false);
                                    }}>
                                        {opt}
                                    </Button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
            </AnimatePresence>
        </div>
    );
}
