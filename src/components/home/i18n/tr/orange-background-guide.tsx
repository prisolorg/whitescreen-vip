import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Orange Background (tr), translated from the English OrangeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function OrangeBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Turuncu arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı turuncuyla doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın"],
            ["Bir turuncu tonu seçmek", "Ton menüsünden Mandalina veya Yanık turuncu gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Turuncuyu bir web sayfasında veya uygulamada kullanmak", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Önizleme, indirme ve CSS seçtiğiniz tonu kullanır. Her turuncu arka plan PNG’si düz renktir; filigran veya kayıt yoktur."}</p>
      </Section>
      <Section wide id="images-heading" title={"Turuncu arka plan görselleri: HD, 4K ve telefon boyutu"}>
        <p className={p}>{"Turuncu arka planları şu boyutlardan birinde kaydedin:"}</p>
        <ul className={ul}>
          <li>{"Slaytlar, videolar ve çoğu monitör için 1080p (1920 × 1080) ve 2K (2560 × 1440)."}</li>
          <li>{"TV’ler ve video düzenleme için 4K (3840 × 2160)."}</li>
          <li>{"Kilit ekranı veya ana ekran duvar kâğıdı için Telefon (1080 × 2400)."}</li>
          <li>{"Gönderiler, hikâyeler veya bannerlar için 8192 × 8192’ye kadar özel boyut."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Güzel turuncu arka plan: şeftaliden yanık turuncuya tonlar"}>
        <Table
          caption={"Ton menüsündeki turuncu tonları"}
          head={["Ton", "Hex", "Görünüm"]}
          rows={[
            ["Turuncu (varsayılan)", "#FF7A00", "Canlı ve güçlü"],
            ["Mandalina", '#F28500', "Sıcak, hafif altın tonlu"],
            ["Mercan", "#FF7F50", "Yumuşak ve pembemsi"],
            ["Yanık turuncu", "#CC5500", "Derin ve topraksı"],
            ["Şeftali", "#FFE5B4", "Soluk ve dinlendirici"],
          ]}
        />
        <p className={p}>
          {"Kırmızı ve altına geçiş yapan bir turuncu arka plan mı istiyorsunuz?"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Gradyan arka plan"}</Link>{" sayfasında Ateş stilini seçin."}</p>
      </Section>
    </div>
  )
}
