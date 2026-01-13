import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { CheckCircle } from 'lucide-react';

export default function QuizResult() {
    const { user, quizResult, completeOnboarding } = useApp();
    const navigate = useNavigate();

    const handleFinish = (path) => {
        completeOnboarding();
        navigate(path);
    };

    return (
        <div className="app-container full-center" style={{ padding: '24px' }}>
            <div style={{ width: '100%' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 style={{ fontSize: '20px', color: 'var(--text-sec)', marginBottom: '8px' }}>
                        {user?.name}, aqui está seu estado agora:
                    </h2>

                    <div style={{
                        background: 'linear-gradient(135deg, rgba(47, 230, 200, 0.1), rgba(47, 230, 200, 0.05))',
                        padding: '32px',
                        borderRadius: '24px',
                        border: '1px solid rgba(47, 230, 200, 0.3)',
                        textAlign: 'center',
                        marginBottom: '32px',
                        boxShadow: '0 0 30px rgba(47, 230, 200, 0.1)'
                    }}>
                        <h1 style={{ fontSize: '28px', color: 'var(--accent)', marginBottom: '8px' }}>
                            {quizResult?.type || 'Perfil em Análise'}
                        </h1>
                    </div>

                    <div className="text-sec" style={{ marginBottom: '48px' }}>
                        <p style={{ color: 'white', fontSize: '18px', marginBottom: '8px' }}>Isso não é preguiça.</p>
                        <p style={{ color: 'white', fontSize: '18px', marginBottom: '8px' }}>É sobrecarga mental.</p>
                        <p style={{ fontSize: '16px', marginTop: '16px' }}>Seu cérebro não precisa de mais esforço.<br />Precisa do estímulo certo.</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <Button onClick={() => handleFinish('/app/unlock')} style={{ height: '70px', fontSize: '18px' }}>
                            <span style={{ marginRight: '8px' }}>🟢</span> Destravar Agora (5 min)
                        </Button>
                        <Button variant="secondary" onClick={() => handleFinish('/app/home')}>
                            Ver meu plano do dia
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
