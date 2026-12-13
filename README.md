# 💳 Bütçem

**Kredi kartı borcunu, ödeme günlerini, gelirlerini ve harcamalarını tek ekranda takip eden; tamamen telefonunda çalışan, ücretsiz ve reklamsız kişisel bütçe uygulaması.**

Hesap açmak yok, sunucu yok, kimse verini görmüyor. Siteyi aç, ana ekrana ekle, kullan.

👉 **Hemen dene:** [barisansua.github.io/butcem](https://barisansua.github.io/butcem)

![Bütçem ekran görüntüleri](docs/onizleme.png)

---

## Neden?

Kredi kartı kullanan herkesin bildiği dert: hangi kartın ekstresi ne zaman kesiliyor, son ödeme günü hangisi, bu ay elime ne geçti, nereye gitti? Banka uygulamaları kendi kartını gösteriyor, bütçe uygulamaları ya paralı ya da verini kendi sunucusunda tutuyor, çoğunda da Türk kart mantığı (ekstre kesim günü → son ödeme günü) yok.

Bütçem bu yüzden yapıldı: basit, Türkçe, verin sadece sende.

## Neler yapabiliyor?

| | |
|---|---|
| 🎯 **Hedef: borçsuzluk** | Borçlarının biteceği gün, bakiyenin kalıcı olarak artıya geçtiği "düzlük" günü ve **bugün ne kadar harcayabileceğin**. Sınır, sıkışık dönemlere göre parça parça hesaplanır; altında hesaba dayalı öneriler var. |
| 🧭 **Kurulum sihirbazı** | İlk açılışta 7 adım: elindeki para, kartlar, diğer borçlar, gelirler, sabit giderler, günlük harcama tahminin. |
| ➕ **Hızlı ekleme** | Sağ alttaki + ile 3 dokunuşta harcama: tutar, kategori, nasıl ödedin. |
| 📋 **Ay karnesi** | Yemeğe ve diğer harcamalara günde ne kadar gittiğini, kendi tahmininle karşılaştırır. |
| 🏠 **Özet** | Ay ay gelir, harcama, fark ve toplam kart borcu. Önümüzdeki 30 günün ekstre kesimleri, son ödemeleri ve gelirleri, kaç gün kaldığıyla birlikte (3 gün ve altı kırmızı, 7 gün ve altı sarı). |
| 💳 **Kartlar** | Borç, limit, ekstre kesim günü, son ödeme günü. İstersen o ayki ekstre tutarını da girersin; son ödemede o rakam görünür. "Ödeme yaptım" ile borç düşer. |
| 💰 **Gelirler** | Düzenli (burs, maaş: ayın kaçında, hangi aydan hangi aya kadar) ve düzensiz (tek seferlik) gelirler ayrı ayrı. |
| 🧾 **Harcamalar** | Tarih, tutar, kategori, nakit mi hangi kart mı. Karttan yapılan harcama o kartın borcuna kendiliğinden eklenir. |
| 💾 **Yedek** | Tek dokunuşla okunabilir `.txt` yedek (iCloud Drive / Google Drive / bilgisayar), dosyadan geri yükleme, son 7 günün otomatik iç kopyası ve 14 günde bir yedek hatırlatması. |
| 🤖 **Yapay zekaya sor** | "Metni kopyala" tüm bütçeni okunur bir metne çevirir; ChatGPT'ye, Claude'a yapıştırıp "bu ay param nereye gitti?" diye sorabilirsin. |
| 🌙 **Karanlık mod** | Telefonun ayarına göre kendiliğinden açılır. |
| 📴 **İnternetsiz** | İlk açılıştan sonra internet olmadan da çalışır. |

![Karanlık mod](docs/onizleme-karanlik.png)

## Telefona / bilgisayara kurulum

Uygulama mağazası yok, sitenin kendisi uygulama oluyor:

- **iPhone / iPad (Safari):** Siteyi aç → **Paylaş** (kare içinde yukarı ok) → **Ana Ekrana Ekle**
- **Android (Chrome):** Siteyi aç → **⋮** → **Uygulamayı yükle** / **Ana ekrana ekle**
- **Windows / Mac (Chrome, Edge):** Adres çubuğundaki **yükle** ikonuna bas → kendi penceresinde açılan bir uygulama olur

> Verilerini girerken hep ana ekrandaki ikondan aç. Tarayıcı sekmesi ile ana ekran uygulaması bazı telefonlarda ayrı depolama kullanır.

## Gizlilik

- Tüm veriler **sadece senin cihazının tarayıcısında** (localStorage) durur. Hiçbir sunucuya gönderilmez.
- Site dışarıdan hiçbir kod, reklam ya da analiz aracı yüklemez.
- Bu repoda sadece uygulamanın kodu var, kimsenin verisi yok.
- **Kart numarası girmen gerekmez ve girmemelisin**; kartlara sadece isim veriyorsun.

Bunun bir bedeli var: cihazlar arası senkronizasyon yok. Telefonundaki veri bilgisayarında görünmez; taşımak için yedek dosyası ya da "Metni kopyala / Metinden yükle" kullanılır. Telefon değişirse ya da tarayıcı verileri silinirse kaybolmasın diye ara ara **Yedekle**'ye bas.

## Teknik

Tek bir `index.html` dosyası: düz HTML, CSS ve JavaScript. Framework yok, derleme yok, bağımlılık yok.

```
index.html      uygulamanın tamamı
manifest.json   ana ekran ikonu ve adı
sw.js           internetsiz çalışma (service worker)
icon-*.png      ikonlar
docs/           README görselleri
```

Kendi kopyanı yapmak için repoyu forkla ve **Settings → Pages → Branch: main** ile yayına al. Birkaç dakikada `kullaniciadin.github.io/butcem` adresinde senin olur.

---

### English

**Bütçem** ("my budget") is a tiny, private, offline-first budget tracker in Turkish: credit card statement and due dates, regular and one-off income, expenses, all stored only in your browser. No account, no server, no tracking. Plain HTML/CSS/JS in a single file, installable as a PWA on iOS, Android and desktop.

---

Ankara'dan [@barisansua](https://github.com/barisansua) tarafından, kendi kartlarını takip etmek için yapıldı. Claude yardımıyla yazıldı.
