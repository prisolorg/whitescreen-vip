import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Purple Background (id), translated from the English PurpleBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PurpleBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang ungu: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan ungu", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F (Esc untuk keluar)"],
            ["Memilih nuansa ungu", "Pilih salah satu di menu Nuansa, seperti Violet, Ungu royal, atau Lavender"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memberi halaman web latar belakang ungu", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Pratinjau, unduhan, dan CSS mengikuti nuansa yang Anda pilih. Setiap PNG adalah latar belakang ungu polos satu warna, tanpa watermark atau pendaftaran. Teks putih mudah dibaca di nuansa gelap; gunakan teks gelap di Lilak, Mauve, atau Lavender."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Nuansa latar belakang ungu: cerah, muda, dan tua"}>
        <Table
          caption={"Nuansa ungu di menu Nuansa"}
          head={["Nuansa", "Hex", "Tampilan"]}
          rows={[
            ["Ungu (bawaan)", "#7C3AED", "Kaya dan terang"],
            ["Violet", "#8F00FF", "Berkilau, ungu paling cerah"],
            ["Ungu royal", '#7851A9', "Kalem dan klasik"],
            ["Nila", '#4B0082', "Sangat gelap, mendekati biru"],
            ["Plum / Terung", '#8E4585 / #614051', "Gelap dan hangat"],
            ["Lilak / Mauve / Lavender", "#C8A2C8 / #E0B0FF / #E6E6FA", "Terang dan lembut"],
          ]}
        />
        <p className={p}>
          {"Ingin latar belakang ungu cerah? Pilih Violet. Untuk latar belakang ungu tua, pilih Nila atau Terung; untuk yang muda, Lavender."}</p>
      </Section>
      <Section wide id="design-heading" title={"Desain latar belakang ungu yang stylish"}>
        <ul className={ul}>
          <li>{"Untuk latar belakang ungu yang stylish dalam satu warna, pilih Nila atau Violet lalu tambahkan teks atau bentuk terang di atasnya."}</li>
          <li>
            {"Untuk ungu yang berbaur dengan merah muda, pilih gaya Kabut ungu di"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Latar belakang gradien"}</Link>{"."}</li>
          <li>
            {"Untuk garis menyala di atas hitam, pilih Biru & ungu di"}{' '}
            <Link href="/backgrounds/neon-background" className={link}>{"Latar belakang neon"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Gambar latar belakang ungu HD, gratis"}>
        <p className={p}>
          {"Setiap latar belakang ungu diunduh gratis sebagai PNG lossless: 1080p HD, 2K, 4K, Ponsel (1080 × 2400) untuk wallpaper dan story, atau ukuran khusus hingga 8192 × 8192 untuk thumbnail dan banner. Butuh cahaya ungu, bukan gambar? Gunakan"}{' '}
          <Link href="/purple-screen" className={link}>{"Layar Ungu"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
