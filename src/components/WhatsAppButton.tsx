import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/5581982260838?text=Olá! Gostaria de saber mais sobre a Nuno Desenvolvimento."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-orange flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ delay: 1, type: "spring", stiffness: 200 }}
    whileHover={{ scale: 1.1 }}
    aria-label="WhatsApp"
  >
    <MessageCircle className="w-6 h-6 text-primary-foreground" />
  </motion.a>
);

export default WhatsAppButton;
