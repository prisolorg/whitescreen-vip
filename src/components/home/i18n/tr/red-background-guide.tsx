import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Red Background (tr), translated from the English RedBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function RedBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Kırmızı arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı kırmızıyla doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın"],
            ["Bir kırmızı tonu seçmek", "Ton menüsünden Koyu kırmızı, Al veya Bordo gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Bir web sayfasına kırmızı arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Önizleme, indirme ve CSS seçtiğiniz tonu kullanır. Her kırmızı arka plan PNG’si düz renktir; filigran veya kayıt yoktur."}</p>
      </Section>
      <Section wide id="images-heading" title={"Kırmızı arka plan görselleri: HD, 4K ve telefon boyutu"}>
        <p className={p}>{"Kırmızı arka planları şu boyutlardan birinde kaydedin:"}</p>
        <ul className={ul}>
          <li>{"Slaytlar, videolar ve çoğu monitör için 1080p (1920 × 1080) ve 2K (2560 × 1440)."}</li>
          <li>{"TV’ler ve video düzenleme için 4K (3840 × 2160)."}</li>
          <li>{"Kilit ekranı veya ana ekran duvar kâğıdı için Telefon (1080 × 2400)."}</li>
          <li>{"Gönderiler, bannerlar veya fotoğraf fonu için 8192 × 8192’ye kadar özel boyut."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Güzel kırmızı arka plan: aldan bordoya tonlar"}>
        <Table
          caption={"Ton menüsündeki kırmızı tonları"}
          head={["Ton", "Hex", "Görünüm"]}
          rows={[
            ["Kırmızı (varsayılan)", "#DC2626", "Güçlü ve net"],
            ["Saf kırmızı", "#FF0000", "Bir ekranın gösterdiği en parlak kırmızı"],
            ["Al", "#FF2400", "Canlı, hafif turuncumsu"],
            ["Koyu kırmızı", "#DC143C", "Zengin, hafif pembemsi"],
            ["Bordo", '#800020', "Koyu ve derin"],
          ]}
        />
        <p className={p}>
          {"Turuncu ve altına geçiş yapan bir kırmızı arka plan mı istiyorsunuz?"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Gradyan arka plan"}</Link>{" sayfasında Ateş stilini seçin."}</p>
      </Section>
    </div>
  )
}
