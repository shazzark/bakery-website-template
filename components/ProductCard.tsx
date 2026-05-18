"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import { ProductItem } from "@/lib/types";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { productCardVariants } from "@/lib/animations";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: ProductItem;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { openWhatsApp } = useWhatsApp();

  return (
    <motion.div
      variants={productCardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, margin: "-100px" }}
      className="group h-full"
    >
      <div className="relative bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        {/* Product Image */}
        <div className="relative w-full h-48 overflow-hidden bg-muted">
          {product.popular && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="absolute top-3 right-3 z-10 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
            >
              <Star className="w-3 h-3 fill-current" />
              Popular
            </motion.div>
          )}
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col flex-1 p-4">
          <div className="mb-2">
            <h3 className="font-semibold text-lg text-foreground mb-1 line-clamp-2">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>
          </div>

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {product.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Price and Button */}
          <div className="mt-auto pt-3 border-t border-border flex items-center justify-between">
            <div className="text-2xl font-bold text-accent">
              {product.price.toLocaleString()}{" "}
              <span className="text-sm text-muted-foreground">CFA</span>
            </div>
            <Button
              size="sm"
              onClick={() => openWhatsApp(product.name, product.price)}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
