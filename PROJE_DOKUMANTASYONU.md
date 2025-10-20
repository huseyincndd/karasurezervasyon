# Karasu Rezervasyon Sistemi

Sosyal medya ajansı için geliştirilmiş modern rezervasyon yönetim sistemi.

## 🚀 Özellikler

### Kullanıcı Yönetimi
- **Rol Tabanlı Erişim**: Müşteri, Çalışan ve Admin rolleri
- **Mock Authentication**: Şimdilik mock data ile çalışan auth sistemi (backend entegrasyonu için hazır)
- **LocalStorage**: Oturum yönetimi

### Müşteri Paneli
- ✅ Dashboard ile genel bakış
- ✅ Interaktif takvim ile rezervasyon oluşturma
- ✅ Zaman slotu seçimi ve çakışma kontrolü
- ✅ Rezervasyon listeleme ve filtreleme
- ✅ Rezervasyon iptali
- ✅ İstatistikler ve yaklaşan rezervasyonlar

### Çalışan/Admin Paneli
- ✅ Tüm rezervasyonları görüntüleme
- ✅ Rezervasyon durumu güncelleme
- ✅ Detaylı rezervasyon yönetimi
- ✅ İstatistik gösterimi
- ✅ Filtreleme seçenekleri (Bugün, Bekleyen, Onaylı, vb.)

### UI/UX
- ✅ Modern ve temiz tasarım (Tailwind CSS)
- ✅ Tam mobil uyumlu (responsive)
- ✅ Smooth animasyonlar ve geçişler
- ✅ Kullanıcı dostu form validasyonları
- ✅ Modal dialogs
- ✅ Loading states

## 📁 Proje Yapısı

\`\`\`
src/
├── app/                          # Next.js App Router
│   ├── admin/                    # Admin/Çalışan paneli
│   │   └── page.tsx
│   ├── dashboard/                # Ana dashboard
│   │   └── page.tsx
│   ├── login/                    # Giriş sayfası
│   │   └── page.tsx
│   ├── reservations/             # Rezervasyon sayfaları
│   │   ├── new/                  # Yeni rezervasyon
│   │   │   └── page.tsx
│   │   └── page.tsx              # Rezervasyon listesi
│   ├── layout.tsx                # Root layout (AuthProvider)
│   ├── page.tsx                  # Ana sayfa (redirect)
│   └── globals.css
│
├── components/                   # React bileşenleri
│   ├── calendar/                 # Takvim bileşenleri
│   │   ├── Calendar.tsx          # Ana takvim
│   │   └── TimeSlotPicker.tsx    # Saat seçici
│   ├── layout/                   # Layout bileşenleri
│   │   ├── DashboardLayout.tsx
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── reservations/             # Rezervasyon bileşenleri
│   │   ├── ReservationCard.tsx
│   │   └── ReservationForm.tsx
│   └── ui/                       # UI bileşenleri
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── Loading.tsx
│       └── Modal.tsx
│
├── context/                      # React Context
│   └── AuthContext.tsx           # Authentication context
│
├── lib/                          # Utility fonksiyonlar
│   ├── mockData.ts               # Mock veriler
│   └── utils.ts                  # Yardımcı fonksiyonlar
│
└── types/                        # TypeScript tipleri
    └── index.ts                  # Tüm tipler
\`\`\`

## 🎯 Mock Kullanıcılar

Sisteme giriş yapmak için aşağıdaki demo hesapları kullanabilirsiniz:

### Admin
- **E-posta**: admin@karasu.com
- **İsim**: Ahmet Yılmaz
- **Yetki**: Tüm rezervasyonları görüntüleme ve yönetme

### Çalışan
- **E-posta**: calisan@karasu.com
- **İsim**: Ayşe Demir
- **Yetki**: Rezervasyonları görüntüleme ve yönetme

### Müşteri 1
- **E-posta**: musteri@example.com
- **İsim**: Mehmet Kaya
- **Yetki**: Kendi rezervasyonlarını yönetme

### Müşteri 2
- **E-posta**: musteri2@example.com
- **İsim**: Fatma Şahin
- **Yetki**: Kendi rezervasyonlarını yönetme

> **Not**: Şifre kontrolü yapılmamaktadır. Sadece e-posta adresi ile giriş yapabilirsiniz.

## 🛠️ Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18+
- npm veya yarn

### Adımlar

1. **Bağımlılıkları yükleyin**:
\`\`\`bash
npm install
\`\`\`

2. **Development sunucusunu başlatın**:
\`\`\`bash
npm run dev
\`\`\`

3. **Tarayıcıda açın**:
\`\`\`
http://localhost:3000
\`\`\`

## 📋 Kullanım Senaryoları

### Müşteri Akışı
1. Login sayfasından giriş yap
2. Dashboard'da genel bakış gör
3. "Yeni Rezervasyon" butonuna tıkla
4. Takvimden tarih seç
5. Müsait saat slotlarından birini seç
6. Form bilgilerini doldur
7. Rezervasyonu oluştur
8. Onay mesajı al

### Admin/Çalışan Akışı
1. Login sayfasından giriş yap
2. Yönetim paneline git
3. Tüm rezervasyonları görüntüle
4. Filtreleme yap (Bugün, Bekleyen, vb.)
5. Rezervasyon detaylarını görüntüle
6. Rezervasyon durumunu güncelle

## 🔧 Backend Entegrasyonu İçin Hazırlık

Proje şu anda mock data ile çalışıyor, ancak backend entegrasyonu için hazır:

### 1. Authentication
\`src/context/AuthContext.tsx\` dosyasında:
- \`login\` fonksiyonunu API çağrısı ile değiştirin
- JWT token yönetimi ekleyin
- Refresh token mekanizması ekleyin

### 2. Rezervasyonlar
\`src/lib/mockData.ts\` yerine API servisleri oluşturun:
- \`GET /api/reservations\` - Rezervasyon listesi
- \`POST /api/reservations\` - Yeni rezervasyon
- \`PUT /api/reservations/:id\` - Rezervasyon güncelleme
- \`DELETE /api/reservations/:id\` - Rezervasyon silme

### 3. Veritabanı Şeması
\`src/types/index.ts\` dosyasındaki tipler database şeması için referans olarak kullanılabilir.

**Önerilen Tablolar**:
- \`users\` - Kullanıcı bilgileri
- \`reservations\` - Rezervasyon kayıtları
- \`time_slots\` - Zaman slotları (opsiyonel)

### 4. E-posta Bildirimleri
Entegrasyon noktaları:
- Rezervasyon oluşturulduğunda
- Rezervasyon onaylandığında
- Rezervasyon iptal edildiğinde
- Hatırlatma e-postaları (1 gün önce)

## 🎨 Özelleştirme

### Renkler
\`src/app/globals.css\` dosyasında Tailwind renklerini özelleştirebilirsiniz.

### Logo
\`src/components/layout/Navbar.tsx\` dosyasında "Karasu" yazısını değiştirin veya logo ekleyin.

### Çalışma Saatleri
\`src/lib/mockData.ts\` dosyasındaki \`generateTimeSlots\` fonksiyonunda:
\`\`\`typescript
const startHour = 9;  // Başlangıç saati
const endHour = 18;   // Bitiş saati
\`\`\`

### Slot Süresi
Şu anda her slot 1 saat. Bunu \`generateTimeSlots\` fonksiyonunda değiştirebilirsiniz.

## 🚀 Vercel Deploy

1. GitHub'a push yapın
2. Vercel'e import edin
3. Environment variables ekleyin (backend bağlandığında)
4. Deploy edin

## 📱 Mobil Uyumluluk

Tüm sayfalar mobil uyumlu tasarlanmıştır:
- Responsive grid layout
- Mobile-first yaklaşım
- Touch-friendly butonlar
- Hamburger menü (mobilde)

## 🔒 Güvenlik Notları

**Önemli**: Bu proje şu anda frontend demo amaçlıdır. Production'a almadan önce:

- [ ] Backend API entegrasyonu yapın
- [ ] JWT authentication ekleyin
- [ ] HTTPS kullanın
- [ ] Rate limiting ekleyin
- [ ] Input validation yapın
- [ ] CSRF koruması ekleyin
- [ ] XSS koruması ekleyin

## 📝 Lisans

Bu proje Karasu Sosyal Medya Ajansı için özel olarak geliştirilmiştir.

## 🤝 Katkıda Bulunma

Backend entegrasyonu için gerekli tüm yapı hazır. İletişim için: [iletişim bilgileriniz]

---

**Geliştirici Notları**:
- TypeScript strict mode aktif
- ESLint kuralları uygulanıyor
- Next.js 15 App Router kullanılıyor
- React 19 kullanılıyor
- Tailwind CSS 4 kullanılıyor

