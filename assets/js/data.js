const SITE = {
  name: "Heliópolis City",
  accent: ["#dc2626", "#7f1d1d"]
};

const TERMS = [
  {
    key: "RDM",
    title: "Random Deathmatch",
    text: "Matar ou agredir sem motivo plausível dentro do RP. É proibido eliminar jogadores sem construção de contexto, ameaça prévia, ação ou justificativa dentro da história."
  },
  {
    key: "VDM",
    title: "Vehicle Deathmatch",
    text: "Utilizar um veículo como arma para atropelar ou matar outros jogadores sem motivo válido. Atropelamentos acidentais ou em fugas devem ser evitados."
  },
  {
    key: "Meta",
    title: "Metagaming",
    text: "Utilizar informações obtidas fora do jogo (Discord, Lives, Chat OOC) para obter vantagem dentro do RP. O personagem só deve saber o que vivenciou na cidade."
  },
  {
    key: "PG",
    title: "Powergaming",
    text: "Abusar da mecânica do jogo para realizar ações impossíveis na vida real. Ex: Subir montanhas com carros esportivos, falar morto, não sentir dor após acidentes graves."
  },
  {
    key: "CL",
    title: "Combat Logging",
    text: "Desconectar do jogo propositalmente durante uma ação, perseguição ou abordagem para evitar consequências (perda de itens, prisão, morte)."
  },
  {
    key: "CS",
    title: "Combat Storing",
    text: "Guardar itens, dinheiro ou veículos em locais seguros (apartamentos, garagens) durante uma ação ativa ou perseguição para evitar que sejam roubados ou apreendidos."
  },
  {
    key: "CB",
    title: "Cop Baiting",
    text: "Provocar propositalmente a polícia ou outros jogadores para iniciar uma perseguição ou confronto sem um motivo de Roleplay real, apenas por diversão ou para 'testar' a viatura."
  },
  {
    key: "Fail",
    title: "Fail Roleplay",
    text: "Não agir de acordo com a situação ou ambiente realista (ex: dar risada enquanto sequestrado, não valorizar a própria vida ou ignorar comandos diretos da polícia/criminosos)."
  },
  {
    key: "OOC",
    title: "Out Of Character",
    text: "Tudo o que acontece fora do personagem. É proibido trazer assuntos da vida real para dentro do chat de voz ou misturar sentimentos pessoais com situações do jogo."
  },
  {
    key: "IC",
    title: "In Character",
    text: "É o estado em que você está 'dentro do personagem'. Tudo o que você diz e faz deve seguir a história e a personalidade do seu personagem na cidade."
  }
];

const RULES = [
  {
    id: "geral",
    title: "Regras Gerais",
    icon: "📜",
    items: [
      {
        title: "Amor à Vida",
        text: "O valor à vida é o princípio mais importante. Você deve agir como se fosse sua única vida. Em situações de perigo real (arma apontada, refém), obedeça e não reaja, a menos que tenha uma oportunidade clara e realista.",
        important: true
      },
      {
        title: "Anti Roleplay",
        text: "Sair do personagem, falar sobre assuntos OOC (fora do personagem) in-game ou quebrar a imersão propositalmente é proibido. Punição: Prisão administrativa de 200 meses + Multa de 100k.",
        important: true
      },
      {
        title: "Forçar RP",
        text: "Não force situações onde o outro jogador não tem escolha ou que não façam sentido no contexto. O RP deve ser uma via de mão dupla. Respeite o limite da interação alheia.",
        important: true
      },
      {
        title: "Revenge Kill (RK)",
        text: "Se você for finalizado e 'esquecer' a ação, é proibido voltar para se vingar de quem te matou na mesma ação. Você deve esquecer os últimos 15 minutos que levaram à sua morte.",
        important: false
      },
      {
        title: "Dark RP",
        text: "É estritamente proibido qualquer RP envolvendo abuso, tortura pesada, mutilação, racismo, homofobia ou qualquer discurso de ódio. Punição: BANIMENTO PERMANENTE sem aviso prévio.",
        important: true
      }
    ]
  },
  {
    id: "rp",
    title: "Roleplay (RP)",
    icon: "🎭",
    items: [
      {
        title: "Uso de Veículos em Fuga",
        text: "É proibido subir montanhas íngremes com carros não apropriados (esportivos/sedans). Apenas Off-Roads podem subir terrenos difíceis. Rampas e escadas de até 3 degraus são permitidas com bom senso.",
        important: false
      },
      {
        title: "Comunicação OOC",
        text: "Proibido usar chat de voz para falar de coisas fora do jogo. Use o chat /b ou /ooc apenas em extrema necessidade ou para resolver bugs que impeçam o RP.",
        important: false
      },
      {
        title: "Ghost",
        text: "Observar a live de outro jogador para saber sua localização ou o que está fazendo (Telar) é considerado Metagaming grave.",
        important: true
      }
    ]
  },
  {
    id: "combate",
    title: "Combate",
    icon: "⚔️",
    items: [
      {
        title: "Início de Ação",
        text: "Toda ação agressiva deve ter um motivo e iniciação. Não atire sem avisar ou sem um contexto prévio de ameaça/assalto.",
        important: true
      },
      {
        title: "Loot em Ação",
        text: "Proibido lootear (roubar itens) de alguém durante trocação de tiros ativa. Espere a ação acabar e a área estar segura.",
        important: false
      },
      {
        title: "Finalização",
        text: "Ao finalizar um jogador (/finalizar), ele perde a memória da ação. Se não finalizar, ele lembra do ocorrido mas não pode voltar para a mesma ação (regra de 15 minutos).",
        important: false
      }
    ]
  },
  {
    id: "policia",
    title: "Polícia / Facções",
    icon: "🚔",
    items: [
      {
        title: "Código 3 (Pit Stop)",
        text: "A polícia está autorizada a realizar Pit Stop (bater para parar) se o fugitivo abusar de Powergaming (rampas irreais, não parar com pneu furado) ou se a perseguição durar muito tempo.",
        important: true
      },
      {
        title: "Código 5 (Disparo Liberado)",
        text: "O uso de força letal é autorizado automaticamente se o suspeito sacar uma arma, atropelar oficiais ou colocar a vida de terceiros em risco iminente.",
        important: true
      },
      {
        title: "Fuga com Pneus Furados",
        text: "Carro: Com 3 pneus furados, a fuga deve continuar a pé. Moto: Com 1 pneu furado, a fuga segue; com 2, deve continuar a pé.",
        important: false
      },
      {
        title: "Capotamento",
        text: "Se o veículo capotar completamente (dar volta completa), ele é considerado inutilizável. A fuga deve continuar a pé. Tombos laterais não contam.",
        important: false
      },
      {
        title: "Invasão de Facção",
        text: "Invasões só podem ocorrer com motivo forte e número equilibrado de membros. Proibido invasão sem aviso prévio à administração se for em horários de baixo movimento.",
        important: false
      }
    ]
  },
  {
    id: "economia",
    title: "Economia",
    icon: "💰",
    items: [
      {
        title: "Exploração de Bugs",
        text: "Qualquer uso de bug para multiplicar dinheiro ou itens resultará em Reset da conta e Banimento Temporário.",
        important: true
      },
      {
        title: "Mercado Ilegal",
        text: "A polícia não pode campar (ficar esperando) no mercado ilegal ou áreas de venda de drogas sem denúncia ou investigação prévia.",
        important: false
      },
      {
        title: "Comércio de Contas",
        text: "Proibido vender carros, casas ou dinheiro do jogo por dinheiro real (RMT). Passível de Banimento Permanente.",
        important: true
      }
    ]
  },
  {
    id: "punicoes",
    title: "Punições",
    icon: "⚖️",
    items: [
      {
        title: "Advertência",
        text: "Infrações leves podem resultar em advertência verbal ou kick. 3 advertências = Banimento de 1 dia.",
        important: false
      },
      {
        title: "Banimentos Temporários",
        text: "Infrações médias (Combat Log, VDM leve) resultam em banimento de 1 a 7 dias, dependendo da gravidade e reincidência.",
        important: false
      },
      {
        title: "Banimento Permanente",
        text: "Uso de Hack/Mod Menu, Dark RP, RMT, Divulgação de outros servidores e ofensas graves à staff.",
        important: true
      }
    ]
  }
];
