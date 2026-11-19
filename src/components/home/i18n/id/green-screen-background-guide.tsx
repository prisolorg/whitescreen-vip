import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Screen Background (id), translated from the English GreenScreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenScreenBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang green screen: tampilkan atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Menjadikan layar sebagai green screen", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F (Esc untuk keluar)"],
            ["Memilih hijaunya", "Pilih Hijau digital (#00FF00) atau Hijau chroma (#00B140) di menu Nuansa"],
            ["Gambar hijau untuk edit video", "Tekan Unduh PNG: 1080p, 2K, 4K, Ponsel (1080 × 2400), atau ukuran khusus"],
            ["Halaman web atau overlay hijau", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Latar belakang green screen, disebut juga layar hijau atau latar chroma key, adalah hijau rata yang bisa dikenali dan diganti oleh software video. Hijau digital paling terang dan paling bagus di layar dan saat mengedit; Hijau chroma adalah hijau lebih gelap pada kain dan cat studio. Unduhannya adalah PNG gratis dan lossless dengan warna hijau yang persis, tanpa watermark."}</p>
      </Section>
      <Section wide id="backgrounds-heading" title={"Latar untuk ditaruh di belakang Anda dengan green screen"}>
        <p className={p}>
          {"Setelah latar belakang green screen dihapus, Anda butuh gambar untuk ditampilkan sebagai gantinya. Setiap gambar di"}{' '}
          <Link href="/backgrounds" className={link}>{"Pustaka latar belakang"}</Link> {"bisa diunduh gratis sebagai PNG untuk ditaruh di belakang Anda:"}</p>
        <ul className={ul}>
          <li>
            {"Latar belakang green screen kantor: "}<Link href="/backgrounds/virtual-office" className={link}>{"Latar Belakang Kantor untuk Zoom"}</Link>{", dalam batu tulis, kayu hangat, atau dongker."}</li>
          <li>
            {"Latar belakang green screen yang stylish: cahaya dari "}<Link href="/backgrounds/neon-background" className={link}>{"Latar belakang neon"}</Link> {"atau gradien cerah."}</li>
          <li>{"Sederhana dan bersih: warna polos apa pun, seperti putih, krem, atau abu-abu tua."}</li>
        </ul>
        <p className={p}>
          {"Di aplikasi video atau streaming Anda, aktifkan opsi green screen atau chroma key, pilih hijaunya, lalu gambarnya."}{' '}
          <Link href="/glossary/chroma-key" className={link}>{"Chroma key"}</Link> {"menjelaskan cara kerja penghapusan latar."}</p>
      </Section>
      <Section wide id="backdrop-heading" title={"Memakai TV atau monitor sebagai latar belakang green screen"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Taruh TV, monitor, atau tablet di belakang produk kecil atau di belakang kepala dan bahu Anda."}</li>
          <li>{"Buka halaman ini di sana dan tampilkan latar belakang green screen layar penuh dalam Hijau digital."}</li>
          <li>{"Terangi objek dari depan dan jauhkan sedikit dari layar, agar cahaya hijau tidak memantul ke objek."}</li>
          <li>{"Hindari pakaian dan aksesori hijau; jika tidak bisa, gunakan "}<Link href="/blue-screen" className={link}>{"Layar Biru"}</Link> {"sebagai gantinya."}</li>
        </ol>
        <p className={p}>
          {"Green screen seukuran layar cocok untuk close-up, foto produk, dan bingkai webcam; untuk pengambilan seluruh tubuh, Anda tetap butuh kain besar atau dinding."}</p>
      </Section>
    </div>
  )
}
