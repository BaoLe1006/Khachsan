import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest">LIÊN HỆ</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Liên Hệ Với Chúng Tôi
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Địa Chỉ</h3>
                <p className="text-muted-foreground">123 Đồng Khởi, Quận 1, TP. Hồ Chí Minh</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Điện Thoại</h3>
                <a href="tel:0575783464" className="text-primary hover:text-primary/80 transition-colors">
                  0575783464
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Email</h3>
                <a href="mailto:info@luxurystay.com" className="text-primary hover:text-primary/80 transition-colors">
                  info@luxurystay.com
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Giờ Làm Việc</h3>
                <p className="text-muted-foreground">24/7 - Chúng tôi luôn sẵn sàng phục vụ</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Tên của bạn"
              className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
              required
            />
            <input
              type="email"
              placeholder="Email của bạn"
              className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
              required
            />
            <textarea
              placeholder="Tin nhắn của bạn"
              rows={4}
              className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary resize-none"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Gửi Tin Nhắn
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
