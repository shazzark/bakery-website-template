"use client";

import { motion } from "framer-motion";
import { faqs } from "@/data/config";
import { FAQAccordion } from "@/components/FAQAccordion";
import { containerVariants, itemVariants } from "@/lib/animations";

export function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-card">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p
            variants={itemVariants}
            className="text-accent font-semibold text-sm uppercase tracking-wider mb-2"
          >
            Questions?
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground"
          >
            Everything you need to know about Favour&apos;s Delight
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <FAQAccordion faqs={faqs} />
        </motion.div>
      </div>
    </section>
  );
}
