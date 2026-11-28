// Smooth scroll for ALL anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const header = document.getElementById('header');
      const headerH = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Header shadow on scroll
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
});

// Reveal animation on scroll
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// Mês selecionado inicialmente (pega automaticamente o último mês de monthNames)
const chavesMesesDisponiveis = typeof monthNames !== "undefined" ? Object.keys(monthNames) : [];
let currentMonth = chavesMesesDisponiveis[chavesMesesDisponiveis.length - 1] || "novembro";

// Converte string numérica (incluindo "<0,02" ou ">0,02") para número
function parseNumero(valor) {
  if (valor === undefined || valor === null) return NaN;
  const limpo = String(valor).replace(/[<>]/g, "").replace(",", ".").trim();
  return parseFloat(limpo);
}

// Verifica se a água está dentro dos padrões da Portaria GM/MS nº 888/2021
function verificarQualidade(data) {
  if (!data) return "Sem dados";
  if (data.semAgua) return "Sem água";
  if (data.semColeta) return "Sem coleta";

  const ph = parseNumero(data.ph);
  const cor = parseNumero(data.cor);
  const turbidez = parseNumero(data.turbidez);
  const cloro = parseNumero(data.cloro);
  const fluoreto = parseNumero(data.fluoreto);

  const phOk = !isNaN(ph) && ph >= 6.0 && ph <= 9.5;
  const corOk = !isNaN(cor) && cor <= 15;
  const turbidezOk = !isNaN(turbidez) && turbidez <= 5.0;
  const cloroOk = !isNaN(cloro) && cloro >= 0.2 && cloro <= 5.0;
  const fluoretoOk = !isNaN(fluoreto) && fluoreto <= 1.5;

  const coliformesOk =
    String(data.coliformesTotais).trim().toLowerCase() === "ausente" &&
    String(data.coliformesTermotolerantes).trim().toLowerCase() === "ausente";

  return phOk && corOk && turbidezOk && cloroOk && fluoretoOk && coliformesOk
    ? "Potável"
    : "Fora do padrão";
}

// Fotos da água coletada em cada ponto
const imagensPCQ = {
  P1: "img/P1 - Paraiso do Ipes.jpeg",
  P2: "img/P2 - Area verde.jpeg",
  P3: "img/P3 - Setor Bueno.jpeg",
  P4: "img/P4 - Setor Marista.jpeg",
  P5: "img/P5 - NOVA FRONTEIRA.jpeg",
  P6: "img/P6 - JARDIM AMERICA.jpeg",
  P7: "img/P7 - PARQUE DAS AGUAS.jpeg",
  P8: "img/P8- Bela Vista.jpg.jpeg.jpeg",
  P9: "img/P9 - Residencial Serra Verde.jpeg",
  P10: "img/P10 - Jardim Limeira.jpeg",
  P11: "img/P11 - Parque dos Buritis.jpeg",
  P12: "img/P12 - Universitario.jpeg",
  P13: "img/P13 - Serrano 1.jpg.jpeg",
  P14: "img/P14 - Novo Jardim Paulista.jpg.jpeg",
  P15: "img/P15 - Centro.jpg.jpeg",
  P16: "img/P16 - Setor Oeste.jpg.jpeg"
};

// Converte coordenadas no formato 10°11'48.13"S 48°54'32.24"W para decimal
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

// Centraliza o mapa no ponto selecionado
function mostrarNoMapa(point, data) {
  const mapa = document.getElementById("pcqMap");
  const pos = dmsParaDecimal(data.coordenadas);
  if (!mapa || !pos) return;

  const src = `https://maps.google.com/maps?q=${pos.lat.toFixed(6)},${pos.lng.toFixed(6)}&z=17&output=embed`;
  if (mapa.src !== src) mapa.src = src;

  const label = document.getElementById("pcqMapLabel");
  if (label) label.textContent = data.bairro;
}

// Parâmetros da tabela "Padrões de Qualidade da Água"
const ausente = valor => String(valor).trim().toLowerCase() === "ausente";

const parametrosTabela = [
  {
    nome: "pH", unidade: "—", vmp: "6,0 – 9,5", campo: "ph",
    ok: v => parseNumero(v) >= 6.0 && parseNumero(v) <= 9.5
  },
  {
    nome: "Turbidez", unidade: "NTU", vmp: "máx. 5,0", campo: "turbidez",
    ok: v => parseNumero(v) <= 5.0
  },
  {
    nome: "Cloro Residual Livre", unidade: "mg/L", vmp: "0,2 – 5,0", campo: "cloro",
    ok: v => parseNumero(v) >= 0.2 && parseNumero(v) <= 5.0
  },
  {
    nome: "Fluoreto", unidade: "mg/L", vmp: "máx. 1,5", campo: "fluoreto",
    ok: v => parseNumero(v) <= 1.5
  },
  {
    nome: "Coliformes Totais", unidade: "NMP/100mL", vmp: "Ausência", campo: "coliformesTotais",
    ok: ausente, texto: v => ausente(v) ? "Ausente" : `${v} (Presente)`
  },
  {
    nome: "Coliformes Termotolerantes", unidade: "NMP/100mL", vmp: "Ausência", campo: "coliformesTermotolerantes",
    ok: ausente, texto: v => ausente(v) ? "Ausente" : `${v} (Presente)`
  },
  {
    nome: "Cor Aparente", unidade: "uH", vmp: "máx. 15", campo: "cor",
    ok: v => parseNumero(v) <= 15
  }
];

function atualizarTabelaParametros(point, data, mes) {
  const corpo = document.getElementById("paramsBody");
  if (!corpo) return;

  corpo.innerHTML = "";

  const isSemAgua = Boolean(mes.semAgua);
  const isSemColeta = Boolean(mes.semColeta);

  parametrosTabela.forEach(param => {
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

    corpo.appendChild(linha);
  });

  const elPoint = document.getElementById("paramsPoint");
  if (elPoint) elPoint.textContent = data.bairro;

  const pill = document.getElementById("paramsQuality");
  const nota = document.getElementById("paramsNote");

  if (isSemAgua) {
    if (pill) {
      pill.textContent = "Sem água";
      pill.classList.remove("bad");
    }
    if (nota) {
      nota.textContent = "Observação: Ponto sem água no dia da coleta.";
      nota.hidden = false;
    }
  } else if (isSemColeta) {
    if (pill) {
      pill.textContent = "Sem coleta";
      pill.classList.remove("bad");
    }
    if (nota) {
      nota.textContent = "Observação: Sem coleta neste mês.";
      nota.hidden = false;
    }
  } else {
    const qualidade = Object.keys(mes).length ? verificarQualidade(mes) : "Sem dados";
    if (pill) {
      pill.textContent = qualidade;
      pill.classList.toggle("bad", qualidade === "Fora do padrão");
    }
    if (nota) {
      nota.textContent = "";
      nota.hidden = true;
    }
  }

  sincronizarAlturaMapaTabela();
}

// Atualiza as informações do ponto
function updatePCQ(point) {
  if (typeof pcqData === "undefined") return;
  const data = pcqData[point];
  const pcqImage = document.getElementById("pcqImage");

  if (pcqImage) {
    const imagemDoPonto = imagensPCQ[point];
    const linhaImagem = pcqImage.closest(".info-row");

    if (imagemDoPonto) {
      pcqImage.src = imagemDoPonto;
      pcqImage.alt = `Foto do local ${data?.bairro || ''}`;
      pcqImage.style.display = "block";
      if (linhaImagem) linhaImagem.style.display = "";
    } else {
      pcqImage.removeAttribute("src");
      pcqImage.alt = "";
      pcqImage.style.display = "none";
      if (linhaImagem) linhaImagem.style.display = "none";
    }
  }

  if (!data) return;

  mostrarNoMapa(point, data);

  const mes = data[currentMonth] || {};

  const elTitle = document.getElementById("pcqTitle");
  const elType = document.getElementById("pcqType");
  const elAddress = document.getElementById("pcqAddress");
  const elCoords = document.getElementById("pcqCoordinates");

  if (elTitle) elTitle.textContent = data.bairro;
  if (elType) elType.textContent = data.tipo;
  if (elAddress) elAddress.textContent = data.endereco;
  if (elCoords) elCoords.textContent = data.coordenadas;

  atualizarTabelaParametros(point, data, mes);
}

// 1. Gera automaticamente os cards dos pontos a partir de pcqData (dados-pcq.js)
const pcqListContainer = document.querySelector(".pcq-list");
if (pcqListContainer && typeof pcqData !== "undefined") {
  pcqListContainer.innerHTML = Object.entries(pcqData)
    .map(([id, info], idx) => `
      <div class="pcq-card${idx === 0 ? " active" : ""}" data-point="${id}">
        <div><div class="pcq-id">${info.bairro}</div></div>
        <div class="pcq-status good"></div>
      </div>
    `)
    .join("");

  const tituloPontos = document.querySelector(".pcq-list-block h3");
  if (tituloPontos) {
    tituloPontos.textContent = `Pontos de Coleta (${Object.keys(pcqData).length})`;
  }
}

// 2. Selecionar ponto P1, P2, P3... (delegação de eventos no container)
if (pcqListContainer) {
  pcqListContainer.addEventListener("click", (event) => {
    const card = event.target.closest(".pcq-card");
    if (!card) return;

    pcqListContainer.querySelectorAll(".pcq-card")
      .forEach(c => c.classList.remove("active"));

    card.classList.add("active");
    const point = card.dataset.point;
    updatePCQ(point);
  });
}

// Cor da bolinha de cada ponto conforme o mês selecionado
function atualizarBolinhas() {
  if (typeof pcqData === "undefined") return;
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

// 3. Gera automaticamente os botões de meses e configura o seletor
const monthButton = document.getElementById("monthButton");
const monthOptions = document.getElementById("monthOptions");

if (monthOptions && typeof monthNames !== "undefined") {
  monthOptions.innerHTML = Object.entries(monthNames)
    .map(([chave, rotulo]) => `<button type="button" data-month="${chave}">${rotulo}</button>`)
    .join("");
}

function marcarMesSelecionado() {
  if (!monthButton || !monthOptions || typeof monthNames === "undefined") return;
  if (monthNames[currentMonth]) {
    monthButton.textContent = monthNames[currentMonth] + " ▾";
  }
  monthOptions.querySelectorAll("button").forEach(b =>
    b.classList.toggle("selected", b.dataset.month === currentMonth));
}

if (monthButton && monthOptions) {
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
}

// Começa mostrando o primeiro ponto cadastrado
const primeiroPonto = typeof pcqData !== "undefined" ? (Object.keys(pcqData)[0] || "P1") : "P1";
updatePCQ(primeiroPonto);
marcarMesSelecionado();
atualizarBolinhas();

// Active nav highlight on scroll
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});

// Session / logout (nav)
const navUser = document.getElementById('navUser');
if (navUser) {
  const raw = localStorage.getItem('ypora_session');
  let session = null;
  try { session = raw ? JSON.parse(raw) : null; } catch (e) { session = null; }

  if (session && session.name) {
    const roleLabel = session.role === 'admin' ? 'Administrador' : 'Usuário';
    navUser.innerHTML = `
      <span class="user-greet">👋 ${session.name} · ${roleLabel}</span>
      <button type="button" class="btn-logout" id="btnLogout">Sair</button>
    `;
    document.getElementById('btnLogout').addEventListener('click', () => {
      localStorage.removeItem('ypora_session');
      window.location.href = 'login.html';
    });
  } else {
    navUser.innerHTML = `<a href="login.html" class="btn-login">Entrar</a>`;
  }
}

// Atualiza o cartão inicial com o resumo de conformidade e médias da coleta mais recente
function atualizarResumoInicial() {
  if (typeof pcqData === "undefined" || typeof monthNames === "undefined") return;

  const entradas = Object.entries(pcqData);
  const chavesMeses = Object.keys(monthNames);
  const mes = chavesMeses[chavesMeses.length - 1];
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

  function calcularMedia(parametro) {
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
      .filter(valor => Number.isFinite(valor));

    if (!valores.length) return "—";

    const media = valores.reduce((soma, valor) => soma + valor, 0) / valores.length;

    return media.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  const elTotal = document.getElementById("homeTotalPoints");
  const elAnalisados = document.getElementById("homeAnalyzedCount");
  const elNoWater = document.getElementById("homeNoWaterHint");
  const elConformes = document.getElementById("homeCompliantCount");
  const elFora = document.getElementById("homeNonCompliantCount");
  const elPh = document.getElementById("homePh");
  const elTurbidity = document.getElementById("homeTurbidity");
  const elChlorine = document.getElementById("homeChlorine");
  const elFluoride = document.getElementById("homeFluoride");
  const elStatus = document.getElementById("homeQualityStatus");
  const elLastUpdate = document.getElementById("homeLastUpdate");

  if (elTotal) elTotal.textContent = `${entradas.length} PCQs monitorados`;
  if (elAnalisados) elAnalisados.textContent = String(analisados);
  if (elConformes) elConformes.textContent = String(conformes);
  if (elFora) elFora.textContent = String(foraPadrao);
  if (elNoWater) {
    elNoWater.textContent = pontosSemAgua.length > 0
      ? `${pontosSemAgua.length} sem água (${pontosSemAgua.join(", ")})`
      : "100% coletados";
  }

  if (elPh) elPh.textContent = calcularMedia("ph");
  if (elTurbidity) elTurbidity.textContent = calcularMedia("turbidez");
  if (elChlorine) elChlorine.textContent = calcularMedia("cloro");
  if (elFluoride) elFluoride.textContent = calcularMedia("fluoreto");
  if (elStatus) elStatus.textContent = `Resumo · ${rotuloMes}`;
  if (elLastUpdate) elLastUpdate.textContent = rotuloMes;
}

atualizarResumoInicial();

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

window.onclick = function (event) {
  if (event.target.classList.contains('modal')) {
    closeModal(event.target.id);
  }
};

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    document.querySelectorAll('.modal').forEach(modal => {
      if (modal.style.display === 'flex') closeModal(modal.id);
    });
  }
});

// Galeria de fotos das amostras
const samplesGrid = document.getElementById('samplesGrid');
const samplePoints = typeof imagensPCQ !== 'undefined' ? Object.keys(imagensPCQ) : [];
let currentSample = 0;

if (samplesGrid && typeof pcqData !== 'undefined') {
  samplePoints.forEach((point, index) => {
    const data = pcqData[point] || {};
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'sample-card reveal';
    card.innerHTML = `
      <div class="sample-img">
        <img src="${imagensPCQ[point]}" alt="Amostra de água do setor ${data.bairro || ''}" loading="lazy">
      </div>
      <div class="sample-body">
        <h3>${data.bairro || ''}</h3>
        <span class="sample-type">${data.tipo || ''}</span>
      </div>
    `;
    card.addEventListener('click', () => openSample(index));
    samplesGrid.appendChild(card);

    if (typeof observer !== 'undefined') {
      observer.observe(card);
    }
    requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        card.classList.add('visible');
      }
    });
  });
}

function showSample(index) {
  if (!samplePoints.length || typeof pcqData === 'undefined') return;
  currentSample = (index + samplePoints.length) % samplePoints.length;
  const point = samplePoints[currentSample];
  const data = pcqData[point] || {};
  const img = document.getElementById('sampleModalImg');
  if (img) {
    img.src = imagensPCQ[point];
    img.alt = `Amostra de água do setor ${data.bairro || ''}`;
  }
  const titleEl = document.getElementById('sampleModalTitle');
  const infoEl = document.getElementById('sampleModalInfo');
  const countEl = document.getElementById('sampleModalCount');
  if (titleEl) titleEl.textContent = data.bairro || '';
  if (infoEl) infoEl.textContent = [data.tipo, data.endereco].filter(Boolean).join(' · ');
  if (countEl) countEl.textContent = `${currentSample + 1} de ${samplePoints.length}`;
}

function openSample(index) {
  showSample(index);
  openModal('modal-amostra');
}

document.getElementById('samplePrev')?.addEventListener('click', () => showSample(currentSample - 1));
document.getElementById('sampleNext')?.addEventListener('click', () => showSample(currentSample + 1));

document.addEventListener('keydown', (event) => {
  const modal = document.getElementById('modal-amostra');
  if (!modal || modal.style.display !== 'flex') return;
  if (event.key === 'ArrowLeft') showSample(currentSample - 1);
  if (event.key === 'ArrowRight') showSample(currentSample + 1);
});

document.getElementById('sampleShowData')?.addEventListener('click', () => {
  const point = samplePoints[currentSample];
  closeModal('modal-amostra');
  const card = [...document.querySelectorAll('.pcq-card')]
    .find(c => c.dataset.point === point);
  if (card) card.click();
  const header = document.getElementById('header');
  const headerH = header ? header.offsetHeight : 0;
  const mapaSec = document.getElementById('mapa');
  if (mapaSec) {
    const top = mapaSec.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top, behavior: 'smooth' });
  }
});

function sincronizarAlturaMapaTabela() {
  const tabela = document.querySelector('.table-wrapper');
  const mapa = document.querySelector('.map-container');
  if (!tabela || !mapa) return;

  if (window.innerWidth > 900) {
    mapa.style.height = `${tabela.offsetHeight}px`;
  } else {
    mapa.style.height = '';
  }
}

window.addEventListener('load', sincronizarAlturaMapaTabela);
window.addEventListener('resize', sincronizarAlturaMapaTabela);

// Menu mobile responsivo
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.querySelector('header nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mainNav.classList.remove('open'));
  });
}