const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

const slideIndicator = document.getElementById('slide-indicator');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) {
      slide.classList.add('active');
    }
  });

  if (slideIndicator) {
    slideIndicator.textContent = `${index + 1} / ${slides.length}`;
  }
}

// PENGATURAN MUSIK LATAR
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.textContent = '🔇 Musik: OFF';
    isPlaying = false;
  } else {
    bgMusic.play();
    musicBtn.textContent = '🎵 Musik: ON';
    isPlaying = true;
  }
});

// Tombol "Buka Kejutan" -> pindah slide + ledakan emoji + play musik otomatis!
document.getElementById('start-btn').addEventListener('click', () => {
  currentSlide = 1;
  showSlide(currentSlide);
  launchEmojis();

  bgMusic.play().then(() => {
    isPlaying = true;
    musicBtn.textContent = '🎵 Musik: ON';
  }).catch(() => {});
});

// Semua tombol "Lanjut"
document.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
      currentSlide++;
      showSlide(currentSlide);
    }
  });
});

// Semua tombol "Kembali"
document.querySelectorAll('.prev-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentSlide > 0) {
      currentSlide--;
      showSlide(currentSlide);
    }
  });
});

// TOMBOL "MAU DONG!" YANG KABUR-KABURAN SEBELUM BISA DIKLAIM
const giftBtn = document.getElementById('gift-btn');
const runawayBtn = document.getElementById('runaway-btn');
const giftResult = document.getElementById('gift-result');

let dodgeCount = 0;
const dodgeTexts = [
  'Eits nggak kena! Coba lagi 😜',
  'Kecepatan tanganmu kurang cepet wlee 🏃‍♂️',
  'Hampir kena tuh! Klik lagi ✨',
  'Yakin mau ngejar terus? Ayo klik! 😂'
];

function dodgeGiftButton() {
  if (!giftBtn) return;
  if (dodgeCount < 4) { // Kabur 4 kali biar seru, setelah itu diam & bisa diklik!
    dodgeCount++;
    const randomX = (dodgeCount % 2 === 0 ? 1 : -1) * (80 + Math.floor(Math.random() * 60));
    const randomY = (dodgeCount % 2 === 0 ? -35 : 35);
    giftBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    if (giftResult) {
      giftResult.classList.remove('hidden');
      giftResult.textContent = dodgeTexts[(dodgeCount - 1) % dodgeTexts.length];
    }
  }
}

if (giftBtn) {
  giftBtn.addEventListener('mouseover', dodgeGiftButton);
  giftBtn.addEventListener('touchstart', dodgeGiftButton);

  giftBtn.addEventListener('click', () => {
    giftBtn.style.transform = 'translate(0px, 0px) scale(1.06)';
    if (giftResult) {
      giftResult.classList.remove('hidden');
      giftResult.textContent = 'Yeyy akhirnya ketangkep juga! Selamat, kamu dapet kupon bebas pilih makan enak bareng aku! 🍜✨';
    }
    giftBtn.textContent = 'Kado Berhasil Diklaim! 🎉';
    if (typeof launchEmojis === 'function') {
      launchEmojis();
    }
  });
}

if (runawayBtn) {
  runawayBtn.addEventListener('click', () => {
    if (giftResult) {
      giftResult.classList.remove('hidden');
      giftResult.textContent = 'Masa nggak mau? Kejar tombol "Mau Dong! 🎁" aja dong 😋';
    }
  });
}

function launchEmojis() {
  const emojis = ['💙', '🎉', '🎂', '✨', '🥳', '🎁'];
  for (let i = 0; i < 35; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.classList.add('floating-emoji');
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.animationDuration = (Math.random() * 2 + 2) + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }, i * 70);
  }
}

function launchEmojis() {
  const emojis = ['💙', '🎉', '🎂', '✨', '🥳', '🎁'];
  for (let i = 0; i < 35; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.classList.add('floating-emoji');
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.animationDuration = (Math.random() * 2 + 2) + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }, i * 70);
  }
}
// TIUP LILIN INTERAKTIF
const blowBtn = document.getElementById('blow-btn');
const flame = document.getElementById('flame');
const wishMsg = document.getElementById('wish-msg');

blowBtn.addEventListener('click', () => {
  flame.classList.add('out');
  blowBtn.textContent = 'Lilin Sudah Ditiup 🌬️✨';
  blowBtn.disabled = true;
  wishMsg.classList.remove('hidden');
  launchEmojis();
});
// AMPLOP SURAT & EFEK MESIN KETIK
const envelopeWrapper = document.getElementById('envelope-wrapper');
const envelope = document.getElementById('envelope');
const letterBox = document.getElementById('letter-box');
const typedLetter = document.getElementById('typed-letter');

// TULIS ISI SURAT KAMU DI SINI (pakai tanda ` di awal & akhir supaya bisa Enter/paragraf)
const letterMessage = `Untukmu yang genap menapaki usia tujuh belas pada dua puluh empat Desember,

Segala sesuatu dahulu berawal dari sosok kecil yang baru belajar menatap dunia—dengan tangis pertama yang pecah memecah sunyi, tawa mungil yang bening laksana embun pagi, serta langkah-langkah awal yang kelak menjadi pembuka bagi hikayat panjangmu. Di masa-masa ketika rasa ingin tahu meluap tanpa batas, ketika bermain tiada mengenal senja, dan kebahagiaan sesederhana itu seolah telah memenuhi seluruh cakrawala—di sanalah engkau perlahan mengenal arti sebutan ibuk dan bapak sebagai pelita pertama dalam hidupmu.

Kemudian waktu menuntunmu ke halaman putih-merah, masa hangat tatkala dunia mulai meluas ke luar beranda rumah. Jemari kecilmu mulai menggoreskan angan-angan polos di atas kertas, menjalin persahabatan yang tulus, lalu pulang dengan dada penuh riang membawa berlembar kisah harian yang selalu bikin rumah terasa hidup.

Langkahmu beranjak ke putih-biru, di mana sukma mulai meraba-raba jati diri. Adakalanya bimbang menyapa di persimpangan hal-hal yang belum pernah kau jumpai, namun ketekunanmu sebagai anak yang berhati luhur, rajin, dan berakal terang senantiasa menuntunmu berdiri lebih kokoh dari hari ke hari.

Hingga akhirnya engkau tiba di putih abu-abu menjelang tanggal dua puluh empat Desember ini. Betapa banyak peluh yang jatuh dalam senyap, letih yang kau simpan rapat-rapat, dan badai kecil yang kau taklukkan dengan tabah—semua itu mengantarkanmu tegak menapaki gerbang tujuh belas tahun.

Di usia yang genap menyentuh tujuh belas ini, biarlah doa-doa paling hening mengiringi setiap hembusan napasmu: semoga jiwamu senantiasa lapang, ragamu dijaga dalam teduh dan sehat walafiat, serta langkahmu kelak selalu berpulang pada cahaya dan kebaikan. Aku menatap perjalananmu dengan rasa haru yang dalam dan kebanggaan yang tak bertepi—sungguh, menjadi saksi tumbuh kembangmu hingga hari ini adalah anugerah yang amat kuistimewakan.

Selamat menyongsong tujuh belas tahun, duhai yang terkasih. Semoga semesta merestui setiap cita yang kau rajut.! ✨`;

let isLetterOpened = false;

envelopeWrapper.addEventListener('click', () => {
  if (isLetterOpened) return;
  isLetterOpened = true;

  // 1. Buka tutup amplop
  envelope.classList.add('open');

  // 2. Setelah tutup kebuka (0.7 detik), sembunyikan amplop & mulai ketik surat
  setTimeout(() => {
    envelopeWrapper.style.display = 'none';
    letterBox.classList.remove('hidden');
    typeWriter(letterMessage, 0);
  }, 700);
});

function typeWriter(text, index) {
  if (index < text.length) {
    typedLetter.textContent += text.charAt(index);
    setTimeout(() => typeWriter(text, index + 1), 38); // 38ms per huruf (makin kecil = makin cepat)
  }
}

const restartBtn = document.getElementById('restart-btn');
if (restartBtn) {
  restartBtn.addEventListener('click', () => {
    currentSlide = 0;
    showSlide(currentSlide);
  });
}
// JEJAK PARTIKEL BINTANG & HATI SAAT KURSOR BERGERAK
let lastSparkleTime = 0;
const sparkleIcons = ['✨', '💙', '⋆', '🩵'];

document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastSparkleTime < 65) return; // Batasi jarak kemunculan biar tetap mulus
  lastSparkleTime = now;

  const sparkle = document.createElement('span');
  sparkle.classList.add('cursor-sparkle');
  sparkle.textContent = sparkleIcons[Math.floor(Math.random() * sparkleIcons.length)];
  sparkle.style.left = `${e.clientX}px`;
  sparkle.style.top = `${e.clientY}px`;
  document.body.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 900);
});
// GENERATOR SALJU BIRU LEMBUT
const snowChars = ['❄', '✦', '·'];

setInterval(() => {
  const flake = document.createElement('span');
  flake.classList.add('snow-flake');
  flake.textContent = snowChars[Math.floor(Math.random() * snowChars.length)];
  flake.style.left = `${Math.random() * 100}vw`;
  flake.style.fontSize = `${Math.random() * 10 + 10}px`;
  const duration = Math.random() * 4 + 5; // 5 - 9 detik
  flake.style.animationDuration = `${duration}s`;

  document.body.appendChild(flake);
  setTimeout(() => flake.remove(), duration * 1000);
}, 320);
// KIRIM BALASAN KE WHATSAPP & SALIN PESAN
const sendReplyBtn = document.getElementById('send-reply-btn');
const copyReplyBtn = document.getElementById('copy-reply-btn');
const replyInput = document.getElementById('reply-input');
const copyStatus = document.getElementById('copy-status');

if (sendReplyBtn && replyInput) {
  sendReplyBtn.addEventListener('click', () => {
    const userText = replyInput.value.trim();
    if (!userText) {
      if (copyStatus) copyStatus.textContent = 'Tulis dulu pesan atau request kadonya ya 😄';
      return;
    }
    const phoneNumber = '6285156993970'; // Ganti dengan nomor WA kamu (awalan 62)
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(userText)}`;
    window.open(waUrl, '_blank');
  });
}

if (copyReplyBtn && replyInput) {
  copyReplyBtn.addEventListener('click', async () => {
    const textToCopy = replyInput.value.trim();
    if (!textToCopy) {
      if (copyStatus) copyStatus.textContent = 'Ketik dulu pesannya ya 😊';
      return;
    }

    try {
      await navigator.clipboard.writeText(textToCopy);
      if (copyStatus) copyStatus.textContent = 'Pesan berhasil disalin! ✅';
    } catch {
      replyInput.select();
      document.execCommand('copy');
      if (copyStatus) copyStatus.textContent = 'Pesan disalin! 📋';
    }
  });
}
// KEMBANG API MINI SETIAP KLIK LAYAR (SWEET SEVENTEEN)
const burstItems = ['💙', '✨', '17', '🎉', '🩵', '⭐'];

document.addEventListener('click', (e) => {
  // Jangan ganggu kalau lagi ngetik di input
  if (e.target.tagName === 'INPUT') return;

  for (let i = 0; i < 8; i++) {
    const particle = document.createElement('span');
    particle.classList.add('click-burst');
    particle.textContent = burstItems[Math.floor(Math.random() * burstItems.length)];

    const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.4 - 0.2);
    const distance = 45 + Math.random() * 45;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    particle.style.left = `${e.clientX}px`;
    particle.style.top = `${e.clientY}px`;
    particle.style.setProperty('--dx', `${dx}px`);
    particle.style.setProperty('--dy', `${dy}px`);

    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 850);
  }
});
// RAMALAN & FAKTA LUCU SWEET SEVENTEEN
const fortuneBtn = document.getElementById('fortune-btn');
const fortuneText = document.getElementById('fortune-text');

const sweet17Fortunes = [
  '✨ Level Up ke 17! Aura makin bersinar, senyum makin manis, smoga ga jadi bocilll kematian lagi, dan rezeki makin lancar!',
  '🍜 Ramalan 17 tahun: Hari ini bakal ditraktir makanan enak sama yang bikin web ini!',
  '🎂 Selamat 17 tahun! Semua impian & cita-citamu (itb muu) tahun besokk pelan-pelan bakal tercapai 💙',
  '😜 Fakta Sweet 17: Resmi makin dewasa, tapi bocill iniii tetep paling gemesin kalau lagi ketawaaa!',
  '🌟 Prediksi 24 Desember: Bakal dapet banyak doa baik dan kebahagiaan tak terduga!',
  '🎁 Bonus umur 17: Kupon bebas ngambek 0x + bebas pilih tempat nongkrong bareng akuuu!'
];

let lastFortuneIndex = -1;

if (fortuneBtn && fortuneText) {
  fortuneBtn.addEventListener('click', () => {
    let idx;
    do {
      idx = Math.floor(Math.random() * sweet17Fortunes.length);
    } while (idx === lastFortuneIndex && sweet17Fortunes.length > 1);

    lastFortuneIndex = idx;
    fortuneText.style.opacity = '0';
    setTimeout(() => {
      fortuneText.textContent = sweet17Fortunes[idx];
      fortuneText.style.opacity = '1';
    }, 150);
  });
}
  // POP-UP SERTIFIKAT SWEET 17
const certModal = document.getElementById('cert-modal');
const closeCertBtn = document.getElementById('close-cert-btn');

if (giftBtn && certModal) {
  giftBtn.addEventListener('click', () => {
    setTimeout(() => {
      certModal.classList.remove('hidden');
    }, 450);
  });
}

if (closeCertBtn && certModal) {
  closeCertBtn.addEventListener('click', () => {
    certModal.classList.add('hidden');
  });
}
// MEMORIAL MASA KECIL BERJALAN (5 TAHAP: BAYI -> KECIL -> SD -> SMP -> SMA)
const chapterTitleEl = document.getElementById('chapter-title');
const chapterIconEl = document.getElementById('chapter-icon');
const chapterTextEl = document.getElementById('chapter-text');
const chapterPhotoEl = document.getElementById('chapter-photo');
const photoFrameEl = document.getElementById('photo-frame');
const photoPlaceholderEl = document.getElementById('photo-placeholder');
const photoHintEl = document.getElementById('photo-hint');
const memorialBarEl = document.getElementById('memorial-bar');
const storyStageEl = document.getElementById('story-stage');
const prevChapterBtn = document.getElementById('prev-chapter-btn');
const nextChapterBtn = document.getElementById('next-chapter-btn');
const stepDots = document.querySelectorAll('#step-dots .dot');

const childhoodChapters = [
  {
    title: 'ini waktu kamu masi bayiii tauuu, inget ga??👶🍼',
    icon: '👶🍼',
    photo: 'images/bayi2.jpg',
    text: 'Semua berawal dari dirimu yang dulu begitu kecil, yang baru saja belajar menatap dunia. Dari tangis pertama, tawa polos, hingga langkah gontai yang perlahan membawamu sejauh ini.'
  },
  {
    title: 'ini waktu kamu balitaa baru tau kata ibuk dan ayah 🧸🎈',
    icon: '🧸🎈',
    photo: 'images/kecil.jpg',
    text: 'Dari rasa ingin tahu yang tak pernah habis, tawa saat bermain tanpa kenal lelah, hingga bahagia sederhana yang dulu terasa seluas dunia—kini semuanya hadir dalam sosok kecil yang baru belajar menyebut ibuk dan bapak.'
  },
  {
    title: 'masa merah putih dengan polosnyaaa🎒✏️',
    icon: '🎒✏️',
    photo: 'images/esde.jpg',
    text: 'Berawal dari seragam putih-merah yang kebesaran, jari-jari kecil yang belajar menuliskan cita-cita, teman-teman baru yang mewarnai hari, hingga wajah penuh antusias saat pulang membawa segudang cerita.'
  },
  {
    title: 'kisah kasih remaja biru putihhh 📘',
    icon: '📘🎧',
    photo: 'images/smp1.jpg',
    text: 'Di masa putih-biru ini, kamu mulai belajar mengenal dirimu sendiri. Meski sempat ragu menghadapi hal-hal baru, ketekunanmu sebagai anak yang rajin, pintar, dan berhati baik perlahan membentukmu menjadi pribadi yang makin tangguh.'
  },
  {
    title: 'Abu putih dan Tujuh Belas Penuh Cerita🎓💙',
    icon: '🎓💙',
    photo: 'images/sma1.jpg',
    text: 'Dari putih abu-abu menuju hari istimewamu di 24 Desember—ada banyak proses sunyi, lelah yang ditahan, dan langkah berani yang akhirnya mengantarkanmu resmi menginjak tujuh belas tahun. Di antara semua cerita itu, satu hal yang paling jelas: aku bangga luar biasa melihat siapa dirimu hari ini.'
  }
];

let currentChapter = 0;
let typingTimer = null;
let revealTimers = [];

function clearStoryTimers() {
  if (typingTimer) clearInterval(typingTimer);
  revealTimers.forEach((t) => clearTimeout(t));
  revealTimers = [];
}

function typeWriterSlow(el, fullText, speed = 28) {
  if (!el) return;
  el.textContent = '';
  let i = 0;

  typingTimer = setInterval(() => {
    el.textContent += fullText.charAt(i);
    i += 1;
    if (i >= fullText.length) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }, speed);
}

function loadChapterPhoto(photoFile, icon, index) {
  if (!chapterPhotoEl || !photoPlaceholderEl) return;

  if (chapterIconEl) chapterIconEl.textContent = icon;
  if (photoHintEl) photoHintEl.textContent = `Slot Foto ${index + 1}/5 (${photoFile})`;

  chapterPhotoEl.onload = () => {
    chapterPhotoEl.classList.remove('hidden');
    photoPlaceholderEl.classList.add('hidden');
  };

  chapterPhotoEl.onerror = () => {
    chapterPhotoEl.classList.add('hidden');
    photoPlaceholderEl.classList.remove('hidden');
  };

  chapterPhotoEl.src = photoFile;
}

function renderChapter(index) {
  if (!chapterTitleEl || !chapterTextEl || !storyStageEl) return;
  clearStoryTimers();

  const stepEls = storyStageEl.querySelectorAll('.step-item');
  stepEls.forEach((el) => el.classList.remove('show'));
  storyStageEl.classList.add('leaving');

  const t1 = setTimeout(() => {
    const data = childhoodChapters[index];
    chapterTitleEl.textContent = data.title;
    chapterTextEl.textContent = '';
    loadChapterPhoto(data.photo, data.icon, index);

    if (memorialBarEl) {
      const progress = ((index + 1) / childhoodChapters.length) * 100;
      memorialBarEl.style.width = `${progress}%`;
    }

    stepDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });

    if (prevChapterBtn) prevChapterBtn.disabled = index === 0;
    if (nextChapterBtn) {
      nextChapterBtn.textContent = index === childhoodChapters.length - 1
        ? 'Sampai di Usia 17 💙'
        : 'Lanjut Jalan 👣';
    }

    storyStageEl.classList.remove('leaving');

    // 1. Bingkai foto muncul duluan
    if (photoFrameEl) {
      revealTimers.push(setTimeout(() => photoFrameEl.classList.add('show'), 80));
    }

    // 2. Judul tahap menyusul pelan
    revealTimers.push(setTimeout(() => chapterTitleEl.classList.add('show'), 420));

    // 3. Teks cerita mengalir pelan
    revealTimers.push(setTimeout(() => {
      chapterTextEl.classList.add('show');
      typeWriterSlow(chapterTextEl, data.text, 28);
    }, 800));
  }, 260);

  revealTimers.push(t1);
}

// Mulai dari Tahap 1 (Bayi)
renderChapter(0);

if (prevChapterBtn) {
  prevChapterBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentChapter > 0) {
      currentChapter -= 1;
      renderChapter(currentChapter);
    }
  });
}

if (nextChapterBtn) {
  nextChapterBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentChapter < childhoodChapters.length - 1) {
      currentChapter += 1;
      renderChapter(currentChapter);
    }
  });
}
// JAR MENYALA DIPECAHKAN -> GULUNGAN KERTAS TERBUKA -> MENGETIK OTOMATIS
const glowJarBtn = document.getElementById('glow-jar-btn');
const jarStage = document.getElementById('jar-stage');
const scrollStage = document.getElementById('scroll-stage');
const scrollPaper = document.getElementById('scroll-paper');
const autoScrollText = document.getElementById('auto-scroll-text');
const scrollActions = document.getElementById('scroll-actions');
const replayScrollBtn = document.getElementById('replay-scroll-btn');

const midnightLetter = [
  'Untukmu yang baru sampai di usia 17,',
  '',
  'Terima kasih ya buat versi dirimu yang dulu kecil, buat setiap lelah yang sempat kamu tahan diam-diam, dan buat langkahmu yang nggak pernah benar-benar menyerah sampai hari ini, kamu hebat bangett bisa sampai di titik ini, aku tau itu semua ngga mudah banyak yang harus dipertaruhkan, banyak tangisan juga yang harus dikeluarkan. jangan lupa terus berterimakasih ke dirimu sendiri dan orang orang tersayang yang ada dan selalu support kamu.',
  '',
  'Dan terima kasih juga sudah hadir di bagian cerita hidupku yang sangat rumit sekali, aku tau dengan aku rasanya sama sekali ngga mudah dan mungkin nambah beban kamu, tapi kamu dengan gagahnya menantang semua itu dan dengan yakin berdiri di sampingku',
 
 
  'Semoga di 17 tahunmu, langitmu lebih sering cerah dan hatimu makin tenang. Selamat ulang tahun, ya 💙'
].join('\n');

let scrollTypeInterval = null;
let unrollTimeout = null;

function burstJarLight(x, y) {
  const glyphs = ['✦', '✧', '💙', '✨', '🩵'];
  for (let i = 0; i < 18; i += 1) {
    const el = document.createElement('span');
    el.classList.add('shatter-particle');
    el.textContent = glyphs[i % glyphs.length];
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    const angle = (Math.PI * 2 * i) / 18;
    const radius = 55 + Math.random() * 75;
    el.style.setProperty('--tx', `${Math.cos(angle) * radius}px`);
    el.style.setProperty('--ty', `${Math.sin(angle) * radius - 25}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
}

function startScrollLetter() {
  if (!scrollStage || !scrollPaper || !autoScrollText) return;

  if (scrollTypeInterval) clearInterval(scrollTypeInterval);
  if (unrollTimeout) clearTimeout(unrollTimeout);

  autoScrollText.textContent = '';
  scrollPaper.classList.remove('unrolled');
  if (scrollActions) scrollActions.classList.add('is-hidden');

  scrollStage.classList.remove('is-hidden');

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      scrollPaper.classList.add('unrolled');
    });
  });

  unrollTimeout = setTimeout(() => {
    let idx = 0;
    scrollTypeInterval = setInterval(() => {
      autoScrollText.textContent += midnightLetter.charAt(idx);
      idx += 1;
      if (idx >= midnightLetter.length) {
        clearInterval(scrollTypeInterval);
        scrollTypeInterval = null;
        if (scrollActions) scrollActions.classList.remove('is-hidden');
      }
    }, 32);
  }, 650);
}

if (glowJarBtn && jarStage) {
  glowJarBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = glowJarBtn.getBoundingClientRect();
    burstJarLight(rect.left + rect.width / 2, rect.top + rect.height / 2);

    jarStage.classList.add('shattering');
    setTimeout(() => {
      jarStage.classList.add('is-hidden');
      startScrollLetter();
    }, 420);
  });
}

if (replayScrollBtn) {
  replayScrollBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startScrollLetter();
  });
}
// ==========================================
// SLIDE 10 LENTERA: ANIMASI & TOMBOL DI DALAM SLIDE 10 SAJA
(function () {
  const finaleSlide = document.getElementById('slide-lantern-finale');
  if (!finaleSlide) return;

  const lanterns = Array.from(finaleSlide.querySelectorAll('.sky-lantern'));
  const links = Array.from(finaleSlide.querySelectorAll('.star-link'));
  const caption = document.getElementById('lantern-wish-caption');
  const replayBtn = document.getElementById('replay-lanterns-btn');
  const restartBtn = document.getElementById('restart-first-slide-btn');
  let timers = [];

  function clearLanternTimers() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  }

  function runLanternShow() {
    clearLanternTimers();
    if (caption) {
      caption.textContent = 'Ketuk lentera mana saja di langit untuk melihat harapan kecilnya ✨';
    }
    lanterns.forEach((l) => l.classList.remove('is-lit', 'is-selected'));
    links.forEach((p) => p.classList.remove('is-lit'));

    [1, 2, 3, 4, 5].forEach((step, idx) => {
      const t = setTimeout(() => {
        lanterns
          .filter((l) => Number(l.dataset.step) === step)
          .forEach((l) => l.classList.add('is-lit'));
        links
          .filter((p) => Number(p.dataset.step) === step)
          .forEach((p) => p.classList.add('is-lit'));
      }, idx * 400 + 150);
      timers.push(t);
    });
  }

  lanterns.forEach((lantern) => {
    lantern.addEventListener('click', function () {
      lanterns.forEach((l) => l.classList.remove('is-selected'));
      lantern.classList.add('is-lit', 'is-selected');
      if (caption && lantern.dataset.wish) {
        caption.textContent = `“${lantern.dataset.wish}”`;
      }
    });
  });

 const indicator = document.getElementById('slide-indicator');

  function syncIndicatorToFinale() {
    const allSlides = Array.from(document.querySelectorAll('.slide'));
    const idx = allSlides.indexOf(finaleSlide);
    if (indicator && idx >= 0) {
      indicator.textContent = `${idx + 1} / ${allSlides.length}`;
    }
  }

  if (replayBtn) {
    replayBtn.addEventListener(
      'click',
      function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') {
          e.stopImmediatePropagation();
        }
        syncIndicatorToFinale();
        runLanternShow();
      },
      true
    );
  }

  if (restartBtn) {
    restartBtn.addEventListener(
      'click',
      function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') {
          e.stopImmediatePropagation();
        }
        window.location.href = window.location.pathname;
      },
      true
    );
  }

  const observer = new MutationObserver(() => {
    const shown =
      finaleSlide.classList.contains('active') ||
      window.getComputedStyle(finaleSlide).display !== 'none';
    if (shown && !finaleSlide.dataset.lanternStarted) {
      finaleSlide.dataset.lanternStarted = 'true';
      syncIndicatorToFinale();
      runLanternShow();
    } else if (!shown) {
      delete finaleSlide.dataset.lanternStarted;
    }
 });
  observer.observe(finaleSlide, { attributes: true, attributeFilter: ['class', 'style'] });
})();
