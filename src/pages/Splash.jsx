import { motion } from 'framer-motion';
import logo from '../assets/logo-menteativa.png';

export default function Splash() {
    return (
        <div className="full-center" style={{ backgroundColor: 'var(--bg-main)', position: 'fixed', top: 0, left: 0, zIndex: 9999 }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="text-center"
            >
                <motion.img
                    src={logo}
                    alt="MenteAtiva"
                    style={{ width: '280px', maxWidth: '75%', height: 'auto', marginBottom: '24px' }}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                />

                {/* 
                <h1 style={{ fontSize: '40px', background: 'linear-gradient(to right, #EAF0FF, #2FE6C8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '16px' }}>
                    MenteAtiva
                </h1>
                */}
                <p style={{ fontSize: '16px', opacity: 0.8, color: 'var(--text-sec)', fontWeight: 500 }}>Destrave sua mente em minutos.</p>
            </motion.div>
        </div>
    );
}
