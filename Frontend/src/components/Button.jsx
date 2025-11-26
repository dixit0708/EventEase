import { motion } from "framer-motion";

/**
 * Button:
 * - Variants: primary, secondary, danger, outline
 * - Animated hover/tap
 */
export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = ""
}) {
  const base = "px-4 py-2 rounded font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2";
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark focus:ring-brand",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-400",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-600",
    outline: "border border-gray-300 text-gray-900 hover:bg-gray-50 focus:ring-gray-300"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
