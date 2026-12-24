import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Orange Background (id), translated from the English OrangeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function OrangeBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang oranye: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan oranye", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F"],
            ["Memilih nuansa oranye", "Pilih salah satu di menu Nuansa, seperti Jeruk keprok atau Oranye bakar"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memakai oranye di halaman web atau aplikasi", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Pratinjau, unduhan, dan CSS memakai nuansa yang Anda pilih. Setiap PNG latar belakang oranye berwarna polos, tanpa watermark atau pendaftaran."}</p>
      </Section>
      <Section wide id="images-heading" title={"Gambar latar belakang oranye: HD, 4K, dan ukuran ponsel"}>
        <p className={p}>{"Simpan latar belakang oranye dalam salah satu ukuran ini:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) dan 2K (2560 × 1440) untuk slide, video, dan sebagian besar monitor."}</li>
          <li>{"4K (3840 × 2160) untuk TV dan penyuntingan video."}</li>
          <li>{"Ponsel (1080 × 2400) untuk wallpaper layar kunci atau layar utama."}</li>
          <li>{"Ukuran khusus hingga 8192 × 8192 untuk postingan, story, atau banner."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Latar belakang oranye yang cantik: nuansa dari persik hingga oranye bakar"}>
        <Table
          caption={"Nuansa oranye di menu Nuansa"}
          head={["Nuansa", "Hex", "Tampilan"]}
          rows={[
            ["Oranye (bawaan)", "#FF7A00", "Cerah dan tegas"],
            ["Jeruk keprok", '#F28500', "Hangat, sedikit keemasan"],
            ["Koral", "#FF7F50", "Lembut dan kemerahmudaan"],
            ["Oranye bakar", "#CC5500", "Dalam dan bernuansa tanah"],
            ["Persik", "#FFE5B4", "Pucat dan menenangkan"],
          ]}
        />
        <p className={p}>
          {"Ingin latar belakang oranye yang berbaur dengan merah dan emas? Pilih gaya Api di"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Latar belakang gradien"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
