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
