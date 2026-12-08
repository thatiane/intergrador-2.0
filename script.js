// ============================================================
// YPORÃ · SCRIPTS PRINCIPAIS (script.js)
// ============================================================

const IMAGENS_PCQ = {
  P1: "img/pontos-coleta/p1-paraiso-ipes.jpeg",
  P2: "img/pontos-coleta/p2-area-verde.jpeg",
  P3: "img/pontos-coleta/p3-setor-bueno.jpeg",
  P4: "img/pontos-coleta/p4-setor-marista.jpeg",
  P5: "img/pontos-coleta/p5-nova-fronteira.jpeg",
  P6: "img/pontos-coleta/p6-jardim-america.jpeg",
  P7: "img/pontos-coleta/p7-parque-aguas.jpeg",
  P8: "img/pontos-coleta/p8-bela-vista.jpeg",
  P9: "img/pontos-coleta/p9-residencial-serra-verde.jpeg",
  P10: "img/pontos-coleta/p10-jardim-limeira.jpeg",
  P11: "img/pontos-coleta/p11-parque-buritis.jpeg",
  P12: "img/pontos-coleta/p12-universitario.jpeg",
  P13: "img/pontos-coleta/p13-serrano-1.jpeg",
  P14: "img/pontos-coleta/p14-novo-jardim-paulista.jpeg",
  P15: "img/pontos-coleta/p15-centro.jpeg",
  P16: "img/pontos-coleta/p16-setor-oeste.jpeg",
  P17: "img/pontos-coleta/p17-serrano-2.jpeg"
};

const PARAMETROS_TABELA = [
  {
    nome: "pH",
    unidade: "—",
    vmp: "6,0 – 9,5",
    campo: "ph",
    ok: v => {
      const n = parseNumero(v);
      return !Number.isNaN(n) && n >= 6.0 && n <= 9.5;
    }
  },
  {
    nome: "Turbidez",
    unidade: "NTU",
    vmp: "máx. 5,0",
    campo: "turbidez",
    ok: v => {
      const n = parseNumero(v);
      return !Number.isNaN(n) && n <= 5.0;
    }
  },
  {
    nome: "Cloro Residual Livre",
    unidade: "mg/L",
    vmp: "0,2 – 5,0",
    campo: "cloro",
    ok: v => {
      const n = parseNumero(v);
      return !Number.isNaN(n) && n >= 0.2 && n <= 5.0;
    }
  },
  {
    nome: "Fluoreto",
    unidade: "mg/L",
    vmp: "máx. 1,5",
    campo: "fluoreto",
    ok: v => {
      const n = parseNumero(v);
      return !Number.isNaN(n) && n <= 1.5;
    }
  },
  {
    nome: "Coliformes Totais",
    unidade: "NMP/100mL",
    vmp: "Ausência",
    campo: "coliformesTotais",
    ok: isAusente,
    texto: v => (isAusente(v) ? "Ausente" : `${v} (Presente)`)
  },
  {
    nome: "Coliformes Termotolerantes",
    unidade: "NMP/100mL",
    vmp: "Ausência",
    campo: "coliformesTermotolerantes",
    ok: isAusente,
    texto: v => (isAusente(v) ? "Ausente" : `${v} (Presente)`)
  },
  {
    nome: "Cor Aparente",
    unidade: "uH",
    vmp: "máx. 15",
    campo: "cor",
    ok: v => {
      const n = parseNumero(v);
      return !Number.isNaN(n) && n <= 15;
    }
  }
];

const temDadosPCQ = () => typeof pcqData !== "undefined" && pcqData && typeof pcqData === "object";
const temMeses = () => typeof monthNames !== "undefined" && monthNames && typeof monthNames === "object";

const mesesChaves = temMeses() ? Object.keys(monthNames) : [];
let currentMonth = mesesChaves[mesesChaves.length - 1] || "novembro";
let heroMonth = mesesChaves[mesesChaves.length - 1] || "novembro";
let currentSample = 0;

// ============================================================
// 1. UTILITÁRIOS E REGRA DE POTABILIDADE (PORTARIA GM/MS Nº 888/2021)
// ============================================================

function isAusente(valor) {
  return String(valor ?? "").trim().toLowerCase() === "ausente";
}

function parseNumero(valor) {
  if (valor === undefined || valor === null) return NaN;
  const limpo = String(valor).replace(/[<>]/g, "").replace(",", ".").trim();
  return parseFloat(limpo);
}

function verificarQualidade(data) {
  if (!data) return "Sem dados";
  if (data.semAgua) return "Sem água";
  if (data.semColeta) return "Sem coleta";

  const todosConformes = PARAMETROS_TABELA.every(param => {
    const val = data[param.campo];
    if (val === undefined || val === null || String(val).trim() === "") return false;
    return param.ok(val);
  });

  return todosConformes ? "Potável" : "Fora do padrão";
}

function dmsParaDecimal(coordenadas) {
  if (!coordenadas) return null;
  const partes = [...String(coordenadas).matchAll(/(\d+)°(\d+)'([\d.]+)"\s*([NSEW])/g)];
  if (partes.length !== 2) return null;

  const [lat, lng] = partes.map(([, graus, min, seg, dir]) => {
    const valor = Number(graus) + Number(min) / 60 + Number(seg) / 3600;
    return dir === "S" || dir === "W" ? -valor : valor;
  });

  return { lat, lng };
}

function rolarParaElemento(seletor) {
  const target = document.querySelector(seletor);
  if (!target) return;

  const header = document.getElementById("header");
  const headerAltura = header ? header.offsetHeight : 0;
  const top = target.getBoundingClientRect().top + window.scrollY - headerAltura;

  window.scrollTo({ top, behavior: "smooth" });
}

// ============================================================
// 2. NAVEGAÇÃO, SCROLL, ANIMAÇÕES E LAYOUT
// ============================================================

function configurarNavegacao() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", event => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      if (document.querySelector(href)) {
        event.preventDefault();
        rolarParaElemento(href);
      }
    });
  });

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.querySelector("header nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => mainNav.classList.remove("open"));
    });
  }

  const sections = document.querySelectorAll("section[id], div[id]");
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 10);
    }

    let current = "";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });

    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  });
}

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

function configurarRevelacao() {
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
}

function sincronizarAlturaMapaTabela() {
  const tabela = document.querySelector(".table-wrapper");
  const mapa = document.querySelector(".map-container");
  if (!tabela || !mapa) return;

  mapa.style.height = window.innerWidth > 900 ? `${tabela.offsetHeight}px` : "";
}

// ============================================================
// 3. MAPA, PONTOS PCQ, SELETOR DE MÊS E TABELA DE PARÂMETROS
// ============================================================

function mostrarNoMapa(data) {
  const mapa = document.getElementById("pcqMap");
  const pos = dmsParaDecimal(data.coordenadas);
  if (!mapa || !pos) return;

  const src = `https://maps.google.com/maps?q=${pos.lat.toFixed(6)},${pos.lng.toFixed(6)}&z=17&output=embed`;
  if (mapa.src !== src) mapa.src = src;

  const label = document.getElementById("pcqMapLabel");
  if (label) label.textContent = data.bairro;
}

function atualizarStatusContextoTabela(data, mes) {
  const elPoint = document.getElementById("paramsPoint");
  const pill = document.getElementById("paramsQuality");
  const nota = document.getElementById("paramsNote");

  if (elPoint) elPoint.textContent = data.bairro;

  if (mes.semAgua || mes.semColeta) {
    const rotulo = mes.semAgua ? "Sem água" : "Sem coleta";
    const observacao = mes.semAgua
      ? "Observação: Ponto sem água no dia da coleta."
      : "Observação: Sem coleta neste mês.";

    if (pill) {
      pill.textContent = rotulo;
      pill.classList.remove("bad");
      pill.classList.add("neutral");
    }
    if (nota) {
      nota.textContent = observacao;
      nota.hidden = false;
    }
    return;
  }

  const qualidade = Object.keys(mes).length ? verificarQualidade(mes) : "Sem dados";
  if (pill) {
    pill.textContent = qualidade;
    const isForaPadrao = qualidade === "Fora do padrão";
    const isSemRegistro = qualidade === "Sem dados";
    pill.classList.toggle("bad", isForaPadrao);
    pill.classList.toggle("neutral", isSemRegistro);
  }
  if (nota) {
    nota.textContent = "";
    nota.hidden = true;
  }
}

function atualizarTabelaParametros(data, mes) {
  const corpo = document.getElementById("paramsBody");
  if (!corpo) return;

  const isSemAgua = Boolean(mes.semAgua);
  const isSemColeta = Boolean(mes.semColeta);

  const fragment = document.createDocumentFragment();

  PARAMETROS_TABELA.forEach(param => {
    const valor = mes[param.campo];
    const semDado = isSemAgua || isSemColeta || valor === undefined || String(valor).trim() === "";

    let resultado = isSemAgua ? "Sem água" : isSemColeta ? "Sem coleta" : "A definir";
    let status = isSemAgua ? "Sem água" : isSemColeta ? "Sem coleta" : "Sem dado";
    let classe = "status-data";

    if (!semDado) {
      resultado = param.texto ? param.texto(valor) : valor;
      const conforme = param.ok(valor);
      status = conforme ? "Conforme" : "Atenção";
      classe = conforme ? "status-ok" : "status-alert";
    }

    const linha = document.createElement("tr");
    [param.nome, resultado, param.unidade, param.vmp].forEach(texto => {
      const celula = document.createElement("td");
      celula.textContent = texto;
      linha.appendChild(celula);
    });

    const celulaStatus = document.createElement("td");
    celulaStatus.textContent = status;
    celulaStatus.className = classe;
    linha.appendChild(celulaStatus);

    fragment.appendChild(linha);
  });

  corpo.replaceChildren(fragment);
  atualizarStatusContextoTabela(data, mes);
  sincronizarAlturaMapaTabela();
}

function atualizarFotoPainelPCQ(point, bairro) {
  const pcqImage = document.getElementById("pcqImage");
  if (!pcqImage) return;

  const imagemDoPonto = IMAGENS_PCQ[point];
  const linhaImagem = pcqImage.closest(".info-row");

  if (imagemDoPonto) {
    pcqImage.src = imagemDoPonto;
    pcqImage.alt = `Foto do local ${bairro || ""}`;
    pcqImage.style.display = "block";
    if (linhaImagem) linhaImagem.style.display = "";
  } else {
    pcqImage.removeAttribute("src");
    pcqImage.alt = "";
    pcqImage.style.display = "none";
    if (linhaImagem) linhaImagem.style.display = "none";
  }
}

function updatePCQ(point) {
  if (!temDadosPCQ()) return;
  const data = pcqData[point];
  if (!data) return;

  atualizarFotoPainelPCQ(point, data.bairro);
  mostrarNoMapa(data);

  const elTitle = document.getElementById("pcqTitle");
  const elType = document.getElementById("pcqType");
  const elAddress = document.getElementById("pcqAddress");
  const elCoords = document.getElementById("pcqCoordinates");

  if (elTitle) elTitle.textContent = data.bairro;
  if (elType) elType.textContent = data.tipo;
  if (elAddress) elAddress.textContent = data.endereco;
  if (elCoords) elCoords.textContent = data.coordenadas;

  atualizarTabelaParametros(data, data[currentMonth] || {});
}

function atualizarBolinhas() {
  if (!temDadosPCQ()) return;

  document.querySelectorAll(".pcq-card").forEach(card => {
    const point = card.dataset.point;
    const mes = (pcqData[point] || {})[currentMonth];
    const dot = card.querySelector(".pcq-status");
    if (!dot) return;

    dot.classList.remove("good", "warn", "none");

    if (!mes || !Object.keys(mes).length || mes.semAgua || mes.semColeta) {
      dot.classList.add("none");
      dot.title = mes?.semAgua
        ? "Ponto sem água no dia da coleta"
        : mes?.semColeta
          ? "Sem coleta neste mês"
          : "Sem dados neste mês";
    } else if (verificarQualidade(mes) === "Potável") {
      dot.classList.add("good");
      dot.title = "Potável";
    } else {
      dot.classList.add("warn");
      dot.title = "Fora do padrão";
    }
  });
}

function renderizarListaPCQ() {
  const container = document.querySelector(".pcq-list");
  if (!container || !temDadosPCQ()) return;

  const entradas = Object.entries(pcqData);
  container.innerHTML = entradas
    .map(
      ([id, info], idx) => `
      <div class="pcq-card${idx === 0 ? " active" : ""}" data-point="${id}">
        <div><div class="pcq-id">${info.bairro}</div></div>
        <div class="pcq-status good"></div>
      </div>
    `
    )
    .join("");

  const tituloPontos = document.querySelector(".pcq-list-block h3");
  if (tituloPontos) {
    tituloPontos.textContent = `Pontos de Coleta (${entradas.length})`;
  }

  container.addEventListener("click", event => {
    const card = event.target.closest(".pcq-card");
    if (!card) return;

    container.querySelectorAll(".pcq-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    updatePCQ(card.dataset.point);
  });
}

function configurarSeletorMes() {
  const monthButton = document.getElementById("monthButton");
  const monthOptions = document.getElementById("monthOptions");
  if (!monthButton || !monthOptions || !temMeses()) return;

  monthOptions.innerHTML = Object.entries(monthNames)
    .map(([chave, rotulo]) => `<button type="button" data-month="${chave}">${rotulo}</button>`)
    .join("");

  function marcarMesSelecionado() {
    if (monthNames[currentMonth]) {
      monthButton.textContent = `${monthNames[currentMonth]} ▾`;
    }
    monthOptions.querySelectorAll("button").forEach(btn => {
      btn.classList.toggle("selected", btn.dataset.month === currentMonth);
    });
  }

  monthButton.addEventListener("click", event => {
    event.stopPropagation();
    monthOptions.classList.toggle("show");
  });

  monthOptions.addEventListener("click", event => {
    const button = event.target.closest("button[data-month]");
    if (!button) return;

    event.stopPropagation();
    currentMonth = button.dataset.month;

    marcarMesSelecionado();
    atualizarBolinhas();
    monthOptions.classList.remove("show");

    const activeCard = document.querySelector(".pcq-card.active");
    if (activeCard) {
      updatePCQ(activeCard.dataset.point);
    }
  });

  document.addEventListener("click", () => {
    monthOptions.classList.remove("show");
  });

  marcarMesSelecionado();
}

// ============================================================
// 4. RESUMO INICIAL DO CARTÃO HERO
// ============================================================

function calcularMediaParametro(entradas, mes, parametro) {
  const valores = entradas
    .map(([, ponto]) => {
      const dadosMes = ponto[mes];
      if (!dadosMes || dadosMes.semAgua || dadosMes.semColeta) return NaN;

      const valor = dadosMes[parametro];
      if (valor === undefined || valor === null || String(valor).trim() === "") {
        return NaN;
      }

      return parseNumero(valor);
    })
    .filter(Number.isFinite);

  if (!valores.length) return "—";

  const media = valores.reduce((soma, valor) => soma + valor, 0) / valores.length;
  return media.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function atualizarResumoInicial(mesSelecionado = heroMonth) {
  if (!temDadosPCQ() || !temMeses()) return;

  const entradas = Object.entries(pcqData);
  const chaves = Object.keys(monthNames);
  const mes = monthNames[mesSelecionado] ? mesSelecionado : (chaves[chaves.length - 1] || "novembro");
  const rotuloMes = monthNames[mes] || "";

  let analisados = 0;
  let conformes = 0;
  let foraPadrao = 0;
  const pontosSemAgua = [];

  entradas.forEach(([id, ponto]) => {
    const dadosMes = ponto[mes];
    if (!dadosMes || dadosMes.semColeta) return;

    if (dadosMes.semAgua) {
      pontosSemAgua.push(ponto.bairro || id);
      return;
    }

    analisados += 1;
    if (verificarQualidade(dadosMes) === "Potável") {
      conformes += 1;
    } else {
      foraPadrao += 1;
    }
  });

  const textMap = {
    homeTotalPoints: `${entradas.length} PCQs monitorados`,
    homeTotalPointsNum: String(entradas.length),
    homeAnalyzedCount: String(analisados),
    homeCompliantCount: String(conformes),
    homeNonCompliantCount: String(foraPadrao),
    homeNoWaterHint: pontosSemAgua.length > 0
      ? `${pontosSemAgua.length} sem água (${pontosSemAgua.join(", ")})`
      : "100% coletados",
    homePh: calcularMediaParametro(entradas, mes, "ph"),
    homeTurbidity: calcularMediaParametro(entradas, mes, "turbidez"),
    homeChlorine: calcularMediaParametro(entradas, mes, "cloro"),
    homeFluoride: calcularMediaParametro(entradas, mes, "fluoreto"),
    homeQualityStatus: `Resumo · ${rotuloMes}`,
    homeLastUpdate: rotuloMes
  };

  Object.entries(textMap).forEach(([id, texto]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = texto;
  });
}

function configurarSeletorMesHero() {
  const heroMonthButton = document.getElementById("heroMonthButton");
  const heroMonthOptions = document.getElementById("heroMonthOptions");
  if (!heroMonthButton || !heroMonthOptions || !temMeses()) return;

  heroMonthOptions.innerHTML = Object.entries(monthNames)
    .map(([chave, rotulo]) => `<button type="button" role="option" data-month="${chave}">${rotulo}</button>`)
    .join("");

  function marcarMesHero() {
    if (monthNames[heroMonth]) {
      heroMonthButton.textContent = `${monthNames[heroMonth]} ▾`;
    }
    heroMonthOptions.querySelectorAll("button").forEach(btn => {
      const selecionado = btn.dataset.month === heroMonth;
      btn.classList.toggle("selected", selecionado);
      btn.setAttribute("aria-selected", String(selecionado));
    });
  }

  heroMonthButton.addEventListener("click", event => {
    event.stopPropagation();
    const vaiAbrir = !heroMonthOptions.classList.contains("show");
    document.querySelectorAll(".month-options.show").forEach(menu => menu.classList.remove("show"));
    heroMonthOptions.classList.toggle("show", vaiAbrir);
    heroMonthButton.setAttribute("aria-expanded", String(vaiAbrir));
  });

  heroMonthOptions.addEventListener("click", event => {
    const button = event.target.closest("button[data-month]");
    if (!button) return;

    event.stopPropagation();
    heroMonth = button.dataset.month;

    marcarMesHero();
    atualizarResumoInicial(heroMonth);

    heroMonthOptions.classList.remove("show");
    heroMonthButton.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", () => {
    heroMonthOptions.classList.remove("show");
    heroMonthButton.setAttribute("aria-expanded", "false");
  });

  marcarMesHero();
}

// ============================================================
// 5. MODAIS E GALERIA DE AMOSTRAS
// ============================================================

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }
}

function configurarModais() {
  window.addEventListener("click", event => {
    if (event.target.classList.contains("modal")) {
      closeModal(event.target.id);
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal").forEach(modal => {
        if (modal.style.display === "flex") closeModal(modal.id);
      });
      return;
    }

    const amostraModal = document.getElementById("modal-amostra");
    if (!amostraModal || amostraModal.style.display !== "flex") return;

    if (event.key === "ArrowLeft") showSample(currentSample - 1);
    if (event.key === "ArrowRight") showSample(currentSample + 1);
  });
}

const samplePoints = Object.keys(IMAGENS_PCQ);

function showSample(index) {
  if (!samplePoints.length || !temDadosPCQ()) return;

  currentSample = (index + samplePoints.length) % samplePoints.length;
  const point = samplePoints[currentSample];
  const data = pcqData[point] || {};

  const img = document.getElementById("sampleModalImg");
  if (img) {
    img.src = IMAGENS_PCQ[point];
    img.alt = `Amostra de água do setor ${data.bairro || ""}`;
  }

  const titleEl = document.getElementById("sampleModalTitle");
  const infoEl = document.getElementById("sampleModalInfo");
  const countEl = document.getElementById("sampleModalCount");

  if (titleEl) titleEl.textContent = data.bairro || "";
  if (infoEl) infoEl.textContent = [data.tipo, data.endereco].filter(Boolean).join(" · ");
  if (countEl) countEl.textContent = `${currentSample + 1} de ${samplePoints.length}`;
}

function openSample(index) {
  showSample(index);
  openModal("modal-amostra");
}

function configurarGaleriaAmostras() {
  const samplesGrid = document.getElementById("samplesGrid");
  if (!samplesGrid || !temDadosPCQ()) return;

  samplePoints.forEach((point, index) => {
    const data = pcqData[point] || {};
    const card = document.createElement("button");
    card.type = "button";
    card.className = "sample-card reveal";
    card.innerHTML = `
      <div class="sample-img">
        <img src="${IMAGENS_PCQ[point]}" alt="Amostra de água do setor ${data.bairro || ""}" loading="lazy">
      </div>
      <div class="sample-body">
        <h3>${data.bairro || ""}</h3>
        <span class="sample-type">${data.tipo || ""}</span>
      </div>
    `;

    card.addEventListener("click", () => openSample(index));
    samplesGrid.appendChild(card);
    revealObserver.observe(card);

    requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        card.classList.add("visible");
      }
    });
  });

  document.getElementById("samplePrev")?.addEventListener("click", () => showSample(currentSample - 1));
  document.getElementById("sampleNext")?.addEventListener("click", () => showSample(currentSample + 1));

  document.getElementById("sampleShowData")?.addEventListener("click", () => {
    const point = samplePoints[currentSample];
    closeModal("modal-amostra");

    const card = [...document.querySelectorAll(".pcq-card")].find(c => c.dataset.point === point);
    if (card) card.click();

    rolarParaElemento("#mapa");
  });
}

// ============================================================
// 6. CONTROLE DOS VÍDEOS DE CONSCIENTIZAÇÃO
// ============================================================

function configurarVideosConscientizacao() {
  const videos = document.querySelectorAll("#conscientizacao video");
  videos.forEach(videoAtual => {
    videoAtual.addEventListener("play", () => {
      videos.forEach(outroVideo => {
        if (outroVideo !== videoAtual && !outroVideo.paused) {
          outroVideo.pause();
        }
      });
    });
  });
}

// ============================================================
// 7. RELATÓRIOS TÉCNICOS MENSAIS
// ============================================================

const RELATORIOS_TECNICOS = [
  {
    mesCodigo: "06",
    mesAno: "Junho / 2026",
    coletas: "Coletas: 27 e 28/05/2026",
    pontos: "Pontos P1 a P16 (16 setores)",
    resumo:
      "Análise inicial dos 16 pontos urbanos. Conformidade geral de pH, fluoreto e microbiologia; alerta pontual de cloro residual livre abaixo de 0,2 mg/L nos setores Serra Verde (P9) e Jardim Limeira (P10).",
    arquivo: "relatorios/relatorio_06_2026.pdf"
  },
  {
    mesCodigo: "08",
    mesAno: "Agosto / 2026",
    coletas: "Coletas: 11 e 18/08/2026",
    pontos: "Pontos P1 a P16 (16 setores)",
    resumo:
      "Acompanhamento mensal após hidrômetro. Identificada reincidência de baixo cloro residual em P9 e P10 e presença pontual de coliformes totais em P4, P6, P9 e P11, com ausência de coliformes termotolerantes.",
    arquivo: "relatorios/relatorio_08_2026.pdf"
  },
  {
    mesCodigo: "09",
    mesAno: "Setembro / 2026",
    coletas: "Coletas: 01 e 15/09/2026",
    pontos: "Pontos P1 a P16 (16 setores)",
    resumo:
      "Avaliação detalhada da rede de distribuição. Baixo residual de cloro observado em P2, P7, P9 e P10 e ocorrência de coliformes totais em P5, P9, P10, P11 e P16; ausência total de contaminação fecal.",
    arquivo: "relatorios/relatorio_09_2026.pdf"
  },
  {
    mesCodigo: "10",
    mesAno: "Outubro / 2026",
    coletas: "Coletas: 06 e 20/10/2026",
    pontos: "Pontos P1 a P17 (+ Serrano 2)",
    resumo:
      "Inclusão do ponto complementar P17 (Serrano 2) durante crise hídrica e racionamento. Desabastecimento impediu coleta físico-química em P1 e P5; alterações registradas em P2, P6, P9 e P10.",
    arquivo: "relatorios/relatorio_10_2026.pdf"
  },
  {
    mesCodigo: "11",
    mesAno: "Novembro / 2026",
    coletas: "Coleta: 24/11/2026",
    pontos: "Pontos P1 a P17 (17 setores)",
    resumo:
      "Monitoramento sob racionamento hídrico (sem água na rede em P3 e P4). Irregularidades críticas de cloro e coliformes em P1, P10, P11, P13, P14 e P17, reforçando a necessidade de ajustes operacionais.",
    arquivo: "relatorios/relatorio_11_2026.pdf"
  }
];

function renderizarRelatorios(filtroMes = "todos") {
  const grid = document.getElementById("grid-relatorios");
  if (!grid) return;

  const filtrados =
    filtroMes === "todos"
      ? RELATORIOS_TECNICOS
      : RELATORIOS_TECNICOS.filter(item => item.mesCodigo === filtroMes);

  grid.innerHTML = filtrados
    .map(
      rel => `
    <article class="relatorio-card reveal">
      <div>
        <div class="relatorio-meta">
          <span class="relatorio-tag">${rel.mesAno}</span>
          <span>${rel.coletas}</span>
        </div>
        <h3>Relatório Técnico — ${rel.mesAno}</h3>
        <p class="relatorio-resumo"><strong>Abrangência:</strong> ${rel.pontos}.<br>${rel.resumo}</p>
      </div>
      <div class="relatorio-links">
        <a href="${rel.arquivo}" target="_blank" rel="noopener noreferrer" class="btn-relatorio btn-visualizar">
          Abrir PDF
        </a>
        <a href="${rel.arquivo}" download class="btn-relatorio btn-baixar">
          Baixar
        </a>
      </div>
    </article>
  `
    )
    .join("");

  grid.querySelectorAll(".relatorio-card").forEach(card => {
    revealObserver.observe(card);
    requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        card.classList.add("visible");
      }
    });
  });
}

function configurarRelatorios() {
  renderizarRelatorios();

  const botoes = document.querySelectorAll(".filtro-btn");
  botoes.forEach(btn => {
    btn.addEventListener("click", () => {
      botoes.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderizarRelatorios(btn.dataset.mes);
    });
  });
}

// ============================================================
// 8. INICIALIZAÇÃO
// ============================================================

configurarNavegacao();
renderizarListaPCQ();
configurarSeletorMes();
configurarSeletorMesHero();

const primeiroPonto = temDadosPCQ() ? (Object.keys(pcqData)[0] || "P1") : "P1";
updatePCQ(primeiroPonto);
atualizarBolinhas();
atualizarResumoInicial();

configurarModais();
configurarGaleriaAmostras();
configurarVideosConscientizacao();
configurarRelatorios();
configurarRevelacao();

window.addEventListener("load", sincronizarAlturaMapaTabela);
window.addEventListener("resize", sincronizarAlturaMapaTabela);