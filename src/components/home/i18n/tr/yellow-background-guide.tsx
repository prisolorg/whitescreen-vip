import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Yellow Background (tr), translated from the English YellowBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function YellowBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Sarı arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı sarıyla doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın"],
            ["Bir sarı tonu seçmek", "Ton menüsünden Limon, Altın veya Açık sarı gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Bir web sayfasına sarı arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Önizleme, indirme ve CSS seçtiğiniz tonu kullanır. Her PNG tek renkli düz bir sarı arka plandır; filigran veya kayıt yoktur."}</p>
      </Section>
      <Section wide id="images-heading" title={"HD sarı arka plan görselleri: 1080p, 4K ve telefon boyutu"}>
        <p className={p}>{"Sarı arka planları net ve eşit renkli kayıpsız PNG olarak kaydedin:"}</p>
        <ul className={ul}>
          <li>{"Slaytlar, küçük resimler ve videolar için 1080p HD (1920 × 1080) ve 2K (2560 × 1440)."}</li>
          <li>{"TV’ler ve video düzenleme için 4K (3840 × 2160)."}</li>
          <li>{"Kilit ekranı veya ana ekran duvar kâğıdı için Telefon (1080 × 2400)."}</li>
          <li>{"Bannerlar, gönderiler veya fotoğraf düzenleme fonu için 8192 × 8192’ye kadar özel boyut."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Açık sarı arka plan: yumuşak, soluk tonlar"}>
        <p className={p}>
          {"Açık sarı bir arka plan için Ton menüsünü açın ve en soluk olan Açık sarı (#FFFFE0) ya da yumuşak tereyağı tonu Pastel sarı (#FDFD96) seçin. İkisi de üzerine koyu yazı koyacak kadar yumuşaktır."}</p>
      </Section>
      <Section wide id="design-heading" title={"Sarı arka plan tasarımı: altın, canlı ve karışık"}>
        <Table
          caption={"Ton menüsündeki sarı tonları"}
          head={["Ton", "Hex", "Görünüm"]}
          rows={[
            ["Sarı (varsayılan)", "#FACC15", "Sıcak ve güneşli"],
            ["Saf sarı", "#FFFF00", "Bir ekranın gösterdiği en parlak sarı"],
            ["Limon", "#FFF700", "Taze ve ekşi"],
            ["Altın", "#FFD700", "Altın tonlu ve zengin"],
            ["Kehribar", "#FFBF00", "Daha derin, turuncuya yakın"],
          ]}
        />
        <p className={p}>
          {"Beyaz veya başka yumuşak renklerle karışmış bir sarı arka plan mı istiyorsunuz?"}{' '}
          <Link href="/backgrounds/pastel-background" className={link}>{"Pastel arka plan"}</Link>{" sayfasında Limon nane stilini seçin."}</p>
      </Section>
    </div>
  )
}
