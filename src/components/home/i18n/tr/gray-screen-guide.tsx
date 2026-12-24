import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Gri Ekran (Türkçe, /gray-screen). "gri ekran" Türkiye'de ~1.900 aylık arama (Keywords Everywhere, Aralık 2026).
 * Bölümler İngilizce GreyScreenGuide ile aynı sırayı ve olguları izler. Düğme adları Türkçe arayüzle aynıdır:
 * Gri seviyesi, Parlaklık, Soğuk / Nötr / Sıcak, Ekranı açık tut, İndir, Telefon, Özel boyut.
 */
export function GrayScreenGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="use-heading" title="Gri Ekran: Tam Ekran Düz Gri">
        <p className={p}>
          Bu gri ekran, ekranınızı düz, nötr griyle doldurur (varsayılan #808080). Tam ekran boş bir gri ekran için önizlemeye iki kez dokunun
          ve ekran uyku moduna geçmesin diye Ekranı açık tut’u açın.
        </p>
        <Table
          caption="Gri ekranın kullanım alanları"
          head={['Kullanım', 'Neden gri']}
          rows={[
            ['Monitör veya TV kontrolü', 'Beyaz ve siyahın gizlediği lekeler, bantlar ve renk kaymaları düz gride öne çıkar'],
            ['Nötr ışık veya fon', 'Gri; ürünlere, baskılara veya yüzünüze renk yansıtmaz'],
            ['Gözleri dinlendirmek', 'Kısılmış bir gri ekran, ikinci ekran veya mola için beyazdan daha sakindir'],
            ['Arka plan görseli', '1080p, 2K, 4K, Telefon (1080×2400) veya özel boyutta gri bir PNG indirin'],
          ]}
        />
        <p className={p}>
          İngilizcede “grey” ve “gray” aynı renktir: grey İngiliz, gray Amerikan yazımıdır.
        </p>
      </Section>

      <Section wide id="levels-heading" title="Gri Ekran Tonları: Koyu Gri, Orta Gri ve Açık Gri">
        <p className={p}>
          Önizlemenin altından bir Gri seviyesi seçin, ardından Parlaklık ve Soğuk, Nötr veya Sıcak ile ince ayar yapın. İndirmeler seçtiğiniz
          seviyeyi kullanır.
        </p>
        <Table
          caption="Bu sayfadaki gri seviyeleri"
          head={['Gri seviyesi', 'Renk', 'En uygun kullanım']}
          rows={[
            ['%5 ve %10', 'Siyaha yakın gri (#0D0D0D, #1A1A1A)', 'Karanlık odada arka ışık sızması, bulutlanma ve IPS parlaması'],
            ['%25', 'Koyu gri (#404040)', 'Gözü yormayan koyu gri ekran; koyu lekeler'],
            ['%50', 'Orta gri (#808080)', 'Kirli ekran etkisi, dikey bantlar ve renk tonu'],
            ['%75', 'Açık gri (#BFBFBF)', 'Koyu köşeler; temizlik sırasında lekeler ve toz'],
          ]}
        />
        <p className={p}>
          Daha da koyu mu olsun? %5 seviyesinde Parlaklık’ı düşürerek neredeyse siyah bir gri elde edin veya{' '}
          <Link href="/black-screen" className={link}>siyah ekranı</Link> açın. Parlak ışık için{' '}
          <Link href="/" className={link}>tam ekran beyaz ışığı</Link> kullanın.
        </p>
      </Section>

      <Section wide id="test-heading" title="Monitör ve TV için Gri Ekran Homojenlik Testi">
        <p className={p}>
          Düz bir gri alan, standart ekran homojenlik testidir: kusursuz bir panelde her gri seviyesi kenardan kenara eşit görünür. Kendi
          ekranınızı kontrol etmek için:
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Odayı karartın, Parlaklık’ı %100’e ayarlayın ve tam ekranı açın.</li>
          <li>Gri seviyelerini %5’ten %75’e kadar sırayla geçin ve normal bir mesafeden tüm ekrana bakın.</li>
          <li>Yerinde sabit kalmak yerine panel boyunca değişen her şeyi not edin.</li>
        </ol>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">%5–10’da parlak kenarlar veya köşeler:</strong>{' '}
            <Link href="/screen-problems/backlight-bleed" className={link}>arka ışık sızması</Link>; başınızı hareket ettirdiğinizde
            kayıyorsa <Link href="/screen-problems/ips-glow" className={link}>IPS parlaması</Link>.
          </li>
          <li><strong className="text-foreground">Koyu gride bulutsu lekeler:</strong> LCD TV’lerde sık görülen bulutlanma.</li>
          <li><strong className="text-foreground">%50’de dikey bantlar veya kirli görünüm:</strong> kirli ekran etkisi.</li>
          <li><strong className="text-foreground">Pembe veya yeşil alanlar:</strong> panel boyunca düzensiz renk tonu.</li>
          <li><strong className="text-foreground">%75’te daha koyu köşeler:</strong> vinyetleme.</li>
        </ul>
        <p className={p}>
          Büyük panellerde bir miktar düzensizlik normaldir.{' '}
          <Link href="/guides/screen-uniformity-test" className={link}>Ekran homojenlik testi rehberi</Link> neyin kusur sayıldığını açıklar.
          OLED’de siyaha yakın bantlar için <Link href="/oled-gray-test" className={link}>OLED gri homojenlik testini</Link>, soluk logolar
          ve çubuklar için <Link href="/oled-burn-in-test" className={link}>OLED yanık testini</Link> kullanın.
        </p>
      </Section>
    </div>
  )
}
