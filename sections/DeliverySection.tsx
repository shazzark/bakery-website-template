"use client";

import { motion } from "framer-motion";
import { Truck, Clock, MapPin } from "lucide-react";
import { bakeryConfig } from "@/data/config";
import { containerVariants, itemVariants } from "@/lib/animations";

export function DeliverySection() {
  return (
    <section id="delivery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Fast & Reliable
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Delivery Coverage
          </motion.h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {bakeryConfig.deliveryZones.map((zone, index) => (
            <motion.div
              key={zone.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-card rounded-2xl p-6 border border-border/50 hover:border-accent/50 transition-colors"
            >
              <div className="flex items-start gap-4 mb-4">
                <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <h3 className="text-xl font-semibold text-foreground">
                  {zone.name}
                </h3>
              </div>

              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent" />
                  <span>
                    {zone.minDeliveryTime}-{zone.maxDeliveryTime} mins
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-accent" />
                  <span>{zone.deliveryFee.toLocaleString()} CFA</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground font-semibold mb-2">
                  Areas served:
                </p>
                <div className="flex flex-wrap gap-2">
                  {zone.areas.map((area) => (
                    <span
                      key={area}
                      className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            {
              label: "Opening Hours",
              value: bakeryConfig.openingHours,
              icon: Clock,
            },
            {
              label: "Location",
              value: bakeryConfig.location,
              icon: MapPin,
            },
            {
              label: "Phone",
              value: bakeryConfig.phone,
              icon: Truck,
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-card rounded-xl p-4 flex items-start gap-3"
              >
                <Icon className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">
                    {item.label}
                  </p>
                  <p className="text-foreground font-semibold">{item.value}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
