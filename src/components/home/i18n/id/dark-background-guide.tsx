import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Dark Background (id), translated from the English DarkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function DarkBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang gelap: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan warna gelap", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F (Esc untuk keluar)"],
            ["Memilih tingkat gelap", "Pilih nuansa di menu Nuansa, seperti Arang, Abu-abu baja, atau Hitam legam"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memberi halaman web latar belakang gelap", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Setiap latar belakang gelap adalah satu warna polos yang sederhana. Pratinjau, unduhan, dan CSS mengikuti nuansa yang Anda pilih, dan setiap latar belakang gelap adalah PNG gratis tanpa watermark. Latar ini meredupkan layar kedua di malam hari, menjaga desktop tetap tenang, dan membuat teks terang serta foto menonjol."}</p>
      </Section>
      <Section wide id="design-heading" title={"Desain latar belakang gelap yang stylish"}>
        <ul className={ul}>
          <li>{"Untuk desain latar belakang hitam, mulai dengan satu warna gelap polos lalu tambahkan satu elemen terang: teks putih atau emas, logo, atau garis warna tipis."}</li>
          <li>{"Arang dan Abu-abu baja punya sedikit nuansa biru, yang terlihat modern di samping sian, teal, atau putih."}</li>
          <li>
            {"Untuk cahaya di atas dasar gelap, "}<Link href="/backgrounds/neon-background" className={link}>{"Latar belakang neon"}</Link> {"menerangi hitam dengan sian, merah muda, ungu, atau limau."}</li>
        </ul>
      </Section>
      <Section wide id="black-heading" title={"Latar belakang gelap atau latar belakang hitam?"}>
        <p className={p}>
          {"Di sini, latar belakang gelap adalah abu-abu sangat tua, dari #121212 hingga #36454F, bukan hitam murni. Abu-abu menjaga bayangan, tepi, dan foto gelap tetap terlihat, dan teks putih tidak terlalu menyilaukan. Untuk hitam sesungguhnya #000000, di mana piksel OLED mati sepenuhnya, gunakan"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Latar belakang hitam"}</Link>{"."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Latar belakang gelap dalam HD dan PNG 4K"}>
        <p className={p}>
          {"Unduh PNG menyediakan 1080p HD, 2K, 4K, Ponsel (1080 × 2400), atau ukuran khusus hingga 8192 × 8192. Filenya lossless, jadi PNG latar belakang gelap tetap bersih, tanpa blok belang yang sering muncul pada gambar gelap yang dikompresi."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Warna latar belakang gelap dan abu-abu tema gelap"}>
        <Table
          caption={"Nuansa gelap di menu Nuansa"}
          head={["Nuansa", "Hex", "Tampilan"]}
          rows={[
            ["Abu-abu mode gelap (bawaan)", '#121212', "Abu-abu tema gelap yang dipakai banyak aplikasi"],
            ["Hitam malam / Hitam kismis", '#1B1B1B / #242124', "Hampir hitam, lembut"],
            ["Hitam legam / Oniks", '#343434 / #353839', "Abu-abu netral pekat"],
            ["Abu-abu baja / Arang", '#2A3439 / #36454F', "Abu-abu tua dengan nuansa biru sejuk"],
            ["Abu-abu batu tulis gelap", '#2F4F4F', "Abu-abu kehijauan tua"],
          ]}
        />
      </Section>
      <Section wide id="uses-heading" title={"Latar belakang gelap untuk edit foto, story, dan thumbnail"}>
        <ul className={ul}>
          <li>{"Edit foto: latar belakang gelap di belakang produk atau potret yang sudah dipotong memudahkan menilai warna dan tepi."}</li>
          <li>{"Story Instagram atau wallpaper ponsel: unduh ukuran Ponsel (1080 × 2400)."}</li>
          <li>{"Thumbnail, banner, dan slide: unduh dalam 1080p atau 4K lalu tambahkan teks terang yang tebal di atasnya."}</li>
        </ul>
      </Section>
    </div>
  )
}
