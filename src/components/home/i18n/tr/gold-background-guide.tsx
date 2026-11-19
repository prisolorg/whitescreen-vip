import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Gold Background (tr), translated from the English GoldBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GoldBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Altın arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı altınla doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın (çıkmak için Esc)"],
            ["Bir altın türü seçmek", "Stil menüsünden Parlak altın, Rose gold veya Beyaz altın gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Bir web sayfasına altın arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Düz altın rengi hardal gibi görünür; bu yüzden buradaki her altın arka plan, gölgeden parlak bir ışıltıya ve geri giden çapraz bir gradyandır. Bu ışık değişimi ona metalik bir görünüm verir. Önizleme, indirme ve CSS seçtiğiniz stili izler; ücretsiz ve filigransız."}</p>
      </Section>
      <Section wide id="golden-heading" title={"Altın arka plan mı, altın rengi arka plan mı?"}>
        <p className={p}>
          {"İkisi aynı şeydir: “altın” ve “altın rengi”, metalin sıcak ve parlak rengini anlatır. Bu sayfadaki her stil davetiyeler, sertifikalar, parti slaytları ve etkinlik ekranları için altın arka plan olarak kullanılabilir. Üzerinde en iyi koyu kahverengi veya siyah yazı okunur."}</p>
      </Section>
      <Section wide id="hd-heading" title={"HD ve 4K PNG altın arka plan"}>
        <p className={p}>
          {"Her altın arka plan 1080p HD, 2K, 4K, Telefon (1080 × 2400) veya 8192 × 8192’ye kadar özel boyutta iner. PNG kayıpsızdır, bu yüzden altın arka planı bir banner veya baskı için büyüttüğünüzde pürüzsüz kalır."}</p>
      </Section>
      <Section wide id="styles-heading" title={"Altın arka plan stilleri: açık, koyu ve rose gold"}>
        <Table
          caption={"Stil menüsündeki altın stilleri"}
          head={["Stil", "Görünüm", "En uygun"]}
          rows={[
            ["Klasik altın (varsayılan)", "Soluk ışıltılı derin altın", "Çoğu tasarım"],
            ["Parlak altın", "En parlak sarı altın", "Parti ve ödül ekranları"],
            ["Şampanya altını", "Açık, yumuşak altın", "Düğünler, şık kartlar"],
            ["Antik altın", "Koyu altın, kahverengi kenarlar", "Vintage ve resmî görünümler"],
            ["Rose gold", "Pembe tonlu altın", "Güzellik, moda, doğum günleri"],
            ["Beyaz altın", "Soluk, gümüşe yakın altın", "Sade, modern tasarımlar"],
          ]}
        />
      </Section>
      <Section wide id="design-heading" title={"Altın arka planla şık tasarım fikirleri"}>
        <ul className={ul}>
          <li>{"Şık bir davetiye veya sertifika için Şampanya altını üzerine koyu yazı koyun."}</li>
          <li>{"Beyaz bir logonun arkasında Antik altın kullanın; beyaz, daha koyu köşelerde iyi okunur."}</li>
          <li>
            {"Metal yerine düz ve canlı bir renk için "}<Link href="/backgrounds/yellow-background" className={link}>{"Sarı arka plan"}</Link>{' '}
            {"veya daha yumuşak "}<Link href="/backgrounds/beige-background" className={link}>{"Bej arka plan"}</Link>{" sayfasını deneyin."}</li>
        </ul>
      </Section>
    </div>
  )
}
