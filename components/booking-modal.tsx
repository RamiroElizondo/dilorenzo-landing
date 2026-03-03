"use client"

import * as React from "react"
import { MessageCircle, User, Clock, Scissors } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { whatsappNumbers, serviceOptions, timePreferences } from "@/lib/data"

interface BookingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BookingModal({ open, onOpenChange }: BookingModalProps) {
  const [name, setName] = React.useState("")
  const [service, setService] = React.useState("")
  const [time, setTime] = React.useState("")
  const [selectedTab, setSelectedTab] = React.useState("uomo")

  const generateWhatsAppLink = () => {
    const number =
      selectedTab === "uomo"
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Reservar turno</DialogTitle>
          <DialogDescription>
            Elegí el salón y completá tus datos para generar tu mensaje de WhatsApp.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="uomo" className="font-medium">
              UOMO
            </TabsTrigger>
            <TabsTrigger value="dona" className="font-medium">
              DONA
            </TabsTrigger>
          </TabsList>

          <TabsContent value="uomo" className="mt-4">
            <p className="text-sm text-muted-foreground mb-4">
              {whatsappNumbers.uomo.description}
            </p>
          </TabsContent>

          <TabsContent value="dona" className="mt-4">
            <p className="text-sm text-muted-foreground mb-4">
              {whatsappNumbers.dona.description}
            </p>
          </TabsContent>
        </Tabs>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Nombre
            </Label>
            <Input
              id="name"
              placeholder="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="service" className="flex items-center gap-2">
              <Scissors className="h-4 w-4" />
              Servicio
            </Label>
            <Select value={service} onValueChange={setService}>
              <SelectTrigger id="service">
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

          <div className="space-y-2">
            <Label htmlFor="time" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Preferencia horaria
            </Label>
            <Select value={time} onValueChange={setTime}>
              <SelectTrigger id="time">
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

          <Button
            type="submit"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Generar mensaje de WhatsApp
          </Button>
        </form>

        <p className="text-xs text-center text-muted-foreground mt-2">
          Respuesta rápida por WhatsApp
        </p>
      </DialogContent>
    </Dialog>
  )
}
