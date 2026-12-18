# Kültürlen

Türk ve dünya kültürünü oyunlarla öğreten, kurulum gerektirmeyen bir web sitesi. Saf HTML, CSS ve JavaScript; derleme adımı yok.

Canlı adres: https://kulturlen.github.io

Görünüm: lacivert, krem ve altın renklerde klasik bir tasarım. Logo, `js/art.js` içindeki `seal()` ile çizilen yuvarlak amblemdir (sütun, defne dalları, cami silueti, doğan güneş).

## Oyunlar

- **Bilgi yarışması**: 600'ü aşkın soru (kategori başına yaklaşık 100), 6 kategori (tarih, coğrafya, edebiyat, sanat ve müzik, bilim, mutfak ve gelenek) ya da karışık. Soru başına 20 saniye, hız bonusu, "yarı yarıya" ve "pas" jokerleri.
- **Eşleştir**: eser ve yazar, ülke ve başkent, şehir ve lezzet, tablo ve ressam, yapı ve şehir.
- **Hangi yıl?**: olayın yılını kaydırıcıyla tahmin et, zaman çizelgesinde farkı gör.
- **Atasözünü tamamla**: eksik kelimeyi bul.
- **Kim bu?**: ipuçları birer birer açılır, erken bilen çok puan alır.
- **Hızlı tur**: 30 saniyede doğru mu yanlış mı (klavyeden D/Y ya da ok tuşları).
- **Günün kültür turu**: herkese aynı 5 soru, tarihe göre seçilir; günlük seri tutulur.
- **Profil**: ad ve avatar, XP ve seviyeler (Meraklı'dan Yaşayan ansiklopedi'ye), doğru oranı, kategori başarısı, son 4 hafta takvimi, 8 rozet, en iyi skorlar ve başka cihaza taşımak için profil kodu.

İlerleme tarayıcının `localStorage`'ında saklanır; sunucu gerekmez.

## Çalıştırma

`index.html` dosyasını tarayıcıda açman yeterli. Yerel sunucu istersen:

```sh
python3 -m http.server 8000
```

## İçerik ekleme

Sorular `js/data.js` ile `js/data5.js` arasındaki dosyalarda (799 bilgi sorusu, 15 eşleştirme seti, 79 olay, 78 atasözü, 96 kişi, 139 doğru/yanlış). Oyun son görülen soruları tarayıcıda hatırlar ve önce görülmemiş olanları sorar, böylece turlar kendini tekrar etmez. Çoktan seçmeli sorularda **doğru cevap her zaman ilk seçenektir**; oyun seçenekleri kendisi karıştırır.

```js
{ k: 'tarih', q: 'Soru metni?', o: ['Doğru', 'Yanlış 1', 'Yanlış 2', 'Yanlış 3'], n: 'Cevaptan sonra gösterilen kısa bilgi.' },
```

## Yayınlama

GitHub Pages ile: depo ayarlarında **Pages → Branch: main / root** seç. (Özel depolarda Pages için ücretli GitHub planı gerekir; ücretsiz planda depoyu herkese açık yapman gerekir.)

## Dosyalar

- `index.html` – sayfa iskeleti
- `css/style.css` – koyu, geçişli renkli, cam efektli tasarım
- `stiller.html` – tasarım seçimi için hazırlanan 3 tarz önizlemesi
- `js/data.js` – sorular, setler, seviyeler, rozetler
- `js/art.js` – tüm SVG çizimler (İstanbul silüeti, çini, oyun illüstrasyonları, kupa, rozetler)
- `js/app.js` – oyunlar, ses efektleri, konfeti ve yönlendirme (`#yarisma`, `#eslestir`, `#yil`, `#atasozu`, `#kimbu`, `#hizli`, `#gunluk`, `#profil`)

Giriş jeneriği `js/intro.js` içindedir ve site her açıldığında bir kez oynar. `intro.html` ile `mbb-secenekler.html` önizleme sayfalarıdır.
