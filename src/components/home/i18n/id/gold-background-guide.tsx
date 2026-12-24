import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Gold Background (id), translated from the English GoldBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GoldBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang emas: tampilkan layar penuh atau unduh"}>
        <Table
          caption={"Cara memakai halaman ini"}
          head={["Anda ingin", "Lakukan ini"]}
          rows={[
            ["Memenuhi layar dengan emas", "Tekan Layar Penuh, ketuk dua kali pratinjau, atau tekan F (Esc untuk keluar)"],
            ["Memilih jenis emas", "Pilih salah satu di menu Gaya, seperti Emas cerah, Rose gold, atau Emas putih"],
            ["Menyimpannya sebagai gambar", "Tekan Unduh PNG, lalu pilih ukuran"],
            ["Memberi halaman web latar belakang emas", "Tekan Salin CSS"],
          ]}
        />
        <p className={p}>
          {"Emas polos terlihat seperti mustard, jadi setiap latar belakang emas di sini adalah gradien diagonal dari bayangan ke kilau terang lalu kembali. Perubahan cahaya itu memberi tampilan seperti logam. Pratinjau, unduhan, dan CSS mengikuti gaya yang Anda pilih, gratis dan tanpa watermark."}</p>
      </Section>
      <Section wide id="golden-heading" title={"Latar belakang emas atau latar belakang keemasan?"}>
        <p className={p}>
          {"Keduanya sama: “emas” dan “keemasan” sama-sama menggambarkan warna logam yang hangat dan berkilau. Gaya apa pun di halaman ini bisa jadi latar belakang emas untuk undangan, sertifikat, slide pesta, dan layar acara. Teks cokelat tua atau hitam paling mudah dibaca di atasnya."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Latar belakang emas dalam HD dan PNG 4K"}>
        <p className={p}>
          {"Setiap latar belakang emas bisa diunduh dalam 1080p HD, 2K, 4K, Ponsel (1080 × 2400), atau ukuran khusus hingga 8192 × 8192. PNG-nya lossless, jadi latar belakang emas tetap halus saat diperbesar untuk banner atau cetakan."}</p>
      </Section>
      <Section wide id="styles-heading" title={"Gaya latar belakang emas: terang, gelap, dan rose gold"}>
        <Table
          caption={"Gaya emas di menu Gaya"}
          head={["Gaya", "Tampilan", "Cocok untuk"]}
          rows={[
            ["Emas klasik (bawaan)", "Emas pekat dengan kilau pucat", "Sebagian besar desain"],
            ["Emas cerah", "Emas kuning, paling terang", "Layar pesta dan penghargaan"],
            ["Emas sampanye", "Emas terang dan lembut", "Pernikahan, kartu elegan"],
            ["Emas antik", "Emas gelap, tepi kecokelatan", "Tampilan vintage dan formal"],
            ["Rose gold", "Emas bernuansa merah muda", "Kecantikan, fesyen, ulang tahun"],
            ["Emas putih", "Emas pucat, hampir perak", "Desain bersih dan modern"],
          ]}
        />
      </Section>
      <Section wide id="design-heading" title={"Ide desain elegan dengan latar belakang emas"}>
        <ul className={ul}>
          <li>{"Taruh teks gelap di atas Emas sampanye untuk undangan atau sertifikat yang elegan."}</li>
          <li>{"Gunakan Emas antik di belakang logo putih; putih mudah dibaca di sudut-sudutnya yang lebih gelap."}</li>
          <li>
            {"Untuk warna polos yang cerah, bukan logam, coba "}<Link href="/backgrounds/yellow-background" className={link}>{"Latar belakang kuning"}</Link>{' '}
            {"atau yang lebih lembut, "}<Link href="/backgrounds/beige-background" className={link}>{"Latar belakang krem"}</Link>{"."}</li>
        </ul>
      </Section>
    </div>
  )
}
