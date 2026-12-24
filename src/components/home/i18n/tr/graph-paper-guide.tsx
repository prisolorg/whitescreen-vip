import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Graph Paper (tr), translated from the English GraphPaperGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GraphPaperGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Kareli kâğıt: ızgarayı tam ekran gösterin veya indirin"}>
        <p className={p}>
          {"Ücretsiz kareli kâğıt, milimetrik kâğıt veya grafik kâğıdı olarak da bilinir: her küçük karenin çevresinde ince çizgiler ve her 5 karede bir kalın çizgi, tıpkı bir matematik defteri gibi."}</p>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı ızgarayla doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın"],
            ["Izgaranın rengini değiştirmek", "Stil menüsünden Mavi, Yeşil, Gri, Pembe veya Koyu ızgara ya da Sarı bloknot seçin"],
            ["Kaydetmek veya yazdırmak", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Izgarayı bir web sayfasında kullanmak", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>{"Önizleme, indirme ve CSS seçtiğiniz stili kullanır. Kayıt yok, filigran yok."}</p>
      </Section>
      <Section wide id="print-heading" title={"Yazdırılabilir kareli kâğıt: Letter veya A4 kâğıda"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"PNG indir’e basın ve özel bir boyut girin: Letter için 2550 × 3300, A4 için 2480 × 3508."}</li>
          <li>{"Görseli açın ve Sayfaya sığdır seçeneğiyle yazdırın."}</li>
          <li>{"Nötr bir sayfa için Gri ızgara, klasik defter görünümü için Mavi ızgara seçin."}</li>
        </ol>
        <p className={p}>
          {"Kareli kâğıdın PDF indirmesi yoktur. PDF almak için yazdırma penceresinde yazıcı yerine PDF olarak kaydet’i seçin."}</p>
      </Section>
      <Section wide id="online-heading" title={"Online kareli kâğıt: çizin, kopyalayın veya arka plan yapın"}>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Çizim ve kopyalama:"}</strong> {"tam ekrana geçin, parlaklığı artırın ve ızgarayı takip ederek kopyalamak için tabletin üzerine ince bir kâğıt koyun ya da piksel sanatı ve el yazısı tasarımı planlayın."}</li>
          <li>
            <strong className="text-foreground">{"Görseller ve arka planlar:"}</strong> {"slaytlar ve videolar için 1080p veya 4K, duvar kâğıdı için Telefon boyutunda bir kareli kâğıt görseli kaydedin."}</li>
        </ul>
      </Section>
      <Section wide id="size-heading" title={"Kareli kâğıt kare boyutu: kareler ne kadar büyük?"}>
        <p className={p}>
          {"Izgara görsele göre ölçeklenir: kısa kenarda her zaman yaklaşık 54 küçük kare olur ve her 5 karede bir kalın çizgi bulunur. Letter veya A4’e basıldığında her küçük kare yaklaşık 4 mm olur; matematik ödevi için iyi bir boyut."}</p>
        <p className={p}>
          {"Çizgilerin sabit bir ölçüsü yoktur: tam 5 mm veya 1 cm kareli kâğıt için ölçüleri kesin bir şablon kullanın."}</p>
      </Section>
      <Section wide id="blank-heading" title={"Boş kareli kâğıt: sayısız bir ızgara"}>
        <p className={p}>
          {"Izgarada eksen, sayı veya etiket yoktur. Çizgi grafiği, sütun grafiği veya koordinat düzlemi için kendi eksenlerinizi çizin ya da not almak için boş bırakın. Çizgisiz düz bir sayfa için"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Beyaz arka plan"}</Link>{" sayfasını kullanın."}</p>
      </Section>
    </div>
  )
}
