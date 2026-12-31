/* ---------- Case studies ---------- */
export const caseStudies = {
  cibik: {
    overview: {
      en: 'Cibik is a platform that teaches people to grow plants. Sensor-equipped devices publish measurements, the backend stores and processes that data, and the result reaches the mobile app, the admin panel, and an AI assistant.',
      tr: 'Cibik, bitki yetiştirmeyi öğreten bir platform. Sensörlü cihazlar ölçüm yayınlıyor, backend bu veriyi saklayıp işliyor, sonuç mobil uygulamaya, admin paneline ve yapay zekâ asistanına ulaşıyor.',
    },
    problem: {
      en: 'The product has to carry a reading from a device in the field to a person using the app, without losing the plant’s context. The same system also has to handle accounts, subscriptions, notifications, timed plant tasks, and live updates.',
      tr: 'Ürünün, sahadaki cihazdan gelen okumayı uygulamayı kullanan kişiye, bitkinin bağlamını kaybetmeden taşıması gerekiyor. Aynı sistem hesapları, abonelikleri, bildirimleri, zamanı gelince açılan bitki görevlerini ve canlı güncellemeleri de karşılamak zorunda.',
    },
    architecture: {
      en: 'The backend is a .NET 9 API with a vertical-slice layout and a small HTTP surface. PostgreSQL and Entity Framework Core hold the product data. Devices talk to our own MQTT broker. RabbitMQ and MassTransit carry a straightforward event flow, with an outbox and inbox so messages are not lost between the database and the broker. SignalR keeps a live connection to the client. Hangfire runs timed jobs, including plant tasks that unlock over time in a Duolingo-like path.',
      tr: 'Backend, dikey dilimli bir yapı ve sade bir HTTP yüzeyi olan bir .NET 9 API. Ürün verisi PostgreSQL ve Entity Framework Core’da duruyor. Cihazlar kendi MQTT sunucumuza bağlanıyor. RabbitMQ ve MassTransit sade bir olay akışı taşıyor; outbox ve inbox, mesajın veritabanı ile broker arasında kaybolmamasını sağlıyor. SignalR istemciyle canlı bağlantıyı tutuyor. Hangfire zamanlanmış işleri çalıştırıyor; buna Duolingo benzeri, zamanı gelince açılan bitki görevleri de dahil.',
    },
    implementation: {
      en: 'I worked across the backend and the surfaces around it. On the API I set up JWT authentication with refresh tokens, Google sign-in, and language selection through HTTP headers. I connected MQTT ingest, Semantic Kernel for the chatbot, Cloudflare R2 through an S3-compatible API, Adapty for subscriptions, and Sentry for the mobile app. Notifications go through a strategy pattern, so push, email, and SMS are separate delivery paths. I wrote unit tests, set up Infisical for secrets, and connected Grafana Cloud with Loki, Tempo, and Prometheus for logs, traces, metrics, and alerts. The mobile app started in Flutter and later moved to React Native, and I took part in that change. I also built the Refine admin panel, wired several of its pages, and ran the infrastructure on Coolify across development, staging, and production.',
      tr: 'Backend’de ve çevresindeki yüzeylerde çalıştım. API tarafında refresh token’lı JWT, Google ile giriş ve HTTP header üzerinden dil seçimi kurdum. MQTT veri alımını, chatbot için Semantic Kernel’i, S3 uyumlu API ile Cloudflare R2’yi, abonelikler için Adapty’yi ve mobil uygulama için Sentry’yi bağladım. Bildirimler strategy pattern ile gidiyor; push, e-posta ve SMS ayrı teslim yolları. Unit test yazdım, secret yönetimini Infisical ile kurdum, log, trace, metric ve alarm için Grafana Cloud üzerinde Loki, Tempo ve Prometheus bağladım. Mobil uygulama önce Flutter ile yazıldı, sonra React Native’e geçti; bu geçişte benim de payım var. Refine ile admin panelini kurdum, bazı sayfalarını bağladım ve altyapıyı Coolify üzerinde development, staging ve production olarak yönettim.',
    },
    challenges: {
      en: 'SignalR was one of the harder parts: keeping a real-time connection reliable next to the normal request flow. The other lasting difficulty was the domain model. Early on we did not know domain-driven design well enough, and later it became clear that some of those boundaries were wrong.',
      tr: 'SignalR zorlandığım kısımlardan biriydi: normal istek akışının yanında gerçek zamanlı bağlantıyı güvenilir tutmak. Kalıcı olan diğer zorluk domain modeliydi. Başta domain-driven design’ı yeterince bilmiyorduk; zamanla bazı sınırları yanlış kurduğumuzu gördük.',
    },
    decisions: {
      en: 'MQTT fits device telemetry, and we run the broker ourselves. MassTransit is used as a simple event path. Clean architecture gave the solution a clear direction, while vertical slices kept each feature closer to its endpoint. Three branches, development, staging, and production, keep releases separated. Marten was removed after we decided the extra event store was not needed.',
      tr: 'MQTT cihaz telemetrisi için uygun ve broker’ı kendimiz çalıştırıyoruz. MassTransit sade bir olay yolu olarak kullanılıyor. Clean architecture çözüme net bir yön verdi; dikey dilimler ise her özelliği kendi endpoint’ine yakın tuttu. Development, staging ve production olmak üzere üç branch yayınları ayırıyor. Ek event store’a gerek kalmadığına karar verdikten sonra Marten kaldırıldı.',
    },
    results: {
      en: 'The system now covers device ingest, authenticated APIs, live updates, subscriptions, notifications, plant tasks, the chatbot, the admin panel, and the deployment path. I am not adding usage numbers here until they can be shared.',
      tr: 'Sistem şu an cihazdan veri alımını, kimlik doğrulamalı API’leri, canlı güncellemeleri, abonelikleri, bildirimleri, bitki görevlerini, chatbot’u, admin panelini ve yayın yolunu kapsıyor. Paylaşılabilir olmadan kullanım sayısı eklemiyorum.',
    },
    learned: {
      en: 'Cibik taught me how a product actually holds together: device data, background work, auth, storage, observability, and deployment. It also taught me that a domain model is expensive to repair after the first design, and that a real-time channel needs the same care as the HTTP API.',
      tr: 'Cibik bana bir ürünün gerçekte nasıl ayakta durduğunu öğretti: cihaz verisi, arka plan işleri, kimlik doğrulama, depolama, gözlemlenebilirlik ve yayın. Ayrıca ilk tasarımdan sonra domain modelini düzeltmenin pahalı olduğunu ve gerçek zamanlı kanalın HTTP API kadar özen istediğini gördüm.',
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

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null;
}
