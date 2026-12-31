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
      { en: '2025 — 2027', tr: '2025 — 2027' },
    ],
    description: {
      en: 'A plant-growing platform. Devices send measurements over our own MQTT broker; the .NET 9 backend I worked on stores them in PostgreSQL, moves slower work through RabbitMQ, and serves the mobile app, admin panel, and AI assistant.',
      tr: 'Bitki yetiştirmeyi öğreten bir platform. Cihazlar kendi MQTT sunucumuza ölçüm gönderiyor; üzerinde çalıştığım .NET 9 backend bu veriyi PostgreSQL’de tutuyor, daha yavaş işleri RabbitMQ ile taşıyor ve mobil uygulamaya, admin paneline ve yapay zekâ asistanına sunuyor.',
    },
    role: {
      en: 'Backend, mobile, admin panel, and infrastructure',
      tr: 'Backend, mobil uygulama, admin paneli ve altyapı',
    },
    stack: ['.NET 9', 'MQTT', 'RabbitMQ', 'PostgreSQL', 'SignalR', 'React Native'],
  },
  {
    slug: 'analog-function-generator',
    caseStudy: true,
    featured: true,
    name: { en: 'Analog function generator', tr: 'Analog fonksiyon üreteci' },
    color: '#243044',
    image: '/projects/analog-function-generator/schmitt-clamp.jpeg',
    tags: [
      { en: 'Analog electronics', tr: 'Analog elektronik' },
      { en: 'Course project', tr: 'Ders projesi' },
    ],
    description: {
      en: 'An analog function generator for square, triangle, and sine waves, specified from 100 Hz to 100 kHz and from 50 mVpp to 5 Vpp. We simulated the circuit in LTspice. On the bench, the LM-series op-amps could not deliver the intended output at 100 kHz because their gain-bandwidth product was too low.',
      tr: 'Kare, üçgen ve sinüs üreten analog bir fonksiyon üreteci. Hedef aralık 100 Hz–100 kHz ve 50 mVpp–5 Vpp idi. Devreyi LTspice ile simüle ettik. Breadboard’da LM serisi op-amp’lerin kazanç-bant genişliği düşük olduğu için 100 kHz’de istediğimiz çıkışı alamadık.',
    },
    role: {
      en: 'Circuit design, LTspice simulation, and measurement',
      tr: 'Devre tasarımı, LTspice simülasyonu ve ölçüm',
    },
    stack: ['Op-amps', 'BJT', 'LTspice', 'Oscilloscope'],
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

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}
