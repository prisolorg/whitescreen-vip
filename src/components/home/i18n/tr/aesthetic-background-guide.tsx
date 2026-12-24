import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Aesthetic Background (tr), translated from the English AestheticBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function AestheticBackgroundGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Estetik arka plan: tam ekran gösterin veya indirin"}>
        <Table
          caption={"Bu sayfa nasıl kullanılır"}
          head={["İstediğiniz", "Yapmanız gereken"]}
          rows={[
            ["Ekranı onunla doldurmak", "Tam Ekran’a basın, önizlemeye iki kez dokunun veya F tuşuna basın (çıkmak için Esc)"],
            ["Bir renk havası seçmek", "Stil menüsünden Lavanta pusu veya Adaçayı huzuru gibi birini seçin"],
            ["Görsel olarak kaydetmek", "PNG indir’e basın: 1080p, 2K, 4K, Telefon (1080 × 2400) veya özel boyut"],
            ["Bir web sayfasında kullanmak", "CSS kopyala’ya basın"],
          ]}
        />
        <p className={p}>
          {"Estetik arka plan; narin renkleri olan, kalabalık ayrıntı içermeyen yumuşak ve sakin bir görseldir, böylece üzerine koyduğunuz her şey öne çıkar. Buradakilerin her biri üç açık rengin pürüzsüz çapraz karışımıdır. Önizleme, indirme ve CSS seçtiğiniz stili izler; her estetik arka plan ücretsiz, kayıpsız ve filigransız bir PNG’dir."}</p>
      </Section>
      <Section wide id="design-heading" title={"Estetik arka plan tasarım fikirleri"}>
        <Table
          caption={"Stil menüsündeki stiller"}
          head={["Stil", "Renkler", "En uygun"]}
          rows={[
            ["Şeftali rüyası (varsayılan)", "Şeftali, pembe, cezayir menekşesi mavisi", "Telefon duvar kâğıtları, hikâyeler"],
            ["Lavanta pusu", "Lavanta, leylak, gök mavisi", "Hülyalı, sakin tasarımlar"],
            ["Pamuk şeker", "Pembe, allık pembesi, bebek mavisi", "Sevimli, eğlenceli gönderiler"],
            ["Pembe gün batımı", "Şeftali, soluk orkide, pembe", "Sıcak, romantik görünümler"],
            ["Adaçayı huzuru", "Adaçayı, yumuşak yeşil, nane", "Minimal, doğal tasarımlar"],
            ["Vintage gül", "Gül kurusu, allık pembesi, vizon", "Retro, sakin moodboardlar"],
          ]}
        />
        <ul className={ul}>
          <li>{"Estetik arka plan üzerinde koyu gri, lacivert veya koyu erik rengi yazı kullanın. Bu açık renklerde beyaz yazı zor okunur."}</li>
          <li>{"Kelimelerinizin çevresinde boşluk bırakın; estetik arka plan tasarımını göze hoş gösteren düz gradyandır."}</li>
          <li>
            {"Daha soluk renkler için "}<Link href="/backgrounds/pastel-background" className={link}>{"Pastel arka plan"}</Link>{" sayfasını, daha canlı renkler için "}<Link href="/backgrounds/gradient-background" className={link}>{"Gradyan arka plan"}</Link>{" sayfasını deneyin."}</li>
        </ul>
      </Section>
      <Section wide id="uses-heading" title={"Telefon, web sitesi veya portfolyo için estetik arka plan"}>
        <p className={p}>
          {"Dikey bir telefon ekranı için estetik arka planı Telefon boyutunda indirin. Bir web sitesi için CSS kopyala size gradyanı kod olarak verir. Portfolyo kapağı veya slayt için 1080p ya da 4K indirin ve PNG’yi yazınızın arkasına yerleştirin."}</p>
      </Section>
    </div>
  )
}
