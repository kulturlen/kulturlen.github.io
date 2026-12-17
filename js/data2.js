// Kültürlen ek içerik paketi 1. Aynı kurallar: ilk seçenek doğru cevaptır.
(() => {
const K = window.KD;
const q = (k, list) => list.forEach(([soru, o, n]) => K.sorular.push({ k, q: soru, o, n }));

q('tarih', [
  ['Osmanlı Devleti\'nin kurucusu kimdir?', ['Osman Bey', 'Orhan Bey', 'Ertuğrul Gazi', 'I. Murad'], 'Devletin adı kurucusu Osman Bey\'den gelir.'],
  ['Mustafa Kemal Samsun\'a hangi tarihte çıktı?', ['19 Mayıs 1919', '23 Nisan 1920', '30 Ağustos 1922', '29 Ekim 1923'], 'Bu gün Atatürk\'ü Anma, Gençlik ve Spor Bayramı olarak kutlanır.'],
  ['Kanuni Sultan Süleyman\'ın Macaristan\'ı aldığı savaş hangisidir?', ['Mohaç Meydan Muharebesi', 'Preveze Deniz Savaşı', 'Çaldıran Savaşı', 'Kosova Savaşı'], 'Mohaç 1526\'da yapıldı ve iki saat kadar sürdüğü anlatılır.'],
  ['Çanakkale Deniz Zaferi hangi tarihte kazanıldı?', ['18 Mart 1915', '25 Nisan 1915', '9 Eylül 1922', '30 Ekim 1918'], 'Her yıl 18 Mart Şehitler Günü olarak anılır.'],
  ['Lozan Antlaşması hangi yıl imzalandı?', ['1923', '1920', '1918', '1938'], 'Antlaşma 24 Temmuz 1923\'te İsviçre\'nin Lozan şehrinde imzalandı.'],
  ['Roma İmparatorluğu\'nun ilk imparatoru kimdir?', ['Augustus', 'Jül Sezar', 'Neron', 'Konstantin'], 'Jül Sezar diktatördü; imparator unvanını ilk taşıyan Augustus\'tur.'],
  ['Orhun Yazıtları bugün hangi ülkededir?', ['Moğolistan', 'Kazakistan', 'Kırgızistan', 'Çin'], 'Göktürklerden kalan yazıtlar Türkçenin bilinen en eski metinlerindendir.'],
  ['Hititlerin başkenti neresidir?', ['Hattuşa', 'Truva', 'Efes', 'Sardes'], 'Hattuşa Çorum\'dadır ve UNESCO Dünya Mirası listesindedir.'],
  ['Truva Savaşı\'nı anlatan Homeros destanı hangisidir?', ['İlyada', 'Odysseia', 'Gılgamış', 'Şehname'], 'Odysseia ise savaştan sonra Odysseus\'un dönüş yolculuğunu anlatır.'],
  ['Birinci Dünya Savaşı hangi yıl başladı?', ['1914', '1918', '1905', '1939'], 'Savaş 1918\'de sona erdi.'],
  ['İkinci Dünya Savaşı hangi yıl sona erdi?', ['1945', '1939', '1950', '1918'], 'Avrupa\'da Mayıs, Asya\'da Eylül 1945\'te sona erdi.'],
  ['ABD Bağımsızlık Bildirgesi hangi yıl ilan edildi?', ['1776', '1789', '1812', '1492'], '4 Temmuz bu yüzden ABD\'nin ulusal bayramıdır.'],
  ['Bilinen en eski yazılı antlaşmalardan Kadeş Antlaşması hangi iki devlet arasında yapıldı?', ['Hititler ve Mısır', 'Roma ve Kartaca', 'Persler ve Yunanlar', 'Asurlar ve Babil'], 'Antlaşmanın bir kopyası İstanbul Arkeoloji Müzeleri\'ndedir.'],
  ['Türkiye Cumhuriyeti\'nin ikinci cumhurbaşkanı kimdir?', ['İsmet İnönü', 'Celal Bayar', 'Fevzi Çakmak', 'Cemal Gürsel'], 'İnönü 1938\'den 1950\'ye kadar cumhurbaşkanlığı yaptı.'],
  ['Soyadı Kanunu hangi yıl çıkarıldı?', ['1934', '1923', '1928', '1945'], 'Mustafa Kemal\'e "Atatürk" soyadı bu kanunla verildi.'],
  ['Napolyon son büyük yenilgisini hangi savaşta aldı?', ['Waterloo', 'Austerlitz', 'Borodino', 'Trafalgar'], 'Waterloo bugün Belçika sınırları içindedir.'],
  ['Rönesans hangi ülkede başladı?', ['İtalya', 'Fransa', 'İngiltere', 'Almanya'], 'Floransa Rönesans\'ın merkezi kabul edilir.'],
  ['Sanayi Devrimi ilk olarak hangi ülkede başladı?', ['İngiltere', 'Fransa', 'ABD', 'Almanya'], 'Buhar makinesi devrimin simgesidir.'],
  ['Lale Devri hangi padişah döneminde yaşandı?', ['III. Ahmed', 'IV. Murad', 'II. Mahmud', 'I. Abdülhamid'], 'Dönem 1718-1730 yılları arasına denk gelir.'],
  ['Mısır hiyerogliflerinin çözülmesini sağlayan buluntu hangisidir?', ['Rosetta Taşı', 'Kadeş Tableti', 'Hammurabi Kanunları', 'Ölüler Kitabı'], 'Taş bugün Londra\'daki British Museum\'da sergilenir.'],
  ['Kavimler Göçü\'nü başlatan topluluk hangisidir?', ['Hunlar', 'Vikingler', 'Moğollar', 'Gotlar'], 'Göç 375\'te başladı ve Avrupa\'nın siyasi haritasını değiştirdi.'],
  ['II. Viyana Kuşatması hangi yıl yapıldı?', ['1683', '1529', '1453', '1774'], 'Bu başarısız kuşatma Osmanlı\'nın Avrupa\'daki duraklamasının sembolü sayılır.']
]);

q('cografya', [
  ['Dünyanın en büyük okyanusu hangisidir?', ['Büyük Okyanus (Pasifik)', 'Atlas Okyanusu', 'Hint Okyanusu', 'Arktik Okyanusu'], 'Büyük Okyanus tüm karaların toplamından daha geniştir.'],
  ['Dünyanın en büyük sıcak çölü hangisidir?', ['Sahra', 'Gobi', 'Kalahari', 'Atacama'], 'Sahra yaklaşık ABD büyüklüğündedir.'],
  ['Türkiye kaç ülkeyle kara sınırına sahiptir?', ['8', '6', '7', '9'], 'Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Azerbaycan (Nahçıvan), İran, Irak ve Suriye.'],
  ['Türkiye\'nin en kalabalık şehri hangisidir?', ['İstanbul', 'Ankara', 'İzmir', 'Bursa'], 'İstanbul\'un nüfusu birçok Avrupa ülkesinden fazladır.'],
  ['Güney Kore\'nin başkenti neresidir?', ['Seul', 'Busan', 'Pyongyang', 'Tokyo'], 'Pyongyang Kuzey Kore\'nin başkentidir.'],
  ['Amazon yağmur ormanlarının en büyük kısmı hangi ülkededir?', ['Brezilya', 'Peru', 'Kolombiya', 'Venezuela'], 'Ormanın yaklaşık yüzde 60\'ı Brezilya\'dadır.'],
  ['Türkiye\'nin en büyük adası hangisidir?', ['Gökçeada', 'Bozcaada', 'Marmara Adası', 'Büyükada'], 'Gökçeada Çanakkale\'ye bağlıdır.'],
  ['Uludağ hangi ildedir?', ['Bursa', 'Bolu', 'Kocaeli', 'Balıkesir'], 'Antik çağdaki adı Olympos\'tur.'],
  ['Nemrut Dağı\'ndaki dev heykeller hangi ildedir?', ['Adıyaman', 'Malatya', 'Şanlıurfa', 'Bitlis'], 'Heykeller Kommagene Kralı I. Antiochos döneminden kalmadır.'],
  ['Karadeniz\'i Marmara Denizi\'ne bağlayan boğaz hangisidir?', ['İstanbul Boğazı', 'Çanakkale Boğazı', 'Cebelitarık Boğazı', 'Kerç Boğazı'], 'Çanakkale Boğazı ise Marmara\'yı Ege\'ye bağlar.'],
  ['Dünyanın yüzölçümü en küçük ülkesi hangisidir?', ['Vatikan', 'Monako', 'San Marino', 'Malta'], 'Vatikan Roma\'nın içinde yer alır.'],
  ['Kilimanjaro Dağı hangi kıtadadır?', ['Afrika', 'Asya', 'Güney Amerika', 'Avrupa'], 'Afrika\'nın en yüksek dağıdır ve Tanzanya\'dadır.'],
  ['Türkiye\'de en az yağış alan coğrafi bölge hangisidir?', ['İç Anadolu', 'Karadeniz', 'Akdeniz', 'Marmara'], 'Tuz Gölü çevresi en kurak alanlardandır.'],
  ['Arjantin\'in başkenti neresidir?', ['Buenos Aires', 'Santiago', 'Montevideo', 'Lima'], 'Adı İspanyolcada "güzel rüzgârlar" anlamına gelir.'],
  ['"Türkiye\'nin Maldivleri" diye anılan Salda Gölü hangi ildedir?', ['Burdur', 'Isparta', 'Muğla', 'Denizli'], 'Göldeki beyaz kumsallar hidromanyezit adlı mineralden oluşur.'],
  ['Hangi ülkenin Hazar Denizi\'ne kıyısı yoktur?', ['Türkiye', 'Azerbaycan', 'İran', 'Kazakistan'], 'Hazar Denizi aslında dünyanın en büyük gölüdür.'],
  ['Alp Dağları hangi kıtadadır?', ['Avrupa', 'Asya', 'Kuzey Amerika', 'Afrika'], 'En yüksek noktası Mont Blanc\'dır.'],
  ['Dünyanın en yüksek şelalesi hangisidir?', ['Angel Şelalesi', 'Niagara Şelalesi', 'Victoria Şelalesi', 'İguazu Şelaleleri'], 'Angel Şelalesi Venezuela\'dadır.'],
  ['Fırat ve Dicle birleşerek hangi körfeze dökülür?', ['Basra Körfezi', 'İskenderun Körfezi', 'Aden Körfezi', 'Umman Körfezi'], 'Birleştikleri yere Şattülarap denir.'],
  ['Kanada\'nın başkenti neresidir?', ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'], 'Toronto en kalabalık şehirdir ama başkent değildir.'],
  ['İstanbul\'un iki yakasını ilk kez bir köprüyle birleştiren yapı hangisidir?', ['15 Temmuz Şehitler Köprüsü', 'Fatih Sultan Mehmet Köprüsü', 'Yavuz Sultan Selim Köprüsü', 'Galata Köprüsü'], 'Eski adıyla Boğaziçi Köprüsü 1973\'te açıldı.'],
  ['Türkiye\'nin en doğusundaki il hangisidir?', ['Iğdır', 'Hakkari', 'Van', 'Kars'], 'Güneşin Türkiye\'de ilk doğduğu yer de Iğdır\'dır.']
]);

q('edebiyat', [
  ['"Sefiller" romanının yazarı kimdir?', ['Victor Hugo', 'Balzac', 'Émile Zola', 'Alexandre Dumas'], 'Jean Valjean\'ın hikâyesi defalarca sahneye ve sinemaya uyarlandı.'],
  ['"Saatleri Ayarlama Enstitüsü" kimin romanıdır?', ['Ahmet Hamdi Tanpınar', 'Oğuz Atay', 'Peyami Safa', 'Sait Faik Abasıyanık'], 'Roman, bürokrasiyi ve modernleşmeyi ironiyle anlatır.'],
  ['"Tutunamayanlar" romanının yazarı kimdir?', ['Oğuz Atay', 'Yusuf Atılgan', 'Bilge Karasu', 'Orhan Pamuk'], 'Türk edebiyatında postmodern romanın öncüsü sayılır.'],
  ['"Memleketimden İnsan Manzaraları" kimin eseridir?', ['Nazım Hikmet', 'Ahmed Arif', 'Can Yücel', 'Attilâ İlhan'], 'Destansı bu şiir kitabı hapishanede yazıldı.'],
  ['"Divan-ı Lügati\'t Türk" kimin eseridir?', ['Kaşgarlı Mahmud', 'Yusuf Has Hacib', 'Ali Şir Nevai', 'Edip Ahmet'], 'Araplara Türkçe öğretmek için 11. yüzyılda yazıldı.'],
  ['"Kutadgu Bilig" kimin eseridir?', ['Yusuf Has Hacib', 'Kaşgarlı Mahmud', 'Ahmed Yesevi', 'Mevlana'], 'Adı "mutluluk veren bilgi" anlamına gelir.'],
  ['"Sinekli Bakkal" kimin romanıdır?', ['Halide Edib Adıvar', 'Reşat Nuri Güntekin', 'Refik Halit Karay', 'Sabahattin Ali'], 'Roman ilk olarak İngilizce yayımlandı.'],
  ['"Yaban" romanının yazarı kimdir?', ['Yakup Kadri Karaosmanoğlu', 'Kemal Tahir', 'Orhan Kemal', 'Tarık Buğra'], 'Kurtuluş Savaşı yıllarında Anadolu köyünü anlatır.'],
  ['"Hamlet" kimin oyunudur?', ['William Shakespeare', 'Molière', 'Christopher Marlowe', 'Goethe'], '"Olmak ya da olmamak" sözü bu oyundandır.'],
  ['"Savaş ve Barış" romanının yazarı kimdir?', ['Lev Tolstoy', 'Fyodor Dostoyevski', 'Ivan Turgenyev', 'Maksim Gorki'], 'Napolyon\'un Rusya seferi döneminde geçer.'],
  ['"Küçük Prens" kimin eseridir?', ['Antoine de Saint-Exupéry', 'Jules Verne', 'Albert Camus', 'Victor Hugo'], 'Yazar aynı zamanda bir pilottu.'],
  ['Gregor Samsa\'nın bir sabah böceğe dönüştüğü "Dönüşüm" kimin eseridir?', ['Franz Kafka', 'Thomas Mann', 'Hermann Hesse', 'Stefan Zweig'], 'Kafka\'nın adı "kafkaesk" sıfatına da dönüştü.'],
  ['"Simyacı" romanının yazarı kimdir?', ['Paulo Coelho', 'Gabriel García Márquez', 'Jorge Luis Borges', 'Isabel Allende'], 'Coelho Brezilyalı bir yazardır.'],
  ['"Aşk-ı Memnu" romanının yazarı kimdir?', ['Halit Ziya Uşaklıgil', 'Mehmet Rauf', 'Namık Kemal', 'Ahmet Mithat Efendi'], 'Roman 1900\'de yayımlandı, sonra diziye de uyarlandı.'],
  ['"Kuyucaklı Yusuf" kimin romanıdır?', ['Sabahattin Ali', 'Sait Faik', 'Orhan Kemal', 'Kemal Tahir'], 'Aydın\'ın bir köyünde geçen bir aşk ve adalet hikâyesidir.'],
  ['"Leyla ile Mecnun" mesnevisiyle en çok tanınan Türk şairi kimdir?', ['Fuzuli', 'Baki', 'Nedim', 'Nefi'], 'Fuzuli\'nin eseri 16. yüzyılda yazıldı.'],
  ['"Hüsn ü Aşk" kimin eseridir?', ['Şeyh Galip', 'Nedim', 'Fuzuli', 'Baki'], 'Divan edebiyatının son büyük mesnevisi sayılır.'],
  ['"Ben Sana Mecburum" şiirinin şairi kimdir?', ['Attilâ İlhan', 'Cemal Süreya', 'Özdemir Asaf', 'Ümit Yaşar Oğuzcan'], 'Attilâ İlhan aynı zamanda romancı ve senaristti.'],
  ['"Otuz Beş Yaş" şiiri kimindir?', ['Cahit Sıtkı Tarancı', 'Necip Fazıl Kısakürek', 'Ahmet Muhip Dıranas', 'Ziya Osman Saba'], '"Yaş otuz beş, yolun yarısı eder" dizesiyle başlar.'],
  ['"1984" romanının yazarı kimdir?', ['George Orwell', 'Aldous Huxley', 'Ray Bradbury', 'H. G. Wells'], '"Büyük Birader" kavramı bu romandan gelir.'],
  ['"İlahi Komedya" kimin eseridir?', ['Dante Alighieri', 'Petrarca', 'Boccaccio', 'Homeros'], 'Eser Cehennem, Araf ve Cennet bölümlerinden oluşur.'],
  ['Türk şiirinde "Garip" akımını başlatan şairlerden en bilineni kimdir?', ['Orhan Veli Kanık', 'Nazım Hikmet', 'Cemal Süreya', 'Edip Cansever'], 'Melih Cevdet Anday ve Oktay Rifat ile birlikte başlattı.']
]);

q('sanat', [
  ['"Son Akşam Yemeği" freskini kim yaptı?', ['Leonardo da Vinci', 'Michelangelo', 'Raffaello', 'Caravaggio'], 'Fresk Milano\'daki bir manastırın duvarındadır.'],
  ['Sistine Şapeli\'nin tavan fresklerini kim yaptı?', ['Michelangelo', 'Leonardo da Vinci', 'Botticelli', 'Tiziano'], '"Adem\'in Yaratılışı" bu tavandaki en ünlü sahnedir.'],
  ['"Guernica" tablosu kime aittir?', ['Pablo Picasso', 'Salvador Dalí', 'Joan Miró', 'Francisco Goya'], 'İspanya İç Savaşı\'nda bombalanan bir kasabayı anlatır.'],
  ['"Çığlık" tablosunun ressamı kimdir?', ['Edvard Munch', 'Gustav Klimt', 'Egon Schiele', 'Vincent van Gogh'], 'Munch Norveçli bir ressamdır.'],
  ['İstiklal Marşı\'nın bugünkü bestesini kim yaptı?', ['Osman Zeki Üngör', 'Cemal Reşit Rey', 'Ahmed Adnan Saygun', 'Ali Rıfat Çağatay'], 'Beste 1930\'da resmî olarak kabul edildi.'],
  ['Âşık Veysel hangi çalgıyı çalardı?', ['Bağlama', 'Ud', 'Kanun', 'Kemençe'], 'Sazına "Sadık yarim" diye seslenirdi.'],
  ['Ney hangi tür çalgıdır?', ['Nefesli', 'Telli', 'Vurmalı', 'Yaylı'], 'Ney kamıştan yapılır ve tasavvuf müziğinin simgesidir.'],
  ['"Dört Mevsim" adlı keman konçertolarının bestecisi kimdir?', ['Antonio Vivaldi', 'Johann Sebastian Bach', 'Georg Friedrich Händel', 'Joseph Haydn'], 'Vivaldi bir dönem rahiplik de yaptı, "Kızıl Rahip" diye anılır.'],
  ['Kitap ve levhaları altın yaldız ve boyayla süsleme sanatına ne ad verilir?', ['Tezhip', 'Ebru', 'Hat', 'Çini'], 'Kelime Arapçada "altınla süsleme" anlamına gelir.'],
  ['Lale Devri\'nin ünlü minyatür sanatçısı kimdir?', ['Levni', 'Matrakçı Nasuh', 'Nakkaş Osman', 'Sinan Bey'], 'Levni, Surname-i Vehbi\'deki şenlik sahneleriyle tanınır.'],
  ['Sultanahmet Camii\'nin mimarı kimdir?', ['Sedefkâr Mehmed Ağa', 'Mimar Sinan', 'Davud Ağa', 'Mimar Kemaleddin'], 'Mehmed Ağa, Mimar Sinan\'ın öğrencisiydi.'],
  ['Bugünkü Ayasofya hangi imparator döneminde inşa edildi?', ['I. Justinianus', 'I. Konstantin', 'II. Theodosius', 'Herakleios'], 'Yapı 537\'de tamamlandı.'],
  ['"Ayçiçekleri" serisiyle tanınan ressam kimdir?', ['Vincent van Gogh', 'Paul Gauguin', 'Claude Monet', 'Henri Matisse'], 'Van Gogh hayatı boyunca çok az tablo satabildi.'],
  ['"İnci Küpeli Kız" tablosunun ressamı kimdir?', ['Johannes Vermeer', 'Rembrandt', 'Frans Hals', 'Rubens'], 'Tablo Lahey\'deki Mauritshuis Müzesi\'ndedir.'],
  ['"Kuğu Gölü" balesinin bestecisi kimdir?', ['Çaykovski', 'Stravinski', 'Rahmaninov', 'Prokofyev'], 'Çaykovski "Fındıkkıran"ı da besteledi.'],
  ['"Bolero" kimin eseridir?', ['Maurice Ravel', 'Claude Debussy', 'Erik Satie', 'Georges Bizet'], 'Aynı ritim eser boyunca hiç değişmeden tekrarlanır.'],
  ['Piyanist ve besteci Fazıl Say hangi çalgıyla tanınır?', ['Piyano', 'Keman', 'Çello', 'Gitar'], 'Say\'ın "Kara Toprak" eseri Âşık Veysel\'e saygıdır.'],
  ['Barış Manço\'nun yıllarca birlikte çaldığı grup hangisidir?', ['Kurtalan Ekspres', 'Moğollar', 'Apaşlar', 'Mavi Işıklar'], 'Grubun adı Siirt\'in Kurtalan ilçesine giden trenden gelir.'],
  ['Zeki Müren\'in lakabı nedir?', ['Sanat Güneşi', 'Ses Kraliçesi', 'Arabeskin Babası', 'Türkülerin Sultanı'], 'Müren aynı zamanda şair ve ressamdı.'],
  ['"Aida" operasının bestecisi kimdir?', ['Giuseppe Verdi', 'Giacomo Puccini', 'Gioachino Rossini', 'Richard Wagner'], 'Opera Antik Mısır\'da geçer.'],
  ['Floransa\'daki ünlü "Davut" heykelini kim yaptı?', ['Michelangelo', 'Donatello', 'Bernini', 'Rodin'], 'Heykel mermerden yapılmıştır ve 5 metreden yüksektir.'],
  ['Kudüm hangi tür çalgıdır?', ['Vurmalı', 'Nefesli', 'Telli', 'Klavyeli'], 'Kudüm, Türk sanat ve tasavvuf müziğinde usul tutar.']
]);

q('bilim', [
  ['İnsan vücudunun en büyük organı hangisidir?', ['Deri', 'Karaciğer', 'Akciğer', 'Beyin'], 'Yetişkin bir insanın derisi yaklaşık 2 metrekaredir.'],
  ['Yetişkin bir insanın iskeletinde kaç kemik vardır?', ['206', '180', '250', '312'], 'Bebekler daha fazla kemikle doğar, bazıları zamanla kaynaşır.'],
  ['Evrensel çekim yasasını kim ortaya koydu?', ['Isaac Newton', 'Galileo Galilei', 'Johannes Kepler', 'Nikola Tesla'], 'Düşen elma hikâyesi bu keşifle anılır.'],
  ['Görelilik kuramını kim geliştirdi?', ['Albert Einstein', 'Niels Bohr', 'Max Planck', 'Stephen Hawking'], 'E=mc² denklemi bu kuramdan çıkar.'],
  ['Periyodik tabloyu bugünkü düzenine yakın biçimde ilk kim hazırladı?', ['Dmitri Mendeleyev', 'Antoine Lavoisier', 'John Dalton', 'Marie Curie'], 'Mendeleyev henüz keşfedilmemiş elementlerin yerini boş bıraktı.'],
  ['Güneş\'e en yakın gezegen hangisidir?', ['Merkür', 'Venüs', 'Mars', 'Dünya'], 'Merkür\'ün bir yılı yalnızca 88 gündür.'],
  ['"Kızıl gezegen" olarak bilinen gezegen hangisidir?', ['Mars', 'Jüpiter', 'Venüs', 'Satürn'], 'Rengini yüzeyindeki demir oksitten alır.'],
  ['Su deniz seviyesinde kaç derecede kaynar?', ['100 °C', '90 °C', '120 °C', '80 °C'], 'Yükseklik arttıkça kaynama noktası düşer.'],
  ['Bitkilerin güneş ışığıyla besin üretmesine ne denir?', ['Fotosentez', 'Solunum', 'Mayalanma', 'Terleme'], 'Bu süreçte karbondioksit alınır, oksijen verilir.'],
  ['DNA\'nın çift sarmal yapısını 1953\'te kimler tanımladı?', ['Watson ve Crick', 'Pierre ve Marie Curie', 'Wright kardeşler', 'Darwin ve Wallace'], 'Rosalind Franklin\'in görüntüleri bu keşifte kilit rol oynadı.'],
  ['Atmosferde en çok bulunan gaz hangisidir?', ['Azot', 'Oksijen', 'Karbondioksit', 'Argon'], 'Havanın yaklaşık yüzde 78\'i azottur.'],
  ['Elmas hangi elementten oluşur?', ['Karbon', 'Silisyum', 'Kükürt', 'Demir'], 'Grafit de karbondan oluşur, sadece atomların dizilişi farklıdır.'],
  ['Prof. Dr. Gazi Yaşargil hangi alanda dünyaca ünlüdür?', ['Beyin cerrahisi', 'Kalp cerrahisi', 'Göz hastalıkları', 'Diş hekimliği'], 'Mikrocerrahi yöntemleriyle "yüzyılın beyin cerrahı" seçildi.'],
  ['Uzaya çıkan ilk insan kimdir?', ['Yuri Gagarin', 'Neil Armstrong', 'Buzz Aldrin', 'Valentina Tereşkova'], 'Gagarin 1961\'de Dünya\'nın çevresinde bir tur attı.'],
  ['Ay\'a ilk ayak basan insan kimdir?', ['Neil Armstrong', 'Yuri Gagarin', 'Michael Collins', 'John Glenn'], '1969\'da Apollo 11 göreviyle Ay\'a indi.'],
  ['"Cebir" kelimesi hangi bilginin eserinden gelir?', ['Harezmi', 'Biruni', 'İbn-i Sina', 'Farabi'], '"Algoritma" kelimesi de Harezmi\'nin adından türemiştir.'],
  ['"El-Kanun fi\'t-Tıb" adlı ünlü tıp kitabının yazarı kimdir?', ['İbn-i Sina', 'Razi', 'Harezmi', 'Akşemseddin'], 'Kitap Avrupa üniversitelerinde yüzyıllarca okutuldu.'],
  ['Kuduz aşısını kim geliştirdi?', ['Louis Pasteur', 'Edward Jenner', 'Robert Koch', 'Alexander Fleming'], 'Pastörizasyon yöntemi de Pasteur\'ün adını taşır.'],
  ['Türkiye\'de 1961\'de üretilen ilk yerli otomobilin adı nedir?', ['Devrim', 'Anadol', 'Murat', 'Togg'], 'Eskişehir\'deki demiryolu fabrikasında yapıldı.'],
  ['Işık yılı neyi ölçmek için kullanılır?', ['Uzaklık', 'Zaman', 'Parlaklık', 'Sıcaklık'], 'Işığın bir yılda gittiği yol yaklaşık 9,5 trilyon kilometredir.'],
  ['Telefonun mucidi olarak en çok bilinen kişi kimdir?', ['Alexander Graham Bell', 'Thomas Edison', 'Guglielmo Marconi', 'Samuel Morse'], 'Bell telefon patentini 1876\'da aldı.'],
  ['Evrim kuramını "Türlerin Kökeni" kitabıyla ortaya koyan kimdir?', ['Charles Darwin', 'Gregor Mendel', 'Jean-Baptiste Lamarck', 'Carl Linnaeus'], 'Kitap 1859\'da yayımlandı.']
]);

q('gelenek', [
  ['Nevruz hangi tarihte kutlanır?', ['21 Mart', '6 Mayıs', '1 Ocak', '21 Haziran'], 'Baharın gelişini ve yeni yılı simgeler.'],
  ['Kayseri en çok hangi yemeğiyle ünlüdür?', ['Mantı', 'Hamsi', 'Künefe', 'Tantuni'], 'Kayseri mantısının bir kaşığa 40 tane sığması gerektiği söylenir.'],
  ['Afyonkarahisar\'ın ünlü ürünlerinden biri hangisidir?', ['Kaymak', 'Baklava', 'Hamsi', 'İskender'], 'Afyon kaymağı ve sucuğu coğrafi işaretlidir.'],
  ['Pizza hangi ülkenin mutfağından dünyaya yayıldı?', ['İtalya', 'Yunanistan', 'Fransa', 'ABD'], 'Napoli pizzası UNESCO listesindedir.'],
  ['Kimchi hangi ülkenin geleneksel yemeğidir?', ['Güney Kore', 'Japonya', 'Çin', 'Vietnam'], 'Fermente lahana ve baharatlarla yapılır.'],
  ['Tacos hangi ülkenin mutfağına aittir?', ['Meksika', 'İspanya', 'Arjantin', 'Peru'], 'Mısır ya da buğday tortillasıyla yapılır.'],
  ['Mehter takımı hangi devletin askerî bandosudur?', ['Osmanlı', 'Selçuklu', 'Safevi', 'Memlük'], 'Dünyanın en eski askerî bandosu sayılır.'],
  ['Kahvehanelerde hikâye anlatan geleneksel sanatçıya ne denir?', ['Meddah', 'Âşık', 'Hafız', 'Dengbêj'], 'Meddah elinde mendil ve sopayla tek başına gösteri yapar.'],
  ['Ortaoyununda Kavuklu\'nun karşısındaki tip kimdir?', ['Pişekâr', 'Hacivat', 'Tiryaki', 'Zenne'], 'Ortaoyunu açık alanda oynanan bir halk tiyatrosudur.'],
  ['Zeybek oyunu en çok hangi bölgeyle özdeşleşir?', ['Ege', 'Karadeniz', 'Doğu Anadolu', 'Trakya'], 'Zeybekler yiğitliğiyle bilinen Ege halk kahramanlarıdır.'],
  ['Horon hangi bölgenin halk oyunudur?', ['Karadeniz', 'Ege', 'Akdeniz', 'İç Anadolu'], 'Horon genellikle kemençe eşliğinde oynanır.'],
  ['Japonların çiçek düzenleme sanatına ne ad verilir?', ['İkebana', 'Origami', 'Bonsai', 'Kintsugi'], 'Origami ise kâğıt katlama sanatıdır.'],
  ['Hindistan\'da renkli tozlarla kutlanan bahar festivali hangisidir?', ['Holi', 'Diwali', 'Ramazan Bayramı', 'Hanami'], 'Diwali ise ışık festivalidir.'],
  ['Dünyanın en ünlü karnavallarından biri hangi şehirde yapılır?', ['Rio de Janeiro', 'Lizbon', 'Buenos Aires', 'Madrid'], 'Rio Karnavalı her yıl Lent döneminden önce düzenlenir.'],
  ['Muharrem ayında pişirilen, içinde birçok tahıl ve meyve bulunan tatlı hangisidir?', ['Aşure', 'Güllaç', 'Sütlaç', 'Keşkül'], 'Aşure komşularla paylaşılması gereken bir tatlıdır.'],
  ['Ramazan\'da sahura kaldırmak için sokak sokak dolaşan kişi kimdir?', ['Davulcu', 'Bekçi', 'Tellal', 'Sakacı'], 'Davulcular bayramda bahşiş toplamak için mani okur.'],
  ['Kına gecesi hangi törenden önce yapılır?', ['Düğün', 'Sünnet', 'Asker uğurlama', 'Doğum'], 'Gelinin eline kına yakılır ve türküler söylenir.'],
  ['Nazar boncuğunun geleneksel rengi nedir?', ['Mavi', 'Kırmızı', 'Yeşil', 'Sarı'], 'Nazar boncukları geleneksel olarak camdan yapılır.'],
  ['İskoçya\'nın geleneksel ekoseli eteğine ne denir?', ['Kilt', 'Kimono', 'Sari', 'Poncho'], 'Her ailenin ekose deseni farklı olabilir.'],
  ['Yunanistan ile özdeşleşen ünlü halk dansı hangisidir?', ['Sirtaki', 'Flamenko', 'Tango', 'Polka'], '"Zorba" filmiyle dünyaca tanındı.'],
  ['Türk hamamında terlemek için uzanılan ortadaki sıcak mermere ne denir?', ['Göbek taşı', 'Kurna', 'Kubbe', 'Peştemal'], 'Peştemal hamamda kullanılan ince örtüdür.'],
  ['Çiçeklerin, özellikle kiraz çiçeklerinin seyredildiği Japon geleneği hangisidir?', ['Hanami', 'Sumo', 'Kabuki', 'Haiku'], 'Hanami "çiçek seyretme" anlamına gelir.']
]);

K.eslestir.push(
  { ad: 'Ülke ve para birimi', sol: 'Ülke', sag: 'Para birimi', ciftler: [
    ['Japonya', 'Yen'], ['Birleşik Krallık', 'Sterlin'], ['Hindistan', 'Rupi'], ['Rusya', 'Ruble'], ['İsviçre', 'Frank'],
    ['Güney Kore', 'Won'], ['Meksika', 'Peso'], ['Çin', 'Yuan'], ['Polonya', 'Zloti'], ['Azerbaycan', 'Manat']
  ] },
  { ad: 'Bilim insanı ve buluşu', sol: 'Bilim insanı', sag: 'Buluş', ciftler: [
    ['Isaac Newton', 'Çekim yasası'], ['Albert Einstein', 'Görelilik'], ['Thomas Edison', 'Ampul'], ['Graham Bell', 'Telefon'],
    ['Alexander Fleming', 'Penisilin'], ['Mendeleyev', 'Periyodik tablo'], ['Charles Darwin', 'Evrim kuramı'], ['Louis Pasteur', 'Kuduz aşısı'], ['Harezmi', 'Cebir']
  ] },
  { ad: 'Halk oyunu ve yöresi', sol: 'Oyun', sag: 'Yöre', ciftler: [
    ['Zeybek', 'Ege'], ['Horon', 'Karadeniz'], ['Bar', 'Erzurum'], ['Halay', 'Güneydoğu Anadolu'], ['Hora', 'Trakya'], ['Teke zortlatması', 'Burdur']
  ] },
  { ad: 'Şair ve eseri', sol: 'Şair', sag: 'Eser', ciftler: [
    ['Fuzuli', 'Leyla ile Mecnun'], ['Şeyh Galip', 'Hüsn ü Aşk'], ['Mehmet Akif Ersoy', 'Safahat'], ['Nazım Hikmet', 'Memleketimden İnsan Manzaraları'],
    ['Mevlana', 'Mesnevi'], ['Dante', 'İlahi Komedya'], ['Homeros', 'İlyada'], ['Yusuf Has Hacib', 'Kutadgu Bilig']
  ] },
  { ad: 'Ülke ve yemeği', sol: 'Ülke', sag: 'Yemek', ciftler: [
    ['İtalya', 'Pizza'], ['Japonya', 'Sushi'], ['Meksika', 'Tacos'], ['İspanya', 'Paella'], ['Güney Kore', 'Kimchi'],
    ['Macaristan', 'Gulaş'], ['Fransa', 'Kruvasan'], ['İsviçre', 'Fondü'], ['Vietnam', 'Pho']
  ] }
);

K.yillar.push(
  { o: 'Kanuni Sultan Süleyman tahta çıktı', y: 1520 },
  { o: 'Mohaç Meydan Muharebesi yapıldı', y: 1526 },
  { o: 'Preveze Deniz Savaşı kazanıldı', y: 1538 },
  { o: 'Yavuz Sultan Selim Mısır\'ı aldı', y: 1517 },
  { o: 'II. Viyana Kuşatması', y: 1683 },
  { o: 'ABD Bağımsızlık Bildirgesi ilan edildi', y: 1776 },
  { o: 'Edison ampulün patentini aldı', y: 1880 },
  { o: 'Birinci Dünya Savaşı başladı', y: 1914 },
  { o: 'Çanakkale Deniz Zaferi kazanıldı', y: 1915 },
  { o: 'Mustafa Kemal Samsun\'a çıktı', y: 1919 },
  { o: 'TBMM açıldı', y: 1920 },
  { o: 'Lozan Antlaşması imzalandı', y: 1923 },
  { o: 'Soyadı Kanunu çıkarıldı', y: 1934 },
  { o: 'Atatürk hayatını kaybetti', y: 1938 },
  { o: 'İkinci Dünya Savaşı sona erdi', y: 1945 },
  { o: 'Türkiye NATO\'ya katıldı', y: 1952 },
  { o: 'DNA\'nın çift sarmal yapısı tanımlandı', y: 1953 },
  { o: 'Yuri Gagarin uzaya çıkan ilk insan oldu', y: 1961 },
  { o: 'Türkiye\'de ilk yerli otomobil Devrim üretildi', y: 1961 },
  { o: 'Mimar Sinan Selimiye Camii\'ni tamamladı', y: 1575 }
);

K.atasozleri.push(
  { s: 'Bugünün işini ___ bırakma.', c: 'yarına' },
  { s: 'Sabrın sonu ___.', c: 'selamettir' },
  { s: 'Sütten ağzı yanan ___ üfleyerek yer.', c: 'yoğurdu' },
  { s: 'Ateş düştüğü yeri ___.', c: 'yakar' },
  { s: 'Balık baştan ___.', c: 'kokar' },
  { s: 'Damdan düşen halini damdan düşen ___.', c: 'bilir' },
  { s: 'Gülü seven ___ katlanır.', c: 'dikenine' },
  { s: 'Lafla peynir gemisi ___.', c: 'yürümez' },
  { s: 'Meyve veren ağacı ___.', c: 'taşlarlar' },
  { s: 'Su testisi su yolunda ___.', c: 'kırılır' },
  { s: 'Tencere yuvarlanmış ___ bulmuş.', c: 'kapağını' },
  { s: 'Yalancının mumu ___ kadar yanar.', c: 'yatsıya' },
  { s: 'Yuvayı dişi ___ yapar.', c: 'kuş' },
  { s: 'Armut dibine ___.', c: 'düşer' },
  { s: 'Kaz gelecek yerden ___ esirgenmez.', c: 'tavuk' },
  { s: 'Hatasız ___ olmaz.', c: 'kul' },
  { s: 'Ak koyunun kara ___ da olur.', c: 'kuzusu' },
  { s: 'Rüzgâr eken ___ biçer.', c: 'fırtına' }
);
K.atasozleri.push(
  { s: 'Aç ayı ___.', c: 'oynamaz' },
  { s: 'Dereyi görmeden paçaları ___.', c: 'sıvama' },
  { s: 'Eski dost ___ olmaz.', c: 'düşman' }
);

K.kimbu.push(
  { c: ['1902\'de Selanik\'te doğdum.', 'Türk şiirinde serbest ölçünün öncülerindenim.', 'Hayatımın son yıllarını Moskova\'da geçirdim.', '"Memleketimden İnsan Manzaraları" benim eserimdir.'], o: ['Nazım Hikmet', 'Orhan Veli Kanık', 'Ahmed Arif', 'Attilâ İlhan'] },
  { c: ['Sivas\'ın Şarkışla ilçesinde doğdum.', 'Çocukken geçirdiğim çiçek hastalığı yüzünden gözlerimi kaybettim.', 'Sazımla köy köy dolaşıp türküler söyledim.', '"Uzun ince bir yoldayım" dizesi benimdir.'], o: ['Âşık Veysel', 'Neşet Ertaş', 'Pir Sultan Abdal', 'Karacaoğlan'] },
  { c: ['16. ve 17. yüzyıllarda İngiltere\'de yaşadım.', 'Stratford-upon-Avon\'da doğdum.', 'Oyunlarım Londra\'daki Globe Tiyatrosu\'nda sahnelendi.', '"Hamlet" ve "Romeo ve Juliet" benim eserlerimdir.'], o: ['William Shakespeare', 'Charles Dickens', 'Christopher Marlowe', 'John Milton'] },
  { c: ['Almanya\'da doğdum.', '1921 Nobel Fizik Ödülü\'nü aldım.', 'En ünlü denklemim E=mc²\'dir.', 'Görelilik kuramını geliştirdim.'], o: ['Albert Einstein', 'Isaac Newton', 'Max Planck', 'Niels Bohr'] },
  { c: ['Çok genç yaşta tahta çıktım.', 'Rumeli Hisarı\'nı yaptırdım.', 'Gemileri karadan yürüttüm.', '1453\'te İstanbul\'u fethettim.'], o: ['Fatih Sultan Mehmet', 'Yavuz Sultan Selim', 'Kanuni Sultan Süleyman', 'II. Murad'] },
  { c: ['Buhara yakınlarında doğdum.', 'Hem hekim hem filozoftum.', 'Batı\'da Avicenna adıyla tanındım.', '"El-Kanun fi\'t-Tıb" benim eserimdir.'], o: ['İbn-i Sina', 'Farabi', 'Biruni', 'Harezmi'] },
  { c: ['Kurtuluş Savaşı\'na bizzat katıldım.', '1919\'da Sultanahmet mitinginde konuşma yaptım.', '"Ateşten Gömlek" romanımı savaş yıllarından yola çıkarak yazdım.', '"Sinekli Bakkal" da benim eserimdir.'], o: ['Halide Edib Adıvar', 'Nezihe Muhiddin', 'Fatma Aliye', 'Sabiha Gökçen'] },
  { c: ['Darüşşafaka\'da okudum ve öğretmenlik yaptım.', 'Anadolu\'yu dolaşan bir öğretmeni anlatan romanım çok sevildi.', 'Romanım defalarca diziye ve filme uyarlandı.', 'O romanın kahramanı Feride\'dir.'], o: ['Reşat Nuri Güntekin', 'Yakup Kadri Karaosmanoğlu', 'Ömer Seyfettin', 'Refik Halit Karay'] }
);

K.dy.push(
  { s: 'Hititlerin başkenti Hattuşa Çorum\'dadır.', d: true },
  { s: 'İstiklal Marşı\'nı Namık Kemal yazmıştır.', d: false },
  { s: 'Van Gölü sodalı bir göldür.', d: true },
  { s: 'Merkür Güneş Sistemi\'nin en büyük gezegenidir.', d: false },
  { s: 'Kanuni Sultan Süleyman en uzun süre tahtta kalan Osmanlı padişahıdır.', d: true },
  { s: 'Ney nefesli bir çalgıdır.', d: true },
  { s: 'Eyfel Kulesi Londra\'dadır.', d: false },
  { s: 'Deri insan vücudunun en büyük organıdır.', d: true },
  { s: 'Ay\'a ilk ayak basan insan Yuri Gagarin\'dir.', d: false },
  { s: 'Nevruz 21 Mart\'ta kutlanır.', d: true },
  { s: 'Sushi Çin mutfağına aittir.', d: false },
  { s: '"Algoritma" kelimesi Harezmi\'nin adından gelir.', d: true },
  { s: 'Selimiye Camii İstanbul\'dadır.', d: false },
  { s: 'Zeybek, Ege yöresine ait bir halk oyunudur.', d: true },
  { s: 'Atmosferde en çok bulunan gaz oksijendir.', d: false },
  { s: 'Türkiye\'nin ikinci cumhurbaşkanı İsmet İnönü\'dür.', d: true },
  { s: '"Tutunamayanlar" Orhan Pamuk\'un romanıdır.', d: false },
  { s: 'Rönesans İtalya\'da başladı.', d: true },
  { s: 'Vatikan dünyanın en küçük ülkesidir.', d: true },
  { s: 'Çanakkale Deniz Zaferi 18 Mart 1915\'te kazanıldı.', d: true },
  { s: 'Kilimanjaro Güney Amerika\'dadır.', d: false },
  { s: 'Elmas karbondan oluşur.', d: true },
  { s: '"Hamlet"i Victor Hugo yazmıştır.', d: false },
  { s: 'Mehter dünyanın en eski askerî bandolarından biridir.', d: true },
  { s: 'Kayseri mantısıyla ünlüdür.', d: true },
  { s: 'Kimchi Japonya\'nın ulusal yemeğidir.', d: false },
  { s: 'Lozan Antlaşması 1923\'te imzalandı.', d: true },
  { s: 'Penisilini Louis Pasteur keşfetmiştir.', d: false },
  { s: 'Sultanahmet Camii\'nin mimarı Mimar Sinan\'dır.', d: false },
  { s: 'Gökçeada Türkiye\'nin en büyük adasıdır.', d: true }
);
})();
