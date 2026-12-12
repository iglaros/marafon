document.addEventListener("DOMContentLoaded", () => {
  const walker = document.createTreeWalker(
    document.querySelector("main"),
    NodeFilter.SHOW_TEXT
  );

  while (walker.nextNode()) {
    const node = walker.currentNode;

    node.nodeValue = node.nodeValue.replace(
      /(^|[\s«„(])([а-яё]{1,2}|для|без|под|над|при|про|через|или|что|как|если)[ \t]+(?=\S)/gi,
      "$1$2\u00A0"
    );
  }
});


/* ===== ЕДИНАЯ СИСТЕМА ВЕРСТКИ ===== */

:root {
  --page: min(1200px, 83.3333%);
  --text-size: clamp(14px, 1.875vw, 27px);
  --heading-size: clamp(20px, 2.57vw, 37px);
  --section-gap: clamp(80px, 13.9vw, 200px);
  --image-gap: clamp(20px, 2.78vw, 40px);
}

/* Единый размер основного текста */

body {
  font-family: "Inter", Arial, sans-serif;
  font-size: var(--text-size);
  line-height: 1.3;
}

h2 {
  font-size: var(--heading-size);
  font-weight: 700;
  line-height: 1.2;
}

.intro__copy,
.conversation p,
.follow-up,
.meeting__copy p,
.sympathy p,
.stories__intro p,
.faq details p,
.signup__meta,
.signup ul {
  font-size: var(--text-size);
  line-height: 1.3;
}

/* Общая сетка */

.intro,
.meeting,
.gallery,
.phones,
.faq {
  width: var(--page);
  max-width: 1200px;
  margin-inline: auto;
}

.content {
  width: min(792px, calc(var(--page) * 0.66));
  margin-left: calc((100% - var(--page)) / 2);
  margin-right: auto;
}

/* Внешние отступы между смысловыми блоками */

.conversation,
.meeting,
.sympathy,
.stories,
.faq {
  margin-top: var(--section-gap);
}

/* Внутренние отступы после заголовков */

.conversation h2,
.meeting h2,
.sympathy h2,
.stories h2 {
  margin-bottom: 16px;
  width: auto;
  max-width: 100%;
}

.meeting__copy p,
.sympathy p,
.stories__intro p {
  margin-top: 0;
}

.meeting__copy p + p {
  margin-top: 16px;
}

/* Иллюстрации с телефонами */

.phones {
  height: auto;
  padding: 0;
  margin-top: var(--image-gap);
}

.phones__single-image {
  display: block;
  width: 100%;
  height: auto;
}

/* Меньше отступ перед анкетой симпатий */

.phones--second {
  margin-top: clamp(16px, 2vw, 28px);
}

/* Абзац после первого коллажа */

.follow-up {
  margin-top: var(--image-gap);
}

/* Круглая фотография Ульяны */

.host img {
  width: 100%;
  max-width: 330px;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
}

/* Подписи к фотографиям */

.host figcaption,
.gallery figcaption {
  font-size: clamp(11px, 1.39vw, 20px);
  line-height: 1.3;
  margin-top: 12px;
}

/* Фотогалерея */

.gallery {
  margin-top: var(--image-gap);
  grid-template-columns: repeat(12, minmax(0, 1fr));
}

.gallery figure {
  min-width: 0;
}

.gallery img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
}

.gallery__small {
  grid-template-columns: 40% 1fr;
}

/* Мобильная версия */

@media (max-width: 480px) {

  :root {
    --page: calc(100% - 32px);
    --text-size: 16px;
    --heading-size: 24px;
    --section-gap: 80px;
    --image-gap: 24px;
  }

  .content {
    width: var(--page);
    margin-inline: auto;
  }

  .gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .gallery figure {
    grid-column: auto;
    margin: 0;
  }

  .gallery__wide,
  .gallery__friends {
    grid-column: 1 / -1;
  }

  .host img {
    max-width: 200px;
  }
}
