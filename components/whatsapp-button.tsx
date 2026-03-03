"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { whatsappNumbers } from "@/lib/data"

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Options Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-card border border-border rounded-lg shadow-xl p-4 space-y-3"
          >
            <p className="text-sm font-medium text-center mb-3">
              Elegí el salón
            </p>
            <a
              href={`https://wa.me/${whatsappNumbers.uomo.number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <div>
                <p className="font-semibold">{whatsappNumbers.uomo.label}</p>
                <p className="text-xs text-muted-foreground">
                  {whatsappNumbers.uomo.description}
                </p>
              </div>
            </a>
            <a
              href={`https://wa.me/${whatsappNumbers.dona.number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <div>
                <p className="font-semibold">{whatsappNumbers.dona.label}</p>
                <p className="text-xs text-muted-foreground">
                  {whatsappNumbers.dona.description}
                </p>
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          size="lg"
          className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-lg"
          aria-label={isOpen ? "Cerrar opciones de WhatsApp" : "Abrir WhatsApp"}
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageCircle className="h-6 w-6" />
          )}
        </Button>
      </motion.div>
    </div>
  )
}
