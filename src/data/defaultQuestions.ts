import { Question } from '../types';
import imgPassingBawahSikap from '../assets/images/passing_bawah_sikap_1796190015935.jpg';
import imgPassingAtasTangan from '../assets/images/passing_atas_tangan_1796190016042.jpg';
import imgPerkenaanPassingBawah from '../assets/images/perkenaan_passing_bawah_1796190017640.jpg';
import imgPassingAtasPostur from '../assets/images/passing_atas_postur_1796190018365.jpg';
import imgLapanganVoli from '../assets/images/lapangan_bola_voli_1796190017581.jpg';
import imgLatihanBerpasangan from '../assets/images/latihan_passing_berpasangan_1796190018402.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // --- PILIHAN GANDA (18 SOAL) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Pengertian Passing Bola Voli',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Dalam permainan bola voli, gerakan mengoper atau mengumpan bola kepada teman satu tim dengan menggunakan kedua lengan bagian bawah yang dirapatkan disebut...',
    options: [
      { id: 'A', text: 'Passing atas' },
      { id: 'B', text: 'Passing bawah' },
      { id: 'C', text: 'Servis atas' },
      { id: 'D', text: 'Smes (smash)' },
    ],
    correctAnswer: 'B',
    explanation:
      'Passing bawah adalah teknik dasar mengoper atau menerima bola yang datang rendah dengan menggunakan kedua lengan bagian bawah yang dirapatkan dan diluruskan di depan badan.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Sikap Awal Passing Bawah',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgPassingBawahSikap,
    imageAlt: 'Ilustrasi posisi tubuh siswa saat melakukan sikap passing bawah bola voli',
    text: 'Perhatikan gambar teknik dasar permainan bola voli di atas! Berdasarkan posisi kedua kaki, lutut, dan kedua lengan pada gambar, teknik dasar yang sedang dilakukan siswa tersebut adalah...',
    options: [
      { id: 'A', text: 'Passing atas dengan dorongan jari tangan' },
      { id: 'B', text: 'Passing bawah dengan kedua lengan lurus dan lutut ditekuk' },
      { id: 'C', text: 'Servis bawah dengan ayunan satu tangan' },
      { id: 'D', text: 'Bendungan (blocking) di depan net' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gambar memperlihatkan sikap passing bawah yang benar: kaki dibuka selebar bahu, kedua lutut sedikit ditekuk, kedua tangan dirapatkan dan diluruskan ke depan untuk menyambut datangnya bola.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Posisi Kaki Passing Bawah',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Saat bersiap melakukan passing bawah bola voli, posisi kedua kaki dan lutut yang benar agar tubuh tetap seimbang adalah...',
    options: [
      { id: 'A', text: 'Kedua kaki dirapatkan dan lutut lurus kaku' },
      { id: 'B', text: 'Kedua kaki dibuka selebar bahu dan kedua lutut sedikit ditekuk' },
      { id: 'C', text: 'Berdiri dengan satu kaki dan kaki lain diangkat ke belakang' },
      { id: 'D', text: 'Kaki disilangkan agar badan lebih tinggi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Membuka kaki selebar bahu dengan lutut sedikit ditekuk memberikan keseimbangan yang kuat serta memudahkan kaki melangkah dan mendorong tubuh ke arah datangnya bola.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Posisi Lengan Saat Passing Bawah',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Mudah',
    text: 'Pada saat mengayunkan kedua lengan untuk melakukan passing bawah, kondisi siku yang tepat adalah...',
    options: [
      { id: 'A', text: 'Kedua siku ditekuk rapat ke samping badan' },
      { id: 'B', text: 'Kedua siku lurus dan rapat tidak ditekuk saat perkenaan bola' },
      { id: 'C', text: 'Hanya satu siku yang diluruskan, siku lainnya ditekuk' },
      { id: 'D', text: 'Kedua siku diangkat tinggi di atas kepala' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kedua lengan dan siku harus tetap lurus serta rapat agar bidang pantulan bola rata dan arah pantulan bola mudah dikendalikan ke teman satu tim.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Perkenaan Bola Passing Bawah',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgPerkenaanPassingBawah,
    imageAlt: 'Ilustrasi perkenaan bola voli pada kedua lengan bawah saat passing bawah',
    text: 'Perhatikan gambar perkenaan bola pada gerakan passing bawah di atas! Bagian lengan yang tepat untuk memantulkan bola voli agar pantulannya stabil dan tidak menyakitkan tangan adalah...',
    options: [
      { id: 'A', text: 'Ujung jari-jari tangan yang dikepalkan' },
      { id: 'B', text: 'Permukaan lengan bagian bawah di atas pergelangan tangan' },
      { id: 'C', text: 'Bagian siku dan lengan atas dekat bahu' },
      { id: 'D', text: 'Punggung telapak tangan bagian luar' },
    ],
    correctAnswer: 'B',
    explanation:
      'Perkenaan bola yang benar pada passing bawah adalah di permukaan datar lengan bagian bawah (sedikit di atas pergelangan tangan), bukan pada kepalan tangan atau siku.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Posisi Ibu Jari Saat Passing Bawah',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Ketika kedua telapak tangan disatukan untuk persiapan passing bawah, posisi kedua ibu jari yang benar adalah...',
    options: [
      { id: 'A', text: 'Disilangkan di atas punggung tangan' },
      { id: 'B', text: 'Sejajar dan berdampingan mengarah ke depan' },
      { id: 'C', text: 'Direnggangkan jauh ke samping kiri dan kanan' },
      { id: 'D', text: 'Disembunyikan di dalam genggaman jari' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kedua telapak tangan ditumpuk atau digenggam dengan kedua ibu jari sejajar berdampingan di bagian atas agar kedua lengan bawah membentuk bidang pantul yang rata.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Fungsi Passing Bawah',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Siti berdiri di area belakang lapangan saat tim lawan melakukan servis yang mengarah rendah ke depan perutnya. Teknik yang paling tepat digunakan Siti untuk menerima bola tersebut adalah...',
    options: [
      { id: 'A', text: 'Passing atas' },
      { id: 'B', text: 'Passing bawah' },
      { id: 'C', text: 'Smes lompat' },
      { id: 'D', text: 'Servis samping' },
    ],
    correctAnswer: 'B',
    explanation:
      'Passing bawah paling tepat digunakan untuk menerima bola yang datang rendah (setinggi pinggang atau dada ke bawah) seperti bola servis atau serangan lawan.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Gerak Ayunan Lengan Passing Bawah',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Saat melakukan passing bawah, ayunan kedua lengan tidak boleh terlalu tinggi melebihi bahu. Jika lengan diayunkan terlalu tinggi melewati kepala, akibat yang terjadi pada bola adalah...',
    options: [
      { id: 'A', text: 'Bola memantul lurus sempurna ke depan' },
      { id: 'B', text: 'Bola memantul ke belakang melewati kepala sendiri' },
      { id: 'C', text: 'Bola langsung jatuh di depan kaki tanpa memantul' },
      { id: 'D', text: 'Kecepatan bola menjadi berhenti di tempat' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ayunan lengan pada passing bawah maksimal setinggi bahu agar bola memantul ke depan atas. Jika diayunkan terlalu tinggi melewati kepala, bola akan memantul ke arah belakang.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Pengertian Passing Atas',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Teknik dasar permainan bola voli yang dilakukan untuk mengumpan bola dari atas kepala menggunakan ujung jari-jari kedua tangan disebut...',
    options: [
      { id: 'A', text: 'Passing bawah' },
      { id: 'B', text: 'Passing atas' },
      { id: 'C', text: 'Servis bawah' },
      { id: 'D', text: 'Passing samping' },
    ],
    correctAnswer: 'B',
    explanation:
      'Passing atas adalah teknik mengoper atau mengumpan bola yang datang tinggi di atas kepala dengan dorongan ujung jari-jari kedua tangan.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Bentuk Tangan & Jari Passing Atas',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgPassingAtasTangan,
    imageAlt: 'Ilustrasi posisi jari-jari tangan di atas dahi saat melakukan passing atas',
    text: 'Perhatikan gambar posisi tangan saat melakukan passing atas di atas! Bagaimana bentuk jari-jari kedua tangan yang benar ketika menerima dan mendorong bola pada teknik passing atas?',
    options: [
      { id: 'A', text: 'Jari-jari tangan dirapatkan dan dikepal kuat seperti meninju' },
      { id: 'B', text: 'Jari-jari tangan terbuka lebar dan agak lentur membentuk seperti mangkuk' },
      { id: 'C', text: 'Hanya telapak tangan bagian pangkal yang menyentuh bola' },
      { id: 'D', text: 'Kedua tangan disatukan dengan ibu jari saling mengunci' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada passing atas, jari-jari tangan dibuka agak renggang dan lentur membentuk cekungan seperti mangkuk (segitiga antara ibu jari dan telunjuk) untuk menerima serta mendorong bola dengan ujung jari.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Titik Perkenaan Bola Passing Atas',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Posisi bola yang paling tepat saat menyentuh ujung jari-jari tangan ketika melakukan passing atas adalah berada di...',
    options: [
      { id: 'A', text: 'Depan perut bagian bawah' },
      { id: 'B', text: 'Atas depan dahi (wajah)' },
      { id: 'C', text: 'Samping lutut kiri' },
      { id: 'D', text: 'Belakang punggung kepala' },
    ],
    correctAnswer: 'B',
    explanation:
      'Titik perkenaan bola passing atas yang tepat berada tepat di atas depan dahi sehingga pandangan mata tetap dapat mengawasi bola sekaligus melihat arah teman yang akan diumpan.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Perkenaan Jari Pada Bola Passing Atas',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Saat melakukan passing atas, bagian tangan yang menyentuh dan mendorong bola dengan lenting adalah...',
    options: [
      { id: 'A', text: 'Bagian punggung tangan' },
      { id: 'B', text: 'Seluruh bagian telapak tangan dengan keras hingga berbunyi' },
      { id: 'C', text: 'Ujung ruas jari-jari tangan secara lentur (terutama ibu jari, telunjuk, dan jari tengah)' },
      { id: 'D', text: 'Pergelangan tangan bagian dalam' },
    ],
    correctAnswer: 'C',
    explanation:
      'Bola pada passing atas didorong secara lenting menggunakan ruas-ruas ujung jari (bukan dipukul dengan telapak tangan agar tidak dianggap pelanggaran membawa/menangkap bola).',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Arah Pandangan Mata',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Pada saat bersiap melakukan passing bawah maupun passing atas, arah pandangan mata pemain yang benar adalah...',
    options: [
      { id: 'A', text: 'Menunduk melihat sepatu sendiri' },
      { id: 'B', text: 'Mengikuti arah datangnya bola dan sasaran umpan' },
      { id: 'C', text: 'Menoleh ke penonton di pinggir lapangan' },
      { id: 'D', text: 'Memejamkan mata saat bola datang' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pandangan mata harus selalu fokus mengikuti arah datangnya bola dan melihat posisi sasaran umpan agar perkenaan bola tepat dan operan akurat.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Gerak Lanjutan (Follow Through) Passing Atas',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgPassingAtasPostur,
    imageAlt: 'Ilustrasi postur tubuh keseluruhan siswa saat melakukan passing atas bola voli',
    text: 'Perhatikan gambar gerakan passing atas di atas! Setelah bola didorong ke atas dengan jari-jari tangan, gerakan lanjutan yang tepat pada lutut dan lengan adalah...',
    options: [
      { id: 'A', text: 'Lutut diluruskan bersamaan dengan kedua lengan mendorong lurus ke atas depan' },
      { id: 'B', text: 'Lutut ditekuk semakin dalam dan lengan ditarik ke bawah dada' },
      { id: 'C', text: 'Kedua kaki langsung melompat ke belakang' },
      { id: 'D', text: 'Lengan dijatuhkan ke samping sambil membalikkan badan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pada gerak lanjutan (follow through) passing atas, lutut yang semula ditekuk diluruskan bersama dorongan kedua lengan ke atas depan sehingga bola melambung tinggi dan terarah.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Kegunaan Utama Passing Atas',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Dalam permainan bola voli, teknik passing atas paling sering digunakan oleh pemain pengumpan (tosser) untuk...',
    options: [
      { id: 'A', text: 'Memulai pertandingan dari luar garis belakang' },
      { id: 'B', text: 'Menyajikan umpan lambung yang akurat kepada teman untuk melakukan serangan' },
      { id: 'C', text: 'Menghalangi bola di atas net dengan kedua telapak tangan rapat' },
      { id: 'D', text: 'Mengambil bola yang hampir menyentuh lantai lapangan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Passing atas menghasilkan kontrol bola yang sangat akurat sehingga sering digunakan untuk menyajikan umpan matang yang melambung kepada teman untuk melakukan serangan.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Analisis Kesalahan Teknik Passing Bawah',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Budi berlatih passing bawah bersama temannya, tetapi bola hasil passing Budi selalu melenceng ke samping kiri dan sulit dikendalikan. Setelah diamati guru, penyebab kesalahan yang paling mungkin terjadi adalah...',
    options: [
      { id: 'A', text: 'Budi menekuk kedua lututnya sebelum bola datang' },
      { id: 'B', text: 'Kedua lengan Budi tidak sejajar dan perkenaan bola hanya mengenai satu sisi lengan' },
      { id: 'C', text: 'Budi membuka kedua kakinya selebar bahu' },
      { id: 'D', text: 'Pandangan mata Budi terus mengarah ke bola' },
    ],
    correctAnswer: 'B',
    explanation:
      'Bola yang melenceng ke samping terjadi karena kedua lengan tidak sejajar atau perkenaan bola hanya mengenai salah satu lengan, bukan di bidang datar kedua lengan bawah.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Pemilihan Teknik Sesuai Ketinggian Bola',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Saat bermain voli mini, bola melambung tinggi tepat menuju ke atas kepala Dayu dengan kecepatan pelan. Agar bola dapat diumpankan kembali dengan rapi dan akurat ke temannya, teknik dasar yang sebaiknya dipilih Dayu adalah...',
    options: [
      { id: 'A', text: 'Passing bawah dengan melompat tinggi' },
      { id: 'B', text: 'Passing atas dengan kedua ujung jari di atas dahi' },
      { id: 'C', text: 'Menangkap bola terlebih dahulu lalu melemparnya' },
      { id: 'D', text: 'Menendang bola ke arah teman' },
    ],
    correctAnswer: 'B',
    explanation:
      'Untuk bola yang datang melambung tinggi dan pelan di atas kepala, passing atas jauh lebih efektif dan akurat. Menangkap atau melempar bola dalam permainan voli merupakan pelanggaran.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Pemanasan & Keselamatan Bermain Voli',
    elemen: 'Bergaya Hidup Aktif',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Sebelum berlatih passing atas dan passing bawah di lapangan, siswa kelas IV wajib melakukan pemanasan terutama pada pergelangan tangan, jari-jari, bahu, dan lutut dengan tujuan untuk...',
    options: [
      { id: 'A', text: 'Menghabiskan waktu jam pelajaran olahraga' },
      { id: 'B', text: 'Melemaskan otot dan sendi agar terhindar dari cedera saat latihan' },
      { id: 'C', text: 'Membuat tubuh cepat lelah sebelum permainan dimulai' },
      { id: 'D', text: 'Mengganti aturan permainan bola voli' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pemanasan mempersiapkan otot dan sendi (terutama jari tangan, pergelangan, bahu, dan lutut yang banyak bekerja saat passing) sehingga mengurangi risiko cedera dan membuat gerakan lebih lentur.',
  },

  // --- PILIHAN GANDA KOMPLEKS (3 SOAL) ---
  // Ketentuan: Kemungkinan lebih dari 1 pilihan jawaban benar, setiap soal memiliki 3 pilihan jawaban
  {
    id: 19,
    type: 'pgk',
    topic: 'Latihan Passing Berpasangan',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgLatihanBerpasangan,
    imageAlt: 'Ilustrasi dua siswa berlatih passing bawah dan passing atas secara berpasangan',
    text: 'Perhatikan gambar latihan passing berpasangan di atas! Pilihlah SEMUA pernyataan yang BENAR sesuai gambar latihan tersebut! (Pilihan benar bisa lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Siswa di sebelah kiri melakukan gerakan passing bawah dengan kedua lengan lurus ke depan',
      },
      {
        id: 'B',
        text: 'Siswa di sebelah kanan bersiap melakukan passing atas dengan mengangkat kedua tangan di atas dahi',
      },
      {
        id: 'C',
        text: 'Siswa di sebelah kiri memukul bola menggunakan satu kepalan tangan di atas kepala',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Sesuai gambar:\n- Siswa kiri melakukan passing bawah dengan posisi lutut rendah dan kedua lengan lurus rapat (A Benar).\n- Siswa kanan mengangkat kedua tangan dengan jari terbuka di atas dahi untuk menyambut bola dengan passing atas (B Benar).\n- Tidak ada gerakan memukul bola dengan satu kepalan tangan (C Salah).',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Ciri Teknik Passing Atas yang Benar',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Manakah pernyataan-pernyataan berikut yang merupakan ciri gerakan PASSING ATAS yang benar? (Pilihan jawaban benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Jari-jari tangan dibuka agak renggang membentuk seperti mangkuk di atas dahi' },
      { id: 'B', text: 'Kedua lengan diluruskan bersamaan dengan dorongan lutut saat melepas bola' },
      { id: 'C', text: 'Bola dipantulkan tepat di bagian lengan bawah dekat pergelangan tangan' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Ciri passing atas yang benar:\n- Jari-jari terbuka membentuk mangkuk di atas dahi (A Benar).\n- Lengan dan lutut ikut meluruskan untuk mendorong bola ke atas depan (B Benar).\n- Memantulkan bola di lengan bawah adalah teknik passing bawah, bukan passing atas (C Salah).',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Sikap Sportif & Kerja Sama Tim',
    elemen: 'Bergaya Hidup Aktif',
    levelKognitif: 'L2',
    difficulty: 'Mudah',
    text: 'Saat berlatih permainan bola voli secara berkelompok di sekolah, sikap kerja sama dan sportivitas yang baik ditunjukkan melalui perilaku berikut! (Pilihan jawaban benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Memberikan umpan passing yang terarah dan mudah diterima oleh teman satu tim' },
      { id: 'B', text: 'Memberi semangat saat teman melakukan kesalahan dalam melakukan passing' },
      { id: 'C', text: 'Memarahi teman di lapangan ketika bola gagal melewati net' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Sportivitas dan kerja sama tim dalam bola voli ditunjukkan dengan memberi umpan yang baik untuk teman (A Benar) dan saling menyemangati (B Benar). Memarahi teman bukanlah sikap sportif (C Salah).',
  },

  // --- PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL) ---
  // Ketentuan: Setiap soal memiliki 3 pernyataan yang harus direspons Benar / Salah
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Langkah Pelaksanaan Passing Bawah',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Cermati langkah-langkah melakukan teknik dasar passing bawah dalam permainan bola voli berikut ini. Tentukan kebenaran setiap pernyataan (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Sikap awal berdiri dengan kedua kaki dibuka selebar bahu dan kedua lutut sedikit ditekuk.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kedua lengan dirapatkan di depan badan dengan posisi siku tetap lurus.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Ayunan lengan saat melakukan passing bawah dihentakkan jauh ke belakang di atas kepala.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Kaki dibuka selebar bahu dan lutut ditekuk adalah sikap awal yang benar (BENAR).\n2. Kedua lengan dirapatkan dan siku lurus agar bidang pantul rata (BENAR).\n3. Ayunan lengan passing bawah hanya sampai setinggi bahu ke arah depan atas, bukan dihentakkan melewati kepala (SALAH).',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Langkah Pelaksanaan Passing Atas',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Perhatikan uraian gerak dasar teknik passing atas permainan bola voli berikut. Tentukan kebenaran dari masing-masing pernyataan (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Kedua tangan diangkat di atas dahi dengan siku agak ditekuk ke samping.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Bola didorong menggunakan ujung-ujung jari tangan yang terbuka dan lentur.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Saat melakukan passing atas, bola boleh ditangkap terlebih dahulu di dada baru dilemparkan.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Posisi tangan di atas dahi dengan siku membuka keluar merupakan sikap siap passing atas (BENAR).\n2. Dorongan bola dilakukan secara lentur menggunakan ujung jari (BENAR).\n3. Menangkap bola dan melemparnya merupakan pelanggaran dalam permainan bola voli (SALAH).',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Perbandingan Passing Bawah & Passing Atas',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Dalam permainan bola voli, pemain harus mampu membedakan kapan menggunakan passing bawah dan passing atas. Tentukan kebenaran pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Passing bawah cocok digunakan untuk menerima bola yang datang rendah atau di depan badan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Passing atas cocok digunakan untuk mengumpan bola yang datang melambung di atas kepala.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Passing bawah dan passing atas sama-sama menggunakan satu tangan saja saat memantulkan bola.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Passing bawah digunakan untuk bola rendah/datang ke arah depan badan (BENAR).\n2. Passing atas digunakan untuk bola melambung tinggi di atas kepala (BENAR).\n3. Teknik dasar passing bawah dan passing atas sama-sama mengutamakan kedua tangan bekerja bersamaan (SALAH).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Penerapan Teknik di Lapangan Bola Voli',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgLapanganVoli,
    imageAlt: 'Ilustrasi lapangan permainan bola voli lengkap dengan net dan garis lapangan',
    text: 'Perhatikan gambar lapangan permainan bola voli di atas! Tentukan kebenaran dari masing-masing pernyataan mengenai permainan dan penggunaan teknik passing di lapangan bola voli (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Kedua tim dipisahkan oleh sebuah net yang terbentang di tengah lapangan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Setiap tim berusaha mengoper bola menggunakan teknik passing agar tidak jatuh menyentuh lantai lapangan sendiri.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Dalam satu rangkaian serangan sebelum melewati net, satu tim bebas memainkan bola sebanyak 6 kali sentuhan.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Lapangan bola voli dibatasi net di bagian tengah untuk memisahkan dua tim (BENAR).\n2. Tujuan passing adalah menjaga bola tetap hidup di udara dan membangun serangan agar tidak jatuh di lapangan sendiri (BENAR).\n3. Setiap tim maksimal hanya diperbolehkan melakukan 3 kali sentuhan sebelum menyeberangkan bola melewati net, bukan 6 kali (SALAH).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Perkenaan Bola & Kesalahan Umum',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Seorang siswa ingin memperbaiki hasil pantulan bola agar arahnya lurus dan mudah diterima teman. Tentukan kebenaran pernyataan evaluasi teknik berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Jika bola mengenai kepalan jari saat passing bawah, arah pantulan bola menjadi tidak terarah dan sulit dikontrol.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Menekuk siku saat perkenaan bola pada passing bawah akan membuat pantulan bola meluncur ke arah wajah atau belakang.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Memukul bola dengan telapak tangan terbuka keras saat passing atas adalah cara terbaik agar bola melambung tenang.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Kepalan tangan permukaannya tidak rata sehingga pantulan bola menjadi liar (BENAR).\n2. Siku yang ditekuk membuat bidang pantul miring ke arah wajah/belakang (BENAR).\n3. Passing atas harus mendorong bola dengan lenting memakai ujung jari, bukan memukul dengan telapak tangan (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Variasi Latihan Passing',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Untuk melatih keterampilan passing bawah dan passing atas pada siswa kelas IV, guru PJOK memberikan berbagai latihan bertahap. Tentukan kebenaran pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Melambungkan bola ke atas sendiri lalu memantulkannya dengan kedua lengan merupakan latihan dasar passing bawah.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Berlatih passing atas ke arah dinding atau berpasangan dengan teman dapat melatih ketepatan arah umpan.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Latihan passing bola voli sebaiknya dilakukan sambil menutup mata agar lebih peka terhadap bola.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Latihan individu melambungkan dan memantulkan bola melatih perkenaan bola yang stabil (BENAR).\n2. Latihan ke dinding atau berpasangan melatih ketepatan arah pantulan bola (BENAR).\n3. Mata harus selalu terbuka dan fokus memantau arah bola demi ketepatan dan keselamatan (SALAH).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Gerak Kaki & Keseimbangan Tubuh',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Perhatikan peran kaki dan posisi tubuh ketika bergerak mengejar bola dalam permainan bola voli. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Pemain perlu melangkahkan kaki ke arah datangnya bola terlebih dahulu sebelum melakukan passing.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Dorongan dari pelurusan lutut membantu menambah tenaga pantulan bola pada passing bawah maupun passing atas.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Kedua kaki harus selalu menempel diam di lantai dan dilarang bergeser selama permainan berlangsung.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Gerak langkah kaki (footwork) menuju posisi bola memastikan titik perkenaan selalu tepat di depan badan (BENAR).\n2. Pelurusan lutut memberi tenaga dorongan tambahan yang halus pada bola (BENAR).\n3. Pemain voli harus lincah berpindah tempat mengejar bola di daerah lapangannya (SALAH).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Kombinasi Gerak Lokomotor, Nonlokomotor, & Manipulatif',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Dalam pembelajaran PJOK Kurikulum Merdeka, teknik passing bola voli menggabungkan gerak lokomotor, nonlokomotor, dan manipulatif. Tentukan kebenaran pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Berlari kecil atau melangkah mendekati arah datangnya bola termasuk gerak lokomotor.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Menekuk lutut dan mengayunkan kedua lengan di tempat tanpa berpindah posisi merupakan gerak nonlokomotor.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Memantulkan dan mengumpan bola voli dengan lengan atau jari tidak termasuk gerak manipulatif.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Melangkah/berlari berpindah tempat adalah gerak lokomotor (BENAR).\n2. Menekuk lutut dan mengayun lengan di tempat adalah gerak nonlokomotor (BENAR).\n3. Gerakan mengontrol atau memantulkan objek seperti bola voli justru merupakan gerak manipulatif (SALAH).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Aturan Dasar & Etika Latihan Bola Voli',
    elemen: 'Bergaya Hidup Aktif',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Siswa kelas IV SD Negeri 1 Airkuning sedang mengikuti praktik permainan bola voli mini di halaman sekolah. Tentukan kebenaran setiap pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Setiap siswa mengenakan pakaian olahraga dan sepatu olahraga yang nyaman demi keselamatan saat bergerak.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Setelah selesai berlatih passing, siswa melakukan pendinginan (cooling down) dan merapikan bola ke tempatnya.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Bola voli boleh ditendang dengan keras ke arah teman saat sedang antre latihan passing.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Pakaian dan sepatu olahraga mencegah terpeleset dan menjaga keamanan tubuh (BENAR).\n2. Pendinginan mengembalikan kondisi otot dan merapikan alat melatih tanggung jawab (BENAR).\n3. Menendang bola voli ke arah teman membahayakan keselamatan serta dapat merusak bola (SALAH).',
  },
];
