export default function Rooms() {
  const rooms = [
    {
      id: 1,
      name: "Phòng Tiêu Chuẩn",
      price: "2,500,000",
      image: "/modern-hotel-room-bed-window.jpg",
      features: ["WiFi miễn phí", "TV 4K", "Minibar", "Phòng tắm sang trọng"],
    },
    {
      id: 2,
      name: "Phòng Deluxe",
      price: "4,500,000",
      image: "/deluxe-hotel-room-luxury-interior.jpg",
      features: ["WiFi miễn phí", "TV 4K", "Minibar", "Bồn tắm Jacuzzi", "Tầm nhìn thành phố"],
    },
    {
      id: 3,
      name: "Suite Tổng Thống",
      price: "8,500,000",
      image: "/presidential-suite-luxury-hotel-elegant.jpg",
      features: ["WiFi miễn phí", "TV 4K", "Minibar", "Bồn tắm Jacuzzi", "Phòng khách riêng", "Dịch vụ butler"],
    },
  ]

  return (
    <section id="rooms" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest">CÁC PHÒNG</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Lựa Chọn Phòng Hoàn Hảo Cho Bạn
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Mỗi phòng được thiết kế với sự chú ý đến từng chi tiết, mang lại sự thoải mái tối đa
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="group rounded-xl overflow-hidden border border-border hover:border-primary transition-colors"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image || "/placeholder.svg"}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{room.name}</h3>
                <p className="text-2xl font-bold text-primary mb-4">
                  {room.price}đ <span className="text-sm text-muted-foreground">/đêm</span>
                </p>
                <ul className="space-y-2 mb-6">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                  Xem Chi Tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
