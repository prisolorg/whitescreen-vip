import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Dark Background (tr), translated from the English DarkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function DarkBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Koyu arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı koyu bir renkle doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın (çıkmak için Esc)"],
            ["Ne kadar koyu olacağını seçmek", "Ton menüsünden Antrasit, Çelik grisi veya Kara kehribar gibi bir ton seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Bir web sayfasına koyu arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Her koyu arka plan tek, düz ve sade bir renktir. Önizleme, indirme ve CSS seçtiğiniz tonu izler; her koyu arka plan ücretsiz ve filigransız bir PNG’dir. Geceleri ikinci bir ekranı karartır, masaüstünü sakin tutar ve açık renkli yazıyla fotoğrafları öne çıkarır."}</p>
      </Section>
      <Section wide id="design-heading" title={"Şık koyu arka plan tasarımları"}>
        <ul className={ul}>
          <li>{"Siyah arka plan tasarımı için düz koyu bir tonla başlayın ve tek bir parlak öğe ekleyin: beyaz veya altın yazı, bir logo ya da ince bir renk çizgisi."}</li>
          <li>{"Antrasit ve Çelik grisi hafif mavi tonludur; camgöbeği, petrol mavisi veya beyazın yanında modern görünür."}</li>
          <li>
            {"Koyu bir zemin üzerinde ışıltı için "}<Link href="/backgrounds/neon-background" className={link}>{"Neon arka plan"}</Link> {"siyahı camgöbeği, pembe, mor veya misket limonu yeşiliyle aydınlatır."}</li>
        </ul>
      </Section>
      <Section wide id="black-heading" title={"Koyu arka plan mı, siyah arka plan mı?"}>
        <p className={p}>
          {"Buradaki koyu arka plan saf siyah değil, #121212 ile #36454F arasında çok koyu bir gridir. Gri; gölgeleri, kenarları ve koyu fotoğrafları görünür tutar ve beyaz yazı daha az göz alır. OLED piksellerinin tamamen kapandığı gerçek siyah #000000 için"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Siyah arka plan"}</Link>{" sayfasını kullanın."}</p>
      </Section>
      <Section wide id="hd-heading" title={"HD ve 4K PNG koyu arka plan"}>
        <p className={p}>
          {"PNG indir 1080p HD, 2K, 4K, Telefon (1080 × 2400) veya 8192 × 8192’ye kadar özel boyut sunar. Dosya kayıpsızdır; koyu arka plan PNG’si, sıkıştırılmış koyu görsellerde sık görülen lekeli bloklar olmadan temiz kalır."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Koyu arka plan renkleri ve karanlık tema grileri"}>
        <Table
          caption={"Ton menüsündeki koyu tonlar"}
          head={["Ton", "Hex", "Görünüm"]}
          rows={[
            ["Karanlık mod grisi (varsayılan)", '#121212', "Birçok uygulamanın kullandığı karanlık tema grisi"],
            ["Gece siyahı / Kuru üzüm siyahı", '#1B1B1B / #242124', "Neredeyse siyah, yumuşak"],
            ["Kara kehribar / Oniks", '#343434 / #353839', "Derin nötr gri"],
            ["Çelik grisi / Antrasit", '#2A3439 / #36454F', "Serin mavi tonlu koyu gri"],
            ["Koyu arduvaz grisi", '#2F4F4F', "Koyu yeşilimsi gri"],
          ]}
        />
      </Section>
      <Section wide id="uses-heading" title={"Fotoğraf düzenleme, hikâyeler ve küçük resimler için koyu arka plan"}>
        <ul className={ul}>
          <li>{"Fotoğraf düzenleme: dekupe edilmiş bir ürünün veya portrenin arkasındaki koyu arka plan, renkleri ve kenarları değerlendirmeyi kolaylaştırır."}</li>
          <li>{"Instagram hikâyesi veya telefon duvar kâğıdı: Telefon boyutunu (1080 × 2400) indirin."}</li>
          <li>{"Küçük resimler, bannerlar ve slaytlar: 1080p veya 4K indirin ve üzerine açık renkli, kalın yazı ekleyin."}</li>
        </ul>
      </Section>
    </div>
  )
}
