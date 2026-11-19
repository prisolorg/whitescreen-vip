import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Aesthetic Background (id), translated from the English AestheticBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function AestheticBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang estetik: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengannya", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F (Esc untuk keluar)"],
            ["Memilih suasana warna", "Pilih salah satu di menu Gaya, seperti Kabut lavender atau Sage tenang"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG: 1080p, 2K, 4K, Ponsel (1080 × 2400), atau ukuran khusus"],
            ["Memakainya di halaman web", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Latar belakang estetik adalah gambar yang lembut dan tenang, dengan warna halus dan tanpa detail ramai, sehingga apa pun yang Anda taruh di atasnya menonjol. Setiap latar di sini adalah paduan diagonal halus dari tiga warna terang. Pratinjau, unduhan, dan CSS mengikuti gaya yang Anda pilih, dan setiap latar belakang estetik adalah PNG gratis dan lossless tanpa watermark."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ide desain latar belakang estetik"}>
        <Table
          caption={"Gaya di menu Gaya"}
          head={["Gaya", "Warna", "Cocok untuk"]}
          rows={[
            ["Mimpi persik (bawaan)", "Persik, merah muda, biru periwinkle", "Wallpaper ponsel, story"],
            ["Kabut lavender", "Lavender, lilak, biru langit", "Desain yang syahdu dan tenang"],
            ["Gulali", "Merah muda, pink blush, biru muda", "Postingan lucu dan ceria"],
            ["Senja merah muda", "Persik, anggrek pucat, merah muda", "Tampilan hangat dan romantis"],
            ["Sage tenang", "Sage, hijau lembut, mint", "Desain minimalis dan alami"],
            ["Mawar vintage", "Merah muda kusam, pink blush, taupe", "Moodboard retro dan kalem"],
          ]}
        />
        <ul className={ul}>
          <li>{"Gunakan teks abu-abu tua, biru dongker, atau plum pekat di latar belakang estetik. Teks putih sulit dibaca di warna-warna terang ini."}</li>
          <li>{"Beri ruang di sekitar kata-kata Anda; gradien yang rata itulah yang membuat desain latar belakang estetik enak dilihat."}</li>
          <li>
            {"Untuk warna yang lebih pucat, coba "}<Link href="/backgrounds/pastel-background" className={link}>{"Latar belakang pastel"}</Link>{"; untuk warna yang lebih cerah, "}<Link href="/backgrounds/gradient-background" className={link}>{"Latar belakang gradien"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="uses-heading" title={"Latar belakang estetik untuk ponsel, situs web, atau portofolio"}>
        <p className={p}>
          {"Untuk layar ponsel tegak, unduh latar belakang estetik dalam ukuran Ponsel. Untuk situs web, Salin CSS memberi Anda gradiennya sebagai kode. Untuk sampul portofolio atau slide, unduh dalam 1080p atau 4K lalu taruh PNG-nya di belakang teks."}</p>
      </Section>
    </div>
  )
}
