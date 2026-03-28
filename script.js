document.addEventListener("DOMContentLoaded", () => {
  // WHATSAPP REDIRECT
  const tel = "5511999999999"; // TROQUE PELO SEU NÚMERO
  const btns = document.querySelectorAll(".btn-wpp");

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const msg = encodeURIComponent(
        "Salve! Gostei do site e quero ver o catálogo dos mantos.",
      );
      window.open(`https://wa.me/${tel}?text=${msg}`, "_blank");
    });
  });

  // ANIMAÇÃO SIMPLES DE SCROLL
  window.addEventListener("scroll", () => {
    const nav = document.querySelector(".main-nav");
    if (window.scrollY > 50) {
      nav.style.padding = "10px 0";
      nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
    } else {
      nav.style.padding = "20px 0";
      nav.style.boxShadow = "none";
    }
  });
});
