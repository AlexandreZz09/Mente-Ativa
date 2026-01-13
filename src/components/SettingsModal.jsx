import { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import { X, Volume2, Type, Trash2 } from 'lucide-react';

export default function SettingsModal({ onClose }) {
    const { user, saveUser, settings, setSettings, completeOnboarding } = useApp();
    const [name, setName] = useState(user?.name || '');

    const handleSave = () => {
        saveUser(name);
        completeOnboarding(); // Ensure it stays completed
        onClose();
    };

    const toggleSetting = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleReset = () => {
        if (confirm('Tem certeza? Isso apagará todo o seu progresso.')) {
            localStorage.clear();
            window.location.reload();
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.8)', zIndex: 4000,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                style={{ width: '90%', maxWidth: '400px', background: 'var(--bg-card)', borderRadius: '24px', padding: '24px' }}
                onClick={e => e.stopPropagation()}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h2 style={{ fontSize: '20px' }}>Configurações</h2>
                    <button onClick={onClose}><X size={24} color="var(--text-sec)" /></button>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', fontSize: '14px', color: 'var(--text-sec)', marginBottom: '8px' }}>Seu Nome</label>
                    <input
                        className="input-field"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Type size={20} color="var(--text-sec)" />
                            <span>Texto Maior</span>
                        </div>
                        <div
                            onClick={() => toggleSetting('largeText')}
                            style={{
                                width: '40px', height: '24px',
                                background: settings.largeText ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                                borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background 0.2s'
                            }}
                        >
                            <div style={{
                                width: '20px', height: '20px', background: '#FFF', borderRadius: '50%',
                                position: 'absolute', top: '2px', left: settings.largeText ? '18px' : '2px', transition: 'all 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                            }} />
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Volume2 size={20} color="var(--text-sec)" />
                            <span>Sons / Haptics</span>
                        </div>
                        <div
                            onClick={() => toggleSetting('sound')}
                            style={{
                                width: '40px', height: '24px',
                                background: settings.sound ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                                borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background 0.2s'
                            }}
                        >
                            <div style={{
                                width: '20px', height: '20px', background: '#FFF', borderRadius: '50%',
                                position: 'absolute', top: '2px', left: settings.sound ? '18px' : '2px', transition: 'all 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                            }} />
                        </div>
                    </div>
                </div>

                <Button onClick={handleSave} style={{ marginBottom: '16px' }}>Salvar</Button>

                <button
                    onClick={handleReset}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--status-error)', fontSize: '14px', justifyContent: 'center', width: '100%', padding: '12px' }}
                >
                    <Trash2 size={16} /> Resetar Dados
                </button>

                <p style={{ marginTop: '24px', fontSize: '10px', color: 'var(--text-sec)', textAlign: 'center', lineHeight: '1.4' }}>
                    Este app não substitui acompanhamento profissional. Ele é uma ferramenta prática para momentos de travamento e sobrecarga.
                </p>
            </motion.div>
        </motion.div>
    );
}
