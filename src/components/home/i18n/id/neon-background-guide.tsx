import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Neon Background (id), translated from the English NeonBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function NeonBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang neon: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Membuat layar menyala neon", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F (Esc untuk keluar)"],
            ["Memilih warna neon", "Pilih pasangan di menu Gaya, seperti Biru & ungu atau Limau & magenta"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG: 1080p, 2K, 4K, Ponsel (1080 × 2400), atau ukuran khusus"],
            ["Memberi halaman web latar belakang neon", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Setiap latar belakang neon terdiri dari dua awan warna yang menyala di atas dasar hampir hitam, seperti tabung neon yang menerangi ruangan gelap. Pratinjau, unduhan, dan CSS mengikuti gaya yang Anda pilih. Setiap latar belakang neon adalah PNG gratis dan lossless tanpa watermark. Taruh teks dan ikon di bagian yang lebih gelap, agar tetap terbaca."}</p>
      </Section>
      <Section wide id="light-heading" title={"Latar belakang neon sebagai lampu untuk kamar, live, dan story"}>
        <ul className={ul}>
          <li>{"Tampilkan latar belakang neon layar penuh di TV atau monitor di ruangan gelap, sebagai lampu neon di belakang meja, live, atau pesta."}</li>
          <li>{"Untuk story Instagram atau wallpaper ponsel, unduh ukuran Ponsel (1080 × 2400); hasilnya tajam di layar HD."}</li>
          <li>
            {"Lebih suka cahaya bulat di wajah? "}<Link href="/ring-light" className={link}>{"Ring Light Online"}</Link> {"mengubah layar Anda menjadi cincin cahaya putih, merah muda, biru, atau ungu."}</li>
        </ul>
      </Section>
      <Section wide id="colors-heading" title={"Warna latar belakang neon"}>
        <Table
          caption={"Gaya neon di menu Gaya"}
          head={["Gaya", "Warna cahaya", "Suasana"]}
          rows={[
            ["Sian & merah muda (bawaan)", "Sian elektrik, pink terang", "Retro-futuristik klasik"],
            ["Biru & ungu", "Biru cerah, violet", "Kota malam yang sejuk"],
            ["Limau & magenta", "Hijau asam, magenta", "Mencolok dan ceria"],
            ["Oranye & biru", "Oranye, biru langit", "Cahaya senja yang hangat"],
            ["Merah & aqua", "Merah, aqua", "Berani dan dramatis"],
          ]}
        />
        <p className={p}>
          {"Kelima latar belakang neon memakai dasar hampir hitam yang sama. Untuk satu warna yang tenang alih-alih latar belakang neon yang warna-warni, coba"}{' '}
          <Link href="/backgrounds/purple-background" className={link}>{"Latar belakang ungu"}</Link> {"atau"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Latar belakang hitam"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
