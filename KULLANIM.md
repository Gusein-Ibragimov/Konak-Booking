# Ekran ile kod arasındaki bağlantılar

## Pinia

| Store | Ekrandaki işlev | Kod yolu |
|---|---|---|
| catalog | Arama ve odada aynı seyahat bilgileri | stores/catalog.ts → composables/useCatalog.ts → SearchBar.vue. RoomBooking.vue, useCatalogStore().trip kullanır. |
| ui | Önizleme, galeri, adres formu ve sepet çekmecesi | HotelCard.vue içindeki ui.show(p) ile stores/ui.ts içindeki show çağrılır. app.vue içindeki OverlayHost.vue, panel değişimini izler. |
| favorites | Kalp ve kaydedilen tesisler | HotelCard.vue ve pages/otel/[id].vue → composables/useSave.ts → stores/favorites.ts. pages/hesap/favoriler.vue listeyi okur. |
| cart | Oda, miktar, ara toplam ve transfer | RoomBooking.vue → stores/cart.ts → CartList.vue ve PriceSummary.vue. Hesaplamalar utils/trip.ts içindedir. |
| auth | Oturum, adres ve siparişler | middleware/auth.ts oturumu kontrol eder. pages/odeme/odeme.vue kaydı ekler. pages/hesap/rezervasyonlar/index.vue kayıtları gösterir. |

## Moleküllerin kullanıldığı yerler

Bileşenlerin tanımları components/molecules içindedir. Aşağıdaki organizma adları components/organisms dizinine aittir. Her satırda bir örnek kullanım gösterilir.

| Molekül | Kullanan bileşen veya sayfa | Ekran | Layout |
|---|---|---|---|
| CityOption | SearchBar | pages/index.vue | default |
| GuestCounter | SearchBar ve RoomBooking | pages/index.vue ve pages/otel/[id].vue | default |
| CrumbTrail | ListingView | pages/ara.vue | default |
| PagerBar | ListingView | pages/ara.vue | default |
| SaveButton | HotelCard | pages/hesap/favoriler.vue | account |
| PriceLine | HotelCard ve RoomBooking | pages/ara.vue ve pages/otel/[id].vue | default |
| RatingLine | HotelCard | pages/ara.vue | default |
| ReviewCard | pages/otel/[id].vue ve pages/hesap/yorumlar.vue | Tesis ve değerlendirmelerim | default ve account |
| CartLine | CartList ve pages/hesap/rezervasyonlar/[id].vue | Sepet ve rezervasyon ayrıntıları | default ve account |
| EmptyBox | CartList | pages/sepet.vue | default |
| FormField | AuthForm | pages/giris.vue | auth |
| RadioCard | pages/odeme/teslim.vue ve pages/odeme/odeme.vue | Teslimat ve ödeme | checkout |

## Dört sayfa düzeni

Sayfa içeriği layout içindeki slot alanına yerleşir. Örneğin GuestCounter doğrudan layouts/default.vue içine yazılmaz. Bu layout, pages/index.vue sayfasını içerir. Sayfa SearchBar üzerinden GuestCounter kullanır.

- layouts/default.vue ana sayfa, liste, tesis ve sepette başlık ile alt alanı paylaşır.
- layouts/auth.vue giriş ve kayıt formunu sade bir başlıkla gösterir.
- layouts/checkout.vue adres, teslimat ve ödeme ekranlarında CheckoutSteps gösterir.
- layouts/account.vue kişisel sayfalara AccountNav ekler.

## Örnek rezervasyon

İstanbul, ücretsiz iptal, en düşük fiyat, üç gece ve bir oda seçildiğinde ilk sonuç Riva İstanbul Bungalows olur. Deluxe oda için (1.774 + 650) × 3 = 7.272 TL tutarına 850 TL özel transfer eklenir. Sonuç 8.122 TL'dir.

Yerel demo modunda veriler tarayıcıda saklanır. Firebase veya emülatör modunda plugins/session.client.ts, Auth ve Firestore bağlantısını yönetir. Gerçek ödeme alınmaz.
