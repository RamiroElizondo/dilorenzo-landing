"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Scissors, Sparkles, Palette, User, Crown } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { servicesUomo, servicesDona } from "@/lib/data"

const iconMap: Record<string, React.ReactNode> = {
  scissors: <Scissors className="h-8 w-8" />,
  sparkles: <Sparkles className="h-8 w-8" />,
  palette: <Palette className="h-8 w-8" />,
  user: <User className="h-8 w-8" />,
  crown: <Crown className="h-8 w-8" />,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  price: string
}

function ServiceCard({ title, description, icon, price }: ServiceCardProps) {
  return (
    <motion.div variants={itemVariants} className="h-full">
      <Card className="group relative h-full overflow-hidden border-border/50 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <CardHeader className="flex-1">
          <div className="text-accent mb-4">{iconMap[icon]}</div>
          <CardTitle className="font-serif text-xl">{title}</CardTitle>
          <CardDescription className="text-muted-foreground">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-auto">
          <p className="text-accent font-semibold">{price}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function ServicesTabs() {
  return (
    <section id="servicios" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            Nuestros Servicios
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Ofrecemos una experiencia completa de cuidado personal con técnicas tradicionales y modernas.
          </p>
        </motion.div>

        <Tabs defaultValue="uomo" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full max-w-xs mx-auto grid-cols-2 mb-12">
            <TabsTrigger
              value="uomo"
              className="font-semibold text-base data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              UOMO
            </TabsTrigger>
            <TabsTrigger
              value="dona"
              className="font-semibold text-base data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
            >
              DONA
            </TabsTrigger>
          </TabsList>

          <TabsContent value="uomo">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {servicesUomo.map((service) => (
                <ServiceCard key={service.id} {...service} />
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="dona">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {servicesDona.map((service) => (
                <ServiceCard key={service.id} {...service} />
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
