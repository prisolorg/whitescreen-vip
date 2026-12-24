import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Beige Background (tr), translated from the English BeigeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BeigeBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Bej arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı bejle doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın (çıkmak için Esc)"],
            ["Bir bej tonu seçmek", "Ton menüsünden Krem, Şampanya veya Taba gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın: 1080p, 2K, 4K, Telefon (1080 × 2400) veya özel boyut"],
            ["Bir web sayfasına bej arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Önizleme, indirme ve CSS seçtiğiniz tonu izler. Her bej arka plan tek bir düz renktir ve ücretsiz, kayıpsız, filigransız PNG olarak kaydedilir. Kâğıda benzeyen sıcak tonu saf beyazdan daha yumuşak görünür; bu yüzden bej arka plan okuma, duvar kâğıtları ve tasarım için sakin bir zemindir."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Bej arka plan renkleri: açık, krem ve taba"}>
        <Table
          caption={"Ton menüsündeki bej tonları"}
          head={["Ton", "Hex", "Görünüm"]}
          rows={[
            ["Bej (varsayılan)", "#EADBC8", "Kâğıt gibi sıcak kum"],
            ["Klasik bej", "#F5F5DC", "Çok açık, hafif yeşilimsi"],
            ["Şampanya / Badem", "#F7E7CE / #EFDECD", "Açık bej, yumuşak ve sıcak"],
            ["Krem", "#FFFDD0", "Soluk ve tereyağımsı"],
            ["Taba", '#D2B48C', "Daha derin, açık kahve"],
            ["Haki / Kum", '#C3B091 / #C2B280', "Topraksı ve sakin"],
          ]}
        />
        <p className={p}>
          {"Buradaki her bej renkli arka plan tek bir düz tondur. Açık bej bir arka plan için Şampanya veya Krem seçin. Estetik bir bej arka plan için Badem ve Taba, koyu kahverengi yazı ve basit çizimlerle iyi uyum sağlar; yumuşak bir renk karışımı için"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Estetik arka plan"}</Link>{" sayfasına bakın."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Düz bej arka planın kullanım alanları"}>
        <ul className={ul}>
          <li>{"Okuma ve yazma: bir belgenin arkasındaki düz bej arka plan parlak beyazdan daha yumuşak hissettirebilir."}</li>
          <li>{"Üzerindeki yazı: siyah, antrasit ve koyu kahverengi iyi okunur; beyaz yazı zor görünür."}</li>
          <li>{"Tasarım zemini: düz bej davetiyelere, menülere, alıntılara ve minimal duvar kâğıtlarına yakışır."}</li>
        </ul>
        <p className={p}>
          {"Daha temiz bir nötr mü lazım? "}<Link href="/backgrounds/white-background" className={link}>{"Beyaz arka plan"}</Link>{" sayfasını ya da parlak beyaz ışık için"}{' '}
          <Link href="/" className={link}>{"Beyaz ekran"}</Link> {"aracını kullanın."}</p>
      </Section>
    </div>
  )
}
