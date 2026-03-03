"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MessageCircle, User, Clock, Scissors, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { whatsappNumbers, serviceOptions, timePreferences } from "@/lib/data"

export function BookingSection() {
  const [name, setName] = React.useState("")
  const [service, setService] = React.useState("")
  const [time, setTime] = React.useState("")
  const [selectedSalon, setSelectedSalon] = React.useState<"uomo" | "dona">("uomo")

  const generateWhatsAppLink = () => {
    const number =
      selectedSalon === "uomo"
        ? whatsappNumbers.uomo.number
        : whatsappNumbers.dona.number

    let message = `Hola! Me gustaría reservar un turno en Dilorenzo Peinados.`

    if (name) message += `\n\nNombre: ${name}`
    if (service) message += `\nServicio: ${service}`
    if (time) message += `\nPreferencia horaria: ${time}`

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    window.open(generateWhatsAppLink(), "_blank")
  }

  return (
    <section id="reservar" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            Reservá tu Turno
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Elegí el salón que prefieras y contactanos por WhatsApp para una respuesta rápida.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Quick Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-6 mb-12"
          >
            {/* UOMO Card */}
            <Card className="group relative overflow-hidden border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full" />
              <CardHeader>
                <CardTitle className="font-serif text-2xl flex items-center gap-3">
                  <span className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <User className="h-6 w-6 text-accent" />
                  </span>
                  {whatsappNumbers.uomo.label}
                </CardTitle>
                <CardDescription className="text-base">
                  {whatsappNumbers.uomo.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 group"
                >
                  <a
                    href={`https://wa.me/${whatsappNumbers.uomo.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                    WhatsApp UOMO
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* DONA Card */}
            <Card className="group relative overflow-hidden border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full" />
              <CardHeader>
                <CardTitle className="font-serif text-2xl flex items-center gap-3">
                  <span className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <User className="h-6 w-6 text-accent" />
                  </span>
                  {whatsappNumbers.dona.label}
                </CardTitle>
                <CardDescription className="text-base">
                  {whatsappNumbers.dona.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 group"
                >
                  <a
                    href={`https://wa.me/${whatsappNumbers.dona.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                    WhatsApp DONA
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Message Generator Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="border-border/50">
              <CardHeader className="text-center">
                <CardTitle className="font-serif text-xl flex items-center justify-center gap-2">
                  <Zap className="h-5 w-5 text-accent" />
                  Generador de mensaje
                </CardTitle>
                <CardDescription>
                  Completá tus datos y generamos el mensaje de WhatsApp por vos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Salon Selection */}
                    <div className="space-y-2 sm:col-span-2">
                      <Label className="text-base">Salón</Label>
                      <div className="flex gap-4">
                        <Button
                          type="button"
                          variant={selectedSalon === "uomo" ? "default" : "outline"}
                          onClick={() => setSelectedSalon("uomo")}
                          className={
                            selectedSalon === "uomo"
                              ? "bg-accent text-accent-foreground hover:bg-accent/90 flex-1"
                              : "flex-1"
                          }
                        >
                          UOMO
                        </Button>
                        <Button
                          type="button"
                          variant={selectedSalon === "dona" ? "default" : "outline"}
                          onClick={() => setSelectedSalon("dona")}
                          className={
                            selectedSalon === "dona"
                              ? "bg-accent text-accent-foreground hover:bg-accent/90 flex-1"
                              : "flex-1"
                          }
                        >
                          DONA
                        </Button>
                      </div>
                    </div>

                    {/* Name */}
                    <div className="space-y-2">
                      <Label htmlFor="booking-name" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Nombre
                      </Label>
                      <Input
                        id="booking-name"
                        placeholder="Tu nombre"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    {/* Service */}
                    <div className="space-y-2">
                      <Label htmlFor="booking-service" className="flex items-center gap-2">
                        <Scissors className="h-4 w-4" />
                        Servicio
                      </Label>
                      <Select value={service} onValueChange={setService}>
                        <SelectTrigger id="booking-service">
                          <SelectValue placeholder="Seleccioná un servicio" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Time Preference */}
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="booking-time" className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Preferencia horaria
                      </Label>
                      <Select value={time} onValueChange={setTime}>
                        <SelectTrigger id="booking-time">
                          <SelectValue placeholder="Seleccioná un horario" />
                        </SelectTrigger>
                        <SelectContent>
                          {timePreferences.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Generar mensaje de WhatsApp
                  </Button>
                </form>

                <p className="text-sm text-center text-muted-foreground mt-4 flex items-center justify-center gap-2">
                  <Zap className="h-4 w-4 text-accent" />
                  Respuesta rápida por WhatsApp
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
