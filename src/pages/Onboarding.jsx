import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { Bell, BellOff } from 'lucide-react';

export default function Onboarding() {
    const [step, setStep] = useState(1);
    const [nameInput, setNameInput] = useState('');
    const { saveUser } = useApp();
    const navigate = useNavigate();

    const handleNext = () => {
        if (step === 2) {
            if (nameInput.trim().length < 2) return;
            saveUser(nameInput);
        }
        if (step === 4) {
            navigate('/quiz');
            return;
        }
        setStep(prev => prev + 1);
    };

    const variants = {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 }
    };

    return (
        <div className="app-container full-center" style={{ padding: '24px' }}>
            <AnimatePresence mode='wait'>
                {step === 1 && (
                    <motion.div key="step1" variants={variants} initial="initial" animate="animate" exit="exit" className="text-center">
                        <h1 className="text-xl" style={{ marginBottom: '24px' }}>Esse app não exige foco.</h1>
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                            Ele te devolve o controle.
                        </motion.p>
                        <div style={{ marginTop: '48px' }}>
                            <Button onClick={handleNext}>Começar</Button>
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div key="step2" variants={variants} initial="initial" animate="animate" exit="exit" style={{ width: '100%' }}>
                        <h2>Antes de tudo...</h2>
                        <p>Como posso te chamar?</p>
                        <input
                            className="input-field"
                            placeholder="Digite seu nome"
                            value={nameInput}
                            onChange={(e) => setNameInput(e.target.value)}
                            autoFocus
                        />
                        <div style={{ marginTop: '32px' }}>
                            <Button
                                onClick={handleNext}
                                disabled={nameInput.trim().length < 2}
                                style={{ opacity: nameInput.trim().length < 2 ? 0.5 : 1 }}
                            >
                                Continuar
                            </Button>
                        </div>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div key="step3" variants={variants} initial="initial" animate="animate" exit="exit" style={{ width: '100%' }}>
                        <h2 className="text-accent">Beleza, {nameInput}.</h2>
                        <div style={{ margin: '32px 0' }}>
                            <h1 style={{ fontSize: '32px' }}>Se sua mente trava...</h1>
                            <p style={{ fontSize: '20px', color: 'white' }}>o problema não é você.</p>
                        </div>
                        <Button onClick={handleNext}>Fazer diagnóstico rápido (2 min)</Button>
                    </motion.div>
                )}

                {step === 4 && (
                    <motion.div key="step4" variants={variants} initial="initial" animate="animate" exit="exit" style={{ width: '100%' }} className="text-center">
                        <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'center' }}>
                            <Bell size={48} color="var(--accent)" />
                        </div>
                        <h2>Quer um lembrete leve por dia?</h2>
                        <p>Sem spam. Só um toque para você voltar ao eixo.</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '32px' }}>
                            <Button onClick={() => {
                                // Request notification permission logic here if supported
                                if ('Notification' in window && Notification.permission !== 'granted') {
                                    Notification.requestPermission();
                                }
                                handleNext();
                            }}>
                                Sim, me lembre
                            </Button>
                            <button
                                onClick={handleNext}
                                style={{ color: 'var(--text-sec)', padding: '16px', fontSize: '14px' }}
                            >
                                Agora não
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
