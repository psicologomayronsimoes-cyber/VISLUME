/* Vislume · base clínica
   Pensamento, crença, esquema e modo são coisas diferentes e ficam em estruturas diferentes:
   - pensamento automático: a frase que passa na cena (fica na missão)
   - crença intermediária e central: regra e ideia por trás da frase (fica na missão)
   - esquema: tema antigo e duradouro (ESQUEMAS)
   - modo: o estado que está ativo agora (MODOS) */
window.VS = window.VS || {};

VS.MODOS = {
  orvalho: {
    nome: 'Orvalho', modo: 'Criança Vulnerável', grupo: 'Modo criança', cor: '#B895C2',
    aparencia: 'Um corpo pequeno, encolhido sob uma folha grande. Tem um brilho fraco no peito.',
    jeito: 'Fala baixo. Quase sempre espera que alguém perceba antes de pedir.',
    funcao: 'Sente a dor direta: medo, tristeza, solidão, vergonha. É a parte que mais precisa de cuidado e a que mais costuma ser escondida.',
    aparece: 'Quando algo lembra abandono, rejeição, crítica ou desamparo.',
    falas: ['Você também vai embora?', 'Eu só queria que alguém ficasse.', 'Não conta pra ninguém que doeu.'],
    precisa: 'Presença, proteção e validação.',
    estrategias: ['Reconhecer a dor antes de tentar resolver', 'Perguntar: "do que você precisa agora?"', 'Pedir companhia ou ajuda de forma direta', 'Imagem ou carta de cuidado, com o terapeuta']
  },
  brasa: {
    nome: 'Brasa', modo: 'Criança Zangada', grupo: 'Modo criança', cor: '#EE6732',
    aparencia: 'Pés firmes, punhos fechados. Folhas em forma de chama sobem pelos ombros.',
    jeito: 'Direta e quente. Protesta quando algo parece injusto.',
    funcao: 'Mostra que uma necessidade não foi atendida ou que um limite foi cruzado. A raiva traz informação; o que se faz com ela é outra decisão.',
    aparece: 'Diante de descaso, controle ou injustiça.',
    falas: ['Isso não é justo!', 'Ninguém me escuta aqui.', 'Chega. Agora vão me ouvir.'],
    precisa: 'Ser ouvida, ter o limite respeitado, descarregar sem ferir.',
    estrategias: ['Nomear o que foi ultrapassado', 'Baixar a ativação do corpo antes de responder', 'Transformar acusação em pedido', 'Diferenciar sentir raiva de agredir']
  },
  rajada: {
    nome: 'Rajada', modo: 'Criança Impulsiva', grupo: 'Modo criança', cor: '#F7AF2B',
    aparencia: 'Sempre no meio de um salto, com fitas soltas atrás.',
    jeito: 'Rápida, viva, impaciente. Quer agora.',
    funcao: 'Busca alívio ou prazer imediato e tem dificuldade de esperar. Guarda também espontaneidade e vontade.',
    aparece: 'Quando a espera, o tédio ou a frustração ficam desconfortáveis.',
    falas: ['Manda logo a mensagem!', 'Depois a gente vê.', 'Se eu quero, por que esperar?'],
    precisa: 'Limite gentil, tempo e um jeito seguro de se expressar.',
    estrategias: ['Criar um intervalo entre vontade e ação', 'Surfar a urgência em vez de brigar com ela', 'Combinar limites antes da situação', 'Reservar espaço para prazer e brincadeira']
  },
  nevoa: {
    nome: 'Névoa', modo: 'Protetor Desligado', grupo: 'Modo de enfrentamento', cor: '#C9D6DA',
    aparencia: 'Alta, encapuzada, feita de véus. Onde haveria um rosto, há espaço vazio.',
    jeito: 'Calma demais. Diz que não sente nada.',
    funcao: 'Desliga a emoção para que ela não machuque. Protege, mas também corta o contato com o que importa.',
    aparece: 'Quando sentir parece perigoso, excessivo ou inútil.',
    falas: ['Tanto faz.', 'Não estou sentindo nada.', 'É melhor não pensar nisso.'],
    precisa: 'Segurança para baixar a guarda aos poucos.',
    estrategias: ['Agradecer a proteção antes de pedir passagem', 'Voltar ao corpo em doses pequenas', 'Listar o que ela protege e o que ela custa', 'Nomear uma emoção, mesmo fraca']
  },
  desvio: {
    nome: 'Desvio', modo: 'Protetor Esquivo', grupo: 'Modo de enfrentamento', cor: '#78BFC0',
    aparencia: 'Sai de lado por uma cortina, com um molho de chaves nas costas.',
    jeito: 'Discreto e criativo com desculpas. Conhece todas as saídas.',
    funcao: 'Evita pessoas, lugares, conversas e escolhas que possam ativar desconforto.',
    aparece: 'Diante de conversas difíceis, avaliações, intimidade ou decisões.',
    falas: ['Hoje não dá, amanhã eu resolvo.', 'Vou esperar o momento certo.', 'Nem era tão importante.'],
    precisa: 'Passos pequenos o bastante para não precisar fugir.',
    estrategias: ['Diferenciar evitar de escolher não ir', 'Dividir o passo até ele caber', 'Notar o alívio de agora e o preço de depois', 'Aproximação gradual combinada em terapia']
  },
  vime: {
    nome: 'Vime', modo: 'Rendição Submissa', grupo: 'Modo de enfrentamento', cor: '#88B2A0',
    aparencia: 'Corpo trançado que se curva para a frente e oferece algo nas mãos.',
    jeito: 'Gentil, prestativo, concorda antes de pensar.',
    funcao: 'Cede para manter o vínculo e evitar conflito, crítica ou abandono.',
    aparece: 'Quando alguém pede, cobra, se chateia ou parece decepcionado.',
    falas: ['Pode deixar comigo.', 'Tudo bem, eu me ajeito.', 'Não quero incomodar.'],
    precisa: 'Saber que o vínculo pode sobreviver a um não.',
    estrategias: ['Ganhar tempo antes de responder', 'Treinar limites curtos e respeitosos', 'Perguntar "eu quero ou eu temo?"', 'Tolerar a chateação do outro sem consertar na hora']
  },
  torre: {
    nome: 'Torre', modo: 'Hipercompensador', grupo: 'Modo de enfrentamento', cor: '#8DB0E6',
    aparencia: 'Queixo erguido. A capa vira muralha, com uma única janela pequena no peito.',
    jeito: 'Controladora, segura, competitiva. Raramente admite dúvida.',
    funcao: 'Faz o oposto do que a dor diz: domina, prova, controla, ataca. Assim ninguém vê a fragilidade.',
    aparece: 'Diante de humilhação, exposição ou ameaça.',
    falas: ['Eu vou mostrar quem é melhor.', 'Ninguém vai me ver por baixo.', 'Se eu controlar tudo, nada dá errado.'],
    precisa: 'Ser vista sem precisar vencer.',
    estrategias: ['Perguntar o que a armadura está cobrindo', 'Experimentar contar uma dúvida a alguém de confiança', 'Trocar vencer por entender', 'Notar o custo na relação']
  },
  compasso: {
    nome: 'Compasso', modo: 'Pai/Mãe Exigente', grupo: 'Modo parental internalizado', cor: '#8FBCC4',
    aparencia: 'Pernas de compasso que riscam um círculo que nunca se fecha.',
    jeito: 'Preciso, apressado. Move a meta quando você chega perto.',
    funcao: 'Repete padrões rígidos aprendidos: produzir mais, errar menos, não descansar.',
    aparece: 'Em entregas, comparações, descanso e qualquer coisa que possa ser medida.',
    falas: ['Dava para ter feito melhor.', 'Descansar é para quem terminou.', 'Falta só mais um ajuste.'],
    precisa: 'Ser reconhecido como voz aprendida, não como lei.',
    estrategias: ['Separar padrão de valor', 'Definir o que é suficiente antes de começar', 'Experimentar entregar sem o último ajuste', 'Responder com firmeza: "ouvi, e vou parar aqui"']
  },
  eco: {
    nome: 'Eco', modo: 'Pai/Mãe Punitivo', grupo: 'Modo parental internalizado', cor: '#F07A9B',
    aparencia: 'No lugar da cabeça, uma corneta antiga. A voz sai em ondas que se repetem.',
    jeito: 'Severo, repetitivo. Fala como se fosse você, mas aprendeu o texto em outro lugar.',
    funcao: 'Critica e pune quando há erro, necessidade ou emoção. Não ensina: envergonha.',
    aparece: 'Depois de um erro, uma rejeição, um pedido ou um limite.',
    falas: ['A culpa é sua.', 'Olha o que você fez.', 'Gente como você não merece.'],
    precisa: 'Limite. Com essa voz, a conversa é curta.',
    estrategias: ['Perceber que é uma voz aprendida', 'Colocar a frase em outra cadeira e responder', 'Trocar punição por responsabilidade', 'Proteger o Orvalho enquanto ele fala']
  },
  lume: {
    nome: 'Lume', modo: 'Adulto Saudável', grupo: 'Capacidade em desenvolvimento', cor: '#F9C766',
    aparencia: 'Não é mais um personagem na roda. É a luz que você carrega, e que abre espaço para todos caberem.',
    jeito: 'Firme e gentil. Não expulsa ninguém: escuta, protege, põe limite e escolhe.',
    funcao: 'Integra as outras partes, regula, cuida e age na direção do que importa. Cresce com prática e não some nos dias difíceis.',
    aparece: 'Sempre que você nota o que está acontecendo e escolhe um próximo passo.',
    falas: ['Eu ouvi vocês. Quem escolhe o passo sou eu.', 'Dá para sentir isso e ainda assim ir.', 'O que cuida de mim e respeita o outro?'],
    precisa: 'Prática, apoio e paciência.',
    estrategias: ['Notar, nomear, cuidar, escolher', 'Dar limite ao Compasso e ao Eco', 'Acolher o Orvalho e ouvir a Brasa', 'Negociar com Névoa, Desvio, Vime e Torre']
  }
};

VS.DOMINIOS = {
  des: 'Desconexão e rejeição',
  aut: 'Autonomia e desempenho prejudicados',
  lim: 'Limites prejudicados',
  out: 'Direcionamento para o outro',
  sup: 'Supervigilância e inibição'
};

VS.ESQUEMAS = {
  abandono: { d: 'des', nome: 'Abandono / Instabilidade', tema: 'A sensação de que quem importa vai embora ou não é confiável para ficar.' },
  desconfianca: { d: 'des', nome: 'Desconfiança / Abuso', tema: 'A expectativa de que as pessoas vão enganar, usar ou machucar.' },
  privacao: { d: 'des', nome: 'Privação Emocional', tema: 'A sensação de que ninguém vai entender, cuidar ou estar presente de verdade.' },
  defectividade: { d: 'des', nome: 'Defectividade / Vergonha', tema: 'A sensação de ter algo errado por dentro e de que, se virem, vão rejeitar.' },
  isolamento: { d: 'des', nome: 'Isolamento Social / Alienação', tema: 'A sensação de ser diferente e não pertencer a lugar nenhum.' },
  dependencia: { d: 'aut', nome: 'Dependência / Incompetência', tema: 'A sensação de não dar conta sozinho das coisas do dia a dia.' },
  vulnerabilidade: { d: 'aut', nome: 'Vulnerabilidade ao Dano ou à Doença', tema: 'O medo de que algo grave aconteça a qualquer momento, sem defesa possível.' },
  emaranhamento: { d: 'aut', nome: 'Emaranhamento / Self Subdesenvolvido', tema: 'A dificuldade de saber onde termina o outro e onde começa você.' },
  fracasso: { d: 'aut', nome: 'Fracasso', tema: 'A sensação de estar atrás dos outros e de que vai falhar.' },
  arrogo: { d: 'lim', nome: 'Arrogo / Grandiosidade', tema: 'A ideia de que regras comuns não deveriam valer para si.' },
  autocontrole: { d: 'lim', nome: 'Autocontrole / Autodisciplina Insuficientes', tema: 'A dificuldade de tolerar frustração e sustentar o que é chato, mas importante.' },
  subjugacao: { d: 'out', nome: 'Subjugação', tema: 'Ceder o controle para evitar raiva, retaliação ou abandono.' },
  autossacrificio: { d: 'out', nome: 'Autossacrifício', tema: 'Cuidar das necessidades dos outros à custa das próprias, muitas vezes para não sentir culpa.' },
  aprovacao: { d: 'out', nome: 'Busca de Aprovação / Reconhecimento', tema: 'Medir o próprio valor pela reação das pessoas.' },
  negativismo: { d: 'sup', nome: 'Negativismo / Pessimismo', tema: 'O foco constante no que pode dar errado.' },
  inibicao: { d: 'sup', nome: 'Inibição Emocional', tema: 'Segurar emoção e espontaneidade para evitar crítica, vergonha ou descontrole.' },
  padroes: { d: 'sup', nome: 'Padrões Inflexíveis / Postura Crítica Exagerada', tema: 'A pressão para atingir um nível que sempre sobe.' },
  punitiva: { d: 'sup', nome: 'Postura Punitiva', tema: 'A ideia de que erros merecem castigo, os seus e os dos outros.' }
};

VS.EMOCOES = {
  medo: ['Medo', '#5B86C9'], ansiedade: ['Ansiedade', '#78BFC0'], vergonha: ['Vergonha', '#C92F61'], culpa: ['Culpa', '#8C5A9E'],
  tristeza: ['Tristeza', '#4F7CAC'], raiva: ['Raiva', '#EE6732'], frustracao: ['Frustração', '#E0813A'], ciume: ['Ciúme', '#3E9C8F'],
  inveja: ['Inveja', '#6FA287'], solidao: ['Solidão', '#8FBCC4'], confusao: ['Confusão', '#B895C2'], vazio: ['Vazio', '#9AA9B8'],
  alivio: ['Alívio', '#88B2A0'], ternura: ['Ternura', '#E79BB4'], alegria: ['Alegria', '#F7AF2B'], esperanca: ['Esperança', '#F9C766'],
  desejo: ['Desejo', '#D9577F'], cansaco: ['Cansaço', '#7C8AA0']
};
VS.CORPO = ['Garganta', 'Peito', 'Estômago', 'Barriga', 'Ombros', 'Mandíbula', 'Mãos', 'Pernas', 'Cabeça', 'Corpo todo', 'Não percebo no corpo'];

/* Habilidades praticadas. Contam prática; não medem como a pessoa está. */
VS.HABILIDADES = {
  nomear: ['Nomear emoções', 'Regulação emocional'],
  pensamento: ['Reconhecer pensamentos', 'TCC'],
  questionar: ['Investigar outras leituras', 'TCC'],
  experimentar: ['Testar na prática', 'TCC'],
  desfusao: ['Tomar distância do pensamento', 'ACT · desfusão'],
  presenca: ['Voltar ao presente', 'ACT · momento presente'],
  aceitacao: ['Abrir espaço ao desconforto', 'ACT · aceitação'],
  observador: ['Notar quem observa', 'ACT · self como contexto'],
  valores: ['Reconhecer o que importa', 'ACT · valores'],
  acao: ['Dar um passo escolhido', 'ACT · ação comprometida'],
  modos: ['Reconhecer as vozes', 'Terapia do Esquema'],
  cuidado: ['Responder com autocuidado', 'Terapia do Esquema'],
  compaixao: ['Praticar autocompaixão', 'Autocompaixão'],
  limites: ['Dizer o que cabe', 'Autonomia e limites']
};

VS.VALORES = ['Honestidade', 'Cuidado', 'Liberdade', 'Presença', 'Coragem', 'Respeito', 'Aprender', 'Intimidade', 'Família', 'Amizade', 'Justiça', 'Criatividade', 'Saúde', 'Contribuir', 'Leveza', 'Autonomia'];

/* Conquistas de aprendizagem: descrevem algo que a pessoa praticou, sem ranking nem sequência obrigatória. */
VS.LUMES = [
  ['primeira', 'Primeira luz', 'Você terminou uma missão inteira.'],
  ['nomes', 'Dar nome', 'Você nomeou cinco emoções diferentes.'],
  ['leituras', 'Duas leituras', 'Você separou o que aconteceu do que interpretou.'],
  ['passo', 'Um passo atrás', 'Você olhou para um pensamento em vez de olhar através dele.'],
  ['onda', 'Ficar na onda', 'Você acompanhou uma urgência sem obedecer a ela.'],
  ['parte', 'A minha parte', 'Você dividiu responsabilidade em vez de carregar tudo.'],
  ['nao', 'Um não inteiro', 'Você montou um limite com suas palavras.'],
  ['lado', 'Do seu lado', 'Você disse a si o que diria a alguém querido.'],
  ['bussola', 'Bússola na mão', 'Você escolheu valores para orientar uma decisão.'],
  ['cadeiras', 'Todos à mesa', 'Você respondeu a uma voz crítica com firmeza e cuidado.'],
  ['vida', 'Fora da tela', 'Você contou como foi uma prática na vida real.'],
  ['diario', 'Caderno aberto', 'Você escreveu no diário em três dias diferentes.'],
  ['vozes', 'Conhecer as vozes', 'Você encontrou os dez personagens.'],
  ['sessao', 'Levar para a sessão', 'Você preparou um envio para o seu psicólogo.'],
  ['espelho', 'O espelho continua lá', 'Você terminou o capítulo O Espelho da Comparação.']
];
VS.ESTAGIOS = [[0, 'Faísca'], [4, 'Chama'], [12, 'Lamparina'], [24, 'Lanterna'], [40, 'Farol']];

VS.GENTE = {
  alex: ['Alex', '#F08CAB'], nara: ['Nara', '#F7AF2B'], teo: ['Teo', '#8DB0E6'], bruno: ['Bruno', '#FF8F5E'],
  irene: ['Irene, sua mãe', '#88B2A0'], marta: ['Marta, sua chefe', '#8FBCC4'], lia: ['Lia, sua amiga', '#B895C2'], cris: ['Cris, sua irmã', '#E79BB4'], saulo: ['Saulo', '#78BFC0']
};

/* ── Par da história ──
   Quem joga escolhe nome e gênero. As missões guardam marcas e o texto final nasce aqui:
   {par} nome · {rel} "sua namorada", "seu amigo"... · {inseguro|insegura} concordância masculina|feminina */
VS.PAR = { f: 'Júlia', m: 'Caio' };
VS.rel = p => p.am ? (p.g === 'm' ? 'seu amigo' : 'sua amiga') : (p.g === 'm' ? 'seu namorado' : 'sua namorada');
VS.fmt = (x, p) => typeof x === 'string' ? x.replace(/\{par\}/g, () => p.nome).replace(/\{rel\}/g, VS.rel(p)).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, m, f) => p.g === 'm' ? m : f) : Array.isArray(x) ? x.map(y => VS.fmt(y, p)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, VS.fmt(y, p)])) : x;
VS.comPar = p => {
  p = { g: 'f', am: 0, ...p }; p.nome = String(p.nome || VS.PAR[p.g]).trim().slice(0, 20) || VS.PAR[p.g];
  VS.BASE ||= VS.MISSOES; VS.MISSOES = VS.BASE.map(m => VS.fmt(m, m.casal ? { ...p, am: 0 } : p)); VS.GENTE.alex[0] = `${p.nome}, ${VS.rel(p)}`;
  if (window.Arte) Arte.GENTE.alex = p.g === 'm' ? { pele: 2, cor: 0, cabelo: 'curto', manto: 2, extra: 'cachecol' } : { pele: 2, cor: 1, cabelo: 'longo', manto: 4, extra: 'brincos' };
};
VS.temPar = id => /\{par\}|"alex"/.test(JSON.stringify((VS.BASE || VS.MISSOES).find(m => m.id === id) || ''));

/* ── Nomes para quem joga ──
   "leigo" aparece no app do paciente. O nome técnico (modo) fica no painel e, para quem quiser, recolhido em Vozes. */
Object.entries({ orvalho: 'a parte que se machuca', brasa: 'a parte que se revolta', rajada: 'a parte que quer agora', nevoa: 'a parte que desliga', desvio: 'a parte que evita', vime: 'a parte que cede', torre: 'a parte que se impõe', compasso: 'a voz que cobra', eco: 'a voz que critica', lume: 'a parte que cuida e escolhe' }).forEach(([k, t]) => VS.MODOS[k].leigo = t);
VS.MODOS.eco.origem = VS.MODOS.compasso.origem = 'Costuma ser aprendida: frases que se repetiram em casa, na escola, entre colegas ou no trabalho. Ter essa voz não quer dizer que seu pai ou sua mãe sejam assim.';
VS.tecnico = M => `Na Terapia do Esquema, chama-se ${M.modo}.${/^Pai/.test(M.modo) ? ' "Pai/Mãe" é o nome que a teoria dá a vozes aprendidas. Não descreve os seus pais.' : /^Criança/.test(M.modo) ? ' "Criança" é o nome que a teoria dá a esta parte, em qualquer idade.' : ''}`;
VS.dentro = 'É uma voz dentro de você. Ninguém mais na cena ouviu.';
