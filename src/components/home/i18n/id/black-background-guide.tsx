import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Black Background (id), translated from the English BlackBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlackBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang hitam: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan hitam", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F"],
            ["Memilih nuansa hitam", "Pilih salah satu di menu Nuansa (Hitam murni adalah bawaan)"],
            ["Keluar dari layar penuh", "Tekan Esc atau X di pojok"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih 1080p, 2K, 4K, Ponsel, atau ukuran khusus"],
            ["Memakai hitam di halaman web atau aplikasi", "Tekan Salin CSS untuk menyalin background: #000000;"],
          ]}
        />
        <p className={p}>
          {"Setiap unduhan adalah PNG lossless berwarna hitam rata, tanpa noise atau watermark. Untuk membiarkan layar hitam menyala berjam-jam, gunakan "}<Link href="/black-screen" className={link}>{"Layar Hitam"}</Link>{", yang bisa mencegah layar masuk mode tidur."}</p>
        <p className={p}>{"Tidak perlu memasang apa pun, tanpa daftar. Tandai halaman ini dan latar belakang hitam selalu tinggal satu ketukan di perangkat apa pun."}</p>
      </Section>
      <Section wide id="pure-heading" title={"Latar belakang hitam penuh: #000000 murni dari tepi ke tepi"}>
        <p className={p}>
          {"Warnanya hitam murni, nilai paling gelap yang bisa ditampilkan layar. Dalam layar penuh, latar belakang hitam murni menutupi setiap piksel, tanpa bilah atau tab."}</p>
        <Table
          caption={"Kode warna hitam murni"}
          head={["Format", "Nilai"]}
          rows={[
            ["HEX", '#000000'],
            ["RGB", "rgb(0, 0, 0)"],
            ["HSL", "hsl(0, 0%, 0%)"],
          ]}
        />
        <p className={p}>{"Seberapa gelap latar belakang hitam penuh terlihat tergantung layar Anda:"}</p>
        <ul className={ul}>
          <li><strong className="text-foreground">{"OLED dan AMOLED:"}</strong> {"hitam sepenuhnya, karena pikselnya mati."}</li>
          <li><strong className="text-foreground">{"LCD:"}</strong> {"abu-abu sangat gelap di ruangan gelap, karena lampu latarnya tetap menyala."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Latar belakang hitam lembut: hampir hitam yang lebih nyaman"}>
        <p className={p}>
          {"Ingin latar belakang hitam yang lebih nyaman di mata? Buka menu Nuansa dan pilih warna hampir hitam seperti Hitam malam (#1B1B1B) atau Arang (#36454F). Pratinjau, unduhan, dan CSS memakai nuansa yang Anda pilih. Untuk warna gelap lembut lainnya, lihat"}{' '}
          <Link href="/backgrounds/dark-background" className={link}>{"Latar belakang gelap"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
