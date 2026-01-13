
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { Send, User, Bot, ArrowLeft, Zap, Moon, Coffee, AlertCircle, MessageSquare, Check, X, RotateCcw } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

// FALLBACK LOGIC "PREMIUM" (DECISION TREE)
// Used if API fails or Limit reached
const FALLBACK_TREE = {
    'root': {
        text: 'Não consegui me conectar ao servidor agora, mas não vou te deixar na mão. O que você sente?',
        options: [
            { id: 'start_travado', label: 'Travado', icon: Zap, color: '#FF6B6B' },
            { id: 'start_ansioso', label: 'Ansioso', icon: Moon, color: '#4D96FF' },
            { id: 'start_cansado', label: 'Cansado', icon: Coffee, color: '#FFD93D' }
        ]
    },
    'start_travado': {
        response: ["Vamos destravar com algo simples. Tente quebrar a tarefa."],
        action: { label: '▶️ Quebrar Tarefa', path: '/app/unlock?contextual=session_decompor' }
    },
    'start_ansioso': {
        response: ["Respire fundo. Vamos acalmar o corpo."],
        action: { label: '▶️ Acalmar Agora', path: '/app/unlock?contextual=session_calma' }
    },
    'start_cansado': {
        response: ["Tudo bem. Vamos no modo economia de energia."],
        action: { label: '▶️ Início Ridículo', path: '/app/unlock?contextual=session_cansaco' }
    }
};

export default function Chat() {
    const navigate = useNavigate();
    const { user } = useApp();
    const messagesEndRef = useRef(null);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [useFallback, setUseFallback] = useState(false);

    // Initial message
    const [messages, setMessages] = useState([
        {
            id: 1,
            role: 'assistant',
            text: `Me conta o que está acontecendo agora, ${user?.name?.split(' ')[0] || ''}.`
        }
    ]);

    // Initial Options
    const [options, setOptions] = useState([
        { id: 'start_travado', label: 'Minha mente travou', icon: Zap, color: '#FF6B6B' },
        { id: 'start_ansioso', label: 'Tô ansioso / acelerado', icon: Moon, color: '#4D96FF' },
        { id: 'start_cansado', label: 'Tô muito cansado', icon: Coffee, color: '#FFD93D' },
        { id: 'start_confuso', label: 'Tô confuso', icon: AlertCircle, color: '#FF9F43' },
        { id: 'start_desabafar', label: 'Só quero desabafar rápido', icon: MessageSquare, color: '#A3CB38' },
    ]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    // ----- LIMIT LOGIC -----
    const checkLimit = () => {
        const now = new Date();
        const key = `menteativa_chat_limit_${now.getFullYear()}_${now.getMonth()}`;
        const current = parseInt(localStorage.getItem(key) || '0');

        if (current >= 80) {
            return false;
        }
        return true;
    };

    const incrementLimit = () => {
        const now = new Date();
        const key = `menteativa_chat_limit_${now.getFullYear()}_${now.getMonth()}`;
        const current = parseInt(localStorage.getItem(key) || '0');
        localStorage.setItem(key, (current + 1).toString());
    };

    // ----- API HANDLER -----
    const sendMessageToApi = async (userText) => {
        // Prepare context (last 6 messages)
        const contextMessages = messages.slice(-6).map(m => ({
            role: m.role,
            content: m.text
        }));
        contextMessages.push({ role: 'user', content: userText });

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: contextMessages })
            });

            if (!response.ok) throw new Error('API Error');

            const data = await response.json();

            // Format response. Data might be { response: "text", action: {...} } or just { ... }
            // Our prompt returns JSON mixed. Let's assume prompt returns "action" key and a text key or just mixed.
            // Actually prompt returns JSON object. We need to handle whatever structure we told it.
            // In prompt we said: { "action": ... } but the text part... OpenAI JSON mode requires specific keys.
            // Let's assume the LLM puts the text in a "text" or "message" field if we forced JSON.
            // BUT wait, standard ChatCompletion response content is a string unless we parse it.
            // The prompt asks for JSON. So data is likely { text: "...", action: {...} } if the LLM followed instructions perfectly.
            // Fallback if data is just text string (in case prompt failed to enforce JSON format strictly or code changed):

            let text = data.text || data.message || "Entendido.";
            let action = data.action;

            return { text, action };

        } catch (error) {
            console.error(error);
            setUseFallback(true); // Switch to fallback mode next time or immediately handle error
            throw error;
        }
    };

    const handleSend = async (textOverride = null) => {
        const txt = textOverride || input.trim();
        if (!txt) return;

        // 1. Add User Message
        const userMsg = { id: Date.now(), role: 'user', text: txt };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setOptions([]);

        // 2. Check Limit
        if (!checkLimit()) {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: 'assistant',
                text: "Esse mês eu já te ajudei bastante (atingiu o limite de 80 interações). Vamos continuar no próximo mês para manter o equilíbrio.",
                action: { label: '▶️ Ir para Rotinas', path: '/app/routines' }
            }]);
            return;
        }

        // 3. Loading
        setIsTyping(true);

        // 4. API Call
        try {
            if (useFallback) throw new Error("Fallback Mode Active");

            incrementLimit(); // Count interaction
            const aiResponse = await sendMessageToApi(txt);

            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: 'assistant',
                text: aiResponse.text,
                action: aiResponse.action
            }]);

        } catch (error) {
            // FALLBACK LOGIC
            setIsTyping(false);
            setUseFallback(true);

            // Simple keyword matching for fallback
            const lower = txt.toLowerCase();
            let fallbackNode = 'start_travado'; // Default
            if (lower.includes('ansios') || lower.includes('aceler')) fallbackNode = 'start_ansioso';
            if (lower.includes('cans')) fallbackNode = 'start_cansado';

            const node = FALLBACK_TREE[fallbackNode];

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: 'assistant',
                text: "Estou com dificuldade de conectar ao meu cérebro principal agora. Mas não desanima.",
            }, {
                id: Date.now() + 2,
                role: 'assistant',
                text: node.response[0],
                action: node.action
            }]);
        }
    };

    return (
        <div className="flex flex-col h-full bg-main relative" style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg-main)' }}>
            {/* Header */}
            <header style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-card)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <button onClick={() => navigate(-1)} style={{ color: 'var(--text-sec)' }}>
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#4CD137' }}></span>
                        Ajuda Agora
                    </h1>
                    <p style={{ fontSize: '12px', color: 'var(--text-sec)' }}>Especialista em TDAH</p>
                </div>
            </header>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                            maxWidth: '85%'
                        }}
                    >
                        <div style={{
                            background: msg.role === 'user' ? 'var(--accent)' : 'var(--bg-card)',
                            color: msg.role === 'user' ? '#FFF' : 'var(--text-main)',
                            padding: '16px',
                            borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                            border: msg.role === 'assistant' ? '1px solid rgba(255,255,255,0.05)' : 'none',
                            lineHeight: '1.5',
                            whiteSpace: 'pre-wrap'
                        }}>
                            {msg.text}
                        </div>

                        {/* Action Button if present */}
                        {msg.action && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                onClick={() => navigate(msg.action.path)}
                                style={{
                                    marginTop: '12px',
                                    background: '#4CD137',
                                    color: '#000',
                                    padding: '12px 20px',
                                    borderRadius: '12px',
                                    fontWeight: 700,
                                    fontSize: '14px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    width: '100%',
                                    justifyContent: 'center'
                                }}
                            >
                                {msg.action.label}
                            </motion.button>
                        )}

                        <span style={{ fontSize: '10px', color: 'var(--text-sec)', marginTop: '4px', display: 'block', textAlign: msg.role === 'user' ? 'right' : 'left', opacity: 0.6 }}>
                            {msg.role === 'assistant' ? 'Especialista' : 'Você'}
                        </span>
                    </motion.div>
                ))}

                {isTyping && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ alignSelf: 'flex-start', background: 'var(--bg-card)', padding: '12px 20px', borderRadius: '20px 20px 20px 4px' }}>
                        <div style={{ display: 'flex', gap: '4px' }}>
                            <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} style={{ width: '6px', height: '6px', background: 'var(--text-sec)', borderRadius: '50%' }} />
                            <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} style={{ width: '6px', height: '6px', background: 'var(--text-sec)', borderRadius: '50%' }} />
                            <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} style={{ width: '6px', height: '6px', background: 'var(--text-sec)', borderRadius: '50%' }} />
                        </div>
                    </motion.div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Options / Input Area */}
            <div style={{ background: 'var(--bg-card)', padding: '16px 24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                {options.length > 0 && (
                    <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '16px', marginBottom: '8px', scrollbarWidth: 'none' }}>
                        {options.map(opt => (
                            <button
                                key={opt.id}
                                onClick={() => handleSend(opt.label)}
                                style={{
                                    background: 'var(--bg-main)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    color: 'var(--text-main)',
                                    padding: '10px 16px',
                                    borderRadius: '16px',
                                    fontSize: '13px',
                                    whiteSpace: 'nowrap',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    flexShrink: 0
                                }}
                            >
                                <opt.icon size={16} color={opt.color} />
                                {opt.label}
                            </button>
                        ))}
                    </div>
                )}

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Digite aqui..."
                        style={{
                            flex: 1,
                            background: 'var(--bg-main)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '24px',
                            padding: '12px 20px',
                            color: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                    />
                    <button
                        onClick={() => handleSend()}
                        disabled={!input.trim()}
                        style={{
                            background: input.trim() ? 'var(--accent)' : 'var(--bg-main)',
                            color: input.trim() ? 'white' : 'var(--text-sec)',
                            borderRadius: '50%',
                            width: '44px',
                            height: '44px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: 'none',
                            transition: 'all 0.2s'
                        }}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
