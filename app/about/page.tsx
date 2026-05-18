"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const teamMembers = [
  {
    name: "Favour Okafor",
    role: "Founder & Head Baker",
    description:
      "With over 10 years of baking experience, Favour brings passion and expertise to every creation.",
  },
  {
    name: "Chioma Nwosu",
    role: "Master Pastry Chef",
    description:
      "Specializing in artisanal pastries, Chioma ensures every item meets our quality standards.",
  },
  {
    name: "Kwame Mensah",
    role: "Operations Manager",
    description:
      "Ensuring timely delivery and excellent customer service every single day.",
  },
];

const values = [
  {
    icon: "🌾",
    title: "Quality Ingredients",
    description:
      "We source only the finest, freshest ingredients for our baked goods.",
  },
  {
    icon: "❤️",
    title: "Crafted with Love",
    description: "Every item is prepared with care and attention to detail.",
  },
  {
    icon: "🚚",
    title: "Fast Delivery",
    description: "Fresh products delivered quickly to your doorstep.",
  },
  {
    icon: "✨",
    title: "Customer First",
    description: "Your satisfaction is our top priority.",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-16 px-4 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              About Favour&apos;s Delight
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Since 2015, we&apos;ve been committed to delivering premium baked
              goods and pastries to the vibrant community of Abidjan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Favour&apos;s Delight Bakery was born from a simple passion: to
                bring joy through delicious, freshly baked treats. What started
                as a small home kitchen has blossomed into a beloved bakery
                serving the neighborhoods of Abidjan.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every morning, our dedicated team wakes up early to prepare
                fresh pastries, doughnuts, and savory items using traditional
                recipes and modern techniques. We believe that quality
                ingredients and genuine care are the secret ingredients to
                exceptional baked goods.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Values
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-shadow"
                  >
                    <div className="text-4xl mb-3">{value.icon}</div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true }}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl font-bold text-foreground text-center mb-12"
            >
              Meet Our Team
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-xl transition-shadow"
                >
                  <div className="h-48 bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                    <div className="text-6xl">👨‍🍳</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-primary font-semibold mb-3">
                      {member.role}
                    </p>
                    <p className="text-muted-foreground">
                      {member.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true }}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl font-bold text-foreground mb-12 text-center"
            >
              Why Choose Favour&apos;s Delight?
            </motion.h2>

            <div className="space-y-6">
              <motion.div variants={fadeInUp} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="text-3xl">🏆</div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Award-Winning Quality
                  </h3>
                  <p className="text-muted-foreground">
                    Recognized for our exceptional pastries and customer
                    satisfaction.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="text-3xl">⏰</div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Fresh Daily
                  </h3>
                  <p className="text-muted-foreground">
                    All items are baked fresh every single day, never frozen or
                    pre-packaged.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="text-3xl">🌱</div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Natural Ingredients
                  </h3>
                  <p className="text-muted-foreground">
                    No artificial preservatives or additives. Pure, wholesome
                    ingredients only.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="text-3xl">💬</div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Exceptional Service
                  </h3>
                  <p className="text-muted-foreground">
                    Our team is always ready to help via WhatsApp for quick
                    orders and support.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
