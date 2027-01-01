/* ---------- UI text ---------- */
export const ui = {
  nav: {
    about: { en: 'About', tr: 'Hakkımda' },
    projects: { en: 'Projects', tr: 'Projeler' },
    services: { en: 'Services', tr: 'Hizmetler' },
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
      en: "I study Electrical & Electronics Engineering and I build software. I co-founded Er Eğitim and worked on Cibik until January 2027: the backend, the mobile app, the admin panel, and the infrastructure behind a learning platform that works with sensor-equipped devices.",
      tr: "Elektrik-elektronik mühendisliği okuyorum ve yazılım geliştiriyorum. Er Eğitim'in kurucu ortaklarındandım; Ocak 2027'ye kadar sensörlü cihazlarla çalışan bir eğitim platformu olan Cibik'in backend'i, mobil uygulaması, admin paneli ve altyapısı üzerinde çalıştım.",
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
        en: 'At Er Eğitim the two sides finally came together. In Cibik, devices send measurements and the system I worked on receives, processes and delivers that data to users through the mobile app and the admin panel. That project showed me that working on the boundary between hardware and software is what I enjoy most. I left the partnership in January 2027.',
        tr: "Er Eğitim'de bu iki taraf ilk kez gerçekten birleşti. Cibik'te cihazlar ölçüm gönderiyor; üzerinde çalıştığım sistem bu veriyi alıp işliyor ve mobil uygulama ile admin paneli üzerinden kullanıcıya ulaştırıyor. Bu projede donanımla yazılımın arasındaki sınırda çalışmanın bana en çok keyif veren şey olduğunu fark ettim. Ocak 2027'de ortaklıktan ayrıldım.",
      },
      {
        en: "Now I'm moving toward the hardware side of that boundary: embedded firmware, digital filters, FFT and real-time signal processing. My goal is to become an engineer who can process a signal right where it's first captured.",
        tr: 'Şimdi bu sınırın donanım tarafına doğru ilerliyorum: gömülü firmware, sayısal filtreler, FFT ve gerçek zamanlı sinyal işleme. Hedefim, sinyali ilk dokunduğu yerde işleyebilen bir mühendis olmak.',
      },
    ],
    studying: { en: 'Studying', tr: 'Okuyorum' },
    degree: { en: 'Electrical & Electronics Eng.', tr: 'Elektrik-Elektronik Müh.' },
    gpa: { en: 'GPA', tr: 'Ortalama' },
    working: { en: 'Working', tr: 'Çalışıyorum' },
    workingValue: { en: '', tr: '' },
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
    schematics: { en: 'Circuit schematics', tr: 'Devre şemaları' },
    links: { en: 'Links', tr: 'Bağlantılar' },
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
    servicesTitle: { en: 'Services · Cenk Kıran', tr: 'Hizmetler · Cenk Kıran' },
    servicesDescription: {
      en: 'Project consulting, mobile SaaS, automation, electronics, and embedded work by Cenk Kıran.',
      tr: 'Cenk Kıran’ın proje danışmanlığı, mobil SaaS, otomasyon, elektronik ve gömülü sistem hizmetleri.',
    },
    contactTitle: { en: 'Contact · Cenk Kıran', tr: 'İletişim · Cenk Kıran' },
    contactDescription: {
      en: 'Contact Cenk Kıran about an internship, a project, or a collaboration.',
      tr: 'Staj, proje veya işbirliği için Cenk Kıran ile iletişime geç.',
    },
  },
  services: {
    title: { en: 'Services', tr: 'Hizmetler' },
    intro: {
      en: 'Work for individuals and small businesses, from an early project idea to a circuit, a mobile product, or an automated flow.',
      tr: 'Bireyler ve küçük işletmeler için; erken bir proje fikrinden devreye, mobil ürüne veya otomatik bir akışa kadar.',
    },
    contact: { en: 'Get in touch', tr: 'İletişime geç' },
  },
  homeCta: {
    title: { en: 'Let’s talk about an internship, a project, or a question.', tr: 'Bir staj, bir proje ya da bir soru için yazabilirsin.' },
    action: { en: 'Go to contact', tr: 'İletişime geç' },
  },
};
