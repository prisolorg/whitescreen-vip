import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Black Background (tr), translated from the English BlackBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlackBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Siyah arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı siyahla doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın"],
            ["Bir siyah tonu seçmek", "Ton menüsünden birini seçin (varsayılan Saf siyah)"],
            ["Tam ekrandan çıkmak", "Esc tuşuna veya köşedeki X’e basın"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından 1080p, 2K, 4K, Telefon veya özel boyut seçin"],
            ["Siyahı bir web sayfasında veya uygulamada kullanmak", "background: #000000; kodunu kopyalamak için CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Her indirme, gürültüsüz ve filigransız, düz siyah kayıpsız bir PNG’dir. Siyah ekranı saatlerce açık tutmak için, ekranınızın uyku moduna geçmesini engelleyebilen "}<Link href="/black-screen" className={link}>{"Siyah Ekran"}</Link>{" aracını kullanın."}</p>
        <p className={p}>{"Kurulacak bir şey yok, kayıt yok. Sayfayı yer imlerine ekleyin; siyah arka plan her cihazda bir dokunuş uzağınızda olsun."}</p>
      </Section>
      <Section wide id="pure-heading" title={"Tamamen siyah arka plan: kenardan kenara saf #000000"}>
        <p className={p}>
          {"Renk saf siyahtır, yani bir ekranın gösterebileceği en koyu değer. Tam ekranda saf siyah arka plan, çubuk veya sekme olmadan her pikseli kaplar."}</p>
        <Table
          caption={"Saf siyahın renk kodları"}
          head={["Biçim", "Değer"]}
          rows={[
            ["HEX", '#000000'],
            ["RGB", "rgb(0, 0, 0)"],
            ["HSL", "hsl(0, 0%, 0%)"],
          ]}
        />
        <p className={p}>{"Tamamen siyah bir arka planın ne kadar koyu görüneceği ekranınıza bağlıdır:"}</p>
        <ul className={ul}>
          <li><strong className="text-foreground">{"OLED ve AMOLED:"}</strong> {"tamamen siyah, çünkü pikseller kapanır."}</li>
          <li><strong className="text-foreground">{"LCD:"}</strong> {"karanlık bir odada çok koyu gri, çünkü arka ışık açık kalır."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Yumuşak siyah arka plan: göze daha rahat bir neredeyse siyah"}>
        <p className={p}>
          {"Gözlerinize daha yumuşak gelen bir siyah arka plan mı istiyorsunuz? Ton menüsünü açın ve Gece siyahı (#1B1B1B) veya Antrasit (#36454F) gibi neredeyse siyah bir ton seçin. Önizleme, indirme ve CSS seçtiğiniz tonu kullanır. Daha fazla yumuşak koyu ton için"}{' '}
          <Link href="/backgrounds/dark-background" className={link}>{"Koyu arka plan"}</Link>{" sayfasına bakın."}</p>
      </Section>
    </div>
  )
}
