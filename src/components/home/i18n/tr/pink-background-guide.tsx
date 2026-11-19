import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pink Background (tr), translated from the English PinkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PinkBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Pembe arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı pembeyle doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın"],
            ["Bir pembe tonu seçmek", "Ton menüsünden Canlı pembe, Bebek pembesi veya Pastel pembe gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Bir web sayfasına pembe arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Önizleme, indirme ve CSS seçtiğiniz tonu kullanır. Her PNG tek renkli düz bir pembe arka plandır; filigran veya kayıt yoktur."}</p>
      </Section>
      <Section wide id="wallpaper-heading" title={"Telefon ve bilgisayar için pembe arka plan duvar kâğıdı"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Tonunuzu Ton menüsünden seçin."}</li>
          <li>{"PNG indir’e basın ve Telefon (1080 × 2400) ya da bilgisayar için 1080p veya 4K seçin."}</li>
          <li>{"Cihazınızın ekran veya duvar kâğıdı ayarlarından pembe duvar kâğıdı olarak ayarlayın."}</li>
        </ol>
      </Section>
      <Section wide id="shades-heading" title={"Pembe arka plan tonları: canlı, bebek ve açık"}>
        <Table
          caption={"Ton menüsündeki pembe tonları"}
          head={["Ton", "Hex", "Görünüm"]}
          rows={[
            ["Pembe (varsayılan)", '#F472B6', "Canlı ve sıcak"],
            ["Canlı pembe", "#FF69B4", "Cesur ve eğlenceli"],
            ["Koyu pembe", "#FF1493", "Parlak, macentaya yakın"],
            ["Bebek pembesi", '#F4C2C2', "Yumuşak ve narin"],
            ["Pastel pembe", "#FFD1DC", "Soluk ve dinlendirici"],
          ]}
        />
        <p className={p}>
          {"Daha da soluk bir sayfa için "}<Link href="/backgrounds/light-pink-background" className={link}>{"açık pembe arka plan"}</Link>{' '}
          {"kendi yumuşak tonlarına sahiptir."}</p>
      </Section>
      <Section wide id="aesthetic-heading" title={"Estetik pembe arka plan: sevimli ve yumuşak görünümler"}>
        <ul className={ul}>
          <li>{"Tek renkli, sevimli ve estetik bir pembe arka plan için Bebek pembesi, Pastel pembe veya Allık pembesi seçin."}</li>
          <li>
            {"Şeftali veya lavantaya geçiş yapan bir pembe için"}{' '}
            <Link href="/backgrounds/aesthetic-background" className={link}>{"Estetik arka plan"}</Link>{" sayfasında Pamuk şeker veya Şeftali rüyası stilini seçin."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"HD pembe arka plan görselleri ve tasarımları"}>
        <p className={p}>
          {"Tüm pembe arka planlar her boyutta net, kayıpsız PNG olarak iner: 1080p HD, 2K, 4K, Telefon veya hikâyeler, bannerlar ve slaytlar için 8192 × 8192’ye kadar özel boyut. Herhangi bir tasarım uygulamasında kendi yazınızı veya şekillerinizi ekleyin."}</p>
      </Section>
    </div>
  )
}
