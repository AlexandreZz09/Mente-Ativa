import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { UNLOCK_MODES, CONTEXTUAL_SESSIONS } from '../utils/content';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { X, Play, Pause, RotateCcw } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function Unlock() {
    const [searchParams] = useSearchParams();
    const modeKey = searchParams.get('mode');
    const contextualId = searchParams.get('contextual');
    const customTitle = searchParams.get('customTitle');
    const customDuration = searchParams.get('customDuration');

    // Determine mode priority: Custom > Contextual > Mode > Default
    let activeMode;
    if (customTitle && customDuration) {
        activeMode = {
            id: 'custom',
            title: customTitle,
            duration: parseInt(customDuration, 10),
            steps: [] // No guidance steps for custom timer
        };
    } else if (contextualId) {
        activeMode = CONTEXTUAL_SESSIONS[contextualId];
    } else {
        activeMode = modeKey ? UNLOCK_MODES[modeKey] : UNLOCK_MODES['default'];
    }

    // Fallback
    if (!activeMode) activeMode = UNLOCK_MODES['default'];

    const navigate = useNavigate();
    const { addHistory, toggleFavorite } = useApp();

    const [stepIndex, setStepIndex] = useState(0);
    // Start in 'pre-action' if custom (skipped guidance), otherwise 'guidance'
    const [phase, setPhase] = useState(customTitle ? 'pre-action' : 'guidance');

    // Check if we need to skip guidance for other modes if they have no steps - unlikely for now but good safety
    useEffect(() => {
        if (phase === 'guidance' && (!activeMode.steps || activeMode.steps.length === 0)) {
            setPhase('pre-action');
        }
    }, [activeMode, phase]);

    const [timer, setTimer] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const timerRef = useRef(null);

    // Guidance auto-advance
    useEffect(() => {
        if (phase === 'guidance' && activeMode.steps && activeMode.steps.length > 0) {
            const duration = 10000; // 10s per step
            const timeout = setTimeout(() => {
                if (stepIndex < activeMode.steps.length - 1) {
                    setStepIndex(prev => prev + 1);
                } else {
                    setPhase('pre-action');
                }
            }, duration);
            return () => clearTimeout(timeout);
        }
    }, [stepIndex, phase, activeMode]);

    // Action Timer
    useEffect(() => {
        if (isActive && timer > 0) {
            timerRef.current = setInterval(() => {
                setTimer(t => t - 1);
            }, 1000);
        } else if (timer === 0 && isActive) {
            setIsActive(false);
            setPhase('finished');
            addHistory({ date: new Date().toISOString(), type: activeMode.title, duration: activeMode.duration, completed: true });
        }
        return () => clearInterval(timerRef.current);
    }, [isActive, timer]);

    const startAction = () => {
        setTimer(activeMode.duration || 120);
        setPhase('action');
        setIsActive(true);
    };

    const toggleTimer = () => setIsActive(!isActive);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const handleClose = () => {
        if (contextualId) {
            navigate('/app/understand');
        } else if (customTitle) {
            navigate('/app/routines');
        } else {
            navigate('/app/home');
        }
    };

    const favoritesEnabled = !!contextualId; // Only allow faving specific types if needed, or all. 
    // Current requirement doesn't explicitly ask for fav button on Unlock screen, but keeps previous logic.

    return (
        <div className="app-container full-center" style={{ padding: '24px', position: 'relative', background: phase === 'action' ? '#000' : 'var(--bg-main)' }}>
            {/* Close Button */}
            <button
                onClick={handleClose}
                style={{ position: 'absolute', top: '24px', right: '24px', zIndex: 10, color: 'var(--text-sec)' }}
            >
                <X size={24} />
            </button>

            <AnimatePresence mode='wait'>
                {phase === 'guidance' && (
                    <motion.div
                        key="guidance"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="text-center"
                        style={{ width: '100%' }}
                        onClick={() => {
                            if (stepIndex < activeMode.steps.length - 1) setStepIndex(prev => prev + 1);
                            else setPhase('pre-action');
                        }}
                    >
                        <motion.div
                            key={stepIndex}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 style={{ fontSize: '32px', marginBottom: '16px' }}>{activeMode.steps[stepIndex].text}</h1>
                            <p style={{ fontSize: '18px', color: 'var(--text-sec)' }}>{activeMode.steps[stepIndex].sub}</p>
                        </motion.div>

                        {/* Continuous Progress Bar */}
                        <div style={{ width: '100%', maxWidth: '280px', height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', margin: '48px auto 0 auto', overflow: 'hidden' }}>
                            <motion.div
                                key={stepIndex}
                                initial={{ width: '0%' }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 10, ease: 'linear' }}
                                style={{
                                    height: '100%',
                                    background: 'var(--accent)',
                                    borderRadius: '3px'
                                }}
                            />
                        </div>
                    </motion.div>
                )}

                {phase === 'pre-action' && (
                    <motion.div
                        key="pre-action"
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                        className="text-center"
                        style={{ width: '100%' }}
                    >
                        {contextualId || customTitle ? (
                            <>
                                <h1 style={{ marginBottom: '16px' }}>Pronto para aplicar?</h1>
                                <p style={{ fontSize: '18px', marginBottom: '40px' }}>Vamos colocar isso em prática agora.</p>
                            </>
                        ) : (
                            <>
                                <h1 style={{ marginBottom: '16px' }}>Você voltou.</h1>
                                <p style={{ fontSize: '18px', marginBottom: '40px' }}>Agora faça só 2 minutos da tarefa.</p>
                            </>
                        )}

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <Button onClick={startAction}>
                                ▶️ Iniciar ({Math.floor((activeMode.duration || 120) / 60)} min)
                            </Button>
                            <Button variant="secondary" onClick={handleClose}>
                                Voltar
                            </Button>
                        </div>
                    </motion.div>
                )}

                {phase === 'action' && (
                    <motion.div
                        key="action"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="text-center"
                    >
                        {/* Dynamic Action Guide */}
                        <ActionGuide mode={activeMode} timer={timer} isActive={isActive} />

                        <div style={{
                            width: '250px', height: '250px', borderRadius: '50%',
                            border: '4px solid var(--accent)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 40px auto',
                            fontSize: '48px', fontWeight: 700, fontVariantNumeric: 'tabular-nums'
                        }}>
                            {formatTime(timer)}
                        </div>

                        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
                            <button onClick={toggleTimer} style={{ padding: '20px', borderRadius: '50%', background: 'var(--bg-card)' }}>
                                {isActive ? <Pause size={32} /> : <Play size={32} />}
                            </button>
                            <button onClick={() => setTimer(activeMode.duration || 120)} style={{ padding: '20px', borderRadius: '50%', background: 'var(--bg-card)' }}>
                                <RotateCcw size={32} />
                            </button>
                        </div>

                        <button onClick={handleClose} style={{ marginTop: '40px', color: 'var(--text-sec)', fontSize: '14px' }}>
                            Encerrar Sessão
                        </button>
                    </motion.div>
                )}

                {phase === 'finished' && (
                    <motion.div
                        key="finished"
                        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                        className="text-center"
                    >
                        <h1 style={{ fontSize: '40px', marginBottom: '16px' }}>✨</h1>

                        {contextualId ? (
                            <>
                                <h2 style={{ fontSize: '22px' }}>Ação Concluída.</h2>
                                <p style={{ marginBottom: '32px', marginTop: '8px' }}>Essa foi a ação certa para esse momento.</p>

                                <Button onClick={handleClose}>
                                    Voltar para Entender
                                </Button>
                            </>
                        ) : customTitle ? (
                            <>
                                <h2 style={{ fontSize: '22px' }}>Rotina Concluída.</h2>
                                <p style={{ marginBottom: '32px', marginTop: '8px' }}>Isso foi simples, mas funcionou.</p>

                                <Button onClick={handleClose}>
                                    Voltar para Rotinas
                                </Button>
                            </>
                        ) : (
                            <>
                                <h2>Excelente.</h2>
                                <p style={{ marginBottom: '32px' }}>Você venceu o travamento.</p>
                                <Button onClick={() => { setTimer(activeMode.duration || 120); setPhase('action'); setIsActive(true); }}>
                                    Mais {Math.floor((activeMode.duration || 120) / 60)} minutos
                                </Button>
                                <div style={{ height: '16px' }} />
                                <Button variant="secondary" onClick={handleClose}>
                                    Voltar ao Início
                                </Button>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ActionGuide({ mode, timer, isActive }) {
    const [promptIndex, setPromptIndex] = useState(0);
    const [progress, setProgress] = useState(0);

    // Determine type
    const isCalm = mode.category === 'ansioso' || mode.id === 'calm' || mode.id === 'session_calma' || (mode.title && (mode.title.toLowerCase().includes('respirar') || mode.title.toLowerCase().includes('calm')));

    // Use specific actionGuide if available, otherwise fallback to heuristics
    const prompts = mode.actionGuide || (isCalm ? [
        { t: "Inspire pelo nariz...", s: "Encha o peito de ar." },
        { t: "Segure...", s: "Sinta o silêncio por um instante." },
        { t: "Solte devagar...", s: "Deixe os ombros caírem." },
        { t: "Fique no agora.", s: "Nada para resolver aqui." },
    ] : [
        { t: "Foque em apenas um passo.", s: "Esqueça o todo." },
        { t: "Se a mente fugir...", s: "Traga-a de volta suavemente." },
        { t: "Continue no fluxo.", s: "Você está indo bem." },
        { t: "Respire fundo...", s: "E volte para a ação." },
    ]);

    const durationPerPrompt = 15000; // 15 seconds

    useEffect(() => {
        if (!isActive) return;

        const interval = setInterval(() => {
            setPromptIndex(prev => (prev + 1) % prompts.length);
            setProgress(0);
        }, durationPerPrompt);

        const progInterval = setInterval(() => {
            setProgress(old => Math.min(old + (100 / (durationPerPrompt / 100)), 100));
        }, 100);

        return () => {
            clearInterval(interval);
            clearInterval(progInterval);
        };
    }, [isActive, prompts.length]);

    // Reset when inactive
    useEffect(() => {
        if (!isActive) {
            setPromptIndex(0);
            setProgress(0);
        }
    }, [isActive]);

    const current = prompts[promptIndex];

    return (
        <div style={{ marginBottom: '32px', height: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <AnimatePresence mode='wait'>
                <motion.div
                    key={promptIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                >
                    <h2 style={{ fontSize: '20px', marginBottom: '4px' }}>{current.t}</h2>
                    <p style={{ fontSize: '14px', color: 'var(--text-sec)' }}>{current.s}</p>
                </motion.div>
            </AnimatePresence>
            <div style={{ width: '120px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '12px', overflow: 'hidden' }}>
                <motion.div
                    style={{ width: `${progress}%`, height: '100%', background: 'var(--accent)' }}
                />
            </div>
        </div>
    );
}

