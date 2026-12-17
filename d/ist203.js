(window.YBS = window.YBS || []).push({
id: "ist203", code: "İST203U", name: "İstatistik", short: "İstatistik", sem: 3, color: "#7ee0c3", mid: 4,
about: "Veriyi toplamaktan özetlemeye, olasılıktan örneklemeye ve hipotez testine kadar karar vermenin sayısal dili.",
exam: "Sorular iki türlü gelir: kavram soruları (“hangisi nitel değişkendir”, “hangisi bir değişkenlik ölçüsüdür”) ve küçük hesaplamalar (aritmetik ortalama, medyan, mod, varyans, basit olasılık, endeks). Hesap makinesi gerektirmeyecek kadar küçük sayılarla kurulur. Ara sınav ilk 4 üniteden gelir; ortalamalar ve dağılma ölçüleri ile olasılık en çok soru üreten ünitelerdir.",
units: [
{
title: "İstatistiğin Tanımı ve Temel Kavramlar", freq: 2,
hook: "Bir hastane “ilacımız işe yarıyor” diyor. Bunu 20 hastaya bakarak mı söylüyor, 20.000 hastaya bakarak mı? İstatistik, bu sorunun cevabını sorabilmektir.",
focus: ["Ana kütle (evren) ve örneklem farkı", "Parametre ve istatistik (örneklem istatistiği) farkı", "Betimsel ve çıkarımsal istatistik", "Değişken türleri: nitel/nicel, kesikli/sürekli", "Ölçme düzeyleri: sınıflama, sıralama, aralık, oran"],
lessons: [
{h: "İstatistik ne işe yarar?", t: "**İstatistik**, belirsizlik altında karar verebilmek için veriyi toplama, düzenleme, özetleme, çözümleme ve yorumlama bilimidir. Bilimsel araştırmanın ortak aracıdır: hipotez kurulur, veri toplanır, veri istatistikle sınanır.\n\nİki büyük kolu vardır. **Betimsel istatistik** eldeki veriyi özetler: tablo, grafik, ortalama, yüzde. **Çıkarımsal istatistik** ise küçük bir gruptan (örneklem) bütün hakkında (ana kütle) tahmin ve karar üretir.",
 d: {type: "cols", sep: "vs", cols: [{h: "Betimsel istatistik", items: ["eldeki veriyi özetler", "tablo, grafik", "ortalama, yüzde, standart sapma", "“sınıfın ortalaması 64”"]}, {h: "Çıkarımsal istatistik", items: ["örneklemden ana kütleye genelleme", "tahmin, güven aralığı", "hipotez testi", "“Türkiye'deki tüm öğrencilerin ortalaması 60–68 arası”"]}]},
 c: ["Bir anket şirketi 2.000 kişiye sorup “seçmenlerin %42'si A partisini destekliyor” diyor. Bu hangi istatistik türüdür?", ["Çıkarımsal", "Betimsel", "Tanımsal"], 0, "Küçük bir gruptan bütün seçmenler hakkında genelleme yapılıyor. Bu çıkarımdır."]},
{h: "Ana kütle, örneklem, parametre", t: "İncelemek istediğimiz tüm birimlerin oluşturduğu topluluğa **ana kütle (evren, popülasyon)** denir. Ana kütleden seçilen ve gerçekten incelenen parçaya **örneklem** denir. Her bir gözlem konusu (kişi, işletme, ürün) bir **birim**dir.\n\nAna kütleyi betimleyen sayılara **parametre** (μ, σ, P), örneklemden hesaplanan sayılara **istatistik** (x̄, s, p) denir. Parametre genelde bilinmez; istatistikle tahmin edilir.",
 d: {type: "flow", items: [["Ana kütle", "tüm öğrenciler; parametre μ"], ["Örnekleme", "rastgele seçim"], ["Örneklem", "500 öğrenci; istatistik x̄"], ["Çıkarım", "x̄ ile μ tahmin edilir"]]},
 tip: "Parametre = Popülasyon (ikisi de P ile başlar). İstatistik = örneklem.",
 c: ["Bir fabrikada üretilen tüm ampullerin ortalama ömrü (μ) neyin örneğidir?", ["Parametre", "İstatistik", "Değişken"], 0, "Ana kütleyi betimleyen sayıdır, bu yüzden parametredir."]},
{h: "Değişkenler ve ölçme düzeyleri", t: "Birimden birime değişen özelliğe **değişken** denir. **Nitel (kategorik)** değişken sayı ile değil sınıfla ifade edilir: cinsiyet, kan grubu, şehir. **Nicel** değişken sayıyla ölçülür. Nicel değişken **kesikli** (sayılabilir: çocuk sayısı) ya da **sürekli** (ölçülebilir: boy, ağırlık, süre) olabilir.\n\nÖlçme düzeyleri, en zayıftan en güçlüye dörde ayrılır. **Sınıflama (nominal)**: sadece etiket. **Sıralama (ordinal)**: sıra var, aralıklar eşit değil. **Aralık**: eşit aralık var ama gerçek sıfır yok (sıcaklık °C). **Oran**: gerçek sıfır var, oran kurulabilir (gelir, ağırlık).",
 d: {type: "layers", multi: 1, items: [["Oran ölçeği", "gerçek sıfır: gelir, boy, ağırlık"], ["Aralık ölçeği", "eşit aralık, keyfî sıfır: °C, IQ"], ["Sıralama ölçeği", "sıra var: eğitim düzeyi, rütbe"], ["Sınıflama ölçeği", "sadece etiket: cinsiyet, plaka kodu"]], note: "Yukarı çıktıkça daha çok matematiksel işlem yapılabilir"},
 ex: "“Hiç memnun değilim, memnunum, çok memnunum” seçenekleri sıralama ölçeğidir: çok memnun > memnun diyebiliriz ama aradaki fark eşit mi bilemeyiz. 0 °C “sıcaklık yok” demek değildir; bu yüzden 20 °C, 10 °C'nin iki katı sıcak değildir (aralık ölçeği).",
 c: ["Öğrencilerin doğum yeri hangi ölçme düzeyindedir?", ["Sınıflama", "Sıralama", "Oran"], 0, "Şehirler arasında sıra ya da büyüklük yoktur; sadece etikettir."]}
],
cards: [["Ana kütle (evren)", "İncelenmek istenen birimlerin tamamı"], ["Örneklem", "Ana kütleden seçilip incelenen birimler"], ["Parametre", "Ana kütleye ait sayısal özellik (μ, σ)"], ["İstatistik (örneklem istatistiği)", "Örneklemden hesaplanan değer (x̄, s)"], ["Betimsel istatistik", "Veriyi tablo, grafik ve özet ölçülerle betimler"], ["Çıkarımsal istatistik", "Örneklemden ana kütle hakkında tahmin ve karar"], ["Kesikli değişken", "Sayılabilen değerler alır: çocuk sayısı"], ["Sürekli değişken", "İki değer arasında sonsuz değer alabilir: boy, süre"], ["Aralık ölçeği", "Eşit aralık, keyfî sıfır: sıcaklık °C"], ["Oran ölçeği", "Gerçek sıfır noktası var: gelir, ağırlık"]],
quiz: [
["Aşağıdakilerden hangisi ana kütle parametresine örnektir?", ["Tüm seçmenlerin destek oranı P", "500 kişilik örneklemin ortalaması x̄", "Örneklem standart sapması s", "Örneklemdeki kadın sayısı", "Örneklem oranı p"], 0, "Parametreler ana kütleye aittir ve genelde Yunan harfi ya da büyük harfle gösterilir."],
["Aşağıdaki değişkenlerden hangisi nitel değişkendir?", ["Kan grubu", "Aylık gelir", "Yaş", "Ailedeki çocuk sayısı", "Boy uzunluğu"], 0, "Kan grubu A, B, AB, 0 gibi sınıflarla ifade edilir."],
["Aşağıdakilerden hangisi sürekli değişkendir?", ["Bir koşucunun 100 m süresi", "Bir sınıftaki öğrenci sayısı", "Bir evdeki oda sayısı", "Bir maçta atılan gol sayısı", "Bir günde satılan araba sayısı"], 0, "Süre ölçülerek elde edilir ve kesirli değerler alabilir."],
["Sıcaklığın Celsius cinsinden ölçülmesi hangi ölçme düzeyine örnektir?", ["Aralık", "Oran", "Sıralama", "Sınıflama", "Kesikli"], 0, "Eşit aralıklıdır ama 0 °C gerçek bir yokluk noktası değildir."],
["Bir yarışmada derece sıralaması (1., 2., 3.) hangi ölçme düzeyindedir?", ["Sıralama", "Sınıflama", "Aralık", "Oran", "Sürekli"], 0, "Sıra bilgisi vardır ama dereceler arasındaki farklar eşit değildir."],
["Gerçek sıfır noktasına sahip olan ve oran kurulmasına izin veren ölçek hangisidir?", ["Oran ölçeği", "Aralık ölçeği", "Sıralama ölçeği", "Sınıflama ölçeği", "Likert ölçeği"], 0, "Gelir 0 ise gerçekten gelir yoktur; 2.000 TL, 1.000 TL'nin iki katıdır."],
["Elde edilen verilerin tablo ve grafiklerle özetlenmesi hangi istatistik dalının konusudur?", ["Betimsel istatistik", "Çıkarımsal istatistik", "Olasılık kuramı", "Örnekleme kuramı", "Bayesçi istatistik"], 0, "Özetleme ve sunma betimsel istatistiktir."],
["Ana kütleden seçilerek üzerinde inceleme yapılan birimler topluluğuna ne ad verilir?", ["Örneklem", "Parametre", "Değişken", "Tamsayım", "Evren"], 0, "Ana kütlenin bir parçasıdır ve ana kütleyi temsil etmesi beklenir."]
]
},
{
title: "Veri Derleme, Düzenleme ve Grafikler", freq: 2,
hook: "1.000 satırlık bir satış listesine bakıp bir şey anlayamazsın. Aynı veriyi tek bir grafiğe döktüğünde ise beş saniyede hikâyeyi görürsün.",
focus: ["Birincil ve ikincil veri; anket, gözlem, deney", "Frekans tablosu: frekans, göreli frekans, birikimli frekans", "Sınıf aralığı, sınıf sayısı ve sınıf orta noktası", "Grafik türleri: sütun, daire (pasta), histogram, frekans poligonu, serpilme", "Hangi veriye hangi grafik"],
lessons: [
{h: "Veri nereden gelir?", t: "Araştırmacının kendi topladığı veriye **birincil veri**, başkasının daha önce topladığı ve yayımladığı veriye (TÜİK, Merkez Bankası) **ikincil veri** denir.\n\nBirincil veri toplamanın üç temel yolu vardır: **anket/görüşme** (sorarak), **gözlem** (izleyerek, kayıt tutarak) ve **deney** (koşulları kontrol edip değiştirerek). Ana kütlenin tamamına ulaşmaya **tamsayım** (sayım), bir kısmına ulaşmaya **örnekleme** denir.",
 d: {type: "tree", root: "Veri kaynakları", multi: 1, kids: [["Birincil veri", "anket, gözlem, deney"], ["İkincil veri", "TÜİK, raporlar, veritabanları"]]},
 c: ["Bir öğrenci tezinde TÜİK'in işsizlik verilerini kullanıyor. Bu hangi veri türüdür?", ["İkincil veri", "Birincil veri", "Deneysel veri"], 0, "Veriyi başka bir kurum toplamıştır."]},
{h: "Frekans tablosu", t: "Ham veriyi düzenlemenin ilk adımı **frekans tablosu**dur. Her değerin ya da sınıfın kaç kez tekrarlandığı **frekans (f)**, toplam içindeki payı **göreli frekans (f/n)**, kendisi ve öncekilerin toplamı **birikimli (kümülatif) frekans**tır.\n\nVeri çok sayıda farklı değer alıyorsa **sınıflandırılır**: 0–10, 10–20 gibi. Sınıfın alt ve üst sınırının ortalaması **sınıf orta noktası**, üst sınır eksi alt sınır **sınıf aralığı (genişliği)**dır.",
 d: {type: "table", head: ["Not aralığı", "f", "Göreli f", "Birikimli f"], rows: [["0–20", "2", "0,10", "2"], ["20–40", "4", "0,20", "6"], ["40–60", "6", "0,30", "12"], ["60–80", "5", "0,25", "17"], ["80–100", "3", "0,15", "20"]]},
 ex: "Tabloya bakınca: 40–60 sınıfının orta noktası 50, genişliği 20'dir. 60'ın altında not alan öğrenci sayısı birikimli frekanstan okunur: 12. Göreli frekansların toplamı her zaman 1'dir.",
 c: ["Yukarıdaki tabloda 60–80 aralığının sınıf orta noktası kaçtır?", ["70", "60", "80"], 0, "(60 + 80) / 2 = 70."]},
{h: "Doğru grafiği seç", t: "**Sütun (çubuk) grafik** nitel ya da kesikli veride kategorileri karşılaştırır. **Daire (pasta) grafik** bir bütünün parçalarını yüzde olarak gösterir. **Histogram**, sürekli verinin sınıflandırılmış frekanslarını bitişik dikdörtgenlerle gösterir; sütunlar arasında boşluk yoktur. **Frekans poligonu** histogram sütunlarının orta noktalarının çizgiyle birleştirilmesidir. **Serpilme (saçılım) diyagramı** iki nicel değişken arasındaki ilişkiyi noktalarla gösterir. **Zaman serisi (çizgi) grafiği** bir değişkenin zamana göre değişimini izler.",
 d: {type: "table", head: ["Grafik", "Ne için?"], rows: [["Sütun", "kategorileri karşılaştırmak"], ["Daire (pasta)", "bütünün yüzde dağılımı"], ["Histogram", "sürekli verinin dağılımı, bitişik sütunlar"], ["Frekans poligonu", "histogramın orta noktalarını birleştiren çizgi"], ["Serpilme", "iki nicel değişkenin ilişkisi"], ["Çizgi", "zaman içindeki değişim"]]},
 tip: "Histogramda sütunlar birbirine değer, çünkü veri süreklidir. Sütun grafikte aralık bırakılır.",
 c: ["Reklam harcaması ile satışlar arasındaki ilişkiyi görmek için hangi grafik en uygundur?", ["Serpilme diyagramı", "Daire grafiği", "Histogram"], 0, "İki nicel değişkenin birlikte değişimi serpilme diyagramıyla görülür."]}
],
cards: [["Birincil veri", "Araştırmacının kendisinin topladığı veri"], ["İkincil veri", "Başkalarınca toplanmış, yayımlanmış veri"], ["Tamsayım", "Ana kütledeki tüm birimlere ulaşmak"], ["Göreli frekans", "Frekans / toplam gözlem sayısı (f/n)"], ["Birikimli frekans", "Bir sınıfa kadar olan frekansların toplamı"], ["Sınıf orta noktası", "(alt sınır + üst sınır) / 2"], ["Histogram", "Sürekli verinin frekanslarını bitişik sütunlarla gösteren grafik"], ["Frekans poligonu", "Histogram orta noktalarını birleştiren çizgi grafik"], ["Serpilme diyagramı", "İki nicel değişken arasındaki ilişkiyi gösteren nokta grafiği"]],
quiz: [
["Sürekli bir değişkenin sınıflandırılmış frekans dağılımını bitişik dikdörtgenlerle gösteren grafik hangisidir?", ["Histogram", "Daire grafiği", "Sütun grafiği", "Serpilme diyagramı", "Kutu grafiği"], 0, "Histogramda sütunlar arasında boşluk bırakılmaz."],
["Bir sınıfın alt sınırı 30, üst sınırı 50 ise sınıf orta noktası kaçtır?", ["40", "20", "30", "45", "80"], 0, "(30 + 50) / 2 = 40."],
["Toplam 50 gözlemin 10'u bir sınıfta ise bu sınıfın göreli frekansı kaçtır?", ["0,20", "0,10", "0,50", "5", "10"], 0, "10 / 50 = 0,20."],
["Bir bütünün parçalarının yüzde paylarını göstermek için en uygun grafik hangisidir?", ["Daire (pasta) grafiği", "Histogram", "Serpilme diyagramı", "Frekans poligonu", "Zaman serisi grafiği"], 0, "Daire dilimleri bütünün parçalarını gösterir."],
["Araştırmacının anket uygulayarak kendisinin topladığı veri hangisidir?", ["Birincil veri", "İkincil veri", "Zaman serisi verisi", "Tamsayım verisi", "Yayımlanmış veri"], 0, "Doğrudan kaynaktan toplanan veridir."],
["Frekans tablosunda bir sınıfa kadar olan tüm frekansların toplamına ne denir?", ["Birikimli frekans", "Göreli frekans", "Sınıf aralığı", "Mutlak frekans", "Yüzde frekans"], 0, "Kümülatif frekans da denir."],
["Ana kütledeki tüm birimlerin tek tek incelenmesine ne ad verilir?", ["Tamsayım", "Örnekleme", "Deney", "Gözlem", "Sınıflama"], 0, "Nüfus sayımı tamsayıma örnektir."],
["Histogramdaki sütunların üst orta noktalarının doğrularla birleştirilmesiyle elde edilen grafik hangisidir?", ["Frekans poligonu", "Daire grafiği", "Serpilme diyagramı", "Sütun grafiği", "Gövde-yaprak grafiği"], 0, "Poligon, dağılımın şeklini çizgiyle gösterir."]
]
},
{
title: "Ortalamalar, Değişkenlik ve Dağılma Ölçüleri", freq: 3,
hook: "İki sınıfın ortalaması 60. Birinde herkes 55–65 arası almış, diğerinde yarısı 20 yarısı 100. Ortalama aynı, hikâye bambaşka.",
focus: ["Aritmetik ortalama, medyan ve mod hesabı", "Uç değerlerin ortalamaya etkisi; medyanın dayanıklılığı", "Değişim aralığı (açıklık), varyans ve standart sapma", "Değişim katsayısı (standart sapma / ortalama)", "Simetri ve çarpıklık: ortalama, medyan, mod sıralaması"],
lessons: [
{h: "Merkezi eğilim: ortalama, medyan, mod", t: "**Aritmetik ortalama** tüm değerlerin toplamının gözlem sayısına bölümüdür: x̄ = Σx / n. **Medyan (ortanca)** veriler küçükten büyüğe dizildiğinde tam ortadaki değerdir; gözlem sayısı çiftse ortadaki iki değerin ortalamasıdır. **Mod (tepe değeri)** en sık tekrarlanan değerdir.\n\nOrtalama tüm değerleri kullanır ama **uç değerlerden** çok etkilenir. Medyan uç değerlere karşı dayanıklıdır; bu yüzden gelir gibi çarpık verilerde medyan tercih edilir. Mod nitel veride de kullanılabilen tek merkezi eğilim ölçüsüdür.",
 d: {type: "table", head: ["Veri: 2, 3, 3, 5, 7", "Hesap", "Sonuç"], rows: [["Aritmetik ortalama", "(2+3+3+5+7) / 5", "4"], ["Medyan", "sıralı 5 değerin 3.'sü", "3"], ["Mod", "en sık tekrar eden", "3"]]},
 ex: "Beş kişinin maaşı 20, 22, 24, 26 ve 200 bin TL olsun. Ortalama 58,4 bin TL çıkar ama kimse bu kadar kazanmaz. Medyan 24 bin TL'dir ve “tipik” çalışanı çok daha iyi anlatır.",
 c: ["4, 8, 6, 10 verisinin medyanı kaçtır?", ["7", "6", "8"], 0, "Sırala: 4, 6, 8, 10. Ortadaki iki değerin ortalaması (6 + 8) / 2 = 7."]},
{h: "Ne kadar dağınık? Açıklık, varyans, standart sapma", t: "**Değişim aralığı (açıklık)** en büyük değer eksi en küçük değerdir; hızlıdır ama sadece iki uca bakar.\n\n**Varyans**, her değerin ortalamadan farkının karesinin ortalamasıdır. Ana kütlede σ² = Σ(x − μ)² / N, örneklemde s² = Σ(x − x̄)² / (n − 1) kullanılır. **Standart sapma** varyansın kareköküdür ve verinin kendi birimindedir. Küçük standart sapma, değerlerin ortalama etrafında toplandığını gösterir.",
 d: {type: "flow", items: [["1. Ortalama", "2, 4, 6 → x̄ = 4"], ["2. Farklar", "−2, 0, +2"], ["3. Kareler", "4, 0, 4 → toplam 8"], ["4. Varyans", "8 / (3−1) = 4"], ["5. Std. sapma", "√4 = 2"]]},
 tip: "Farkların toplamı her zaman sıfırdır; bu yüzden kareleri alınır.",
 c: ["1, 5, 9 verisinin değişim aralığı kaçtır?", ["8", "4", "5"], 0, "En büyük − en küçük = 9 − 1 = 8."]},
{h: "Karşılaştırma: değişim katsayısı ve çarpıklık", t: "Birimleri ya da ortalamaları farklı iki seriyi karşılaştırmak için **değişim katsayısı (DK)** kullanılır: DK = (s / x̄) × 100. Birimsizdir; DK'sı büyük olan seri **daha heterojen** (daha değişken), küçük olan daha homojendir.\n\nDağılımın şekli de önemlidir. **Simetrik** dağılımda ortalama = medyan = mod. **Sağa (pozitif) çarpık** dağılımda kuyruk sağdadır ve ortalama > medyan > mod. **Sola (negatif) çarpık** dağılımda ortalama &lt; medyan &lt; mod.",
 d: {type: "plot", x: [0, 10], y: [0, 1], sx: 2, sy: 0.5, fns: [{f: "Math.exp(-((x-5)**2)/2)", l: "simetrik", c: "var(--sky)", at: 6.6, dx: 6, anchor: "start"}, {f: "x>0?0.9*x*Math.exp(1-x/2)/2:0", l: "sağa çarpık", c: "var(--pink)", at: 7.5, dy: -8}], xl: "değer"},
 ex: "A şirketinde maaş ortalaması 20.000, s = 2.000 (DK = %10). B şirketinde ortalama 50.000, s = 10.000 (DK = %20). Mutlak sapma B'de büyük olduğu gibi, göreli değişkenlik de B'de daha fazladır.",
 c: ["Ortalaması 50, standart sapması 5 olan serinin değişim katsayısı nedir?", ["%10", "%5", "%250"], 0, "5 / 50 × 100 = %10."]}
],
cards: [["Aritmetik ortalama", "Σx / n"], ["Medyan", "Sıralı verinin ortasındaki değer; uç değerlerden etkilenmez"], ["Mod", "En sık tekrarlanan değer; nitel veride de kullanılır"], ["Değişim aralığı", "En büyük − en küçük değer"], ["Örneklem varyansı", "Σ(x − x̄)² / (n − 1)"], ["Standart sapma", "Varyansın karekökü; verinin birimindedir"], ["Değişim katsayısı", "(s / x̄) × 100; farklı birimli serileri karşılaştırır"], ["Sağa çarpık dağılım", "Ortalama > medyan > mod; uzun kuyruk sağda"], ["Simetrik dağılım", "Ortalama = medyan = mod"]],
quiz: [
["3, 5, 7, 9, 11 serisinin aritmetik ortalaması kaçtır?", ["7", "5", "9", "35", "6"], 0, "35 / 5 = 7."],
["2, 4, 4, 4, 5, 7 serisinin modu kaçtır?", ["4", "5", "2", "7", "4,33"], 0, "4 üç kez tekrar ediyor."],
["Uç değerlerden en az etkilenen merkezi eğilim ölçüsü hangisidir?", ["Medyan", "Aritmetik ortalama", "Varyans", "Standart sapma", "Değişim aralığı"], 0, "Medyan sadece sıradaki konuma bakar."],
["Nitel (kategorik) bir değişken için kullanılabilecek merkezi eğilim ölçüsü hangisidir?", ["Mod", "Aritmetik ortalama", "Medyan", "Geometrik ortalama", "Varyans"], 0, "En çok görülen kategori moddur."],
["Varyansı 16 olan bir serinin standart sapması kaçtır?", ["4", "16", "8", "256", "2"], 0, "√16 = 4."],
["Ortalaması 200, standart sapması 20 olan bir serinin değişim katsayısı yüzde kaçtır?", ["10", "20", "5", "1", "180"], 0, "20 / 200 × 100 = 10."],
["Sağa çarpık bir dağılımda ortalama, medyan ve mod arasındaki ilişki hangisidir?", ["Ortalama > Medyan > Mod", "Ortalama = Medyan = Mod", "Mod > Medyan > Ortalama", "Medyan > Ortalama > Mod", "Mod > Ortalama > Medyan"], 0, "Sağdaki uç değerler ortalamayı yukarı çeker."],
["Aşağıdakilerden hangisi bir değişkenlik (dağılma) ölçüsüdür?", ["Standart sapma", "Medyan", "Mod", "Aritmetik ortalama", "Geometrik ortalama"], 0, "Standart sapma verinin ortalama etrafında ne kadar yayıldığını ölçer."]
]
},
{
title: "Endeksler", freq: 2,
hook: "“Fiyatlar geçen yıla göre %40 arttı” cümlesi tek bir ürünü değil, binlerce ürünü anlatıyor. Bunu mümkün kılan araç endekstir.",
focus: ["Endeksin tanımı; temel (baz) dönem ve cari dönem", "Basit endeks hesabı (cari / temel × 100)", "Sabit tabanlı ve zincirleme (değişken tabanlı) endeks", "Bileşik endeksler: Laspeyres (temel dönem miktarı) ve Paasche (cari dönem miktarı)", "Fiyat, miktar ve değer endeksleri; TÜFE, ÜFE"],
lessons: [
{h: "Basit endeks: bir ürün, iki dönem", t: "**Endeks**, bir değişkenin zaman ya da yer bakımından değişimini, seçilmiş bir **temel (baz) döneme** göre yüzde olarak gösteren göreli sayıdır. Temel dönemin endeksi her zaman **100**'dür.\n\nBasit fiyat endeksi = (cari dönem fiyatı / temel dönem fiyatı) × 100. Sonuç 140 ise fiyat temel döneme göre %40 artmıştır; 90 ise %10 azalmıştır.",
 d: {type: "bars", items: [["2022 (temel)", 100, "10 TL → 100"], ["2023", 130, "13 TL → 130"], ["2024", 160, "16 TL → 160"], ["2025", 210, "21 TL → 210"]], note: "Ekmek fiyatı örneği: her yıl 2022'ye göre karşılaştırılıyor"},
 c: ["Temel dönemde 50 TL olan ürün bugün 60 TL ise basit fiyat endeksi kaçtır?", ["120", "110", "20"], 0, "60 / 50 × 100 = 120; yani %20 artış."]},
{h: "Sabit tabanlı ve zincirleme endeks", t: "**Sabit tabanlı** endekste tüm dönemler aynı temel döneme göre hesaplanır: uzun dönem değişimini gösterir. **Zincirleme (değişken tabanlı)** endekste her dönem bir önceki döneme göre hesaplanır: dönemden döneme değişimi gösterir.\n\nZincirleme endeks = (bu dönem / önceki dönem) × 100.",
 d: {type: "table", head: ["Yıl", "Fiyat", "Sabit taban (2022=100)", "Zincirleme"], rows: [["2022", "10", "100", "—"], ["2023", "13", "130", "130"], ["2024", "16", "160", "123"], ["2025", "21", "210", "131"]]},
 tip: "Sabit taban: hep ilk yıla bak. Zincir: hep bir önceki yıla bak.",
 c: ["Fiyat 2024'te 20 TL, 2025'te 25 TL ise 2025 zincirleme endeksi kaçtır?", ["125", "120", "105"], 0, "25 / 20 × 100 = 125."]},
{h: "Bileşik endeks: Laspeyres ve Paasche", t: "Tek bir ürün yerine bir sepetin fiyat değişimini ölçmek için ürünler **miktarlarla ağırlıklandırılır**.\n\n**Laspeyres fiyat endeksi** ağırlık olarak **temel dönem miktarlarını** kullanır: Σ(p₁q₀) / Σ(p₀q₀) × 100. Sepet sabit kaldığı için hesaplaması kolaydır; TÜFE bu mantıkla hazırlanır. **Paasche fiyat endeksi** ağırlık olarak **cari dönem miktarlarını** kullanır: Σ(p₁q₁) / Σ(p₀q₁) × 100. **Fisher** endeksi ikisinin geometrik ortalamasıdır.\n\n**Değer endeksi** fiyat ve miktarın birlikte değişimini ölçer: Σ(p₁q₁) / Σ(p₀q₀) × 100.",
 d: {type: "cols", sep: "vs", cols: [{h: "Laspeyres", items: ["ağırlık: temel dönem miktarı q₀", "Σp₁q₀ / Σp₀q₀ × 100", "sepet sabit, kolay", "fiyat artışını abartma eğilimi"]}, {h: "Paasche", items: ["ağırlık: cari dönem miktarı q₁", "Σp₁q₁ / Σp₀q₁ × 100", "her dönem yeni miktar gerekir", "fiyat artışını eksik gösterme eğilimi"]}]},
 ex: "TÜFE (Tüketici Fiyat Endeksi) hanelerin satın aldığı mal ve hizmet sepetinin fiyat değişimini; ÜFE (Üretici Fiyat Endeksi) üreticilerin sattığı ürünlerin fiyat değişimini ölçer. İkisini de TÜİK yayımlar.",
 c: ["Ağırlık olarak temel dönem miktarlarını kullanan bileşik fiyat endeksi hangisidir?", ["Laspeyres", "Paasche", "Fisher"], 0, "L harfi: Laspeyres, “eski” (temel) miktar."]}
],
cards: [["Endeks", "Değişimi temel döneme göre yüzde olarak gösteren göreli sayı"], ["Temel dönem endeksi", "Her zaman 100"], ["Basit fiyat endeksi", "(p₁ / p₀) × 100"], ["Sabit tabanlı endeks", "Tüm dönemler aynı temel döneme göre"], ["Zincirleme endeks", "Her dönem bir önceki döneme göre"], ["Laspeyres", "Temel dönem miktarlarıyla ağırlıklandırılır: Σp₁q₀ / Σp₀q₀"], ["Paasche", "Cari dönem miktarlarıyla ağırlıklandırılır: Σp₁q₁ / Σp₀q₁"], ["Fisher endeksi", "Laspeyres ve Paasche'nin geometrik ortalaması"], ["Değer endeksi", "Σp₁q₁ / Σp₀q₀ × 100"]],
quiz: [
["Temel dönemde 80 TL olan bir ürünün fiyatı cari dönemde 100 TL'dir. Basit fiyat endeksi kaçtır?", ["125", "120", "80", "100", "25"], 0, "100 / 80 × 100 = 125."],
["Bir endeks serisinde temel dönemin endeks değeri kaçtır?", ["100", "0", "1", "10", "Cari dönem değeri"], 0, "Temel dönem her zaman 100 kabul edilir."],
["Laspeyres fiyat endeksinde ağırlık olarak ne kullanılır?", ["Temel dönem miktarları", "Cari dönem miktarları", "Temel dönem fiyatları", "Cari dönem fiyatları", "İki dönem miktarlarının ortalaması"], 0, "Σp₁q₀ / Σp₀q₀ × 100."],
["Paasche fiyat endeksinin formülü hangisidir?", ["Σp₁q₁ / Σp₀q₁ × 100", "Σp₁q₀ / Σp₀q₀ × 100", "Σp₁q₁ / Σp₀q₀ × 100", "p₁ / p₀ × 100", "Σq₁ / Σq₀ × 100"], 0, "Paasche cari dönem miktarlarıyla ağırlıklandırır."],
["Her dönemin bir önceki döneme göre hesaplandığı endekse ne ad verilir?", ["Zincirleme endeks", "Sabit tabanlı endeks", "Laspeyres endeksi", "Değer endeksi", "Miktar endeksi"], 0, "Değişken tabanlı endeks de denir."],
["Laspeyres ve Paasche endekslerinin geometrik ortalaması olan endeks hangisidir?", ["Fisher", "Marshall", "Basit endeks", "Zincirleme", "Değer"], 0, "Fisher ideal endeksi olarak da bilinir."],
["Fiyat endeksi 2024'te 150, 2025'te 180 ise fiyatlar bir yılda yüzde kaç artmıştır?", ["20", "30", "80", "18", "50"], 0, "180 / 150 = 1,2; yani %20 artış."],
["Fiyat ve miktardaki değişimin birlikte etkisini ölçen endeks hangisidir?", ["Değer endeksi", "Fiyat endeksi", "Miktar endeksi", "Zincirleme endeks", "Basit endeks"], 0, "Σp₁q₁ / Σp₀q₀ × 100 hem fiyat hem miktar değişimini içerir."]
]
},
{
title: "Olasılık Kuramı", freq: 3,
hook: "Hava durumu “yarın yağmur ihtimali %70” diyor. Bu sayı nereden çıkıyor ve ne anlama geliyor?",
focus: ["Deney, örnek uzay, olay kavramları", "Klasik, göreli frekans ve öznel olasılık", "Toplama kuralı; ayrık (bağdaşmaz) olaylar", "Çarpma kuralı; bağımsız olaylar; koşullu olasılık", "Rassal değişken; binom ve normal dağılımın temel özellikleri"],
lessons: [
{h: "Olasılığın dili", t: "Sonucu önceden kesin bilinmeyen işleme **deney** (rassal deney), tüm olası sonuçların kümesine **örnek uzay (S)**, örnek uzayın herhangi bir alt kümesine **olay** denir. Zar atma bir deneydir; S = {1, 2, 3, 4, 5, 6}; “çift gelmesi” bir olaydır: {2, 4, 6}.\n\nOlasılık her zaman **0 ile 1 arasındadır**. İmkânsız olayın olasılığı 0, kesin olayın olasılığı 1'dir. Bir olayın tümleyeninin olasılığı P(A′) = 1 − P(A).\n\n**Klasik** olasılık: istenen sonuç sayısı / tüm eşit olası sonuç sayısı. **Göreli frekans** olasılığı: çok sayıda denemede olayın görülme oranı. **Öznel** olasılık: kişinin deneyime dayalı tahmini.",
 d: {type: "cols", cols: [{h: "Klasik", items: ["eşit olası sonuçlar", "zar: P(6) = 1/6"]}, {h: "Göreli frekans", items: ["geçmiş gözlemler", "1.000 günün 300'ünde yağmur → 0,3"]}, {h: "Öznel", items: ["kişisel kanaat", "“projenin başarı şansı %80”"]}]},
 c: ["Bir zar atıldığında 4'ten büyük gelme olasılığı nedir?", ["1/3", "1/2", "2/3"], 0, "4'ten büyük: {5, 6}, yani 2/6 = 1/3."]},
{h: "Toplama ve çarpma kuralları", t: "**Toplama kuralı**: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Olaylar **ayrık (bağdaşmaz)** ise birlikte olamazlar, P(A ∩ B) = 0 olur ve kural P(A) + P(B)'ye iner.\n\n**Koşullu olasılık**: B olduğu bilindiğinde A'nın olasılığı P(A | B) = P(A ∩ B) / P(B).\n\n**Çarpma kuralı**: P(A ∩ B) = P(A) × P(B | A). Olaylar **bağımsız** ise birinin olması diğerini etkilemez: P(A ∩ B) = P(A) × P(B).",
 d: {type: "venn", la: "A", lb: "B", a: "yalnız A", b: "yalnız B", both: "A ∩ B iki kez sayılmasın diye bir kez çıkarılır", note: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"},
 ex: "Bir para iki kez atılıyor. İki atış bağımsızdır: P(iki kez yazı) = 1/2 × 1/2 = 1/4.\n\nBir sınıfta öğrencilerin %40'ı Excel, %30'u SQL biliyor, %10'u ikisini de biliyor. En az birini bilme olasılığı 0,40 + 0,30 − 0,10 = 0,60.",
 tip: "“Veya” → topla (kesişimi çıkar). “Ve” → çarp (bağımsızsa doğrudan).",
 c: ["Ayrık iki olay için P(A) = 0,2 ve P(B) = 0,5 ise P(A ∪ B) kaçtır?", ["0,7", "0,1", "0,6"], 0, "Ayrık olaylarda kesişim 0'dır: 0,2 + 0,5 = 0,7."]},
{h: "Rassal değişken ve dağılımlar", t: "Deneyin sonuçlarına sayı atayan fonksiyona **rassal (şans) değişken** denir. Kesikli ya da sürekli olabilir.\n\n**Binom dağılımı** kesiklidir: n bağımsız denemede, her denemede başarı olasılığı p iken başarı sayısının dağılımıdır. Beklenen değeri **n·p**, varyansı **n·p·(1 − p)**'dir. **Poisson** belirli bir aralıktaki nadir olay sayılarını (saatte gelen müşteri) modeller.\n\n**Normal dağılım** süreklidir, çan eğrisi biçimindedir, ortalama etrafında simetriktir; ortalama = medyan = mod. Değerlerin yaklaşık %68'i μ ± 1σ, %95'i μ ± 2σ, %99,7'si μ ± 3σ içinde kalır. Ortalaması 0, standart sapması 1 olan normal dağılıma **standart normal (Z)** dağılım denir: Z = (X − μ) / σ.",
 d: {type: "plot", x: [-4, 4], y: [0, 0.45], sx: 1, sy: 0.1, fns: [{f: "Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)", l: "standart normal", c: "var(--sky)", at: 1.4, dx: 8, anchor: "start"}], area: [{f: "Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)", a: -1, b: 1, c: "var(--sky)", l: "%68"}], vl: [[-1, "−1σ"], [1, "+1σ"]], xl: "Z"},
 c: ["n = 10, p = 0,3 olan binom dağılımının beklenen değeri kaçtır?", ["3", "0,3", "2,1"], 0, "E(X) = n·p = 10 × 0,3 = 3."]}
],
cards: [["Örnek uzay", "Bir deneyin tüm olası sonuçlarının kümesi"], ["Olay", "Örnek uzayın bir alt kümesi"], ["Ayrık (bağdaşmaz) olaylar", "Aynı anda gerçekleşemeyen olaylar; P(A ∩ B) = 0"], ["Bağımsız olaylar", "P(A ∩ B) = P(A) × P(B)"], ["Koşullu olasılık", "P(A | B) = P(A ∩ B) / P(B)"], ["Tümleyen kuralı", "P(A′) = 1 − P(A)"], ["Binom beklenen değeri", "n·p"], ["Binom varyansı", "n·p·(1 − p)"], ["Normal dağılım %95 kuralı", "Değerlerin yaklaşık %95'i μ ± 2σ içinde"], ["Z değeri", "(X − μ) / σ"]],
quiz: [
["Bir torbada 3 kırmızı, 7 mavi top vardır. Rastgele çekilen bir topun kırmızı olma olasılığı nedir?", ["0,3", "0,7", "0,43", "3", "0,03"], 0, "3 / 10 = 0,3."],
["P(A) = 0,35 ise A olayının gerçekleşmeme olasılığı kaçtır?", ["0,65", "0,35", "1,35", "0", "0,5"], 0, "1 − 0,35 = 0,65."],
["Bağımsız iki olayda P(A) = 0,5 ve P(B) = 0,4 ise P(A ∩ B) kaçtır?", ["0,20", "0,90", "0,10", "0,45", "0,80"], 0, "0,5 × 0,4 = 0,20."],
["P(A) = 0,6, P(B) = 0,5 ve P(A ∩ B) = 0,3 ise P(A ∪ B) kaçtır?", ["0,8", "1,1", "0,3", "0,9", "0,5"], 0, "0,6 + 0,5 − 0,3 = 0,8."],
["Aynı anda gerçekleşmesi mümkün olmayan olaylara ne ad verilir?", ["Ayrık (bağdaşmaz) olaylar", "Bağımsız olaylar", "Kesin olaylar", "Koşullu olaylar", "Tümleyen olaylar"], 0, "Ayrık olayların kesişimi boş kümedir."],
["Normal dağılımla ilgili aşağıdakilerden hangisi yanlıştır?", ["Sağa çarpıktır", "Çan eğrisi biçimindedir", "Ortalama etrafında simetriktir", "Ortalama, medyan ve mod eşittir", "Sürekli bir dağılımdır"], 0, "Normal dağılım simetriktir, çarpık değildir."],
["Ortalaması 70, standart sapması 10 olan bir sınavda 90 puanın Z değeri kaçtır?", ["2", "20", "0,2", "−2", "9"], 0, "(90 − 70) / 10 = 2."],
["n = 20 ve p = 0,5 olan binom dağılımının varyansı kaçtır?", ["5", "10", "0,25", "20", "2,5"], 0, "n·p·(1 − p) = 20 × 0,5 × 0,5 = 5."]
]
},
{
title: "Örnekleme ve Örnekleme Dağılımları", freq: 2,
hook: "Bir tencere çorbanın tuzuna bakmak için hepsini içmezsin; iyice karıştırıp bir kaşık tadarsın. Örnekleme, bu karıştırmayı doğru yapma sanatıdır.",
focus: ["Tamsayım ve örneklemenin avantajları", "Olasılıklı yöntemler: basit rastgele, sistematik, tabakalı, küme", "Olasılıksız yöntemler: kolayda, kota, yargısal, kartopu", "Örnekleme hatası ve örnekleme dışı hatalar", "Örnekleme dağılımı, standart hata (σ/√n) ve merkezi limit teoremi"],
lessons: [
{h: "Neden örnekleme?", t: "Ana kütlenin tamamını incelemek (**tamsayım**) çoğu zaman pahalı, yavaş, bazen de imkânsızdır: bir ampulün ömrünü ölçmek için onu yakıp bitirmek gerekir. **Örnekleme** daha ucuz, daha hızlıdır ve daha az kişiyle daha dikkatli çalışma imkânı verir.\n\nÖrnekleme süreci şöyle ilerler: ana kütleyi tanımla → **çerçeveyi** (birimlerin listesi) belirle → yöntemi seç → örneklem büyüklüğünü belirle → birimleri seç → veriyi topla.",
 d: {type: "flow", items: [["Ana kütleyi tanımla", "kim, nerede, ne zaman"], ["Çerçeve", "birimlerin listesi"], ["Yöntem", "rastgele mi, değil mi"], ["Büyüklük n", "hata payı ve bütçe"], ["Seçim ve veri", "uygulama"]]},
 c: ["Üretilen tüm sigortaların dayanıklılığını test etmek neden tamsayımla yapılamaz?", ["Test ürünü yok eder", "Sigortalar çok ucuzdur", "Örneklem her zaman daha doğrudur"], 0, "Yıkıcı testlerde tamsayım ürünün tamamını tüketir."]},
{h: "Örnekleme yöntemleri", t: "**Olasılıklı** yöntemlerde her birimin seçilme olasılığı bilinir; sonuçlar ana kütleye genellenebilir.\n- **Basit rastgele**: her birim eşit şansla, kura gibi seçilir.\n- **Sistematik**: listeden her k'ıncı birim seçilir (k = N / n).\n- **Tabakalı**: ana kütle homojen tabakalara (cinsiyet, gelir grubu) ayrılır, her tabakadan seçilir.\n- **Küme**: ana kütle kümelere (mahalle, okul) ayrılır, bazı kümeler bütünüyle seçilir.\n\n**Olasılıksız** yöntemlerde seçim araştırmacının yargısına ya da kolaylığa dayanır: **kolayda** (ulaşabildiğin kişiler), **kota** (belirli oranlara uyarak), **yargısal (amaçlı)**, **kartopu** (her katılımcı başka birini önerir).",
 d: {type: "tree", root: "Örnekleme yöntemleri", multi: 1, kids: [["Olasılıklı", "basit rastgele, sistematik, tabakalı, küme"], ["Olasılıksız", "kolayda, kota, yargısal, kartopu"]]},
 tip: "Tabakada her tabakadan seçersin; kümede bazı kümeleri tümüyle alırsın.",
 c: ["10.000 kişilik listeden her 50. kişinin seçilmesi hangi yöntemdir?", ["Sistematik örnekleme", "Küme örneklemesi", "Kota örneklemesi"], 0, "Sabit aralıkla (k = 50) seçim sistematik örneklemedir."]},
{h: "Örnekleme dağılımı ve standart hata", t: "Aynı ana kütleden aynı büyüklükte çok sayıda örneklem çekip her birinin ortalamasını hesaplasak, bu ortalamaların da bir dağılımı olur: **örnekleme dağılımı**. Bu dağılımın ortalaması ana kütle ortalamasına (μ) eşittir; standart sapmasına **standart hata** denir: σx̄ = σ / √n.\n\n**Merkezi limit teoremi**: örneklem büyüklüğü yeterince büyükse (genellikle n ≥ 30), ana kütle hangi dağılımda olursa olsun örneklem ortalamalarının dağılımı **normale yaklaşır**.\n\nÖrneklem istatistiği ile parametre arasındaki şans kaynaklı farka **örnekleme hatası** denir; n büyüdükçe küçülür. Yanlış soru, cevapsızlık, kayıt hatası gibi kaynaklar ise **örnekleme dışı hata**dır.",
 d: {type: "bars", items: [["n = 25", 20, "σ/√25 = 100/5 = 20"], ["n = 100", 10, "100/10 = 10"], ["n = 400", 5, "100/20 = 5"]], note: "σ = 100 iken: örneklem 4 katına çıkınca standart hata yarıya iner"},
 c: ["σ = 30 ve n = 9 ise standart hata kaçtır?", ["10", "3,33", "270"], 0, "30 / √9 = 30 / 3 = 10."]}
],
cards: [["Örnekleme çerçevesi", "Ana kütledeki birimlerin listesi"], ["Basit rastgele örnekleme", "Her birimin eşit seçilme şansı var"], ["Sistematik örnekleme", "Listeden her k'ıncı birim seçilir"], ["Tabakalı örnekleme", "Homojen tabakaların her birinden seçim"], ["Küme örneklemesi", "Seçilen kümelerin tüm birimleri alınır"], ["Kartopu örneklemesi", "Katılımcılar yeni katılımcı önerir (olasılıksız)"], ["Standart hata", "σ / √n"], ["Merkezi limit teoremi", "n büyüdükçe örneklem ortalamalarının dağılımı normale yaklaşır"], ["Örnekleme hatası", "Örneklemle çalışmaktan doğan şans farkı; n büyüdükçe azalır"]],
quiz: [
["Ana kütlenin homojen alt gruplara ayrılıp her gruptan örnek seçildiği yöntem hangisidir?", ["Tabakalı örnekleme", "Küme örneklemesi", "Sistematik örnekleme", "Kolayda örnekleme", "Kartopu örneklemesi"], 0, "Her tabakadan seçim yapılır."],
["Aşağıdakilerden hangisi olasılıksız örnekleme yöntemidir?", ["Kota örneklemesi", "Basit rastgele örnekleme", "Sistematik örnekleme", "Tabakalı örnekleme", "Küme örneklemesi"], 0, "Kota örneklemesinde seçim araştırmacıya bırakılır."],
["Standart sapması 40 olan bir ana kütleden n = 16 büyüklüğünde örneklem çekiliyor. Ortalamanın standart hatası kaçtır?", ["10", "2,5", "40", "640", "4"], 0, "40 / √16 = 40 / 4 = 10."],
["Örneklem büyüklüğü arttıkça örneklem ortalamalarının dağılımının normal dağılıma yaklaştığını ifade eden teorem hangisidir?", ["Merkezi limit teoremi", "Bayes teoremi", "Çebişev teoremi", "Moore yasası", "Pisagor teoremi"], 0, "Merkezi limit teoremi genelde n ≥ 30 için kullanılır."],
["Ana kütle birimlerinin listesine ne ad verilir?", ["Örnekleme çerçevesi", "Örneklem", "Parametre", "Tabaka", "Küme"], 0, "Seçim bu liste üzerinden yapılır."],
["Örneklem büyüklüğü artırıldığında örnekleme hatası nasıl değişir?", ["Azalır", "Artar", "Değişmez", "Önce artar sonra azalır", "Sıfıra eşit olur"], 0, "Standart hata σ/√n olduğundan n büyüdükçe küçülür."],
["Bir şehirde rastgele 10 mahalle seçilip bu mahallelerdeki tüm hanelerle görüşülmesi hangi yöntemdir?", ["Küme örneklemesi", "Tabakalı örnekleme", "Sistematik örnekleme", "Kota örneklemesi", "Yargısal örnekleme"], 0, "Seçilen kümelerin bütün birimleri incelenir."],
["Anket sorularının yanlış anlaşılmasından kaynaklanan hata hangi gruptadır?", ["Örnekleme dışı hata", "Örnekleme hatası", "Standart hata", "Tesadüfi hata", "Tahmin hatası"], 0, "Örneklemle değil, ölçme sürecinden kaynaklanır."]
]
},
{
title: "İstatistiksel Tahminleme ve Hipotez Testi", freq: 2,
hook: "Bir mahkeme sanığı “suçu kanıtlanana kadar masum” kabul eder. Hipotez testi de tam olarak böyle düşünür.",
focus: ["Nokta tahmini ve aralık tahmini (güven aralığı)", "Güven düzeyi ve anlamlılık düzeyi (α)", "Sıfır hipotezi (H₀) ve alternatif hipotez (H₁)", "I. tip hata (α) ve II. tip hata (β)", "Tek yönlü ve çift yönlü test; p-değeri ile karar"],
lessons: [
{h: "Nokta ve aralık tahmini", t: "Ana kütle parametresini tek bir sayıyla tahmin etmeye **nokta tahmini** denir: örneklem ortalaması x̄, μ'nün nokta tahminidir. Tek sayı neredeyse hiçbir zaman tam isabet etmez, bu yüzden bir **aralık** veririz.\n\n**Güven aralığı** = nokta tahmini ± (kritik değer × standart hata). %95 güven düzeyinde kritik Z değeri yaklaşık **1,96**'dır. “%95 güven” şu demektir: bu yöntemle 100 aralık kursak yaklaşık 95'i gerçek μ'yü içerir. Güven düzeyi arttıkça aralık **genişler**; örneklem büyüdükçe **daralır**.",
 d: {type: "flow", items: [["Örneklem", "n = 100, x̄ = 50, σ = 10"], ["Standart hata", "10 / √100 = 1"], ["Hata payı", "1,96 × 1 ≈ 1,96"], ["%95 GA", "48,04 – 51,96"]]},
 c: ["Güven düzeyi %95'ten %99'a çıkarılırsa güven aralığı ne olur?", ["Genişler", "Daralır", "Değişmez"], 0, "Daha emin olmak için daha geniş bir aralık gerekir."]},
{h: "Hipotezler ve hata türleri", t: "**Sıfır hipotezi (H₀)** “fark yok, etki yok, değişiklik yok” der ve eşitlik içerir. **Alternatif hipotez (H₁)** araştırmacının göstermek istediği iddiadır. Test H₀'ı **reddetmek** ya da **reddetmemek** üzerine kuruludur.\n\nİki tür hata yapılabilir. **I. tip hata**: H₀ doğruyken reddetmek; olasılığı **α (anlamlılık düzeyi)**. **II. tip hata**: H₀ yanlışken reddetmemek; olasılığı **β**. **Testin gücü** = 1 − β, yanlış H₀'ı doğru biçimde reddetme olasılığıdır.",
 d: {type: "table", head: ["Karar \\ Gerçek", "H₀ doğru", "H₀ yanlış"], rows: [["H₀ reddedilmedi", "Doğru karar (1 − α)", "<b>II. tip hata (β)</b>"], ["H₀ reddedildi", "<b>I. tip hata (α)</b>", "Doğru karar, güç (1 − β)"]]},
 ex: "Mahkemede H₀ = “sanık masum”. Masum birini mahkûm etmek I. tip hatadır; suçluyu serbest bırakmak II. tip hatadır.",
 c: ["Gerçekte doğru olan sıfır hipotezinin reddedilmesine ne denir?", ["I. tip hata", "II. tip hata", "Testin gücü"], 0, "Olasılığı α ile gösterilir."]},
{h: "Testin adımları ve p-değeri", t: "Hipotez testi beş adımda yapılır: (1) H₀ ve H₁ yazılır, (2) α seçilir (genelde 0,05), (3) uygun test istatistiği hesaplanır (Z, t), (4) kritik değer ya da p-değeri bulunur, (5) karar verilir.\n\nH₁ “≠” içeriyorsa test **çift yönlü**, “>” ya da “&lt;” içeriyorsa **tek yönlü**dür. **p-değeri**, H₀ doğruyken elde edilen sonuç kadar ya da daha uç bir sonuç görme olasılığıdır. Kural basittir: **p &lt; α ise H₀ reddedilir**.",
 d: {type: "flow", items: [["Hipotezler", "H₀: μ = 50, H₁: μ ≠ 50"], ["α seç", "0,05"], ["Test istatistiği", "Z = (x̄ − μ) / (σ/√n)"], ["p-değeri", "örneğin 0,02"], ["Karar", "0,02 < 0,05 → H₀ reddedilir"]]},
 tip: "p küçükse H₀ gitsin: “p is low, the null must go.”",
 c: ["α = 0,05 iken p-değeri 0,12 bulunursa karar ne olur?", ["H₀ reddedilmez", "H₀ reddedilir", "H₁ kabul edilir"], 0, "0,12 > 0,05 olduğundan H₀'ı reddetmek için yeterli kanıt yoktur."]}
],
cards: [["Nokta tahmini", "Parametreyi tek bir değerle tahmin etmek (x̄ → μ)"], ["Güven aralığı", "Nokta tahmini ± kritik değer × standart hata"], ["%95 için Z", "≈ 1,96"], ["H₀", "Sıfır hipotezi: fark yok, eşitlik içerir"], ["I. tip hata", "Doğru H₀'ı reddetmek; olasılığı α"], ["II. tip hata", "Yanlış H₀'ı reddetmemek; olasılığı β"], ["Testin gücü", "1 − β"], ["p-değeri kuralı", "p &lt; α ise H₀ reddedilir"], ["Çift yönlü test", "H₁: μ ≠ μ₀"]],
quiz: [
["Doğru olan bir sıfır hipotezinin reddedilmesi olasılığı hangisiyle gösterilir?", ["α", "β", "1 − β", "1 − α", "p"], 0, "α, I. tip hata olasılığı ve anlamlılık düzeyidir."],
["Yanlış olan bir sıfır hipotezinin reddedilmemesine ne ad verilir?", ["II. tip hata", "I. tip hata", "Testin gücü", "Güven düzeyi", "Örnekleme hatası"], 0, "Olasılığı β'dır."],
["Testin gücü nasıl ifade edilir?", ["1 − β", "α", "β", "1 − α", "α + β"], 0, "Yanlış H₀'ı doğru biçimde reddetme olasılığıdır."],
["α = 0,01 iken p-değeri 0,03 bulunmuştur. Karar ne olur?", ["H₀ reddedilmez", "H₀ reddedilir", "H₀ ve H₁ birlikte reddedilir", "Test tekrarlanmadan karar verilemez", "I. tip hata yapılmıştır"], 0, "0,03 > 0,01 olduğundan H₀ reddedilmez."],
["“H₁: μ ≠ 100” şeklindeki hipotez hangi test türünü gerektirir?", ["Çift yönlü test", "Sağ kuyruk testi", "Sol kuyruk testi", "Ki-kare testi", "Tek örnek oran testi"], 0, "Eşit değil ifadesi iki yönde farkı kapsar."],
["Diğer koşullar sabitken örneklem büyüklüğü artarsa güven aralığı nasıl değişir?", ["Daralır", "Genişler", "Değişmez", "Kayar", "Sıfıra iner"], 0, "Standart hata küçüldüğü için aralık daralır."],
["%95 güven düzeyinde kullanılan kritik Z değeri yaklaşık kaçtır?", ["1,96", "1,64", "2,58", "0,95", "3,00"], 0, "1,64 tek yönlü %95, 2,58 ise %99 içindir."],
["Örneklem ortalamasının ana kütle ortalaması için tek bir değer olarak kullanılmasına ne denir?", ["Nokta tahmini", "Aralık tahmini", "Hipotez testi", "Güven düzeyi", "Standart hata"], 0, "Tek değerli tahmin nokta tahminidir."]
]
},
{
title: "Regresyon ve Korelasyon Çözümlemesi", freq: 2,
hook: "Dondurma satışları arttıkça boğulma vakaları da artıyor. Dondurma boğulmaya mı yol açıyor? Korelasyon, nedensellik değildir.",
focus: ["Bağımlı (açıklanan) ve bağımsız (açıklayıcı) değişken", "Basit doğrusal regresyon: Ŷ = a + bX; eğim ve kesişim yorumu", "En küçük kareler yöntemi", "Korelasyon katsayısı r: −1 ile +1 arası, yönü ve gücü", "Belirlilik katsayısı R² = r²; korelasyon ≠ nedensellik"],
lessons: [
{h: "İki değişken birlikte nasıl değişir?", t: "**Korelasyon** iki nicel değişken arasındaki doğrusal ilişkinin **yönünü ve gücünü** ölçer. Pearson korelasyon katsayısı **r**, −1 ile +1 arasında değer alır.\n\n**r > 0** pozitif ilişki: biri artınca diğeri de artar (eğitim süresi ve gelir). **r &lt; 0** negatif ilişki: biri artınca diğeri azalır (fiyat ve talep). **r = 0** doğrusal ilişki yoktur. |r| 1'e yaklaştıkça ilişki güçlenir.",
 d: {type: "cols", cols: [{h: "r ≈ +0,9", items: ["güçlü pozitif", "noktalar yukarı doğru dar bir bantta"]}, {h: "r ≈ 0", items: ["doğrusal ilişki yok", "noktalar dağınık bulut"]}, {h: "r ≈ −0,9", items: ["güçlü negatif", "noktalar aşağı doğru dar bantta"]}]},
 tip: "İşaret yönü, büyüklük gücü söyler. r = −0,8 ilişkisi, r = +0,5'ten daha güçlüdür.",
 c: ["Hangisi en güçlü doğrusal ilişkiyi gösterir?", ["r = −0,85", "r = 0,60", "r = 0,05"], 0, "Gücü mutlak değer belirler: |−0,85| en büyüktür."]},
{h: "Regresyon doğrusu", t: "**Regresyon**, bir değişkenin (bağımsız, X) diğerini (bağımlı, Y) nasıl etkilediğini bir denklemle modeller. Basit doğrusal regresyon: **Ŷ = a + bX**.\n\n**a (kesişim)**: X = 0 iken Y'nin tahmini değeri. **b (eğim, regresyon katsayısı)**: X bir birim arttığında Y'deki ortalama değişim. Doğru, gözlenen değerlerle tahmin edilen değerler arasındaki farkların (**hata, artık**) kareleri toplamını en küçük yapan **en küçük kareler yöntemi** ile bulunur.",
 d: {type: "plot", x: [0, 10], y: [0, 30], sx: 2, sy: 5, fns: [{f: "5+2*x", l: "Ŷ = 5 + 2X", c: "var(--sky)", at: 8, dx: -8, anchor: "end"}], pts: [[1, 8], [2, 8], [3, 12], [4, 12], [5, 16], [6, 16], [7, 20], [8, 20], [9, 24]], xl: "reklam (bin TL)", yl: "satış"},
 ex: "Ŷ = 5 + 2X modelinde reklam harcaması (X) 1.000 TL arttığında satışlar (Y) ortalama 2 birim artar. Hiç reklam yapılmasa (X = 0) beklenen satış 5 birimdir. X = 6 için tahmin: 5 + 2 × 6 = 17.",
 c: ["Ŷ = 10 − 3X modelinde X = 2 için tahmin edilen Y kaçtır?", ["4", "16", "7"], 0, "10 − 3 × 2 = 4."]},
{h: "Belirlilik katsayısı ve dikkat edilecekler", t: "**Belirlilik katsayısı (R²)**, bağımlı değişkendeki değişimin yüzde kaçının bağımsız değişken tarafından açıklandığını gösterir. Basit regresyonda **R² = r²**'dir ve 0 ile 1 arasındadır. r = 0,8 ise R² = 0,64: Y'deki değişimin %64'ü X ile açıklanır.\n\nÜç uyarı: (1) **Korelasyon nedensellik değildir**; iki değişkeni birlikte etkileyen üçüncü bir değişken olabilir (sıcak hava hem dondurma satışını hem yüzmeyi artırır). (2) r sadece **doğrusal** ilişkiyi ölçer. (3) Model, verinin aralığı dışına (ekstrapolasyon) taşınırken dikkatli olunmalıdır.",
 d: {type: "hub", c: "Sıcak hava", multi: 1, items: [["Dondurma satışı ↑", ""], ["Denize giren ↑", "boğulma vakası ↑"]]},
 c: ["r = 0,7 ise belirlilik katsayısı kaçtır?", ["0,49", "0,70", "0,30"], 0, "R² = 0,7² = 0,49."]}
],
cards: [["Korelasyon katsayısı r", "Doğrusal ilişkinin yönü ve gücü; −1 ile +1 arası"], ["Regresyon denklemi", "Ŷ = a + bX"], ["Eğim b", "X 1 birim artınca Y'deki ortalama değişim"], ["Kesişim a", "X = 0 iken Y'nin tahmini"], ["En küçük kareler", "Hata kareleri toplamını en küçük yapan doğru"], ["Belirlilik katsayısı", "R² = r²; Y'deki değişimin açıklanan oranı"], ["Bağımlı değişken", "Açıklanan, tahmin edilen değişken (Y)"], ["Korelasyon ≠ nedensellik", "Ortak bir üçüncü değişken ilişkiyi yaratabilir"]],
quiz: [
["Pearson korelasyon katsayısı hangi aralıkta değer alır?", ["−1 ile +1", "0 ile 1", "0 ile 100", "−∞ ile +∞", "−100 ile +100"], 0, "r = ±1 mükemmel doğrusal ilişkiyi gösterir."],
["Ŷ = 20 + 4X regresyon denkleminde X = 5 iken Y'nin tahmini kaçtır?", ["40", "24", "100", "29", "45"], 0, "20 + 4 × 5 = 40."],
["Ŷ = 20 + 4X denkleminde 4 sayısı neyi ifade eder?", ["X bir birim arttığında Y'deki ortalama artışı", "X = 0 iken Y değerini", "Korelasyon katsayısını", "Belirlilik katsayısını", "Standart hatayı"], 0, "Eğim (regresyon katsayısı) olarak yorumlanır."],
["Korelasyon katsayısı −0,9 olan iki değişken için hangisi doğrudur?", ["Güçlü negatif doğrusal ilişki vardır", "Zayıf negatif ilişki vardır", "İlişki yoktur", "Güçlü pozitif ilişki vardır", "Biri diğerinin nedenidir"], 0, "İşaret yönü, büyüklük gücü gösterir."],
["r = 0,6 ise bağımlı değişkendeki değişimin yüzde kaçı bağımsız değişkenle açıklanır?", ["36", "60", "40", "64", "6"], 0, "R² = 0,36, yani %36."],
["Regresyon doğrusunun bulunmasında kullanılan yöntem hangisidir?", ["En küçük kareler yöntemi", "Basit rastgele örnekleme", "Laspeyres yöntemi", "Bayes yöntemi", "Hareketli ortalama"], 0, "Hata kareleri toplamını en aza indirir."],
["Regresyon analizinde tahmin edilmek istenen değişkene ne ad verilir?", ["Bağımlı değişken", "Bağımsız değişken", "Kesikli değişken", "Nitel değişken", "Kukla değişken"], 0, "Açıklanan değişken de denir."],
["İki değişken arasında yüksek korelasyon bulunması için aşağıdakilerden hangisi kesinlikle söylenemez?", ["Biri diğerinin nedenidir", "Doğrusal ilişki güçlüdür", "Değişkenler birlikte değişir", "Regresyon modeli kurulabilir", "Serpilme diyagramında noktalar bir doğruya yakındır"], 0, "Korelasyon nedensellik kanıtı değildir."]
]
}
]
});
