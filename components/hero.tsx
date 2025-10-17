export default function Hero() {
  return (
    <section className="pt-20 pb-12 md:pb-20 bg-gradient-to-b from-muted to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center min-h-[600px]">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <div className="inline-block w-fit mb-4">
              <span className="text-primary text-sm font-semibold tracking-widest">KHÁCH SẠN 5 SAO</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              Trải Nghiệm Sang Trọng Tại Đồng Khởi
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Khám phá sự kết hợp hoàn hảo giữa tiện nghi hiện đại và dịch vụ chuyên nghiệp. Mỗi chi tiết được thiết kế
              để mang lại trải nghiệm không quên.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Đặt Phòng Ngay
              </button>
              <button className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors">
                Tìm Hiểu Thêm
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
            <img src="/luxury-hotel-room-interior-elegant-modern.jpg" alt="Luxury Hotel Room" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
