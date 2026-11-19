import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Office Background for Zoom (tr), translated from the English VirtualOfficeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function VirtualOfficeBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Zoom için ofis arka planı: indirin ve ekleyin"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Stil menüsünden Arduvaz, Sıcak ahşap veya Lacivert stüdyo gibi bir renk seçin."}</li>
          <li>{"PNG indir’e basın ve 1080p seçin. Bu, bir web kamerası görüntüsünün 16:9 biçimine uyar."}</li>
          <li>{"Video uygulamanızda arka plan ayarlarını açın, bir görsel ekleyin ve PNG’yi seçin."}</li>
        </ol>
        <p className={p}>
          {"Zoom için bu ofis arka planı bir oda fotoğrafı değil, sade bir stüdyo dekorudur: başınızın arkasında kenarlara doğru koyulaşan yumuşak bir ışık hâlesi. Kitaplık, bitki veya pencere olmadığından sanal arka planın saçınızın ve omuzlarınızın çevresinde kesecek bir şeyi yoktur; görüşmede temiz görünür."}</p>
      </Section>
      <Section wide id="virtual-heading" title={"Zoom, Teams ve Meet için sanal ofis arka planı"}>
        <p className={p}>
          {"Aynı PNG, Teams ve Google Meet dahil kendi görselinizi yüklemenize izin veren her uygulamada sanal ofis arka planı olarak çalışır. En temiz kenarlar için yüzünüzde ışık olacak şekilde düz bir duvarın önünde oturun; arkanızdaki bir"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Yeşil ekran arka planı"}</Link> {"en keskin kesimi sağlar."}</p>
      </Section>
      <Section wide id="professional-heading" title={"Zoom toplantıları için profesyonel ofis arka planı"}>
        <Table
          caption={"Stil menüsündeki stiller"}
          head={["Stil", "Görünüm", "En uygun"]}
          rows={[
            ["Arduvaz (varsayılan)", "Antrasit gri, yumuşak merkez", "Resmî toplantılar, mülakatlar"],
            ["Yumuşak gri", "Açık gri", "Aydınlık, samimi görüşmeler"],
            ["Sıcak ahşap", "Ahşap kaplı bir oda gibi sıcak kahverengi", "Müşteri görüşmeleri, sıcak ofis"],
            ["Lacivert stüdyo", "Derin mavi", "Kurumsal ve finans toplantıları"],
            ["Orman yeşili", "Sakin yeşil", "Sakin ekip görüşmeleri"],
            ["Erik", "Sakin mor", "Yaratıcı işler"],
          ]}
        />
        <ul className={ul}>
          <li>{"İş mülakatı veya resmî bir arka plan için Arduvaz veya Lacivert stüdyo en ciddi görünenlerdir."}</li>
          <li>{"Arka plandan farklı bir renk giyin ki çevrenizdeki kenar keskin kalsın."}</li>
        </ul>
      </Section>
      <Section wide id="home-heading" title={"Zoom için ev ofisi arka planı"}>
        <p className={p}>
          {"Evden mi çalışıyorsunuz? Zoom için bu ofis arka planı arkanızdaki çamaşırları, mutfağı ve koridoru gizler. Gerçekçiliği en çok ışık belirler: önünüze bir lamba veya pencere alın ya da yüzünüzü aydınlatmak için ikinci bir ekranda"}{' '}
          <Link href="/zoom-lighting" className={link}>{"Görüntülü Görüşme Işığı"}</Link> {" aracını kullanın."}</p>
      </Section>
      <Section wide id="free-heading" title={"Zoom için ücretsiz HD ofis arka planı"}>
        <p className={p}>
          {"Her stil kayıt veya filigran olmadan ücretsiz, kayıpsız PNG olarak iner: 1080p HD, 2K, 4K veya 8192 × 8192’ye kadar özel boyut. Aynı ofis dekorunu bir web sayfasında kullanmak için CSS kopyala’ya basın."}</p>
      </Section>
    </div>
  )
}
