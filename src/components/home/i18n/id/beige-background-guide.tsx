import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Beige Background (id), translated from the English BeigeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BeigeBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang krem: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan krem", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F (Esc untuk keluar)"],
            ["Memilih nuansa krem", "Pilih salah satu di menu Nuansa, seperti Krim, Sampanye, atau Cokelat muda"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG: 1080p, 2K, 4K, Ponsel (1080 × 2400), atau ukuran khusus"],
            ["Memberi halaman web latar belakang krem", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Pratinjau, unduhan, dan CSS mengikuti nuansa yang Anda pilih. Setiap latar belakang krem adalah satu warna polos, disimpan sebagai PNG gratis, lossless, dan tanpa watermark. Nadanya yang hangat seperti kertas terlihat lebih lembut dari putih murni, jadi latar belakang krem adalah dasar yang tenang untuk membaca, wallpaper, dan desain."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Warna latar belakang krem: muda, krim, dan cokelat muda"}>
        <Table
          caption={"Nuansa krem di menu Nuansa"}
          head={["Nuansa", "Hex", "Tampilan"]}
          rows={[
            ["Krem (bawaan)", "#EADBC8", "Pasir hangat, seperti kertas"],
            ["Krem klasik", "#F5F5DC", "Sangat muda, sedikit kehijauan"],
            ["Sampanye / Almond", "#F7E7CE / #EFDECD", "Krem muda, lembut dan hangat"],
            ["Krim", "#FFFDD0", "Pucat seperti mentega"],
            ["Cokelat muda", '#D2B48C', "Lebih dalam, cokelat terang"],
            ["Khaki / Pasir", '#C3B091 / #C2B280', "Bernuansa tanah dan kalem"],
          ]}
        />
        <p className={p}>
          {"Setiap latar belakang warna krem di sini adalah satu nuansa polos. Untuk latar belakang krem muda, pilih Sampanye atau Krim. Untuk latar belakang krem estetik, Almond dan Cokelat muda cocok dengan teks cokelat tua dan gambar garis sederhana; untuk paduan warna lembut, lihat"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Latar belakang estetik"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Kegunaan latar belakang krem polos"}>
        <ul className={ul}>
          <li>{"Membaca dan menulis: latar belakang krem polos di belakang dokumen bisa terasa lebih lembut dari putih terang."}</li>
          <li>{"Teks di atasnya: hitam, arang, dan cokelat tua mudah dibaca; teks putih sulit terlihat."}</li>
          <li>{"Dasar desain: krem polos cocok untuk undangan, menu, kutipan, dan wallpaper minimalis."}</li>
        </ul>
        <p className={p}>
          {"Butuh warna netral yang lebih bersih? Gunakan "}<Link href="/backgrounds/white-background" className={link}>{"Latar belakang putih"}</Link>{", atau"}{' '}
          <Link href="/" className={link}>{"Layar putih"}</Link> {"untuk cahaya putih terang."}</p>
      </Section>
    </div>
  )
}
