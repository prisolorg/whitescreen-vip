import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Neon Background (tr), translated from the English NeonBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function NeonBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Neon arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı neon ışıltısıyla doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın (çıkmak için Esc)"],
            ["Neon renkleri seçmek", "Stil menüsünden Mavi ve mor veya Misket limonu ve macenta gibi bir çift seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın: 1080p, 2K, 4K, Telefon (1080 × 2400) veya özel boyut"],
            ["Bir web sayfasına neon arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Her neon arka plan, neredeyse siyah bir zemin üzerinde parlayan iki renk bulutundan oluşur; karanlık bir odayı aydınlatan neon tüpler gibi. Önizleme, indirme ve CSS seçtiğiniz stili izler. Her neon arka plan ücretsiz, kayıpsız ve filigransız bir PNG’dir. Yazı ve simgeleri okunaklı kalacakları koyu alanlara yerleştirin."}</p>
      </Section>
      <Section wide id="light-heading" title={"Oda, yayın ve hikâyeler için ışık olarak neon arka plan"}>
        <ul className={ul}>
          <li>{"Neon arka planı karanlık bir odada TV veya monitörde tam ekran açın; masa, yayın veya parti arkasında neon ışık olarak kullanın."}</li>
          <li>{"Instagram hikâyesi veya telefon duvar kâğıdı için Telefon boyutunu (1080 × 2400) indirin; HD ekranlarda nettir."}</li>
          <li>
            {"Yüzünüzde yuvarlak bir ışık mı tercih edersiniz? "}<Link href="/ring-light" className={link}>{"Online Halka Işık"}</Link> {"ekranınızı beyaz, pembe, mavi veya mor parlayan bir halkaya dönüştürür."}</li>
        </ul>
      </Section>
      <Section wide id="colors-heading" title={"Neon arka plan renkleri"}>
        <Table
          caption={"Stil menüsündeki neon stilleri"}
          head={["Stil", "Işıltı renkleri", "Hava"]}
          rows={[
            ["Camgöbeği ve pembe (varsayılan)", "Elektrik camgöbeği, canlı pembe", "Klasik retro-fütüristik"],
            ["Mavi ve mor", "Parlak mavi, menekşe", "Serin gece şehri"],
            ["Misket limonu ve macenta", "Asit yeşili, macenta", "Gürültülü ve eğlenceli"],
            ["Turuncu ve mavi", "Turuncu, gök mavisi", "Sıcak gün batımı ışıltısı"],
            ["Kırmızı ve su yeşili", "Kırmızı, su yeşili", "Cesur ve dramatik"],
          ]}
        />
        <p className={p}>
          {"Beş neon arka planın hepsi aynı neredeyse siyah zemini paylaşır. Renkli bir neon arka plan yerine tek ve sakin bir renk için"}{' '}
          <Link href="/backgrounds/purple-background" className={link}>{"Mor arka plan"}</Link> {"veya"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Siyah arka plan"}</Link>{" sayfasını deneyin."}</p>
      </Section>
    </div>
  )
}
