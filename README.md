# Konak.com · Web Programlama dönem projesi

**Referans** — Booking.com'un Türkçe konaklama bölümü. Bu bölüm, arama ve filtreleme ile başlayan bir alışverişin oda seçimi, rezervasyon ve hesap geçmişine kadar izlenebilmesi için seçildi. Marka, tesisler ve içerik örnektir. Bu uygulama Booking.com'a ait değildir. Yerel eğitim ortamı için hazırlanmıştır.

## İlk çalıştırma

Node.js 22.14+ veya 24 LTS ve npm kullanın. Terminalde bu README ile aynı klasöre geçin. 3000 ve 3001 portları boş olmalı. İlk kurulum için internet gerekir.

```sh
npm ci
npm run demo
```

Tarayıcıda [localhost:3000](http://localhost:3000) adresini açın. İlk derlemeyi bekleyin. Sonraki açılışlarda dosyaları değiştirmediyseniz `npm start` yeterlidir. Durdurmak için Ctrl+C kullanın. `npm install` da kullanılabilir.

Ana sayfada İstanbul'u ve iki farklı tarih seçin. Ara → Yer durumuna bak → Sepete ekle → Sepete git → Rezervasyona devam et → Demo hesabıyla devam et. Örnek adresi seçip teslimatı onaylayın. Ödeme ekranında koşulları işaretleyip rezervasyonu tamamlayın. Sonucu Hesabım → Rezervasyonlarım bölümünde inceleyin.

**Deneme hesabı** — `demo@konak.test` / `Konak123!`. Örnek sipariş K10001 ve bir adres ilk girişte oluşturulur. Demo ve emülatör içindir. Gerçek bilgi girmeyin.

## Çalışma modları

| Mod | Nasıl çalışır? |
| --- | --- |
| demo | Varsayılan. Yerel tarayıcı verisi, çevrimdışı örnek hesap ve simüle edilen parola sıfırlama. Başka tarayıcıyla paylaşılmaz. |
| emulator | Kimlik ve veri işlemleri Firebase istemci SDK'sıyla yerel Authentication ve Firestore emülatörlerine gider. Proje kimliği demo-konak. |
| firebase | Kişisel Firebase projesine bağlanır. Web yapılandırması ve önceden kurulmuş kurallar gerekir. |

### Firebase emülatörlerini çalıştırmak

Önce demo sunucusunu kapatın. Java 21 ve Node.js kurulu olmalı. Proje dizininde bir terminalde `npm run emulators` çalıştırın. Firebase CLI ilk seferde gerekli dosyaları indirir. Emülatörler hazır olduğunda ikinci terminalde `npm run dev:firebase` çalıştırın. Bu komut örnek kullanıcıyı yalnızca yerel emülatörde açar ve uygulamayı derleyip başlatır. Ardından yukarıdaki akışı tekrarlayın.

- Authentication 9099 ve Firestore 8080 portundadır. Emülatör kapatılınca geçici veriler silinir.
- Emülatör çalışırken `npm run test:rules` iki geçici kullanıcıyla altı koleksiyonda sahip, başka hesap ve anonim erişim denetimlerini çalıştırır.
### Firebase ile kayıt ve oturum açma

Kayıt, giriş ve sepet verilerinin saklanması gerçek bir Firebase projesinde kontrol edildi. Teslim edilen kaynak kod kişisel Firebase ayarlarını içermez. `.env` olmadan uygulama yerel demo modunda başlar.

1. Firebase konsolunda kendi web uygulamanızı seçin. Authentication bölümünde Email/Password yöntemini etkinleştirin ve varsayılan Firestore veritabanını oluşturun.
2. Bu proje için ayrılmış veritabanında `firestore.rules` dosyasındaki erişim kurallarını yayımlayın.
3. Proje kökünde `.env.example` dosyasının bir kopyasını `.env` adıyla kaydedin. Mevcut bir `.env` dosyanız varsa önce içeriğini kontrol edin.
4. `NUXT_PUBLIC_AUTH_MODE=firebase` ayarını yapın. Web uygulamasındaki Config değerlerini aşağıdaki tabloya göre aktarın.

| Firebase Web Config | .env değişkeni |
| --- | --- |
| apiKey | NUXT_PUBLIC_FIREBASE_API_KEY |
| projectId | NUXT_PUBLIC_FIREBASE_PROJECT_ID |
| authDomain | NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN |
| appId | NUXT_PUBLIC_FIREBASE_APP_ID |

5. Sunucuyu durdurup `npm run demo` komutunu çalıştırın. Bu komut uygulamayı derler ve başlatır. Oturum modunu `NUXT_PUBLIC_AUTH_MODE` belirler.
6. **Kaydol** ile bir test hesabı açın. Bir tesisi sepete ekleyin. Çıkış yapıp aynı hesapla yeniden giriş yapın. Authentication listesindeki kullanıcıyı ve Firestore'daki `carts` belgesini kontrol edin.

Kayıt sırasında profil verilerine erişim reddedilirse önce Authentication listesini kontrol edin. Hesap oluşturulduysa kuralları düzelttikten sonra aynı hesapla giriş yapın. Yönetici anahtarını istemciye koymayın. `.env` dosyasını Git deposuna veya teslim arşivine eklemeyin.

## Projeyi geliştirmek

| Komut | İşlev |
| --- | --- |
| npm run dev | Express ve Nuxt geliştirme sunucularını birlikte açar. Yerel soket kısıtı olan ortamlarda npm run demo kullanın. |
| npm run api | Yalnız Express sunucusunu çalıştırır. |
| npm run typecheck | Nuxt bileşenlerini ve Express sunucusunu strict modda denetler. |
| npm test | Vitest ve Supertest ile HTTP, katalog, tarih ve oda seçimi testlerini çalıştırır. |
| npm run build | Karma SSR, statik ve CSR çıktısı üretir. Katalog gerekirse derleme sırasında geçici olarak başlatılır. |
| npm run generate | Statik çıktı üretir. Dinamik sunucunun yerine geçmez. Sonrasında tam uygulama için npm run demo kullanın. |
| node scripts/seed.mjs | Örnek katalog JSON dosyalarını yeniden üretir. Mevcut katalog değişikliklerinin üzerine yazar. |

## Yapı ve kararlar

- **components** — 15 atom yalnızca tek bir temel görsel iş yapar. 12 molekül girdisini props/model ile alır ve olay üretir. 18 organizma bağımsız bölümlerdir. Örneğin UiInput → FormField → AddressForm → OverlayHost.
- **layouts** — default, account, checkout ve auth sayfa iskeletleridir. **pages** altında 30 ayrı rota dosyası vardır. Genel hata ve 404 için error.vue ortaktır.
- **stores** — auth, cart, favorites, catalog ve ui. Pinia yerel ve reaktif durumdur. Sunucudan gelen tesisler katalog store'unda kullanılabilir. Oturum ve kişisel belgelerin kalıcı kopyası seçilen veri katmanındadır.
- **composables** — useCatalog, useListing, useMoney, useMeta, useSave, useDebounce, useValidation. **utils** içinde tarih, fiyat, menü ve örnek veri yardımcıları bulunur. **types** ortak veri sözleşmeleridir.
- **middleware** — auth oturumsuz kullanıcıyı girişe yollar. guest açık oturumla giriş ve kayıt ekranını engeller. cart boş sepeti ve atlanan adres adımını denetler.
- **plugins/session.client.ts** — yalnızca tarayıcıda çalışır. Girişte misafir sepeti ve favorileri hesapla birleştirir. users, carts, favorites, addresses, orders ve reviews belgelerinin anahtarı UID'dir. Yazılar sıralı bir toplu işlemle saklanır. Oturum açılışında okunur, canlı çoklu cihaz eşitlemesi yoktur.
- **server-api** — Express 5, CORS ve yerel JSON. **public/img** yerel fotoğraflar. Kaynak adresleri SOURCES.txt içindedir. **tests** örnek regresyon testleridir.

## Rotalar ve render stratejisi

| Mod | Sayfalar | Neden |
| --- | --- | --- |
| SSR · 10 | /, /ara, /otel/[id], /tur/[slug], /marka/[slug], /sehir/[slug], /firsatlar, /firsatlar/[slug], /seyahat/[slug], /tesis-ekle | İlk HTML ile arama motoruna açık başlık ve sayfa içeriği sunulur. Katalog değişiklikleri yeni isteklerle yansır. |
| SSG · 6 | /hakkimizda, /yardim, /iletisim, /gizlilik, /iptal, /kosullar | Sık değişmeyen metinler derleme sırasında oluşturulur. |
| CSR · 14 | /giris, /kayit, /sifre, /sepet, /odeme/adres, /odeme/teslim, /odeme/odeme, /onay/[id], /hesap, /hesap/adresler, /hesap/favoriler, /hesap/yorumlar, /hesap/rezervasyonlar, /hesap/rezervasyonlar/[id] | Tarayıcı oturumuna ve kişisel verilere bağlıdır. |

## Katalog API'si

Temel adres [localhost:3001](http://localhost:3001/health). 144 tesis, 12 tesis türü, 12 destinasyon ve 10 zincir vardır. 15 GET ucu bulunur.

| Uçlar | Çıktı |
| --- | --- |
| /health, /home | Servis durumu ve ana sayfa özeti |
| /cities, /types, /brands, /campaigns, /facilities, /banners | Destinasyonlar, kategoriler, markalar, fırsatlar, olanaklar ve bağlantılar |
| /suggest?q=ist | Yazarken konum önerileri |
| /products, /offers, /cities/:slug/products | items, total, page ve pages alanlarıyla sayfalı sonuç |
| /products/:id, /products/:id/related, /products/:id/reviews | Tesis, aynı şehirde alternatifler ve örnek yorumlar |

[Örnek arama](http://localhost:3001/products?q=istanbul&sort=low&page=1&limit=3). Liste parametreleri q, city, type, brand, deal, max, stars, score, amenities, sort, page ve limit. Birden fazla olanak dik çizgiyle ayrılır. Sıralama low, high, score veya near olabilir. Bulunmayan kayıt 404 ve message alanıyla döner.

## Bilinen sınırlar

Bu çalışma konaklama alışverişini kapsar. Booking.com'un bütün alt hizmetleri, uluslararası sürümleri ve kişiselleştirme deneyleri birebir çoğaltılmadı. Uçuş, araç, tur, paket ve taksi sayfaları örnek teklif gösterir. Tesis ekleme yalnızca taslak önizlemesidir. Harita, gerçek stok, gerçek ödeme, e-posta teslimatı ve canlı döviz kuru yoktur. Fiyat gecelik oda tutarı × gece × oda sayısıdır. Kişi seçimi kapasite veya stok sorgulamaz. Elektronik belge ve isteğe bağlı araç, fiziksel teslimat adımının turizm karşılığıdır. Test kartı ödeme kabulünü ve reddini simüle eder.

Kullanıcıya özel yorumlar diğer kullanıcılara açılmaz. Örnek yorumlar katalogdan gelir. Türkçe tek dil desteklenir. Fotoğraflar gerçek tesisi temsil etmez. Demo oturumu yalnızca yerel eğitim içindir. Projeyi halka açık sunucuya koymayın.
