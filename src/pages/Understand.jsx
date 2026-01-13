import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { ARTICLES } from '../utils/content';

export default function Understand() {
    const [expanded, setExpanded] = useState(null);
    const navigate = useNavigate();

    return (
        <div style={{ paddingBottom: '20px' }}>
            <h1 style={{ marginBottom: '24px' }}>Entender</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {ARTICLES.map(art => (
                    <motion.div
                        key={art.id}
                        className="card"
                        layout
                        onClick={() => setExpanded(expanded === art.id ? null : art.id)}
                        style={{ padding: '20px', cursor: 'pointer' }}
                    >
                        <motion.div layout style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0, fontSize: '18px' }}>{art.title}</h3>
                            {expanded === art.id ? <ChevronUp size={20} color="var(--accent)" /> : <ChevronDown size={20} color="var(--text-sec)" />}
                        </motion.div>

                        <AnimatePresence>
                            {expanded === art.id && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    style={{ overflow: 'hidden' }}
                                >
                                    <p style={{ marginTop: '16px', color: 'var(--text-sec)', lineHeight: '1.6' }}>{art.content}</p>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(`/app/unlock?contextual=${art.sessionId}`);
                                        }}
                                        style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', marginTop: '24px', fontWeight: 600, fontSize: '15px' }}
                                    >
                                        Aplicar agora <ArrowRight size={16} />
                                    </button>

                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
