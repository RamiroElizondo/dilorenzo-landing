"use client"

import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { timeline } from "@/lib/data"

export function Timeline() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"])

  return (
    <section id="historia" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            100 Años de Historia
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Cuatro generaciones dedicadas al arte del peinado, manteniendo la tradición viva en San Juan.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Animated Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-accent origin-top"
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-12 md:space-y-24">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Year Badge */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-accent flex items-center justify-center z-10 shadow-lg">
                  <span className="font-serif font-bold text-accent-foreground text-sm">
                    {item.year}
                  </span>
                </div>

                {/* Content */}
                <div
                  className={`ml-24 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? "md:pr-16" : "md:pl-16"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-card p-6 rounded-lg shadow-md border border-border/50"
                  >
                    <h3 className="font-serif text-2xl font-bold mb-3 text-accent">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 100 Years Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 flex justify-center"
          >
            <div className="relative">
              <div className="w-40 h-40 rounded-full border-4 border-accent bg-card flex flex-col items-center justify-center shadow-xl">
                <span className="font-serif text-5xl font-bold text-accent">100</span>
                <span className="text-sm text-muted-foreground uppercase tracking-widest">
                  años
                </span>
              </div>
              <div className="absolute -inset-3 rounded-full border border-accent/30 animate-pulse" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
