"use strict";
/* O conteúdo aparece sem este arquivo. Ele cuida do menu, da simulação, do filtro, do PDF e do botão de copiar. */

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
  botaoCopiar.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(botaoCopiar.dataset.copiar);
      aviso.textContent = botaoCopiar.dataset.sucesso;
    } catch {
      aviso.textContent = botaoCopiar.dataset.erro;
    }
  });
}

/* Botão de PDF: usa a impressão do navegador com o estilo de currículo */
document.querySelector("[data-imprimir]")?.addEventListener("click", () => window.print());

/* Menu: marca a seção que está na tela */
const linksMenu = [...document.querySelectorAll('.menu a[href^="#"]')];
if (linksMenu.length && "IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const { target, isIntersecting } of entradas) {
        const link = linksMenu.find((a) => a.hash === `#${target.id}`);
        if (isIntersecting) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-45% 0px -55% 0px" }
  );
  linksMenu.forEach((a) => observador.observe(document.querySelector(a.hash)));
}

/* Trajetória: filtra as experiências e destaca as atividades ligadas ao tema */
const filtros = [...document.querySelectorAll("[data-filtro]")];
const experiencias = [...document.querySelectorAll(".trajetoria > li")];
const contagem = document.querySelector(".contagem");

function filtrar(area) {
  filtros.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filtro === area)));
  for (const item of experiencias) {
    let combina = !area;
    for (const atividade of item.querySelectorAll("[data-area]")) {
      const emFoco = Boolean(area) && atividade.dataset.area.split(" ").includes(area);
      atividade.classList.toggle("em-foco", emFoco);
      combina ||= emFoco;
    }
    item.hidden = !combina;
  }
  const visiveis = experiencias.filter((item) => !item.hidden);
  experiencias.forEach((item) => item.classList.toggle("ultima", item === visiveis.at(-1)));
  contagem.textContent = contagem.dataset.modelo.replace("{n}", visiveis.length).replace("{t}", experiencias.length);
}

if (filtros.length && contagem) {
  filtros.forEach((b) => b.addEventListener("click", () => filtrar(b.dataset.filtro)));
  window.addEventListener("beforeprint", () => filtrar(""));
  filtrar("");
}

/* Simulação: os textos ficam em cada página, no bloco dados-simulacao */
const dados = document.getElementById("dados-simulacao");
if (dados) {
  const textos = JSON.parse(dados.textContent);
  const parte = Object.fromEntries([...document.querySelectorAll("[data-sim]")].map((e) => [e.dataset.sim, e]));
  const filas = [480, 496, 512, 0, 0];
  const curvas = [
    "M0 140L20 134 40 142 60 136 80 100 100 48",
    " L130 40 160 37",
    " L190 33 220 30",
    " L250 60 280 118 300 145",
    " L320 141 340 147 360 142 380 146 400 143",
  ];
  const total = textos.passos.length;
  let passo = 0;
  let concluido = false;

  function atualizarPainel(nivel) {
    parte.estado.textContent = textos.estados[nivel];
    parte.estado.dataset.nivel = nivel;
    parte.fila.textContent = filas[nivel];
    parte.curva.setAttribute("d", curvas.slice(0, nivel + 1).join(""));
  }

  function escolher(botao, [, explicacao, certa]) {
    botao.classList.add(certa ? "certa" : "errada");
    parte.retorno.textContent = `${certa ? textos.certo : textos.errado} ${explicacao}`;
    if (!certa) return;
    for (const b of parte.opcoes.children) b.disabled = true;
    atualizarPainel(passo + 1);
    concluido = passo === total - 1;
    parte.avancar.textContent = concluido ? textos.fim : textos.proximo;
    parte.avancar.hidden = false;
    parte.avancar.focus({ preventScroll: true });
  }

  function mostrarPasso() {
    const atual = textos.passos[passo];
    parte.passo.textContent = textos.passo.replace("{n}", passo + 1).replace("{t}", total);
    parte.titulo.textContent = atual.t;
    parte.retorno.textContent = "";
    parte.avancar.hidden = true;
    parte.opcoes.replaceChildren(
      ...atual.o.map((opcao) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = opcao[0];
        botao.addEventListener("click", () => escolher(botao, opcao));
        return botao;
      })
    );
  }

  parte.avancar.addEventListener("click", () => {
    if (concluido && passo < total) {
      passo = total;
      parte.passo.textContent = "";
      parte.titulo.textContent = textos.fimTitulo;
      parte.opcoes.replaceChildren();
      parte.retorno.textContent = textos.fimTexto;
      parte.avancar.textContent = textos.recomecar;
    } else {
      passo = concluido ? 0 : passo + 1;
      if (concluido) atualizarPainel(0);
      concluido = false;
      mostrarPasso();
    }
    parte.titulo.focus({ preventScroll: true });
  });

  atualizarPainel(0);
  mostrarPasso();
}
