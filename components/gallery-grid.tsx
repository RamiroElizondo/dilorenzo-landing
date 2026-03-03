"use client"

import * as React from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { galleryImages, galleryCategories } from "@/lib/data"

// Placeholder images for gallery
const placeholderImages = [
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=600&h=800&fit=crop",
]

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = React.useState("Todos")
  const [selectedImage, setSelectedImage] = React.useState<number | null>(null)
  const [loadedImages, setLoadedImages] = React.useState<Set<number>>(new Set())

  const filteredImages =
    selectedCategory === "Todos"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory)

  const handleImageLoad = (id: number) => {
    setLoadedImages((prev) => new Set(prev).add(id))
  }

  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            Galería
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Descubrí nuestro trabajo y dejate inspirar para tu próximo look.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {galleryCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : ""
              }
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className={`relative aspect-[3/4] overflow-hidden rounded-lg cursor-pointer group ${
                  index === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                onClick={() => setSelectedImage(image.id)}
              >
                {/* Skeleton Loader */}
                {!loadedImages.has(image.id) && (
                  <div className="absolute inset-0 bg-muted animate-pulse" />
                )}

                <Image
                  src={placeholderImages[index % placeholderImages.length] || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  onLoad={() => handleImageLoad(image.id)}
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-4">
                  <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                    {image.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Dialog */}
        <Dialog
          open={selectedImage !== null}
          onOpenChange={() => setSelectedImage(null)}
        >
          <DialogContent className="max-w-4xl p-0 bg-black/95 border-none [&>button]:text-white [&>button]:hover:bg-white/20">
            <DialogTitle className="sr-only">Imagen de galería</DialogTitle>
            {selectedImage !== null && (
              <div className="relative aspect-[3/4] md:aspect-video">
                <Image
                  src={
                    placeholderImages[
                      (selectedImage - 1) % placeholderImages.length
                    ] || "/placeholder.svg"
                  }
                  alt={
                    galleryImages.find((img) => img.id === selectedImage)?.alt ||
                    ""
                  }
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
