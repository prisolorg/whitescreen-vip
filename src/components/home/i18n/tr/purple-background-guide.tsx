import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Purple Background (tr), translated from the English PurpleBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PurpleBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Mor arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı morla doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın (çıkmak için Esc)"],
            ["Bir mor tonu seçmek", "Ton menüsünden Menekşe, Kraliyet moru veya Lavanta gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Bir web sayfasına mor arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Önizleme, indirme ve CSS seçtiğiniz tonu izler. Her PNG tek renkli düz bir mor arka plandır; filigran veya kayıt yoktur. Beyaz yazı koyu tonlarda iyi okunur; Leylak, Eflatun veya Lavanta üzerinde koyu yazı kullanın."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Mor arka plan tonları: canlı, açık ve koyu"}>
        <Table
          caption={"Ton menüsündeki mor tonları"}
          head={["Ton", "Hex", "Görünüm"]}
          rows={[
            ["Mor (varsayılan)", "#7C3AED", "Zengin ve parlak"],
            ["Menekşe", "#8F00FF", "Işıltılı, en canlı mor"],
            ["Kraliyet moru", '#7851A9', "Sade ve klasik"],
            ["Çivit", '#4B0082', "Çok koyu, maviye yakın"],
            ["Erik / Patlıcan", '#8E4585 / #614051', "Koyu ve sıcak"],
            ["Leylak / Eflatun / Lavanta", "#C8A2C8 / #E0B0FF / #E6E6FA", "Açık ve yumuşak"],
          ]}
        />
        <p className={p}>
          {"Canlı bir mor arka plan mı istiyorsunuz? Menekşe’yi seçin. Koyu mor bir arka plan için Çivit veya Patlıcan, açık bir arka plan için Lavanta seçin."}</p>
      </Section>
      <Section wide id="design-heading" title={"Şık mor arka plan tasarımları"}>
        <ul className={ul}>
          <li>{"Tek renkli şık bir mor arka plan için Çivit veya Menekşe seçin ve üzerine açık renk yazı veya şekiller ekleyin."}</li>
          <li>
            {"Pembeye geçiş yapan bir mor için"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Gradyan arka plan"}</Link>{" sayfasında Mor pus stilini seçin."}</li>
          <li>
            {"Siyah üzerinde parlayan çizgiler için"}{' '}
            <Link href="/backgrounds/neon-background" className={link}>{"Neon arka plan"}</Link>{" sayfasında Mavi ve mor seçin."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Ücretsiz HD mor arka plan görselleri"}>
        <p className={p}>
          {"Her mor arka plan ücretsiz, kayıpsız PNG olarak iner: 1080p HD, 2K, 4K, duvar kâğıtları ve hikâyeler için Telefon (1080 × 2400) ya da küçük resimler ve bannerlar için 8192 × 8192’ye kadar özel boyut. Görsel yerine mor ışık mı lazım?"}{' '}
          <Link href="/purple-screen" className={link}>{"Mor Ekran"}</Link>{" aracını kullanın."}</p>
      </Section>
    </div>
  )
}
