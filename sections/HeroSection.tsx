"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  containerVariants,
  itemVariants,
  floatingVariants,
} from "@/lib/animations";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={itemVariants} className="space-y-2">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider">
              Welcome to Premium Bakery
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Favour&apos;s <br />
              <span className="text-accent">Delight</span> Bakery
            </h1>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-lg leading-relaxed"
          >
            Artisanal pastries and fresh baked goods crafted with love and
            premium ingredients. Experience the taste of quality with every
            bite.
          </motion.p>

          <motion.div variants={itemVariants} className="pt-4">
            <WhatsAppButton message="Hello, I want to know more about Favour's Delight Bakery products!" />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="pt-8 grid grid-cols-2 gap-4 md:gap-8"
          >
            <div>
              <p className="text-3xl font-bold text-accent">100%</p>
              <p className="text-sm text-muted-foreground">Fresh Daily</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">Fast</p>
              <p className="text-sm text-muted-foreground">Delivery Service</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative h-96 md:h-full"
        >
          <motion.div
            animate="animate"
            variants={floatingVariants}
            className="relative h-full rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/hero-bg.jpg"
              alt="Favour's Delight Bakery"
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Floating Cards */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-10 -left-10 bg-card backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-border/50 max-w-xs"
          >
            <p className="text-sm font-semibold text-foreground">
              Fresh Pastries
            </p>
            <p className="text-xs text-muted-foreground">
              Made fresh daily with love
            </p>
          </motion.div>

          <motion.div
            animate={{
              y: [0, 20, 0],
              x: [0, -10, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            className="absolute bottom-10 -right-10 bg-card backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-border/50 max-w-xs"
          >
            <p className="text-sm font-semibold text-foreground">
              Quick Delivery
            </p>
            <p className="text-xs text-muted-foreground">
              30 mins to Angré & Cocody
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
