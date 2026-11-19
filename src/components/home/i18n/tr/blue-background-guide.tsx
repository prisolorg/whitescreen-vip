import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Blue Background (tr), translated from the English BlueBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlueBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Mavi arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı maviyle doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın"],
            ["Bir mavi tonu seçmek", "Ton menüsünden Lacivert, Kraliyet mavisi veya Açık gök mavisi gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Bir web sayfasına mavi arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Önizleme, indirme ve CSS seçtiğiniz tonu kullanır. Her PNG tek renkli düz bir mavi arka plandır; filigran veya kayıt yoktur."}</p>
      </Section>
      <Section wide id="images-heading" title={"Mavi arka plan görselleri: HD, 4K ve telefon boyutu"}>
        <p className={p}>{"Mavi arka plan görselini şu boyutlardan birinde kaydedin:"}</p>
        <ul className={ul}>
          <li>{"Slaytlar, videolar ve çoğu monitör için 1080p HD (1920 × 1080) ve 2K (2560 × 1440)."}</li>
          <li>{"TV’ler, video düzenleme ve yüksek çözünürlüklü baskılar için 4K (3840 × 2160)."}</li>
          <li>{"Kilit ekranında veya ana ekranda mavi arka plan için Telefon (1080 × 2400)."}</li>
          <li>{"Gönderiler, bannerlar veya fotoğraf düzenlemede fon için 8192 × 8192’ye kadar özel boyut."}</li>
        </ul>
      </Section>
      <Section wide id="design-heading" title={"Mavi arka plan tasarımları: tonlar ve gradyanlar"}>
        <Table
          caption={"Ton menüsündeki mavi tonları"}
          head={["Ton", "Hex", "Görünüm"]}
          rows={[
            ["Mavi (varsayılan)", "#0066FF", "Canlı ve net"],
            ["Saf mavi", "#0000FF", "Bir ekranın gösterdiği en doygun mavi"],
            ["Kraliyet mavisi", '#4169E1', "Zengin ve sıcak"],
            ["Lacivert", '#000080', "Koyu ve profesyonel"],
            ["Açık gök mavisi", "#87CEEB", "Açık ve dinlendirici"],
          ]}
        />
        <p className={p}>
          {"Birden fazla renkli mavi arka planlar mı istiyorsunuz?"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Gradyan arka plan"}</Link>{" sayfasında Okyanus veya Gece stilini seçin."}</p>
      </Section>
    </div>
  )
}
