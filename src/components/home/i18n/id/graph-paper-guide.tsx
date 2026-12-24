import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Graph Paper (id), translated from the English GraphPaperGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GraphPaperGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Kertas grafik: tampilkan kisi layar penuh atau unduh"}>
        <p className={p}>
          {"Kertas grafik gratis, disebut juga kertas milimeter atau kertas kotak-kotak: garis tipis di sekitar setiap kotak kecil dan garis lebih tebal setiap 5 kotak, seperti buku tulis matematika."}</p>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan kisi", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F"],
            ["Mengganti warna kisi", "Pilih Kisi biru, hijau, abu-abu, merah muda, atau gelap, atau Bloknot kuning di menu Gaya"],
            ["Menyimpan atau mencetaknya", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memakai kisi di halaman web", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>{"Pratinjau, unduhan, dan CSS memakai gaya yang Anda pilih. Tanpa daftar, tanpa watermark."}</p>
      </Section>
      <Section wide id="print-heading" title={"Kertas grafik untuk dicetak: di kertas Letter atau A4"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Tekan Unduh PNG dan masukkan ukuran khusus: 2550 × 3300 untuk Letter atau 2480 × 3508 untuk A4."}</li>
          <li>{"Buka gambarnya dan cetak dengan Sesuaikan dengan halaman."}</li>
          <li>{"Pilih Kisi abu-abu untuk halaman netral, atau Kisi biru untuk tampilan buku tulis klasik."}</li>
        </ol>
        <p className={p}>
          {"Tidak ada unduhan PDF kertas grafik. Untuk mendapatkan PDF, pilih Simpan sebagai PDF di jendela cetak, bukan printer."}</p>
      </Section>
      <Section wide id="online-heading" title={"Kertas grafik online: menggambar, menjiplak, atau sebagai latar"}>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Menggambar dan menjiplak:"}</strong> {"masuk layar penuh, naikkan kecerahan, dan letakkan kertas tipis di atas tablet untuk menjiplak mengikuti kisi, atau rencanakan pixel art dan lettering."}</li>
          <li>
            <strong className="text-foreground">{"Gambar dan latar belakang:"}</strong> {"simpan gambar kertas grafik dalam 1080p atau 4K untuk slide dan video, atau ukuran Ponsel untuk wallpaper."}</li>
        </ul>
      </Section>
      <Section wide id="size-heading" title={"Ukuran kotak kertas grafik: seberapa besar kotaknya?"}>
        <p className={p}>
          {"Kisi menyesuaikan dengan gambar: selalu ada sekitar 54 kotak kecil di sisi pendek, dengan garis tebal setiap 5 kotak. Dicetak di Letter atau A4, setiap kotak kecil berukuran sekitar 4 mm, ukuran yang pas untuk PR matematika."}</p>
        <p className={p}>
          {"Garisnya tidak punya ukuran tetap: untuk kertas grafik tepat 5 mm atau 1 cm, gunakan templat dengan ukuran persis."}</p>
      </Section>
      <Section wide id="blank-heading" title={"Kertas grafik kosong: kisi tanpa angka"}>
        <p className={p}>
          {"Kisinya tidak punya sumbu, angka, atau label. Gambar sumbu sendiri untuk grafik garis, grafik batang, atau bidang koordinat, atau biarkan kosong untuk catatan. Untuk halaman polos tanpa garis, gunakan"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Latar belakang putih"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
