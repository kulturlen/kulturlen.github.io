// Kültürlen içerik dosyası.
// Yeni soru eklemek için ilgili diziye bir satır eklemen yeterli.
// Çoktan seçmeli sorularda doğru cevap HER ZAMAN ilk seçenektir; oyun seçenekleri karıştırır.

window.KD = {
  kategoriler: [
    { id: 'tarih', ad: 'Tarih', renk: '#9b2c3a' },
    { id: 'cografya', ad: 'Coğrafya', renk: '#1f6b6f' },
    { id: 'edebiyat', ad: 'Edebiyat', renk: '#5b4a8b' },
    { id: 'sanat', ad: 'Sanat ve müzik', renk: '#9a7224' },
    { id: 'bilim', ad: 'Bilim', renk: '#2f5f98' },
    { id: 'gelenek', ad: 'Mutfak ve gelenek', renk: '#a04d2a' }
  ],

  // k: kategori, q: soru, o: seçenekler (ilki doğru), n: kısa bilgi notu
  sorular: [
    { k: 'tarih', q: 'İstanbul hangi yıl fethedildi?', o: ['1453', '1071', '1299', '1517'], n: 'Fatih Sultan Mehmet, 29 Mayıs 1453\'te şehri aldı.' },
    { k: 'tarih', q: 'Türkiye Büyük Millet Meclisi hangi tarihte açıldı?', o: ['23 Nisan 1920', '29 Ekim 1923', '19 Mayıs 1919', '30 Ağustos 1922'], n: 'Bu yüzden 23 Nisan Ulusal Egemenlik ve Çocuk Bayramı\'dır.' },
    { k: 'tarih', q: '1071 Malazgirt Savaşı\'nı kazanan Selçuklu sultanı kimdir?', o: ['Alp Arslan', 'Melikşah', 'Tuğrul Bey', 'Kılıç Arslan'], n: 'Zafer, Anadolu\'nun kapılarını Türklere açtı.' },
    { k: 'tarih', q: 'Fransız İhtilali hangi yıl başladı?', o: ['1789', '1689', '1815', '1848'], n: 'Bastille Hapishanesi\'nin basılması 14 Temmuz 1789\'dadır.' },
    { k: 'tarih', q: 'Berlin Duvarı hangi yıl yıkıldı?', o: ['1989', '1961', '1991', '1975'], n: 'Duvar 1961\'de örülmüş, 9 Kasım 1989\'da açılmıştı.' },
    { k: 'tarih', q: 'Gize\'deki en büyük piramit hangi firavun adına yapıldı?', o: ['Keops (Khufu)', 'Tutankamon', 'II. Ramses', 'Kleopatra'], n: 'Büyük Piramit, Antik Dünyanın Yedi Harikası\'ndan ayakta kalan tek yapıdır.' },
    { k: 'tarih', q: 'Harf Devrimi ile Latin alfabesine hangi yıl geçildi?', o: ['1928', '1923', '1934', '1938'], n: 'Yeni Türk harfleri 1 Kasım 1928\'de kabul edildi.' },
    { k: 'tarih', q: 'Dünyanın bilinen en eski tapınak alanlarından Göbeklitepe hangi ildedir?', o: ['Şanlıurfa', 'Mardin', 'Konya', 'Çorum'], n: 'Yaklaşık 11.000 yıllık geçmişi vardır, UNESCO Dünya Mirası\'dır.' },

    { k: 'cografya', q: 'Türkiye\'nin en yüksek dağı hangisidir?', o: ['Ağrı Dağı', 'Erciyes', 'Süphan Dağı', 'Uludağ'], n: 'Ağrı Dağı yaklaşık 5.137 metredir.' },
    { k: 'cografya', q: 'Türkiye\'nin yüzölçümü en büyük gölü hangisidir?', o: ['Van Gölü', 'Tuz Gölü', 'Beyşehir Gölü', 'Eğirdir Gölü'], n: 'Van Gölü sodalı bir göldür, inci kefali burada yaşar.' },
    { k: 'cografya', q: 'Avustralya\'nın başkenti neresidir?', o: ['Kanberra', 'Sidney', 'Melbourne', 'Perth'], n: 'Kanberra, Sidney ile Melbourne arasındaki rekabete çözüm olarak kuruldu.' },
    { k: 'cografya', q: 'Göreme Milli Parkı ve peribacaları hangi ildedir?', o: ['Nevşehir', 'Kayseri', 'Aksaray', 'Niğde'], n: 'Kapadokya bölgesi birkaç ile yayılır, Göreme Nevşehir\'dedir.' },
    { k: 'cografya', q: 'Pamukkale travertenleri hangi ildedir?', o: ['Denizli', 'Antalya', 'Muğla', 'Burdur'], n: 'Antik Hierapolis kenti travertenlerin hemen üstündedir.' },
    { k: 'cografya', q: 'Dünyanın en kalabalık kıtası hangisidir?', o: ['Asya', 'Afrika', 'Avrupa', 'Güney Amerika'], n: 'Dünya nüfusunun yarısından fazlası Asya\'da yaşar.' },
    { k: 'cografya', q: 'Kazakistan\'ın başkenti neresidir?', o: ['Astana', 'Almatı', 'Taşkent', 'Bişkek'], n: 'Başkent 1997\'de Almatı\'dan Astana\'ya taşındı.' },
    { k: 'cografya', q: 'Türkiye\'de çay en çok hangi ilde yetişir?', o: ['Rize', 'Ordu', 'Artvin', 'Giresun'], n: 'Rize\'nin yağışlı iklimi çay tarımına çok uygundur.' },

    { k: 'edebiyat', q: '"Çalıkuşu" romanının yazarı kimdir?', o: ['Reşat Nuri Güntekin', 'Halide Edib Adıvar', 'Yakup Kadri', 'Peyami Safa'], n: 'Roman, öğretmen Feride\'nin Anadolu\'daki hayatını anlatır.' },
    { k: 'edebiyat', q: '"İnce Memed" kimin romanıdır?', o: ['Yaşar Kemal', 'Orhan Kemal', 'Kemal Tahir', 'Sait Faik'], n: 'Çukurova\'da geçen roman dörtlemedir.' },
    { k: 'edebiyat', q: 'Nobel Edebiyat Ödülü\'nü alan ilk Türk yazar kimdir?', o: ['Orhan Pamuk', 'Elif Şafak', 'Nazım Hikmet', 'Yaşar Kemal'], n: 'Orhan Pamuk ödülü 2006\'da aldı.' },
    { k: 'edebiyat', q: 'İstiklal Marşı\'nın şairi kimdir?', o: ['Mehmet Akif Ersoy', 'Namık Kemal', 'Tevfik Fikret', 'Ziya Gökalp'], n: 'Marş, 12 Mart 1921\'de TBMM\'de kabul edildi.' },
    { k: 'edebiyat', q: '"Don Kişot"un yazarı kimdir?', o: ['Miguel de Cervantes', 'Dante', 'Goethe', 'Victor Hugo'], n: 'Genellikle ilk modern roman olarak anılır.' },
    { k: 'edebiyat', q: '"Suç ve Ceza" romanı hangi yazara aittir?', o: ['Dostoyevski', 'Tolstoy', 'Çehov', 'Puşkin'], n: 'Raskolnikov\'un vicdan hesaplaşmasını anlatır.' },
    { k: 'edebiyat', q: 'Oğuz Türklerinin destansı hikâyelerini anlatan eser hangisidir?', o: ['Dede Korkut Hikâyeleri', 'Kutadgu Bilig', 'Divan-ı Lügati\'t Türk', 'Mesnevi'], n: 'On iki hikâyeden oluşur, Basat ile Tepegöz en bilinenidir.' },
    { k: 'edebiyat', q: '"Kürk Mantolu Madonna" kimin eseridir?', o: ['Sabahattin Ali', 'Ahmet Hamdi Tanpınar', 'Oğuz Atay', 'Attilâ İlhan'], n: 'Roman Raif Efendi ile Maria Puder\'in hikâyesidir.' },

    { k: 'sanat', q: 'Süleymaniye Camii\'nin mimarı kimdir?', o: ['Mimar Sinan', 'Mimar Kasım', 'Sedefkâr Mehmed Ağa', 'Mimar Hayreddin'], n: 'Sinan, Edirne\'deki Selimiye\'yi ustalık eseri sayar.' },
    { k: 'sanat', q: '"Kaplumbağa Terbiyecisi" tablosunun ressamı kimdir?', o: ['Osman Hamdi Bey', 'Şeker Ahmed Paşa', 'İbrahim Çallı', 'Fikret Mualla'], n: 'Osman Hamdi Bey aynı zamanda İstanbul Arkeoloji Müzeleri\'nin kurucusudur.' },
    { k: 'sanat', q: 'Mona Lisa tablosu kime aittir?', o: ['Leonardo da Vinci', 'Michelangelo', 'Raffaello', 'Rembrandt'], n: 'Tablo Paris\'teki Louvre Müzesi\'ndedir.' },
    { k: 'sanat', q: '"Yunus Emre Oratoryosu"nun bestecisi kimdir?', o: ['Ahmed Adnan Saygun', 'Cemal Reşit Rey', 'Ulvi Cemal Erkin', 'Necil Kazım Akses'], n: 'Saygun, Türk Beşleri olarak bilinen bestecilerdendir.' },
    { k: 'sanat', q: 'Bağlama hangi tür çalgıdır?', o: ['Telli', 'Nefesli', 'Vurmalı', 'Klavyeli'], n: 'Bağlama mızrap ya da tezene ile çalınır.' },
    { k: 'sanat', q: '"Ay Işığı Sonatı" hangi bestecinin eseridir?', o: ['Beethoven', 'Mozart', 'Chopin', 'Bach'], n: 'Eserin asıl adı 14 Numaralı Piyano Sonatı\'dır.' },
    { k: 'sanat', q: 'Suyun üstüne boyalarla desen yapılan geleneksel sanat hangisidir?', o: ['Ebru', 'Hat', 'Tezhip', 'Minyatür'], n: 'Ebru 2014\'te UNESCO listesine girdi.' },
    { k: 'sanat', q: '"Yıldızlı Gece" tablosu kime aittir?', o: ['Vincent van Gogh', 'Claude Monet', 'Paul Cézanne', 'Edvard Munch'], n: 'Van Gogh tabloyu 1889\'da Saint-Rémy\'de yaptı.' },

    { k: 'bilim', q: 'Suyun kimyasal formülü nedir?', o: ['H₂O', 'CO₂', 'O₂', 'NaCl'], n: 'İki hidrojen ve bir oksijen atomundan oluşur.' },
    { k: 'bilim', q: 'Galata Kulesi\'nden Üsküdar\'a uçtuğu anlatılan Osmanlı bilgini kimdir?', o: ['Hezarfen Ahmed Çelebi', 'Lagari Hasan Çelebi', 'Takiyüddin', 'Katip Çelebi'], n: 'Olay Evliya Çelebi\'nin Seyahatname\'sinde geçer.' },
    { k: 'bilim', q: 'Penisilini kim keşfetti?', o: ['Alexander Fleming', 'Louis Pasteur', 'Robert Koch', 'Marie Curie'], n: 'Fleming bu keşfi 1928\'de tesadüfen yaptı.' },
    { k: 'bilim', q: 'Güneş Sistemi\'nin en büyük gezegeni hangisidir?', o: ['Jüpiter', 'Satürn', 'Neptün', 'Dünya'], n: 'Jüpiter diğer tüm gezegenlerin toplamından daha büyük kütleye sahiptir.' },
    { k: 'bilim', q: 'Cahit Arf hangi alanda çalışmıştır?', o: ['Matematik', 'Kimya', 'Tıp', 'Astronomi'], n: 'Arf değişmezi onun adını taşır; portresi 10 TL banknotunda yer aldı.' },
    { k: 'bilim', q: 'Aziz Sancar 2015 Nobel Kimya Ödülü\'nü hangi çalışmasıyla aldı?', o: ['DNA onarımı', 'Kanser aşısı', 'Nanoteknoloji', 'Kuantum kimyası'], n: 'Hücrelerin hasarlı DNA\'yı nasıl onardığını gösterdi.' },
    { k: 'bilim', q: 'Işığın boşluktaki hızı yaklaşık kaç km/s\'dir?', o: ['300.000', '30.000', '3.000.000', '150.000'], n: 'Güneş ışığı Dünya\'ya yaklaşık 8 dakikada ulaşır.' },
    { k: 'bilim', q: 'Ahtapotun kaç kalbi vardır?', o: ['3', '1', '2', '8'], n: 'İki kalp solungaçlara, biri vücuda kan pompalar.' },

    { k: 'gelenek', q: 'Gaziantep özellikle hangi tatlısıyla ünlüdür?', o: ['Baklava', 'Künefe', 'Kazandibi', 'Revani'], n: 'Antep baklavası coğrafi işaretli ilk Türk ürünlerinden biridir.' },
    { k: 'gelenek', q: 'Baharın gelişi olarak kutlanan Hıdırellez hangi gün kutlanır?', o: ['6 Mayıs', '21 Mart', '1 Mayıs', '23 Nisan'], n: '5 Mayıs\'ı 6 Mayıs\'a bağlayan gece dilekler dilenir.' },
    { k: 'gelenek', q: 'Nasreddin Hoca\'nın türbesi hangi ilçededir?', o: ['Akşehir', 'Sivrihisar', 'Bolvadin', 'Beypazarı'], n: 'Akşehir\'de her yıl Nasreddin Hoca Şenliği yapılır.' },
    { k: 'gelenek', q: 'Karagöz gölge oyununda Karagöz\'ün atışan arkadaşı kimdir?', o: ['Hacivat', 'Tuzsuz Deli Bekir', 'Kavuklu', 'Pişekâr'], n: 'Karagöz 2009\'da UNESCO listesine alındı.' },
    { k: 'gelenek', q: 'Sushi hangi ülkenin mutfağına aittir?', o: ['Japonya', 'Çin', 'Kore', 'Tayland'], n: 'Sirkeli pirinç sushi\'nin temelidir.' },
    { k: 'gelenek', q: 'Paella hangi ülkenin yemeğidir?', o: ['İspanya', 'İtalya', 'Portekiz', 'Meksika'], n: 'Valensiya bölgesinden çıkmıştır.' },
    { k: 'gelenek', q: 'Türk kahvesi UNESCO Somut Olmayan Kültürel Miras listesine hangi yıl girdi?', o: ['2013', '2003', '2009', '2019'], n: '"Bir fincan kahvenin kırk yıl hatırı vardır" sözü meşhurdur.' },
    { k: 'gelenek', q: 'Yağlı güreşin yüzyıllardır düzenlendiği ünlü er meydanı hangisidir?', o: ['Kırkpınar', 'Elmalı', 'Kurtdereli', 'Dereköy'], n: 'Kırkpınar Edirne\'de düzenlenir; başpehlivana altın kemer verilir.' }
  ],

  // Eşleştirme setleri: her turda bir setten 5 çift seçilir.
  eslestir: [
    { ad: 'Eser ve yazarı', sol: 'Eser', sag: 'Yazar', ciftler: [
      ['Çalıkuşu', 'Reşat Nuri Güntekin'], ['Kürk Mantolu Madonna', 'Sabahattin Ali'],
      ['Saatleri Ayarlama Enstitüsü', 'Ahmet Hamdi Tanpınar'], ['Tutunamayanlar', 'Oğuz Atay'],
      ['Sefiller', 'Victor Hugo'], ['Hamlet', 'William Shakespeare'],
      ['Savaş ve Barış', 'Lev Tolstoy'], ['Küçük Prens', 'Antoine de Saint-Exupéry'],
      ['İnce Memed', 'Yaşar Kemal'], ['Benim Adım Kırmızı', 'Orhan Pamuk']
    ] },
    { ad: 'Ülke ve başkenti', sol: 'Ülke', sag: 'Başkent', ciftler: [
      ['Kanada', 'Ottawa'], ['Brezilya', 'Brasília'], ['Japonya', 'Tokyo'], ['Mısır', 'Kahire'],
      ['Azerbaycan', 'Bakü'], ['Kazakistan', 'Astana'], ['Macaristan', 'Budapeşte'],
      ['Portekiz', 'Lizbon'], ['Yeni Zelanda', 'Wellington'], ['Fas', 'Rabat']
    ] },
    { ad: 'Şehir ve lezzeti', sol: 'Şehir', sag: 'Lezzet', ciftler: [
      ['Gaziantep', 'Baklava'], ['Kayseri', 'Mantı'], ['Bursa', 'İskender kebap'],
      ['Afyonkarahisar', 'Kaymak'], ['Erzurum', 'Cağ kebabı'], ['Konya', 'Etli ekmek'],
      ['Kahramanmaraş', 'Dondurma'], ['Hatay', 'Künefe'], ['Adana', 'Kebap'], ['Trabzon', 'Akçaabat köftesi']
    ] },
    { ad: 'Tablo ve ressamı', sol: 'Tablo', sag: 'Ressam', ciftler: [
      ['Mona Lisa', 'Leonardo da Vinci'], ['Yıldızlı Gece', 'Vincent van Gogh'], ['Guernica', 'Pablo Picasso'],
      ['Çığlık', 'Edvard Munch'], ['Kaplumbağa Terbiyecisi', 'Osman Hamdi Bey'],
      ['Belleğin Azmi', 'Salvador Dalí'], ['İnci Küpeli Kız', 'Johannes Vermeer'], ['Venüs\'ün Doğuşu', 'Sandro Botticelli']
    ] },
    { ad: 'Yapı ve şehri', sol: 'Yapı', sag: 'Şehir', ciftler: [
      ['Selimiye Camii', 'Edirne'], ['Sümela Manastırı', 'Trabzon'], ['Mevlana Müzesi', 'Konya'],
      ['Efes Antik Kenti', 'İzmir'], ['Nemrut Dağı heykelleri', 'Adıyaman'], ['Eyfel Kulesi', 'Paris'],
      ['Kolezyum', 'Roma'], ['Tac Mahal', 'Agra'], ['Alhambra', 'Granada'], ['Divriği Ulu Camii', 'Sivas']
    ] }
  ],

  // Hangi yıl? Yıl tahmin oyunu
  yillar: [
    { o: 'Malazgirt Savaşı', y: 1071 },
    { o: 'Magna Carta imzalandı', y: 1215 },
    { o: 'İstanbul\'un fethi', y: 1453 },
    { o: 'Kolomb Amerika kıtasına ulaştı', y: 1492 },
    { o: 'Piri Reis ünlü dünya haritasını çizdi', y: 1513 },
    { o: 'Süleymaniye Camii tamamlandı', y: 1557 },
    { o: 'İbrahim Müteferrika matbaasını kurdu', y: 1727 },
    { o: 'Fransız İhtilali başladı', y: 1789 },
    { o: 'Tanzimat Fermanı ilan edildi', y: 1839 },
    { o: 'I. Meşrutiyet ilan edildi', y: 1876 },
    { o: 'İlk modern olimpiyat oyunları Atina\'da yapıldı', y: 1896 },
    { o: 'Titanik battı', y: 1912 },
    { o: 'Türkiye Cumhuriyeti ilan edildi', y: 1923 },
    { o: 'Harf Devrimi yapıldı', y: 1928 },
    { o: 'Türk kadınlarına milletvekili seçme ve seçilme hakkı tanındı', y: 1934 },
    { o: 'İnsan Ay\'a ilk kez ayak bastı', y: 1969 },
    { o: 'Boğaziçi Köprüsü (15 Temmuz Şehitler Köprüsü) açıldı', y: 1973 },
    { o: 'Berlin Duvarı yıkıldı', y: 1989 },
    { o: 'Orhan Pamuk Nobel Edebiyat Ödülü\'nü aldı', y: 2006 },
    { o: 'Aziz Sancar Nobel Kimya Ödülü\'nü aldı', y: 2015 }
  ],

  // Atasözünü tamamla: c eksik kelime
  atasozleri: [
    { s: 'Damlaya damlaya ___ olur.', c: 'göl' },
    { s: 'Sakla samanı, gelir ___.', c: 'zamanı' },
    { s: 'Ak akçe ___ gün içindir.', c: 'kara' },
    { s: 'Ağaç yaşken ___.', c: 'eğilir' },
    { s: 'Bir elin nesi var, iki elin ___ var.', c: 'sesi' },
    { s: 'Dost kara günde ___ olur.', c: 'belli' },
    { s: 'Mum dibine ___ vermez.', c: 'ışık' },
    { s: 'Ayağını yorganına göre ___.', c: 'uzat' },
    { s: 'Üzüm üzüme baka baka ___.', c: 'kararır' },
    { s: 'İşleyen demir ___.', c: 'ışıldar' },
    { s: 'Söz gümüşse sükût ___.', c: 'altındır' },
    { s: 'Tatlı dil yılanı ___ çıkarır.', c: 'deliğinden' },
    { s: 'Bin bilsen de bir bilene ___.', c: 'danış' },
    { s: 'Acele işe ___ karışır.', c: 'şeytan' },
    { s: 'Keskin sirke ___ zarar.', c: 'küpüne' },
    { s: 'Çok yaşayan bilmez, çok ___ bilir.', c: 'gezen' },
    { s: 'Az veren candan, çok veren ___.', c: 'maldan' },
    { s: 'Ne ekersen onu ___.', c: 'biçersin' },
    { s: 'Gülme komşuna, gelir ___.', c: 'başına' },
    { s: 'Komşu komşunun ___ muhtaçtır.', c: 'külüne' }
  ],

  // Kim bu? İpuçları sırayla açılır, cevap ilk seçenektir.
  kimbu: [
    { c: ['16. yüzyılda yaşadım.', 'Üç padişaha başmimarlık yaptım.', 'Edirne\'deki bir camiyi ustalık eserim sayarım.', 'İstanbul\'daki Süleymaniye Camii benim eserim.'], o: ['Mimar Sinan', 'Evliya Çelebi', 'Piri Reis', 'Osman Hamdi Bey'] },
    { c: ['Rönesans döneminde yaşadım.', 'Defterlerim uçan makine çizimleriyle doludur.', '"Son Akşam Yemeği" freskini yaptım.', 'En ünlü portrem Louvre\'da sergilenir.'], o: ['Leonardo da Vinci', 'Michelangelo', 'Galileo Galilei', 'Botticelli'] },
    { c: ['13. yüzyılda yaşadım.', 'Belh\'te doğdum, hayatımın çoğu Konya\'da geçti.', 'Adıma kurulan tarikatın semazenleri vardır.', 'Mesnevi benim eserimdir.'], o: ['Mevlana Celaleddin Rumi', 'Yunus Emre', 'Hacı Bektaş-ı Veli', 'Ahmed Yesevi'] },
    { c: ['Varşova\'da doğdum, Paris\'te çalıştım.', 'İki farklı bilim dalında Nobel aldım.', 'Radyoaktivite üzerine çalıştım.', 'Keşfettiğim bir elemente ülkemin adını verdim: polonyum.'], o: ['Marie Curie', 'Rosalind Franklin', 'Lise Meitner', 'Ada Lovelace'] },
    { c: ['17. yüzyılda yaşadım.', 'Ömrüm boyunca diyar diyar gezdim.', 'Gördüklerimi on ciltlik bir esere yazdım.', 'O eserin adı Seyahatname\'dir.'], o: ['Evliya Çelebi', 'Katip Çelebi', 'İbn Battuta', 'Marco Polo'] },
    { c: ['Osmanlı denizcisi ve kartografıyım.', 'Denizcilik kitabım Kitab-ı Bahriye\'dir.', '1513\'te bir dünya haritası çizdim.', 'Haritamda Amerika kıyıları da yer alır.'], o: ['Piri Reis', 'Barbaros Hayreddin', 'Seydi Ali Reis', 'Turgut Reis'] },
    { c: ['Mardin\'in Savur ilçesinde doğdum.', 'Akademik hayatımın çoğu ABD\'de geçti.', 'Hücrelerin DNA\'yı nasıl onardığını araştırdım.', '2015\'te Nobel Kimya Ödülü aldım.'], o: ['Aziz Sancar', 'Cahit Arf', 'Gazi Yaşargil', 'Feza Gürsey'] },
    { c: ['Salzburg\'da doğdum.', 'Çocukken Avrupa saraylarında konser verdim.', '"Saraydan Kız Kaçırma" operamın konusu bir Osmanlı sarayıdır.', 'Bir piyano sonatımın son bölümü "Türk Marşı" diye bilinir.'], o: ['Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Johann Sebastian Bach', 'Franz Schubert'] },
    { c: ['Anadolu rock müziğinin öncülerindenim.', 'Kurtalan Ekspres ile çaldım.', 'Çocuklar için "Adam Olacak Çocuk" programını yaptım.', '"Dağlar Dağlar" şarkım çok sevildi.'], o: ['Barış Manço', 'Cem Karaca', 'Erkin Koray', 'Fikret Kızılok'] },
    { c: ['Meksikalı bir ressamım.', 'Bir kazadan sonra uzun süre yatağa bağlı kaldım.', 'Ressam Diego Rivera ile evlendim.', 'En çok otoportrelerimle tanınırım.'], o: ['Frida Kahlo', 'Georgia O\'Keeffe', 'Tamara de Lempicka', 'Remedios Varo'] },
    { c: ['13. ve 14. yüzyıllarda Anadolu\'da yaşadım.', 'Tasavvufi şiirler yazdım.', 'Şiirlerimi sade bir Türkçeyle söyledim.', '"Gelin tanış olalım, işi kolay kılalım" dizesi benimdir.'], o: ['Yunus Emre', 'Karacaoğlan', 'Pir Sultan Abdal', 'Âşık Veysel'] },
    { c: ['Timur\'un torunuyum.', 'Hem hükümdar hem gökbilimciydim.', 'Semerkant\'ta büyük bir gözlemevi kurdurdum.', 'Hazırlattığım yıldız kataloğu yüzyıllarca kullanıldı.'], o: ['Uluğ Bey', 'Babür Şah', 'Ali Kuşçu', 'Nasirüddin Tusi'] }
  ],

  // Doğru mu yanlış mı? Hızlı tur. d: doğru mu
  dy: [
    { s: 'Kapadokya\'daki peribacaları volkanik tüflerin aşınmasıyla oluştu.', d: true },
    { s: 'Van kedilerinin bazılarının iki gözü farklı renktedir.', d: true },
    { s: 'Truva antik kenti Çanakkale\'dedir.', d: true },
    { s: 'Çin Seddi uzaydan çıplak gözle kolayca görülür.', d: false },
    { s: 'Lale, Hollanda\'dan Anadolu\'ya getirilmiştir.', d: false },
    { s: '"Don Kişot"u Shakespeare yazmıştır.', d: false },
    { s: 'Ankara 1923\'te başkent oldu.', d: true },
    { s: 'Efes Antik Kenti İzmir\'dedir.', d: true },
    { s: 'Avustralya\'nın başkenti Sidney\'dir.', d: false },
    { s: 'Beethoven hayatının son yıllarında neredeyse tamamen sağırdı.', d: true },
    { s: 'Ebru sanatı UNESCO Somut Olmayan Kültürel Miras listesindedir.', d: true },
    { s: 'Venüs, Güneş\'e en yakın gezegendir.', d: false },
    { s: 'Japonya\'nın para birimi yuandır.', d: false },
    { s: 'Karagöz ve Hacivat bir gölge oyunudur.', d: true },
    { s: 'Pamukkale travertenleri Antalya\'dadır.', d: false },
    { s: 'Sümela Manastırı Trabzon\'dadır.', d: true },
    { s: 'İstanbul iki kıta üzerinde kuruludur.', d: true },
    { s: 'Dede Korkut hikâyeleri bir Fars destanıdır.', d: false },
    { s: 'Ahtapotun üç kalbi vardır.', d: true },
    { s: 'Bal arıları dans ederek yiyecek yerini birbirine anlatır.', d: true },
    { s: 'Mona Lisa, Londra\'daki British Museum\'dadır.', d: false },
    { s: 'Kırkpınar yağlı güreşleri Edirne\'de düzenlenir.', d: true },
    { s: 'Everest, deniz seviyesinden en yüksek dağdır.', d: true },
    { s: 'Mimar Sinan Topkapı Sarayı\'nı tek başına sıfırdan inşa etmiştir.', d: false },
    { s: 'Göbeklitepe, Mısır piramitlerinden daha eskidir.', d: true },
    { s: 'Nasreddin Hoca bir Yunan filozofudur.', d: false },
    { s: 'Satranç Japonya\'da icat edilmiştir.', d: false },
    { s: 'Kızılırmak, Türkiye sınırları içinde doğup denize dökülen en uzun nehirdir.', d: true },
    { s: 'Picasso İtalyan bir ressamdır.', d: false },
    { s: 'Kahve İstanbul\'a 16. yüzyılda geldi.', d: true }
  ],

  seviyeler: [
    { xp: 0, ad: 'Meraklı' },
    { xp: 200, ad: 'Okur' },
    { xp: 500, ad: 'Gezgin' },
    { xp: 1000, ad: 'Bilge' },
    { xp: 2000, ad: 'Kültür elçisi' },
    { xp: 4000, ad: 'Yaşayan ansiklopedi' }
  ],

  rozetler: [
    { id: 'ilk', ad: 'İlk adım', a: 'İlk oyununu bitir' },
    { id: 'tam', ad: 'Kusursuz', a: 'Bilgi yarışmasında 10/10 yap' },
    { id: 'hatasiz', ad: 'Keskin hafıza', a: 'Eşleştirmeyi hatasız bitir' },
    { id: 'tarihci', ad: 'Zaman yolcusu', a: 'Hangi yıl? oyununda bir yılı tam bil' },
    { id: 'dedektif', ad: 'Dedektif', a: 'Kim bu? sorusunu ilk ipucunda bil' },
    { id: 'hizli', ad: 'Şimşek', a: 'Hızlı turda 10 doğru yap' },
    { id: 'gunluk3', ad: 'Sadık', a: 'Günün turunu 3 gün üst üste oyna' },
    { id: 'kasif', ad: 'Kâşif', a: 'Altı oyunun hepsini oyna' }
  ]
};
