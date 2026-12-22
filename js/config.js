/* ==========================================================================
   CONFIGURAÇÃO CENTRAL DO SITE
   Tudo o que muda de uma clínica para outra fica neste arquivo.
   Edite só o texto entre aspas. Mantenha as vírgulas, as aspas e os colchetes.

   Depois de editar, abra o site para conferir. Para atualizar também o título
   da aba e a pré-visualização do WhatsApp (Open Graph), rode uma vez:
       node ferramentas/aplicar-config.mjs
   ========================================================================== */
window.SITE = {

  /* ---------- A CLÍNICA ---------- */
  clinica: {
    nome: "NUA",                                     // Nome curto: logo, rodapé e mensagens
    nomeCompleto: "NUA Clínica de Estética",         // Nome por extenso: rodapé e política de privacidade
    logoTexto: "NUA",                                // Texto do logo (usado se não houver imagem de logo)
    logoImagem: "",                                  // Caminho da imagem do logo, ex.: "fotos/logo.svg". Vazio = usa o texto
    slogan: "A sua pele, sem excesso."               // Frase de destaque (também usada na pré-visualização)
  },

  /* ---------- CONTATO ---------- */
  contato: {
    whatsapp: "11900001042",                         // DDD + número, só dígitos (o 55 é colocado sozinho). Número fictício: celular não começa com 90000, então não é de ninguém. TROQUE pelo do cliente
    email: "contato@nua.example",                     // E-mail fictício (domínio .example é reservado e não existe). TROQUE
    instagram: "@nua.demo",                           // Perfil fictício exibido no rodapé. TROQUE
    instagramUrl: ""                                 // Link do perfil, ex.: "https://instagram.com/seuperfil". Vazio = só mostra o texto
  },

  endereco: [                                        // Uma linha por item
    "Rua das Quaresmeiras Azuis, 240, sala 12",
    "Pinheiros, São Paulo, SP"
  ],

  horarios: [                                        // Uma linha por item
    "Segunda a sexta, das 9h às 20h",
    "Sábado, das 9h às 14h"
  ],

  /* ---------- MENSAGENS DO WHATSAPP ----------
     {clinica}, {tratamento}, {nome}... são trocados automaticamente. */
  mensagens: {
    geral: "Olá! Vim pelo site da {clinica} e gostaria de mais informações.",     // botão flutuante
    agendar: "Olá! Vim pelo site da {clinica} e gostaria de agendar uma avaliação.", // seção de agendamento
    duvida: "Olá! Vim pelo site da {clinica} e tenho uma dúvida.",                // rodapé
    tratamento: "Olá! Gostaria de agendar uma avaliação para {tratamento}.",     // ficha de cada tratamento
    formulario: "Olá! Meu nome é {nome}. Tenho interesse em: {interesse}. Melhor período: {periodo}. {cliente}.{mensagem}"
  },

  /* ---------- AVISO NO RODAPÉ ----------
     Apague o texto entre aspas (deixe "") para tirar o aviso da versão final do cliente. */
  rodape: {
    aviso: "Site de demonstração · dados e depoimentos ilustrativos"
  },

  /* ---------- PRÉ-VISUALIZAÇÃO (WhatsApp, Google, redes) ---------- */
  seo: {
    titulo: "NUA clínica de estética",               // Título da aba e da pré-visualização
    descricao: "Estética facial e corporal em Pinheiros, São Paulo. Avaliação primeiro, plano por escrito e atendimento com hora marcada.",
    url: "https://pedroathur29.github.io/clinica/",  // Endereço final do site, com / no fim. TROQUE ao publicar
    imagem: "fotos/og.jpg"                           // Imagem da pré-visualização (1200 x 630, JPG)
  },

  /* ---------- CORES ----------
     Use códigos hexadecimais. As demais cores do site são calculadas a partir destas. */
  cores: {
    fundo: "#e8f1f2",                                // Fundo geral
    fundoClaro: "#f6fafa",                           // Painéis e cartões
    tinta: "#12343b",                                // Texto principal, botões e rodapé
    suave: "#47656b",                                // Texto secundário
    destaque: "#17606b"                              // Destaques e botões ao passar o mouse
  },

  /* ---------- ABERTURA (primeira tela) ---------- */
  hero: {
    titulo: ["A sua pele,", "sem excesso."],         // Duas linhas do título
    texto: "Clínica de estética facial e corporal em Pinheiros, São Paulo. Cada tratamento começa por uma conversa e termina num plano feito para você, com tecnologia atual, tempo de sobra e nenhuma pressa em vender o que você não precisa.",
    imagem: {
      src: "fotos/hero-1200.webp",                   // Foto principal
      srcset: "fotos/hero-800.webp 800w, fotos/hero-1200.webp 1200w, fotos/hero-1600.webp 1600w", // Versões por tamanho de tela (opcional)
      largura: 1600, altura: 2400,                   // Dimensões da foto maior
      alt: "Rosto de mulher com pele natural, em luz suave"
    }
  },

  /* ---------- SOBRE A CLÍNICA ---------- */
  sobre: {
    manifesto: "A NUA nasceu de uma ideia simples: tratar a pele como ela é, *valorizando o que já existe* em vez de transformar quem você é.", // O trecho entre *asteriscos* ganha a cor de destaque
    foto: { src: "fotos/serum.webp", alt: "Frasco de sérum sobre pedra", largura: 1000, altura: 1250 },
    selo: "fotos/serum-t.webp",                      // Miniatura redonda que aparece na abertura
    principios: [                                    // Três linhas curtas ao lado da foto
      { titulo: "Escuta", texto: "A primeira consulta serve para entender sua rotina, seu histórico e o que você espera." },
      { titulo: "Clareza", texto: "Você recebe o plano por escrito, com etapas, intervalos e valores combinados antes." },
      { titulo: "Naturalidade", texto: "Protocolos conservadores, ajustados ao seu tempo e ao seu estilo." }
    ],
    texto: "Somos uma clínica pequena de propósito. Atendemos com hora marcada, intervalos entre os horários e uma equipe que explica cada etapa antes de começar. Você sai daqui sabendo o que foi feito, por que foi feito e quais cuidados ter em casa."
  },

  /* ---------- TRATAMENTOS ----------
     categoria: cria os filtros automaticamente.
     foto: imagem grande (ficha). miniatura: imagem quadrada do cartão.
     alt: descrição curta da foto, para leitores de tela. */
  tratamentos: [
    { nome: "Limpeza de pele profunda", categoria: "Rosto", duracao: "75 min", sessoes: "Mensal, conforme avaliação",
      foto: "fotos/limpeza.webp", miniatura: "fotos/limpeza-t.webp", alt: "Mulher de olhos fechados com máscara facial e touca azul",
      resumo: "Higienização, extração cuidadosa e hidratação para uma pele mais limpa e confortável.",
      comoFunciona: ["Análise da pele e escolha dos ativos", "Higienização, esfoliação e emoliência", "Extração e máscara calmante", "Hidratação e proteção solar"],
      indicacoes: ["Pele oleosa, mista ou com cravos", "Manutenção entre outros protocolos"],
      cuidados: ["Evitar sol direto por 48 h", "Não usar ácidos por 2 dias"] },
    { nome: "Peeling químico superficial", categoria: "Rosto", duracao: "40 min", sessoes: "Série definida na avaliação",
      foto: "fotos/peeling.webp", miniatura: "fotos/peeling-t.webp", alt: "Conta-gotas com líquido amarelo sobre fundo cinza",
      resumo: "Renovação controlada das camadas superficiais da pele com ácidos escolhidos para o seu caso.",
      comoFunciona: ["Avaliação do fototipo e do histórico", "Preparo da pele", "Aplicação do ácido com tempo controlado", "Neutralização e calmante"],
      indicacoes: ["Textura irregular", "Manchas superficiais", "Oleosidade"],
      cuidados: ["Filtro solar rigoroso", "Descamação leve pode acontecer", "Hidratação reforçada"] },
    { nome: "Microagulhamento", categoria: "Rosto", duracao: "60 min", sessoes: "Série definida na avaliação",
      foto: "fotos/micro.webp", miniatura: "fotos/micro-t.webp", alt: "Aplicação de microagulhamento no rosto de uma mulher deitada",
      resumo: "Microperfurações controladas que estimulam a renovação natural da pele.",
      comoFunciona: ["Higienização e anestésico tópico", "Aplicação com dispositivo estéril", "Máscara calmante", "Orientações de pós"],
      indicacoes: ["Textura e poros", "Marcas de acne", "Viço da pele"],
      cuidados: ["Vermelhidão por 24 a 48 h", "Evitar maquiagem no primeiro dia", "Sem sol e sem academia por 48 h"] },
    { nome: "Toxina botulínica", categoria: "Injetáveis", duracao: "30 min", sessoes: "Reavaliação periódica",
      foto: "fotos/toxina.webp", miniatura: "fotos/toxina-t.webp", alt: "Mão com luva azul segurando uma seringa fina",
      resumo: "Suavização de linhas de expressão com doses planejadas para preservar a naturalidade dos movimentos.",
      comoFunciona: ["Consulta e análise da mímica facial", "Marcação dos pontos", "Aplicação com agulhas finas", "Retorno para revisão"],
      indicacoes: ["Linhas de expressão na testa e ao redor dos olhos", "Prevenção, conforme avaliação"],
      cuidados: ["Não deitar por 4 h", "Evitar exercícios intensos no dia", "Não massagear a região"] },
    { nome: "Preenchimento com ácido hialurônico", categoria: "Injetáveis", duracao: "60 min", sessoes: "Reavaliação periódica",
      foto: "fotos/preench.webp", miniatura: "fotos/preench-t.webp", alt: "Aplicação com seringa no contorno dos lábios",
      resumo: "Reposição de volume e contorno com técnica conservadora e planejamento por etapas.",
      comoFunciona: ["Análise das proporções do rosto", "Plano e consentimento por escrito", "Aplicação com cânula ou agulha", "Revisão após alguns dias"],
      indicacoes: ["Lábios, olheiras, mandíbula e malar", "Perda de volume e contorno"],
      cuidados: ["Inchaço leve pode ocorrer", "Compressas frias se orientado", "Evitar calor intenso por 48 h"] },
    { nome: "Bioestimulador de colágeno", categoria: "Injetáveis", duracao: "50 min", sessoes: "Série definida na avaliação",
      foto: "fotos/bio.webp", miniatura: "fotos/bio-t.webp", alt: "Mão enluvada segurando uma seringa",
      resumo: "Estímulo gradual à produção de colágeno para firmeza, com resposta progressiva ao longo das semanas.",
      comoFunciona: ["Avaliação da flacidez e da qualidade da pele", "Diluição e marcação", "Aplicação", "Massagem orientada em casa"],
      indicacoes: ["Flacidez leve a moderada", "Rosto, pescoço e corpo"],
      cuidados: ["Seguir a rotina de massagem indicada", "Evitar sol e calor intenso nos primeiros dias"] },
    { nome: "Fotorrejuvenescimento com luz pulsada", categoria: "Tecnologias", duracao: "45 min", sessoes: "Série definida na avaliação",
      foto: "fotos/luz.webp", miniatura: "fotos/luz-t.webp", alt: "Mulher deitada com protetores nos olhos durante tratamento com luz",
      resumo: "Tecnologia de luz que atua em manchas e vermelhidão, sempre ajustada ao seu tipo de pele.",
      comoFunciona: ["Avaliação do fototipo", "Teste em pequena área", "Disparos com proteção ocular", "Calmante e filtro solar"],
      indicacoes: ["Manchas solares", "Vermelhidão difusa", "Uniformização do tom"],
      cuidados: ["Sem sol antes e depois", "Manchas podem escurecer antes de clarear"] },
    { nome: "Radiofrequência", categoria: "Tecnologias", duracao: "50 min", sessoes: "Série definida na avaliação",
      foto: "fotos/radio.webp", miniatura: "fotos/radio-t.webp", alt: "Ponteira de radiofrequência sobre a pele",
      resumo: "Aquecimento controlado das camadas profundas da pele, confortável e sem tempo de recuperação.",
      comoFunciona: ["Avaliação da região", "Aplicação de gel condutor", "Movimentos contínuos com controle de temperatura", "Finalização"],
      indicacoes: ["Flacidez facial e corporal", "Contorno"],
      cuidados: ["Hidratação e ingestão de água", "Pode retomar a rotina no mesmo dia"] },
    { nome: "Drenagem linfática", categoria: "Corpo", duracao: "60 min", sessoes: "Pacotes flexíveis",
      foto: "fotos/drenagem.webp", miniatura: "fotos/drenagem-t.webp", alt: "Mãos fazendo drenagem linfática manual nas costas",
      resumo: "Manobras manuais suaves e ritmadas que favorecem a sensação de leveza e o bem-estar.",
      comoFunciona: ["Conversa sobre rotina e objetivos", "Manobras manuais por região", "Finalização relaxante"],
      indicacoes: ["Sensação de inchaço", "Pós-operatório quando liberado pelo médico", "Bem-estar"],
      cuidados: ["Beber água após a sessão", "Informar qualquer alteração de saúde"] },
    { nome: "Protocolo corporal combinado", categoria: "Corpo", duracao: "90 min", sessoes: "Plano de 8 a 12 semanas",
      foto: "fotos/corporal.webp", miniatura: "fotos/corporal-t.webp", alt: "Mãos em massagem corporal sobre as costas",
      resumo: "Combinação de tecnologias e terapias manuais em um plano por etapas, revisado a cada mês.",
      comoFunciona: ["Avaliação corporal e medidas", "Plano combinado por escrito", "Sessões com revisão mensal"],
      indicacoes: ["Contorno e firmeza", "Quem prefere um plano completo"],
      cuidados: ["Alimentação e hidratação ajudam", "Revisões mensais com a equipe"] }
  ],

  /* ---------- DIFERENCIAIS (quatro compromissos, cada um com uma foto) ---------- */
  diferenciais: [
    { titulo: "Avaliação primeiro", texto: "Nenhum procedimento é feito na primeira visita sem conversa, análise e um plano que faça sentido para você.", foto: "fotos/sala.webp", alt: "Sala de tratamento com duas macas e vista para o mar" },
    { titulo: "Valores combinados antes", texto: "Você recebe o plano por escrito, com etapas, intervalos e preço fechado. Sem surpresa no fim da sessão.", foto: "fotos/produtos.webp", alt: "Frasco de dermocosmético entre flores brancas" },
    { titulo: "Agenda sem pressa", texto: "Intervalos entre os horários para que você seja atendido no seu tempo, sem sala de espera cheia.", foto: "fotos/descanso.webp", alt: "Pedra sobre água calma em tom claro" },
    { titulo: "Pós-cuidado acompanhado", texto: "Depois de cada sessão, a equipe acompanha como você está e responde dúvidas pelo WhatsApp.", foto: "fotos/lavabo.webp", alt: "Lavabo em pedra com espelho arredondado" }
  ],

  /* ---------- EQUIPE (foto quadrada, rosto no terço de cima) ---------- */
  equipe: [
    { nome: "Helena Paiva", funcao: "Direção clínica e injetáveis", foto: "fotos/helena.webp", alt: "Retrato em preto e branco de Helena Paiva, de cabelos longos", texto: "Conduz as avaliações faciais e os planos com injetáveis, sempre com abordagem conservadora." },
    { nome: "Marina Duarte", funcao: "Estética facial", foto: "fotos/marina.webp", alt: "Retrato de Marina Duarte, de cabelo preso, em fundo escuro", texto: "Responsável pelos protocolos de limpeza, peelings e cuidados de rotina da pele." },
    { nome: "Rafael Nogueira", funcao: "Tecnologias e corpo", foto: "fotos/rafael.webp", alt: "Retrato de perfil de Rafael Nogueira, de blusa clara", texto: "Cuida dos protocolos com luz pulsada, radiofrequência e dos planos corporais." },
    { nome: "Lia Tavares", funcao: "Atendimento e pós-cuidado", foto: "fotos/lia.webp", alt: "Retrato de Lia Tavares, com a mão no rosto", texto: "Organiza a agenda, envia as orientações e acompanha você depois de cada sessão." }
  ],

  /* ---------- GALERIA DO AMBIENTE ----------
     proporcao: formato da foto na faixa (largura/altura), ex.: "4/3" ou "3/4". */
  galeria: [
    { titulo: "Recepção", descricao: "Clara, ampla e silenciosa", foto: "fotos/recepcao.webp", proporcao: "4/3", alt: "Recepção ampla e clara, com uma árvore no centro" },
    { titulo: "Lavabo", descricao: "Detalhes em pedra e luz quente", foto: "fotos/lavabo.webp", proporcao: "3/4", alt: "Lavabo em pedra com espelho arredondado" },
    { titulo: "Sala de tratamento", descricao: "Luz natural e vista aberta", foto: "fotos/sala.webp", proporcao: "4/5", alt: "Sala de tratamento com duas macas e vista para o mar" },
    { titulo: "Cabine de cuidados", descricao: "Iluminação suave e controlada", foto: "fotos/cabine.webp", proporcao: "16/10", alt: "Cabine de cuidados com maca e iluminação suave" },
    { titulo: "Ritual de cuidado", descricao: "Dermocosméticos selecionados", foto: "fotos/produtos.webp", proporcao: "3/4", alt: "Frasco de dermocosmético entre flores brancas" },
    { titulo: "Área de descanso", descricao: "Um respiro antes e depois da sessão", foto: "fotos/descanso.webp", proporcao: "4/3", alt: "Pedra sobre água calma em tom claro" }
  ],

  /* ---------- DEPOIMENTOS ----------
     Exemplos para a demonstração. Na versão do cliente, use somente relatos
     reais e autorizados por escrito por quem os deu. */
  depoimentos: [
    { texto: "Me senti ouvida desde o primeiro minuto. Saí com um plano claro e sem nenhuma pressão para fechar pacote.", nome: "Camila R.", detalhe: "Avaliação facial" },
    { texto: "O que mais gostei foi saber exatamente quanto ia pagar e o que esperar de cada etapa.", nome: "Bruno M.", detalhe: "Protocolo corporal" },
    { texto: "O espaço é muito calmo. Virou o meu momento do mês, e a equipe sempre manda mensagem no dia seguinte.", nome: "Fernanda L.", detalhe: "Limpeza de pele" }
  ],

  /* ---------- PERGUNTAS FREQUENTES ---------- */
  faq: [
    { pergunta: "A primeira consulta é paga?", resposta: "A avaliação inicial é o primeiro passo de qualquer tratamento. O valor e a possibilidade de abatimento no plano são informados no agendamento." },
    { pergunta: "Posso fazer um procedimento no mesmo dia da avaliação?", resposta: "Em alguns casos, sim. Mas, quando houver qualquer dúvida sobre a indicação, preferimos agendar a sessão para depois, com calma." },
    { pergunta: "Os procedimentos doem?", resposta: "A maioria é bem tolerada. Quando necessário, usamos anestésico tópico e ajustamos a técnica ao seu conforto." },
    { pergunta: "Quanto tempo leva para ver resultado?", resposta: "Depende do tratamento e de cada pessoa. Na avaliação, explicamos o que dá para esperar e em quanto tempo, sem promessas." },
    { pergunta: "Quais formas de pagamento vocês aceitam?", resposta: "Pix, cartão de débito e crédito, com parcelamento em planos de tratamento. As condições são informadas junto com o plano." },
    { pergunta: "Como funciona o cancelamento ou a remarcação?", resposta: "Pedimos aviso com 24 horas de antecedência pelo WhatsApp, para liberar o horário para outra pessoa." }
  ]
};
