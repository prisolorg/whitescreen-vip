import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * White Background (id), translated from the English WhiteBackgroundGuide: same sections, ids, tables and links.
 * Target keyword: latar belakang putih. Button and menu names match the id interface.
 */
export function WhiteBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar Belakang Putih: Tampilkan Layar Penuh atau Unduh"}>
        <p className={p}>{"Halaman ini memberi latar belakang putih polos (background putih) dengan dua cara: langsung di layar atau sebagai file gambar. Keduanya #FFFFFF murni tanpa apa pun di atasnya."}</p>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[["Membuat layar penuh warna putih", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F"], ["Memilih nuansa putih", "Pilih di menu Nuansa, misalnya Gading atau Krem (Putih Murni adalah bawaan)"], ["Keluar dari layar penuh", "Tekan Esc atau X di pojok"], ["Menyimpan sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"], ["Memakai putih di situs web atau aplikasi", "Tekan Salin CSS untuk menyalin background: #FFFFFF;"]]}
        />
        <p className={p}>{"Tanpa instal dan tanpa daftar. Simpan halaman ini sebagai bookmark dan latar belakang putih hanya sekali ketuk di ponsel, tablet, laptop, atau browser TV mana pun."}</p>
      </Section>

      <Section wide id="screen-heading" title={"Latar Belakang Putih atau Layar Putih: Mana yang Anda Perlukan?"}>
        <p className={p}>{"Keduanya menampilkan putih murni yang sama. Bedanya ada di kontrolnya:"}</p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Halaman ini:"}</strong> {"tampilan layar penuh plus unduhan PNG dan kode CSS, untuk gambar, wallpaper, dan desain."}
          </li>
          <li>
            <strong className="text-foreground"><Link href="/" className={link}>{"Layar putih"}</Link>:</strong> {"layar putih dengan kecerahan, kehangatan warna, dan opsi agar layar tetap menyala, untuk penerangan, menjiplak, dan cek layar."}
          </li>
        </ul>
        <p className={p}>{"Ingin menampilkan gambar putih, bukan menyimpannya? Pakai layar putih, yang menjaga layar tetap menyala."}</p>
      </Section>

      <Section wide id="pure-heading" title={"Latar Belakang Putih Penuh: #FFFFFF Murni dan Terang"}>
        <p className={p}>{"Latar belakang putih penuh menutupi setiap piksel dari tepi ke tepi, tanpa bilah browser setelah masuk layar penuh. Warnanya putih murni, nilai paling terang yang bisa ditampilkan layar:"}</p>
        <Table
          caption={"Kode warna putih murni"}
          head={["Format", "Nilai"]}
          rows={[
            ['HEX', '#FFFFFF'],
            ['RGB', 'rgb(255, 255, 255)'],
            ['HSL', 'hsl(0, 0%, 100%)'],
          ]}
        />
        <p className={p}>{"Agar latar belakang putih murni tampak paling terang:"}</p>
        <ul className={ul}>
          <li>{"Naikkan kecerahan layar ke maksimum."}</li>
          <li>{"Matikan mode malam atau filter cahaya biru, yang membuat putih kekuningan."}</li>
          <li>{"Masuk layar penuh agar tidak ada menu atau tab yang memotong latar belakang putih."}</li>
        </ul>
      </Section>

      <Section wide id="images-heading" title={"Gambar Latar Belakang Putih: HD, 4K, dan Ukuran Ponsel"}>
        <p className={p}>{"Setiap unduhan adalah PNG lossless, jadi gambar latar belakang putih bebas noise kompresi dan tepi keabuan."}</p>
        <Table
          caption={"Ukuran gambar"}
          head={["Ukuran", "Piksel", "Cocok untuk"]}
          rows={[["1080p HD", "1920 × 1080", "Slide, video, dan kebanyakan monitor"], ["2K", "2560 × 1440", "Laptop dan monitor gaming"], ["4K", "3840 × 2160", "TV dan monitor 4K serta edit video"], ["Ponsel", "1080 × 2400", "Wallpaper putih untuk layar kunci atau layar utama"], ["Ukuran khusus", "Hingga 8192 × 8192", "Postingan persegi, story, atau ukuran pas apa pun"]]}
        />
      </Section>
    </div>
  )
}
