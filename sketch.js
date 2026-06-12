// --- VARIÁVEIS DE CONTROLO DE ECRÃ E NAVEGAÇÃO ---
let ecraAtual = "loading"; // loading, tempo, colheita
let tempoCarregamento = 0;
let botaoTempo, botaoColheita;

// --- DADOS DO APLICATIVO ---
let culturaSelecionada = "Soja";
let dataPlantioInput;
let resultadoCalculo = "";
let progressoSafra = 0;
let dicaSustentavel = "Pratique a rotação de culturas com braquiária para fixar nitrogênio no solo.";

// --- CONFIGURAÇÃO INICIAL ---
function setup() {
  createCanvas(400, 600); // Tamanho padrão de ecrã de telemóvel
  
  // Criar os botões de navegação (mas mantê-los escondidos no início)
  botaoTempo = createButton('Painel do Tempo');
  botaoTempo.position(20, 550);
  botaoTempo.size(170, 35);
  botaoTempo.style('background-color', '#0A2540'); // Azul escuro
  botaoTempo.style('color', '#FFFFFF');
  botaoTempo.style('border', 'none');
  botaoTempo.style('border-radius', '5px');
  botaoTempo.mousePressed(() => mudeEcra("tempo"));
  botaoTempo.hide();
  
  botaoColheita = createButton('Cronograma');
  botaoColheita.position(210, 550);
  botaoColheita.size(170, 35);
  botaoColheita.style('background-color', '#0F2E22'); // Verde escuro
  botaoColheita.style('color', '#FFFFFF');
  botaoColheita.style('border', 'none');
  botaoColheita.style('border-radius', '5px');
  botaoColheita.mousePressed(() => mudeEcra("colheita"));
  botaoColheita.hide();
  
  // Criar botões para simular a escolha de culturas no ecrã de colheita
  criarBotoesCulturas();
}

// --- LOOP DE DESENHO DO P5.JS ---
function draw() {
  background('#F4F6F9'); // Fundo cinza claro padrão
  
  if (ecraAtual === "loading") {
    desenharEcraLoading();
  } else if (ecraAtual === "tempo") {
    desenharEcraTempo();
  } else if (ecraAtual === "colheita") {
    desenharEcraColheita();
  }
}

// --- 1. ECRÃ DE LOADING (MAPA DO BRASIL) ---
function desenharEcraLoading() {
  background('#0F2E22'); // Verde Escuro
  
  // Desenho estilizado/simbólico do Mapa do Brasil (Formas geométricas combinadas)
  push();
  translate(width/2, height/2 - 40);
  fill('#0A2540'); // Azul Escuro para o mapa
  stroke('#00FF88');
  strokeWeight(2);
  // Silhueta aproximada do Brasil usando um polígono
  beginShape();
  vertex(-80, -60);  // Norte/Amazonas
  vertex(20, -70);   // Nordeste topo
  vertex(70, -20);   // Ponta do Nordeste
  vertex(40, 40);    // Sudeste
  vertex(10, 90);    // Sul
  vertex(-30, 60);   // Centro-Oeste baixo
  vertex(-90, 10);   // Bolívia/Acre fronteira
  endShape(CLOSE);
  pop();
  
  // Título do App
  textAlign(CENTER);
  fill(255);
  textSize(28);
  textStyle(BOLD);
  text("EcoSafra Brasil", width/2, height/2 + 100);
  
  textSize(14);
  textStyle(NORMAL);
  fill('#00FF88');
  text("Agro Forte e Sustentável", width/2, height/2 + 125);
  
  // Barra de carregamento simulada
  tempoCarregamento += 1;
  fill('#0A2540');
  rect(width/2 - 100, height/2 + 160, 200, 10, 5);
  fill('#00FF88');
  let larguraProgresso = map(tempoCarregamento, 0, 150, 0, 200);
  rect(width/2 - 100, height/2 + 160, min(larguraProgresso, 200), 10, 5);
  
  // Transição automática após uns 2.5 segundos (150 frames)
  if (tempoCarregamento > 150) {
    mudeEcra("tempo");
  }
}

// --- 2. ECRÃ DO PAINEL DO TEMPO ---
function desenharEcraTempo() {
  // Cabeçalho
  fill('#0F2E22');
  rect(0, 0, 400, 70);
  fill(255);
  textSize(20);
  textAlign(LEFT);
  text("Painel do Tempo", 20, 42);
  
  // Card Principal de Clima
  fill(255);
  noStroke();
  rect(20, 90, 360, 160, 10);
  
  fill('#0A2540');
  textSize(16);
  textStyle(BOLD);
  text("Curitiba, PR", 40, 130);
  
  textSize(48);
  text("24°C", 40, 190);
  
  textSize(14);
  textStyle(NORMAL);
  fill(100);
  text("Humidade: 72%", 40, 220);
  text("Vento: 14 km/h", 160, 220);
  
  // Desenho do Sol/Nuvem (Símbolo do tempo)
  fill('#FFD166');
  ellipse(300, 150, 50, 50);
  
  // Caixa de Alerta Sustentável Dinâmico
  fill('#EBF6FF'); // Azul claro de fundo
  stroke('#0A2540');
  rect(20, 270, 360, 140, 10);
  
  noStroke();
  fill('#0A2540');
  textSize(15);
  textStyle(BOLD);
  text("⚠️ ALERTA SUSTENTÁVEL:", 40, 305);
  
  textSize(13);
  textStyle(NORMAL);
  fill(50);
  let mensagemAlerta = "Condições Ideais: Período perfeito para a aplicação de manejos biológicos e checagem da saúde da lavoura sem riscos de chuvas fortes.";
  text(mensagemAlerta, 40, 325, 320, 80);
}

// --- 3. ECRÃ DO CRONOGRAMA DE COLHEITA ---
function desenharEcraColheita() {
  // Cabeçalho
  fill('#0A2540');
  rect(0, 0, 400, 70);
  fill(255);
  textSize(20);
  textAlign(LEFT);
  text("Cronograma de Colheita", 20, 42);
  
  // Seleção de Cultura
  fill(50);
  textSize(14);
  text("Selecione a Cultura:", 20, 100);
  
  // O utilizador clica nos botões (renderizados via HTML na função mostrarBotoes)
  // Mostrar o que está selecionado atualmente
  fill('#0F2E22');
  textSize(15);
  textStyle(BOLD);
  text("Selecionado: " + culturaSelecionada, 20, 160);
  
  // Card de Resultado e Cálculo
  fill(255);
  noStroke();
  rect(20, 180, 360, 220, 10);
  
  fill(50);
  textSize(14);
  textStyle(BOLD);
  text("Simulação da Safra:", 40, 210);
  
  textStyle(NORMAL);
  textSize(13);
  text("Ciclo da Planta: " + (culturaSelecionada === "Soja" ? "120 dias" : culturaSelecionada === "Milho" ? "130 days" : "90 dias"), 40, 235);
  text("Previsão de Colheita: Próximos meses", 40, 255);
  
  // Barra de Progresso da Safra Visual
  fill('#E0E0E0');
  rect(40, 280, 320, 15, 7);
  fill('#00FF88'); // Barra verde brilhante
  rect(40, 280, 180, 15, 7); // Simulação de 60% concluído
  
  fill(100);
  textSize(11);
  text("Dias decorridos: 72 dias (60%)", 40, 310);
  
  // Caixa de Dica Técnica Sustentável
  fill('#EAF4F0');
  rect(40, 330, 320, 55, 5);
  fill('#0F2E22');
  textSize(11);
  textStyle(ITALIC);
  text(dicaSustentavel, 50, 345, 300, 40);
}

// --- FUNÇÕES AUXILIARES DE INTERFAZ / BOTÕES ---
function mudeEcra(novoEcra) {
  ecraAtual = novoEcra;
  
  if (ecraAtual === "loading") {
    botaoTempo.hide();
    botaoColheita.hide();
    esconderBotoesCulturas();
  } else {
    botaoTempo.show();
    botaoColheita.show();
    if (ecraAtual === "colheita") {
      mostrarBotoesCulturas();
    } else {
      esconderBotoesCulturas();
    }
  }
}

// Criar botões nativos para escolher a cultura no p5.js
let btnSoja, btnMilho, btnFeijao;
function criarBotoesCulturas() {
  btnSoja = createButton('Soja');
  btnSoja.position(20, 110);
  btnSoja.mousePressed(() => selecionarCultura("Soja"));
  
  btnMilho = createButton('Milho');
  btnMilho.position(80, 110);
  btnMilho.mousePressed(() => selecionarCultura("Milho"));
  
  btnFeijao = createButton('Feijão');
  btnFeijao.position(140, 110);
  btnFeijao.mousePressed(() => selecionarCultura("Feijão"));
  
  esconderBotoesCulturas();
}

function selecionarCultura(nome) {
  culturaSelecionada = nome;
  if (nome === "Soja") {
    dicaSustentavel = "Pratique a rotação de culturas com braquiária para fixar nitrogênio no solo de forma natural.";
  } else if (nome === "Milho") {
    dicaSustentavel = "Utilize o controle biológico contra a lagarta-do-cartucho para reduzir o uso de defensivos químicos.";
  } else {
    dicaSustentavel = "Monitore a umidade do solo constantemente; o feijão é muito sensível ao estresse hídrico.";
  }
}

function mostrarBotoesCulturas() {
  btnSoja.show();
  btnMilho.show();
  btnFeijao.show();
}

function esconderBotoesCulturas() {
  btnSoja.hide();
  btnMilho.hide();
  btnFeijao.hide();
}
