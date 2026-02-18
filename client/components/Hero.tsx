"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative h-[90vh] bg-[url('/HeroSec.jpg')] bg-cover bg-center text-white">

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative max-w-7xl mx-auto px-6 pt-40">
        
        <h1 className="text-5xl md:text-6xl font-bold max-w-3xl leading-tight">
          Civic Reform Is Essential For The Future Of Our Cities.
          But It’s Declining Fast.
        </h1>

        <div className="mt-8 flex gap-3 max-w-md">
          <Input
            placeholder="Search civic topics..."
            className="bg-white text-black"
          />
          <Button className="bg-green-500 hover:bg-green-600">
            Search
          </Button>
        </div>

      </div>
    </section>
  )
}
