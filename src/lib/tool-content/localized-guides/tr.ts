import type { LanguageGuides } from './types'
import { DvdScreensaverGuideTr } from '@/components/home/i18n/tr/dvd-screensaver-guide'
import { BrokenScreenGuideTr } from '@/components/home/i18n/tr/broken-screen-guide'
import { FakeZoomMeetingGuideTr } from '@/components/home/i18n/tr/fake-zoom-meeting-guide'
import { FakeWindowsUpdateGuideTr } from '@/components/home/i18n/tr/fake-windows-update-guide'
import { FakeWindows11UpdateGuideTr } from '@/components/home/i18n/tr/fake-windows-11-update-guide'
import { FakeBsodGuideTr } from '@/components/home/i18n/tr/fake-bsod-guide'
import { FakeMacUpdateGuideTr } from '@/components/home/i18n/tr/fake-mac-update-guide'
import { PomodoroTimerGuideTr } from '@/components/home/i18n/tr/pomodoro-timer-guide'
import { FlipClockGuideTr } from '@/components/home/i18n/tr/flip-clock-guide'
import { ZoomLightingGuideTr } from '@/components/home/i18n/tr/zoom-lighting-guide'
import { CountdownTimerGuideTr } from '@/components/home/i18n/tr/countdown-timer-guide'
import { RingLightGuideTr } from '@/components/home/i18n/tr/ring-light-guide'
import { StopwatchGuideTr } from '@/components/home/i18n/tr/stopwatch-guide'
import { RefreshRateGuideTr } from '@/components/home/i18n/tr/refresh-rate-guide'
import { DeadPixelGuideTr } from '@/components/home/i18n/tr/dead-pixel-guide'
import { TouchScreenGuideTr } from '@/components/home/i18n/tr/touch-screen-guide'
import { MonitorGhostingGuideTr } from '@/components/home/i18n/tr/monitor-ghosting-guide'
import { MonitorTestGuideTr } from '@/components/home/i18n/tr/monitor-test-guide'
import { ScreenBurnInGuideTr } from '@/components/home/i18n/tr/screen-burn-in-guide'
import { ScreenResolutionGuideTr } from '@/components/home/i18n/tr/screen-resolution-guide'
import { ScreenColorGuideTr } from '@/components/home/i18n/tr/screen-color-guide'
import { FrameRateGuideTr } from '@/components/home/i18n/tr/frame-rate-guide'
import { OledGrayGuideTr } from '@/components/home/i18n/tr/oled-gray-guide'
import { HackedScreenGuideTr } from '@/components/home/i18n/tr/hacked-screen-guide'
import { NoSignalGuideTr } from '@/components/home/i18n/tr/no-signal-guide'
import { BlackScreenGuideTr } from '@/components/home/i18n/tr/black-screen-guide'
import { YellowScreenGuideTr } from '@/components/home/i18n/tr/yellow-screen-guide'
import { GreenScreenGuideTr } from '@/components/home/i18n/tr/green-screen-guide'
import { BlueScreenGuideTr } from '@/components/home/i18n/tr/blue-screen-guide'
import { RedScreenGuideTr } from '@/components/home/i18n/tr/red-screen-guide'
import { PinkScreenGuideTr } from '@/components/home/i18n/tr/pink-screen-guide'
import { GrayScreenGuideTr } from '@/components/home/i18n/tr/gray-screen-guide'
import { OrangeScreenGuideTr } from '@/components/home/i18n/tr/orange-screen-guide'
import { PurpleScreenGuideTr } from '@/components/home/i18n/tr/purple-screen-guide'
import { WhiteScreenGuideTr } from '@/components/home/i18n/tr/white-screen-guide'

/** Turkish (siz-form like the Turkish UI, Turkish UI button names, Turkish search terms). */
import { WhiteBackgroundGuideTr } from '@/components/home/i18n/tr/white-background-guide'
import { BlackBackgroundGuideTr } from '@/components/home/i18n/tr/black-background-guide'
import { GraphPaperGuideTr } from '@/components/home/i18n/tr/graph-paper-guide'
import { OrangeBackgroundGuideTr } from '@/components/home/i18n/tr/orange-background-guide'
import { RedBackgroundGuideTr } from '@/components/home/i18n/tr/red-background-guide'
import { BlueBackgroundGuideTr } from '@/components/home/i18n/tr/blue-background-guide'
import { YellowBackgroundGuideTr } from '@/components/home/i18n/tr/yellow-background-guide'
import { PinkBackgroundGuideTr } from '@/components/home/i18n/tr/pink-background-guide'
import { PurpleBackgroundGuideTr } from '@/components/home/i18n/tr/purple-background-guide'
import { GoldBackgroundGuideTr } from '@/components/home/i18n/tr/gold-background-guide'
import { PastelBackgroundGuideTr } from '@/components/home/i18n/tr/pastel-background-guide'
import { VirtualOfficeBackgroundGuideTr } from '@/components/home/i18n/tr/virtual-office-background-guide'
import { NeonBackgroundGuideTr } from '@/components/home/i18n/tr/neon-background-guide'
import { AestheticBackgroundGuideTr } from '@/components/home/i18n/tr/aesthetic-background-guide'
import { BeigeBackgroundGuideTr } from '@/components/home/i18n/tr/beige-background-guide'
import { GreenScreenBackgroundGuideTr } from '@/components/home/i18n/tr/green-screen-background-guide'
import { DarkBackgroundGuideTr } from '@/components/home/i18n/tr/dark-background-guide'
import { GreenBackgroundGuideTr } from '@/components/home/i18n/tr/green-background-guide'
export const tr: LanguageGuides = {
  tools: {
    'dvd-screensaver': {
      Guide: DvdScreensaverGuideTr,
      faqs: [
        {
          question: 'Bu resmi DVD logosu mu?',
          answer:
            'Hayır. DVD ekran koruyucu tarayıcınızda DVD tarzı bir logo çizer ve DVD Video logosunun sahibi olan DVD Format/Logo Licensing Corporation ile bağlantılı değildir.',
        },
        {
          question: 'DVD ekran koruyucu logosu neden renk değiştiriyor?',
          answer:
            'Klasik DVD oynatıcı ekran koruyucusunda olduğu gibi logo her kenara değdiğinde yeni bir renk seçer ve aynı rengi asla art arda iki kez tekrarlamaz.',
        },
        {
          question: 'DVD ekran koruyucuyu Windows veya Mac’te gerçek bir ekran koruyucu olarak kullanabilir miyim?',
          answer:
            'Sistem ekran koruyucusu olarak yüklenmez, tarayıcınızda çalışır. Bilgisayarınız boştayken tam ekranda açın; sisteminizin kendi ekran koruyucu ve uyku ayarları yine geçerlidir.',
        },
      ],
    },
    'broken-screen': {
      Guide: BrokenScreenGuideTr,
      faqs: [
        {
          question: 'Kırık ekran şakası ekranıma zarar verebilir mi?',
          answer: 'Hayır. Bu yalnızca tarayıcınızda çizilen bir görseldir. Esc tuşuna basın veya sekmeyi kapatın, ekran normale döner.',
        },
        {
          question: 'Kırık ekran şakası Chromebook’ta çalışır mı?',
          answer:
            'Evet. Chromebook’lar, Windows ve Mac bilgisayarlar, telefonlar, tabletler ve akıllı TV tarayıcıları dahil her modern tarayıcıda çalışır. Hiçbir şey yüklenmez.',
        },
        {
          question: 'Çatlak ekran şakasını nasıl sorumlu bir şekilde yaparım?',
          answer: 'Kısa tutun, gülecek birini seçin, asla para veya bilgi almak için kullanmayın ve şakayı hemen açıklayın.',
        },
      ],
    },
    'fake-zoom-meeting': {
      Guide: FakeZoomMeetingGuideTr,
      faqs: [
        {
          question: 'Bu sahte Zoom toplantısı Zoom’a bağlı mı?',
          answer:
            'Hayır. Bağımsız, Zoom tarzı bir simülasyondur ve Zoom Video Communications ile bağlantılı değildir. Kimse katılamaz ve hiçbir yere bir şey gönderilmez.',
        },
        {
          question: 'Sahte Zoom toplantısı kameramı kullanıyor mu?',
          answer:
            'Yalnızca ayarlardaki Kameranız anahtarını açarsanız. Görüntünüz kendi kutucuğunuzda görünür ve cihazınızdan hiç çıkmaz; hiçbir şey kaydedilmez veya yüklenmez. Mikrofon hiç kullanılmaz.',
        },
        {
          question: 'Sahte Zoom toplantısında ses var mı?',
          answer: 'Hayır, sessizdir. Sahte toplantı videosu için sesi veya konuşmaları video düzenleyicinizde ekleyin.',
        },
      ],
    },
    'fake-windows-update-screen': {
      Guide: FakeWindowsUpdateGuideTr,
      faqs: [
        {
          question: 'Sahte Windows güncelleme ekranı bilgisayarıma zarar verebilir mi?',
          answer: 'Hayır. Bu yalnızca tarayıcınızdaki bir sayfadır. Hiçbir şey yüklenmez veya değiştirilmez; Esc tuşuna basmak ya da sekmeyi kapatmak onu sonlandırır.',
        },
        {
          question: 'Sahte Windows güncellemesini takılmış gibi gösterebilir miyim?',
          answer: 'Evet. Duraklat’a basın, yüzde olduğu yerde durur. Ya da 120 dakikaya kadar uzun bir süre seçin, böylece neredeyse hiç ilerlemez.',
        },
        {
          question: 'Hangi Windows sürümleri var?',
          answer: 'Beş tane: Windows 11, Windows 10, Windows 7, XP kurulumu ve XP açılışı. Ayarlar kartındaki Windows sürümü bölümünden değiştirin.',
        },
        {
          question: 'Sahte Windows güncellemesi Mac’te veya Chromebook’ta çalışır mı?',
          answer: 'Evet. Her modern tarayıcıda çalışır, yani sahte Windows güncellemesini Mac’te, Chromebook’ta veya tablette de gösterebilirsiniz.',
        },
      ],
    },
    'fake-windows-11-update': {
      Guide: FakeWindows11UpdateGuideTr,
      faqs: [
        {
          question: 'Sahte Windows 11 güncellemesi gerçek mi?',
          answer: 'Hayır. Windows 11 güncelleme ekranına benzeyen, tarayıcınızdaki bir sayfadır. Hiçbir şey yüklenmez; Esc tuşu veya sekmeyi kapatmak onu sonlandırır.',
        },
        {
          question: 'Sahte Windows 11 güncellemesi ne kadar sürer?',
          answer: 'Hiç bitmez: yüzde %100’den sonra yeniden başlar. Tek bir sayıda tutmak için Duraklat’ı kullanın veya hızı değiştirmek için Daha fazla menüsünü açın.',
        },
        {
          question: 'Sahte Windows 11 güncellemesini Mac’te veya Chromebook’ta çalıştırabilir miyim?',
          answer: 'Evet. Her modern tarayıcıda çalışır, yani Windows 11 güncelleme ekranı Mac’lerde, Chromebook’larda, tabletlerde ve telefonlarda da çalışır.',
        },
      ],
    },
    'fake-blue-screen-of-death': {
      Guide: FakeBsodGuideTr,
      faqs: [
        {
          question: 'Sahte mavi ölüm ekranı bilgisayarıma zarar verebilir mi?',
          answer: 'Hayır. Bu tarayıcınızdaki bir görseldir. Bilgisayarınız normal çalışmaya devam eder; Esc tuşuna basmak veya sekmeyi kapatmak onu sonlandırır.',
        },
        {
          question: 'Mavi ölüm ekranı neden artık siyah?',
          answer: 'Yeni Windows 11 sürümleri çökme ekranını mavi yerine siyah gösterir. Bu görünüm için Stil bölümünden Siyah (yeni) seçeneğini seçin.',
        },
        {
          question: 'Mavi ölüm ekranındaki durdurma kodunu değiştirebilir miyim?',
          answer: 'Evet. Ayarlardan CRITICAL_PROCESS_DIED veya MEMORY_MANAGEMENT gibi bir durdurma kodu seçin. Ekranda hemen güncellenir.',
        },
      ],
    },
    'fake-mac-update': {
      Guide: FakeMacUpdateGuideTr,
      faqs: [
        {
          question: 'Bu sahte Mac güncellemesi Apple tarafından mı yapıldı?',
          answer: 'Hayır. macOS tarzı bir güncelleme ekranının bağımsız bir simülasyonudur ve Apple ile bağlantılı değildir. Mac’inizde hiçbir şey yüklenmez veya değiştirilmez.',
        },
        {
          question: 'Sahte Mac güncellemesini saatlerce sürdürebilir miyim?',
          answer: 'Ayarlardan güncelleme süresini 120 dakikaya ayarlayın. Çubuk dolduğunda ekran yeniden başlar ve güncelleme baştan başlar; böylece istediğiniz kadar çalışabilir.',
        },
      ],
    },
    'pomodoro-timer': {
      Guide: PomodoroTimerGuideTr,
      faqs: [
        {
          question: 'Pomodoro zamanlayıcı nedir?',
          answer:
            'Pomodoro zamanlayıcı, çalışmayı genellikle 25 dakikalık odaklı bloklara böler; her birinden sonra kısa bir mola, dört bloktan sonra daha uzun bir mola verilir. Francesco Cirillo’nun Pomodoro tekniğini izler.',
        },
        {
          question: 'Bir pomodoro ne kadar sürer?',
          answer: 'Geleneksel olarak 25 dakika odak ve ardından 5 dakika mola. İkisini de Daha fazla altından değiştirebilirsiniz, örneğin 50 ve 10 dakikaya.',
        },
        {
          question: 'Pomodoro zamanlayıcı telefonumda çalışır mı?',
          answer: 'Evet. Telefonunuzun tarayıcısında açın ve Başlat’a basın. Bir aşama bittiğinde uyarı sesini duymak için sekmeyi açık tutun.',
        },
        {
          question: 'Bu Pomodoro zamanlayıcı ücretsiz mi?',
          answer: 'Evet. Tamamen ücretsizdir; kayıt, uygulama yoktur ve zamanlayıcının kendisinde reklam yoktur.',
        },
      ],
    },
    'flip-clock-screensaver': {
      Guide: FlipClockGuideTr,
      faqs: [
        {
          question: 'Yaprak saat ekranımı açık tutar mı?',
          answer: 'Evet, tam ekranda. Desteklenen tarayıcılar tam ekrandayken ekranı açık tutar, böylece bütün gün masa saati olarak çalışabilir.',
        },
        {
          question: '12 saatlik gösterim kullanabilir miyim?',
          answer: 'Evet. 24 saat biçimi’ni kapatın, saat ÖÖ veya ÖS etiketiyle 12 saatlik gösterime geçer.',
        },
        {
          question: 'Windows veya Mac’te ekran koruyucu olarak kullanabilir miyim?',
          answer: 'Sistem ekran koruyucusu olarak yüklenmez, tarayıcınızda çalışır. Boştaki bir ekranda veya bilgisayarınız boştayken tam ekranda açın.',
        },
      ],
    },
    'zoom-lighting': {
      Guide: ZoomLightingGuideTr,
      faqs: [
        {
          question: 'Görüntülü görüşme ışığını görüşmeyi yaptığım laptopta kullanabilir miyim?',
          answer:
            'En iyi, web kameranızın arkasına yerleştirilmiş ikinci bir ekranda, tablette veya telefonda çalışır; böylece görüşme görünür kalır. Tek bir laptopta tam ekran ışık Zoom pencerenizi kapatır.',
        },
        {
          question: 'Görüntülü görüşme ışığı için en iyi renk sıcaklığı hangisi?',
          answer: 'Nötr (4500 K) çoğu odaya uyar. Pencere ışığıyla eşleşmesi için Gün ışığı (6500 K), daha yumuşak bir akşam görünümü için Sıcak (3000 K) seçin.',
        },
        {
          question: 'Ücretsiz mi?',
          answer: 'Evet. Uygulama veya kayıt olmadan her tarayıcıda ücretsizdir ve Zoom, Teams, Google Meet ve diğer tüm görüntülü görüşmelerle çalışır.',
        },
      ],
    },
    'countdown-timer': {
      Guide: CountdownTimerGuideTr,
      faqs: [
        {
          question: 'Hangi sürelerden geri sayabilirim?',
          answer:
            '99 saat, 59 dakika ve 59 saniyeye kadar her süreden. Zamanlayıcı menüsünden 1, 5, 10, 15, 25, 45 veya 60 dakikayı seçin ya da ekrandaki saat, dakika ve saniyeye tıklayıp kendi sürenizi yazın, ardından Başlat’a basın.',
        },
        {
          question: 'Süre dolduğunda ses çıkarır mı?',
          answer: 'Evet. Süre bittiğinde bir uyarı sesi çalar ve ekran kırmızı yanıp söner. Sessiz bir geri sayım için sesi Daha fazla altından kapatın.',
        },
        {
          question: 'Geri sayım sayacı bir tarihe geri sayabilir mi?',
          answer:
            'Evet. Zamanlayıcı menüsünden Bir tarihe geri sayım’ı seçin, tarih ve saati belirleyin, isterseniz bir etkinlik adı ekleyin ve Başlat’a basın. Kalan günleri, saatleri, dakikaları ve saniyeleri gösterir ve geri döndüğünüzde geri sayımınızı bu tarayıcıda hatırlar.',
        },
      ],
    },
    'ring-light': {
      Guide: RingLightGuideTr,
      faqs: [
        {
          question: 'Bir ekran gerçek bir halka ışığın yerini tutabilir mi?',
          answer:
            'Görüntülü görüşmeler, selfie’ler ve makyaj için parlak bir ekran şaşırtıcı derecede iyi çalışır. Gerçek bir LED ışık daha parlaktır ve karanlık bir odada veya uzaktan çekim için daha iyidir.',
        },
        {
          question: 'Telefonumda çalışır mı?',
          answer: 'Evet. Telefonda veya tablette açın, parlaklığı artırın ve tam ekran için iki kez dokunun, ardından ekranı yüzünüze doğru tutun.',
        },
        {
          question: 'Makyaj için en iyi renk hangisi?',
          answer: 'Renkler doğru görünsün diye tam parlaklıkta Beyaz. Beyazı odanıza uyacak şekilde daha sıcak veya daha soğuk yapmak için Daha fazla menüsünü açın.',
        },
      ],
    },
    stopwatch: {
      Guide: StopwatchGuideTr,
      faqs: [
        {
          question: 'Ne kadar hassas?',
          answer:
            'Tarayıcınızın yüksek hassasiyetli saatini kullanır ve süreyi saniyenin yüzde birine kadar gösterir. Sekme arka plana geçse bile geri döndüğünüzde süre doğrudur.',
        },
        {
          question: 'Klavye kısayolları neler?',
          answer: 'Boşluk tuşu başlatır ve duraklatır, L tur kaydeder, R sıfıra döndürür.',
        },
        {
          question: 'Turlarımı kaydedebilir miyim?',
          answer: 'Evet. Her turu ara süresi ve toplam süresiyle kopyalamak için Turları kopyala’ya basın, ardından bir tabloya, notlara veya mesaja yapıştırın.',
        },
      ],
    },
    'screen-refresh-rate-test': {
      Guide: RefreshRateGuideTr,
      faqs: [
        {
          question: 'Ekran yenileme hızı testi ne kadar doğru?',
          answer:
            'Çoğu ekranda gerçeğe çok yakındır. Yüzlerce kareyi ölçer ve en yakın yaygın değere yuvarlar. Yoğun sekmeler, pil tasarrufu veya yavaş bir bilgisayar sonucu düşük gösterebilir; diğer uygulamaları kapatıp Yeniden ölç’e basın.',
        },
        {
          question: '144 Hz monitörüm neden 60 Hz gösteriyor?',
          answer:
            'Ekran muhtemelen 60 Hz’e ayarlıdır. Ekran ayarlarınızdan daha yüksek hızı seçin ve DisplayPort veya yüksek hızlı bir HDMI kablosu gibi bunu destekleyen bir kablo ve bağlantı noktası kullanın.',
        },
        {
          question: 'Ekran yenileme hızı testi telefonlarda çalışır mı?',
          answer: 'Evet. Telefonunuzun tarayıcısında açın. Önce güç tasarrufu modunu kapatın, çünkü genellikle ekranı 60 Hz ile sınırlar.',
        },
      ],
    },
    'dead-pixel-test': {
      Guide: DeadPixelGuideTr,
      faqs: [
        {
          question: 'Ölü piksel testi ne kadar sürer?',
          answer: 'Yaklaşık bir dakika. Tam ekranda 9 rengin hepsine geçin ve her birinde tüm ekrana göz gezdirin.',
        },
        {
          question: 'Tek bir ölü piksel normal mi?',
          answer:
            'Olabiliyor; birçok üretici bir ekranı ancak belirli sayıda hatalı pikselden sonra değiştirir. Monitörünüzün, laptopunuzun veya telefonunuzun garanti politikasını kontrol edin.',
        },
        {
          question: 'Ölü piksel ile sıkışmış piksel arasındaki fark nedir?',
          answer:
            'Ölü piksel hiç yanmaz ve siyah görünür. Sıkışmış piksel kırmızı, yeşil veya mavi gibi tek bir renkte kalır ve bazen üzerinde renkler yanıp söndürülerek düzeltilebilir.',
        },
      ],
    },
    'touch-screen-test': {
      Guide: TouchScreenGuideTr,
      faqs: [
        {
          question: 'Dokunmatik ekranımda ölü noktaları nasıl test ederim?',
          answer: 'Ölü bölge ızgarası’nı seçin ve her karenin üzerinden kaydırın. Dokunduktan sonra karanlık kalan kareler ölü noktalardır.',
        },
        {
          question: 'Dokunmatik ekran testi iPhone’da çalışır mı?',
          answer: 'Evet. Safari’de ve diğer iPhone tarayıcılarında, ayrıca Android telefonlarda, tabletlerde ve dokunmatik ekranlı laptoplarda çalışır.',
        },
        {
          question: 'Telefonum kaç dokunma noktasını desteklemeli?',
          answer: 'Çoğu telefon ve tablet aynı anda 5 ila 10 nokta algılar. Sizinkinin kaçını algıladığını görmek için Çoklu dokunma’yı kullanın ve Maks. sayısını izleyin.',
        },
      ],
    },
    'monitor-ghosting-test': {
      Guide: MonitorGhostingGuideTr,
      faqs: [
        {
          question: 'Her monitörde biraz gölgelenme olur mu?',
          answer:
            'Çoğu LCD monitör yüksek hızlarda biraz gösterir. İz normal hızlarda uzunsa veya parlak bir hale beliriyorsa sorun vardır. O zaman overdrive’ı ayarlayın ve monitör gölgelenme testini yeniden çalıştırın.',
        },
        {
          question: 'Gölgelenme, giriş gecikmesi (input lag) ile aynı şey mi?',
          answer: 'Hayır. Gölgelenme yavaş piksellerin bıraktığı görsel bir izdir; giriş gecikmesi ise fareniz veya kumandanız ile ekran arasındaki gecikmedir. Bu test yalnızca gölgelenmeyi gösterir.',
        },
        {
          question: 'Bu klavyeler için bir anti-ghosting testi mi?',
          answer:
            'Hayır. Klavye anti-ghosting özelliği aynı anda basılan birçok tuşun algılanmasıyla ilgilidir. Bu monitör gölgelenme testi ekranınızdaki hareket izlerini kontrol eder.',
        },
      ],
    },
    'monitor-test': {
      Guide: MonitorTestGuideTr,
      faqs: [
        {
          question: 'Monitör testi ücretsiz ve online mı?',
          answer: 'Evet. İndirme veya kayıt olmadan her monitör, laptop, televizyon veya telefonda tarayıcınızda çalışır.',
        },
        {
          question: 'Yeni bir monitörü nasıl test ederim?',
          answer:
            'Monitör testi desenlerini yerel çözünürlükte tam ekranda çalıştırın, ardından ölü piksel testini ve homojenlik testini yapın. Bunun için en iyi zaman, monitörü hâlâ iade edebileceğiniz zamandır.',
        },
        {
          question: 'Monitör testi ekranımı kalibre edebilir mi?',
          answer:
            'Parlaklık, kontrast ve gamayı gözle ayarlamanıza yardım eder. Doğru kalibrasyon için donanımsal bir kolorimetre veya sisteminizin kalibrasyon aracı gerekir.',
        },
      ],
    },
    'screen-burn-in-test': {
      Guide: ScreenBurnInGuideTr,
      faqs: [
        {
          question: 'Bir ekranın yanması ne kadar sürer?',
          answer:
            'Genellikle aynı sabit görüntünün, çoğu zaman yüksek parlaklıkta yüzlerce veya binlerce saat gösterilmesi gerekir. LCD görüntü tutulması birkaç saat sonra görünebilir ama kaybolur.',
        },
        {
          question: 'Yanık düzelticiyi ne kadar süre çalıştırmalıyım?',
          answer: '10 ila 30 dakikayla başlayın, ardından ekran yanma testini yeniden yapın. Birkaç kez tekrarlayın; hiçbir şey değişmiyorsa yanma muhtemelen kalıcıdır.',
        },
        {
          question: 'Ekran yanma testi telefonlarda çalışır mı?',
          answer: 'Evet. Telefonunuzun tarayıcısında açın, parlaklığı artırın ve tam ekran için iki kez dokunun. OLED ve AMOLED telefonlar için OLED yanma testini de deneyin.',
        },
      ],
    },
    'screen-resolution-test': {
      Guide: ScreenResolutionGuideTr,
      faqs: [
        {
          question: 'Ekran çözünürlüğüm neden monitörümünkinden düşük?',
          answer:
            'Ekran ölçeklendirmesi yüzünden. %150 ölçeklendirmede 2560 × 1440 bir monitör tarayıcıya 1707 × 960 bildirir. Fiziksel pikseller değeri gerçek sayıyı göstermek için piksel oranıyla çarpar.',
        },
        {
          question: 'Ekran çözünürlük testi doğru mu?',
          answer: 'Tarayıcınızın bildirdiğini tam olarak gösterir. Fiziksel piksel sayısının ekranınızla eşleşmesi için yakınlaştırmayı %100’de tutun.',
        },
        {
          question: 'Çözünürlüğüm ne olmalı?',
          answer: 'Monitörünüzün yerel çözünürlüğü; Windows ekran ayarlarında Önerilen olarak işaretlidir. Başka herhangi bir değer bulanık görünebilir.',
        },
      ],
    },
    'screen-color-test': {
      Guide: ScreenColorGuideTr,
      faqs: [
        {
          question: 'Ekran renk testi ücretsiz mi?',
          answer: 'Evet. İndirme veya kayıt olmadan her monitör, laptop, televizyon veya telefonda tarayıcınızda çalışır.',
        },
        {
          question: 'Renkler neden telefonumda ve monitörümde farklı görünüyor?',
          answer:
            'Ekranlar panel türü, renk modu ve kalibrasyon bakımından farklıdır. Ekran renk testini ikisinde de gece modu kapalıyken çalıştırın ve RGB geçişlerini karşılaştırın.',
        },
        {
          question: 'Bir renk testi ekran renklerimi düzeltebilir mi?',
          answer: 'Hayır, sorunları gösterir. Renk tonu sapmalarını ekranınızın renk sıcaklığı veya görüntü moduyla ya da sisteminizin kalibrasyon aracıyla düzeltin.',
        },
      ],
    },
    'frame-rate-test': {
      Guide: FrameRateGuideTr,
      faqs: [
        {
          question: 'Monitörümün kare atlayıp atlamadığını nasıl kontrol ederim?',
          answer:
            'Testi “Atlama”ya alın ve yaklaşık 1/10 sn pozlamayla fotoğraf çekin. Her karede bir kare yandığı için fotoğrafta boşluksuz bir dizi görünmelidir; her boşluk, ekranınızın atladığı bir karedir.',
        },
        {
          question: 'Kare hızı testi 144 Hz monitörümde neden 60 gösteriyor?',
          answer:
            'Monitör muhtemelen 60 Hz’e ayarlıdır, kablo daha fazlasını taşıyamıyordur veya laptop güç tasarrufu yapıyordur. Ekran ayarlarınızı kontrol edin ve FPS testini yeniden yapın.',
        },
        {
          question: 'İnsan gözü 60 FPS’ten fazlasını görebilir mi?',
          answer: 'Evet. Çoğu kişi 120 FPS ve üzerinde daha akıcı hareketi fark eder. Yüksek yenileme hızlı bir ekranda 60 FPS şeridini maksimum şeridiyle karşılaştırın.',
        },
        {
          question: 'Kare hızı testi telefonlarda çalışır mı?',
          answer: 'Evet. Telefonunuzun tarayıcısında açın ve tam ekran için iki kez dokunun. 90 veya 120 Hz ekranlı telefonlarda maksimum şeridi daha akıcı görünür.',
        },
      ],
    },
    'oled-gray-test': {
      Guide: OledGrayGuideTr,
      faqs: [
        {
          question: 'OLED’de bir miktar mura normal mi?',
          answer: 'Evet. %1 ila %5 alanlarında hafif lekeler yaygındır. Yalnızca normal filmlerde ve oyunlarda fark ediyorsanız sorundur.',
        },
        {
          question: 'OLED gri testi LCD ekranlarda çalışır mı?',
          answer: 'Evet, ama LCD’ler koyu gri üzerinde bunun yerine arka ışık parlaması ve sızması gösterir. Bunlar için ekran homojenlik testi daha uygundur.',
        },
        {
          question: 'Hangi parlaklığı kullanmalıyım?',
          answer: 'Karanlık bir odada orta parlaklık. Çok yüksek parlaklık siyaha yakın sorunları gizleyebilir, çok düşük parlaklık ise abartabilir.',
        },
      ],
    },
    'hacked-screen': {
      Guide: HackedScreenGuideTr,
      faqs: [
        {
          question: 'Hacklenmiş ekran şakası güvenli mi?',
          answer: 'Evet. Yalnızca animasyon gösteren bir web sayfasıdır. Hiçbir şey yüklemez ve dosyalara, web kamerasına veya ağa dokunmaz.',
        },
        {
          question: 'Hacklenmiş ekranı nasıl kapatırım?',
          answer: 'Tam ekrandan çıkmak için Esc tuşuna basın, ardından sekmeyi kapatın.',
        },
        {
          question: 'Telefonlarda çalışır mı?',
          answer: 'Evet. Bir telefon tarayıcısında açın ve tam ekran için iki kez dokunun. Siren için önce bir dokunuş gerekir, çünkü telefonlar siz etkileşime girene kadar sesi engeller.',
        },
      ],
    },
    'no-signal-screen': {
      Guide: NoSignalGuideTr,
      faqs: [
        {
          question: 'Sinyal yok ekranını televizyonumda nasıl gösteririm?',
          answer: 'Sayfayı televizyonunuzun tarayıcısında açın ya da bir laptopu yansıtın veya bağlayın, ardından F tuşuna basın veya Tam Ekran’a dokunun.',
        },
        {
          question: 'SİNYAL YOK yazısını değiştirebilir miyim?',
          answer: 'Evet. Ayarlarda kendi mesajınızı (en fazla 24 karakter) ve HDMI 2 veya AV gibi giriş adını yazın.',
        },
        {
          question: 'TV renk çubuklarındaki bip sesi nedir?',
          answer: 'Yayıncıların ses seviyelerini ayarlamak için renk çubuklarıyla birlikte çaldığı sabit 1 kHz test tonudur. Ayarlardaki 1 kHz ton anahtarıyla açın.',
        },
      ],
    },
  },
  colors: {
    white: {
      Guide: WhiteScreenGuideTr,
      faqs: [
        {
          question: 'Ekranımı tamamen beyaz nasıl yaparım?',
          answer: 'WhiteScreen.vip’i açın, beyazı seçin ve tarayıcınızın desteklediği yerlerde tam ekran modunu etkinleştirin.',
        },
        {
          question: 'Beyaz ekran telefonumda çalışır mı?',
          answer: 'Evet. Aracı uyumlu bir mobil tarayıcıda açabilirsiniz. Kullanılabilen tam ekran davranışı cihazınıza ve tarayıcınıza bağlıdır.',
        },
        {
          question: 'Beyaz ekran ölü pikselleri tespit edebilir mi?',
          answer:
            'Beyaz bir arka plan koyu pikselleri ortaya çıkarabilir; siyah ve ana renk arka planlar ise görünür diğer piksel kusurlarını göstermeye yardımcı olabilir. Bu görsel bir kontroldür, eksiksiz bir donanım teşhisi değildir.',
        },
        {
          question: 'Ekranım neden sürekli kapanıyor?',
          answer:
            'Cihazınızın uyku zamanlayıcısı, pil tasarrufu ayarları veya tarayıcı kısıtlamaları ekranı kapatabilir. Güç ayarlarınızı kontrol edin ve web sitesi ile tarayıcı destekliyorsa Ekranı açık tut özelliğini kullanın.',
        },
        {
          question: 'Parlak beyaz ekran OLED ekranlar için güvenli mi?',
          answer:
            'OLED ekranda parlak, sabit bir görüntüyü uzun süre bırakmaktan kaçının. Parlaklık ve ekran kullanımı için üreticinin önerilerine uyun. Hiçbir tarayıcı özelliği yanmanın önleneceğini garanti edemez.',
        },
        {
          question: 'WhiteScreen.vip ücretsiz mi?',
          answer:
            'WhiteScreen.vip, web tarayıcınızda online olarak tamamen ücretsizdir. Tüm ekran renkleri, testler ve görsel indirme özellikleri kayıt, hesap oluşturma veya yazılım yükleme gerektirmeden kullanılabilir.',
        },
        {
          question: 'Boş beyaz ekran ile saf beyaz ekran arasındaki fark nedir?',
          answer:
            'Burada ikisi aynı şeydir: saf beyazla (#FFFFFF) dolu ve üzerinde başka hiçbir şey olmayan bir ekran. Daha yumuşak, kırık beyaz bir görünüm istiyorsanız Sıcak’ı seçin veya parlaklığı düşürün.',
        },
        {
          question: 'Beyaz ekranı çizim kopyalamak için kullanabilir miyim?',
          answer:
            'Evet. Tam parlaklıktaki bir tablet veya monitör basit bir ışık masası olarak çalışır. Kâğıdınızı bantla sabitleyin ve ekrana sertçe bastırmadan nazikçe kopyalayın.',
        },
        {
          question: 'Beyaz ekran monitörümü temizlememe yardımcı olur mu?',
          answer:
            'Beyaz ekran tozu, parmak izlerini ve çizgileri kolayca görmenizi sağlar. Silmeden önce ekranı kapatın, ardından atladığınız lekeleri kontrol etmek için beyaz ekranı yeniden açın.',
        },
      ],
    },
    black: {
      Guide: BlackScreenGuideTr,
      faqs: [
        {
          question: 'Siyah ekran pil tasarrufu sağlar mı?',
          answer:
            'OLED telefonlarda, tabletlerde ve laptoplarda evet: siyah pikseller kapalıdır. LCD ekranlarda arka ışık açık kalır, bu yüzden çok az tasarruf sağlar. LCD’lerde parlaklığı düşürmek daha fazla tasarruf sağlar.',
        },
        {
          question: 'Siyah ekran bilgisayarımı uyanık tutar mı?',
          answer:
            'Evet; destekleyen tarayıcılarda, sayfa açık ve Ekranı açık tut etkinken. Sayfayı kapattığınızda veya seçeneği kapattığınızda normal uyku ayarlarınız geri gelir.',
        },
        {
          question: 'Siyah ekran monitörü kapatmakla aynı şey mi?',
          answer:
            'Hayır. Monitör açık kalır ve bilgisayarınız çalışmaya devam eder; ekran yalnızca saf siyah gösterir. OLED’de pikseller karanlık olduğu için kapalı gibi görünür, LCD ise arka ışığını yakmaya devam eder.',
        },
        {
          question: 'Telefonumda siyah bir ana ekran veya kilit ekranı ayarlayabilir miyim?',
          answer: 'Evet. İndir menüsünden Telefon’u seçin ya da Özel boyut alanına telefonunuzun tam boyutunu yazın, ardından görseli ana ekran ya da kilit ekranı duvar kâğıdı olarak ayarlayın.',
        },
        {
          question: 'Siyah ekran videosu nasıl yapılır?',
          answer: '1080p veya 4K siyah bir PNG indirin, video düzenleyicinizin zaman çizelgesine yerleştirin ve istediğiniz uzunluğa kadar uzatın.',
        },
        {
          question: 'Monitör temizlemek için siyah mı yoksa beyaz mı daha iyi?',
          answer:
            'Siyah, özellikle açılı bir ışıkla parmak izlerini, çizgileri ve lekeleri net gösterir. Toz için [beyaz ekran](/) daha iyi çalışır. Silmeden önce ekranı kapatın.',
        },
      ],
    },
    red: {
      Guide: RedScreenGuideTr,
      faqs: [
        {
          question: 'Kırmızı ekranı iPhone veya Android telefonumda kullanabilir miyim?',
          answer: 'Evet. Bu sayfayı telefonunuzun tarayıcısında açın, tam ekran simgesine dokunun ve Ekranı açık tut’u açın. Loş bir gece lambası için Parlaklık kaydırıcısını düşürün.',
        },
        {
          question: 'Kırmızı ekranım neden turuncu görünüyor?',
          answer: 'Genellikle ekranın renk modu veya sıcak bir gece filtresi (Night Shift, Gece ışığı) rengi kaydırıyordur. Bunları kapatın ve standart ya da sRGB modunu kullanıp yeniden kontrol edin.',
        },
        {
          question: 'Kırmızı ekran karanlık oda güvenlik ışığı olarak kullanılabilir mi?',
          answer: 'Hayır. Kırmızısı yeterince dar filtrelenmemiştir ve film veya fotoğraf kâğıdı için çok parlaktır. Işığa duyarlı malzemeler için uygun bir güvenlik ışığı kullanın.',
        },
      ],
    },
    green: {
      Guide: GreenScreenGuideTr,
      faqs: [
        {
          question: 'Yeşil ölüm ekranı nedir?',
          answer:
            'Windows mavi ölüm ekranının, bir Windows Insider Preview sürümü çöktüğünde gösterilen yeşil versiyonudur. Xbox konsolları da yeşil bir yükleme ekranında takılabilir. Eğlence için göstermek mi istiyorsunuz? [Sahte mavi ölüm ekranını](/fake-blue-screen-of-death) deneyin.',
        },
        {
          question: 'Telefonumda yeşil ekran kullanabilir miyim?',
          answer:
            'Evet, küçük nesneler ve yakın çekimler için. Bu sayfayı açın, parlaklığı artırın, tam ekrana geçin ve Ekranı açık tut’u açın. Telefondan büyük her şey için yeşil kumaş veya düzenleyicinizde bir arka plan kullanın.',
        },
        {
          question: 'Bu yeşil ekran sitesi arka planımı kaldırır mı?',
          answer:
            'Hayır. Bu sayfa düz yeşil gösterir ve yeşil görseller indirmenizi sağlar. Arka planın kaldırılması OBS, CapCut, Zoom veya Teams gibi video ya da yayın uygulamanızda gerçekleşir.',
        },
      ],
    },
    blue: {
      Guide: BlueScreenGuideTr,
      faqs: [
        {
          question: 'Bu mavi ekran Windows mavi ölüm ekranı mı?',
          answer:
            'Hayır. Bu, aydınlatma, test ve düzenleme için düz mavi bir renk ekranıdır. Hata göstermez ve bilgisayarınızı etkilemez. Şaka olarak hata ekranını mı arıyorsunuz? [Sahte mavi ölüm ekranını](/fake-blue-screen-of-death) deneyin.',
        },
        {
          question: 'Mavi ekranı laptopumda, bilgisayarımda veya telefonumda kullanabilir miyim?',
          answer: 'Evet. Her modern tarayıcıda çalışır. Tam ekran için iki kez dokunun, Ekranı açık tut’u açın ve tonu ayarlamak için Parlaklık kaydırıcısını kullanın.',
        },
        {
          question: 'Saf mavi ekran neden bu kadar koyu görünüyor?',
          answer: 'Gözlerimiz maviye en az duyarlıdır; bu yüzden saf mavi aynı parlaklıkta yeşil veya kırmızıdan çok daha koyu görünür. Bu normaldir, bir hata değildir.',
        },
      ],
    },
    yellow: {
      Guide: YellowScreenGuideTr,
      faqs: [
        {
          question: 'Sarı ekran gözü daha az yorar mı?',
          answer: 'Sarıda mavi ışık yoktur ve birçok kişi bunu akşamları daha rahatlatıcı bulur. Tam parlaklıkta sarı yine de parlaktır; daha yumuşak bir sıcak ışık için Parlaklık kaydırıcısını düşürün.',
        },
        {
          question: 'Sarı ekranı daha sıcak veya daha yumuşak yapabilir miyim?',
          answer: 'Evet. Altın sarısı için Sıcak’ı seçin, daha loş ve yumuşak bir ışık için Parlaklık kaydırıcısını düşürün.',
        },
        {
          question: 'Sarı ekran görseli indirebilir miyim?',
          answer: 'Evet. 1080p, 2K, 4K veya telefon boyutunda ya da 8K’ya kadar özel boyutta sarı bir PNG kaydetmek için önizlemenin altındaki İndir’i kullanın.',
        },
      ],
    },
    pink: {
      Guide: PinkScreenGuideTr,
      faqs: [
        {
          question: 'Bu pembenin renk kodu nedir?',
          answer: '#FF69B4’tür (RGB 255, 105, 180); genellikle sıcak pembe (hot pink) olarak adlandırılır. Mercan pembesi için Sıcak’ı, gül pembesi için Soğuk’u seçin veya daha koyu bir pembe için Parlaklık kaydırıcısını düşürün.',
        },
        {
          question: 'Pembe ekranı 10 saat açık tutabilir miyim?',
          answer: 'Evet. Ekranı açık tut’u açın; destekleyen tarayıcılarda sayfa açık olduğu sürece ekran açık kalır. Uzun kullanımlar için laptopunuzu veya telefonunuzu şarja takın.',
        },
        {
          question: 'Pembe ekranım neden mor görünüyor?',
          answer: 'Ekran maviyi çok güçlü veriyordur. Önizlemenin altından Sıcak’ı seçin veya ekranınızı daha sıcak bir renk sıcaklığına ya da sRGB moduna geçirin.',
        },
      ],
    },
    gray: {
      Guide: GrayScreenGuideTr,
      faqs: [
        {
          question: 'Grey screen mi, gray screen mi?',
          answer: 'İkisi de doğrudur. Grey İngiliz, gray Amerikan yazımıdır; renk aynı nötr #808080’dir.',
        },
        {
          question: 'Homojenlik testi için en iyi gri seviyesi hangisi?',
          answer: 'Kirli ekran etkisi ve renk tonu için %50, karanlık bir odada arka ışık sızması ve bulutlanma için %5–10, koyu köşeler için %75 kullanın.',
        },
        {
          question: 'Gri ekranım neden lekeli görünüyor?',
          answer: 'Büyük LCD ve OLED panellerde bir miktar düzensizlik normaldir. Lekeler spor yayınları veya web sayfaları gibi günlük içerikte de belirginse panel garanti toleransının dışında olabilir.',
        },
        {
          question: 'Açık gri bir ekranı nasıl elde ederim?',
          answer: 'Açık gri (#BFBFBF) için önizlemenin altından %75 Gri seviyesini seçin. Fazla loş görünüyorsa Parlaklık’ı %100’e çıkarın.',
        },
      ],
    },
    orange: {
      Guide: OrangeScreenGuideTr,
      faqs: [
        {
          question: 'Gece turuncu ışık beyazdan daha mı iyidir?',
          answer: 'Evet, düşük parlaklıkta. Gece ekranınızı turuncuya çevirdiğinizde mavi kanal olmaz; mavi de beyaz ışığın uyanık kalmayla en çok ilişkilendirilen kısmıdır.',
        },
        {
          question: 'Turuncu ekran neden kırmızı görünüyor?',
          answer: 'Sıcak bir gece filtresi veya canlı bir renk modu turuncuyu kırmızıya doğru itebilir. Gerçek rengi görmek için standart veya sRGB moduna geçin.',
        },
        {
          question: 'Fotoğraf ışığı olarak kullanabilir miyim?',
          answer: 'Evet, yakın çekimler için. %100 parlaklıkta tam turuncu ekran gösteren bir tablet veya monitör yumuşak, sıcak bir ışık verir; daha fazla ışık için parlaklığı artırmak yerine ekranı yaklaştırın.',
        },
        {
          question: 'Amber tonunu nasıl elde ederim?',
          answer: 'Loş bir amber-turuncu parıltı (#804000) için Parlaklık’ı yaklaşık %50’ye düşürün. Daha sarımsı bir amber için #FFC100 gösteren Sıcak ayarındaki [sarı ekranı](/yellow-screen) kullanın.',
        },
        {
          question: 'Ekranımda düzensiz renk olup olmadığını kontrol edebilir mi?',
          answer: 'Kabaca. Turuncu yeşil alt pikselleri yarım güçte çalıştırır; bu yüzden panel boyunca sarımsı veya kırmızımsı görünen alanlar düzensiz renge işaret eder. [Ekran renk testi](/screen-color-test) bunu daha ayrıntılı kontrol eder.',
        },
      ],
    },
    purple: {
      Guide: PurpleScreenGuideTr,
      faqs: [
        {
          question: 'UV veya kara ışık olarak çalışır mı?',
          answer: 'Hayır. Ekranlar ultraviyole yaymaz; bu yüzden mor ekran floresan boyayı parlatamaz veya UV mürekkebini ortaya çıkaramaz.',
        },
        {
          question: 'Bu morun renk kodu nedir?',
          answer: '#8000FF’tür (RGB 128, 0, 255), canlı bir menekşe. Sıcak daha kırmızımsı #80008D, Soğuk daha mavimsi #6F00FF, %50 parlaklık ise koyu #400080 gösterir.',
        },
        {
          question: 'Mor ekran neden mavi görünüyor?',
          answer: 'Ekranınızın kırmızısı mavisinden zayıftır veya soğuk bir renk sıcaklığı ayarlıdır. Önizlemenin altından Sıcak’ı seçin veya ekranı daha sıcak bir moda ya da sRGB moduna geçirin.',
        },
        {
          question: 'Açık mor veya lavanta nasıl elde edilir?',
          answer: '[Mor arka plan](/backgrounds/purple-background) sayfasında leylak, lavanta veya eflatunu seçin. Bu mor ekran canlı menekşedir ve Parlaklık kaydırıcısıyla açılmaz, koyulaşır.',
        },
      ],
    },
  },
  backgrounds: {
    'green-background': {
      Guide: GreenBackgroundGuideTr,
      faqs: [
        { question: "Bu, video için yeşil ekranla aynı şey mi?", answer: "Hayır. Bu dekoratif bir yeşildir. OBS, Zoom veya video düzenleme yazılımında bir arka planı silmek için standart parlak kroma yeşili olan Yeşil ekran arka planını kullanın." },
        { question: "Hex kodu nedir?", answer: "#16A34A (RGB 22, 163, 74)." },
      ],
    },
    'dark-background': {
      Guide: DarkBackgroundGuideTr,
      faqs: [
        { question: "Neden saf siyah yerine #121212?", answer: "Beyaz yazının yanındaki saf siyah, bazı kişilerin yorucu bulduğu çok sert bir kontrast yaratır ve gölgeleri gizler. Yumuşak bir koyu gri daha sakindir ve derinliği görünür tutar." },
        { question: "Koyu arka plan pil tasarrufu sağlar mı?", answer: "OLED ekranlarda evet: daha koyu pikseller daha az güç kullanır. LCD ekranlarda arka ışık açık kalır, bu yüzden tasarruf küçüktür." },
      ],
    },
    'green-screen-background': {
      Guide: GreenScreenBackgroundGuideTr,
      faqs: [
        { question: "Video arka planlarında neden beyaz yerine yeşil kullanılır?", answer: "Gözler, dişler ve tendeki ışık yansımaları beyaz ışık içerir; beyaz silindiğinde kişinin bazı bölümleri kaybolur. Saf yeşil insan teninde bulunmaz, bu da temiz bir ayrım sağlar." },
        { question: "Yeşil ışık omuzlarıma veya saçıma yansırsa ne yapmalıyım?", answer: "Yeşil arka plandan daha uzağa geçin, ekran parlaklığını biraz düşürün veya yayın yazılımınızda renk taşmasını azaltma (“spill reduction”) özelliğini açın." },
      ],
    },
    'beige-background': {
      Guide: BeigeBackgroundGuideTr,
      faqs: [
        { question: "Bu bejin hex kodu nedir?", answer: "#EADBC8 (RGB 234, 219, 200). “beige” adlı web rengi (#F5F5DC) daha soluk ve hafif yeşilimsidir." },
        { question: "Bej gözlerim için beyazdan daha mı iyi?", answer: "Birçok kişi uzun okumalarda sıcak ve biraz daha koyu bir arka planı daha rahat bulur, ancak parlaklık ve oda aydınlatması tam renkten daha önemlidir. Size neyin uyduğunu görmek için bu arka planı aynı parlaklıkta [saf beyaz ışıkla](/) karşılaştırın." },
      ],
    },
    'aesthetic-background': {
      Guide: AestheticBackgroundGuideTr,
      faqs: [
        { question: "“Estetik arka plan” ne demek?", answer: "Genellikle narin renkleri ve az ayrıntısı olan, bir telefona, masaüstüne veya gönderiye sakin ve uyumlu bir görünüm veren yumuşak, hoş bir görsel." },
        { question: "Hangi renkler kullanılıyor?", answer: "Çapraz bir gradyanda şeftali #FBD3C1, pembe #F5B5D6 ve cezayir menekşesi mavisi #A9C1F2." },
      ],
    },
    'neon-background': {
      Guide: NeonBackgroundGuideTr,
      faqs: [
        { question: "Siyah üzerindeki parlak neon OLED’de iz bırakabilir mi?", answer: "Maksimum parlaklıkta binlerce saat kesintisiz gösterilen sabit neon öğeler alt piksellerin eşit olmayan şekilde yaşlanmasına yol açabilir. Monitörünüzün ekran koruyucu zamanlayıcısını kullanın ve sabit parlayan kenarları süresiz göstermekten kaçının." },
        { question: "Bu neon arka plan hangi hex kodlarını kullanıyor?", answer: "Elektrik camgöbeği #00FFCC, neon macenta #FF007F ve derin obsidyen fon #0D0221." },
      ],
    },
    'virtual-office': {
      Guide: VirtualOfficeBackgroundGuideTr,
      faqs: [
        { question: "Bunu Zoom’a nasıl eklerim?", answer: "PNG’yi 1080p olarak indirin. Zoom’da Ayarlar’ı, ardından Arka Plan ve Efektler’i (eski sürümlerde Arka Planlar ve Filtreler) açın, + düğmesine tıklayın, Görüntü Ekle’yi seçin ve dosyayı seçin." },
      ],
    },
    'pastel-background': {
      Guide: PastelBackgroundGuideTr,
      faqs: [
        { question: "Bir rengi “pastel” yapan nedir?", answer: "Pastel, yüksek parlaklık ve düşük doygunluğa sahip, bolca beyazla karıştırılmış gibi duran açık ve yumuşatılmış bir renktir." },
        { question: "Bu arka plan hangi renklerden oluşuyor?", answer: "Nane #B8F0DC, lavanta #D5CCF5 ve şeftali #FFD9C2." },
      ],
    },
    'gold-background': {
      Guide: GoldBackgroundGuideTr,
      faqs: [
        { question: "Bu altın hangi renklerden oluşuyor?", answer: "#B8860B’den #F6D77A’ya, oradan da #8A6512’ye giden çapraz bir gradyandan." },
        { question: "Basıldığında metalik görünür mü?", answer: "Altın bir illüstrasyon gibi görünür. Kâğıtta gerçek metalik parlaklık için yaldız baskı veya metalik mürekkep gerekir; bunu hiçbir görsel dosyası taklit edemez." },
      ],
    },
    'purple-background': {
      Guide: PurpleBackgroundGuideTr,
      faqs: [
        { question: "Bu morun hex kodu nedir?", answer: "#7C3AED (RGB 124, 58, 237)." },
        { question: "Bunu ortam ışığı olarak kullanabilir miyim?", answer: "Evet. Tam ekranda ve yüksek parlaklıkta bir monitör veya TV, odayı yumuşak bir mor ışıkla doldurur. Ekran gerçek bir lambadan daha az ışık verir, bu yüzden en iyi karanlık bir odada işe yarar." },
      ],
    },
    'pink-background': {
      Guide: PinkBackgroundGuideTr,
      faqs: [
        { question: "Pembe arka plan görseli ücretsiz mi?", answer: "Evet. PNG, PNG indir altında bir boyut seçtiğinizde tarayıcınızda oluşturulur; filigran veya kayıt yoktur." },
        { question: "Bu pembe arka planın renk kodu nedir?", answer: "Varsayılan pembe #F472B6, yani rgb(244, 114, 182). Başka bir ton seçin, CSS kopyala size onun kodunu verir." },
      ],
    },
    'yellow-background': {
      Guide: YellowBackgroundGuideTr,
      faqs: [
        { question: "Sarı arka plan görseli ücretsiz mi?", answer: "Evet. PNG, PNG indir altında bir boyut seçtiğinizde tarayıcınızda oluşturulur; filigran veya kayıt yoktur." },
      ],
    },
    'blue-background': {
      Guide: BlueBackgroundGuideTr,
      faqs: [
        { question: "Mavi arka plan görseli ücretsiz mi?", answer: "Evet. PNG, PNG indir altında bir boyut seçtiğinizde tarayıcınızda oluşturulur; filigran veya kayıt yoktur." },
        { question: "Bu mavi arka planın renk kodu nedir?", answer: "Varsayılan mavi #0066FF, yani rgb(0, 102, 255). Başka bir ton seçin, CSS kopyala size onun kodunu verir." },
      ],
    },
    'red-background': {
      Guide: RedBackgroundGuideTr,
      faqs: [
        { question: "Kırmızı arka plan görseli ücretsiz mi?", answer: "Evet. PNG, PNG indir altında bir boyut seçtiğinizde tarayıcınızda oluşturulur; filigran veya kayıt yoktur." },
      ],
    },
    'orange-background': {
      Guide: OrangeBackgroundGuideTr,
      faqs: [
        { question: "Turuncu arka plan görseli ücretsiz mi?", answer: "Evet. PNG, PNG indir altında bir boyut seçtiğinizde tarayıcınızda oluşturulur; filigran veya kayıt yoktur." },
        { question: "Bu turuncu arka planın renk kodu nedir?", answer: "Varsayılan turuncu #FF7A00, yani rgb(255, 122, 0). Başka bir ton seçin, CSS kopyala size onun kodunu verir." },
      ],
    },
    'graph-paper': {
      Guide: GraphPaperGuideTr,
      faqs: [
        { question: "Bu kareli kâğıdı yazdırmak ücretsiz mi?", answer: "Evet. PNG indir’e basın, bir boyut seçin ve yazdırın. Filigran veya kayıt yoktur." },
        { question: "Kareli kâğıdı PDF olarak alabilir miyim?", answer: "PDF indirmesi yoktur. PNG’yi açın, yazdırın ve yazdırma penceresinde yazıcı yerine PDF olarak kaydet’i seçin." },
        { question: "Kareler ne kadar büyük?", answer: "Herhangi bir görselin kısa kenarına yaklaşık 54 küçük kare sığar ve her 5 karede bir kalın çizgi bulunur. Letter veya A4’e basıldığında her küçük kare yaklaşık 4 mm’dir." },
      ],
    },
    'black-background': {
      Guide: BlackBackgroundGuideTr,
      faqs: [
        { question: "Siyah arka plan görseli ücretsiz mi?", answer: "Evet. PNG, PNG indir altında bir boyut seçtiğinizde tarayıcınızda oluşturulur; filigran veya kayıt yoktur." },
        { question: "Siyah arka planım neden gri görünüyor?", answer: "Ekranınız büyük olasılıkla LCD’dir ve arka ışığı siyahın arkasında açık kalır. Parlaklığı ve oda ışıklarını kısın ya da gerçek siyah için bir OLED ekranda bakın." },
        { question: "Siyah arka planı telefon duvar kâğıdı nasıl yaparım?", answer: "PNG indir’e basın, Telefon (1080 × 2400) seçin, ardından görseli telefonunuzun duvar kâğıdı ayarlarından seçin." },
      ],
    },
    'white-background': {
      Guide: WhiteBackgroundGuideTr,
      faqs: [
        { question: "Beyaz arka plan görseli ücretsiz mi?", answer: "Evet. PNG, PNG indir altında bir boyut seçtiğinde tarayıcında oluşturulur; filigran ve kayıt yoktur." },
        { question: "Beyaz arka plan şeffaf mı?", answer: "Hayır. Her piksel düz beyazdır (#FFFFFF). Şeffaf bir arka plan için görsel düzenleyicinde boş bir katman kullan." },
        { question: "Beyaz arka planı telefon duvar kâğıdı nasıl yaparım?", answer: "PNG indir’e bas, Telefon (1080 × 2400) seç, ardından görseli telefonunun duvar kâğıdı ayarlarından seç." },
      ],
    },
  },
  glanceHeadings: {
    'dvd-screensaver': 'DVD ekran koruyucu nedir?',
    'broken-screen': 'Kırık ekran efekti nedir?',
    'fake-zoom-meeting': 'Sahte Zoom toplantı ekranı nedir?',
    'fake-windows-update-screen': 'Sahte Windows güncellemesi nedir?',
    'fake-windows-11-update': 'Sahte Windows 11 güncellemesi nedir?',
    'fake-blue-screen-of-death': 'Sahte mavi ölüm ekranı nedir?',
    'fake-mac-update': 'Sahte Mac güncellemesi nedir?',
    'pomodoro-timer': 'Pomodoro zamanlayıcı nedir?',
    'flip-clock-screensaver': 'Yaprak saat ekran koruyucu nedir?',
    'zoom-lighting': 'Görüntülü görüşme ışığı nedir?',
    'countdown-timer': 'Geri sayım sayacı nedir?',
    'ring-light': 'Online halka ışık nedir?',
    stopwatch: 'Online kronometre nedir?',
    'screen-refresh-rate-test': 'Ekran yenileme hızı testi nedir?',
    'dead-pixel-test': 'Ölü piksel testi nedir?',
    'touch-screen-test': 'Dokunmatik ekran testi nedir?',
    'monitor-ghosting-test': 'Monitör gölgelenme testi nedir?',
    'monitor-test': 'Monitör testi nedir?',
    'screen-burn-in-test': 'Ekran yanma testi nedir?',
    'screen-resolution-test': 'Ekran çözünürlük testi nedir?',
    'screen-color-test': 'Ekran renk testi nedir?',
    'frame-rate-test': 'Kare hızı (FPS) testi nedir?',
    'oled-gray-test': 'OLED gri testi nedir?',
    'hacked-screen': 'Hacklenmiş ekran simülatörü nedir?',
    'no-signal-screen': 'Sinyal yok ekranı nedir?',
    'white-screen': 'Beyaz ekran nedir?',
    'black-screen': 'Siyah ekran nedir?',
    'red-screen': 'Kırmızı ekran nedir?',
    'green-screen': 'Yeşil ekran nedir?',
    'blue-screen': 'Mavi ekran nedir?',
    'yellow-screen': 'Sarı ekran nedir?',
    'pink-screen': 'Pembe ekran nedir?',
    'gray-screen': 'Gri ekran nedir?',
    'orange-screen': 'Turuncu ekran nedir?',
    'purple-screen': 'Mor ekran nedir?',
  },
}
