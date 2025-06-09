"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone, Instagram } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would handle form submission here
    console.log("Form submitted:", formData)
    alert("Thanks for your message! We'll get back to you soon.")
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    })
  }

  return (
    <div className="pt-16">
      {/* Contact Header */}
      <section className="bg-zyro-black py-20 text-center text-zyro-offwhite">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-4xl font-bold tracking-tighter md:text-5xl">
            GET IN <span className="text-zyro-orange">TOUCH</span>
          </h1>
          <p className="mx-auto max-w-2xl text-zyro-offwhite/80">
            Have questions, feedback, or just want to say hello? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="bg-zyro-offwhite py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
            {/* Contact Information */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-zyro-black">CONTACT INFORMATION</h2>
              <div className="mb-8 space-y-6">
                <div className="flex items-start">
                  <MapPin className="mr-4 h-6 w-6 text-zyro-orange" />
                  <div>
                    <h3 className="font-medium text-zyro-black">ADDRESS</h3>
                    <p className="text-zyro-black/70">Dhaka, Bangladesh</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="mr-4 h-6 w-6 text-zyro-orange" />
                  <div>
                    <h3 className="font-medium text-zyro-black">EMAIL</h3>
                    <p className="text-zyro-black/70">
                      <a href="mailto:zyroapparelsbd@gmail.com" className="hover:text-zyro-orange">
                        zyroapparelsbd@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="mr-4 h-6 w-6 text-zyro-orange" />
                  <div>
                    <h3 className="font-medium text-zyro-black">PHONE</h3>
                    <p className="text-zyro-black/70">
                      <a href="tel:+8801714393276" className="hover:text-zyro-orange">
                        +880 1714 393276
                      </a>
                      <br />
                      <a href="tel:+8801728466333" className="hover:text-zyro-orange">
                        +880 1728 466333
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Instagram className="mr-4 h-6 w-6 text-zyro-orange" />
                  <div>
                    <h3 className="font-medium text-zyro-black">INSTAGRAM</h3>
                    <p className="text-zyro-black/70">
                      <a
                        href="https://www.instagram.com/zyroapparels/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-zyro-orange"
                      >
                        @zyroapparels
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <h2 className="mb-6 text-2xl font-bold text-zyro-black">ORDERS</h2>
              <p className="text-zyro-black/70">We accept orders 24/7 online.</p>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-zyro-black">SEND US A MESSAGE</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-zyro-black">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border-zyro-black/20 focus-visible:ring-zyro-orange"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-zyro-black">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border-zyro-black/20 focus-visible:ring-zyro-orange"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium text-zyro-black">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="border-zyro-black/20 focus-visible:ring-zyro-orange"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-zyro-black">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="min-h-[150px] border-zyro-black/20 focus-visible:ring-zyro-orange"
                  />
                </div>
                <Button type="submit" className="w-full bg-zyro-orange hover:bg-zyro-orange/90">
                  SEND MESSAGE
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

