import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pink Background (id), translated from the English PinkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PinkBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang merah muda: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan merah muda", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F"],
            ["Memilih nuansa merah muda", "Pilih salah satu di menu Nuansa, seperti Pink terang, Pink bayi, atau Pink pastel"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memberi halaman web latar belakang merah muda", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Pratinjau, unduhan, dan CSS memakai nuansa yang Anda pilih. Setiap PNG adalah latar belakang merah muda polos satu warna, tanpa watermark atau pendaftaran."}</p>
      </Section>
      <Section wide id="wallpaper-heading" title={"Latar belakang merah muda sebagai wallpaper ponsel dan komputer"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Pilih nuansa Anda di menu Nuansa."}</li>
          <li>{"Tekan Unduh PNG dan pilih Ponsel (1080 × 2400), atau 1080p atau 4K untuk komputer."}</li>
          <li>{"Pasang sebagai wallpaper merah muda di pengaturan layar atau wallpaper perangkat Anda."}</li>
        </ol>
      </Section>
      <Section wide id="shades-heading" title={"Nuansa latar belakang merah muda: terang, bayi, dan muda"}>
        <Table
          caption={"Nuansa merah muda di menu Nuansa"}
          head={["Nuansa", "Hex", "Tampilan"]}
          rows={[
            ["Merah muda (bawaan)", '#F472B6', "Cerah dan hangat"],
            ["Pink terang", "#FF69B4", "Berani dan ceria"],
            ["Pink pekat", "#FF1493", "Berkilau, mendekati magenta"],
            ["Pink bayi", '#F4C2C2', "Lembut dan halus"],
            ["Pink pastel", "#FFD1DC", "Pucat dan menenangkan"],
          ]}
        />
        <p className={p}>
          {"Untuk halaman yang lebih pucat lagi, "}<Link href="/backgrounds/light-pink-background" className={link}>{"latar belakang merah muda pucat"}</Link>{' '}
          {"punya set nuansa lembutnya sendiri."}</p>
      </Section>
      <Section wide id="aesthetic-heading" title={"Latar belakang merah muda estetik: tampilan lucu dan lembut"}>
        <ul className={ul}>
          <li>{"Untuk latar belakang merah muda estetik yang lucu dalam satu warna, pilih Pink bayi, Pink pastel, atau Pink blush."}</li>
          <li>
            {"Untuk merah muda yang berbaur dengan persik atau lavender, pilih gaya Gulali atau Mimpi persik di"}{' '}
            <Link href="/backgrounds/aesthetic-background" className={link}>{"Latar belakang estetik"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Gambar dan desain latar belakang merah muda HD"}>
        <p className={p}>
          {"Semua latar belakang merah muda diunduh sebagai PNG lossless, tajam di ukuran apa pun: 1080p HD, 2K, 4K, Ponsel, atau ukuran khusus hingga 8192 × 8192 untuk story, banner, dan slide. Tambahkan teks atau bentuk sendiri di aplikasi desain apa pun."}</p>
      </Section>
    </div>
  )
}
