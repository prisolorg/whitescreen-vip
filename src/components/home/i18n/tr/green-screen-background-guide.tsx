import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Screen Background (tr), translated from the English GreenScreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenScreenBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Yeşil ekran arka planı: gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Bir ekranı yeşil ekrana çevirmek", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın (çıkmak için Esc)"],
            ["Yeşili seçmek", "Ton menüsünden Dijital yeşil (#00FF00) veya Kroma yeşili (#00B140) seçin"],
            ["Video düzenleme için yeşil bir görsel", "PNG indir’e basın: 1080p, 2K, 4K, Telefon (1080 × 2400) veya özel boyut"],
            ["Yeşil bir web sayfası veya katman", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Yeşil ekran arka planı, yeşil fon veya chroma key arka planı olarak da bilinir; video yazılımlarının algılayıp değiştirebildiği düz bir yeşildir. Dijital yeşil en parlak olandır ve ekranda ve düzenlemede en iyi sonucu verir; Kroma yeşili stüdyo kumaşlarının ve boyalarının daha koyu yeşilidir. İndirilen dosya, tam yeşil renkte ücretsiz, kayıpsız ve filigransız bir PNG’dir."}</p>
      </Section>
      <Section wide id="backgrounds-heading" title={"Yeşil ekranla arkanıza koyabileceğiniz arka planlar"}>
        <p className={p}>
          {"Yeşil ekran arka planını sildikten sonra yerine gösterecek bir görsele ihtiyacınız olur."}{' '}
          <Link href="/backgrounds" className={link}>{"Arka plan kitaplığı"}</Link> {"içindeki her görsel arkanıza koymak için ücretsiz PNG olarak iner:"}</p>
        <ul className={ul}>
          <li>
            {"Ofis yeşil ekran arka planı: "}<Link href="/backgrounds/virtual-office" className={link}>{"Zoom için ofis arka planı"}</Link>{"; arduvaz, sıcak ahşap veya lacivert."}</li>
          <li>
            {"Havalı yeşil ekran arka planları: "}<Link href="/backgrounds/neon-background" className={link}>{"Neon arka plan"}</Link> {"ışıltısı veya canlı bir gradyan."}</li>
          <li>{"Sade ve temiz: beyaz, bej veya koyu gri gibi herhangi bir düz renk."}</li>
        </ul>
        <p className={p}>
          {"Video veya yayın uygulamanızda yeşil ekran ya da chroma key seçeneğini açın, yeşili ve ardından görseli seçin."}{' '}
          <Link href="/glossary/chroma-key" className={link}>{"Chroma key"}</Link> {"silme işleminin nasıl çalıştığını anlatır."}</p>
      </Section>
      <Section wide id="backdrop-heading" title={"TV veya monitörü yeşil ekran arka planı olarak kullanmak"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Küçük bir ürünün ya da başınızın ve omuzlarınızın arkasına bir TV, monitör veya tablet yerleştirin."}</li>
          <li>{"Bu sayfayı onda açın ve yeşil ekran arka planını Dijital yeşil ile tam ekran gösterin."}</li>
          <li>{"Nesneyi önden aydınlatın ve ekrandan biraz uzaklaştırın ki yeşil ışık üzerine yansımasın."}</li>
          <li>{"Yeşil kıyafet ve aksesuarlardan kaçının; kaçınamıyorsanız yerine "}<Link href="/blue-screen" className={link}>{"Mavi Ekran"}</Link> {"aracını kullanın."}</li>
        </ol>
        <p className={p}>
          {"Ekran boyutunda bir yeşil ekran yakın çekimler, ürün fotoğrafları ve web kamerası kadrajı için yeterlidir; boydan bir çekim için yine büyük bir kumaşa veya duvara ihtiyacınız vardır."}</p>
      </Section>
    </div>
  )
}
