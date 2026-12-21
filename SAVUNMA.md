# Web Programlama · Uygulamalı anlatım

## Bir aramayı kodda izle

1. components/organisms/SearchBar.vue içinde kullanıcı İstanbul'u seçer. Tarihler, yetişkin ve oda sayısı Pinia katalog store'undaki trip nesnesindedir. Ara düğmesi bu değerleri URL sorgusuna ekler.
2. pages/ara.vue, useListing('search') çağırır. Bu bileşen mantığı kategori ve marka rotalarında da kullanılır. Sorgu değişiklikleri useDebounce üzerinden gecikmeli izlenir.
3. composables/useListing.ts içindeki useAsyncData ilk istekte sunucuda çalışabilir. useCatalog içindeki get, Express'in /products ucuna ulaşır.
4. server-api/catalog.ts Türkçe karakterleri karşılaştırmaya hazırlar. Sonuçları filtreler, sıralar ve istenen sayfayı döndürür. Önce sayfalama yapılsaydı en ucuz tesis yalnızca o sayfa içinde aranırdı.
5. ListingView yanıt durumunu DataState ile, sonuçları HotelCard ile gösterir. Tesis kimliği Nuxt'ın /otel/[id] rotasına gider.

## Pinia, Express ve Firebase neden çakışmaz?

Pinia, o anda ekranda kullanılan verilere erişim sağlar. Örneğin favori düğmesine basılınca kalp rengi hemen değişir. Express, herkesin görebildiği tesisleri sunucuda filtreler. Firebase Authentication kullanıcıyı doğrular. Firestore bir sonraki girişte okunacak favori listesini saklar. Tarayıcıda sayfayı gizlemek veri güvenliği sağlamaz. Bu nedenle Firestore ayrıca belge kimliğiyle oturumun UID değerini karşılaştırır.

## Bir fiyatı elle doğrula

Gecelik fiyat 2.103 TL, Deluxe farkı 650 TL, konaklama üç gece ve oda sayısı iki olsun. Konaklama tutarı (2.103 + 650) × 3 × 2 = 16.518 TL. Özel transfer seçilince toplam 17.368 TL olur. RoomBooking içindeki rate, utils/trip.ts içindeki lineTotal ve stores/cart.ts içindeki total hesaplarını sırayla inceleyin.

## Küçük değişiklik alıştırmaları

- Bir sayfada sekiz tesis göstermek için server-api/catalog.ts içinde varsayılan limit değerini 8 yapın. Sayfalama testindeki son eleman seçimini de yeni limite uyarlayın.
- Transfer ücretini değiştirirken stores/cart.ts, PriceSummary.vue ve pages/odeme/teslim.vue içindeki değerin tutarlı olmasına dikkat edin. İyileştirme olarak ücreti tek bir sabite taşıyın.
- Yeni bir filtre eklerken önce API sorgusunu, sonra useListing içindeki durumu ve temizleme işlevini, son olarak ListingView içindeki alanı güncelleyin.
- İki farklı hesapla giriş yapın. Favoriler ve siparişler birbirine karışmamalı. Emülatör açıkken npm run test:rules ile tarayıcı arayüzünü kullanmadan da kontrol edin.
