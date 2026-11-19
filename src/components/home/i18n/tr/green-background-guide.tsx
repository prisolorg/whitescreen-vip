import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Background (tr), translated from the English GreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Yeşil arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı yeşille doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın (çıkmak için Esc)"],
            ["Bir yeşil tonu seçmek", "Ton menüsünden Zümrüt, Açık yeşil veya Koyu yeşil gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın, ardından bir boyut seçin"],
            ["Bir web sayfasına yeşil arka plan vermek", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Önizleme, indirme ve CSS seçtiğiniz tonu kullanır. Her PNG tek renkli düz bir yeşil arka plandır; filigran veya kayıt yoktur. Bu dekoratif, dinlendirici bir yeşildir; bir video arka planını silmek için bunun yerine"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Yeşil ekran arka planı"}</Link> {" aracını kullanın."}</p>
      </Section>
      <Section wide id="images-heading" title={"HD yeşil arka plan: yüksek çözünürlüklü PNG indirin"}>
        <p className={p}>{"Ücretsiz HD yeşil arka plan görselini şu boyutlardan birinde indirin:"}</p>
        <ul className={ul}>
          <li>{"Slaytlar, videolar ve fotoğraf düzenleme için 1080p HD (1920 × 1080) ve 2K (2560 × 1440)."}</li>
          <li>{"Baskılar veya TV’ler için yüksek çözünürlüklü bir yeşil arka plan gerektiğinde 4K (3840 × 2160)."}</li>
          <li>{"Yeşil telefon duvar kâğıdı veya hikâye arka planı için Telefon (1080 × 2400)."}</li>
          <li>{"Bannerlar, basılı afişler ve küçük resimler için 8192 × 8192’ye kadar özel boyut."}</li>
        </ul>
        <p className={p}>{"Her dosya kayıpsız PNG’dir; üzerinde çalışırken yeşil net ve eşit kalır."}</p>
      </Section>
      <Section wide id="design-heading" title={"Yeşil arka plan tasarım fikirleri: havalı ve şık görünümler"}>
        <ul className={ul}>
          <li>{"Şık: Avcı yeşili veya Koyu yeşil seçin ve davetiyeler ile sertifikalar için beyaz veya altın yazı ekleyin."}</li>
          <li>{"Taze ve doğal: çevre, sağlık veya bahçe afişleri için Zümrüt veya Çimen yeşili seçin."}</li>
          <li>
            {"Havalı gradyan yeşil arka plan:"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Gradyan arka plan"}</Link>{" sayfasında, koyu petrol mavisini yumuşak yeşile karıştıran Orman stilini seçin."}</li>
          <li>
            {"Başka yumuşak renklerle karışık yeşil:"}{' '}
            <Link href="/backgrounds/pastel-background" className={link}>{"Pastel arka plan"}</Link> {"sayfasındaki Nane karışımı stili naneyi, lavantayı ve şeftaliyi harmanlar."}</li>
        </ul>
      </Section>
      <Section wide id="shades-heading" title={"Açık yeşil arka plan ve diğer yeşil arka plan tonları"}>
        <Table
          caption={"Ton menüsündeki yeşil tonları"}
          head={["Ton", "Hex", "Görünüm"]}
          rows={[
            ["Yeşil (varsayılan)", '#16A34A', "Taze yaprak yeşili"],
            ["Açık yeşil", "#90EE90", "Yumuşak açık yeşil arka plan"],
            ["Fıstık yeşili", '#93C572', "Sakin fıstık yeşili"],
            ["Misket limonu yeşili / Çimen yeşili", "#32CD32 / #4CBB17", "Parlak ve neşeli"],
            ["Zümrüt / Nane", "#50C878 / #3EB489", "Taze, hafif mavimsi yeşil"],
            ["Orman yeşili / Avcı yeşili / Koyu yeşil", '#228B22 / #355E3B / #006400', "Derin ve sakin"],
            ["Zeytin", '#808000', "Topraksı sarı-yeşil"],
          ]}
        />
        <p className={p}>
          {"Açık yeşil bir arka plan için Açık yeşil, fıstık yeşili bir arka plan için Fıstık yeşili seçin. İkisinde de koyu yazı kullanın. Daha koyu bir görünüm için beyaz yazıyla Koyu yeşil veya Avcı yeşili seçin."}</p>
      </Section>
      <Section wide id="white-heading" title={"Beyazlı yeşil arka plan: yeşil ve beyaz görünümler"}>
        <p className={p}>
          {"Bu sayfa tek bir düz yeşil oluşturur. Yeşil ve beyaz bir arka plan için yeşil bir PNG indirin ve düzenleyicinizde beyaz yazı, beyaz çerçeve veya beyaz şekiller ekleyin ya da CSS kopyala’ya basıp web sayfanıza beyaz yazı koyun. Çoğunlukla beyaz, biraz yeşil dokunuşlu bir görünüm için Açık yeşil seçin ya da"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Beyaz arka plan"}</Link> {"ile başlayıp üzerine yeşil ekleyin."}</p>
      </Section>
    </div>
  )
}
