(window.YBS = window.YBS || []).push({
id: "ybs201", code: "YBS201U", name: "Bilgisayar ve Programlamaya Giriş", short: "Programlama", sem: 3, color: "#8fd3ff", mid: 4,
about: "Bilgisayarın veriyi nasıl sakladığından ve işlediğinden başlayıp C diliyle ilk programlarını yazmaya kadar.",
exam: "İlk üç ünitede tanım ve sayı sistemi soruları (ikili, onaltılı dönüşüm, bit/bayt, ASCII), son ünitelerde ise kısa C kod parçaları gelir: “bu programın çıktısı nedir”, “döngü kaç kez çalışır”, “hangi değişken adı geçersizdir”, “%d hangi tip için kullanılır”. Kodu kâğıt üzerinde satır satır izleyebilmek en çok puan getiren beceridir.",
units: [
{
title: "Bilgisayar ve Programlamanın Gelişimi", freq: 2,
hook: "İlk programcılar kod yazmak için kablo değiştiriyordu. Bugün tek satırla dünyanın öbür ucundaki sunucuya mesaj atıyoruz. Arada ne oldu?",
focus: ["Programlama dillerinin kuşakları: makine dili, birleştirici (assembly), yüksek seviyeli diller", "Derleyici (compiler) ve yorumlayıcı (interpreter) farkı", "Kaynak kod, amaç kod, bağlayıcı (linker), çalıştırılabilir dosya", "Programlama paradigmaları: yapısal (prosedürel), nesne yönelimli, fonksiyonel", "C dilinin doğuşu (Dennis Ritchie, Bell Labs, 1972) ve özellikleri"],
lessons: [
{h: "Makineye nasıl konuşuruz?", t: "Bilgisayar sadece 0 ve 1'leri anlar. Bu ikili komutlara **makine dili** denir; işlemciye özgüdür ve okunması çok zordur. Sonra komutlara kısa adlar verildi (MOV, ADD): **birleştirici dil (assembly)**. Bunu makine diline çeviren programa **assembler** denir.\n\nDaha sonra insana yakın **yüksek seviyeli diller** geldi: FORTRAN (bilimsel hesap), COBOL (iş uygulamaları), BASIC, Pascal, **C**, C++, Java, Python. Dil seviyesi yükseldikçe yazmak kolaylaşır ama donanıma doğrudan erişim azalır.",
 d: {type: "layers", multi: 1, items: [["Yüksek seviyeli diller", "C, Java, Python: insana yakın"], ["Birleştirici (assembly)", "MOV, ADD gibi kısaltmalar"], ["Makine dili", "0 ve 1, işlemciye özgü"], ["Donanım", "işlemci, bellek"]], note: "Aşağı indikçe makineye, yukarı çıktıkça insana yaklaşır"},
 c: ["Komutların MOV, ADD gibi kısaltmalarla yazıldığı dil hangisidir?", ["Birleştirici (assembly)", "Makine dili", "Yüksek seviyeli dil"], 0, "Assembly, makine komutlarının sembolik yazılışıdır."]},
{h: "Derleyici mi, yorumlayıcı mı?", t: "Yüksek seviyeli dilde yazılan **kaynak kod** makine diline çevrilmelidir. **Derleyici (compiler)** programın tamamını bir kerede çevirir ve çalıştırılabilir bir dosya üretir; C, C++ böyledir. **Yorumlayıcı (interpreter)** kodu satır satır çevirip hemen çalıştırır; Python, JavaScript tipik örneklerdir.\n\nC'de süreç şöyledir: kaynak kod (.c) → **önişlemci** (#include, #define) → **derleyici** → amaç kod (.obj/.o) → **bağlayıcı (linker)** kütüphanelerle birleştirir → çalıştırılabilir dosya (.exe).",
 d: {type: "flow", items: [["Kaynak kod", "program.c"], ["Önişlemci", "#include, #define"], ["Derleyici", "sözdizimi denetimi, amaç kod"], ["Bağlayıcı", "kütüphaneleri ekler"], ["Çalıştırılabilir", "program.exe"]]},
 tip: "Derleyici kitabı baştan sona çeviren tercüman, yorumlayıcı ise simultane tercüman gibidir.",
 c: ["Amaç kodu kütüphanelerle birleştirip çalıştırılabilir dosya oluşturan araç hangisidir?", ["Bağlayıcı (linker)", "Önişlemci", "Yorumlayıcı"], 0, "Linker, derlenmiş parçaları ve hazır fonksiyonları tek dosyada birleştirir."]},
{h: "Paradigmalar ve C'nin yeri", t: "Program yazma yaklaşımlarına **paradigma** denir. **Yapısal (prosedürel)** programlama işi fonksiyonlara böler ve sıralı, seçimli, döngüsel yapılarla akışı kurar (C, Pascal). **Nesne yönelimli** programlama veriyi ve davranışı nesnelerde birleştirir; sınıf, kalıtım, kapsülleme kavramları vardır (C++, Java). **Fonksiyonel** programlama hesaplamayı matematiksel fonksiyonlarla ifade eder (Haskell, Lisp).\n\n**C dili** 1972'de Bell Laboratuvarları'nda **Dennis Ritchie** tarafından UNIX işletim sistemini yazmak için geliştirildi. Hem yüksek seviyeli yapılara hem de donanıma yakın işlemlere (göstericiler, bit işlemleri) izin verdiği için “orta seviyeli” dil diye de anılır. Taşınabilir, hızlı ve küçük bir dildir; C++, Java, C# gibi pek çok dil sözdizimini ondan alır.",
 d: {type: "timeline", items: [["1957", "FORTRAN", "ilk yaygın yüksek seviyeli dil"], ["1959", "COBOL", "iş uygulamaları"], ["1970", "Pascal", "eğitim, yapısal programlama"], ["1972", "C", "Dennis Ritchie, UNIX"], ["1983", "C++", "C'ye nesne yönelim"], ["1991–95", "Python, Java", "yorumlanan ve platform bağımsız diller"]]},
 c: ["C dilini geliştiren kişi kimdir?", ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling"], 0, "Stroustrup C++'ı, Gosling Java'yı geliştirdi."]}
],
cards: [["Makine dili", "0 ve 1'lerden oluşan, işlemcinin doğrudan anladığı dil"], ["Assembly", "Makine komutlarının sembolik (MOV, ADD) yazılışı"], ["Derleyici", "Kaynak kodun tamamını makine diline çevirir"], ["Yorumlayıcı", "Kodu satır satır çevirip çalıştırır"], ["Bağlayıcı (linker)", "Amaç kodları ve kütüphaneleri birleştirip .exe üretir"], ["Önişlemci", "Derlemeden önce #include ve #define satırlarını işler"], ["Yapısal programlama", "Sıralı, seçimli ve döngüsel yapılar, fonksiyonlara bölme"], ["C dili", "1972, Dennis Ritchie, Bell Labs, UNIX için"], ["Nesne yönelimli programlama", "Sınıf, nesne, kalıtım, kapsülleme"]],
quiz: [
["Kaynak kodun tamamını bir kerede makine diline çeviren program hangisidir?", ["Derleyici", "Yorumlayıcı", "Bağlayıcı", "Editör", "Hata ayıklayıcı"], 0, "Derleyici tüm programı çevirir; yorumlayıcı satır satır çalışır."],
["C dili hangi işletim sistemini geliştirmek amacıyla ortaya çıkmıştır?", ["UNIX", "Windows", "MS-DOS", "Linux", "macOS"], 0, "Bell Labs'ta UNIX için geliştirildi."],
["Aşağıdakilerden hangisi işlemcinin doğrudan anlayabildiği dildir?", ["Makine dili", "C", "Assembly", "Python", "Java"], 0, "Diğerleri önce makine diline çevrilmelidir."],
["#include satırlarını derleme öncesinde işleyen bileşen hangisidir?", ["Önişlemci", "Bağlayıcı", "Yorumlayıcı", "İşletim sistemi", "Yükleyici"], 0, "# ile başlayan satırlar önişlemci yönergeleridir."],
["Sınıf, nesne ve kalıtım kavramları hangi programlama paradigmasına aittir?", ["Nesne yönelimli", "Yapısal", "Fonksiyonel", "Mantıksal", "Makine düzeyi"], 0, "C++ ve Java bu paradigmanın tipik dilleridir."],
["İş uygulamaları için geliştirilmiş ilk yüksek seviyeli dillerden biri hangisidir?", ["COBOL", "FORTRAN", "C", "Assembly", "Lisp"], 0, "COBOL: Common Business-Oriented Language."],
["Aşağıdakilerden hangisi genellikle yorumlanan bir dildir?", ["Python", "C", "Assembly", "Makine dili", "Fortran"], 0, "Python kodu yorumlayıcı tarafından satır satır çalıştırılır."],
["Hem yüksek seviyeli yapılara hem de donanıma yakın işlemlere izin verdiği için “orta seviyeli” olarak da anılan dil hangisidir?", ["C", "Python", "COBOL", "HTML", "SQL"], 0, "C göstericiler ve bit işlemleriyle donanıma yakın çalışabilir."]
]
},
{
title: "Bilgisayarda Veri Saklama", freq: 3,
hook: "Bir fotoğraf, bir şarkı, bu cümle… Bilgisayarda hepsi aynı şeyden yapılmış: 0 ve 1. Peki nasıl?",
focus: ["Bit, bayt ve bellek birimleri (KB, MB, GB)", "Sayı sistemleri: ikili, sekizli, onlu, onaltılı ve dönüşümler", "Negatif sayılar: ikiye tümleyen", "Kayan noktalı sayılar (işaret, üs, mantis)", "Karakter kodlama: ASCII (7 bit, 128 karakter) ve Unicode (UTF-8)"],
lessons: [
{h: "Bit ve bayt", t: "En küçük veri birimi **bit**tir: 0 ya da 1. Sekiz bit bir **bayt** eder ve bir bayt 2⁸ = 256 farklı değeri temsil edebilir. n bit ile **2ⁿ** farklı değer gösterilir.\n\nBüyük birimler 1024'ün katlarıdır: 1 KB = 1024 bayt, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB.",
 d: {type: "layers", multi: 1, items: [["1 TB", "1024 GB"], ["1 GB", "1024 MB"], ["1 MB", "1024 KB"], ["1 KB", "1024 bayt"], ["1 bayt", "8 bit"], ["1 bit", "0 ya da 1"]]},
 c: ["4 bit ile kaç farklı değer gösterilebilir?", ["16", "8", "4"], 0, "2⁴ = 16."]},
{h: "Sayı sistemleri ve dönüşümler", t: "Günlük hayatta **onlu (taban 10)** sistem kullanılır. Bilgisayar **ikili (taban 2)** çalışır. Uzun ikili sayıları kısa yazmak için **sekizli (taban 8)** ve **onaltılı (taban 16: 0–9, A–F)** kullanılır.\n\n**İkiliden onluya**: her basamağı konum değeriyle (1, 2, 4, 8, 16…) çarp ve topla. **Onludan ikiliye**: sayıyı sürekli 2'ye böl, kalanları sondan başa doğru yaz. **İkiliden onaltılıya**: sağdan başlayarak 4'erli grupla; her grup bir onaltılı rakamdır. Sekizli için 3'erli gruplanır.",
 d: {type: "table", head: ["İkili", "1", "0", "1", "1", "Toplam"], rows: [["Konum değeri", "8", "4", "2", "1", ""], ["Katkı", "8", "0", "2", "1", "<b>11</b>"]]},
 d2: {type: "table", head: ["Onlu", "İkili", "Onaltılı"], rows: [["10", "1010", "A"], ["15", "1111", "F"], ["16", "1 0000", "10"], ["255", "1111 1111", "FF"]]},
 ex: "13'ü ikiliye çevirelim: 13 / 2 = 6 kalan 1; 6 / 2 = 3 kalan 0; 3 / 2 = 1 kalan 1; 1 / 2 = 0 kalan 1. Kalanları alttan yukarı oku: **1101**.\n\n1011 0110 sayısını onaltılıya çevirelim: 1011 = B, 0110 = 6 → **B6**.",
 c: ["İkili 1100 sayısının onlu karşılığı nedir?", ["12", "6", "24"], 0, "8 + 4 + 0 + 0 = 12."]},
{h: "Negatif sayılar, ondalıklar ve karakterler", t: "Negatif tam sayılar çoğunlukla **ikiye tümleyen** yöntemiyle saklanır: sayının bitleri ters çevrilir (bire tümleyen) ve 1 eklenir. En soldaki bit **işaret biti**dir: 0 pozitif, 1 negatif. 8 bitlik işaretli sayı −128 ile +127 arasındadır.\n\nOndalıklı sayılar **kayan nokta** biçiminde saklanır: işaret + üs + mantis (anlamlı basamaklar). IEEE 754 standardı tek duyarlıkta 32 bit, çift duyarlıkta 64 bit kullanır.\n\nKarakterler sayı kodlarıyla saklanır. **ASCII** 7 bitlik bir koddur ve 128 karakter tanımlar: 'A' = 65, 'a' = 97, '0' = 48. Türkçe ve diğer alfabeler için **Unicode** geliştirildi; web'de en yaygın kodlaması değişken uzunluklu **UTF-8**'dir.",
 d: {type: "flow", items: [["+5", "0000 0101"], ["Bitleri çevir", "1111 1010"], ["1 ekle", "1111 1011"], ["−5", "ikiye tümleyen"]]},
 tip: "ASCII'de büyük harf ile küçük harf arasında 32 fark vardır: 'A' 65, 'a' 97.",
 c: ["ASCII kodunda 'B' harfinin değeri kaçtır?", ["66", "98", "65"], 0, "'A' = 65 olduğundan 'B' = 66."]}
],
cards: [["Bit", "En küçük veri birimi: 0 ya da 1"], ["Bayt", "8 bit; 256 farklı değer"], ["1 KB", "1024 bayt"], ["n bit ile", "2ⁿ farklı değer"], ["Onaltılı sistem", "0–9 ve A–F; 4 bit = 1 onaltılı basamak"], ["Sekizli sistem", "0–7; 3 bit = 1 sekizli basamak"], ["İkiye tümleyen", "Bitleri ters çevir, 1 ekle: negatif sayı gösterimi"], ["ASCII", "7 bit, 128 karakter; 'A' = 65"], ["Unicode / UTF-8", "Tüm dünya alfabeleri için karakter kodlama"], ["Kayan nokta", "İşaret + üs + mantis; IEEE 754"]],
quiz: [
["Onlu 25 sayısının ikili karşılığı hangisidir?", ["11001", "10011", "11010", "10101", "11100"], 0, "16 + 8 + 1 = 25 → 11001."],
["İkili 101010 sayısının onlu karşılığı kaçtır?", ["42", "21", "40", "52", "84"], 0, "32 + 8 + 2 = 42."],
["Onaltılı (hexadecimal) 1F sayısının onlu karşılığı kaçtır?", ["31", "16", "25", "115", "30"], 0, "1 × 16 + 15 = 31."],
["İkili 1110 0101 sayısının onaltılı karşılığı hangisidir?", ["E5", "D5", "E6", "5E", "C5"], 0, "1110 = E, 0101 = 5."],
["1 bayt kaç bittir?", ["8", "4", "16", "1024", "2"], 0, "1 bayt = 8 bit."],
["ASCII kodlaması kaç bitlik bir kodlamadır ve kaç karakter tanımlar?", ["7 bit, 128 karakter", "8 bit, 128 karakter", "16 bit, 65.536 karakter", "4 bit, 16 karakter", "32 bit, 1 milyon karakter"], 0, "Standart ASCII 7 bittir; genişletilmiş ASCII 8 bit kullanır."],
["8 bitlik ikiye tümleyen gösteriminde temsil edilebilen en küçük sayı kaçtır?", ["−128", "−127", "−255", "0", "−256"], 0, "Aralık −128 ile +127'dir."],
["Kayan noktalı sayının bileşenleri aşağıdakilerden hangisinde doğru verilmiştir?", ["İşaret, üs, mantis", "Taban, kalan, bölüm", "Bit, bayt, kelime", "Adres, veri, kontrol", "Sayaç, koşul, artış"], 0, "IEEE 754 biçimi bu üç parçadan oluşur."]
]
},
{
title: "Bilgisayarda Veri İşleme", freq: 2,
hook: "İşlemci saniyede milyarlarca kez aynı küçük dansı yapar: getir, çöz, yürüt. Bilgisayarın tüm zekâsı bu döngüde gizli.",
focus: ["Von Neumann mimarisi: işlemci, bellek, giriş/çıkış, veri yolu", "İşlemcinin parçaları: ALU, kontrol birimi, yazmaçlar (register)", "Komut döngüsü: getir, çöz, yürüt", "Mantık kapıları ve Boole cebiri (VE, VEYA, DEĞİL, XOR)", "Bellek hiyerarşisi: yazmaç, önbellek, RAM, disk"],
lessons: [
{h: "Von Neumann mimarisi", t: "Günümüz bilgisayarlarının çoğu **Von Neumann mimarisi**ne dayanır: program ve veri **aynı bellekte** saklanır. Ana bileşenler: **merkezi işlem birimi (MİB/CPU)**, **ana bellek**, **giriş/çıkış birimleri** ve bunları birbirine bağlayan **veri yolları** (adres, veri, kontrol yolu).\n\nİşlemcinin içinde **aritmetik mantık birimi (ALU)** toplama, çıkarma, karşılaştırma ve mantık işlemlerini yapar; **kontrol birimi** komutları çözer ve diğer birimleri yönetir; **yazmaçlar (register)** işlemcinin içindeki çok hızlı, çok küçük bellek alanlarıdır. **Program sayacı (PC)** sıradaki komutun adresini tutar.",
 d: {type: "hub", c: "CPU", cs: "ALU + kontrol birimi + yazmaçlar", multi: 1, items: [["Ana bellek (RAM)", "program ve veri birlikte"], ["Giriş birimleri", "klavye, fare"], ["Çıkış birimleri", "ekran, yazıcı"], ["Veri yolları", "adres, veri, kontrol"]]},
 c: ["Karşılaştırma ve mantık işlemlerini yapan işlemci birimi hangisidir?", ["ALU", "Kontrol birimi", "Program sayacı"], 0, "Aritmetik Mantık Birimi hem hesap hem mantık işlemlerini yapar."]},
{h: "Komut döngüsü", t: "İşlemci her komut için aynı döngüyü işletir. **Getir (fetch)**: program sayacının gösterdiği adresteki komut bellekten alınır ve sayaç bir sonraki komuta ilerler. **Çöz (decode)**: kontrol birimi komutun ne olduğunu ve hangi verilere ihtiyaç duyduğunu çözümler. **Yürüt (execute)**: ALU işlemi yapar, sonuç yazmaca ya da belleğe yazılır.\n\nİşlemcinin hızı **saat frekansı** ile (GHz: saniyede milyar vuruş) ve çekirdek sayısıyla ilgilidir.",
 d: {type: "cycle", center: "Komut döngüsü", multi: 1, items: [["Getir", "bellekten komutu al"], ["Çöz", "komutu anlamlandır"], ["Yürüt", "ALU işlemi yapar"], ["Sakla", "sonucu yaz"]]},
 c: ["Sıradaki komutun bellekteki adresini tutan yazmaç hangisidir?", ["Program sayacı", "ALU", "Önbellek"], 0, "PC (program counter) her getirme işleminden sonra ilerler."]},
{h: "Mantık kapıları ve bellek hiyerarşisi", t: "İşlemci tüm işlemleri **mantık kapıları** ile yapar. **VE (AND)**: girişlerin hepsi 1 ise 1. **VEYA (OR)**: girişlerden en az biri 1 ise 1. **DEĞİL (NOT)**: girişi tersine çevirir. **XOR (özel veya)**: girişler farklıysa 1. Bu kapıların matematiğine **Boole cebiri** denir.\n\nBellekler hız ve maliyet dengesine göre bir **hiyerarşi** oluşturur: yukarıda az, hızlı ve pahalı; aşağıda çok, yavaş ve ucuz bellek bulunur. RAM **geçici (uçucu)** bellektir; elektrik kesilince silinir. ROM ve diskler **kalıcı** bellektir.",
 d: {type: "table", head: ["A", "B", "A VE B", "A VEYA B", "A XOR B"], rows: [["0", "0", "0", "0", "0"], ["0", "1", "0", "1", "1"], ["1", "0", "0", "1", "1"], ["1", "1", "1", "1", "0"]]},
 d2: {type: "pyr", multi: 1, items: [["Yazmaç", "en hızlı, en az"], ["Önbellek (cache)", "L1, L2, L3"], ["Ana bellek (RAM)", "uçucu"], ["Disk (SSD/HDD)", "kalıcı, en çok, en yavaş"]]},
 c: ["A = 1, B = 0 iken A VE B kaçtır?", ["0", "1", "Tanımsız"], 0, "VE kapısı yalnızca iki giriş de 1 iken 1 verir."]}
],
cards: [["Von Neumann mimarisi", "Program ve veri aynı bellekte saklanır"], ["ALU", "Aritmetik ve mantık işlemlerini yapan birim"], ["Kontrol birimi", "Komutları çözer, birimleri yönetir"], ["Yazmaç (register)", "İşlemci içindeki en hızlı küçük bellek"], ["Program sayacı", "Sıradaki komutun adresini tutar"], ["Komut döngüsü", "Getir → çöz → yürüt"], ["XOR", "Girişler farklıysa 1"], ["Önbellek (cache)", "İşlemci ile RAM arasındaki hızlı ara bellek"], ["RAM", "Uçucu ana bellek; elektrik kesilince silinir"]],
quiz: [
["İşlemcinin komutları çözen ve diğer birimleri yöneten bölümü hangisidir?", ["Kontrol birimi", "ALU", "Önbellek", "RAM", "Veri yolu"], 0, "Kontrol birimi işlemcinin “yöneticisidir”."],
["Program ve verinin aynı bellekte saklandığı mimari hangisidir?", ["Von Neumann", "Harvard", "RISC", "Turing", "Babbage"], 0, "Harvard mimarisinde program ve veri ayrı belleklerdedir."],
["A = 1 ve B = 1 iken A XOR B sonucu nedir?", ["0", "1", "2", "10", "Tanımsız"], 0, "XOR girişler aynıysa 0 verir."],
["Aşağıdakilerden hangisi en hızlı bellek türüdür?", ["Yazmaç", "RAM", "SSD", "Önbellek", "Sabit disk"], 0, "Yazmaçlar işlemcinin içindedir."],
["Elektrik kesildiğinde içeriği silinen bellek türü hangisidir?", ["RAM", "ROM", "SSD", "Flash bellek", "Sabit disk"], 0, "RAM uçucu (volatile) bellektir."],
["İşlemcinin komut döngüsünün doğru sırası hangisidir?", ["Getir – çöz – yürüt", "Çöz – getir – yürüt", "Yürüt – getir – çöz", "Getir – yürüt – çöz", "Çöz – yürüt – getir"], 0, "Komut önce bellekten getirilir, sonra çözülür ve yürütülür."],
["Girişlerden en az biri 1 olduğunda 1 çıkışı veren mantık kapısı hangisidir?", ["VEYA (OR)", "VE (AND)", "DEĞİL (NOT)", "XOR", "VE DEĞİL (NAND)"], 0, "OR kapısının tanımıdır."],
["İşlemci, bellek ve giriş/çıkış birimleri arasında verinin taşındığı yollara ne ad verilir?", ["Veri yolu (bus)", "Yazmaç", "Önbellek", "Port", "Saat"], 0, "Adres, veri ve kontrol yolları vardır."]
]
},
{
title: "Programlamada Temel Kavramlar ve C'ye Giriş", freq: 3,
hook: "Yemek tarifi de bir programdır: malzemeler (veri), adımlar (komutlar), “su kaynayınca” gibi koşullar ve “10 dakika karıştır” gibi döngüler.",
focus: ["Algoritma, sözde kod ve akış şeması simgeleri", "Programlamanın üç temel yapısı: sıralı, seçimli, döngüsel", "C programının yapısı: #include, main(), süslü parantez, noktalı virgül", "printf ve scanf; biçim belirteçleri (%d, %f, %c, %s)", "Yorum satırları ve sözdizimi hataları"],
lessons: [
{h: "Algoritma ve akış şeması", t: "**Algoritma**, bir problemi çözmek için izlenecek sonlu, açık ve sıralı adımlardır. Algoritmalar düz yazıyla, **sözde kod (pseudocode)** ile ya da **akış şeması** ile ifade edilir.\n\nAkış şemasında simgelerin anlamı sabittir: **oval** başla/bitir, **paralelkenar** giriş/çıkış, **dikdörtgen** işlem, **eşkenar dörtgen (baklava)** karar, **oklar** akış yönüdür.\n\nHer program üç temel yapıdan oluşur: **sıralı** (adımlar art arda), **seçimli** (koşula göre dallanma), **döngüsel** (bir bloğu tekrarlama).",
 d: {type: "table", head: ["Simge", "Anlamı", "Örnek"], rows: [["Oval", "Başla / Bitir", "BAŞLA"], ["Paralelkenar", "Giriş / Çıkış", "Not oku, sonucu yaz"], ["Dikdörtgen", "İşlem", "ort = (a + b) / 2"], ["Eşkenar dörtgen", "Karar", "ort ≥ 50 mi?"], ["Ok", "Akış yönü", "→"]]},
 c: ["Akış şemasında karar (koşul) hangi simgeyle gösterilir?", ["Eşkenar dörtgen", "Paralelkenar", "Oval"], 0, "Baklava biçimli simgeden evet/hayır dalları çıkar."]},
{h: "İlk C programı", t: "Her C programı **main** fonksiyonuyla başlar. **#include** satırı önişlemciye bir başlık dosyasını eklemesini söyler; ekrana yazma ve klavyeden okuma fonksiyonları **stdio.h** içindedir. Fonksiyonun gövdesi **süslü parantezler { }** arasındadır, her deyim **noktalı virgül (;)** ile biter. <code>return 0;</code> programın başarıyla bittiğini işletim sistemine bildirir.\n\nAçıklamalar derleyici tarafından yok sayılır: tek satır için <code>//</code>, çok satır için <code>/* ... */</code> kullanılır. C **büyük/küçük harfe duyarlıdır**: <code>Main</code> ile <code>main</code> farklıdır.",
 d: {type: "code", src: "#include <stdio.h>   // giriş-çıkış kütüphanesi\n\nint main(void) {     // program buradan başlar\n    printf(\"Merhaba YBS!\\n\");\n    return 0;        // başarıyla bitti\n}", out: "Merhaba YBS!"},
 tip: "\\n yeni satır, \\t sekme demektir. Kaçış dizileri ters bölü ile başlar.",
 c: ["C'de her deyim hangi işaretle bitmelidir?", ["Noktalı virgül ;", "Nokta .", "İki nokta :"], 0, "Noktalı virgülü unutmak en sık görülen sözdizimi hatasıdır."]},
{h: "printf ve scanf", t: "<code>printf</code> ekrana biçimlendirilmiş çıktı yazar, <code>scanf</code> klavyeden veri okur. İkisi de **biçim belirteçleri** kullanır: **%d** tam sayı (int), **%f** ondalıklı sayı (float), **%lf** double (scanf'te), **%c** tek karakter, **%s** karakter dizisi (string).\n\nscanf'te değişkenin önüne **&** (adres işleci) konur, çünkü scanf okuduğu değeri o adrese yazar. %.2f gibi yazımlar virgülden sonra kaç basamak gösterileceğini belirler.",
 d: {type: "code", src: "#include <stdio.h>\n\nint main(void) {\n    int yas;\n    float boy;\n    printf(\"Yaşınız ve boyunuz: \");\n    scanf(\"%d %f\", &yas, &boy);\n    printf(\"Yaş: %d, boy: %.2f m\\n\", yas, boy);\n    return 0;\n}", out: "Yaşınız ve boyunuz: 20 1.7\nYaş: 20, boy: 1.70 m"},
 c: ["Tek bir karakteri yazdırmak için hangi biçim belirteci kullanılır?", ["%c", "%s", "%d"], 0, "%s karakter dizisi, %d tam sayı içindir."]}
],
cards: [["Algoritma", "Problemi çözen sonlu, açık, sıralı adımlar"], ["Sözde kod", "Algoritmanın dile bağımsız, yarı yapılandırılmış yazımı"], ["Akış şemasında paralelkenar", "Giriş / çıkış"], ["Üç temel yapı", "Sıralı, seçimli, döngüsel"], ["stdio.h", "printf ve scanf'in bulunduğu standart giriş-çıkış başlığı"], ["main()", "Her C programının başladığı fonksiyon"], ["%d / %f / %c / %s", "int / float / char / string"], ["scanf'te &", "Değişkenin adresini verir"], ["\\n", "Yeni satır kaçış dizisi"], ["Yorum satırı", "// tek satır, /* */ çok satır"]],
quiz: [
["Akış şemasında giriş ve çıkış işlemleri hangi simgeyle gösterilir?", ["Paralelkenar", "Dikdörtgen", "Eşkenar dörtgen", "Oval", "Daire"], 0, "Dikdörtgen işlem, eşkenar dörtgen karar, oval başla/bitir içindir."],
["printf ve scanf fonksiyonlarını kullanabilmek için hangi başlık dosyası eklenmelidir?", ["stdio.h", "math.h", "string.h", "stdlib.h", "conio.h"], 0, "Standart giriş-çıkış (standard input output)."],
["Aşağıdakilerden hangisi C'de tam sayı yazdırmak için kullanılan biçim belirtecidir?", ["%d", "%f", "%c", "%s", "%lf"], 0, "%d decimal (onlu tam sayı) demektir."],
["<code>scanf(\"%d\", &amp;x);</code> ifadesinde &amp; işaretinin görevi nedir?", ["x değişkeninin bellek adresini vermek", "x'i ikiyle çarpmak", "Mantıksal VE işlemi yapmak", "Satır sonunu belirtmek", "x'i sıfırlamak"], 0, "& adres işlecidir; scanf okunan değeri bu adrese yazar."],
["<code>printf(\"%.1f\", 3.456);</code> komutunun çıktısı nedir?", ["3.5", "3.4", "3.456", "3", "3.46"], 0, "Virgülden sonra 1 basamak gösterilir ve yuvarlanır."],
["Her C programının çalışmaya başladığı fonksiyon hangisidir?", ["main", "start", "printf", "begin", "include"], 0, "İşletim sistemi programı main'den başlatır."],
["Aşağıdakilerden hangisi programlamanın üç temel yapısından biri değildir?", ["Derleme", "Sıralı", "Seçimli", "Döngüsel", "Hepsi temel yapıdır"], 0, "Derleme bir yapı değil, çeviri işlemidir."],
["C dilinde çok satırlı açıklama nasıl yazılır?", ["/* ... */", "// ...", "# ...", "-- ...", "&lt;!-- ... --&gt;"], 0, "// tek satırlık açıklama içindir."]
]
},
{
title: "C'de Veri Tipleri ve Tanımlamalar", freq: 2,
hook: "Bir dolaba her şeyi sığdıramazsın: ayakkabıya ayakkabılık, gömleğe askı gerekir. Değişkenler de tiplerine göre bellekte farklı büyüklükte yer kaplar.",
focus: ["Temel veri tipleri: char, int, float, double ve tipik boyutları", "Tip niteleyiciler: short, long, signed, unsigned", "Değişken adlandırma kuralları ve anahtar sözcükler", "Sabitler: const ve #define", "Tip dönüşümü: otomatik ve zorla (cast); tam sayı bölmesi"],
lessons: [
{h: "Temel veri tipleri", t: "C'de her değişken kullanılmadan önce **tipiyle birlikte tanımlanmalıdır**: <code>int sayi;</code>. Tip, bellekte ne kadar yer ayrılacağını ve hangi değerlerin saklanabileceğini belirler.\n\n**char** tek karakter (1 bayt), **int** tam sayı (genelde 4 bayt), **float** tek duyarlıklı ondalıklı sayı (4 bayt, ~6–7 anlamlı basamak), **double** çift duyarlıklı ondalıklı sayı (8 bayt, ~15 basamak). Bir tipin boyutunu <code>sizeof</code> işleci verir.\n\n**unsigned** niteleyicisi negatif değerleri kaldırıp pozitif aralığı ikiye katlar; **short** ve **long** aralığı daraltır ya da genişletir.",
 d: {type: "table", head: ["Tip", "Tipik boyut", "Örnek değer", "Biçim"], rows: [["char", "1 bayt", "'A'", "%c"], ["int", "4 bayt", "-42, 2025", "%d"], ["float", "4 bayt", "3.14f", "%f"], ["double", "8 bayt", "2.718281828", "%lf"], ["unsigned int", "4 bayt", "0 … 4.294.967.295", "%u"]]},
 c: ["Ondalıklı bir sayıyı en yüksek duyarlıkla saklamak için temel tiplerden hangisi seçilmelidir?", ["double", "float", "int"], 0, "double, float'tan iki kat daha fazla yer kaplar ve daha duyarlıdır."]},
{h: "Değişken adları ve sabitler", t: "Değişken adları **harf ya da alt çizgi (_) ile başlamalıdır**; rakamla başlayamaz. Ad yalnızca harf, rakam ve _ içerebilir; **boşluk ve özel karakter (-, @, #) olamaz**. C'nin **anahtar sözcükleri** (int, if, while, return, for…) ad olarak kullanılamaz. Büyük/küçük harf farklıdır: <code>toplam</code> ve <code>Toplam</code> ayrı değişkenlerdir.\n\nDeğeri değişmeyecek büyüklükler **sabit** olarak tanımlanır: <code>const float PI = 3.14;</code> ya da önişlemciyle <code>#define KDV 0.20</code>. Sabitlerin büyük harfle yazılması yaygın bir alışkanlıktır.",
 d: {type: "cols", sep: "vs", cols: [{h: "Geçerli adlar", items: ["ogrenci_no", "_sayac", "toplam2", "ortalamaNot"]}, {h: "Geçersiz adlar", items: ["2toplam (rakamla başlıyor)", "ogrenci no (boşluk)", "not-ort (tire)", "int (anahtar sözcük)"]}]},
 c: ["Aşağıdakilerden hangisi geçerli bir C değişken adıdır?", ["_vize1", "1vize", "vize notu"], 0, "Alt çizgiyle başlayabilir; rakamla başlayamaz, boşluk içeremez."]},
{h: "Tip dönüşümü ve tam sayı bölmesi", t: "İki **int** birbirine bölündüğünde sonuç da **int** olur ve ondalık kısım **atılır**: <code>7 / 2</code> sonucu **3**'tür. Ondalıklı sonuç için işlenenlerden en az biri ondalıklı olmalıdır: <code>7.0 / 2</code> = 3.5.\n\nKarışık ifadelerde küçük tip otomatik olarak büyük tipe yükseltilir (**örtük dönüşüm**). Programcı da tipi zorla değiştirebilir: <code>(float) a / b</code>. Buna **tip zorlama (cast)** denir. Ondalıklı bir değer int değişkene atanırsa ondalık kısmı kesilir.",
 d: {type: "code", src: "int a = 7, b = 2;\nprintf(\"%d\\n\", a / b);           // 3\nprintf(\"%d\\n\", a % b);           // 1 (kalan)\nprintf(\"%.1f\\n\", (float)a / b);  // 3.5\nint c = 9.8;                      // c = 9", out: "3\n1\n3.5"},
 tip: "int / int her zaman int'tir. Ondalık istiyorsan birini float yap.",
 c: ["<code>int x = 17 / 5;</code> ifadesinden sonra x kaçtır?", ["3", "3.4", "2"], 0, "Tam sayı bölmesinde ondalık kısım atılır."]}
],
cards: [["char", "1 bayt; tek karakter; %c"], ["int", "Tam sayı; genelde 4 bayt; %d"], ["float", "Tek duyarlıklı ondalıklı; 4 bayt; %f"], ["double", "Çift duyarlıklı ondalıklı; 8 bayt; %lf"], ["unsigned", "Negatif değer yok, pozitif aralık iki katı"], ["sizeof", "Bir tipin ya da değişkenin bayt cinsinden boyutu"], ["Değişken adı kuralı", "Harf ya da _ ile başlar; boşluk, tire, anahtar sözcük olmaz"], ["const / #define", "Sabit tanımlama yolları"], ["Tip zorlama (cast)", "(float) x gibi açık tip dönüşümü"], ["7 / 2 (int)", "3; ondalık kısım atılır"]],
quiz: [
["Aşağıdakilerden hangisi geçerli bir C değişken adı değildir?", ["ders-notu", "dersNotu", "ders_notu", "_dersnotu", "dersnotu2"], 0, "Tire (-) çıkarma işlecidir, adda kullanılamaz."],
["<code>int a = 10, b = 4;</code> için <code>a / b</code> ifadesinin değeri nedir?", ["2", "2.5", "3", "2.0", "40"], 0, "int / int sonucu int olur, ondalık kısım atılır."],
["<code>(float) 9 / 2</code> ifadesinin sonucu nedir?", ["4.5", "4", "5", "4.0", "9"], 0, "9 float'a çevrilir; ondalıklı bölme yapılır."],
["Tek bir karakteri saklamak için kullanılan veri tipi hangisidir?", ["char", "int", "float", "double", "string"], 0, "char 1 baytlık karakter tipidir."],
["Bir veri tipinin bellekte kapladığı bayt sayısını veren işleç hangisidir?", ["sizeof", "typeof", "length", "size", "memof"], 0, "Örneğin sizeof(int) genelde 4 döner."],
["<code>unsigned</code> niteleyicisi bir tam sayı tipine ne kazandırır?", ["Sadece negatif olmayan değerler, iki kat pozitif aralık", "Ondalıklı sayı saklama", "Daha az bellek kullanımı", "Karakter saklama", "Sabit olma özelliği"], 0, "İşaret biti de değer için kullanılır."],
["Aşağıdakilerden hangisi C'de bir sabit tanımlama biçimidir?", ["#define PI 3.14", "int PI == 3.14;", "define PI = 3.14;", "constant PI 3.14", "#include PI 3.14"], 0, "const ile de tanımlanabilir: const float PI = 3.14;"],
["<code>int x = 5.9;</code> ifadesinden sonra x'in değeri nedir?", ["5", "6", "5.9", "0", "Derleme hatası"], 0, "Ondalık kısım kesilir; yuvarlama yapılmaz."]
]
},
{
title: "İşleçler, Koşul ve Yineleme Deyimleri", freq: 3,
hook: "“Not 50'nin üstündeyse geçti yaz, 20 öğrenci için tekrarla.” Programların zekâsı if'te, gücü döngüde.",
focus: ["Aritmetik (+ − * / %), ilişkisel (== != > < >= <=) ve mantıksal (&& || !) işleçler", "Artırma/azaltma (++, −−) ve birleşik atama (+=)", "= (atama) ile == (karşılaştırma) farkı", "if, if-else, else if ve switch-case-break", "for, while, do-while döngüleri; break ve continue; kaç kez döner"],
lessons: [
{h: "İşleçler", t: "**Aritmetik işleçler**: + − * / ve **% (mod, kalan)**. <code>17 % 5</code> = 2. **İlişkisel işleçler** iki değeri karşılaştırır ve doğruysa 1, yanlışsa 0 üretir: ==, !=, &gt;, &lt;, &gt;=, &lt;=. **Mantıksal işleçler**: **&&** (ve), **||** (veya), **!** (değil).\n\n**=** atama, **==** eşitlik karşılaştırmasıdır; ikisini karıştırmak klasik bir hatadır. <code>x += 3</code>, <code>x = x + 3</code> demektir. **x++** x'i 1 artırır. Önek (++x) önce artırıp sonra kullanır, sonek (x++) önce kullanıp sonra artırır.\n\nİşlem önceliği: önce parantez, sonra * / %, sonra + −, sonra karşılaştırma, sonra &&, en son ||.",
 d: {type: "code", src: "int x = 5, y;\ny = x++;      // y = 5, x = 6\ny = ++x;      // x = 7, y = 7\nint z = 2 + 3 * 4;   // 14 (önce çarpma)\nint m = 20 % 6;      // 2"},
 c: ["<code>int k = 3; int t = k++ + 1;</code> sonrası t kaçtır?", ["4", "5", "3"], 0, "Sonek artırma: önce k'nin eski değeri (3) kullanılır, t = 4; sonra k 4 olur."]},
{h: "Koşul deyimleri", t: "**if** koşul doğruysa bloğu çalıştırır; **else** yanlışsa çalışır. Çok seçenek için **else if** zinciri kurulur. C'de sıfır olmayan her değer **doğru**, sıfır **yanlış** kabul edilir.\n\n**switch** tek bir değişkenin değerine göre dallanır. Her **case**'in sonunda **break** yazılmazsa program alttaki case'lere de akar (**fall-through**). Hiçbir case tutmazsa **default** çalışır.",
 d: {type: "code", src: "int not = 72;\nif (not >= 85)       printf(\"AA\");\nelse if (not >= 70)  printf(\"BB\");\nelse if (not >= 50)  printf(\"CC\");\nelse                 printf(\"FF\");", out: "BB"},
 d2: {type: "code", src: "int gun = 2;\nswitch (gun) {\n    case 1: printf(\"Pzt \");\n    case 2: printf(\"Sal \");   // break yok, aşağı akar\n    case 3: printf(\"Çar \"); break;\n    default: printf(\"Diğer\");\n}", out: "Sal Çar"},
 c: ["Yukarıdaki switch örneğinde gun = 3 olsaydı çıktı ne olurdu?", ["Çar", "Sal Çar", "Çar Diğer"], 0, "case 3 çalışır ve break ile switch'ten çıkılır."]},
{h: "Döngüler: kaç kez döner?", t: "**for** döngüsü tekrar sayısı belli olduğunda kullanılır: <code>for (başlangıç; koşul; artış)</code>. **while** koşul doğru olduğu sürece döner; koşul baştan yanlışsa **hiç çalışmaz**. **do-while** koşulu sonda denetler; bu yüzden **en az bir kez çalışır**.\n\n**break** döngüden tamamen çıkar; **continue** o turun kalanını atlayıp bir sonraki tura geçer.\n\nSınavda en çok sorulan: “döngü kaç kez çalışır, çıktı nedir?” Bunun için değişkenleri bir tabloda tur tur izlemek en güvenli yoldur.",
 d: {type: "code", src: "int toplam = 0;\nfor (int i = 1; i <= 4; i++) {\n    toplam += i;\n}\nprintf(\"%d\", toplam);", out: "10"},
 d2: {type: "table", head: ["Tur", "i", "i <= 4?", "toplam"], rows: [["1", "1", "evet", "1"], ["2", "2", "evet", "3"], ["3", "3", "evet", "6"], ["4", "4", "evet", "10"], ["—", "5", "hayır, çık", "10"]]},
 ex: "<code>for (i = 0; i &lt; 10; i += 3)</code> döngüsü i = 0, 3, 6, 9 değerleri için çalışır: **4 kez**. <code>for (i = 10; i &gt; 0; i--)</code> ise 10'dan 1'e kadar **10 kez** döner.",
 tip: "while: önce sor sonra yap. do-while: önce yap sonra sor.",
 c: ["Koşulu baştan yanlış olsa bile en az bir kez çalışan döngü hangisidir?", ["do-while", "while", "for"], 0, "do-while koşulu döngü gövdesinden sonra denetler."]}
],
cards: [["%", "Mod işleci: bölümden kalan; 17 % 5 = 2"], ["= ve ==", "= atama, == eşitlik karşılaştırması"], ["&&", "Mantıksal VE: iki koşul da doğruysa doğru"], ["||", "Mantıksal VEYA: en az biri doğruysa doğru"], ["x++ ve ++x", "Sonek: önce kullan sonra artır; önek: önce artır sonra kullan"], ["switch'te break unutulursa", "Alttaki case'ler de çalışır (fall-through)"], ["do-while", "En az bir kez çalışır"], ["break", "Döngüden tamamen çıkar"], ["continue", "Turun kalanını atlar, sonraki tura geçer"], ["C'de doğru/yanlış", "Sıfır yanlış, sıfırdan farklı her değer doğru"]],
quiz: [
["<code>23 % 4</code> ifadesinin sonucu kaçtır?", ["3", "5", "5.75", "4", "0"], 0, "23 = 4 × 5 + 3; kalan 3."],
["<code>for (i = 0; i &lt; 5; i++)</code> döngüsü kaç kez çalışır?", ["5", "4", "6", "0", "Sonsuz"], 0, "i = 0, 1, 2, 3, 4."],
["<code>for (i = 2; i &lt;= 20; i += 4)</code> döngüsü kaç kez çalışır?", ["5", "4", "6", "18", "10"], 0, "i = 2, 6, 10, 14, 18."],
["<code>int a = 5, b = 0; if (a &gt; 3 &amp;&amp; b) printf(\"X\"); else printf(\"Y\");</code> çıktısı nedir?", ["Y", "X", "XY", "Hiçbir şey", "Derleme hatası"], 0, "b = 0 yanlış kabul edilir; VE işleminin sonucu yanlıştır."],
["Aşağıdaki döngülerden hangisinde koşul döngü gövdesinden sonra denetlenir?", ["do-while", "while", "for", "switch", "if-else"], 0, "Bu yüzden do-while en az bir kez çalışır."],
["switch yapısında bir case'ten sonra break yazılmazsa ne olur?", ["Alttaki case'ler de çalıştırılır", "Derleme hatası oluşur", "Program sonlanır", "default çalışmaz", "Döngü başa döner"], 0, "Buna fall-through (aşağı akma) denir."],
["<code>int x = 3; x *= 2 + 1;</code> sonrası x kaçtır?", ["9", "7", "6", "3", "12"], 0, "x = x * (2 + 1) = 9; birleşik atamada sağ taraf önce hesaplanır."],
["Döngünün o anki turunu atlayıp bir sonraki tura geçmeyi sağlayan deyim hangisidir?", ["continue", "break", "return", "goto", "exit"], 0, "break döngüden tamamen çıkar."]
]
},
{
title: "Diziler, Göstericiler ve Dizgiler", freq: 3,
hook: "Sınıftaki 40 öğrencinin notu için 40 ayrı değişken mi tanımlayacaksın? Dizi, aynı türden verileri tek bir adla sıraya dizer.",
focus: ["Dizi tanımlama; indisin 0'dan başlaması; son eleman n−1", "Dizilerin for döngüsüyle dolaşılması; toplam, en büyük bulma", "İki boyutlu diziler (matris)", "Gösterici (pointer): & adres, * içerik; dizi adı ilk elemanın adresidir", "Dizgi (string): karakter dizisi ve '\\0' sonlandırıcı; strlen, strcpy, strcmp, strcat"],
lessons: [
{h: "Diziler", t: "**Dizi**, aynı tipteki elemanların bellekte **ardışık** saklandığı yapıdır: <code>int notlar[5];</code>. Elemanlara **indis** ile erişilir ve indis **0'dan başlar**: ilk eleman <code>notlar[0]</code>, son eleman <code>notlar[4]</code>. 5 elemanlı dizide <code>notlar[5]</code> dizinin dışıdır ve hatalı sonuçlar üretir.\n\nDiziler tanımlanırken ilk değer verilebilir: <code>int a[4] = {3, 8, 1, 6};</code>. Dizi üzerinde işlem yapmanın tipik yolu bir for döngüsüdür.",
 d: {type: "table", head: ["İndis", "0", "1", "2", "3"], rows: [["a[i]", "3", "8", "1", "6"]]},
 d2: {type: "code", src: "int a[4] = {3, 8, 1, 6};\nint enb = a[0];\nfor (int i = 1; i < 4; i++)\n    if (a[i] > enb) enb = a[i];\nprintf(\"%d\", enb);", out: "8"},
 c: ["<code>int a[4] = {3, 8, 1, 6};</code> için <code>a[2]</code> kaçtır?", ["1", "8", "6"], 0, "İndis 0'dan başlar: a[0]=3, a[1]=8, a[2]=1."]},
{h: "İki boyutlu diziler", t: "İki boyutlu dizi satır ve sütunlardan oluşan bir tablodur: <code>int m[2][3];</code> 2 satır, 3 sütun, toplam 6 eleman. <code>m[1][2]</code> ikinci satırın üçüncü elemanıdır. Elemanlar bellekte **satır satır** saklanır. İki boyutlu diziler iç içe iki for döngüsüyle dolaşılır.",
 d: {type: "table", head: ["", "sütun 0", "sütun 1", "sütun 2"], rows: [["satır 0", "m[0][0] = 1", "m[0][1] = 2", "m[0][2] = 3"], ["satır 1", "m[1][0] = 4", "m[1][1] = 5", "<b>m[1][2] = 6</b>"]]},
 c: ["<code>int t[3][4];</code> dizisinde toplam kaç eleman vardır?", ["12", "7", "20"], 0, "3 satır × 4 sütun = 12."]},
{h: "Göstericiler ve dizgiler", t: "**Gösterici (pointer)**, başka bir değişkenin **bellek adresini** tutan değişkendir: <code>int *p;</code>. **&** işleci bir değişkenin adresini verir, ***** işleci ise göstericinin gösterdiği adresteki **değere** ulaşır.\n\n<code>int x = 10; int *p = &x;</code> dersek p, x'in adresini tutar; <code>*p = 20;</code> dediğimizde x'in değeri 20 olur. Dizi adı, dizinin **ilk elemanının adresidir**: <code>a</code> ile <code>&a[0]</code> aynıdır ve <code>*(a + 2)</code>, <code>a[2]</code> demektir.\n\nC'de **dizgi (string)**, sonu **'\\0' (null karakter)** ile biten bir **char dizisidir**. \"YBS\" dizgisi bellekte 4 bayt kaplar: 'Y', 'B', 'S', '\\0'. <code>string.h</code> içindeki fonksiyonlar: **strlen** uzunluk ('\\0' sayılmaz), **strcpy** kopyalama, **strcat** birleştirme, **strcmp** karşılaştırma (eşitse 0 döner).",
 d: {type: "code", src: "int x = 10;\nint *p = &x;    // p, x'in adresini tutar\n*p = 20;        // x artık 20\nprintf(\"%d\\n\", x);\n\nchar ad[10] = \"YBS\";\nprintf(\"%d\\n\", (int)strlen(ad));   // 3", out: "20\n3"},
 tip: "& “adresi nedir?”, * “o adreste ne var?” diye sorar.",
 c: ["<code>char s[] = \"AOF\";</code> dizisi bellekte kaç bayt yer kaplar?", ["4", "3", "8"], 0, "3 karakter + sondaki '\\0' = 4 bayt."]}
],
cards: [["Dizi", "Aynı tipte elemanların ardışık saklandığı yapı"], ["Dizi indisi", "0'dan başlar; n elemanlı dizinin son indisi n−1"], ["int m[2][3]", "2 satır, 3 sütun, 6 eleman"], ["Gösterici", "Başka bir değişkenin adresini tutan değişken"], ["& işleci", "Değişkenin adresini verir"], ["* işleci (gösterici)", "Adresteki değere ulaşır"], ["Dizi adı", "İlk elemanın adresi: a == &a[0]"], ["Dizgi sonu", "'\\0' null karakteri"], ["strlen", "Dizginin uzunluğu ('\\0' hariç)"], ["strcmp", "İki dizgiyi karşılaştırır; eşitse 0"]],
quiz: [
["<code>int d[10];</code> dizisinin son elemanına nasıl erişilir?", ["d[9]", "d[10]", "d[0]", "d[11]", "d[-1]"], 0, "İndisler 0'dan 9'a kadardır."],
["<code>int a[] = {4, 7, 2, 9};</code> ise <code>a[1] + a[3]</code> kaçtır?", ["16", "6", "11", "13", "9"], 0, "a[1] = 7, a[3] = 9; toplam 16."],
["<code>int x = 5; int *p = &amp;x; *p = *p + 3;</code> sonrası x kaçtır?", ["8", "5", "3", "x'in adresi", "Tanımsız"], 0, "*p, x'in kendisine karşılık gelir."],
["C'de dizgilerin sonunu belirten karakter hangisidir?", ["'\\0'", "'\\n'", "'.'", "' '", "'\\t'"], 0, "Null karakter, dizginin bittiğini gösterir."],
["<code>strlen(\"Anadolu\")</code> ifadesinin değeri kaçtır?", ["7", "8", "6", "9", "0"], 0, "'\\0' uzunluğa dahil edilmez."],
["İki dizgi eşit olduğunda strcmp fonksiyonu hangi değeri döndürür?", ["0", "1", "-1", "Dizgi uzunluğu", "true"], 0, "Eşitlikte 0, farklılıkta pozitif ya da negatif değer döner."],
["<code>int a[5];</code> tanımında a ifadesi neyi gösterir?", ["Dizinin ilk elemanının adresini", "Dizinin eleman sayısını", "Son elemanın değerini", "Dizinin toplamını", "Dizinin boyutunu bayt olarak"], 0, "Dizi adı &a[0] ile aynıdır."],
["<code>int m[3][2] = {{1,2},{3,4},{5,6}};</code> için <code>m[2][0]</code> kaçtır?", ["5", "3", "2", "6", "4"], 0, "Üçüncü satırın ilk elemanı 5'tir."]
]
},
{
title: "Fonksiyonlar", freq: 2,
hook: "Her seferinde çay demlemeyi baştan anlatmazsın; “çay demle” dersin. Fonksiyon, bir işi bir kez tanımlayıp istediğin kadar çağırmaktır.",
focus: ["Fonksiyon tanımı: dönüş tipi, ad, parametreler, gövde, return", "Fonksiyon prototipi (bildirimi)", "void fonksiyonlar", "Değer ile çağırma ve adres (referans) ile çağırma", "Yerel ve global değişkenler; özyineleme (recursion)"],
lessons: [
{h: "Fonksiyonun anatomisi", t: "**Fonksiyon**, belirli bir işi yapan ve adıyla çağrılabilen kod bloğudur. Programı küçük, okunur, tekrar kullanılabilir parçalara böler.\n\nTanım şu parçalardan oluşur: **dönüş tipi** (int, float, void), **ad**, parantez içinde **parametreler** ve gövde. Değer döndüren fonksiyon **return** ile sonucu çağırana gönderir. Değer döndürmeyen fonksiyonun dönüş tipi **void**'dir.\n\nFonksiyon main'den sonra tanımlanacaksa, main'den önce **prototipi (bildirimi)** yazılır: <code>int topla(int a, int b);</code>.",
 d: {type: "code", src: "#include <stdio.h>\n\nint kare(int n);              // prototip\n\nint main(void) {\n    int s = kare(4) + kare(2);  // çağrı\n    printf(\"%d\", s);\n    return 0;\n}\n\nint kare(int n) {             // tanım\n    return n * n;\n}", out: "20"},
 c: ["Değer döndürmeyen bir fonksiyonun dönüş tipi nedir?", ["void", "int", "null"], 0, "void “boş” demektir."]},
{h: "Değer ile mi, adres ile mi?", t: "C'de parametreler varsayılan olarak **değer ile** aktarılır: fonksiyon argümanın bir **kopyası**yla çalışır, orijinal değişken değişmez.\n\nFonksiyonun çağıranın değişkenini değiştirmesi gerekiyorsa **adres ile (referans ile)** aktarım yapılır: değişkenin adresi (&x) gönderilir, fonksiyon da gösterici (int *p) parametresi alır. scanf'in değişkenlerin adresini istemesinin nedeni budur. Diziler fonksiyonlara her zaman adres olarak aktarılır.",
 d: {type: "code", src: "void arttir1(int a)  { a = a + 1; }\nvoid arttir2(int *a) { *a = *a + 1; }\n\nint x = 5;\narttir1(x);   printf(\"%d \", x);   // 5\narttir2(&x);  printf(\"%d\", x);    // 6", out: "5 6"},
 c: ["Yukarıdaki örnekte arttir1(x) neden x'i değiştirmedi?", ["Fonksiyon x'in bir kopyasıyla çalıştı", "return yazılmadığı için hata verdi", "x global değişken olduğu için"], 0, "Değer ile çağırmada orijinal değişkene dokunulmaz."]},
{h: "Kapsam ve özyineleme", t: "Bir fonksiyonun içinde tanımlanan değişken **yerel (local)** değişkendir; sadece o fonksiyonda görülür ve fonksiyon bitince yok olur. Tüm fonksiyonların dışında tanımlanan değişken **global**'dir ve her yerden erişilebilir. <code>static</code> yerel değişken ise değerini çağrılar arasında korur.\n\n**Özyineleme (recursion)**, bir fonksiyonun kendini çağırmasıdır. Her özyinelemeli fonksiyonda mutlaka bir **durma (temel) koşulu** olmalıdır; yoksa sonsuza kadar çağırır ve bellek (yığın) taşar. Faktöriyel klasik örnektir: n! = n × (n − 1)!, 0! = 1.",
 d: {type: "code", src: "int fakt(int n) {\n    if (n <= 1) return 1;       // durma koşulu\n    return n * fakt(n - 1);     // kendini çağırır\n}\n// fakt(4) = 4 * fakt(3) = 4 * 3 * fakt(2) = 4 * 3 * 2 * 1 = 24"},
 d2: {type: "flow", items: [["fakt(4)", "4 × fakt(3)"], ["fakt(3)", "3 × fakt(2)"], ["fakt(2)", "2 × fakt(1)"], ["fakt(1)", "durma: 1"], ["Geri dönüş", "2 → 6 → 24"]]},
 c: ["Özyinelemeli bir fonksiyonda durma koşulu olmazsa ne olur?", ["Fonksiyon kendini sonsuza dek çağırır ve bellek taşar", "Fonksiyon bir kez çalışıp durur", "Derleyici koşulu kendisi ekler"], 0, "Buna yığın taşması (stack overflow) denir."]}
],
cards: [["Fonksiyon prototipi", "Fonksiyonun main'den önce yapılan bildirimi: tip, ad, parametreler"], ["return", "Fonksiyondan değer döndürür ve fonksiyonu bitirir"], ["void", "Değer döndürmeyen fonksiyon tipi"], ["Değer ile çağırma", "Fonksiyon kopyayla çalışır; orijinal değişmez"], ["Adres ile çağırma", "Adres gönderilir; fonksiyon orijinali değiştirebilir"], ["Yerel değişken", "Tanımlandığı fonksiyonda geçerli"], ["Global değişken", "Tüm fonksiyonların dışında; her yerden erişilir"], ["Özyineleme", "Fonksiyonun kendini çağırması; durma koşulu şart"], ["static yerel değişken", "Değerini çağrılar arasında korur"]],
quiz: [
["Fonksiyonun main'den sonra tanımlanması durumunda main'den önce yazılan bildirime ne denir?", ["Prototip", "Gövde", "Parametre", "Argüman", "Makro"], 0, "Derleyiciye fonksiyonun tipini ve parametrelerini önceden bildirir."],
["<code>int f(int x) { return 2 * x + 1; }</code> için <code>f(f(1))</code> kaçtır?", ["7", "3", "5", "9", "4"], 0, "f(1) = 3, f(3) = 7."],
["Değer ile çağırmada fonksiyon içinde parametreye yapılan değişiklik için hangisi doğrudur?", ["Çağıran fonksiyondaki değişkeni etkilemez", "Çağıran değişkeni de değiştirir", "Derleme hatasına yol açar", "Global değişkene dönüşür", "Program sonlanır"], 0, "Fonksiyon kopyayla çalışır."],
["Bir fonksiyonun kendi kendini çağırmasına ne ad verilir?", ["Özyineleme", "Aşırı yükleme", "Kalıtım", "Kapsülleme", "Döngü"], 0, "Recursion; durma koşulu gerektirir."],
["Aşağıdaki fonksiyon başlıklarından hangisi değer döndürmez?", ["void yaz(int n)", "int topla(int a, int b)", "float ort(int a[])", "char harf(void)", "double kok(double x)"], 0, "void dönüş tipi değer döndürmez."],
["<code>int g(int n) { if (n == 0) return 0; return n + g(n - 1); }</code> için <code>g(4)</code> kaçtır?", ["10", "4", "24", "0", "9"], 0, "4 + 3 + 2 + 1 + 0 = 10."],
["Bir fonksiyon içinde tanımlanan ve yalnızca o fonksiyonda geçerli olan değişkene ne denir?", ["Yerel değişken", "Global değişken", "Sabit", "Gösterici", "Dizi"], 0, "Fonksiyon bitince yerel değişken yok olur."],
["Bir fonksiyonun çağıranın değişkenini değiştirebilmesi için parametre nasıl aktarılmalıdır?", ["Adresi gönderilerek (gösterici ile)", "Değeri gönderilerek", "const olarak", "Prototipsiz", "void olarak"], 0, "Adres ile çağırmada fonksiyon *p ile orijinale ulaşır."]
]
}
]
});
