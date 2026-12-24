import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Fake Windows 10 Update (Bahasa Indonesia). Halaman ini memegang kata kunci umum "update Windows palsu".
 * Urutan: cara kerja layar update palsu → prank update Windows → sistem lain → update asli yang macet.
 * Nama tombol dan teks layar mengikuti antarmuka alat dalam bahasa Indonesia.
 */
export function FakeWindowsUpdateGuideId() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Fake Windows Update Screen: Lima Versi">
        <p className={p}>
          Pilih tampilan di Versi Windows pada kartu pengaturan. Masing-masing meniru layar update asli dari masanya, dan tidak ada yang diunduh atau dipasang.
        </p>
        <ul className={ul}>
          <li>Windows 11: cincin putih berputar, &quot;Sedang mengerjakan pembaruan&quot;, dan persentase di bawahnya.</li>
          <li>Windows 10: enam titik berputar dan &quot;Jangan matikan PC Anda. Ini akan memakan waktu.&quot;</li>
          <li>Windows 7: latar biru, &quot;Mengonfigurasi pembaruan Windows&quot;, dan &quot;Jangan matikan komputer Anda.&quot;</li>
          <li>XP: layar setup biru dengan bilah kotak-kotak dan pesan instalasi.</li>
          <li>Boot XP: logo di atas hitam dengan tiga kotak biru bergeser. Tanpa persentase, jadi Jeda hanya menghentikan kotaknya.</li>
        </ul>
      </Section>

      <Section wide id="prank-heading" title="Prank Fake Windows Update: Cara Menyiapkannya">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Pilih versi Windows yang sama dengan komputernya.</li>
          <li>Atur durasi update dan persentase awal, misalnya 60 menit dari 10%, atau 10 menit dari 80% agar cepat selesai.</li>
          <li>Klik Layar penuh atau tekan F. Kursor hilang saat mouse diam.</li>
          <li>Tinggalkan dan biarkan persentase naik. Untuk kejutan, klik Picu prank BSOD.</li>
          <li>Tekan Esc untuk mengungkap leluconnya. Tidak ada yang berubah di komputer.</li>
        </ol>
        <Table
          caption="Pengaturan update palsu"
          head={['Pengaturan', 'Fungsinya']}
          rows={[
            ['Versi Windows', '11, 10, 7, setup XP, atau boot XP'],
            ['Durasi update', '5 sampai 120 menit dari 0 hingga 100%; bawaan 30'],
            ['Mulai dari', 'Persentase pertama, 0 sampai 90%; bawaan 10%'],
            ['Jeda / Lanjutkan', 'Membekukan persentase agar update tampak macet'],
            ['Mulai ulang', 'Mulai lagi dari nilai awal Anda'],
            ['Picu prank BSOD', 'Mengganti update dengan layar biru; Kembalikan update mengembalikannya'],
          ]}
        />
        <p className={p}>Di 100% layar diam tiga detik lalu mulai lagi, jadi update tidak pernah selesai.</p>
        <p className={p}>
          Mau crash-nya saja? Gunakan <Link href="/fake-blue-screen-of-death" className={link}>Fake Blue Screen of Death</Link>, atau retakkan
          kacanya dengan <Link href="/broken-screen" className={link}>Broken Screen Prank</Link>.
        </p>
      </Section>

      <Section wide id="systems-heading" title="Fake Windows Update dan Sistem Lain">
        <Table
          caption="Layar update palsu untuk setiap sistem"
          head={['Sistem', 'Layar update palsu']}
          rows={[
            ['Windows 11, 10, 7, XP', 'Halaman ini: pilihan versi Windows'],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Fake Mac Update</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Pembaruan Palsu Chrome OS</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Pembaruan Palsu Terminal Ubuntu</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Fake Android Update</Link>],
          ]}
        />
      </Section>

      <Section wide id="real-heading" title="Fake Windows Update atau Update Asli yang Macet?">
        <p className={p}>
          Jika layar update atau layar loading Windows yang asli tampak macet, halaman ini tidak bisa memperbaikinya, tetapi langkah berikut
          biasanya membantu:
        </p>
        <ul className={ul}>
          <li>Beri waktu. Update besar bisa tertahan di satu persentase cukup lama.</li>
          <li>Perhatikan aktivitas drive. Lampu drive yang berkedip berarti proses masih berjalan.</li>
          <li>Hanya sebagai jalan terakhir, tahan tombol power untuk memulai ulang. Windows biasanya membatalkan update yang gagal dengan sendirinya.</li>
        </ul>
      </Section>
    </div>
  )
}
