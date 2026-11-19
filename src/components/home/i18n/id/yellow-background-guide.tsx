import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Yellow Background (id), translated from the English YellowBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function YellowBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang kuning: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan kuning", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F"],
            ["Memilih nuansa kuning", "Pilih salah satu di menu Nuansa, seperti Lemon, Emas, atau Kuning muda"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memberi halaman web latar belakang kuning", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Pratinjau, unduhan, dan CSS memakai nuansa yang Anda pilih. Setiap PNG adalah latar belakang kuning polos satu warna, tanpa watermark atau pendaftaran."}</p>
      </Section>
      <Section wide id="images-heading" title={"Gambar latar belakang kuning HD: 1080p, 4K, dan ukuran ponsel"}>
        <p className={p}>{"Simpan latar belakang kuning sebagai PNG lossless, dengan warna tajam dan rata:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) dan 2K (2560 × 1440) untuk slide, thumbnail, dan video."}</li>
          <li>{"4K (3840 × 2160) untuk TV dan penyuntingan video."}</li>
          <li>{"Ponsel (1080 × 2400) untuk wallpaper layar kunci atau layar utama."}</li>
          <li>{"Ukuran khusus hingga 8192 × 8192 untuk banner, postingan, atau latar saat mengedit foto."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Latar belakang kuning muda: nuansa lembut dan pucat"}>
        <p className={p}>
          {"Untuk latar belakang kuning muda, buka menu Nuansa dan pilih Kuning muda (#FFFFE0), yang paling pucat, atau Kuning pastel (#FDFD96), nuansa mentega yang lembut. Keduanya cukup lembut untuk ditimpa teks gelap."}</p>
      </Section>
      <Section wide id="design-heading" title={"Desain latar belakang kuning: keemasan, cerah, dan campuran"}>
        <Table
          caption={"Nuansa kuning di menu Nuansa"}
          head={["Nuansa", "Hex", "Tampilan"]}
          rows={[
            ["Kuning (bawaan)", "#FACC15", "Hangat dan cerah"],
            ["Kuning murni", "#FFFF00", "Kuning paling terang yang bisa ditampilkan layar"],
            ["Lemon", "#FFF700", "Segar dan asam"],
            ["Emas", "#FFD700", "Keemasan dan kaya"],
            ["Amber", "#FFBF00", "Lebih dalam, mendekati oranye"],
          ]}
        />
        <p className={p}>
          {"Ingin latar belakang kuning yang bercampur putih atau warna lembut lain? Pilih gaya Lemon mint di"}{' '}
          <Link href="/backgrounds/pastel-background" className={link}>{"Latar belakang pastel"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
