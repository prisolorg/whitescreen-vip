import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Red Background (id), translated from the English RedBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function RedBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang merah: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan merah", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F"],
            ["Memilih nuansa merah", "Pilih salah satu di menu Nuansa, seperti Merah darah, Merah tua terang, atau Burgundi"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memberi halaman web latar belakang merah", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Pratinjau, unduhan, dan CSS memakai nuansa yang Anda pilih. Setiap PNG latar belakang merah berwarna polos, tanpa watermark atau pendaftaran."}</p>
      </Section>
      <Section wide id="images-heading" title={"Gambar latar belakang merah: HD, 4K, dan ukuran ponsel"}>
        <p className={p}>{"Simpan latar belakang merah dalam salah satu ukuran ini:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) dan 2K (2560 × 1440) untuk slide, video, dan sebagian besar monitor."}</li>
          <li>{"4K (3840 × 2160) untuk TV dan penyuntingan video."}</li>
          <li>{"Ponsel (1080 × 2400) untuk wallpaper layar kunci atau layar utama."}</li>
          <li>{"Ukuran khusus hingga 8192 × 8192 untuk postingan, banner, atau latar foto."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Latar belakang merah yang cantik: nuansa dari merah terang hingga burgundi"}>
        <Table
          caption={"Nuansa merah di menu Nuansa"}
          head={["Nuansa", "Hex", "Tampilan"]}
          rows={[
            ["Merah (bawaan)", "#DC2626", "Tegas dan bersih"],
            ["Merah murni", "#FF0000", "Merah paling terang yang bisa ditampilkan layar"],
            ["Merah tua terang", "#FF2400", "Cerah, sedikit kejinggaan"],
            ["Merah darah", "#DC143C", "Pekat, sedikit kemerahmudaan"],
            ["Burgundi", '#800020', "Gelap dan dalam"],
          ]}
        />
        <p className={p}>
          {"Ingin latar belakang merah yang berbaur dengan oranye dan emas? Pilih gaya Api di"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Latar belakang gradien"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
