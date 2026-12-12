document.addEventListener("DOMContentLoaded", () => {
  const walker = document.createTreeWalker(
    document.querySelector("main"),
    NodeFilter.SHOW_TEXT
  );

  while (walker.nextNode()) {
    const node = walker.currentNode;

    node.nodeValue = node.nodeValue.replace(
      /(?<![а-яё])([а-яё]{1,2}|для|без|под|над|при|про|через|или|что|как|если|между|перед|после|около)[ \t\r\n]+(?=\S)/gi,
      "$1\u00A0"
    );
  }
});
