/* ---------- Profile ----------
 * Fill these in. Anything left empty is hidden on the site.
 */
export const profile = {
  name: 'Cenk Kıran',
  email: 'cenk33m@gmail.com',
  github: '',
  linkedin: '',
  cv: '', // e.g. '/cenk-kiran-cv.pdf' (put the file in /public)
  city: '',
  age: 21,
  university: '', // e.g. 'Orta Doğu Teknik Üniversitesi'
  year: { en: '', tr: '' }, // e.g. { en: '3rd year', tr: '3. sınıf' }
  lookingFor: { en: '', tr: '' }, // e.g. { en: 'Internship — embedded systems, DSP', tr: 'Staj — gömülü sistemler, DSP' }
};

/* ---------- UI text ---------- */
export const ui = {
  nav: {
    about: { en: 'About', tr: 'Hakkımda' },
    projects: { en: 'Projects', tr: 'Projeler' },
    experience: { en: 'Experience', tr: 'Deneyim' },
    contact: { en: 'Contact', tr: 'İletişim' },
  },
  hero: {
    hello: { en: "Hi, I'm Cenk.", tr: 'Merhaba, ben Cenk.' },
    tagline: {
      en: ['I process signals ', 'inside the device', ' and carry them out with software.'],
      tr: ['Sinyali ', 'cihazın içinde', ' işliyor, yazılımla dünyaya taşıyorum.'],
    },
    roles: { en: 'Electrical & Electronics · Embedded · Software', tr: 'Elektrik-Elektronik · Gömülü sistemler · Yazılım' },
    explore: { en: 'Explore projects', tr: 'Projeleri keşfet' },
    intro: {
      en: "I study Electrical & Electronics Engineering and I build software. I'm one of the co-founders of Er Eğitim, where I write the backend of a learning platform that works with sensor-equipped devices.",
      tr: "Elektrik-elektronik mühendisliği okuyorum ve yazılım geliştiriyorum. Er Eğitim'in kurucu ortaklarından biriyim; orada sensörlü cihazlarla çalışan bir eğitim platformunun backend'ini yazıyorum.",
    },
    focus: {
      en: "What interests me most today is where embedded systems meet signal processing: making sense of the data a device collects while it's still inside the device.",
      tr: 'Bugün en çok ilgilendiğim şey gömülü sistemlerle sinyal işlemenin buluştuğu yer: bir cihazın topladığı veriyi, daha cihazın içindeyken anlamlı hâle getirmek.',
    },
    contact: { en: 'Get in touch', tr: 'Benimle iletişime geç' },
    cv: { en: 'Download CV', tr: "CV'yi indir" },
    age: { en: 'years old', tr: 'yaşında' },
    photoAlt: { en: 'Portrait of Cenk Kıran', tr: 'Cenk Kıran portresi' },
  },
  about: {
    title: { en: 'About', tr: 'Hakkımda' },
    paragraphs: [
      {
        en: "While studying engineering, I took software just as seriously. I've built web and mobile apps, set up and run my own servers, and shipped an app to the Play Store. I like taking an idea all the way from the first sketch to production.",
        tr: "Mühendislik okurken yazılıma da aynı ciddiyetle başladım. Web ve mobil uygulamalar yazdım, sunucularımı kendim kurdum, bir uygulamayı Play Store'da yayına aldım. Bir fikri baştan sona, canlıya çıkana kadar götürmeyi seviyorum.",
      },
      {
        en: 'At Er Eğitim the two sides finally came together. In Cibik, devices send measurements and the system I wrote receives, processes and delivers that data to users. That project showed me that working on the boundary between hardware and software is what I enjoy most.',
        tr: "Er Eğitim'de bu iki taraf ilk kez gerçekten birleşti. Cibik'te cihazlar ölçüm gönderiyor, benim yazdığım sistem bu veriyi alıp işliyor ve kullanıcıya ulaştırıyor. Bu projede donanımla yazılımın arasındaki sınırda çalışmanın bana en çok keyif veren şey olduğunu fark ettim.",
      },
      {
        en: "Now I'm moving toward the hardware side of that boundary: embedded firmware, digital filters, FFT and real-time signal processing. My goal is to become an engineer who can process a signal right where it's first captured.",
        tr: 'Şimdi bu sınırın donanım tarafına doğru ilerliyorum: gömülü firmware, sayısal filtreler, FFT ve gerçek zamanlı sinyal işleme. Hedefim, sinyali ilk dokunduğu yerde işleyebilen bir mühendis olmak.',
      },
    ],
    studying: { en: 'Studying', tr: 'Okuyorum' },
    degree: { en: 'Electrical & Electronics Eng.', tr: 'Elektrik-Elektronik Müh.' },
    working: { en: 'Working', tr: 'Çalışıyorum' },
    workingValue: { en: 'Co-founder, Er Eğitim', tr: 'Kurucu ortak, Er Eğitim' },
    learning: { en: 'Learning', tr: 'Öğreniyorum' },
    learningValue: { en: 'Embedded systems, DSP, FPGA', tr: 'Gömülü sistemler, DSP, FPGA' },
    looking: { en: 'Looking for', tr: 'Arıyorum' },
  },
  projects: {
    title: { en: "What I've worked on", tr: 'Üzerinde çalıştıklarım' },
    subtitle: {
      en: 'Hardware, software and the place where they meet.',
      tr: 'Donanım, yazılım ve ikisinin buluştuğu yer.',
    },
    allOnGithub: { en: 'All on GitHub →', tr: "Tümü GitHub'da →" },
    role: { en: 'My role', tr: 'Rolüm' },
    open: { en: 'View project', tr: 'Projeyi incele' },
    code: { en: 'Code', tr: 'Kod' },
  },
  experience: {
    title: { en: 'Experience', tr: 'Deneyim' },
    tools: {
      en: 'Tools I use: C/C++, C#/.NET, TypeScript, React, Flutter, PostgreSQL, Docker, Linux, MQTT. From coursework: circuit analysis, analog and digital electronics, signals and systems, control.',
      tr: 'Kullandığım araçlar: C/C++, C#/.NET, TypeScript, React, Flutter, PostgreSQL, Docker, Linux, MQTT. Derslerden: devre analizi, analog/sayısal elektronik, sinyaller ve sistemler, kontrol.',
    },
  },
  contact: {
    title: {
      en: 'Write to me about an internship, a project, or just a question.',
      tr: 'Bir staj, bir proje ya da sadece bir soru için yazabilirsin.',
    },
  },
};

/* ---------- Projects ----------
 * color: card background (white text sits on it). planned: dashed "coming next" card.
 * Optional per project: image (import a screenshot), link, github.
 */
export const projects = [
  {
    name: 'Cibik',
    color: '#1d3b2c',
    tags: [
      { en: 'Hardware + software', tr: 'Donanım + yazılım' },
      { en: 'Er Eğitim', tr: 'Er Eğitim' },
      { en: '2025 —', tr: '2025 —' },
    ],
    description: {
      en: 'A platform that teaches people to grow plants. Sensor-equipped devices send measurements over MQTT; the event-driven .NET 9 backend I wrote processes that data and carries it to the mobile app and an AI assistant.',
      tr: 'Bitki yetiştirmeyi öğreten bir platform. Sensörlü cihazlar MQTT ile ölçüm gönderiyor; .NET 9 ile yazdığım olay güdümlü backend bu veriyi işleyip mobil uygulamaya ve yapay zekâ asistanına taşıyor.',
    },
    role: { en: 'Backend architecture and development', tr: 'Backend mimarisi ve geliştirme' },
    stack: ['.NET 9', 'MQTT', 'RabbitMQ', 'PostgreSQL', 'OpenAI'],
  },
  {
    name: { en: 'Smart plant monitoring', tr: 'Akıllı bitki izleme' },
    color: '#262c40',
    tags: [
      { en: 'Hardware + software', tr: 'Donanım + yazılım' },
      { en: 'IoT', tr: 'IoT' },
    ],
    description: {
      en: "An IoT project that collects sensor data, sends it as telemetry and tracks the plant's condition.",
      tr: 'Sensör verisini toplayıp telemetri olarak gönderen, bitkinin durumunu izleyen bir IoT projesi.',
    },
    stack: ['Sensors', 'MQTT', 'Telemetry'],
  },
  {
    name: 'Truth or Dare AI',
    color: '#45203a',
    tags: [
      { en: 'Live', tr: 'Yayında' },
      { en: 'Play Store', tr: 'Play Store' },
    ],
    description: {
      en: 'A mobile app that generates prompts with AI, with sign-in and a subscription system, published on the Play Store.',
      tr: "Soruları yapay zekâyla üreten, giriş ve abonelik sistemi olan, Play Store'da yayınlanmış bir mobil uygulama.",
    },
    stack: ['Firebase', 'RevenueCat', 'Adapty', 'AI'],
  },
  {
    name: 'PromptSharper',
    color: '#3a321d',
    tags: [
      { en: 'Software', tr: 'Yazılım' },
      { en: 'LLM', tr: 'LLM' },
    ],
    description: {
      en: 'A tool for crafting, refining and structuring prompts for LLM workflows.',
      tr: 'LLM iş akışları için prompt oluşturma, iyileştirme ve yapılandırma aracı.',
    },
    stack: ['LLM', 'Prompt engineering'],
  },
  {
    name: { en: 'Embedded DSP project', tr: 'Gömülü DSP projesi' },
    planned: true,
    tags: [{ en: 'Coming next', tr: 'Sırada' }],
    description: {
      en: 'Real-time signal processing on a microcontroller, published together with its measurements.',
      tr: 'Mikrodenetleyicide gerçek zamanlı sinyal işleme; ölçüm sonuçlarıyla birlikte yayınlanacak.',
    },
    stack: ['C/C++', 'FIR / IIR', 'FFT'],
  },
];

/* ---------- Proof strip ----------
 * Only real numbers. Add e.g. the number of devices connected to Cibik.
 */
export const proof = [
  { value: '1', label: { en: 'app live on the Play Store', tr: "Play Store'da yayında uygulama" } },
  { value: '2', label: { en: 'companies worked with', tr: 'şirkette deneyim' } },
  { value: '2025', label: { en: 'co-founded Er Eğitim', tr: "Er Eğitim'i kurduk" } },
];

/* ---------- Experience ---------- */
export const experiences = [
  {
    date: { en: 'Mar 2025 — present', tr: 'Mart 2025 — bugün' },
    title: { en: 'Co-founder & full-stack developer · Er Eğitim', tr: 'Kurucu ortak & full-stack geliştirici · Er Eğitim' },
    description: {
      en: "I design and build Cibik's backend: MQTT telemetry from devices, event-driven workflows with RabbitMQ, subscriptions and an AI assistant.",
      tr: "Cibik'in backend'ini tasarlayıp geliştiriyorum: cihazlardan gelen MQTT telemetrisi, RabbitMQ ile olay güdümlü akışlar, abonelikler ve yapay zekâ asistanı.",
    },
  },
  {
    date: { en: 'Jan — Feb 2025', tr: 'Ocak — Şubat 2025' },
    title: { en: 'Backend developer · Hashked', tr: 'Backend geliştirici · Hashked' },
    description: {
      en: 'A Node.js REST API and MongoDB data model for a clothing e-commerce site.',
      tr: 'Bir giyim e-ticaret sitesi için Node.js REST API ve MongoDB veri modeli.',
    },
  },
];

/* ---------- 3D model credits (required by CC BY) ---------- */
export const credits = [
  {
    title: 'TDS-420 Digital Oscilloscope',
    url: 'https://sketchfab.com/3d-models/tds-420-digital-oscilloscope-4b0f7190d34545edaf6d5e535dfcc58c',
    author: 'Marcos Silva',
    authorUrl: 'https://sketchfab.com/marcosramone25',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    title: 'Arduino Breadboard - Low poly',
    url: 'https://sketchfab.com/3d-models/arduino-breadboard-low-poly-497ee275a25e4166b98c7be3105b4ad9',
    author: 'Matys',
    authorUrl: 'https://sketchfab.com/Matysino',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    title: 'Curved Monitor',
    url: 'https://sketchfab.com/3d-models/curved-monitor-5aeacd0cc5f649a4b92ce90bca6917e7',
    author: 'Arnau Rocher Alcayde',
    authorUrl: 'https://sketchfab.com/ArnauRocherAlcayde',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    title: 'Computer Desk',
    url: 'https://sketchfab.com/3d-models/computer-desk-d71521813a4541188cf2d2aab3917269',
    author: 'clon6767',
    authorUrl: 'https://sketchfab.com/clon6767',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    title: 'Gaming keyboard',
    url: 'https://sketchfab.com/3d-models/gaming-keyboard-c1e5e07153d84978a1ad7256d720220a',
    author: 'ZxTulz',
    authorUrl: 'https://sketchfab.com/zxtulz',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    title: 'MultiMeter - FREE',
    url: 'https://sketchfab.com/3d-models/multimeter-free-79ac684e66b34554ba869bd2fc3c2653',
    author: 'Mathieu Godard',
    authorUrl: 'https://sketchfab.com/Mathieu.Godard',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    title: 'DC Regulated Power Supply Unit',
    url: 'https://sketchfab.com/3d-models/dc-regulated-power-supply-unit-dffccb9f1bc34c2e81e004729231f224',
    author: 'Eydeet',
    authorUrl: 'https://sketchfab.com/eydeet',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
];
