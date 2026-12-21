export interface Project {
  id: string;
  name: string;
  place: string;
  category: string;
  description: string[];
  sides: string[];
  photos: { id: string; alt: string }[];
}
export const projects: Project[] = [
  {
    id: "kiyi",
    name: "Kıyı Evi",
    sides: ["p0", "p1", "p3", "p4"],
    place: "Bodrum, 2026",
    category: "Konut  /  320 m²",
    photos: [
      {
        id: "a",
        alt: "Kıyı Evi",
      },
      {
        id: "00",
        alt: "Salondan denize",
      },
      {
        id: "p2",
        alt: "Terasın beton saçağı",
      },
      {
        id: "01",
        alt: "Akşam cephesi",
      },
    ],
    description: [
      "Üst katın geniş çıkması, öğle güneşinde havuz boyunca uzanan bir gölge oluşturuyor. Cam cephe açıldığında salon ve teras aynı taş zeminde birleşiyor.",
      "Kıyıya paralel yerleşen iki katın sınırları farklı. Alt katta cam cepheyi geriye çektik. Üstteki yatak odaları böylece terasın çatısını oluşturdu.",
      "Güneş battığında saçak karanlıkta kalıyor. Salonun ışığı teras boyunca uzanıp havuzda ikinci bir cephe çiziyor.",
    ],
  },
  {
    id: "koru",
    name: "Koru Evi",
    sides: ["p4", "p0", "p2", "p3"],
    place: "Urla, 2025",
    category: "İç mimarlık  /  185 m²",
    photos: [
      {
        id: "b0",
        alt: "Koru Evi",
      },
      {
        id: "10",
        alt: "Ormana bakan cephe",
      },
      {
        id: "p4",
        alt: "Meşe kaplama",
      },
      {
        id: "11",
        alt: "Yemek alanı",
      },
    ],
    description: [
      "Çamların arasındaki evde pencere önünü açık bıraktık. Alçak oturma grubu ve koyu meşe duvarlar, bakışı bahçeye yönlendiriyor.",
      "Yemek masasının yerini iki çamın arasındaki açıklık belirledi. Masanın uzun kenarını pencereye paralel çevirdik. Böylece oturan herkes ormanın içini görebiliyor.",
      "Duvar boyunca devam eden meşe dolap, mutfakla oturma alanı arasında bir eşik oluşturuyor. Ahşabın tonu akşam ışığında koyulaşıyor.",
    ],
  },
  {
    id: "tas",
    name: "Taş Avlu",
    sides: ["p1", "p3", "p4", "p0"],
    place: "Datça, 2024",
    category: "Butik otel  /  640 m²",
    photos: [
      {
        id: "b1",
        alt: "Taş Avlu",
      },
      {
        id: "20",
        alt: "Gölgeli revak",
      },
      {
        id: "p3",
        alt: "Avludaki zeytin",
      },
      {
        id: "21",
        alt: "Sabah ışığı",
      },
    ],
    description: [
      "Odaları eski bir zeytin ağacının çevresine yerleştirdik. Kemerli geçitten avluya çıkarken deniz rüzgârı taş duvarların arasında hissediliyor.",
      "Geçidin bir yanında odalar, diğer yanında avlu var. Kemerlerin derinliğini artırarak her odanın önünde iki kişinin oturabileceği gölgeli bir alan bıraktık.",
      "Yatak başından deniz görünsün diye pencerenin alt kenarını alçalttık. Kalın duvarın içinde kalan boşluk küçük bir oturma yerine dönüştü.",
    ],
  },
  {
    id: "satir",
    name: "Satır Kitap",
    sides: ["kitap3", "kitap1", "kitap2", "p4"],
    place: "Karaköy, 2024",
    category: "Kitapçı  /  165 m²",
    photos: [
      {
        id: "kitap0",
        alt: "Satır Kitap",
      },
      {
        id: "kitap1",
        alt: "Pencere önü",
      },
      {
        id: "kitap2",
        alt: "Çelik sergi masası",
      },
      {
        id: "kitap3",
        alt: "Sokaktan görünüm",
      },
    ],
    description: [
      "Karaköy’deki dükkânın en aydınlık köşesini okumaya ayırdık. Camın önüne yerleştirdiğimiz tek koltuktan hem kitap rafları hem de sokak görünüyor.",
      "Yüksek ceviz raflar iki duvar boyunca uzanıyor. Ortadaki alçak sergi masası, girişten bakıldığında dükkânın arka duvarını açıkta bırakıyor.",
      "Akşamları rafların arasındaki ışık vitrine kadar ulaşıyor. Sokaktan geçen biri, camın arkasındaki yeni kitaplarla birlikte içerideki okuma köşesini de görebiliyor.",
    ],
  },
  {
    id: "bag",
    name: "Bağ Evi",
    sides: ["bag3", "bag1", "bag2", "p3"],
    place: "Bozcaada, 2023",
    category: "Konut  /  210 m²",
    photos: [
      {
        id: "bag0",
        alt: "Bağ Evi",
      },
      {
        id: "bag1",
        alt: "Bağa açılan mutfak",
      },
      {
        id: "bag2",
        alt: "Kestane kepenk",
      },
      {
        id: "bag3",
        alt: "Asma sıralarına karşı",
      },
    ],
    description: [
      "Bağ sıraları arasındaki eski yolu evin girişine kadar koruduk. Tek katlı yapının uzun cephesi boyunca mutfak, yemek alanı ve teras yan yana diziliyor.",
      "Mutfak kapıları açıldığında tezgâhtan dışarıdaki sofraya birkaç adımda ulaşılıyor. Kestane kirişler içeriden terasa uzanıyor.",
      "Yaz akşamlarında sofra saçak altına taşınıyor. Terasın bağa bakan kenarını açık bıraktık. Oturunca göz hizasında asma sıraları, daha ileride adanın tepeleri kalıyor.",
    ],
  },
];
export const steps = [
  {
    title: "Yerinde inceleme",
    body: "Arazideki eğimi, mevcut ağaçları, komşu yapıları ve gün içindeki gölgeleri kaydediyoruz. İhtiyaçları, bütçeyi ve öncelikleri birlikte yazılı bir proje programına dönüştürüyoruz.",
    photo: "10",
    caption: "Koru Evi · Arazi",
  },
  {
    title: "Eskiz ve maket",
    body: "Farklı yerleşimleri planlar ve çalışma maketleri üzerinde deniyoruz. Odaların birbiriyle ilişkisini, girişten görünen manzarayı ve dışarıya açılan yolları birlikte değerlendiriyoruz.",
    photo: "31",
    caption: "Kıyı Evi · Çalışma maketi",
  },
  {
    title: "Uygulama projesi",
    body: "Seçilen planı kesitler ve imalat detaylarıyla geliştiriyoruz. Aydınlatma, sabit mobilya ve tesisat kararlarını mühendislerle aynı çizimler üzerinde koordine ediyoruz.",
    photo: "30",
    caption: "Stüdyo · Proje masası",
  },
  {
    title: "Şantiye ve teslim",
    body: "Taş, ahşap ve sıva örneklerini yerinde, gerçek ışık altında karşılaştırıyoruz. Düzenli saha ziyaretlerinde imalatları çizimlerle kontrol edip teslim öncesi eksikleri takip ediyoruz.",
    photo: "01",
    caption: "Kıyı Evi · Tamamlanan yapı",
  },
];
export const samples = [
  [
    "Traverten",
    "#c6ac8d",
    "texture0",
    "Kıyı Evi’nde taşın aynı tonunu içeride ve terasta kullandık. Havuz çevresinde yüzeyi daha pürüzlü bıraktık.",
  ],
  [
    "Meşe",
    "#855635",
    "texture1",
    "Koru Evi’nin dolap kapaklarında damarlar düşey ilerliyor. Gizli kulplar sayesinde ahşabın çizgisi kesilmiyor.",
  ],
  [
    "Brüt beton",
    "#a09b90",
    "texture2",
    "Kıyı Evi’nin saçağında kalıp birleşimlerini görünür bıraktık. Öğleden sonra eğik gelen ışık, betonun üzerindeki izleri belirginleştiriyor.",
  ],
  [
    "Toprak sıva",
    "#b97c51",
    "texture3",
    "Taş Avlu’da kemer ve duvarı tek yüzey gibi göstermek için köşeleri yuvarladık. Sıvayı el malasıyla ince katlar hâlinde uyguladık.",
  ],
];
export const dimensions: Record<string, [number, number]> = {
  "30": [1774, 887],
  texture2: [611, 611],
  "31": [1254, 619],
  "00": [1254, 619],
  bag2: [1024, 1536],
  kitap3: [1536, 1024],
  p1: [758, 1024],
  kitap1: [1536, 1024],
  "20": [1254, 619],
  b0: [1536, 1024],
  bag0: [1536, 1024],
  bag1: [1536, 1024],
  p2: [1024, 1536],
  texture3: [611, 611],
  "11": [1774, 887],
  p3: [1024, 1536],
  a: [1536, 1024],
  b1: [1536, 1024],
  p4: [1024, 1536],
  kitap0: [1536, 1024],
  texture0: [611, 611],
  "10": [1254, 619],
  "01": [1774, 887],
  texture1: [611, 611],
  "21": [1774, 887],
  kitap2: [1024, 1536],
  p0: [758, 1024],
  bag3: [1536, 1024],
};
