import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * White Background (tr), translated from the English WhiteBackgroundGuide: same sections, ids, tables and links.
 * Target keyword: beyaz arka plan. Button and menu names match the tr interface.
 */
export function WhiteBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Beyaz Arka Plan: Tam Ekran Göster veya İndir"}>
        <p className={p}>{"Bu sayfa sade bir beyaz arka planı iki şekilde sunar: ekranında canlı olarak ya da görsel dosyası olarak. İkisi de üzerinde hiçbir şey olmayan saf #FFFFFF."}</p>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğin", "Yapman gereken"]}
          rows={[["Ekranı beyazla doldurmak", "Tam Ekran’a bas, önizlemeye iki kez dokun ya da F’ye bas"], ["Bir beyaz tonu seçmek", "Ton menüsünden birini seç, örneğin Fildişi veya Krem (varsayılan Saf Beyaz)"], ["Tam ekrandan çıkmak", "Esc’ye ya da köşedeki X’e bas"], ["Görsel dosyası olarak kaydetmek", "PNG indir’e bas, sonra bir boyut seç"], ["Beyazı bir web sayfasında veya uygulamada kullanmak", "background: #FFFFFF; kodunu kopyalamak için CSS kopyala’ya bas"]]}
        />
        <p className={p}>{"Kurulum yok, kayıt yok. Sayfayı yer imlerine ekle; beyaz arka plan her telefonda, tablette, dizüstünde veya TV tarayıcısında tek dokunuş uzağında olsun."}</p>
      </Section>

      <Section wide id="screen-heading" title={"Beyaz Arka Plan mı Beyaz Ekran mı: Hangisine İhtiyacın Var?"}>
        <p className={p}>{"İkisi de aynı saf beyazı gösterir. Fark kontrollerde:"}</p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Bu sayfa:"}</strong> {"tam ekran görünüm, PNG indirme ve CSS kodu; görseller, duvar kâğıtları ve tasarımlar için."}
          </li>
          <li>
            <strong className="text-foreground"><Link href="/" className={link}>{"Beyaz ekran"}</Link>:</strong> {"parlaklık, sıcaklık ve ekranı açık tutma seçenekli beyaz ekran; ışık, kopya çizim ve ekran kontrolü için."}
          </li>
        </ul>
        <p className={p}>{"Beyaz bir görseli kaydetmek değil göstermek mi istiyorsun? Ekranını açık tutan beyaz ekranı kullan."}</p>
      </Section>

      <Section wide id="pure-heading" title={"Tamamen Beyaz Arka Plan: Saf, Parlak #FFFFFF"}>
        <p className={p}>{"Tamamen beyaz bir arka plan, tam ekrana geçtiğinde tarayıcı çubukları olmadan her pikseli kenardan kenara kaplar. Renk saf beyazdır, bir ekranın gösterebileceği en parlak değer:"}</p>
        <Table
          caption={"Saf beyazın renk kodları"}
          head={["Biçim", "Değer"]}
          rows={[
            ['HEX', '#FFFFFF'],
            ['RGB', 'rgb(255, 255, 255)'],
            ['HSL', 'hsl(0, 0%, 100%)'],
          ]}
        />
        <p className={p}>{"Saf beyaz arka planın en parlak görünmesi için:"}</p>
        <ul className={ul}>
          <li>{"Ekran parlaklığını en yükseğe getir."}</li>
          <li>{"Beyazı sarıya çeviren gece modunu ve mavi ışık filtrelerini kapat."}</li>
          <li>{"Hiçbir menü veya sekme beyaz arka planı bölmesin diye tam ekrana geç."}</li>
        </ul>
      </Section>

      <Section wide id="images-heading" title={"Beyaz Arka Plan Görselleri: HD, 4K ve Telefon Boyutları"}>
        <p className={p}>{"Her indirme kayıpsız bir PNG’dir; beyaz arka plan görselinde sıkıştırma gürültüsü veya grimsi kenar olmaz."}</p>
        <Table
          caption={"Görsel boyutları"}
          head={["Boyut", "Piksel", "Uygun olduğu yer"]}
          rows={[["1080p HD", "1920 × 1080", "Sunumlar, videolar ve çoğu monitör"], ["2K", "2560 × 1440", "Dizüstü bilgisayarlar ve oyun monitörleri"], ["4K", "3840 × 2160", "4K TV’ler, monitörler ve video düzenleme"], ["Telefon", "1080 × 2400", "Kilit veya ana ekran için beyaz duvar kâğıdı"], ["Özel boyut", "8192 × 8192’ye kadar", "Kare gönderiler, hikâyeler veya herhangi bir tam boyut"]]}
        />
      </Section>
    </div>
  )
}
