// Turkish dictionary. Typed against the English shape so a missing key is a
// build error. Terminology follows the Kutup app's own tr.json (uçtan uca
// şifreli, kurtarma ifadesi, şifreli metin, …).

import type { Dictionary } from './index'

const tr: Dictionary = {
  site: {
    tagline:
      'Kendi sunucunuzda çalıştırdığınız uçtan uca şifreli bir paket: Drive, Ofis, Sohbet, Posta, Takvim, Fotoğraflar, Pass ve dahası.',
    description:
      'Kutup; gizlilik öncelikli, kendi sunucunuzda barındırdığınız bir paket: dosyalar, belgeler, sohbet ve toplantılar, posta, takvim, kişiler, fotoğraflar, haritalar ve şifreler. Korunan içerik sunucuya ulaşmadan önce cihazınızda şifrelenir.',
  },

  nav: {
    features: 'Uygulamalar',
    homeApps: 'Kutup Home',
    inference: 'Inference',
    download: 'Kutup’u edin',
    selfHost: 'Kendin barındır',
    instances: 'Sunucular',
    docs: 'Belgeler',
  },

  header: {
    getKutup: 'Kutup’u edin',
    switchTheme: 'Temayı değiştir',
    switchLanguage: 'Dil',
  },

  footer: {
    blurb:
      'Kendi sunucunuzda çalıştırdığınız uçtan uca şifreli bir paket. Korunan içerik sunucuda şifreli kalır.',
    product: 'Kutup',
    family: 'Kutup’tan daha fazlası',
    resources: 'Kaynaklar',
    documentation: 'Belgeler',
    releases: 'Sürümler',
    issues: 'Sorun bildirimi',
    license:
      '© {year} Alperen Albayrak. Kaynak kodu <a href="{license}" target="_blank" rel="noopener noreferrer">AGPL-3.0-only</a> ile lisanslanmıştır.',
    brand:
      'Kutup adı ve üç elmaslı logo marka varlıklarıdır; AGPL bunların kullanım hakkını vermez. Marka soruları için: <a href="mailto:{email}">{email}</a>.',
  },

  apps: {
    drive: { name: 'Drive', line: 'Sunucunun okuyamadığı dosya ve klasörler; sürümler, bağlantılar ve paylaşımlarla.' },
    office: { name: 'Ofis', line: 'Notlar, belgeler, tablolar, sunular ve beyaz tahtalar; birlikte, canlı düzenleme.' },
    chat: { name: 'Sohbet', line: 'Kutup sunucuları arasında Signal protokolüyle mesajlar; medya ve sesli notlarla.' },
    meetings: { name: 'Toplantılar', line: 'Şifreli bire bir aramalar ve konukların hesapsız katılabildiği toplantı bağlantıları.' },
    mail: { name: 'Posta', line: 'Kutup kullanıcıları arasında OpenPGP; kendi alan adınızla herkese posta.' },
    calendar: { name: 'Takvim', line: 'Etkinlikler, davetler ve paylaşılan takvimler; başlıklar ve yerler şifreli.' },
    contacts: { name: 'Kişiler', line: 'Tüm uygulamalar için tek, şifreli bir adres defteri; gruplar ve vCard.' },
    photos: { name: 'Fotoğraflar', line: 'Zaman çizelgesi, albümler ve harita; EXIF ve konumlar şifreli.' },
    maps: { name: 'Haritalar', line: 'Birlikte tuttuğunuz ve düzenlediğiniz yer listeleri, şifreli dosyalar olarak.' },
    pass: { name: 'Pass', line: 'Drive’ınızda KeePass kasaları: TOTP, güvenlik raporu ve bir SSH ajanı.' },
  },

  home: {
    hero: {
      badge: 'Uçtan uca şifreli · kendi sunucunuzda · federe',
      title: 'Size ait özel <span class="text-ice">çalışma alanı</span>, kendi sunucunuzda',
      sub: 'Drive, Ofis, Sohbet ve toplantılar, Posta, Takvim, Kişiler, Fotoğraflar, Haritalar ve Pass: tek hesapla tek bir paket. Korunan içerik sunucunuza ulaşmadan önce cihazınızda şifrelenir.',
      ctaSelfHost: 'Kendi sunucunda kur',
      ctaDownload: 'Uygulamaları keşfet',
      screenshotAlt: 'Klasörler, belgeler ve fotoğraflarla Kutup Drive',
    },
    pillars: [
      {
        title: 'Sıfır bilgili sunucu',
        body: 'Anahtarlar cihazlarınızda kalır. Sunucu, asla okuyamayacağı şifreli metni saklar: dosya adları ve klasör ağacı dahil.',
      },
      {
        title: 'İş birliği, yine şifreli',
        body: 'Notlar, ofis dosyaları ve beyaz tahtalar kişiler arasında canlı eşitlenir. Aktarıcı opak, imzalı çerçeveleri yönlendirir, içeriği asla görmez.',
      },
      {
        title: 'Size ait, federe',
        body: 'Tek bir Docker Compose yığını. Klasörleri paylaşın, Kutup sunucuları arasında sohbet edin ve posta gönderin; iki sunucu da korunan içeriği görmez.',
      },
    ],
    suite: {
      eyebrow: 'Paket',
      title: 'On uygulama, tek şifreli hesap',
      subtitle: 'Her uygulama aynı girişi, aynı depolama alanını ve aynı anahtarları kullanır. Hepsini uygulama değiştiriciden açın.',
    },
    highlights: {
      eyebrow: 'İçinde neler var',
      title: 'Günlük uygulamalar, uçtan uca şifreli',
      subtitle: 'Masaüstü ve telefon için tek bir duyarlı web uygulaması; açık ve koyu temalarla.',
      cta: 'Her uygulamayı ayrıntılı gör',
      items: [
        {
          title: 'Sunucunun okuyamadığı dosyalar',
          alt: 'Kutup Drive: klasörler, belgeler ve fotoğraflar',
          body: 'Klasörler, sürükle-bırak ve kaldığı yerden devam eden yüklemeler, akışla oynayan videolar, sürüm geçmişi ve çöp kutusu. Adlar ve klasör ağacı da şifrelenir. Herhangi bir Kutup sunucusundaki kişilerle ya da bir bağlantıyla paylaşın.',
        },
        {
          title: 'Ofis dosyaları, tamamen tarayıcıda',
          alt: 'Kutup Ofis’te açık bir tablo',
          body: 'Word, Excel ve PowerPoint dosyaları tamamen tarayıcınızda çalışan OnlyOffice’te, canlı ortak düzenlemeyle açılır. Hiçbir belge sunucusu onları görmez.',
        },
        {
          title: 'Signal protokolüyle sohbet',
          alt: 'Yanıtlar, tepkiler ve bir fotoğrafla Kutup Sohbet konuşması',
          body: 'Kutup sunucuları arasında, kuantum sonrası anahtar değişimli libsignal ile mesajlar. Yanıtlar, tepkiler, sesli notlar, anketler, canlı konum ve kaybolan mesajlar. Bir tarayıcıyı kaybetseniz de geçmişiniz geri gelir.',
        },
        {
          title: 'Şifreli kalan posta',
          alt: 'Açık bir şifreli konuşmayla Kutup Posta gelen kutusu',
          body: 'Kutup kullanıcıları arasında varsayılan olarak OpenPGP. Filtreler, etiketler, erteleme, zamanlanmış ve geri alınabilir gönderim, özel alan adları ve paylaşılan posta kutuları. Uzak görseller bir vekil üzerinden yüklenir.',
        },
        {
          title: 'Planlarınızı gizli tutan bir takvim',
          alt: 'Etkinliklerle Kutup Takvim hafta görünümü',
          body: 'Gün, hafta, ay ve ajanda görünümleri, yinelenen etkinlikler, hatırlatıcılar ve davetler. Başlıklar, yerler ve konuk listeleri şifrelenir. Her etkinliğe bir toplantı bağlantısı ekleyin.',
        },
        {
          title: 'Fotoğraflar; yerler ve tarihler gizli',
          alt: 'Kutup Fotoğraflar zaman çizelgesi',
          body: 'Zaman çizelgesi, albümler, favoriler, çekildikleri yerlerin haritası ve kilitli gizli albüm. HEIC, RAW ve canlı fotoğraflar. Fotoğraflar Drive dosyasıdır; EXIF ve konumlar da şifrelenir.',
        },
        {
          title: 'KeePass kasasında şifreler',
          alt: 'Girdiler ve bir TOTP koduyla Kutup Pass kasası',
          body: 'Kasalar, Drive’ınızda KeePassXC ile de açılan KDBX 4 dosyalarıdır. TOTP kodları, çevrimdışı düzenleme, güvenlik raporu, diğer yöneticilerden içe aktarma ve CLI’da bir SSH ajanı.',
        },
      ],
    },
    architecture: {
      eyebrow: '30 saniyede mimari',
      title: 'Aktarıcı, asla çözemeyeceği şifreli metni yönlendirir',
      subtitle:
        'Her iş birliği çerçevesi tarayıcıda şifrelenir, cihaza özel bir Ed25519 anahtarıyla imzalanır ve opak bir WebSocket aktarıcısından geçirilir.',
      browserA: {
        title: 'Tarayıcı A',
        body: 'Güncelleme AEAD ile şifrelenir ve cihaza özel Ed25519 anahtarıyla imzalanır.',
      },
      relay: {
        title: 'Rust aktarıcı',
        tag: 'yalnızca şifreli metin',
        body: 'İmza doğrulanır, dosyaya göre yönlendirilir, kalıcı hale getirilir ve yayınlanır — baytlar değişmeden.',
      },
      browserB: {
        title: 'Tarayıcı B',
        body: 'Doğrulanır, çözülür ve uygulanır. Dosya anahtarları klasörün anahtarlarıyla sarmalanır.',
      },
      docsNote:
        'Tam anahtar hiyerarşisi, giriş akışı, federasyon modeli ve aktarım protokolü <a href="{docs}" target="_blank" rel="noopener noreferrer">belgelerde ↗</a> yer alır.',
    },
    family: {
      eyebrow: 'Kutup’tan daha fazlası',
      title: 'Ev laboratuvarınız ve GPU’larınız için',
      home: {
        badge: 'İlk sürümler',
        title: 'Kutup Home',
        body: 'Ev sunucusu için sade uygulamalar: düz klasörler için Drive, Kitaplar, Yapay Zekâ Sohbeti ve Yapay Zekâ Geçidi; hepsi tek girişin arkasında. Uçtan uca şifreleme yok, bu yüzden çalıştırması ve yedeklemesi kolay.',
        cta: 'Kutup Home’u tanı',
        alt: 'Yerel bir modelle yanıt veren Kutup Home Yapay Zekâ Sohbeti',
      },
      inference: {
        badge: 'inference.kutup.dev',
        title: 'Kutup Inference',
        body: 'AMD Radeon AI PRO R9700 üzerinde hızlı vLLM: yerel 4 bit çekirdekler, spekülatif kod çözme ve gerçek kartlarda ölçülmüş tarifler; nicelediğimiz ve Hugging Face’te yayımladığımız MXFP4 ve FP8 modellerle. Kutup Home Yapay Zekâ Sohbeti’nin modellerini o çalıştırır.',
        cta: 'Kutup Inference’ı ziyaret et ↗',
        models: 'Hugging Face’teki nicelenmiş modeller ↗',
        alt: 'Kutup Inference web sitesi',
      },
    },
    stack: {
      eyebrow: 'Kullanılan teknolojiler',
      title: 'Pragmatik, denetlenebilir bir teknoloji yığını',
    },
    ack: {
      lead: 'Açık kaynak projelerden ilhamla inşa edildi:',
    },
    cta: {
      title: 'Kendi şifreli çalışma alanınızı bugün kurun',
      body: 'Depoyu klonlayın, birkaç gizli değeri doldurun ve <code>docker compose up</code> çalıştırın. Verilerinizi yalnızca siz okuyabilirsiniz.',
      getStarted: 'Başla',
      viewSource: 'Kaynak kodu ↗',
    },
  },

  features: {
    meta: {
      title: 'Uygulamalar',
      description:
        'Drive, Ofis, Sohbet, toplantılar, Posta, Takvim, Kişiler, Fotoğraflar, Haritalar ve Pass: her Kutup uygulaması ne yapar ve ne şifreli kalır.',
    },
    hero: {
      eyebrow: 'Uygulamalar',
      title: 'Her şey şifreli, hiçbir şeyden ödün yok',
      sub: 'Aşağıdaki her uygulama aynı web uygulamasında, aynı hesap ve anahtarlarla çalışır. İşte her birinin bugün yaptıkları ve sunucunun görebildikleri ile göremedikleri.',
    },
    serverSees: 'Sunucunun gördükleri',
    sections: [
      {
        id: 'drive',
        eyebrow: 'Drive',
        title: 'Sunucunun okuyamadığı dosya ve klasörler',
        alt: 'Kutup Drive dosya tarayıcısı',
        points: [
          'Klasörler, sürükle-bırak ve kaldığı yerden devam eden yüklemeler, tüm klasörler dahil. Video ve ses, ileri sarılabilir akışla oynar.',
          'Her dosyada sürüm geçmişi; geri yüklemeli ve 30 gün saklamalı çöp kutusu.',
          'Herhangi bir Kutup sunucusundaki kişilerle rollerle ya da şifre konabilen bir bağlantıyla paylaşın.',
          'Filtreli arama ve her yerde klavye kısayolları.',
        ],
        sees: 'Boyutlar, zamanlama, kotanız ve kimin kiminle paylaştığı. Adlar, türler ve içerik asla.',
      },
      {
        id: 'office',
        eyebrow: 'Ofis',
        title: 'Notlar, belgeler, tablolar, sunular, beyaz tahtalar',
        alt: 'Kutup Ofis’te tablo',
        points: [
          'Word, Excel ve PowerPoint dosyaları tamamen tarayıcınızda çalışan OnlyOffice’te; canlı ortak düzenleme ve varlık göstergesiyle.',
          'Canlı imleçlerle Markdown notlar ve kod: matematik, Mermaid diyagramları, uyarı kutuları ve dosyalar arası [[bağlantılar]].',
          'Canlı eşitlenen Excalidraw beyaz tahtaları.',
          'Her dosya sürümlerini saklar: herhangi bir düzenleyicide Geçmiş’i açıp geri yükleyin.',
        ],
        sees: 'Aktarılacak opak, imzalı çerçeveler. Her düzenleme tarayıcıdan çıkmadan şifrelenir.',
      },
      {
        id: 'chat',
        eyebrow: 'Sohbet',
        title: 'Sunucular arasında Signal protokolüyle mesajlar',
        alt: 'Kutup Sohbet konuşması',
        points: [
          'Farklı Kutup sunucularındaki kullanıcılar arasında, kuantum sonrası anahtar değişimli libsignal ile bire bir sohbetler ve Kendime Not.',
          'Yanıtlar, tepkiler, düzenlemeler, okundu bilgisi, yazıyor göstergesi, kaybolan mesajlar ve cihazınızda gizli arama.',
          'Fotoğraflar, dosyalar, sesli notlar, anketler, çıkartmalar, bağlantı önizlemeleri, bir yer ya da canlı konum.',
          'Şifreli yedek, bir tarayıcıyı kaybettiğinizde geçmişinizi geri getirir.',
        ],
        sees: 'Yönlendirme, zamanlama ve boyutlar. Kişiler arası teslimat mühürlüdür.',
      },
      {
        id: 'meetings',
        eyebrow: 'Toplantılar',
        title: 'Tarayıcıda şifrelenen aramalar ve toplantılar',
        alt: 'Katılımcılarla bir Kutup toplantısı',
        points: [
          'Şifreli sohbet üzerinden kurulan, doğrudan tarayıcılar arasında bire bir sesli ve görüntülü aramalar.',
          'Hesabı olsun olmasın herkesin katılabildiği toplantı bağlantıları: bekleme odası, yardımcı sunucular, sessize alma, çıkarma ve kilitleme.',
          'Ekran paylaşımı, kişiler paneli ve görüntünün yanında sohbet.',
          'Takvim’den toplantı planlayın; bağlantı etkinliğe eklenir.',
        ],
        sees: 'Oda kimlikleri ve anonim katılımcı etiketleri. Medya kare kare şifrelenir; toplantı sunucusu izleyemez.',
      },
      {
        id: 'mail',
        eyebrow: 'Posta',
        title: 'Kendi alan adınızla şifreli posta',
        alt: 'Kutup Posta gelen kutusu',
        points: [
          'Kutup kullanıcıları arasında varsayılan olarak OpenPGP; dış kullanıcılarla WKD ve Autocrypt anahtar keşfiyle.',
          'Klasörler, etiketler, filtreler ve Sieve kuralları, engelleme ve izin listeleri, erteleme, zamanlanmış ve geri alınabilir gönderim.',
          'Otomatik yanıt, yönlendirme, özel alan adları, paylaşılan posta kutuları ve gruplar.',
          'Uzak görseller bir vekil üzerinden; gövde araması tarayıcınızda çalışır.',
        ],
        sees: 'Her posta sunucusu gibi konu, gönderen, alıcı ve bilgi. Gövdeler ve ekler şifrelidir; dışarıdan gelen posta varır varmaz şifrelenir.',
      },
      {
        id: 'calendar',
        eyebrow: 'Takvim',
        title: 'Yalnızca konuklarınızın okuyabildiği planlar',
        alt: 'Kutup Takvim hafta görünümü',
        points: [
          'Gün, hafta, ay ve ajanda görünümleri; saat dilimleri, ikinci saat dilimi ve tatiller.',
          'Yinelenen etkinlikler, hatırlatıcılar, .ics içe ve dışa aktarma ve takvim beslemeleri.',
          'Takvimleri rollerle ya da herkese açık veya meşgul/boş bağlantısıyla paylaşın.',
          'Posta üzerinden davetler ve her etkinlikte bir toplantı bağlantısı.',
        ],
        sees: 'Saatler, tekrar kuralları ve hatırlatıcı ayarları. Başlıklar, açıklamalar, yerler ve konuklar şifrelidir.',
      },
      {
        id: 'contacts',
        eyebrow: 'Kişiler',
        title: 'Her uygulama için tek adres defteri',
        alt: 'Kutup Kişiler',
        points: [
          'Posta, Sohbet ve Drive’ın birlikte kullandığı tek, şifreli bir adres defteri.',
          'Gruplar ve vCard içe ve dışa aktarma.',
          'Sabitlenmiş PGP anahtarları; Sohbet, Posta ve Drive’dan “Kişilere kaydet”.',
        ],
        sees: 'Hesabınızca imzalanmış adlar ve e-posta adresleri. Geri kalan her şey mühürlüdür.',
      },
      {
        id: 'photos',
        eyebrow: 'Fotoğraflar',
        title: 'Fotoğraflarınız ve yerleriniz yalnızca sizin',
        alt: 'Kutup Fotoğraflar zaman çizelgesi',
        points: [
          'Zaman çizelgesi, albümler, favoriler, arşiv ve kilitli gizli albüm.',
          'Çekildikleri yerlerin haritası, arama, kopyalar ve büyük dosyalar.',
          'HEIC, RAW ve canlı fotoğraflar; basit düzenlemeler.',
          'Albümleri kişilerle ya da herkese açık bağlantıyla paylaşın.',
        ],
        sees: 'Boyutlar ve zamanlama. Fotoğraflar, EXIF verileri ve konumlar şifreli Drive dosyalarıdır.',
      },
      {
        id: 'maps',
        eyebrow: 'Haritalar',
        title: 'Birlikte tutulan yer listeleri',
        alt: 'Bir yer listesiyle Kutup Haritalar',
        points: [
          'Yerleri listelere işaretleyin ve başkalarıyla canlı düzenleyin.',
          'KML ve GPX içe ve dışa aktarma; bir yeri sohbete gönderme.',
          'Listeler Drive’ınızda şifreli dosyalardır.',
        ],
        sees: 'Listelerinizden hiçbir şey. Harita karoları yüklenirken baktığınız bölgeyi karo sunucusu görür; vekil açıksa yalnızca Kutup sunucunuz.',
      },
      {
        id: 'pass',
        eyebrow: 'Pass',
        title: 'KeePass üzerinde bir şifre yöneticisi',
        alt: 'Kutup Pass kasası',
        points: [
          'Kasalar Drive’ınızda KeePass (KDBX 4) dosyalarıdır ve KeePassXC’de de açılır.',
          'TOTP kodları, ekler, girdi geçmişi, site simgeleri ve şifre üreteci.',
          'Birleşen çevrimdışı düzenleme, PIN ve cihaz kilidi, güvenlik raporu ve CSV içe aktarma.',
          'Kasalarınızdaki anahtarlar için CLI’da bir SSH ajanı.',
        ],
        sees: 'Drive’ınızda şifreli bir dosya, o kadar.',
      },
      {
        id: 'account',
        eyebrow: 'Hesap',
        title: 'Tek anahtar sahibi sizsiniz',
        alt: 'Kutup Hesap güvenlik ayarları',
        points: [
          'Cihazınızdan hiç çıkmayan 24 kelimelik kurtarma ifadesi ve isteğe bağlı iki adımlı giriş.',
          'Tek tek iptal edebildiğiniz cihazlar ve oturumlar; güvenlik olayları günlüğü.',
          'Tüm uygulamalar için tek depolama alanı ve yer açma sayfası.',
          'Kullanıcılar, davetler, federasyon, posta alan adları ve sınırlar için yönetici alanı.',
        ],
        sees: 'Hesabınız, oturumlarınız ve kullanımınız. Açılmış anahtarlar yalnızca cihazlarınızda bulunur.',
      },
    ],
    federation: {
      eyebrow: 'Federasyon',
      title: 'Güveni paylaşmadan sunucular arası paylaşın',
      subtitle:
        'Kutup sunucuları arasında Drive klasörleri paylaşın, sohbet edin ve posta gönderin. İki sunucu da şifreli metni yönlendirir; hiçbiri korunan içeriği almaz.',
      body: 'Drive ve Sohbet tek bir kimliği doğrulanmış federasyon kimliğini, eş politikasını, yeniden deneme hattını ve denetim yüzeyini paylaşır. Özelliğe özgü şifreli yükler ayrı kalır ve ikinci bir sunucu devreye girdiğinde şifreleme sınırı yer değiştirmez.',
    },
    cli: {
      eyebrow: 'Komut satırı',
      title: 'Aynı uçtan uca şifreleme, terminalinizde',
      subtitle:
        'kutup; kayıt, giriş, listeleme, yükleme, indirme, eşitleme, paylaşma, sürümler, cihazlar ve iki adımlı giriş yönetimi ile kasalarınız için SSH ajanı sunan bir Rust CLI’dır. Uçtan uca şifreli; sunucu yalnızca şifreli metni görür.',
      install: 'Kurulum (Linux ve macOS)',
      installNote:
        'GitHub Releases’taki en yeni sürümü kurar ve önce SHA-256’sını denetler. Windows: PowerShell’de install-cli.ps1. Ya da Cargo ile kaynaktan derleyin.',
      workflows: 'Sık kullanılan işlemler',
      standoutTitle: 'Belleğinizden büyük dosyalar',
      standoutBody:
        'CLI, dosyaları imzalı bir manifestle 4 MiB’lık bloklar halinde mühürler, bellekte yalnızca birkaç blok tutar ve yarıda kalan yüklemeyi sunucunun durduğu yerden sürdürür. Dosya boyutunu RAM değil disk sınırlar — ISO’lar, ham video, veri setleri.',
    },
    cta: {
      title: 'Denemeye hazır mısınız?',
      readDocs: 'Belgeleri okuyun ↗',
    },
  },

  download: {
    meta: {
      title: 'Kutup’u edin',
      description:
        'Kutup’u bugün kendi sunucunuzda, herhangi bir tarayıcıda kullanın. Telefon uygulamaları planlanıyor; CLI yayımlandı.',
    },
    hero: {
      eyebrow: 'Kutup’u edin',
      title: 'Kutup’u bugün, her tarayıcıda kullanın',
      sub: 'Web uygulaması, masaüstünde ve telefonda Kutup’un tamamıdır: her uygulama, her özellik. Yerel uygulamalar sırada.',
      badge: 'Ön sürüm — henüz kararlı v1 yok',
    },
    web: {
      eyebrow: 'Şimdi kullanılabilir',
      title: 'Web uygulaması',
      body: 'Drive, Ofis, Sohbet ve toplantılar, Posta, Takvim, Kişiler, Fotoğraflar, Haritalar ve Pass; her Kutup sunucusuyla gelen tek bir duyarlı web uygulamasında. Telefonunuzun ana ekranına ekleyin.',
      cta: 'Kendi sunucunda kur',
      instances: 'Bir sunucu bul',
    },
    mobile: {
      eyebrow: 'Planlanıyor',
      title: 'iOS ve Android uygulamaları',
      body: 'Her ürünün kendi yerel uygulaması olacak: önce Kutup Drive, Sohbet, Fotoğraflar ve Posta. Planlanıyorlar, henüz geliştirilmediler.',
      apps: ['Kutup Drive', 'Kutup Sohbet', 'Kutup Fotoğraflar', 'Kutup Posta'],
    },
    desktop: {
      eyebrow: 'Daha sonra',
      title: 'Masaüstü',
      body: 'Masaüstü uygulaması telefon uygulamalarından sonra gelecek. O zamana kadar web uygulaması her modern tarayıcıda çalışır, CLI da klasörleri eşitler.',
    },
    cli: {
      eyebrow: 'Komut satırı',
      title: 'CLI’ı kurun',
      subtitle:
        'Terminalinizden uçtan uca şifreli dosya işlemleri — tarayıcının iyi taşıyamadığı büyük yüklemeler dahil.',
      linux: 'Linux ve macOS',
      windows: 'Windows (PowerShell)',
      fromSource: 'Kaynaktan (Rust ≥ 1.91)',
      binaryNote:
        'Betikler en yeni sürümü <a href="{releases}" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a> üzerinden kurar ve kurmadan önce SHA-256’sını denetler; ikisi de root gerektirmez. Linux x86-64/ARM64, Intel ve Apple Silicon macOS ile Windows x86-64 için derlemeler var.',
    },
  },

  homeApps: {
    meta: {
      title: 'Kutup Home',
      description:
        'Kutup Home: ev sunucusu için sade uygulamalar — Drive, Kitaplar, Yapay Zekâ Sohbeti, Yapay Zekâ Geçidi, Hesap ve Crawl — tek girişin arkasında. Tek komutla kurulan ilk sürümler; Drive hâlâ geliştiriliyor.',
    },
    hero: {
      eyebrow: 'Kutup Home',
      title: 'Ev sunucunuz için uygulamalar',
      sub: 'Kutup’un ev sürümleri: bir ev laboratuvarının ihtiyaç duyduğu şeyler için sade, hızlı ve kolay çalışan uygulamalar. Tek girişi ve Kutup’un görünümünü paylaşırlar; uçtan uca şifreleme olmadan, böylece dosyalarınız herhangi bir araçla yedekleyebileceğiniz düz dosyalar olarak kalır.',
      badge: 'İlk sürümler (0.1) · Drive hâlâ geliştiriliyor',
    },
    compare: {
      title: 'Kutup mu, Kutup Home mu?',
      kutup: {
        title: 'Kutup',
        body: 'Uçtan uca şifreli. Sunucular arasında paylaştığınız ya da tam güvenmediğiniz bir sunucuda tuttuğunuz veriler için.',
      },
      home: {
        title: 'Kutup Home',
        body: 'Uçtan uca şifreli değil. Evdeki kendi makineniz için: düz klasörler, basit yedekler, yerel yapay zekâ.',
      },
    },
    common: {
      title: 'Aynı şekilde inşa edildi',
      points: [
        'SQLite’lı Rust sunucuları ve statik bir web uygulaması: her uygulama için tek küçük bir dosya.',
        'Kutup Home Hesap ile her uygulamaya tek giriş: geçiş anahtarları, parola cümlesi ve TOTP.',
        'İngilizce ve Türkçe, açık ve koyu, telefon ve masaüstü.',
      ],
      proxy: 'Açık kaynaklı bir web uygulaması güvenlik duvarı ve ters vekil olan <a href="{koru}" target="_blank" rel="noopener noreferrer">koru ↗</a> arkasında çalışırlar.',
    },
    apps: [
      {
        id: 'account',
        name: 'Account',
        title: 'Tüm ev uygulamaları için tek giriş',
        alt: 'Ev uygulamalarının durumuyla Kutup Home Hesap',
        points: [
          'Geçiş anahtarları ya da TOTP’li bir parola cümlesi.',
          'Diğer uygulamalar için bir OpenID Connect sağlayıcısı; kendi girişi olmayan uygulamalar için bir kapı.',
          'Her hizmetin durumunu ve çalışma süresini gösteren bir başlangıç sayfası.',
        ],
      },
      {
        id: 'drive',
        name: 'Drive',
        title: 'Düz klasörlerde Kutup Drive arayüzü',
        alt: 'Klasörler ve fotoğraflarla Kutup Home Drive',
        points: [
          'Dosyalarınız diskte sıradan klasörlerde sıradan dosyalar olarak kalır.',
          'Her dosyanın sürümleri, kaldığı yerden devam eden yüklemeler, çöp kutusu, paylaşımlar ve bağlantılar.',
          'Fotoğraflar ve videolar tarayıcıda açılır; masaüstü ve telefonlar için WebDAV.',
        ],
      },
      {
        id: 'ai-chat',
        name: 'AI Chat',
        title: 'Kendi modellerinizle sohbet',
        alt: 'Bir soruyu yanıtlayan Kutup Home Yapay Zekâ Sohbeti',
        points: [
          'Kutup Inference gibi OpenAI uyumlu her sunucu için bir sohbet uygulaması.',
          'Araç olarak web araması ve sayfa okuma, kaynaklarıyla.',
          'Konuşmalar sunucunuzda kalır.',
        ],
      },
      {
        id: 'ai-gateway',
        name: 'AI Gateway',
        title: 'Modellerinize tek kapı',
        alt: 'Anahtarlar ve kullanımla Kutup Home Yapay Zekâ Geçidi',
        points: [
          'Her kişi ya da uygulama için ayrı anahtarla OpenAI uyumlu bir geçit.',
          'Adil kuyruklu oturum yuvaları; birkaç GPU bütün haneye yeter.',
          'Kullanım günlüğü ve yönetici sayfası.',
        ],
      },
      {
        id: 'books',
        name: 'Books',
        title: 'Kitaplığınız, tarayıcıda',
        alt: 'Kutup Home Kitaplar kitaplığı',
        points: [
          'EPUB, PDF ve CBZ; tarayıcıda okuma.',
          'Okuyucu uygulamalar için OPDS ve KOReader ilerleme eşitlemesi.',
          'Klasörlerinizden kategoriler, seriler, arama ve kapaklar; künye bilgileri dosyaların kendisinde düzeltilir.',
        ],
      },
      {
        id: 'crawl',
        name: 'Crawl',
        title: 'Yapay zekâ araçları için bir web okuyucu',
        alt: '',
        points: [
          'Firecrawl uyumlu bir API ile sayfa alma, arama, site haritası ve tarama.',
          'Sayfalardan temiz Markdown; PDF’lerden metin.',
          'Tarayıcı yalnızca bir sayfa gerektirdiğinde.',
        ],
      },
    ],
    install: {
      source: 'Kaynak kodu, Docker imajı ve belgeler ↗',
      notYet: 'Geliştiriliyor, henüz yayımlanmadı',
    },
    status: {
      title: 'Kurulum',
      body: 'Her uygulama systemd kullanan Linux’ta tek komutla kurulur: makinenize uygun sürümü (x86-64 ya da ARM64) indirir, SHA-256’sını denetler ve hizmeti kurar. Yükseltmek için yeniden çalıştırın; önce veritabanı yedeklenir. Bir klonda sudo ./install.sh, o commit’i Docker ile derleyip kurar.',
      docker: 'Her uygulamanın ghcr.io’da amd64 ve arm64 için bir container imajı ve deposunda bir Docker Compose örneği de var.',
      early: 'Sürüm 0.1: yazarının ev laboratuvarında her gün kullanılıyor, ama yeni ve bağımsız olarak denetlenmedi.',
      repos: 'Tüm depolar ↗',
    },
  },

  selfHost: {
    meta: {
      title: 'Kendin barındır',
      description:
        'Docker Compose ile kendi Kutup sunucunuzu çalıştırın. Ön koşullar, yapılandırma, TLS, yedekler ve sıkılaştırma.',
    },
    hero: {
      eyebrow: 'Kendin barındır',
      title: 'Dakikalar içinde kendi Kutup’unuzu çalıştırın',
      sub: 'Kutup tasarımı gereği kendin barındırılır. Üretim dağıtımı bir Docker Compose yığınıdır — arka uç, veritabanı, şifreli depolama ve Nginx. İşte hızlı başlangıç; tam rehber belgelerde.',
      ctaDocs: 'Tüm barındırma belgeleri ↗',
      ctaRepo: 'Depoyu görüntüle ↗',
    },
    prereqs: {
      title: 'Ön koşullar',
      items: [
        'Docker 24+ ve Docker Compose v2 (docker compose komutu).',
        'En az 1 GB RAM’e sahip bir Linux sunucusu.',
        'Bir alan adı — HTTPS ve federasyonun doğru çalışması için gerekli.',
      ],
    },
    steps: {
      clone: {
        title: '1. Klonlayın ve yapılandırın',
        intro: 'Depoyu klonlayın ve ortam dosyanızı oluşturun:',
        envIntro:
          '<code>.env</code> dosyasını düzenleyin ve her değeri güçlü gizli değerlerle doldurun:',
        s3Note:
          'Compose, S3 kimlik bilgilerini SeaweedFS ve arka uca aktarır; düzenlenecek ikinci bir kimlik bilgisi dosyası yoktur.',
      },
      start: {
        title: '2. Yığını başlatın',
        intro:
          'Tüm servisleri derleyin ve başlatın — Postgres, SeaweedFS, arka uç, ön yüz ve Nginx:',
      },
      login: {
        title: '3. İlk giriş',
        intro:
          'Loglarda yönetici bootstrap onayını bulun, ardından alan adınızı açıp giriş yapın:',
        note: 'İlk girişte <strong>24 kelimelik kurtarma ifadenizi</strong> oluşturursunuz (bir yere yazın — hesabınızı kurtarmanın tek yolu budur ve asla sunucuya gönderilmez) ve isterseniz 2FA’yı etkinleştirebilirsiniz.',
      },
      tls: {
        title: '4. TLS ekleyin',
        intro:
          'Paketle gelen Nginx zaten TLS gerektirir. Bir sertifika alın, <code>fullchain.pem</code> ve <code>privkey.pem</code> dosyalarını <code>nginx/certs/</code> dizinine koyun ve Nginx’i yeniden başlatın veya yükleyin:',
      },
    },
    operating: {
      title: 'Sunucunuzu işletmek',
      cards: [
        {
          title: 'Yedekler',
          body: 'PostgreSQL’in dökümünü alın ve SeaweedFS veri dizinlerini arşivleyin. Dosya parçaları yalnızca şifreli metindir — çalınan bir yedek, kullanıcı anahtarları olmadan işe yaramaz.',
        },
        {
          title: 'Güncelleme',
          body: '<code>git pull</code>, ardından <code>docker compose up -d --build</code>. Veritabanı geçişleri arka uç açılışında otomatik çalışır.',
        },
        {
          title: 'Ters proxy',
          body: 'Hâlihazırda Nginx veya Caddy mi çalıştırıyorsunuz? Yığını <code>127.0.0.1:8080</code> adresine bağlayın ve ona proxy’leyin (büyük yüklemeler için istek arabelleğini kapatın).',
        },
        {
          title: 'Sıkılaştırma',
          body: 'Tüm gizli değerleri değiştirin, yalnızca herkese açık TLS ucunu dışarı açın ve <code>JWT_SECRET</code> değerini <code>openssl rand -hex 64</code> ile üretin. Arka ucu Nginx dışında erişilemez tutun ve acil durum yöneticisini koruyun.',
        },
      ],
      docsNote:
        'Ofis düzenleme, DocumentServer veya elle kurulum olmadan varsayılan Compose derlemesinde çalışır. Kalıcı SeaweedFS metadatası, saklama, kotalar, federasyon ve yedekleme/geri yükleme gereksinimleri için <a href="{docs}" target="_blank" rel="noopener noreferrer">belgelere ↗</a> bakın.',
    },
    cta: {
      title: 'Kutup’u zaten mi çalıştırıyorsunuz?',
      body: 'Sunucunuzu herkese açık sunucu dizininde listeleyin ki başkaları da bulabilsin.',
      browse: 'Sunuculara göz at',
      submit: 'Sunucunu gönder ↗',
    },
  },

  instances: {
    meta: {
      title: 'Genel sunucular',
      description:
        'Kaydolabileceğiniz, topluluk tarafından işletilen Kutup sunucularının dizini — ya da kendi sunucunuzu barındırın.',
    },
    hero: {
      eyebrow: 'Genel sunucular',
      title: 'Katılacağınız bir Kutup sunucusu bulun',
      sub: 'Kutup korunan içeriği cihazınızda şifrelediği için, sizin işletmediğiniz bir sunucu bile dosyalarınızı veya mesajlarınızı okuyamaz. Topluluk tarafından işletilen bir sunucu seçin ya da tam kontrol için kendiniz çalıştırın.',
    },
    trust: {
      title: 'Güven üzerine bir not',
      body: 'Buradaki kayıtlar topluluk tarafından gönderilir ve bir tavsiye niteliği taşımaz. İşletmeciler içeriğinizi okuyamaz, ancak erişilebilirliği ve çalışma süresini onlar kontrol eder. Hassas veya uzun vadeli veriler için en güçlü güvence kendin barındırmaktır.',
    },
    filter: {
      emptyTitle: 'Henüz listelenmiş genel sunucu yok',
      emptyBody:
        'Kutup tasarımı gereği kendin barındırılır ve şu anda ön sürüm aşamasındadır. Dakikalar içinde kendi sunucunuzu çalıştırın ya da başkalarının bulması için sunucunuzu burada listeleyin.',
      hostYourOwn: 'Kendi sunucunu kur',
      submit: 'Sunucunu gönder ↗',
      searchPlaceholder: 'Sunucularda ara…',
      allRegions: 'tümü',
      signups: {
        open: 'Kayıtlar açık',
        invite: 'Yalnızca davetle',
        closed: 'Kapalı',
      },
      noMatch: 'Filtrenize uyan sunucu yok.',
    },
  },

  notFound: {
    metaTitle: 'Sayfa bulunamadı',
    metaDescription: 'Aradığınız sayfa mevcut değil.',
    title: 'Bu sayfa kurtarılamayacak şekilde şifrelenmiş',
    body: 'Aradığınızı bulamadık. Taşınmış ya da hiç var olmamış olabilir.',
    home: 'Ana sayfaya dön',
    features: 'Özelliklere göz at',
  },

  copy: {
    label: 'Kopyala',
    copied: '✓ Kopyalandı',
  },
}

export default tr
