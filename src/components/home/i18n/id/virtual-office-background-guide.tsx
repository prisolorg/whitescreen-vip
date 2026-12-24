import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Office Background for Zoom (id), translated from the English VirtualOfficeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function VirtualOfficeBackgroundGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Latar belakang kantor untuk Zoom: unduh dan tambahkan"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Pilih warna di menu Gaya, seperti Batu tulis, Kayu hangat, atau Studio dongker."}</li>
          <li>{"Tekan Unduh PNG dan pilih 1080p. Ukuran ini cocok dengan bentuk 16:9 gambar webcam."}</li>
          <li>{"Di aplikasi video Anda, buka pengaturan latar belakang, tambahkan gambar, lalu pilih PNG-nya."}</li>
        </ol>
        <p className={p}>
          {"Latar belakang kantor untuk Zoom ini adalah set studio yang bersih, bukan foto ruangan: cahaya lembut di belakang kepala yang meredup ke arah tepi. Tanpa rak buku, tanaman, atau jendela, latar belakang virtual tidak punya apa pun untuk dipotong di sekitar rambut dan bahu Anda, jadi tetap rapi saat panggilan."}</p>
      </Section>
      <Section wide id="virtual-heading" title={"Latar belakang kantor virtual untuk Zoom, Teams, dan Meet"}>
        <p className={p}>
          {"PNG yang sama berfungsi sebagai latar belakang kantor virtual di aplikasi apa pun yang mengizinkan Anda mengunggah gambar sendiri, termasuk Teams dan Google Meet. Untuk tepi paling rapi, duduklah di depan dinding polos dengan cahaya di wajah;"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Latar belakang green screen"}</Link> {"di belakang Anda memberi potongan paling tajam."}</p>
      </Section>
      <Section wide id="professional-heading" title={"Latar belakang kantor profesional untuk rapat Zoom"}>
        <Table
          caption={"Gaya di menu Gaya"}
          head={["Gaya", "Tampilan", "Cocok untuk"]}
          rows={[
            ["Batu tulis (bawaan)", "Abu-abu arang, bagian tengah lembut", "Rapat formal, wawancara"],
            ["Abu-abu lembut", "Abu-abu muda", "Panggilan yang cerah dan ramah"],
            ["Kayu hangat", "Cokelat hangat, seperti ruangan berpanel kayu", "Panggilan dengan klien, kantor yang nyaman"],
            ["Studio dongker", "Biru pekat", "Rapat korporat dan keuangan"],
            ["Hijau hutan", "Hijau kalem", "Panggilan tim yang tenang"],
            ["Plum", "Ungu kalem", "Pekerjaan kreatif"],
          ]}
        />
        <ul className={ul}>
          <li>{"Untuk wawancara kerja atau latar formal, Batu tulis atau Studio dongker terlihat paling serius."}</li>
          <li>{"Pakai warna yang berbeda dari latar belakang supaya tepi di sekitar Anda tetap tajam."}</li>
        </ul>
      </Section>
      <Section wide id="home-heading" title={"Latar belakang kantor di rumah untuk Zoom"}>
        <p className={p}>
          {"Bekerja dari rumah? Latar belakang kantor untuk Zoom ini menyembunyikan jemuran, dapur, dan lorong di belakang Anda. Cahaya paling menentukan seberapa nyata tampilannya: taruh lampu atau jendela di depan Anda, atau gunakan"}{' '}
          <Link href="/zoom-lighting" className={link}>{"Pencahayaan Panggilan Video"}</Link> {"di layar kedua untuk menerangi wajah."}</p>
      </Section>
      <Section wide id="free-heading" title={"Latar belakang kantor HD gratis untuk Zoom"}>
        <p className={p}>
          {"Setiap gaya diunduh gratis sebagai PNG lossless, tanpa pendaftaran atau watermark: 1080p HD, 2K, 4K, atau ukuran khusus hingga 8192 × 8192. Tekan Salin CSS untuk memakai set kantor yang sama di halaman web."}</p>
      </Section>
    </div>
  )
}
