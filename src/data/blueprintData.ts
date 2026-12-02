import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase B (Kelas IV) Mata Pelajaran PJOK
 * Lingkup Materi: Teknik Dasar Permainan Bola Voli (Passing Atas dan Passing Bawah)
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal PJOK Kelas IV Kurikulum Merdeka
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal pengertian teknik dasar passing bawah dalam permainan bola voli.',
    indikatorSoal:
      'Disajikan deskripsi gerakan mengoper bola menggunakan kedua lengan bagian bawah, peserta didik dapat menentukan nama teknik dasar bola voli dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi sikap tubuh dan posisi lengan saat melakukan passing bawah.',
    indikatorSoal:
      'Disajikan gambar sikap tubuh dan posisi lengan siswa saat passing bawah, peserta didik dapat mengidentifikasi teknik dasar bola voli yang diperagakan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memahami posisi kaki dan lutut yang benar untuk menjaga keseimbangan saat passing bawah.',
    indikatorSoal:
      'Disajikan pernyataan tentang sikap siap passing bawah, peserta didik dapat menentukan posisi kaki dan lutut yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan posisi siku dan lengan yang lurus saat perkenaan bola pada passing bawah.',
    indikatorSoal:
      'Disajikan situasi gerak ayunan lengan passing bawah, peserta didik dapat menentukan kondisi siku yang benar agar pantulan bola rata.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi titik perkenaan bola yang benar pada lengan saat passing bawah.',
    indikatorSoal:
      'Disajikan gambar perkenaan bola voli pada lengan bawah, peserta didik dapat menentukan bagian lengan yang tepat untuk memantulkan bola.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengetahui posisi penyatuan kedua tangan dan ibu jari pada passing bawah.',
    indikatorSoal:
      'Disajikan penjelasan sikap menyatukan kedua telapak tangan saat passing bawah, peserta didik dapat menentukan posisi kedua ibu jari yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan penggunaan teknik passing bawah sesuai situasi arah datangnya bola.',
    indikatorSoal:
      'Disajikan kasus penerimaan bola servis yang datang rendah di depan badan, peserta didik dapat menentukan teknik dasar yang paling tepat digunakan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memahami batas ayunan lengan saat melakukan passing bawah agar arah bola terkontrol.',
    indikatorSoal:
      'Disajikan kasus ayunan lengan passing bawah yang melewati tinggi kepala, peserta didik dapat menentukan akibat yang terjadi pada arah pantulan bola.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal pengertian teknik dasar passing atas dalam permainan bola voli.',
    indikatorSoal:
      'Disajikan deskripsi gerakan mengumpan bola dari atas kepala memakai ujung jari kedua tangan, peserta didik dapat menentukan nama teknik dasar tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi bentuk tangan dan jari saat melakukan passing atas.',
    indikatorSoal:
      'Disajikan gambar posisi tangan di atas dahi, peserta didik dapat menentukan bentuk jari-jari tangan yang benar saat menerima dan mendorong bola pada passing atas.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan titik posisi bola saat melakukan passing atas.',
    indikatorSoal:
      'Disajikan pertanyaan mengenai posisi bola terhadap anggota tubuh saat passing atas, peserta didik dapat menentukan letak perkenaan bola yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan sentuhan ujung ruas jari yang lentur dalam passing atas.',
    indikatorSoal:
      'Disajikan pilihan bagian tangan yang menyentuh bola, peserta didik dapat menentukan bagian jari yang tepat untuk mendorong bola secara lenting pada passing atas.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengetahui arah pandangan mata yang benar saat melakukan passing bola voli.',
    indikatorSoal:
      'Disajikan konteks bersiap menerima bola, peserta didik dapat menentukan arah pandangan mata yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan gerak lanjutan (follow through) lutut dan lengan pada passing atas.',
    indikatorSoal:
      'Disajikan gambar postur passing atas, peserta didik dapat menentukan gerak lanjutan lutut dan lengan setelah bola didorong.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan fungsi utama teknik passing atas dalam permainan bola voli.',
    indikatorSoal:
      'Disajikan peran pengumpan dalam permainan bola voli, peserta didik dapat menentukan kegunaan utama teknik passing atas.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis penyebab kesalahan arah pantulan bola pada teknik passing bawah.',
    indikatorSoal:
      'Disajikan studi kasus hasil passing bawah yang selalu melenceng ke samping, peserta didik dapat menganalisis penyebab kesalahan teknik tersebut.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi dan memilih teknik passing yang tepat berdasarkan ketinggian dan kecepatan bola.',
    indikatorSoal:
      'Disajikan situasi bola melambung tinggi tepat di atas kepala, peserta didik dapat memilih teknik passing yang paling efektif dan sesuai aturan permainan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Bergaya Hidup Aktif',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pentingnya pemanasan sebelum berlatih teknik dasar bola voli.',
    indikatorSoal:
      'Disajikan situasi sebelum praktik passing atas dan passing bawah, peserta didik dapat menentukan tujuan utama melakukan pemanasan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi kombinasi teknik passing bawah dan passing atas dalam latihan berpasangan.',
    indikatorSoal:
      'Disajikan gambar dua siswa berlatih passing berpasangan, peserta didik dapat memilih semua pernyataan yang benar mengenai teknik yang diperagakan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi ciri-ciri pelaksanaan teknik passing atas yang benar.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang gerakan passing, peserta didik dapat memilih semua ciri teknik passing atas yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Bergaya Hidup Aktif',
    tujuanPembelajaran:
      'Peserta didik dapat menunjukkan sikap sportif dan kerja sama saat berlatih permainan bola voli.',
    indikatorSoal:
      'Disajikan tiga contoh perilaku di lapangan, peserta didik dapat memilih semua sikap yang mencerminkan sportivitas dan kerja sama tim.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi urutan dan posisi tubuh pada pelaksanaan teknik passing bawah.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang sikap kaki, lengan, dan ayunan passing bawah, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi posisi tangan, jari, dan aturan sentuhan bola pada passing atas.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai pelaksanaan teknik passing atas, peserta didik dapat menentukan kebenaran (Benar/Salah) dari masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan fungsi dan cara pelaksanaan antara passing bawah dan passing atas.',
    indikatorSoal:
      'Disajikan tiga pernyataan perbandingan passing bawah dan passing atas, peserta didik dapat menilai kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat memahami penerapan teknik passing dan aturan dasar permainan di lapangan bola voli.',
    indikatorSoal:
      'Disajikan gambar lapangan bola voli dan tiga pernyataan aturan permainan serta penggunaan passing, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pengaruh kesalahan perkenaan bola dan sikap lengan terhadap hasil pantulan passing.',
    indikatorSoal:
      'Disajikan tiga pernyataan evaluasi kesalahan umum dalam passing bawah dan passing atas, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali variasi latihan dasar untuk meningkatkan ketepatan passing bawah dan passing atas.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai bentuk latihan passing individu, berpasangan, dan fokus pandangan, peserta didik dapat menilai kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memahami peran gerak kaki dan dorongan lutut dalam mendukung keakuratan passing.',
    indikatorSoal:
      'Disajikan tiga pernyataan terkait gerak langkah kaki dan dorongan lutut saat passing, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis kombinasi pola gerak dasar lokomotor, nonlokomotor, dan manipulatif pada teknik passing bola voli.',
    indikatorSoal:
      'Disajikan tiga pernyataan pengelompokan gerak dasar pada teknik passing bola voli, peserta didik dapat menganalisis kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Bergaya Hidup Aktif',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan keselamatan, etika latihan, dan tanggung jawab selama pembelajaran permainan bola voli.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang persiapan perlengkapan, pendinginan, dan etika berlatih bola voli, peserta didik dapat menentukan kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu mempraktikkan dan memahami konsep ${q.topic} dalam permainan bola voli.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('pemanasan') || t.includes('sportif') || t.includes('etika')) {
    return 'Bergaya Hidup Aktif';
  }
  if (t.includes('fungsi') || t.includes('kesalahan') || t.includes('pemilihan') || t.includes('perbandingan') || t.includes('lapangan') || t.includes('berpasangan')) {
    return 'Belajar Melalui Gerak';
  }
  return 'Terampil Bergerak';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
