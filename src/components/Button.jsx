import { motion } from 'framer-motion';

export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
    const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';

    return (
        <motion.button
            whileTap={{ scale: 0.96 }}
            className={`${baseClass} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
}
