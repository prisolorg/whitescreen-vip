import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Background (id), translated from the English GreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang hijau: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan hijau", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F (Esc untuk keluar)"],
            ["Memilih nuansa hijau", "Pilih salah satu di menu Nuansa, seperti Zamrud, Hijau muda, atau Hijau tua"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memberi halaman web latar belakang hijau", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Pratinjau, unduhan, dan CSS memakai nuansa yang Anda pilih. Setiap PNG adalah latar belakang hijau polos satu warna, tanpa watermark atau pendaftaran. Ini hijau dekoratif yang menenangkan; untuk menghapus latar video, gunakan"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Latar belakang green screen"}</Link> {"."}</p>
      </Section>
      <Section wide id="images-heading" title={"Latar belakang hijau HD: unduh PNG resolusi tinggi"}>
        <p className={p}>{"Unduh gratis gambar latar belakang hijau HD dalam salah satu ukuran ini:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) dan 2K (2560 × 1440) untuk slide, video, dan edit foto."}</li>
          <li>{"4K (3840 × 2160) saat Anda butuh latar belakang hijau resolusi tinggi untuk cetakan atau TV."}</li>
          <li>{"Ponsel (1080 × 2400) untuk wallpaper ponsel hijau atau latar story."}</li>
          <li>{"Ukuran khusus hingga 8192 × 8192 untuk banner, spanduk cetak, dan thumbnail."}</li>
        </ul>
        <p className={p}>{"Setiap file adalah PNG lossless, jadi hijaunya tetap tajam dan rata saat Anda bekerja di atasnya."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ide desain latar belakang hijau: tampilan stylish dan elegan"}>
        <ul className={ul}>
          <li>{"Elegan: pilih Hijau pemburu atau Hijau tua lalu tambahkan teks putih atau emas untuk undangan dan sertifikat."}</li>
          <li>{"Segar dan alami: pilih Zamrud atau Hijau rumput untuk poster lingkungan, kesehatan, atau berkebun."}</li>
          <li>
            {"Latar belakang hijau gradien yang stylish: pilih gaya Hutan di"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Latar belakang gradien"}</Link>{", yang memadukan teal gelap ke hijau lembut."}</li>
          <li>
            {"Hijau bercampur warna lembut lain: gaya Campuran mint di"}{' '}
            <Link href="/backgrounds/pastel-background" className={link}>{"Latar belakang pastel"}</Link> {"memadukan mint, lavender, dan persik."}</li>
        </ul>
      </Section>
      <Section wide id="shades-heading" title={"Latar belakang hijau muda dan nuansa latar belakang hijau lainnya"}>
        <Table
          caption={"Nuansa hijau di menu Nuansa"}
          head={["Nuansa", "Hex", "Tampilan"]}
          rows={[
            ["Hijau (bawaan)", '#16A34A', "Hijau daun yang segar"],
            ["Hijau muda", "#90EE90", "Latar belakang hijau muda yang lembut"],
            ["Pistachio", '#93C572', "Hijau pistachio kalem"],
            ["Hijau limau / Hijau rumput", "#32CD32 / #4CBB17", "Cerah dan ceria"],
            ["Zamrud / Mint", "#50C878 / #3EB489", "Hijau segar, sedikit kebiruan"],
            ["Hijau hutan / Hijau pemburu / Hijau tua", '#228B22 / #355E3B / #006400', "Dalam dan tenang"],
            ["Zaitun", '#808000', "Hijau kekuningan bernuansa tanah"],
          ]}
        />
        <p className={p}>
          {"Untuk latar belakang hijau muda, pilih Hijau muda; untuk latar belakang hijau pistachio, pilih Pistachio. Gunakan teks gelap pada keduanya. Untuk tampilan lebih gelap, pilih Hijau tua atau Hijau pemburu dengan teks putih."}</p>
      </Section>
      <Section wide id="white-heading" title={"Latar belakang hijau dengan putih: tampilan hijau dan putih"}>
        <p className={p}>
          {"Halaman ini membuat satu hijau polos. Untuk latar belakang hijau dan putih, unduh PNG hijau lalu tambahkan teks, bingkai, atau bentuk putih di editor Anda, atau tekan Salin CSS dan taruh teks putih di halaman web Anda. Untuk tampilan yang kebanyakan putih dengan sentuhan hijau, pilih Hijau muda, atau mulai dari"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Latar belakang putih"}</Link> {"dan tambahkan hijau di atasnya."}</p>
      </Section>
    </div>
  )
}
