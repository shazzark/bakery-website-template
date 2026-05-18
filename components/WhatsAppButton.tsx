"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { Button } from "@/components/ui/button";
import { floatingVariants } from "@/lib/animations";

interface WhatsAppButtonProps {
  variant?: "floating" | "inline";
  message?: string;
  productName?: string;
  productPrice?: number;
}

export function WhatsAppButton({
  variant = "inline",
  message,
  productName,
  productPrice,
}: WhatsAppButtonProps) {
  const { openWhatsApp, openWhatsAppDirect } = useWhatsApp();

  const handleClick = () => {
    if (message) {
      openWhatsAppDirect(message);
    } else if (productName && productPrice) {
      openWhatsApp(productName, productPrice);
    } else {
      openWhatsAppDirect("Hello, I want to place an order!");
    }
  };

  if (variant === "floating") {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <motion.button
          animate="animate"
          variants={floatingVariants}
          onClick={handleClick}
          className="bg-[#25D366] hover:bg-[#1FB856] text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-center"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.button>
      </motion.div>
    );
  }

  return (
    <Button
      onClick={handleClick}
      className="bg-[#25D366] hover:bg-[#1FB856] text-white inline-flex items-center gap-2"
    >
      <MessageCircle className="w-4 h-4" />
      Order on WhatsApp
    </Button>
  );
}
