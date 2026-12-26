"use strict";
/* A página funciona sem este arquivo. Ele só recolhe o menu no celular e copia o e-mail. */

const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector(".menu");

function abrirMenu(aberto) {
  menu.classList.toggle("aberto", aberto);
  botaoMenu.setAttribute("aria-expanded", String(aberto));
}

if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", () => abrirMenu(botaoMenu.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (evento) => {
    if (evento.target.closest("a")) abrirMenu(false);
  });
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("aberto")) {
      abrirMenu(false);
      botaoMenu.focus();
    }
  });
}

const botaoCopiar = document.querySelector("[data-copiar]");
const aviso = document.querySelector(".aviso");

if (botaoCopiar && aviso && navigator.clipboard) {
  botaoCopiar.hidden = false;
  botaoCopiar.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(botaoCopiar.dataset.copiar);
      aviso.textContent = botaoCopiar.dataset.sucesso;
    } catch {
      aviso.textContent = botaoCopiar.dataset.erro;
    }
  });
}
