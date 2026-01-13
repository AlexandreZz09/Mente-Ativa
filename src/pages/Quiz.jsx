import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const questions = [
    {
        id: 1,
        text: "Quando você tenta focar...",
        options: [
            { id: 'A', text: "Me sinto exausto rápido", type: 'exaustao' },
            { id: 'B', text: "Minha mente pula de assunto", type: 'ansiedade' },
            { id: 'C', text: "Eu travo e não começo", type: 'travamento' }
        ]
    },
    {
        id: 2,
        text: "O que mais te pega hoje?",
        options: [
            { id: 'A', text: "Procrastinação", type: 'travamento' },
            { id: 'B', text: "Ansiedade/mente acelerada", type: 'ansiedade' },
            { id: 'C', text: "Falta de energia", type: 'exaustao' }
        ]
    },
    {
        id: 3,
        text: "Você se cobra por não render?",
        options: [
            { id: 'A', text: "Muito", type: 'ansiedade' },
            { id: 'B', text: "Às vezes", type: 'travamento' },
            { id: 'C', text: "Quase nunca", type: 'exaustao' }
        ]
    },
    {
        id: 4,
        text: "Se uma tarefa parece grande...",
        options: [
            { id: 'A', text: "Eu adio", type: 'travamento' },
            { id: 'B', text: "Eu começo e paro", type: 'ansiedade' },
            { id: 'C', text: "Eu fico paralisado", type: 'travamento' }
        ]
    },
    {
        id: 5,
        text: "Seu celular atrapalha?",
        options: [
            { id: 'A', text: "Demais", type: 'ansiedade' },
            { id: 'B', text: "Um pouco", type: 'travamento' },
            { id: 'C', text: "Não muito", type: 'exaustao' }
        ]
    },
    {
        id: 6,
        text: "Seu dia tá mais...",
        options: [
            { id: 'A', text: "Caótico", type: 'ansiedade' },
            { id: 'B', text: "Corrido", type: 'exaustao' },
            { id: 'C', text: "Parado/sem direção", type: 'travamento' }
        ]
    },
    {
        id: 7,
        text: "Agora, você quer...",
        options: [
            { id: 'A', text: "Destravar e agir", type: 'travamento' },
            { id: 'B', text: "Acalmar a mente", type: 'ansiedade' },
            { id: 'C', text: "Recuperar energia", type: 'exaustao' }
        ]
    }
];

export default function Quiz() {
    const [currentQ, setCurrentQ] = useState(0);
    const [scores, setScores] = useState({ travamento: 0, ansiedade: 0, exaustao: 0 });
    const [selectedOption, setSelectedOption] = useState(null); // For animation
    const navigate = useNavigate();
    const { saveQuizResult } = useApp();

    const handleSelect = (type) => {
        setSelectedOption(type);
        setScores(prev => ({ ...prev, [type]: prev[type] + 1 }));

        setTimeout(() => {
            if (currentQ < questions.length - 1) {
                setCurrentQ(prev => prev + 1);
                setSelectedOption(null);
            } else {
                finishQuiz();
            }
        }, 400); // Small delay for visual feedback
    };

    const finishQuiz = () => {
        // Determine winner
        const { travamento, ansiedade, exaustao } = scores;
        let result = 'Travamento por Sobrecarga';

        if (ansiedade > travamento && ansiedade > exaustao) {
            result = 'Mente Hiperativa';
        } else if (exaustao > travamento && exaustao > ansiedade) {
            result = 'Esgotamento Mental';
        } else if (travamento >= ansiedade && travamento >= exaustao) {
            result = 'Travamento por Sobrecarga';
        }

        saveQuizResult(result);
        navigate('/result');
    };

    const progress = ((currentQ + 1) / questions.length) * 100;
    const q = questions[currentQ];

    return (
        <div className="app-container" style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100vh' }}>
            {/* Header with Progress */}
            <div style={{ marginBottom: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: 'var(--text-sec)' }}>
                    <span className="text-sm">Diagnóstico</span>
                    <span className="text-sm">{currentQ + 1}/{questions.length}</span>
                </div>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        style={{ height: '100%', background: 'var(--accent)', borderRadius: '2px' }}
                    />
                </div>
            </div>

            {/* Question */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={q.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <h1 style={{ fontSize: '24px', marginBottom: '32px' }}>{q.text}</h1>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {q.options.map((opt, idx) => (
                                <motion.button
                                    key={opt.id}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleSelect(opt.type)}
                                    style={{
                                        padding: '20px',
                                        borderRadius: 'var(--radius-md)',
                                        background: selectedOption === opt.type ? 'var(--accent)' : 'var(--bg-card)',
                                        color: selectedOption === opt.type ? 'var(--bg-main)' : 'var(--text-main)',
                                        textAlign: 'left',
                                        width: '100%',
                                        fontSize: '18px',
                                        fontWeight: 500,
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        transition: 'all 0.2s',
                                        boxShadow: selectedOption === opt.type ? 'var(--shadow-glow)' : 'none'
                                    }}
                                >
                                    {opt.text}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
