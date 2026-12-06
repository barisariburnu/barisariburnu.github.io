# Değişiklik Günlüğü

## 2026-12-06 — Kanal Yayın Yönetimi

- Ortak YouTube yükleyicisi için mevcut portföy tasarımını kullanan tanıtım ve gizlilik sayfaları eklendi.
- Google Search Console alan adı doğrulaması için ana sayfanın başlık bölümüne doğrulama etiketi eklendi.
- GitHub API geçerli profil veya depo verisi döndürmediğinde GitHub sayfasının statik derlemeyi durdurması engellendi.
- Google marka incelemesi için tanıtım ve gizlilik sayfalarında Barış Arıburnu Kanal Yayın Yönetimi adı kullanıldı.

## 2026-11-06 — KPSS content service privacy

- Updated only KPSS privacy HTML/Markdown for protected Cloudflare content delivery and Play Integrity. Existing URLs and other app pages are preserved; no question archive or server credentials are included.

## [2026-11-06]

### Eklendi

- KPSS Mini web/gizlilik dosyaları `public/kpss-mini/` altına taşındı.
  `/kpss-mini/`, `/kpss-mini/index.html`, `/kpss-mini/PRIVACY_POLICY.md`
  ve `/kpss-mini/app-ads.txt` yolları korundu. Uygulama deposu özel yapılırken
  herkese açık sayfalar bu depodan sunulacak.
- Kök `public/app-ads.txt` kaydı aynı yayıncıyı içerdiğinden değiştirilmedi.
  KUVVET, Vyntra ve diğer uygulama sayfaları korundu. Kaynak kodu, kart
  JSON'ları, editoryal incelemeler veya imzalama dosyaları bu depoya alınmadı.

### Doğrulama

- `bun install --frozen-lockfile` ve `bun run build` başarılı; mevcut 16
  Next.js sayfası ile KPSS statik dosyaları üretildi. Üç KPSS çıktısının
  kaynaklarla birebir eşliği ve diğer uygulama sayfalarının korunması
  kontrol edildi. `git diff --check` temiz; yayın sonrası HTTP doğrulanır.
## [2026-09-07]

### Eklendi

- Vyntra Player için `/projects/vyntra-app/` tanıtım/destek ve
  `/projects/vyntra-app/privacy/` gizlilik sayfaları eklendi. Mevcut yasal sayfa
  stilleri yeniden kullanıldı; KUVVET sayfaları değiştirilmedi.
- Vyntra'nın cihazdaki verileri, kaynak sağlayıcılarına doğrudan bağlantıları,
  Google reklam/rıza ve Play satın alma entegrasyonları açıklandı. Destek adresi
  kullanıcı tarafından sağlanan `support@barisariburnu.com.tr` olarak belirtildi.
- Mevcut `public/app-ads.txt` kaydının Vyntra ile aynı AdMob yayıncısını içerdiği
  doğrulandı; dosyaya yinelenen kayıt eklenmedi.

### Doğrulama

- `bun install --frozen-lockfile` ve `bun run build` başarılı; 16 statik sayfa üretildi.
- İki yeni Vyntra `index.html` çıktısı mevcut. `out/app-ads.txt`, kaynak dosyasıyla
  birebir aynı; `git diff --check` temiz.
- Yayından sonra sayfaların ve kök app-ads.txt dosyasının HTTP yanıtları kontrol edilecektir.

## [2026-08-31]

### Değiştirildi

- KUVVET gizlilik politikası ve hizmet şartları, 1.1 sürümündeki yalnızca uygun ücretsiz
  yüzeylerde gösterilen onay kontrollü Google Mobile Ads banner'ları, UMP gizlilik seçimleri,
  reklamsız Pro, isteğe bağlı yönetilen bulut ve cihazda hesaplanan gelişmiş içgörülerle uyumlu
  hale getirildi.
- Satın alma belirtecinin doğrulama hizmetinde tek yönlü sahiplik özetinin yanında kimliği
  doğrulanmış şifrelemeyle saklandığı ve hesap silmede kaldırıldığı açıklandı.
- KUVVET 1.1.0 için `52623fa` commit'inden üretilen karşılık gelen kaynak arşivi, source/AAB
  SHA-256 kayıtları ve güncel AGPL kaynak teklifi yayıma hazırlandı.

### Doğrulama

- Tüm KUVVET yasal sayfalarının statik export çıktısında üretildiği production build ile
  doğrulanacaktır.
- Kaynak arşivinin checksum'u ve statik export içindeki indirme dosyaları doğrulanacaktır.

## [2026-08-28]

### Eklendi

- GitHub Pages dağıtımı, KUVVET'in openGym tarafından kullanılan sabit medya revizyonundaki
  1.324 JPG ve 1.324 GIF'i build sırasında indirip
  `/projects/kuvvet-app/jpg/` ve `/projects/kuvvet-app/gif/` altında yayımlayacak biçimde
  genişletildi. Lisanslı ham medya Git deposunun geçmişine eklenmedi.

### Doğrulama

- Workflow, dağıtımdan önce her klasörde tam 1.324 dosya bulunduğunu ve örnek bench-press
  dosyalarının gerçek JPEG/GIF olduğunu doğrular.

## [2026-08-27]

### Eklendi

- KUVVET Google Play yayını için İngilizce gizlilik politikası, hizmet şartları,
  ödeme yardımı, hesap silme ve AGPL kaynak teklifi sayfaları eklendi.
- Yasal sayfalar için mobil uyumlu ortak stil eklendi.
- Next.js yapılandırması GitHub Pages aracının tanıdığı JavaScript biçimine geçirildi; KUVVET'in
  uygulama içi yasal bağlantılarıyla aynı olan sonu `/` ile biten URL'ler kalıcı hâle getirildi.
- Uzun KUVVET yasal sayfalarının editör alanında dikey ortalanarak üst bölümünün kırpılması
  engellendi; sayfalar artık en üstten başlıyor ve tamamı kaydırılabiliyor.

### Doğrulama

- Production statik export ile tüm yeni sayfaların üretildiği doğrulandı.

## [2026-08-11]

### Eklendi

- AdMob yayıncı doğrulaması için alan adı kökünde yayımlanacak
  `public/app-ads.txt` kaydı eklendi.
- Proje çalışma kuralları için `AGENTS.md` ve değişiklik takibi için bu günlük
  oluşturuldu.

### Doğrulama

- `bun install --frozen-lockfile` başarıyla tamamlandı.
- `bun run build` başarıyla tamamlandı; statik export 9 sayfayı üretti.
- `out/app-ads.txt` dosyasının doğru yayıncı kaydını içerdiği doğrulandı.
- Push ve GitHub Pages dağıtımı sonrasında
  `https://barisariburnu.com.tr/app-ads.txt` adresinin `200 OK`,
  `text/plain; charset=utf-8` ve doğru AdMob yayıncı kaydıyla yanıt verdiği
  doğrulandı.
