import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pastel Background (tr), translated from the English PastelBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PastelBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Pastel arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı pastelle doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın (çıkmak için Esc)"],
            ["Bir pastel karışım seçmek", "Stil menüsünden Bebek mavisi karışımı veya Pembe gökyüzü gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın: 1080p, 2K, 4K, Telefon (1080 × 2400) veya özel boyut"],
            ["Bir web sayfasına pastel arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Her pastel arka plan, üç açık rengin yumuşak çapraz karışımıdır. Önizleme, indirme ve CSS seçtiğiniz stili izler; her PNG ücretsiz, kayıpsız ve filigransızdır. Üzerinde koyu gri veya lacivert yazı iyi okunur, bu yüzden pastel arka plan ajandalar, davetiyeler, slaytlar ve duvar kâğıtları için kolayca kullanılır."}</p>
      </Section>
      <Section wide id="colors-heading" title={"Pastel arka plan renkleri ve karışımları"}>
        <Table
          caption={"Stil menüsündeki pastel stilleri"}
          head={["Stil", "Pastel renkler", "Hava"]}
          rows={[
            ["Nane karışımı (varsayılan)", "Nane, lavanta, şeftali", "Ferah ve dengeli"],
            ["Bebek mavisi karışımı", "Bebek mavisi, leylak, allık pembesi", "Sakin ve havadar"],
            ["Limon nane", "Limon, nane, soluk mavi", "Aydınlık ve güneşli"],
            ["Şeftali leylak", "Şeftali, leylak, deniz yeşili", "Sıcak ve narin"],
            ["Pembe gökyüzü", "Pastel pembe, krem, toz mavisi", "Yumuşak ve tatlı"],
          ]}
        />
        <p className={p}>
          {"Pastel renkler bolca beyazla karıştırılmış tonlardır: açık ama az doygun. Aşağıdaki her pastel arka plan üç tanesini tek bir pastel renkli fonda birleştirir. Daha fazla pembe içeren renkli bir pastel arka plan için"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Estetik arka plan"}</Link>{" sayfasında Pamuk şeker veya Şeftali rüyası stilini deneyin."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Tek renkli düz pastel arka plan"}>
        <p className={p}>{"Karışımsız düz bir pastel arka plan mı istiyorsunuz? Bu tekli tonlar düz renk sayfalarında bulunur:"}</p>
        <ul className={ul}>
          <li>
            {"Pastel pembe veya Bebek pembesi: "}<Link href="/backgrounds/pink-background" className={link}>{"Pembe arka plan"}</Link>
          </li>
          <li>
            {"Pastel sarı veya Açık sarı: "}<Link href="/backgrounds/yellow-background" className={link}>{"Sarı arka plan"}</Link>
          </li>
          <li>
            {"Lavanta veya Leylak: "}<Link href="/backgrounds/purple-background" className={link}>{"Mor arka plan"}</Link>
          </li>
          <li>
            {"Bebek mavisi veya Açık gök mavisi: "}<Link href="/backgrounds/blue-background" className={link}>{"Mavi arka plan"}</Link>
          </li>
        </ul>
      </Section>
    </div>
  )
}
