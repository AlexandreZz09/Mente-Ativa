import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { ROUTINES } from '../utils/content';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { Star, Clock, Zap, Moon, Coffee, X } from 'lucide-react';

export default function Routines() {
    const { toggleFavorite, favorites } = useApp();
    const [filter, setFilter] = useState('all');
    const [selectedRoutine, setSelectedRoutine] = useState(null);
    const [sessionStep, setSessionStep] = useState(0);

    const filtered = filter === 'all'
        ? ROUTINES
        : ROUTINES.filter(r => r.category === filter);

    const filters = [
        { id: 'all', label: 'Todos' },
        { id: 'travado', label: 'Travado' },
        { id: 'ansioso', label: 'Ansioso' },
        { id: 'cansado', label: 'Cansado' },
    ];

    const handleOpen = (routine) => {
        setSelectedRoutine(routine);
        setSessionStep(0);
    };

    const handleClose = () => {
        setSelectedRoutine(null);
    };

    return (
        <div style={{ paddingBottom: '20px' }}>
            <h1 style={{ marginBottom: '24px' }}>Rotinas</h1>

            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '16px', marginBottom: '8px' }}>
                {filters.map(f => (
                    <button
                        key={f.id}
                        onClick={() => setFilter(f.id)}
                        style={{
                            background: filter === f.id ? 'var(--accent)' : 'var(--bg-card)',
                            color: filter === f.id ? 'var(--bg-main)' : 'var(--text-sec)',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            fontSize: '14px',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            flexShrink: 0
                        }}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {filtered.map(routine => (
                    <motion.div
                        key={routine.id}
                        className="card"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleOpen(routine)}
                        style={{ padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '140px', position: 'relative' }}
                    >
                        <div style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 5 }} onClick={(e) => { e.stopPropagation(); toggleFavorite(routine.id); }}>
                            <Star size={20} fill={favorites.includes(routine.id) ? 'var(--accent)' : 'none'} color={favorites.includes(routine.id) ? 'var(--accent)' : 'var(--text-sec)'} />
                        </div>

                        <div>
                            <p style={{ fontSize: '12px', color: 'var(--text-sec)', marginBottom: '4px', textTransform: 'capitalize' }}>
                                {routine.category}
                            </p>
                            <h3 style={{ fontSize: '16px', lineHeight: '1.2' }}>{routine.title}</h3>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-sec)' }}>
                            <Clock size={12} />
                            <span>{routine.duration}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Routine Session Modal */}
            <AnimatePresence>
                {selectedRoutine && (
                    <SessionPlayer key={selectedRoutine.id} routine={selectedRoutine} onClose={handleClose} />
                )}
            </AnimatePresence>
        </div>
    );
}

function SessionPlayer({ routine, onClose }) {
    const [step, setStep] = useState(0);
    const navigate = useNavigate();
    const stepDuration = 8000; // 8 seconds per step

    // Safety check
    if (!routine || !routine.steps || routine.steps.length === 0) {
        return (
            <div style={{ position: 'fixed', inset: 0, background: 'var(--bg-main)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <h2>Ops, algo deu errado.</h2>
                <p>Não conseguimos carregar essa rotina.</p>
                <Button onClick={onClose} variant="secondary">Voltar</Button>
            </div>
        );
    }

    useEffect(() => {
        if (step < routine.steps.length) {
            const timer = setTimeout(() => {
                setStep(prev => prev + 1);
            }, stepDuration);
            return () => clearTimeout(timer);
        }
    }, [step, routine]);

    const handleStartAction = () => {
        // Navigate to Unlock with custom params
        // We need to update Unlock to support reading title/duration from URL
        // encoded params
        const params = new URLSearchParams();
        params.append('customTitle', routine.title);
        // Fallback to 120s if durationSeconds is missing
        params.append('customDuration', routine.durationSeconds || 120);
        navigate(`/app/unlock?${params.toString()}`);
    };

    const currentStepData = routine.steps[step];

    return (
        <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                background: 'var(--bg-main)', zIndex: 3000,
                padding: '24px', display: 'flex', flexDirection: 'column'
            }}
        >
            <button
                onClick={onClose}
                style={{ position: 'absolute', top: '24px', right: '24px', color: 'var(--text-sec)', zIndex: 10 }}
            >
                <X size={24} />
            </button>

            <div className="full-center" style={{ flexDirection: 'column', textAlign: 'center', width: '100%', flex: 1 }}>
                <AnimatePresence mode='wait'>
                    {step < routine.steps.length && currentStepData ? (
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.5 }}
                            style={{ width: '100%' }}
                        >
                            <span style={{ fontSize: '14px', color: 'var(--text-sec)', display: 'block', marginBottom: '16px' }}>
                                Passo {step + 1} de {routine.steps.length}
                            </span>
                            <h2 style={{ fontSize: '28px', marginBottom: '16px' }}>{currentStepData.text}</h2>
                            <p style={{ fontSize: '18px', color: 'var(--text-sec)', marginBottom: '40px' }}>{currentStepData.sub}</p>

                            {/* Progress Bar */}
                            <div style={{ width: '100%', maxWidth: '280px', height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', margin: '48px auto 0 auto', overflow: 'hidden' }}>
                                <motion.div
                                    key={`prog-${step}`}
                                    initial={{ width: '0%' }}
                                    animate={{ width: '100%' }}
                                    transition={{ duration: stepDuration / 1000, ease: 'linear' }}
                                    style={{ height: '100%', background: 'var(--accent)', borderRadius: '3px' }}
                                />
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="final"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ width: '100%' }}
                        >
                            <h2 style={{ fontSize: '28px', marginBottom: '16px' }}>Pronto para começar?</h2>
                            <p style={{ fontSize: '18px', color: 'var(--text-sec)', marginBottom: '40px' }}>
                                Vamos fazer isso por {routine.duration}.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <Button onClick={handleStartAction}>
                                    ▶️ Iniciar {routine.duration}
                                </Button>
                                <Button variant="secondary" onClick={onClose}>
                                    Voltar
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

