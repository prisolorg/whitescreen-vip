import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Blue Background (id), translated from the English BlueBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlueBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang biru: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan biru", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F"],
            ["Memilih nuansa biru", "Pilih salah satu di menu Nuansa, seperti Biru dongker, Biru royal, atau Biru langit"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memberi halaman web latar belakang biru", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Pratinjau, unduhan, dan CSS memakai nuansa yang Anda pilih. Setiap PNG adalah latar belakang biru polos satu warna, tanpa watermark atau pendaftaran."}</p>
      </Section>
      <Section wide id="images-heading" title={"Gambar latar belakang biru: HD, 4K, dan ukuran ponsel"}>
        <p className={p}>{"Simpan gambar latar belakang biru dalam salah satu ukuran ini:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) dan 2K (2560 × 1440) untuk slide, video, dan sebagian besar monitor."}</li>
          <li>{"4K (3840 × 2160) untuk TV, penyuntingan video, dan cetakan resolusi tinggi."}</li>
          <li>{"Ponsel (1080 × 2400) untuk latar belakang biru di layar kunci atau layar utama."}</li>
          <li>{"Ukuran khusus hingga 8192 × 8192 untuk postingan, banner, atau latar saat mengedit foto."}</li>
        </ul>
      </Section>
      <Section wide id="design-heading" title={"Desain latar belakang biru: nuansa dan gradien"}>
        <Table
          caption={"Nuansa biru di menu Nuansa"}
          head={["Nuansa", "Hex", "Tampilan"]}
          rows={[
            ["Biru (bawaan)", "#0066FF", "Cerah dan bersih"],
            ["Biru murni", "#0000FF", "Biru paling pekat yang bisa ditampilkan layar"],
            ["Biru royal", '#4169E1', "Kaya dan hangat"],
            ["Biru dongker", '#000080', "Gelap dan profesional"],
            ["Biru langit", "#87CEEB", "Terang dan menenangkan"],
          ]}
        />
        <p className={p}>
          {"Ingin latar belakang biru dengan lebih dari satu warna? Pilih gaya Samudra atau Malam di"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Latar belakang gradien"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
