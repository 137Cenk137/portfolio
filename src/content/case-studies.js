/* ---------- Case studies ---------- */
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

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null;
}
