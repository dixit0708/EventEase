import { motion, AnimatePresence } from "framer-motion";

/**
 * Modal:
 * - Uses AnimatePresence for mount/unmount animations
 * - Backdrop click closes
 */
export default function Modal({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
          />
          <motion.div
            className="relative bg-white rounded-xl shadow-soft w-full max-w-md mx-4 p-6"
            initial={{ scale: 0.95, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
          >
            {title && <h3 className="text-lg font-semibold mb-3">{title}</h3>}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
