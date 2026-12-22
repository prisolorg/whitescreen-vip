import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sahte Windows 10 Güncellemesi (Türkçe). Bu sayfa genel "sahte Windows güncelleme ekranı" aramalarını da karşılar.
 * Sıra: nasıl çalışır → şaka kurulumu → diğer sistemler → gerçek güncelleme takıldıysa.
 * Düğme adları aracın Türkçe arayüzüyle aynıdır.
 */
export function FakeWindowsUpdateGuideTr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Sahte Windows Güncellemesi: Beş Sürüm">
        <p className={p}>
          Görünümü ayarlar kartındaki Windows sürümü bölümünden seçin. Her biri kendi döneminin gerçek güncelleme ekranını taklit eder; hiçbir şey indirilmez veya yüklenmez.
        </p>
        <ul className={ul}>
          <li>Windows 11: dönen beyaz halka, &quot;Güncellemeler üzerinde çalışılıyor&quot; ve altında yüzde.</li>
          <li>Windows 10: dönen altı nokta ve &quot;Bilgisayarınızı kapatmayın. Bu biraz zaman alabilir.&quot;</li>
          <li>Windows 7: mavi arka plan, &quot;Windows güncelleştirmeleri yapılandırılıyor&quot; ve &quot;Bilgisayarınızı kapatmayın.&quot;</li>
          <li>XP: bloklu ilerleme çubuğu ve kurulum mesajlarıyla mavi kurulum ekranı.</li>
          <li>XP açılışı: siyah üzerinde logo ve kayan üç mavi blok. Yüzde yoktur, bu yüzden Duraklat yalnızca blokları durdurur.</li>
        </ul>
      </Section>

      <Section wide id="prank-heading" title="Sahte Windows Güncellemesi Şakası: Nasıl Kurulur?">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Bilgisayara uyan Windows sürümünü seçin.</li>
          <li>Güncelleme süresini ve başlangıç yüzdesini ayarlayın; örneğin %10’dan 60 dk ya da hızlı bir bitiş için %80’den 10 dk.</li>
          <li>Tam ekran’a tıklayın veya F’ye basın. Fare durunca imleç gizlenir.</li>
          <li>Uzaklaşın ve yüzdenin yükselmesini izleyin. Sürpriz için BSOD şakasını başlat’a tıklayın.</li>
          <li>Şakayı açıklamak için Esc’ye basın. Bilgisayarda hiçbir şey değişmez.</li>
        </ol>
        <Table
          caption="Sahte güncelleme ayarları"
          head={['Ayar', 'Ne yapar']}
          rows={[
            ['Windows sürümü', '11, 10, 7, XP kurulumu veya XP açılışı'],
            ['Güncelleme süresi', '%0’dan %100’e 5 ila 120 dakika; varsayılan 30'],
            ['Başlangıç', 'İlk gösterilen yüzde, %0 ila %90; varsayılan %10'],
            ['Duraklat / Devam et', 'Yüzdeyi dondurur, güncelleme takılmış görünür'],
            ['Yeniden başlat', 'Başlangıç değerinizden yeniden başlar'],
            ['BSOD şakasını başlat', 'Güncellemeyi mavi ekranla değiştirir; Güncellemeyi geri getir ile geri döner'],
          ]}
        />
        <p className={p}>%100’e ulaşınca ekran üç saniye bekler ve yeniden başlar, yani güncelleme hiç bitmez.</p>
        <p className={p}>
          Yalnızca çökme ekranı mı istiyorsunuz? <Link href="/fake-blue-screen-of-death" className={link}>Sahte mavi ölüm ekranını</Link>{' '}
          kullanın ya da camı <Link href="/broken-screen" className={link}>kırık ekran efekti</Link> ile çatlatın.
        </p>
      </Section>

      <Section wide id="systems-heading" title="Sahte Windows Güncellemesi ve Diğer Sistemler">
        <Table
          caption="Her sistem için sahte güncelleme ekranları"
          head={['Sistem', 'Sahte güncelleme ekranı']}
          rows={[
            ['Windows 11, 10, 7, XP', 'Bu sayfa: Windows sürümü seçimi'],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Sahte Mac güncellemesi</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Sahte Chrome OS güncellemesi</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Sahte Ubuntu terminal güncellemesi</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Sahte Android güncellemesi</Link>],
          ]}
        />
      </Section>

      <Section wide id="real-heading" title="Sahte Windows Güncellemesi mi, Takılan Gerçek Bir Güncelleme mi?">
        <p className={p}>
          Gerçek bir Windows güncelleme ekranı veya Windows yükleme ekranı takılmış gibi görünüyorsa bu sayfa onu düzeltemez, ama şu
          adımlar genellikle işe yarar:
        </p>
        <ul className={ul}>
          <li>Zaman tanıyın. Büyük güncellemeler uzun süre aynı yüzdede kalabilir.</li>
          <li>Disk etkinliğini izleyin. Yanıp sönen bir disk ışığı hâlâ çalıştığı anlamına gelir.</li>
          <li>Yalnızca son çare olarak, yeniden başlatmak için güç düğmesini basılı tutun. Windows başarısız bir güncellemeyi genellikle kendiliğinden geri alır.</li>
        </ul>
      </Section>
    </div>
  )
}
