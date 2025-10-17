"use client"

import type React from "react"

import { useState } from "react"
import { Calendar, Users } from "lucide-react"

export default function Booking() {
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "1",
    roomType: "standard",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Booking data:", formData)
    alert("Cảm ơn bạn! Chúng tôi sẽ liên hệ với bạn sớm.")
  }

  return (
    <section id="booking" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold tracking-widest">ĐẶT PHÒNG</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Đặt Phòng Của Bạn Ngay
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="bg-muted/30 rounded-2xl p-8 border border-border">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Ngày Nhận Phòng</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 text-muted-foreground" size={20} />
                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Ngày Trả Phòng</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 text-muted-foreground" size={20} />
                <input
                  type="date"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Số Khách</label>
              <div className="relative">
                <Users className="absolute left-3 top-3 text-muted-foreground" size={20} />
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
                >
                  <option value="1">1 Khách</option>
                  <option value="2">2 Khách</option>
                  <option value="3">3 Khách</option>
                  <option value="4">4 Khách</option>
                  <option value="5">5+ Khách</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Loại Phòng</label>
              <select
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary"
              >
                <option value="standard">Phòng Tiêu Chuẩn</option>
                <option value="deluxe">Phòng Deluxe</option>
                <option value="suite">Suite Tổng Thống</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Đặt Phòng Ngay
          </button>
        </form>
      </div>
    </section>
  )
}
