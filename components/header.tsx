"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { Menu, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { navLinks, siteConfig } from "@/lib/data"
import { BookingModal } from "./booking-modal"

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [bookingOpen, setBookingOpen] = React.useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const { scrollY } = useScroll()

  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0,0,0,0)", "rgba(0,0,0,0.8)"]
  )

  const headerBackdrop = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"])
  const headerPadding = useTransform(scrollY, [0, 100], ["1.5rem", "0.75rem"])

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <>
      <motion.header
        style={{
          backgroundColor: headerBackground,
          backdropFilter: headerBackdrop,
          paddingTop: headerPadding,
          paddingBottom: headerPadding,
        }}
        className="fixed top-0 left-0 right-0 z-50 transition-colors"
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="#hero" className="flex items-center gap-2">
            <span className="font-serif text-xl md:text-2xl font-bold text-white">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="text-white hover:text-accent hover:bg-white/10"
                aria-label="Cambiar tema"
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>
            )}

            {/* CTA Button - Desktop */}
            <Button
              onClick={() => setBookingOpen(true)}
              className="hidden md:flex bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Reservar turno
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10"
                  aria-label="Abrir menú"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-80 bg-background">
                <div className="flex flex-col h-full pt-8">
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.href}>
                        <Link
                          href={link.href}
                          className="text-lg font-medium text-foreground hover:text-accent transition-colors py-2"
                          onClick={() => setIsOpen(false)}
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                  <div className="mt-auto pb-8">
                    <Button
                      onClick={() => {
                        setIsOpen(false)
                        setBookingOpen(true)
                      }}
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      Reservar turno
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>

      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} />
    </>
  )
}
