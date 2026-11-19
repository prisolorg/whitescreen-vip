import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pastel Background (id), translated from the English PastelBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PastelBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang pastel: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan pastel", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F (Esc untuk keluar)"],
            ["Memilih campuran pastel", "Pilih salah satu di menu Gaya, seperti Campuran biru muda atau Langit merah muda"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG: 1080p, 2K, 4K, Ponsel (1080 × 2400), atau ukuran khusus"],
            ["Memberi halaman web latar belakang pastel", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Setiap latar belakang pastel adalah paduan diagonal lembut dari tiga warna terang. Pratinjau, unduhan, dan CSS mengikuti gaya yang Anda pilih, dan setiap PNG gratis, lossless, dan tanpa watermark. Teks abu-abu tua atau biru dongker mudah dibaca di atasnya, jadi latar belakang pastel mudah dipakai untuk planner, undangan, slide, dan wallpaper."}</p>
      </Section>
      <Section wide id="colors-heading" title={"Warna dan campuran latar belakang pastel"}>
        <Table
          caption={"Gaya pastel di menu Gaya"}
          head={["Gaya", "Warna pastel", "Suasana"]}
          rows={[
            ["Campuran mint (bawaan)", "Mint, lavender, persik", "Segar dan seimbang"],
            ["Campuran biru muda", "Biru muda, lilak, pink blush", "Tenang dan lapang"],
            ["Lemon mint", "Lemon, mint, biru pucat", "Cerah dan ceria"],
            ["Persik lilak", "Persik, lilak, hijau laut", "Hangat dan halus"],
            ["Langit merah muda", "Pink pastel, krim, biru pudar", "Lembut dan manis"],
          ]}
        />
        <p className={p}>
          {"Warna pastel adalah warna yang dicampur banyak putih: terang tetapi tidak pekat. Setiap latar belakang pastel di bawah memadukan tiga warna menjadi satu latar berwarna pastel. Untuk latar belakang pastel yang lebih warna-warni dengan lebih banyak merah muda, coba gaya Gulali atau Mimpi persik di"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Latar belakang estetik"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Latar belakang pastel polos satu warna"}>
        <p className={p}>{"Ingin latar belakang pastel polos tanpa campuran? Nuansa tunggal ini ada di halaman warna polos:"}</p>
        <ul className={ul}>
          <li>
            {"Pink pastel atau Pink bayi di "}<Link href="/backgrounds/pink-background" className={link}>{"Latar belakang merah muda"}</Link>
          </li>
          <li>
            {"Kuning pastel atau Kuning muda di "}<Link href="/backgrounds/yellow-background" className={link}>{"Latar belakang kuning"}</Link>
          </li>
          <li>
            {"Lavender atau Lilak di "}<Link href="/backgrounds/purple-background" className={link}>{"Latar belakang ungu"}</Link>
          </li>
          <li>
            {"Biru muda atau Biru langit di "}<Link href="/backgrounds/blue-background" className={link}>{"Latar belakang biru"}</Link>
          </li>
        </ul>
      </Section>
    </div>
  )
}
