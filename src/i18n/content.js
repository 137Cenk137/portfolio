/* ---------- Profile ----------
 * Fill these in. Anything left empty is hidden on the site.
 */
export const profile = {
  name: 'Cenk Kıran',
  email: 'cenk33m@gmail.com',
  github: 'https://github.com/137Cenk137',
  linkedin: 'https://www.linkedin.com/in/cenk-k%C4%B1ran-21164629b/',
  cv: '', // e.g. '/cenk-kiran-cv.pdf' (put the file in /public)
  city: { en: 'Ankara · Mersin', tr: 'Ankara · Mersin' },
  age: 21,
  university: { en: 'Gazi University', tr: 'Gazi Üniversitesi' },
  year: { en: '3rd year', tr: '3. sınıf' },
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
    location: { en: 'Based in', tr: 'Konum' },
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
    back: { en: 'All projects', tr: 'Tüm projeler' },
    selected: { en: 'Selected projects', tr: 'Seçilmiş projeler' },
    selectedSubtitle: {
      en: 'Hardware, software, and the work that sits between them.',
      tr: 'Donanım, yazılım ve ikisinin arasında duran işler.',
    },
    viewAll: { en: 'View all projects', tr: 'Tüm projelere bak' },
  },
  caseStudy: {
    overview: { en: 'Overview', tr: 'Genel bakış' },
    problem: { en: 'Problem', tr: 'Problem' },
    role: { en: 'Role', tr: 'Rol' },
    architecture: { en: 'Architecture', tr: 'Mimari' },
    stack: { en: 'Technology stack', tr: 'Teknoloji' },
    implementation: { en: 'Implementation', tr: 'Uygulama' },
    challenges: { en: 'Technical challenges', tr: 'Teknik zorluklar' },
    decisions: { en: 'Engineering decisions', tr: 'Mühendislik kararları' },
    results: { en: 'Results', tr: 'Sonuçlar' },
    learned: { en: 'What I learned', tr: 'Ne öğrendim' },
    links: { en: 'Links', tr: 'Bağlantılar' },
    draftNote: {
      en: 'This case study is a draft based on the current project notes. Details will be expanded as measurements, diagrams and write-ups are added.',
      tr: 'Bu vaka çalışması, mevcut proje notlarından hazırlanmış bir taslaktır. Ölçümler, diyagramlar ve yazılar eklendikçe detaylar genişletilecek.',
    },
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
    name: { en: 'Name', tr: 'Ad' },
    email: { en: 'Email', tr: 'E-posta' },
    topic: { en: 'Topic', tr: 'Konu' },
    message: { en: 'Message', tr: 'Mesaj' },
    send: { en: 'Send message', tr: 'Mesajı gönder' },
    sending: { en: 'Sending…', tr: 'Gönderiliyor…' },
    success: { en: 'Message sent. I will reply by email.', tr: 'Mesaj gönderildi. E-posta ile dönüş yapacağım.' },
    error: { en: 'The message could not be sent. Try again or write directly.', tr: 'Mesaj gönderilemedi. Tekrar dene veya doğrudan yaz.' },
    invalid: { en: 'Check the form fields and try again.', tr: 'Form alanlarını kontrol edip tekrar dene.' },
    topics: {
      internship: { en: 'Internship', tr: 'Staj' },
      project: { en: 'Project', tr: 'Proje' },
      collaboration: { en: 'Collaboration', tr: 'İşbirliği' },
      other: { en: 'Other', tr: 'Diğer' },
    },
  },
  meta: {
    homeTitle: {
      en: 'Cenk Kıran — Electrical & Electronics Engineer · Software',
      tr: 'Cenk Kıran — Elektrik-Elektronik Mühendisi · Yazılım',
    },
    homeDescription: {
      en: 'Cenk Kıran — Electrical and electronics engineering student focusing on embedded systems, signal processing, and software.',
      tr: 'Cenk Kıran — gömülü sistemler, sinyal işleme ve yazılım üzerine çalışan elektrik-elektronik mühendisliği öğrencisi.',
    },
    aboutTitle: { en: 'About · Cenk Kıran', tr: 'Hakkımda · Cenk Kıran' },
    aboutDescription: {
      en: 'Background, education and experience of Cenk Kıran.',
      tr: 'Cenk Kıran’ın geçmişi, eğitimi ve deneyimi.',
    },
    projectsTitle: { en: 'Projects · Cenk Kıran', tr: 'Projeler · Cenk Kıran' },
    projectsDescription: {
      en: 'Hardware, software and embedded projects by Cenk Kıran.',
      tr: 'Cenk Kıran’ın donanım, yazılım ve gömülü sistem projeleri.',
    },
    contactTitle: { en: 'Contact · Cenk Kıran', tr: 'İletişim · Cenk Kıran' },
    contactDescription: {
      en: 'Contact Cenk Kıran about an internship, a project, or a collaboration.',
      tr: 'Staj, proje veya işbirliği için Cenk Kıran ile iletişime geç.',
    },
  },
  homeCta: {
    title: { en: 'Let’s talk about an internship, a project, or a question.', tr: 'Bir staj, bir proje ya da bir soru için yazabilirsin.' },
    action: { en: 'Go to contact', tr: 'İletişime geç' },
  },
};

/* ---------- Projects ----------
 * color: card background (white text sits on it). planned: dashed "coming next" card.
 * Optional per project: image (import a screenshot), link, github.
 */
export const projects = [
  {
    slug: 'cibik',
    caseStudy: true,
    featured: true,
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
    slug: 'smart-plant-monitoring',
    caseStudy: true,
    featured: true,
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
    slug: 'truth-or-dare-ai',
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
    slug: 'promptsharper',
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
    slug: 'embedded-dsp',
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

export const caseStudies = {
  cibik: {
    overview: {
      en: 'Cibik is a platform that teaches people to grow plants. Sensor-equipped devices send measurements; the backend I wrote receives that data and carries it to the mobile app and an AI assistant.',
      tr: 'Cibik, bitki yetiştirmeyi öğreten bir platform. Sensörlü cihazlar ölçüm gönderiyor; yazdığım backend bu veriyi alıp mobil uygulamaya ve yapay zekâ asistanına taşıyor.',
    },
    problem: {
      en: 'The product needs a reliable path from a physical device in the field to the people using the app. Measurements have to arrive, be processed, and become useful without the user touching the hardware stack.',
      tr: 'Ürünün, sahadaki fiziksel cihazdan uygulamayı kullanan kişiye güvenilir bir yol kurması gerekiyor. Ölçümler gelmeli, işlenmeli ve kullanıcı donanım katmanına dokunmadan işe yarar hâle gelmeli.',
    },
    architecture: {
      en: 'Devices publish telemetry over MQTT. The event-driven .NET 9 backend consumes that flow, uses RabbitMQ for asynchronous work, stores data in PostgreSQL, and serves the mobile app and the AI assistant.',
      tr: 'Cihazlar telemetriyi MQTT ile yayınlıyor. Olay güdümlü .NET 9 backend bu akışı alıyor, asenkron işler için RabbitMQ kullanıyor, veriyi PostgreSQL’de tutuyor ve mobil uygulama ile yapay zekâ asistanına sunuyor.',
    },
    implementation: {
      en: 'My work is the backend: receiving device measurements, processing them, and delivering the result to the product surfaces. Subscriptions and the assistant sit on the same system.',
      tr: 'Benim işim backend: cihaz ölçümlerini almak, işlemek ve sonucu ürün yüzeylerine ulaştırmak. Abonelikler ve asistan da aynı sistemin üzerinde duruyor.',
    },
    challenges: {
      en: 'The interesting part is the boundary between hardware and software: a device measurement is only useful if the backend can accept it, interpret it, and carry it onward without losing the context of the plant and the user.',
      tr: 'İşin ilginç tarafı donanımla yazılımın sınırı: bir cihaz ölçümü, ancak backend onu kabul edip yorumlayabilir ve bitki ile kullanıcının bağlamını kaybetmeden ileri taşıyabilirse işe yarar.',
    },
    decisions: {
      en: 'MQTT fits device telemetry. An event-driven backend keeps ingestion separate from slower work such as notifications or assistant replies. PostgreSQL holds the product data; RabbitMQ carries the workflows.',
      tr: 'MQTT cihaz telemetrisi için uygun. Olay güdümlü backend, veri alımını bildirim veya asistan yanıtı gibi daha yavaş işlerden ayırıyor. PostgreSQL ürün verisini tutuyor; RabbitMQ iş akışlarını taşıyor.',
    },
    results: {
      en: 'The backend is in active development as part of Er Eğitim. Public measurements and diagrams will be added here when they can be shared.',
      tr: 'Backend, Er Eğitim kapsamında aktif olarak geliştiriliyor. Paylaşılabilir ölçümler ve diyagramlar hazır olduğunda buraya eklenecek.',
    },
    learned: {
      en: 'Working on Cibik made it clear that I most enjoy the boundary between hardware and software: taking a signal from a device and turning it into something a person can use.',
      tr: 'Cibik üzerinde çalışmak, en çok donanımla yazılımın sınırından keyif aldığımı netleştirdi: cihazdan gelen sinyali alıp bir insanın kullanabileceği bir şeye dönüştürmek.',
    },
  },
  'smart-plant-monitoring': {
    overview: {
      en: 'An IoT project that collects sensor data, sends it as telemetry, and tracks the condition of a plant.',
      tr: 'Sensör verisini toplayan, telemetri olarak gönderen ve bitkinin durumunu izleyen bir IoT projesi.',
    },
    problem: {
      en: 'A plant’s condition is easier to follow when sensor readings leave the device and become a telemetry stream that can be watched over time.',
      tr: 'Bir bitkinin durumunu izlemek, sensör okumaları cihazdan çıkıp zaman içinde takip edilebilen bir telemetri akışına dönüşünce kolaylaşıyor.',
    },
    architecture: {
      en: 'Sensors collect readings on the device side. Those readings are sent as telemetry so the plant’s condition can be tracked outside the hardware.',
      tr: 'Sensörler okumaları cihaz tarafında topluyor. Bu okumalar telemetri olarak gönderiliyor; böylece bitkinin durumu donanımın dışında izlenebiliyor.',
    },
    implementation: {
      en: 'The current notes describe a sensing and telemetry loop: collect data, transmit it, and use it to follow the plant. A fuller write-up will replace this draft when the build notes are ready.',
      tr: 'Mevcut notlar bir algılama ve telemetri döngüsünü anlatıyor: veriyi topla, ilet ve bitkiyi takip etmek için kullan. Yapım notları hazır olduğunda bu taslağın yerini daha dolu bir yazı alacak.',
    },
    challenges: {
      en: 'The open engineering questions are the ones this project exists to practise: stable sensing, a simple telemetry path, and a reading that still means something after it leaves the device.',
      tr: 'Açık mühendislik soruları bu projenin pratik etmek için durduğu yer: kararlı algılama, sade bir telemetri yolu ve cihazdan çıktıktan sonra da anlamını koruyan bir okuma.',
    },
    decisions: {
      en: 'The project stays close to the hardware-software boundary: sensors, MQTT and telemetry, without adding a larger product surface than the monitoring loop needs.',
      tr: 'Proje donanım-yazılım sınırına yakın duruyor: sensörler, MQTT ve telemetri; izleme döngüsünün ihtiyaç duymadığı daha büyük bir ürün yüzeyi eklemeden.',
    },
    results: {
      en: 'This page is a draft. Measurements, photos and a clearer outcome will be added from the project notes.',
      tr: 'Bu sayfa bir taslak. Ölçümler, fotoğraflar ve daha net bir sonuç proje notlarından eklenecek.',
    },
    learned: {
      en: 'Plant monitoring is a small, concrete way to practise the same idea as the larger product work: read the physical world, move the data, and keep the meaning intact.',
      tr: 'Bitki izleme, daha büyük ürün işindeki fikri küçük ve somut biçimde pratik etmenin bir yolu: fiziksel dünyayı oku, veriyi taşı ve anlamını koru.',
    },
  },
};

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null;
}
