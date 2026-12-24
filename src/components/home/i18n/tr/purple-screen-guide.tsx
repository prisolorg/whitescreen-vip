import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Mor Ekran (Türkçe, /purple-screen). "mor ekran" Türkiye'de ~2.400 aylık arama (Keywords Everywhere, Aralık 2026).
 * Bölümler İngilizce PurpleScreenGuide ile aynı sırayı ve olguları izler: #8000FF; Sıcak #80008D, Soğuk #6F00FF; Parlaklık %50
 * #400080, %30 #26004C. Düğme adları Türkçe arayüzle aynıdır: Ekranı açık tut, Parlaklık, Sıcak / Nötr / Soğuk, İndir.
 */
export function PurpleScreenGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="use-heading" title="Mor Ekran ile Neler Yapabilirsiniz">
        <p className={p}>
          Bu sayfa ekranınızı canlı morla, #8000FF ile doldurur (tam mavi, yarım kırmızı, yeşil yok). Tam ekran için önizlemeye iki kez dokunun
          ve mor ekran açık kalsın diye Ekranı açık tut’u açın. Çıkmak için Esc’ye basın.
        </p>
        <h3 className={h3}>Popüler Kullanımlar</h3>
        <Table
          caption="Mor ekranı kullanma yolları"
          head={['Kullanım', 'İpucu']}
          rows={[
            ['Ortam ve parti aydınlatması', 'Karanlık bir odada tam parlaklık, ekran duvara dönük'],
            ['Oyun ve yayın fonu', 'Bir tableti veya ikinci monitörü arkanıza, kadraj dışına koyun'],
            ['Duvar kâğıdı veya sunum arka planı', '1080p, 2K, 4K, Telefon (1080×2400) veya özel boyutta bir PNG indirin'],
            ['Ekran kontrolü', 'Açık kalmış bir yeşil alt piksel soluk bir nokta olarak görünür'],
          ]}
        />
      </Section>

      <Section wide id="light-heading" title="Odalar, Fotoğraflar ve Yayınlar için Mor Ekran Işığı">
        <p className={p}>
          %100 parlaklıkta mor ekran; fotoğraflar, TikTok videoları, bir oyun köşesi veya sakin bir oda için yumuşak, renkli bir ışığa dönüşür.
          Laptop veya TV, telefondan daha geniş bir alanı aydınlatır.
        </p>
        <h3 className={h3}>Daha Sıcak veya Daha Soğuk Işık</h3>
        <ul className={ul}>
          <li>Sıcak, daha kırmızımsı, erik benzeri bir mor verir; Soğuk ise daha mavimsi bir menekşe.</li>
          <li>Selfie’lerde renkli bir kenar ışığı için ekranı yüzünüzün bir yanında tutun.</li>
          <li>Daha fazla parlaklık aramak yerine ekranı yaklaştırın. Ekran bir lambadan çok daha zayıftır.</li>
        </ul>
        <h3 className={h3}>Neden UV Işığının Yerini Tutamaz</h3>
        <p className={p}>
          Ekranlar ultraviyole yaymaz; bu yüzden renk bir kara ışığa benzese de floresan boyayı parlatamaz, UV mürekkebini ortaya çıkaramaz veya
          banknot kontrol edemez.
        </p>
      </Section>

      <Section wide id="shade-heading" title="Mor Ekran Tonları: Menekşe, Koyu Mor ve Açık Tonlar">
        <Table
          caption="Mor tonları ve nasıl elde edilecekleri"
          head={['Ton', 'Nasıl elde edilir', 'Gösterilen']}
          rows={[
            ['Parlak mor / menekşe', 'Nötr, Parlaklık %100', '#8000FF'],
            ['Daha kırmızımsı erik moru', 'Sıcak', '#80008D'],
            ['Daha mavimsi menekşe', 'Soğuk', '#6F00FF'],
            ['Koyu mor', 'Parlaklık %50', '#400080'],
            ['Derin, neredeyse siyah mor', 'Parlaklık %30', '#26004C'],
          ]}
        />
        <h3 className={h3}>Leylak, Lavanta ve Diğer Açık Morlar</h3>
        <p className={p}>
          Parlaklık kaydırıcısı rengi yalnızca koyulaştırır. Leylak ve Lavanta gibi daha açık tonlar veya Ametist ve Çivit gibi daha zengin
          tonlar için <Link href="/backgrounds/purple-background" className={link}>mor arka plan</Link> sayfasını açın. Daha çarpıcı bir
          pembe-mor için <Link href="/magenta-screen" className={link}>macenta ekranı</Link> deneyin.
        </p>
        <h3 className={h3}>Duvar Kâğıdına Dönüştürme</h3>
        <p className={p}>
          İndir, gördüğünüz moru parlaklık ve sıcaklık uygulanmış hâliyle 1080p, 2K, 4K, telefon boyutu veya 8K’ya kadar özel bir boyutta
          kaydeder.
        </p>
      </Section>

      <Section wide id="test-heading" title="Mor Ekranla Takılı Yeşil Alt Pikselleri Bulma">
        <p className={p}>
          Mor, yeşil alt pikselleri kapatır; bu yüzden açık kalmış bir tanesi soluk veya beyazımsı bir nokta olarak görünür. Siyah bir nokta,
          kırmızı veya mavi bir alt pikselin yanmadığı anlamına gelir. Bulduğunuzu{' '}
          <Link href="/dead-pixel-test" className={link}>ölü piksel testi</Link> ile doğrulayın.
        </p>
      </Section>
    </div>
  )
}
