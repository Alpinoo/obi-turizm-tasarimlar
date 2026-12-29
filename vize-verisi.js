/* Obi Turizm vize bilgileri. Üç tasarım da bu dosyayı okur; ülke, evrak ve kişi bilgisi yalnız burada değişir.
   - Yeni ülke: "ulkeler" listesine { kod, ad, gruplar: [] } ekleyin.
   - gruplar boşsa sayfada "liste hazırlanıyor" yazar ve iletişim bilgisi yine görünür.
   - Ülkeye özel kişi: o ülkeye kisi: { ad, telefon, whatsapp, eposta } ekleyin; yazılmayan alan genel bilgiden gelir. */
window.OBI_VIZE = {
  not: "Örnek içerik. Evrak listesi eski sitemizden alındı, güncelliği henüz kontrol edilmedi. Başvurmadan önce bizden teyit alın.",
  kisi: {
    ad: "", // danışmanın adı gelince yazılacak; boşken "Vize danışmanımız" gösterilir
    telefon: "0212 256 90 15",
    whatsapp: "0554 719 09 77",
    eposta: "bilet@obiturizm.com.tr",
    adres: "Kocatepe Mah. Cumhuriyet Cad. Gezi Apt. No: 9/1 D: 4, 34437 Taksim, Beyoğlu / İstanbul"
  },
  ulkeler: [
    {
      kod: "yunanistan", ad: "Yunanistan",
      gruplar: [
        {
          ad: "Çalışanlar",
          evraklar: [
            { ad: "Pasaport", aciklama: "Vize bitişinden sonra en az 6 ay geçerli, 10 yıldan eski olmayan, en az iki boş sayfalı." },
            { ad: "Başvuru formu", aciklama: "Tüm alanları doldurulmuş ve sizin tarafınızdan imzalanmış." },
            { ad: "Dilekçe", aciklama: "Yunanistan konsolosluğuna hitaben yazılmış." },
            { ad: "Pasaport fotokopisi", aciklama: "Kimlik sayfası ve varsa önceki vizelerin bulunduğu sayfalar." },
            { ad: "Biyometrik fotoğraf", aciklama: "1 adet, 35x45 mm, beyaz fonlu, rötuşsuz, son 6 ayda çekilmiş." },
            { ad: "Kimlik fotokopisi", aciklama: "T.C. kimlik numarası görünmeli." },
            { ad: "Vukuatlı nüfus kayıt örneği", aciklama: "e-Devlet'ten alınmış, karekodlu." },
            { ad: "Seyahat sağlık sigortası", aciklama: "En az 30.000 Euro teminatlı, tüm Schengen ülkelerinde geçerli." },
            { ad: "Seyahat rezervasyonları", aciklama: "Otel ve uçak rezervasyonu; Obi Turizm'den alabilirsiniz." },
            { ad: "Banka hesap dökümü", aciklama: "Şahsi hesabınızın son 3 ayı." },
            { ad: "Çalışma ve izin belgesi", aciklama: "Antetli kâğıda; göreviniz, işe başlama tarihiniz, maaşınız, izin süreniz ve dönüşte işe devam edeceğiniz yazılı. Aslı gerekir." },
            { ad: "SGK hizmet dökümü", aciklama: "Tüm sigorta geçmişini gösteren, karekodu okunan döküm." },
            { ad: "SGK işe giriş bildirgesi", aciklama: "İşyerinizden alınan bildirgenin fotokopisi, karekodu okunaklı." },
            { ad: "İşyeri evrakları", aciklama: "Ticaret Sicil Gazetesi, vergi levhası ve imza sirküleri fotokopileri; son 3 aya ait faaliyet belgesi (ıslak veya e-imzalı)." },
            { ad: "Maaş bordroları", aciklama: "Son 3 ay, kaşeli ve imzalı." },
            { ad: "Ek gelir belgeleri", aciklama: "Varsa tapu, araç ruhsatı, kira geliri ve diğer hesap dökümleri." }
          ]
        }
      ]
    },
    { kod: "almanya", ad: "Almanya", gruplar: [] },
    { kod: "fransa", ad: "Fransa", gruplar: [] },
    { kod: "hollanda", ad: "Hollanda", gruplar: [] },
    { kod: "ispanya", ad: "İspanya", gruplar: [] },
    { kod: "italya", ad: "İtalya", gruplar: [] }
  ]
};
