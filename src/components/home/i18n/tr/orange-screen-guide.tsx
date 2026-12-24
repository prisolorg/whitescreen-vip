import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Turuncu Ekran (Türkçe, /orange-screen). "turuncu ekran" Türkiye'de ~720 aylık arama (Keywords Everywhere, Aralık 2026).
 * Bölümler İngilizce OrangeScreenGuide ile aynı sırayı ve olguları izler: #FF8000; Sıcak #FF6100, Soğuk #DD7300; Parlaklık %50
 * #804000, %30 #4C2600. Düğme adları Türkçe arayüzle aynıdır: Tam Ekran, Ekranı açık tut, Parlaklık, Sıcak / Nötr / Soğuk, İndir, Ton.
 */
export function OrangeScreenGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="use-heading" title="Turuncu Ekran Tam Ekran Kurulumu">
        <p className={p}>
          Bu sayfa ekranınızı sıcak turuncuyla, #FF8000 ile doldurur (tam kırmızı, yarım yeşil, mavi yok). Tam Ekran’a basın, önizlemeye iki kez
          dokunun veya F tuşuna basın, ardından ekran kapanmasın diye Ekranı açık tut’u açın. Çıkmak için Esc’ye basın.
        </p>
        <h3 className={h3}>Günlük Kullanımlar</h3>
        <Table
          caption="Turuncu ekranı kullanma yolları"
          head={['Kullanım', 'Ayarlar', 'İpucu']}
          rows={[
            ['Turuncu gece lambası ve okuma', 'Parlaklık %30–60', 'Mavi kanal yoktur, bu yüzden karanlıkta beyazdan daha yumuşaktır'],
            ['Görüntülü görüşmeler için sıcak dolgu ışığı', 'Parlaklık %70–100', 'Ekranı kameranızın arkasına, size dönük yerleştirin'],
            ['Parti, sonbahar ve Cadılar Bayramı havası', 'Parlaklık %100', 'Gün batımı parıltısını yaymak için ekranı bir duvara çevirin'],
            ['Duvar kâğıdı veya sunum arka planı', 'İndir (PNG)', '1080p, 2K, 4K, Telefon (1080 × 2400) veya özel boyut'],
          ]}
        />
      </Section>

      <Section wide id="light-heading" title="Mavisiz Sıcaklık: Turuncu Ekran Işığı">
        <p className={p}>
          Her telefon, tablet, laptop veya TV renkli ampul ya da LED şerit gerekmeden turuncu bir ışığa dönüşür. Mavi kanal kapalı olduğu için
          akşama uygun, sakin bir gün batımı parıltısı verir.
        </p>
        <h3 className={h3}>Işık Seviyeleri</h3>
        <ul className={ul}>
          <li>Parlak turuncu ışık: karanlık bir odada Nötr, Parlaklık %100.</li>
          <li>Yumuşak turuncu gece lambası: Parlaklık %30–50; oda loş kalır ama yolunuzu yine de bulursunuz.</li>
          <li>Gece ekranınızı turuncuya çevirin ve yatmadan önce kısın, uyumaya hazır olduğunuzda kapatın. Bu yine de bir ışıktır.</li>
        </ul>
        <h3 className={h3}>Sıcak Dolgu Işığı</h3>
        <p className={p}>
          Sıcak ve yüzü güzel gösteren bir ışık için ikinci bir cihazı konunuza yakın tutun. Ekran bir lambadan çok daha zayıf olduğu için onu
          yaklaştırmak, parlaklığı artırmaktan daha fazla ışık verir. Görüşmelerde parlak ve nötr ışık için{' '}
          <Link href="/zoom-lighting" className={link}>Görüntülü Görüşme Işığı</Link> aracını kullanın.
        </p>
      </Section>

      <Section wide id="light-orange-heading" title="Turuncu Ekran için Pastel Tonlar">
        <p className={p}>
          Parlaklık kaydırıcısı turuncuyu açmaz, koyulaştırır. Soluk veya açık turuncu bir arka plan için{' '}
          <Link href="/backgrounds/orange-background" className={link}>turuncu arka plan</Link> sayfasını açın ve Ton menüsünden bir ton seçin:
        </p>
        <Table
          caption="Turuncu arka plan sayfasındaki daha açık turuncu tonları"
          head={['Ton', 'Hex', 'Görünüm']}
          rows={[
            ['Şeftali', '#FFE5B4', 'Soluk, açık turuncu'],
            ['Web turuncusu', '#FFA500', 'Daha açık, sarımsı turuncu'],
            ['Mercan', '#FF7F50', 'Yumuşak, pembemsi turuncu'],
            ['Mandalina', '#F28500', 'Canlı orta turuncu'],
          ]}
        />
        <p className={p}>Her biri tam ekran gösterilebilir veya ücretsiz PNG olarak indirilebilir.</p>
      </Section>

      <Section wide id="shade-heading" title="Turuncu Ekran Amber Tonları">
        <p className={p}>Önizlemenin altındaki sıcaklık ve Parlaklık ayarları tam turuncu ekranın kendisini değiştirir:</p>
        <Table
          caption="Önizlemenin altındaki kontrollerle ayarlayabileceğiniz turuncu tonları"
          head={['Ton', 'Nasıl elde edilir', 'Gösterilen']}
          rows={[
            ['Parlak turuncu (varsayılan)', 'Nötr, Parlaklık %100', '#FF8000'],
            ['Kırmızımsı turuncu', 'Sıcak', '#FF6100'],
            ['Daha yumuşak, mat turuncu', 'Soğuk', '#DD7300'],
            ['Koyu turuncu / amber parıltı', 'Parlaklık %50', '#804000'],
            ['Derin kahverengi-turuncu', 'Parlaklık %30', '#4C2600'],
          ]}
        />
        <h3 className={h3}>Daha Sarımsı Amber</h3>
        <p className={p}>
          Trafik lambasına daha yakın bir amber için <Link href="/yellow-screen" className={link}>sarı ekran</Link> Sıcak ayarında #FFC100
          gösterir.
        </p>
        <h3 className={h3}>Görseli Kaydetme</h3>
        <p className={p}>
          İndir, parlaklık ve sıcaklık uygulanmış hâliyle tam olarak gördüğünüzü 1080p, 2K, 4K, telefon boyutu veya özel boyutta kaydeder.
        </p>
      </Section>

      <Section wide id="colors-heading" title="Turuncu Ekran Dışındaki Renkler">
        <p className={p}>
          Bu çevrimiçi turuncu ekran, düz renklerden oluşan tam bir setin parçasıdır. Hepsine{' '}
          <Link href="/color-screens" className={link}>renkli ekranlar</Link> sayfasından göz atın veya gece daha sıcak ve daha loş bir ışık
          için <Link href="/red-screen" className={link}>kırmızı ekrana</Link> geçin.
        </p>
      </Section>
    </div>
  )
}
