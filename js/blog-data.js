const ARTIGOS = [
  {
    id: 1,
    slug: 'saude-do-coracao',
    categoria: 'Cardiologia',
    titulo: 'Como cuidar da saúde do coração no dia a dia',
    resumo: 'Hábitos simples podem reduzir em até 80% o risco de doenças cardíacas. Saiba o que fazer para proteger seu coração.',
    autor: 'Dr. Carlos Eduardo',
    data: '2025-06-10',
    leitura: '5 min',
    imagem: 'images/blog/coracao.jpg',
    conteudo: `
      <p>As doenças cardiovasculares são a principal causa de morte no Brasil. A boa notícia é que a maioria dos fatores de risco pode ser controlada com mudanças no estilo de vida.</p>
      <h2>Alimentação</h2>
      <p>Reduza o consumo de sódio, gorduras saturadas e açúcar. Prefira frutas, verduras, legumes e grãos integrais. O azeite de oliva extravirgem é um aliado importante para a saúde cardiovascular.</p>
      <h2>Atividade física</h2>
      <p>150 minutos de atividade moderada por semana já são suficientes para reduzir significativamente o risco cardíaco. Caminhadas, ciclismo e natação são excelentes opções.</p>
      <h2>Monitoramento</h2>
      <p>Verifique regularmente pressão arterial, colesterol e glicemia. Consulte um cardiologista anualmente, especialmente se tiver histórico familiar de doenças cardíacas.</p>
      <h2>Estresse</h2>
      <p>O estresse crônico eleva a pressão arterial e favorece inflamações. Técnicas de relaxamento, meditação e sono de qualidade fazem diferença real na saúde do coração.</p>
    `
  },
  {
    id: 2,
    slug: 'diabetes-prevencao',
    categoria: 'Endocrinologia',
    titulo: 'Diabetes tipo 2: prevenção e controle',
    resumo: 'O diabetes tipo 2 pode ser prevenido na maioria dos casos. Entenda os sinais de alerta e como agir antes que a doença se instale.',
    autor: 'Dra. Renata Borges',
    data: '2025-06-05',
    leitura: '6 min',
    imagem: 'images/blog/diabetes.jpg',
    conteudo: `
      <p>O diabetes tipo 2 afeta mais de 16 milhões de brasileiros e esse número cresce a cada ano. A pré-diabetes, estágio anterior à doença, geralmente não apresenta sintomas e pode passar despercebida por anos.</p>
      <h2>Sinais de alerta</h2>
      <p>Sede excessiva, urinar com frequência, cansaço, visão turva e cicatrização lenta são sinais que merecem atenção. Um simples exame de sangue em jejum pode identificar alterações.</p>
      <h2>Fatores de risco</h2>
      <p>Obesidade, sedentarismo, histórico familiar, hipertensão e colesterol elevado aumentam significativamente o risco. Pessoas acima de 45 anos devem fazer rastreamento anual.</p>
      <h2>Prevenção</h2>
      <p>Perder de 5 a 10% do peso corporal, praticar 30 minutos de atividade física diária e reduzir açúcares simples são medidas que podem prevenir ou retardar o diabetes em indivíduos de risco.</p>
    `
  },
  {
    id: 3,
    slug: 'saude-mental-pandemia',
    categoria: 'Saúde Mental',
    titulo: 'Ansiedade e estresse: quando buscar ajuda',
    resumo: 'Sentir ansiedade é normal, mas quando ela passa a interferir na rotina é hora de agir. Saiba reconhecer os limites.',
    autor: 'Dra. Ana Paula Melo',
    data: '2025-05-28',
    leitura: '4 min',
    imagem: 'images/blog/mental.jpg',
    conteudo: `
      <p>A ansiedade é uma resposta natural do organismo a situações de perigo. O problema surge quando ela se torna desproporcional ou constante, interferindo no trabalho, relacionamentos e qualidade de vida.</p>
      <h2>Sintomas que merecem atenção</h2>
      <p>Preocupação excessiva, insônia, tensão muscular, irritabilidade, dificuldade de concentração e crises de pânico são sinais de que o sistema nervoso está em sobrecarga.</p>
      <h2>Quando buscar ajuda</h2>
      <p>Se os sintomas persistem por mais de duas semanas ou prejudicam suas atividades diárias, procure um médico. O tratamento combinado de psicoterapia e, quando necessário, medicação é altamente eficaz.</p>
      <h2>Cuidados diários</h2>
      <p>Limite o tempo de telas, especialmente antes de dormir. Estabeleça uma rotina, pratique exercícios e mantenha conexões sociais. Pequenas pausas ao longo do dia fazem diferença.</p>
    `
  },
  {
    id: 4,
    slug: 'vacinacao-adultos',
    categoria: 'Medicina Preventiva',
    titulo: 'Vacinação no adulto: quais doses não podem faltar',
    resumo: 'Adultos também precisam se vacinar. Confira o calendário atualizado e saiba quais imunizantes são essenciais.',
    autor: 'Dra. Fernanda Lima',
    data: '2025-05-20',
    leitura: '5 min',
    imagem: 'images/blog/vacina.jpg',
    conteudo: `
      <p>A vacinação não é exclusividade da infância. Adultos precisam manter o esquema vacinal atualizado para se proteger de doenças que podem ser graves nessa fase da vida.</p>
      <h2>Vacinas essenciais para adultos</h2>
      <p><strong>Influenza</strong>: anualmente, especialmente para maiores de 60 anos e grupos de risco. <strong>Tétano e Difteria (dT)</strong>: a cada 10 anos. <strong>Hepatite B</strong>: 3 doses se não vacinado. <strong>Febre Amarela</strong>: dose única para quem vive em áreas de risco.</p>
      <h2>Grupos especiais</h2>
      <p>Gestantes, idosos, profissionais de saúde e imunocomprometidos têm indicações específicas. Consulte seu médico para avaliar seu histórico vacinal completo.</p>
    `
  },
  {
    id: 5,
    slug: 'dor-nas-costas',
    categoria: 'Ortopedia',
    titulo: 'Lombalgia: causas, tratamento e prevenção',
    resumo: 'A dor nas costas afeta 80% das pessoas em algum momento da vida. Entenda por que ela acontece e como evitar.',
    autor: 'Dr. Ricardo Fonseca',
    data: '2025-05-12',
    leitura: '5 min',
    imagem: 'images/blog/costas.jpg',
    conteudo: `
      <p>A lombalgia — dor na região lombar — é a segunda causa mais comum de consultas médicas no mundo, perdendo apenas para resfriados e gripes. Em 90% dos casos, a dor é mecânica e tem resolução sem cirurgia.</p>
      <h2>Principais causas</h2>
      <p>Postura inadequada, sedentarismo, sobrepeso, colchão inapropriado, movimentos repetitivos e tensão emocional estão entre os fatores mais comuns. Hérnia de disco, artrose e escoliose também podem causar lombalgia.</p>
      <h2>Tratamento</h2>
      <p>Repouso relativo, analgésicos, anti-inflamatórios e fisioterapia resolvem a maioria dos casos. Em situações específicas, infiltrações ou cirurgia podem ser indicadas.</p>
      <h2>Prevenção</h2>
      <p>Fortalecer a musculatura do core, alongar diariamente, manter peso saudável e ajustar a ergonomia do trabalho são os pilares da prevenção da dor nas costas.</p>
    `
  },
  {
    id: 6,
    slug: 'olhos-telas',
    categoria: 'Oftalmologia',
    titulo: 'Síndrome do olho seco e o excesso de telas',
    resumo: 'Horas diante de computadores e celulares prejudicam a visão. Saiba como proteger seus olhos no mundo digital.',
    autor: 'Dr. Marcos Freitas',
    data: '2025-05-05',
    leitura: '4 min',
    imagem: 'images/blog/olhos.jpg',
    conteudo: `
      <p>Pesquisas mostram que adultos passam em média 10 horas por dia olhando para telas. Esse hábito reduz a frequência do piscar dos olhos de 15 para 5 vezes por minuto, causando ressecamento e fadiga visual.</p>
      <h2>Sintomas comuns</h2>
      <p>Olhos vermelhos, sensação de areia, visão turva no fim do dia, dores de cabeça e sensibilidade à luz são sinais de síndrome do olho seco ou fadiga visual digital.</p>
      <h2>Regra 20-20-20</h2>
      <p>A cada 20 minutos de tela, olhe para algo a 20 pés (6 metros) de distância por 20 segundos. Esse hábito simples reduz significativamente a tensão ocular.</p>
      <h2>Cuidados adicionais</h2>
      <p>Ajuste o brilho da tela, use lágrimas artificiais se necessário, mantenha a tela a 50–70 cm dos olhos e faça exames de vista anualmente.</p>
    `
  },
];

const CATEGORIAS = [...new Set(ARTIGOS.map(a => a.categoria))];
