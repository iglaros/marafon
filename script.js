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


