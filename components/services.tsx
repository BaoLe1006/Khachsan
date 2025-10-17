import { Wifi, Utensils, Dumbbell, Space as Spa, ConciergeBell as Concierge, Shield } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Wifi,
      name: "WiFi Tốc Độ Cao",
      description: "Kết nối internet siêu nhanh trong toàn bộ khách sạn",
    },
    {
      icon: Utensils,
      name: "Nhà Hàng 5 Sao",
      description: "Ẩm thực quốc tế và địa phương từ các đầu bếp hàng đầu",
    },
    {
      icon: Dumbbell,
      name: "Phòng Gym Hiện Đại",
      description: "Trang thiết bị tập luyện mới nhất và huấn luyện viên chuyên nghiệp",
    },
    {
      icon: Spa,
      name: "Spa & Wellness",
      description: "Dịch vụ massage và chăm sóc sức khỏe toàn diện",
    },
    {
      icon: Concierge,
      name: "Dịch Vụ Concierge",
      description: "Hỗ trợ 24/7 cho mọi nhu cầu của bạn",
    },
    {
      icon: Shield,
      name: "An Ninh 24/7",
      description: "Hệ thống bảo mật hiện đại bảo vệ khách hàng",
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest">DỊCH VỤ</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Dịch Vụ Cao Cấp Cho Bạn
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Chúng tôi cung cấp các dịch vụ tốt nhất để đảm bảo kỳ nghỉ của bạn hoàn hảo
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div
                key={idx}
                className="p-8 bg-background rounded-xl border border-border hover:border-primary transition-colors group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{service.name}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
