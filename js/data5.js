// Kültürlen ek içerik paketi 4: kategori başına 30 yeni soru, yeni kişiler, ifadeler, atasözleri, yıllar ve eşleştirmeler.
// İlk seçenek her zaman doğru cevaptır; oyun seçenekleri karıştırır.
(() => {
const K = window.KD;
const q = (k, list) => list.forEach(([soru, o, n]) => K.sorular.push({ k, q: soru, o, n }));

q('tarih', [
  ['Türk tarihinde "Türk" adının geçtiği ilk Türkçe yazılı belgeler hangileridir?', ['Orhun Yazıtları', 'Divanu Lügati\'t-Türk', 'Kutadgu Bilig', 'Dede Korkut Hikâyeleri'], 'Göktürk Kağanlığı döneminde 8. yüzyılda dikildiler.'],
  ['Talas Savaşı (751) hangi iki güç arasında yapıldı?', ['Abbasiler ve Çin', 'Bizans ve Sasaniler', 'Emeviler ve Bizans', 'Göktürkler ve Moğollar'], 'Kâğıt yapımının batıya yayılmasında rol oynadığı anlatılır.'],
  ['Osmanlı Devleti\'nin ilk başkenti olarak kabul edilen şehir hangisidir?', ['Söğüt', 'Bursa', 'Edirne', 'İznik']],
  ['Osmanlı\'da ilk düzenli ordu olan Yeniçeri Ocağı hangi padişah döneminde kuruldu?', ['I. Murad', 'Orhan Bey', 'Yıldırım Bayezid', 'II. Murad']],
  ['Mohaç Meydan Muharebesi (1526) hangi devletle yapıldı?', ['Macar Krallığı', 'Venedik', 'Lehistan', 'Avusturya Arşidüklüğü']],
  ['Osmanlı\'nın "Duraklama Dönemi"ne giriş için sıklıkla gösterilen antlaşma hangisidir?', ['Zitvatorok Antlaşması', 'Karlofça Antlaşması', 'Pasarofça Antlaşması', 'Küçük Kaynarca Antlaşması']],
  ['Osmanlı Devleti\'nin ilk kez büyük toprak kaybettiği antlaşma hangisidir?', ['Karlofça Antlaşması', 'Zitvatorok Antlaşması', 'Bükreş Antlaşması', 'Edirne Antlaşması'], '1699\'da imzalandı.'],
  ['Lale Devri hangi olayla sona erdi?', ['Patrona Halil İsyanı', 'Kabakçı Mustafa İsyanı', 'Vaka-i Hayriye', 'Kuleli Vakası']],
  ['Yeniçeri Ocağı\'nın kaldırılmasına ne ad verilir?', ['Vaka-i Hayriye', 'Vaka-i Vakvakiye', 'Sened-i İttifak', 'Nizam-ı Cedid']],
  ['Osmanlı\'da ilk anayasa olan Kanun-i Esasi hangi yıl ilan edildi?', ['1876', '1839', '1908', '1856']],
  ['Tanzimat Fermanı\'nı okuyan devlet adamı kimdir?', ['Mustafa Reşid Paşa', 'Ali Paşa', 'Fuad Paşa', 'Mithat Paşa']],
  ['Misak-ı Milli hangi meclis tarafından kabul edildi?', ['Son Osmanlı Mebusan Meclisi', 'TBMM', 'Sivas Kongresi heyeti', 'Erzurum Kongresi heyeti']],
  ['Kurtuluş Savaşı\'nda Doğu Cephesi\'nin komutanı kimdi?', ['Kâzım Karabekir', 'Ali Fuat Cebesoy', 'Refet Bele', 'Fahrettin Altay']],
  ['Büyük Taarruz hangi yıl başladı?', ['1922', '1921', '1920', '1923']],
  ['Kadınlara milletvekili seçme ve seçilme hakkı hangi yıl tanındı?', ['1934', '1930', '1926', '1946']],
  ['Türkiye NATO\'ya hangi yıl üye oldu?', ['1952', '1949', '1945', '1960']],
  ['Antik dünyanın yedi harikasından biri olan Artemis Tapınağı hangi antik kentteydi?', ['Efes', 'Bergama', 'Milet', 'Halikarnas']],
  ['Halikarnas Mozolesi bugünkü hangi ilçemizdeydi?', ['Bodrum', 'Marmaris', 'Didim', 'Kuşadası']],
  ['Lidyalılar hangi buluşla tanınır?', ['Parayı ilk kullanmaları', 'Çivi yazısı', 'Alfabe', 'Takvim'], 'Elektron alaşımından ilk sikkeleri bastılar.'],
  ['Urartuların başkenti Tuşpa bugün hangi ilimizdedir?', ['Van', 'Erzurum', 'Ağrı', 'Bitlis']],
  ['Frigya\'nın efsanevi kralı Midas\'ın dokunduğu her şeyin neye dönüştüğü anlatılır?', ['Altına', 'Taşa', 'Buza', 'Kuma']],
]);

q('cografya', [
  ['Türkiye\'nin en uzun nehri hangisidir?', ['Kızılırmak', 'Fırat', 'Sakarya', 'Yeşilırmak'], 'Kaynağı ve denize döküldüğü yer Türkiye sınırları içindedir.'],
  ['Hangi ilimiz hem Karadeniz hem Marmara Denizi\'ne kıyısı olan bir ildir?', ['İstanbul', 'Kocaeli', 'Sakarya', 'Tekirdağ']],
  ['Ölüdeniz hangi ilçededir?', ['Fethiye', 'Kaş', 'Bodrum', 'Datça']],
  ['Çukurova\'nın en büyük şehri hangisidir?', ['Adana', 'Mersin', 'Osmaniye', 'Hatay']],
  ['İstanbul Boğazı hangi iki denizi birbirine bağlar?', ['Karadeniz ve Marmara', 'Marmara ve Ege', 'Ege ve Akdeniz', 'Karadeniz ve Azak']],
  ['Dünyanın en büyük çölü (kutup çölleri hariç) hangisidir?', ['Sahra Çölü', 'Gobi Çölü', 'Kalahari Çölü', 'Arabistan Çölü']],
  ['And Dağları hangi kıtadadır?', ['Güney Amerika', 'Kuzey Amerika', 'Afrika', 'Asya']],
  ['Brezilya\'nın başkenti neresidir?', ['Brasília', 'Rio de Janeiro', 'São Paulo', 'Salvador']],
  ['Azerbaycan\'ın başkenti neresidir?', ['Bakü', 'Gence', 'Nahçıvan', 'Şuşa']],
  ['Hangi ülke hem Avrupa\'da hem Asya\'da toprağı olan ülkelerdendir?', ['Rusya', 'Ukrayna', 'İran', 'Moğolistan']],
  ['Ekvator çizgisi hangi kıtadan geçmez?', ['Avrupa', 'Afrika', 'Güney Amerika', 'Asya']],
  ['Niagara Şelalesi hangi iki ülkenin sınırındadır?', ['ABD ve Kanada', 'ABD ve Meksika', 'Brezilya ve Arjantin', 'Kanada ve Grönland']],
  ['Volga Nehri hangi denize dökülür?', ['Hazar Denizi', 'Karadeniz', 'Baltık Denizi', 'Azak Denizi']],
  ['Kilimanjaro Dağı hangi ülkededir?', ['Tanzanya', 'Kenya', 'Etiyopya', 'Uganda']],
  ['Türkiye\'nin en batı ucu hangi burundur?', ['Bababurnu', 'Sinop İnceburun', 'Anamur Burnu', 'Karaburun']],
  ['Kaçkar Dağları hangi bölgemizdedir?', ['Karadeniz', 'Doğu Anadolu', 'İç Anadolu', 'Akdeniz']]
]);

q('edebiyat', [
  ['"Sefiller" romanının kahramanı kimdir?', ['Jean Valjean', 'Edmond Dantès', 'Julien Sorel', 'Raskolnikov']],
  ['"Suç ve Ceza" romanının yazarı kimdir?', ['Fyodor Dostoyevski', 'Lev Tolstoy', 'Anton Çehov', 'Nikolay Gogol']],
  ['"Savaş ve Barış" kimin eseridir?', ['Lev Tolstoy', 'Fyodor Dostoyevski', 'İvan Turgenyev', 'Maksim Gorki']],
  ['"Romeo ve Juliet" kimin eseridir?', ['William Shakespeare', 'Christopher Marlowe', 'Molière', 'Goethe']],
  ['"Faust" adlı eserin yazarı kimdir?', ['Johann Wolfgang von Goethe', 'Friedrich Schiller', 'Heinrich Heine', 'Thomas Mann']],
  ['"Dönüşüm" adlı öykünün yazarı kimdir?', ['Franz Kafka', 'Stefan Zweig', 'Hermann Hesse', 'Thomas Mann']],
  ['"Yüzyıllık Yalnızlık" kimin romanıdır?', ['Gabriel García Márquez', 'Mario Vargas Llosa', 'Jorge Luis Borges', 'Pablo Neruda']],
  ['"Çalıkuşu" romanının kahramanının adı nedir?', ['Feride', 'Bihter', 'Nermin', 'Leyla']],
  ['"Kuyucaklı Yusuf" romanının yazarı kimdir?', ['Sabahattin Ali', 'Yaşar Kemal', 'Orhan Kemal', 'Kemal Tahir']],
  ['"İnce Memed" romanının yazarı kimdir?', ['Yaşar Kemal', 'Orhan Kemal', 'Fakir Baykurt', 'Kemal Tahir']],
  ['"Benim Adım Kırmızı" romanının yazarı kimdir?', ['Orhan Pamuk', 'Elif Şafak', 'Ahmet Ümit', 'Zülfü Livaneli']],
  ['"Sinekli Bakkal" romanının yazarı kimdir?', ['Halide Edib Adıvar', 'Reşat Nuri Güntekin', 'Peyami Safa', 'Sabahattin Ali']],
  ['"Otuz Beş Yaş" şiirinin şairi kimdir?', ['Cahit Sıtkı Tarancı', 'Necip Fazıl Kısakürek', 'Orhan Veli Kanık', 'Ziya Osman Saba']],
  ['"Kaldırımlar" şiirinin şairi kimdir?', ['Necip Fazıl Kısakürek', 'Nazım Hikmet', 'Cahit Sıtkı Tarancı', 'Faruk Nafiz Çamlıbel']],
  ['Garip akımının (Birinci Yeni) öncü şairlerinden biri hangisidir?', ['Orhan Veli Kanık', 'Cemal Süreya', 'Attilâ İlhan', 'Necip Fazıl Kısakürek']],
  ['İkinci Yeni şiirinin önemli isimlerinden biri hangisidir?', ['Cemal Süreya', 'Orhan Veli Kanık', 'Melih Cevdet Anday', 'Faruk Nafiz Çamlıbel']],
  ['Divan edebiyatında beyitlerden oluşan, aşk ve güzellik konulu kısa nazım biçimi hangisidir?', ['Gazel', 'Kaside', 'Mesnevi', 'Rubai']],
  ['Halk edebiyatında hece ölçüsüyle ve dörtlüklerle yazılan, aşk konulu şiir türü hangisidir?', ['Güzelleme', 'Koçaklama', 'Taşlama', 'Ağıt']],
  ['"Keloğlan" hangi tür anlatıların tanınmış kahramanıdır?', ['Masal', 'Destan', 'Mesnevi', 'Tezkire']]
]);

q('sanat', [
  ['"Mona Lisa" tablosu hangi müzede sergilenir?', ['Louvre Müzesi', 'Prado Müzesi', 'Uffizi Galerisi', 'British Museum']],
  ['"Yıldızlı Gece" tablosunun ressamı kimdir?', ['Vincent van Gogh', 'Claude Monet', 'Paul Gauguin', 'Paul Cézanne']],
  ['"Guernica" tablosunun ressamı kimdir?', ['Pablo Picasso', 'Salvador Dalí', 'Joan Miró', 'Francisco Goya']],
  ['"Venüs\'ün Doğuşu" tablosunun ressamı kimdir?', ['Sandro Botticelli', 'Tiziano', 'Raffaello', 'Caravaggio']],
  ['Empresyonizm akımına adını veren tablo kimindir?', ['Claude Monet', 'Édouard Manet', 'Edgar Degas', 'Auguste Renoir'], '"İzlenim, Gün Doğumu" tablosu.'],
  ['Türk resminde "1914 Kuşağı"nın önde gelen ressamlarından biri hangisidir?', ['İbrahim Çallı', 'Bedri Rahmi Eyüboğlu', 'Fikret Mualla', 'Abidin Dino']],
  ['Türkiye\'nin ilk opera bestecisi olarak bilinen ve "Özsoy" operasını besteleyen kimdir?', ['Ahmet Adnan Saygun', 'Ulvi Cemal Erkin', 'Cemal Reşit Rey', 'Hasan Ferit Alnar']],
  ['"Türk Beşleri" hangi sanat alanındaki bir gruptur?', ['Müzik', 'Resim', 'Heykel', 'Mimarlık']],
  ['Bağlamanın küçük boyutlu türü hangisidir?', ['Cura', 'Divan sazı', 'Meydan sazı', 'Kopuz']],
  ['Kemençe hangi tür çalgıdır?', ['Yaylı', 'Üflemeli', 'Vurmalı', 'Tuşlu']],
  ['"Ay Işığı Sonatı"nın bestecisi kimdir?', ['Ludwig van Beethoven', 'Frédéric Chopin', 'Franz Schubert', 'Robert Schumann']],
  ['"Sihirli Flüt" operasının bestecisi kimdir?', ['Wolfgang Amadeus Mozart', 'Giuseppe Verdi', 'Richard Wagner', 'Giacomo Puccini']],
  ['"Türk Marşı" (Alla Turca) bölümüyle bilinen piyano sonatı kimindir?', ['Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Franz Liszt', 'Johannes Brahms']],
  ['Hangi sanatçı "Kral" lakabıyla anılan rock\'n roll şarkıcısıdır?', ['Elvis Presley', 'Chuck Berry', 'Little Richard', 'Buddy Holly']],
  ['Barış Manço\'nun yıllarca sunduğu çocuk programının adı nedir?', ['7\'den 77\'ye', 'Bizim Ev', 'Susam Sokağı', 'Çocuk Saati']],
  ['Selimiye Camii\'nin bulunduğu şehir hangisidir?', ['Edirne', 'İstanbul', 'Bursa', 'Konya']],
  ['Ayasofya ilk olarak hangi imparator döneminde bugünkü haliyle inşa edildi?', ['Justinianus', 'Konstantinos', 'Theodosius', 'Herakleios']],
  ['Taç Mahal hangi ülkededir?', ['Hindistan', 'Pakistan', 'İran', 'Bangladeş']],
  ['Sinemada Oscar ödülünü dağıtan akademi hangi ülkededir?', ['ABD', 'Fransa', 'İngiltere', 'İtalya']],
  ['"Yol" filmiyle Cannes\'da Altın Palmiye kazanan Türk yönetmen kimdir?', ['Yılmaz Güney', 'Nuri Bilge Ceylan', 'Metin Erksan', 'Ömer Kavur']],
  ['"Kış Uykusu" filmiyle Altın Palmiye kazanan yönetmen kimdir?', ['Nuri Bilge Ceylan', 'Fatih Akın', 'Semih Kaplanoğlu', 'Zeki Demirkubuz']]
]);

q('bilim', [
  ['Işık hızı saniyede yaklaşık kaç kilometredir?', ['300.000', '30.000', '3.000.000', '150.000']],
  ['Kimya Nobel ödülü alan Türk bilim insanı kimdir?', ['Aziz Sancar', 'Cahit Arf', 'Gazi Yaşargil', 'Feza Gürsey']],
  ['Periyodik tabloyu düzenleyen bilim insanı kimdir?', ['Dmitri Mendeleyev', 'Antoine Lavoisier', 'John Dalton', 'Niels Bohr']],
  ['Altının kimyasal simgesi nedir?', ['Au', 'Ag', 'Al', 'Fe']],
  ['Gümüşün kimyasal simgesi nedir?', ['Ag', 'Au', 'Gm', 'Si']],
  ['Havanın yaklaşık yüzde 78\'ini hangi gaz oluşturur?', ['Azot', 'Oksijen', 'Karbondioksit', 'Argon']],
  ['Kanın vücutta dolaştığını ilk ayrıntılı açıklayan bilim insanı kimdir?', ['William Harvey', 'Louis Pasteur', 'Robert Koch', 'Edward Jenner']],
  ['Penisilini keşfeden bilim insanı kimdir?', ['Alexander Fleming', 'Louis Pasteur', 'Marie Curie', 'Joseph Lister']],
  ['DNA\'nın çift sarmal yapısını tanımlayan ikili kimdir?', ['Watson ve Crick', 'Pierre ve Marie Curie', 'Wright kardeşler', 'Lumière kardeşler']],
  ['Telefonu icat ettiği kabul edilen kişi kimdir?', ['Alexander Graham Bell', 'Thomas Edison', 'Nikola Tesla', 'Guglielmo Marconi']],
  ['Matbaayı Avrupa\'da yaygınlaştıran kişi kimdir?', ['Johannes Gutenberg', 'İbrahim Müteferrika', 'Leonardo da Vinci', 'Galileo Galilei']],
  ['Dünya\'nın Güneş etrafında döndüğünü savunan güneş merkezli modelin sahibi kimdir?', ['Nikolaus Kopernik', 'Batlamyus', 'Aristoteles', 'Johannes Kepler']],
  ['Bir dik üçgende kenarlar arasındaki ünlü bağıntı kimin adıyla bilinir?', ['Pisagor', 'Öklid', 'Arşimet', 'Tales']],
  ['Bir çemberin çevresinin çapına oranı hangi sayıdır?', ['Pi', 'e', 'Altın oran', 'Karekök 2']],
  ['Cebirin kurucularından sayılan ve adı "algoritma" kelimesine kaynaklık eden bilgin kimdir?', ['Harezmi', 'İbn-i Sina', 'Farabi', 'Biruni']],
  ['Suyun donma noktası kaç santigrat derecedir?', ['0', '4', '-10', '32']],
  ['Ses hangi ortamda yayılamaz?', ['Boşlukta', 'Suda', 'Havada', 'Demirde']],
  ['Bir yıl Dünya\'nın neyi tamamlama süresidir?', ['Güneş etrafında bir turu', 'Kendi ekseni etrafında bir turu', 'Ay\'ın Dünya etrafında bir turu', 'Güneş\'in kendi etrafında bir turu']],
  ['Bal arılarının bal yaptığı altıgen gözlere ne ad verilir?', ['Petek', 'Kovan', 'Ana arı', 'Polen']]
]);

q('gelenek', [
  ['Hıdrellez\'de dilek tutup gül dalına ne asılır?', ['Dilek kâğıdı ya da bez', 'Nazar boncuğu', 'Kına', 'Mum']],
  ['Türk düğün geleneğinde gelinin ellerine kına yakılan geceye ne denir?', ['Kına gecesi', 'Söz', 'Nişan', 'Kız isteme']],
  ['Kız isteme geleneğinde damada genellikle ne ikram edildiği anlatılır?', ['Tuzlu kahve', 'Şerbet', 'Ayran', 'Boza']],
  ['Bayramlarda büyüklerin elini öpen çocuklara ne verilir?', ['Bayram harçlığı', 'Kına', 'Nazar boncuğu', 'Tespih']],
  ['Ramazan\'da sahur vakti sokakları dolaşıp mani söyleyerek insanları uyandıran kişiye ne denir?', ['Ramazan davulcusu', 'Bekçi', 'Meddah', 'Sakallı']],
  ['Karagöz oyununda Karagöz\'ün eğitimli ve kibar konuşan arkadaşı kimdir?', ['Hacivat', 'Tuzsuz Deli Bekir', 'Kavuklu', 'Pişekar']],
  ['Ortaoyununda oyunu yöneten karakter kimdir?', ['Pişekar', 'Hacivat', 'Kavuklu', 'Zenne']],
  ['Ebru sanatında boyalar hangi yüzeye serpilir?', ['Kitreli su', 'Kâğıt', 'Kumaş', 'Cam']],
  ['Hat sanatında kullanılan geleneksel kalem neyden yapılır?', ['Kamış', 'Kuş tüyü', 'Kemik', 'Bakır']],
  ['Çini sanatıyla en çok anılan şehirlerden biri hangisidir?', ['Kütahya', 'Sivas', 'Kars', 'Ordu']],
  ['Halı ve kilim dokumada kullanılan dikey düzeneğe ne ad verilir?', ['Tezgâh', 'Çıkrık', 'Kirman', 'Kasnak']],
  ['"Bursa" denince akla gelen döner türü hangisidir?', ['İskender kebap', 'Adana kebap', 'Tantuni', 'Cağ kebabı']],
  ['Cağ kebabı hangi ilimizle özdeşleşmiştir?', ['Erzurum', 'Bursa', 'Gaziantep', 'Konya']],
  ['Tantuni hangi ilimizin yöresel lezzetidir?', ['Mersin', 'Adana', 'Hatay', 'Antalya']],
  ['Etli ekmek hangi ilimizle özdeşleşmiştir?', ['Konya', 'Kayseri', 'Niğde', 'Aksaray']],
  ['Künefe en çok hangi ilimizle anılır?', ['Hatay', 'Gaziantep', 'Adana', 'Şanlıurfa']],
  ['Hamsili pilav hangi bölgenin mutfağına aittir?', ['Karadeniz', 'Ege', 'Akdeniz', 'Güneydoğu Anadolu']],
  ['Kaymak ve sucuğuyla da ünlü olan, lokumuyla tanınan il hangisidir?', ['Afyonkarahisar', 'Bolu', 'Kastamonu', 'Isparta']],
  ['Gül yağı ve gül suyuyla ünlü il hangisidir?', ['Isparta', 'Burdur', 'Denizli', 'Uşak']],
  ['Kestane şekeriyle ünlü il hangisidir?', ['Bursa', 'Bilecik', 'Sakarya', 'Balıkesir']],
  ['Simit İzmir\'de genellikle hangi adla anılır?', ['Gevrek', 'Çörek', 'Açma', 'Poğaça']],
  ['Aşure geleneksel olarak hangi ayda pişirilip komşulara dağıtılır?', ['Muharrem', 'Ramazan', 'Şevval', 'Recep']],
  ['Türk kahvesi geleneksel olarak hangi kapta pişirilir?', ['Cezve', 'Semaver', 'Demlik', 'Güğüm']],
  ['Çay demlemek için kullanılan iki katlı düzeneğe ne denir?', ['Çaydanlık', 'Cezve', 'Kahve değirmeni', 'Ibrik']],
  ['Yağlı güreşte pehlivanların giydiği deri pantolona ne ad verilir?', ['Kispet', 'Şalvar', 'Potur', 'Zıpka']],
  ['Atlıların birbirine değnek fırlattığı geleneksel Türk sporunun adı nedir?', ['Cirit', 'Çöğen', 'Kökbörü', 'Gülle']],
]);

q('tarih', [
  ['Büyük Selçuklu Devleti\'nin kurucusu kimdir?', ['Tuğrul Bey', 'Alp Arslan', 'Melikşah', 'Sultan Sencer']],
  ['Dandanakan Savaşı (1040) hangi devletle yapıldı?', ['Gazneliler', 'Bizans', 'Abbasiler', 'Karahanlılar']],
  ['"Siyasetname" adlı eseri yazan Selçuklu veziri kimdir?', ['Nizamülmülk', 'Sadeddin Köpek', 'Kemaleddin Ahmed', 'Sahib Ata']],
  ['Osmanlı\'da ilk Osmanlı parası (akçe) hangi padişah döneminde basıldı?', ['Orhan Bey', 'Osman Bey', 'I. Murad', 'Yıldırım Bayezid']],
  ['Niğbolu Savaşı (1396) hangi padişah döneminde kazanıldı?', ['Yıldırım Bayezid', 'I. Murad', 'Çelebi Mehmed', 'II. Murad']],
  ['Osmanlı\'da "Fetret Devri" hangi savaştan sonra yaşandı?', ['Ankara Savaşı', 'Kosova Savaşı', 'Varna Savaşı', 'Otlukbeli Savaşı']],
  ['Otlukbeli Savaşı\'nda (1473) Fatih Sultan Mehmet kimi yendi?', ['Uzun Hasan', 'Şah İsmail', 'Timur', 'Kadı Burhaneddin']],
  ['Mercidabık (1516) ve Ridaniye (1517) savaşları hangi devlete karşı yapıldı?', ['Memlükler', 'Safeviler', 'Venedik', 'Portekiz']],
  ['Osmanlı\'da ilk matbaayı kuran Türk kimdir?', ['İbrahim Müteferrika', 'Katip Çelebi', 'Evliya Çelebi', 'Naima']],
  ['Islahat Fermanı hangi yıl ilan edildi?', ['1856', '1839', '1876', '1908']],
  ['TBMM\'nin ilk başkanı kimdir?', ['Mustafa Kemal Atatürk', 'İsmet İnönü', 'Fevzi Çakmak', 'Rauf Orbay']]
]);

q('cografya', [
  ['Türkiye\'nin en yüksek şelalesi olarak bilinen Tortum Şelalesi hangi ildedir?', ['Erzurum', 'Artvin', 'Kars', 'Ağrı']],
  ['Manavgat Şelalesi hangi ildedir?', ['Antalya', 'Mersin', 'Muğla', 'Isparta']],
  ['Nemrut Krater Gölü hangi ildedir?', ['Bitlis', 'Van', 'Adıyaman', 'Muş']],
  ['Abant Gölü hangi ildedir?', ['Bolu', 'Düzce', 'Sakarya', 'Kastamonu']],
  ['Kuş cenneti olarak bilinen Manyas (Kuş) Gölü hangi ildedir?', ['Balıkesir', 'Bursa', 'Çanakkale', 'Kütahya']],
  ['Bozcaada hangi denizdedir?', ['Ege Denizi', 'Marmara Denizi', 'Akdeniz', 'Karadeniz']],
  ['Türkiye\'nin en güney ucu hangi ildedir?', ['Mersin (Anamur)', 'Hatay', 'Antalya', 'Muğla']],
  ['Ergene Havzası hangi bölgemizdedir?', ['Marmara', 'Ege', 'Karadeniz', 'İç Anadolu']],
  ['Seyhan ve Ceyhan nehirlerinin oluşturduğu ova hangisidir?', ['Çukurova', 'Amik Ovası', 'Harran Ovası', 'Konya Ovası']],
  ['Harran Ovası hangi ildedir?', ['Şanlıurfa', 'Mardin', 'Diyarbakır', 'Adıyaman']],
  ['Hangi ülkenin bayrağında akçaağaç yaprağı vardır?', ['Kanada', 'Japonya', 'Lübnan', 'İsviçre']],
  ['Dünyanın en kalabalık şehirlerinden Tokyo hangi ülkededir?', ['Japonya', 'Çin', 'Güney Kore', 'Tayland']],
  ['Bin Göller Ülkesi olarak anılan ülke hangisidir?', ['Finlandiya', 'Norveç', 'İsveç', 'Kanada']]
]);

q('edebiyat', [
  ['"Kutadgu Bilig" adlı eserin yazarı kimdir?', ['Yusuf Has Hacib', 'Kaşgarlı Mahmud', 'Edip Ahmet Yükneki', 'Ahmet Yesevi']],
  ['"Divanu Lügati\'t-Türk" adlı eserin yazarı kimdir?', ['Kaşgarlı Mahmud', 'Yusuf Has Hacib', 'Ali Şir Nevai', 'Ebulgazi Bahadır Han']],
  ['"Atabetü\'l-Hakayık" adlı eserin yazarı kimdir?', ['Edip Ahmet Yükneki', 'Ahmet Yesevi', 'Kaşgarlı Mahmud', 'Yunus Emre']],
  ['"Divan-ı Hikmet" kimin eseridir?', ['Ahmet Yesevi', 'Yunus Emre', 'Hacı Bektaş Veli', 'Mevlana']],
  ['"Muhakemetü\'l-Lügateyn" ile Türkçeyi Farsçayla karşılaştıran şair kimdir?', ['Ali Şir Nevai', 'Fuzuli', 'Baki', 'Nedim']],
  ['"Hüsn ü Aşk" mesnevisinin şairi kimdir?', ['Şeyh Galip', 'Fuzuli', 'Nabi', 'Nefi']],
  ['Lale Devri\'nin ünlü şairi, şarkılarıyla tanınan kimdir?', ['Nedim', 'Baki', 'Nefi', 'Nabi']],
  ['"Seyahatname" adlı eserin yazarı kimdir?', ['Evliya Çelebi', 'Katip Çelebi', 'Piri Reis', 'Seydi Ali Reis']],
  ['"Kitab-ı Bahriye" adlı denizcilik kitabının yazarı kimdir?', ['Piri Reis', 'Seydi Ali Reis', 'Barbaros Hayreddin', 'Katip Çelebi']],
  ['"Şair Evlenmesi" adlı oyunun yazarı kimdir?', ['Şinasi', 'Namık Kemal', 'Ziya Paşa', 'Ahmet Vefik Paşa']],
  ['"Vatan yahut Silistre" oyununun yazarı kimdir?', ['Namık Kemal', 'Şinasi', 'Abdülhak Hamit Tarhan', 'Recaizade Mahmut Ekrem']],
]);

q('sanat', [
  ['Hat sanatında harflerin ölçüsünü belirlemek için kullanılan birim nedir?', ['Nokta', 'Arşın', 'Parmak', 'Kulaç']],
  ['Minyatür sanatının Osmanlı\'daki en ünlü ustalarından biri kimdir?', ['Levni', 'Itri', 'Dede Efendi', 'Hafız Osman']],
  ['"Neva Kâr" gibi eserleriyle tanınan klasik Türk müziği bestecisi kimdir?', ['Itri', 'Levni', 'Hafız Osman', 'Matrakçı Nasuh']],
  ['"Matrakçı Nasuh" hangi alanda eserleriyle tanınır?', ['Şehir tasvirli minyatürler', 'Hat sanatı', 'Ebru sanatı', 'Bestecilik']],
  ['"Bale" sanatının en bilinen ayakkabısı nedir?', ['Puant', 'Step ayakkabısı', 'Çarık', 'Mokasen']],
  ['Bir orkestrayı yöneten kişiye ne ad verilir?', ['Şef', 'Solist', 'Konsertmayster', 'Koro üyesi']],
  ['Notalarda en kalın sesleri yazmak için kullanılan anahtar hangisidir?', ['Fa anahtarı', 'Sol anahtarı', 'Do anahtarı', 'Re anahtarı']],
  ['Piyanoda kaç tuş bulunur (standart)?', ['88', '76', '64', '100']],
  ['"Bolero" adlı eserin bestecisi kimdir?', ['Maurice Ravel', 'Claude Debussy', 'Erik Satie', 'Camille Saint-Saëns']],
  ['"Düşünen Adam" heykelinin sanatçısı kimdir?', ['Auguste Rodin', 'Michelangelo', 'Donatello', 'Bernini']],
  ['"Davut" heykelinin en ünlü versiyonunu yapan sanatçı kimdir?', ['Michelangelo', 'Donatello', 'Rodin', 'Bernini']],
  ['Ankara\'daki Anıtkabir\'in mimarlarından biri kimdir?', ['Emin Onat', 'Mimar Kemaleddin', 'Sedad Hakkı Eldem', 'Vedat Tek']],
  ['"Selvi Boylum Al Yazmalım" filminin yönetmeni kimdir?', ['Atıf Yılmaz', 'Ertem Eğilmez', 'Lütfi Akad', 'Halit Refiğ']]
]);

q('bilim', [
  ['Hidrojenin atom numarası kaçtır?', ['1', '2', '8', '6']],
  ['Sofra tuzunun kimyasal adı nedir?', ['Sodyum klorür', 'Kalsiyum karbonat', 'Potasyum nitrat', 'Sodyum bikarbonat']],
  ['pH değeri 7\'den küçük olan çözeltiler nasıl adlandırılır?', ['Asidik', 'Bazik', 'Nötr', 'Tuzlu']],
  ['Bir cismin hızındaki değişimin zamana oranına ne denir?', ['İvme', 'Sürat', 'Momentum', 'Kuvvet']],
  ['Kan şekerini düzenleyen insülin hormonu hangi organdan salgılanır?', ['Pankreas', 'Karaciğer', 'Böbrek', 'Tiroit']],
  ['İnsanda kaç çift kromozom bulunur?', ['23', '22', '24', '46']],
  ['Bitki hücresini hayvan hücresinden ayıran yapılardan biri hangisidir?', ['Hücre duvarı', 'Hücre zarı', 'Çekirdek', 'Mitokondri']],
  ['Türk matematikçi Cahit Arf\'ın adı hangi kavramla anılır?', ['Arf değişmezi', 'Arf teoremi sabiti', 'Arf dizisi', 'Arf ölçeği']],
  ['Gökyüzünün mavi görünmesinin sebebi hangi olaydır?', ['Işığın saçılması', 'Işığın yansıması', 'Okyanusların yansıması', 'Ozon tabakasının rengi']],
  ['Bilgisayarda bilginin en küçük birimi hangisidir?', ['Bit', 'Bayt', 'Kilobayt', 'Piksel']]
]);

q('gelenek', [
  ['Geleneksel Türk evlerinde konuk ağırlanan en özenli odaya ne denir?', ['Başoda', 'Sofa', 'Hayat', 'Tabhane']],
  ['Asker uğurlamalarında askerin eline ne yakılması gelenektir?', ['Kına', 'Mum', 'Tütsü', 'Gülsuyu']],
  ['Yeni doğan bebeğe 40. gününde yapılan geleneğe ne denir?', ['Kırklama', 'Diş buğdayı', 'Beşik kertme', 'Ad koyma']],
  ['Bebeğin ilk dişi çıktığında yapılan geleneksel ikram hangisidir?', ['Diş buğdayı', 'Aşure', 'Lokma', 'Helva']],
  ['Bir yakının ölümünün ardından komşulara dağıtılması geleneksel olan tatlı hangisidir?', ['Helva', 'Baklava', 'Sütlaç', 'Kazandibi']],
  ['İzmir\'de hayır için dökülüp dağıtılan şerbetli hamur tatlısı hangisidir?', ['Lokma', 'Tulumba', 'Revani', 'Şekerpare']],
  ['Kahramanmaraş dondurmasını diğerlerinden ayıran ve kıvam veren madde nedir?', ['Salep', 'Nişasta', 'Jelatin', 'Pekmez']],
  ['Ayran ve kurutulmuş yoğurtla yapılan, buğdaylı geleneksel çorba hangisidir?', ['Yayla çorbası', 'Ezogelin', 'Tarhana', 'İşkembe']],
  ['Kurutulmuş yoğurt, un ve sebzelerle hazırlanıp kışa saklanan geleneksel çorbalık hangisidir?', ['Tarhana', 'Bulgur', 'Erişte', 'Göce']],
  ['Kayseri mantısıyla birlikte anılan, kıyma ile yapılan kat kat hamur işi hangisidir?', ['Yağlama', 'Börek', 'Lahmacun', 'Pide']],
  ['"Kol böreği", "su böreği", "sigara böreği" hangi yemek türünün çeşitleridir?', ['Börek', 'Pide', 'Mantı', 'Gözleme']],
  ['Karadeniz\'de mısır unuyla yapılan, peynir ve tereyağı ile hazırlanan yemek hangisidir?', ['Muhlama (kuymak)', 'Hamsikoli', 'Pişi', 'Kaygana']],
  ['Kars\'ın ünlü yöresel peynirlerinden biri hangisidir?', ['Gravyer', 'Tulum', 'Ezine', 'Otlu peynir']],
  ['Ezine peyniri hangi ilimizle anılır?', ['Çanakkale', 'Balıkesir', 'Edirne', 'Tekirdağ']],
  ['Tulum peyniri en çok hangi ilimizle özdeşleşir?', ['Erzincan', 'Kars', 'Trabzon', 'Bolu']]
]);

K.atasozleri.push(
  { s: 'Eşek hoşaftan ne ___.', c: 'anlar' },
  { s: 'Güneş balçıkla ___.', c: 'sıvanmaz' },
  { s: 'Haydan gelen ___ gider.', c: 'huya' },
  { s: 'Nerde hareket, orada ___.', c: 'bereket' },
  { s: 'Ölçmeden biçme, ___ söyleme.', c: 'düşünmeden' },
  { s: 'Tok açın halinden ___.', c: 'bilmez' },
);

K.yillar.push(
  { o: 'Dandanakan Savaşı', y: 1040 },
  { o: 'Niğbolu Savaşı', y: 1396 },
  { o: 'Otlukbeli Savaşı', y: 1473 },
  { o: 'Islahat Fermanı\'nın ilanı', y: 1856 },
  { o: 'Türkiye\'nin ilk astronotunun uzaya gitmesi', y: 2024 }
);

K.kimbu.push(
  { c: ['Mimar Sinan\'ın öğrencisiydim.', 'Sedefkârlıkla da uğraştım, lakabım oradan gelir.', 'I. Ahmed döneminde baş mimar oldum.', 'Sultanahmet Camii\'ni ben yaptım.'], o: ['Sedefkâr Mehmed Ağa', 'Davud Ağa', 'Mimar Kemaleddin', 'Kasım Ağa'] },
  { c: ['Fransız bir heykeltıraştım.', 'Eserlerim Paris\'te kendi adımı taşıyan müzede sergilenir.', '"Cehennem Kapısı" adlı büyük bir eser üzerinde çalıştım.', '"Düşünen Adam" heykelinin sanatçısıyım.'], o: ['Auguste Rodin', 'Camille Claudel', 'Edgar Degas', 'Constantin Brâncuși'] },
  { c: ['Rus bir kimyagerdim.', 'Elementleri kartlara yazıp dizdiğim anlatılır.', 'Henüz bulunmamış elementlerin yerini boş bıraktım.', 'Periyodik tabloyu düzenledim.'], o: ['Dmitri Mendeleyev', 'Antoine Lavoisier', 'John Dalton', 'Ernest Rutherford'] }
);

K.dy.push(
  { s: 'Kızılırmak, kaynağından denize kadar Türkiye topraklarında akar.', d: true },
  { s: 'Merkür, Güneş\'e en yakın gezegendir.', d: true },
  { s: 'Jüpiter, Güneş Sistemi\'nin en küçük gezegenidir.', d: false },
  { s: 'Penisilini Alexander Fleming keşfetti.', d: true },
  { s: '"Suç ve Ceza" Lev Tolstoy\'un romanıdır.', d: false },
  { s: '"Çalıkuşu" romanının kahramanı Feride\'dir.', d: true },
  { s: 'Kanberra, Avustralya\'nın başkentidir.', d: true },
  { s: 'Sidney, Avustralya\'nın başkentidir.', d: false },
  { s: 'Volga Nehri Karadeniz\'e dökülür.', d: false },
  { s: 'Taç Mahal Hindistan\'dadır.', d: true },
  { s: 'Eiffel Kulesi 1889\'da tamamlandı.', d: true },
  { s: 'Kemençe üflemeli bir çalgıdır.', d: false },
  { s: '"Dört Mevsim"in bestecisi Antonio Vivaldi\'dir.', d: true },
  { s: 'Halifelik 1922\'de kaldırıldı.', d: false },
  { s: 'Hatay 1939\'da Türkiye\'ye katıldı.', d: true },
  { s: 'Yalova, yüz ölçümü en küçük ilimizdir.', d: true },
  { s: 'Tantuni, Mersin\'in yöresel lezzetidir.', d: true },
  { s: 'Yağlı güreşte pehlivanların giydiği pantolona kispet denir.', d: true },
  { s: 'Ses boşlukta yayılabilir.', d: false }
);

K.atasozleri.push(
  { s: 'Zarar neresinden dönülse ___.', c: 'kârdır' },
);

K.yillar.push(
  { o: 'Kavimler Göçü\'nün başlaması', y: 375 },
  { o: 'Talas Savaşı', y: 751 },
  { o: 'Eiffel Kulesi\'nin tamamlanması', y: 1889 },
);

K.kimbu.push(
  { c: ['Rusya\'da yazar olarak yaşadım.', 'Kumarla boğuştuğum yıllar oldu.', '"Karamazov Kardeşler"i yazdım.', '"Suç ve Ceza" romanının yazarıyım.'], o: ['Fyodor Dostoyevski', 'Lev Tolstoy', 'Anton Çehov', 'Aleksandr Puşkin'] },
  { c: ['Ankara\'da doğdum.', 'Askerî pilot olarak görev yaptım.', '2024\'te Uluslararası Uzay İstasyonu\'na gittim.', 'Türkiye\'nin ilk astronotuyum.'], o: ['Alper Gezeravcı', 'Tuva Cihangir Atasever', 'Vecihi Hürkuş', 'Sabiha Gökçen'] }
);

K.eslestir.push(
  { ad: 'Antik kent ve ili', sol: 'Antik kent', sag: 'İl', ciftler: [
    ['Troya', 'Çanakkale'], ['Hattuşa', 'Çorum'], ['Göbeklitepe', 'Şanlıurfa'], ['Zeugma', 'Gaziantep'],
    ['Aspendos', 'Antalya'], ['Afrodisias', 'Aydın'], ['Ani', 'Kars'], ['Çatalhöyük', 'Konya']
  ] }
);
})();
