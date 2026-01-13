
export const UNLOCK_MODES = {
    default: {
        id: 'default',
        title: 'Destravar Agora',
        duration: 300,
        steps: [
            { text: "Não tente focar.", sub: "Apenas fique aqui comigo por 5 minutos." },
            { text: "Respire.", sub: "Solte o ar mais lentamente do que entrou." },
            { text: "Sua mente vai querer fugir.", sub: "Você não precisa segui-la." },
            { text: "Agora, escolha UMA coisa pequena.", sub: "Tão pequena que pareça simples demais." },
            { text: "Pronto.", sub: "Você acabou de sair do travamento." }
        ],
        actionGuide: [
            { t: "Foque em apenas um passo.", s: "Esqueça o todo." },
            { t: "Se a mente fugir...", s: "Traga-a de volta suavemente." },
            { t: "Continue no fluxo.", s: "Você está indo bem." },
            { t: "Respire fundo...", s: "E volte para a ação." }
        ]
    },
    calm: {
        id: 'calm',
        title: 'Acalmar em 2 min',
        duration: 120,
        steps: [
            { text: "Pare tudo.", sub: "Olhe ao seu redor." },
            { text: "Feche os olhos.", sub: "Escute o som do ambiente." },
            { text: "Inspire fundo...", sub: "Segure... 1, 2, 3." },
            { text: "Solte...", sub: "Deixe os ombros caírem." }
        ],
        actionGuide: [
            { t: "Inspire pelo nariz...", s: "Encha o peito de ar." },
            { t: "Segure...", s: "Sinta o silêncio por um instante." },
            { t: "Solte devagar...", s: "Deixe os ombros caírem." },
            { t: "Fique no agora.", s: "Nada para resolver aqui." }
        ]
    },
    small: {
        id: 'small',
        title: 'Começar Pequeno',
        duration: 180,
        steps: [
            { text: "Qual a tarefa?", sub: "Pense nela sem julgamento." },
            { text: "Qual o primeiro passo?", sub: "O menor possível. Abrir o arquivo?" },
            { text: "Faça só isso.", sub: "Nada mais importa agora." }
        ],
        actionGuide: [
            { t: "Pense apenas na microação.", s: "Esqueça o resultado final." },
            { t: "Faça devagar.", s: "Sem pressa de terminar." },
            { t: "Só este passo importa.", s: "Mantenha o foco aqui." },
            { t: "Muito bem.", s: "Continue assim." }
        ]
    }
};

export const ROUTINES = [
    // TRAVADO
    {
        id: 1,
        title: "Sair da paralisia",
        duration: "4 min",
        category: "travado",
        durationSeconds: 240,
        steps: [
            { text: "Levante-se da cadeira.", sub: "Agora. Fique em pé." },
            { text: "Faça um alongamento simples.", sub: "Estique os braços lá no alto." },
            { text: "Beba um gole de água.", sub: "Sinalize movimento pro corpo." },
            { text: "Sente-se e abra o trabalho.", sub: "Só abra. Não pense." }
        ],
        actionGuide: [
            { t: "Não pense no todo.", s: "Foque na ação atual." },
            { t: "Movimente-se se precisar.", s: "O corpo destrava a mente." },
            { t: "Respire fundo.", s: "Solte a tensão dos ombros." },
            { t: "Você está no comando.", s: "Apenas continue." }
        ]
    },
    {
        id: 2,
        title: "Começar sem pensar",
        duration: "2 min",
        category: "travado",
        durationSeconds: 120,
        steps: [
            { text: "Você não precisa decidir.", sub: "Só agir." },
            { text: "Contagem regressiva.", sub: "5, 4, 3, 2, 1." },
            { text: "Ação mecânica agora.", sub: "Clique no ícone ou abra o caderno." }
        ],
        actionGuide: [
            { t: "Sem pensar, só agir.", s: "Mova as mãos." },
            { t: "Não julgue o resultado.", s: "O objetivo é começar." },
            { t: "Isso.", s: "Você já venceu a inércia." },
            { t: "Mantenha o movimento.", s: "Automaticamente." }
        ]
    },
    {
        id: 3,
        title: "Quebrar a tarefa",
        duration: "3 min",
        category: "travado",
        durationSeconds: 180,
        steps: [
            { text: "A tarefa parece grande.", sub: "Mas ela é feita de várias pequenas." },
            { text: "Escreva 3 micropassos.", sub: "Ex: 'Abrir site', 'Logar', 'Ler'." },
            { text: "Esqueça o resto.", sub: "Foque só no passo 1." }
        ],
        actionGuide: [
            { t: "Olhe apenas para o Passo 1.", s: "O resto não existe agora." },
            { t: "Resolva essa pequena parte.", s: "Com calma." },
            { t: "Passo 1 concluído?", s: "Pense no Passo 2." },
            { t: "Um tijolo de cada vez.", s: "Você está construindo." }
        ]
    },
    {
        id: 4,
        title: "Destravar (Deep)",
        duration: "5 min",
        category: "travado",
        durationSeconds: 300,
        steps: [
            { text: "Muito tempo parado?", sub: "Não se culpe." },
            { text: "Respire fundo 3 vezes.", sub: "Oxigene o cérebro." },
            { text: "Escolha uma única coisa.", sub: "Uma só." },
            { text: "Vamos fazê-la por 5 minutos.", sub: "Eu marco o tempo." }
        ],
        actionGuide: [
            { t: "Concentre-se na respiração.", s: "Inspire e expire." },
            { t: "Deixe os pensamentos passarem.", s: "Não se apegue a eles." },
            { t: "Volte para a tarefa escolhida.", s: "Com gentileza." },
            { t: "Você é capaz.", s: "Confie no processo." },
            { t: "Quase lá.", s: "Mantenha o foco suave." }
        ]
    },
    {
        id: 5,
        title: "Retomar (Pós-procrastinação)",
        duration: "3 min",
        category: "travado",
        durationSeconds: 180,
        steps: [
            { text: "O dia não acabou.", sub: "Ainda dá tempo." },
            { text: "Perdoe o tempo perdido.", sub: "Já passou." },
            { text: "Recomece agora.", sub: "Sem promessas grandes. Apenas recomece." }
        ],
        actionGuide: [
            { t: "Esqueça o que passou.", s: "Foque no agora." },
            { t: "O passado não importa.", s: "O presente é seu." },
            { t: "Faça o melhor que puder agora.", s: "Sem culpa." },
            { t: "Você está de volta.", s: "Siga em frente." }
        ]
    },

    // ANSIOSO
    {
        id: 6,
        title: "Acalmar mente acelerada",
        duration: "2 min",
        category: "ansioso",
        durationSeconds: 120,
        steps: [
            { text: "Mente a milhão?", sub: "Vamos frear suavemente." },
            { text: "Apoie os pés no chão.", sub: "Sinta o apoio." },
            { text: "Olhe para sua mão.", sub: "Foque nas linhas dela." },
            { text: "Volte para o aqui." }
        ],
        actionGuide: [
            { t: "Inspire devagar...", s: "Sinta o ar entrando." },
            { t: "Solte o ar...", s: "Imagine a ansiedade saindo." },
            { t: "Sinta seus pés no chão.", s: "Você está seguro aqui." },
            { t: "A mente acalma.", s: "O corpo relaxa." }
        ]
    },
    {
        id: 7,
        title: "Se cobrar menos",
        duration: "3 min",
        category: "ansioso",
        durationSeconds: 180,
        steps: [
            { text: "Mão no coração.", sub: "Sinta a batida." },
            { text: "Diga para você mesmo:", sub: "'Eu estou fazendo o meu melhor'." },
            { text: "O feito é melhor que o perfeito.", sub: "Aceite o possível." }
        ],
        actionGuide: [
            { t: "Seja gentil com você.", s: "Você está tentando." },
            { t: "Não precisa ser perfeito.", s: "Precisa ser feito." },
            { t: "Acolha seu esforço.", s: "Está tudo bem." },
            { t: "Respire aliviado.", s: "Solte a cobrança." }
        ]
    },
    {
        id: 8,
        title: "Voltar ao presente",
        duration: "2 min",
        category: "ansioso",
        durationSeconds: 120,
        steps: [
            { text: "O futuro não existe.", sub: "Só o agora." },
            { text: "Respire fundo.", sub: "Sinta o ar gelado entrando." },
            { text: "O que você pode fazer agora?", sub: "Só uma coisa." }
        ],
        actionGuide: [
            { t: "O que está acontecendo agora?", s: "Observe ao redor." },
            { t: "Não vá para o futuro.", s: "Fique aqui." },
            { t: "Sinta sua respiração.", s: "Ela é sua âncora." },
            { t: "Aqui e agora.", s: "Apenas isso." }
        ]
    },
    {
        id: 9,
        title: "Parar o looping",
        duration: "3 min",
        category: "ansioso",
        durationSeconds: 180,
        steps: [
            { text: "Pensamento repetido?", sub: "Diga 'PARE' mentalmente." },
            { text: "Visualize o pensamento saindo.", sub: "Como uma nuvem." },
            { text: "Volte para o corpo.", sub: "Mexa os dedos dos pés." }
        ],
        actionGuide: [
            { t: "Diga PARE para o pensamento.", s: "Interrompa o ciclo." },
            { t: "Volte para a sensação física.", s: "Toque algo." },
            { t: "Respire fundo.", s: "Limpe a mente." },
            { t: "Você controla sua atenção.", s: "Direcione ela agora." }
        ]
    },
    {
        id: 10,
        title: "Voltar depois de falhar",
        duration: "3 min",
        category: "ansioso",
        durationSeconds: 180,
        steps: [
            { text: "Falhar é humano.", sub: "Não se puna." },
            { text: "Zere o cronômetro.", sub: "O jogo recomeça agora." },
            { text: "A culpa trava.", sub: "O perdão libera." }
        ],
        actionGuide: [
            { t: "Errar faz parte.", s: "Aprenda e siga." },
            { t: "Não carregue o peso.", s: "Deixe para trás." },
            { t: "Comece de novo.", s: "Com leveza." },
            { t: "Confie em si mesmo.", s: "Você consegue." }
        ]
    },

    // CANSADO
    {
        id: 11,
        title: "Reset mental rápido",
        duration: "2 min",
        category: "cansado",
        durationSeconds: 120,
        steps: [
            { text: "Olhe para longe.", sub: "Descanso visual." },
            { text: "Feche os olhos suavemente.", sub: "Não aperte." },
            { text: "Apenas respire.", sub: "Sem fazer nada." },
            { text: "Volte devagar." }
        ],
        actionGuide: [
            { t: "Feche os olhos se puder.", s: "Descanse a vista." },
            { t: "Solte o maxilar.", s: "Destrave os dentes." },
            { t: "Deixe os ombros caírem.", s: "Relaxe." },
            { t: "Apenas respire.", s: "Recarregue." }
        ]
    },
    {
        id: 12,
        title: "Recuperar energia",
        duration: "3 min",
        category: "cansado",
        durationSeconds: 180,
        steps: [
            { text: "Estique o corpo.", sub: "Espreguice-se como um gato." },
            { text: "Massagem no pescoço.", sub: "Solte a tensão." },
            { text: "Respire fundo 3x.", sub: "Encha o peito de ar." }
        ],
        actionGuide: [
            { t: "Alongue-se um pouco.", s: "Movimente o pescoço." },
            { t: "Respire profundamente.", s: "Leve oxigênio para as células." },
            { t: "Sinta a energia voltando.", s: "Aos poucos." },
            { t: "Você está pronto.", s: "Sinta-se mais desperto." }
        ]
    },
    {
        id: 13,
        title: "Fazer mesmo cansado",
        duration: "4 min",
        category: "cansado",
        durationSeconds: 240,
        steps: [
            { text: "Energia baixa?", sub: "Use o modo economia." },
            { text: "Não tente ser genial.", sub: "Seja mecânico." },
            { text: "Um passo arrastado.", sub: "Ainda é um passo." },
            { text: "Só comece.", sub: "O resto vem." }
        ],
        actionGuide: [
            { t: "Faça no automático.", s: "Sem pensar muito." },
            { t: "Um passo depois do outro.", s: "Devagar e sempre." },
            { t: "Não exija perfeição.", s: "Apenas conclua." },
            { t: "Você está avançando.", s: "Mesmo cansado." }
        ]
    },
    {
        id: 14,
        title: "Pausa consciente",
        duration: "2 min",
        category: "cansado",
        durationSeconds: 120,
        steps: [
            { text: "Pare tudo.", sub: "Deixe essa tela aberta e relaxe." },
            { text: "Solte o maxilar.", sub: "Solte a testa." },
            { text: "Nenhuma demanda agora.", sub: "Só você." }
        ],
        actionGuide: [
            { t: "Nada a fazer agora.", s: "Apenas ser." },
            { t: "Solte cada músculo.", s: "Relaxe profundamente." },
            { t: "Sinta a paz do momento.", s: "Aproveite a pausa." },
            { t: "Respire com calma.", s: "Tudo pode esperar." }
        ]
    },
    {
        id: 15,
        title: "Finalizar com leveza",
        duration: "3 min",
        category: "cansado",
        durationSeconds: 180,
        steps: [
            { text: "O dia está acabando.", sub: "O que deu, deu." },
            { text: "Liste 1 vitória pequena.", sub: "Mesmo que seja 'arrumei a cama'." },
            { text: "Desligue a mente de trabalho.", sub: "Agora é você." }
        ],
        actionGuide: [
            { t: "Reconheça o que você fez.", s: "Valide seu esforço." },
            { t: "O dia foi suficiente.", s: "Você foi suficiente." },
            { t: "Desligue o modo trabalho.", s: "Agora é seu descanso." },
            { t: "Prepare-se para relaxar.", s: "Missão cumprida." }
        ]
    }
];

export const CONTEXTUAL_SESSIONS = {
    'session_travamento': {
        id: 'session_travamento',
        title: 'Sair do travamento',
        duration: 240,
        steps: [
            { text: "Seu cérebro travou por excesso.", sub: "Vamos diminuir a carga agora." },
            { text: "Esqueça a tarefa inteira.", sub: "Ela não existe mais." },
            { text: "Escolha uma microação.", sub: "Abrir o arquivo. Pegar a caneta." },
            { text: "Só isso.", sub: "Vamos fazer só isso por 2 minutos." }
        ],
        actionGuide: [
            { t: "Foque só na microação.", s: "Nada mais." },
            { t: "Respire e solte o ar.", s: "Libere a tensão." },
            { t: "Continue fazendo o mínimo.", s: "É o suficiente." },
            { t: "Você está destravando.", s: "Sinta o fluxo." }
        ]
    },
    'session_esforco': {
        id: 'session_esforco',
        title: 'Parar de brigar',
        duration: 180,
        steps: [
            { text: "Você está puxando o freio de mão.", sub: "Mais força não vai ajudar." },
            { text: "Solte o corpo.", sub: "Solte o maxilar. Os ombros." },
            { text: "Aceite o ritmo lento.", sub: "Não tente correr." },
            { text: "Faça do jeito mais fácil possível.", sub: "O 'mal feito' é melhor que o 'não feito'." }
        ],
        actionGuide: [
            { t: "P pare de lutar.", s: "Flua com a tarefa." },
            { t: "Solte a resistência.", s: "Faça fácil." },
            { t: "Aceite o ritmo.", s: "Sem pressa." },
            { t: "Você está indo bem.", s: "Continue suave." }
        ]
    },
    'session_calma': {
        id: 'session_calma',
        title: 'Acalmar Agora',
        duration: 120,
        steps: [
            { text: "Sua mente está correndo.", sub: "Mas seu corpo está aqui." },
            { text: "Sinta seus pés no chão.", sub: "Pressione os pés contra o chão." },
            { text: "Inspire contando até 4.", sub: "1... 2... 3... 4." },
            { text: "Expire contando até 6.", sub: "Bem devagar." }
        ],
        actionGuide: [
            { t: "Inspire...", s: "Conte até 4." },
            { t: "Segure...", s: "Sinta o ar." },
            { t: "Expire...", s: "Conte até 6." },
            { t: "Relaxe...", s: "Solte tudo." }
        ]
    },
    'session_persistir': {
        id: 'session_persistir',
        title: 'Continuar sem vontade',
        duration: 180,
        steps: [
            { text: "A motivação foi embora.", sub: "Isso é normal." },
            { text: "Você não precisa gostar disso.", sub: "Só precisa fazer mais um pouco." },
            { text: "Não negocie com a mente.", sub: "Apenas mova as mãos." },
            { text: "Vamos por mais 2 minutos.", sub: "Só no automático." }
        ],
        actionGuide: [
            { t: "Ação sobre emoção.", s: "Apenas faça." },
            { t: "Não pense se gosta ou não.", s: "Continue." },
            { t: "Mantenha o ritmo.", s: "Constante." },
            { t: "Você é disciplinado.", s: "Persista." }
        ]
    },
    'session_sobrecarga': {
        id: 'session_sobrecarga',
        title: 'Esvaziar o buffer',
        duration: 180,
        steps: [
            { text: "Sua memória está cheia.", sub: "Não dá pra processar mais nada." },
            { text: "Pegue papel e caneta.", sub: "Ou abra o notas." },
            { text: "Despeje 3 coisas que te preocupam.", sub: "Tire da cabeça e ponha no papel." },
            { text: "Pronto.", sub: "Agora seu cérebro respira." }
        ],
        actionGuide: [
            { t: "Escreva o que vier.", s: "Sem filtro." },
            { t: "Tire da mente.", s: "Coloque no papel." },
            { t: "Sinta o alívio.", s: "Mais espaço mental." },
            { t: "Continue esvaziando.", s: "Tudo para fora." }
        ]
    },
    'session_cansaco': {
        id: 'session_cansaco',
        title: 'Início Ridículo',
        duration: 120,
        steps: [
            { text: "Você está sem energia.", sub: "Então não gaste nenhuma." },
            { text: "Qual o passo mais estúpido?", sub: "Ler o título? Ligar o PC?" },
            { text: "Faça esse passo.", sub: "Como se não fosse nada." }
        ],
        actionGuide: [
            { t: "Passo ridículo.", s: "Tão fácil que é piada." },
            { t: "Sem esforço.", s: "Quase dormindo." },
            { t: "Isso.", s: "Já começou." },
            { t: "Continue no mínimo.", s: "Economize energia." }
        ]
    },
    'session_decompor': {
        id: 'session_decompor',
        title: 'Quebrar a pedra',
        duration: 180,
        steps: [
            { text: "Está difícil porque está grande.", sub: "Vamos quebrar isso." },
            { text: "Divida em 3 pedaços.", sub: "Pedaço 1, 2 e 3." },
            { text: "Olhe só para o Pedaço 1.", sub: "Esqueça o resto." },
            { text: "Ataque o Pedaço 1.", sub: "Agora." }
        ],
        actionGuide: [
            { t: "Foque no pedaço 1.", s: "Só nele." },
            { t: "Quebre mais se precisar.", s: "Pedaços menores." },
            { t: "Avance um pouco.", s: "Conquiste terreno." },
            { t: "Pedaço a pedaço.", s: "Você chega lá." }
        ]
    },
    'session_procrastinacao': {
        id: 'session_procrastinacao',
        title: 'Contagem de Lançamento',
        duration: 120,
        steps: [
            { text: "Você sabe o que fazer.", sub: "Só não consegue ir." },
            { text: "Não pense.", sub: "Pensar aumenta a dúvida." },
            { text: "Prepare-se para o salto.", sub: "Vou contar até 0." },
            { text: "5... 4... 3... 2... 1...", sub: "Vai!" }
        ],
        actionGuide: [
            { t: "Lançado!", s: "Mantenha o impulso." },
            { t: "Sem olhar para trás.", s: "Só para frente." },
            { t: "Ação rápida.", s: "Não pare." },
            { t: "Você está voando.", s: "Continue." }
        ]
    },
    'session_cobranca': {
        id: 'session_cobranca',
        title: 'Alívio Imediato',
        duration: 180,
        steps: [
            { text: "Se culpar gasta energia.", sub: "E você precisa de energia." },
            { text: "Perdoe-se agora.", sub: "Diga: 'Eu fiz o que deu'." },
            { text: "Hoje é um novo começo.", sub: "Nesse exato segundo." },
            { text: "Vamos recomeçar leves.", sub: "Sem peso nas costas." }
        ],
        actionGuide: [
            { t: "Perdoe-se.", s: "Você é humano." },
            { t: "Solte a culpa.", s: "Ela não ajuda." },
            { t: "Foque no presente.", s: "O passado já foi." },
            { t: "Siga leve.", s: "Com compaixão." }
        ]
    },
    'session_foco_retorno': {
        id: 'session_foco_retorno',
        title: 'Retorno Suave',
        duration: 120,
        steps: [
            { text: "O foco sumiu.", sub: "Não fique bravo." },
            { text: "Apenas note.", sub: "'Ah, me distraí'." },
            { text: "Gentilmente, traga-o de volta.", sub: "Como quem guia uma criança." },
            { text: "De volta para a tarefa.", sub: "Aqui e agora." }
        ],
        actionGuide: [
            { t: "Notou a distração?", s: "Volte gentilmente." },
            { t: "Sem broncas.", s: "Apenas recomece." },
            { t: "Foco na tarefa.", s: "Aqui e agora." },
            { t: "Quantas vezes precisar.", s: "Traga de volta." }
        ]
    },
    'session_ancora': {
        id: 'session_ancora',
        title: 'Âncora Física',
        duration: 120,
        steps: [
            { text: "Sua mente quer fugir.", sub: "Use o corpo para ficar." },
            { text: "Segure um objeto.", sub: "Sinta a textura, o peso." },
            { text: "Essa é sua âncora.", sub: "Você está aqui." },
            { text: "Fique com a tarefa.", sub: "Firme como uma rocha." }
        ],
        actionGuide: [
            { t: "Sinta seu corpo.", s: "Toque a mesa ou cadeira." },
            { t: "Você está aqui.", s: "Firme." },
            { t: "Use os sentidos.", s: "O que você ouve?" },
            { t: "Ancore na realidade.", s: "Foque na ação." }
        ]
    },
    'session_dopamina': {
        id: 'session_dopamina',
        title: 'Start Dopaminérgico',
        duration: 180,
        steps: [
            { text: "Rotina chata trava TDAH.", sub: "Precisamos de brilho." },
            { text: "Coloque uma música boa.", sub: "Ou pegue um café especial." },
            { text: "Associe prazer à ação.", sub: "Agora fica mais fácil." },
            { text: "Use essa energia para começar.", sub: "Vamos." }
        ],
        actionGuide: [
            { t: "Curta o momento.", s: "Aproveite a música/café." },
            { t: "Use a energia boa.", s: "Aplique na tarefa." },
            { t: "Torne divertido.", s: "Sorria." },
            { t: "Continue no ritmo.", s: "Com prazer." }
        ]
    },
    'session_descanso': {
        id: 'session_descanso',
        title: 'Descanso Ativo',
        duration: 300,
        steps: [
            { text: "Deixe essa tela aberta, mas relaxe o olhar.", sub: "Olhe para fora." },
            { text: "Feche os olhos.", sub: "Escuro total." },
            { text: "Apenas escute o silêncio.", sub: "Deixe o cérebro esfriar." },
            { text: "Nada para processar.", sub: "Recarregando..." }
        ],
        actionGuide: [
            { t: "Olhos fechados.", s: "Escuro total." },
            { t: "Relaxe os olhos.", s: "Sem telas." },
            { t: "Apenas escute.", s: "O mundo lá fora." },
            { t: "Deixe o cérebro esfriar.", s: "Nada a fazer." },
            { t: "Recarregando...", s: "Quase pronto." }
        ]
    },
    'session_prova': {
        id: 'session_prova',
        title: 'Prova Real',
        duration: 60,
        steps: [
            { text: "Duvida que funciona?", sub: "Vamos testar." },
            { text: "Escolha algo de 1 minuto.", sub: "Responder um e-mail." },
            { text: "Só 1 minuto.", sub: "Eu cronometro." },
            { text: "Valendo.", sub: "Prove para sua mente." }
        ],
        actionGuide: [
            { t: "Valendo!", s: "Faça rápido." },
            { t: "Só 1 minuto.", s: "Você consegue." },
            { t: "Prove que dá.", s: "Continue." },
            { t: "Quase lá.", s: "Não pare." }
        ]
    },
    'session_checkin': {
        id: 'session_checkin',
        title: 'Check-in Rápido',
        duration: 60,
        steps: [
            { text: "Pausa rápida.", sub: "Como você está?" },
            { text: "Cansado? Travado? Acelerado?", sub: "Identifique." },
            { text: "Respeite seu estado.", sub: "Não force a máquina." },
            { text: "Ajuste a rota e siga.", sub: "Com gentileza." }
        ],
        actionGuide: [
            { t: "Observe-se.", s: "Sem julgamento." },
            { t: "Identifique o sentimento.", s: "Nomeie." },
            { t: "Respeite seu limite.", s: "Ajuste a rota." },
            { t: "Siga com calma.", s: "Você está bem." }
        ]
    }
};

export const ARTICLES = [
    {
        id: 1,
        title: "Por que eu travo mesmo querendo fazer?",
        content: "Quando você trava, não é falta de vontade. Seu cérebro entra em modo de defesa quando percebe esforço demais de uma vez. A amígdala dispara e bloqueia a ação para 'poupar' você. O segredo é enganar esse mecanismo com micropassos.",
        sessionId: 'session_travamento'
    },
    {
        id: 2,
        title: "Por que esforço não resolve?",
        content: "Tentar 'forçar' o foco gasta toda sua energia executiva. É como tentar dirigir com o freio de mão puxado. Você se cansa e não sai do lugar. O segredo é reduzir o atrito inicial e soltar a tensão, não aumentar a força bruta.",
        sessionId: 'session_esforco'
    },
    {
        id: 3,
        title: "O que é sobrecarga mental?",
        content: "Seu cérebro tem uma 'memória de trabalho' limitada (como a RAM do PC). Quando você tenta segurar 10 pendências ao mesmo tempo, ela enche e trava. Você precisa esvaziar o buffer: tirar da cabeça e colocar no papel.",
        sessionId: 'session_sobrecarga'
    },
    {
        id: 4,
        title: "Por que minha mente acelera do nada?",
        content: "Isso geralmente é sinal de ansiedade ou hiperestimulação. Seu cérebro está buscando dopamina ou prevendo perigos futuros. Para frear, você precisa voltar pro 'agora' usando o corpo e a respiração.",
        sessionId: 'session_calma'
    },
    {
        id: 5,
        title: "Por que começo animado e paro?",
        content: "A novidade gera dopamina, que motiva. Quando a novidade acaba, a dopamina cai e você para. O truque é não depender da empolgação, mas treinar a 'persistência sem vontade', fazendo o mínimo mesmo no tédio.",
        sessionId: 'session_persistir'
    },
    {
        id: 6,
        title: "Por que me sinto cansado antes de começar?",
        content: "Muitas vezes, só de *pensar* na tarefa complexa, seu cérebro já gasta energia simulando o esforço. Chamamos isso de custo de troca. A solução é propor um início tão ridículo que o cérebro não veja custo.",
        sessionId: 'session_cansaco'
    },
    {
        id: 7,
        title: "Por que coisas simples parecem difíceis?",
        content: "Para o TDAH, tarefas sem prazo ou estrutura clara parecem montanhas. A falta de passos definidos gera paralisia. Você precisa quebrar a 'coisa' em microações concretas e óbvias.",
        sessionId: 'session_decompor'
    },
    {
        id: 8,
        title: "Por que eu procrastino mesmo sabendo o que fazer?",
        content: "Existe um abismo entre 'saber' e 'fazer'. Você fica preso na dúvida e na análise. A única forma de pular o abismo é desligar o pensamento e ativar a ação mecânica e impulsiva (do jeito certo).",
        sessionId: 'session_procrastinacao'
    },
    {
        id: 9,
        title: "Por que me cobro tanto e mesmo assim não faço?",
        content: "A culpa drena a bateria que você usaria para agir. Vira um ciclo: não faço -> me culpo -> fico exausto -> não faço. Para quebrar, você precisa de autocompaixão radical. Perdoar-se libera energia.",
        sessionId: 'session_cobranca'
    },
    {
        id: 10,
        title: "Por que meu foco some rápido?",
        content: "O cérebro TDAH tem um filtro de atenção mais permeável. Tudo entra. Não se irrite quando distrair. O treino mental é perceber a distração e voltar com gentileza, quantas vezes for necessário.",
        sessionId: 'session_foco_retorno'
    },
    {
        id: 11,
        title: "Por que minha mente foge quando tento focar?",
        content: "Focar gasta energia. O cérebro econômico quer fugir para economizar. Você precisa ancorar sua atenção usando sentidos físicos ou uma intenção clara para se manter no presente.",
        sessionId: 'session_ancora'
    },
    {
        id: 12,
        title: "Por que rotina normal não funciona para mim?",
        content: "Rotinas rígidas são inimigas da mente criativa e inconstante. Você precisa de rituais que gerem prazer (dopamina) ou novidade. O 'certo' é o que funciona para você, não o que dizem nos livros.",
        sessionId: 'session_dopamina'
    },
    {
        id: 13,
        title: "O que fazer quando estou mentalmente esgotado?",
        content: "Não adianta insistir. Tela e celular não descansam, eles estimulam. Você precisa de 'descanso sensorial': olhos fechados, silêncio, sem input de dados. 5 minutos assim valem por 1 hora de Instagram.",
        sessionId: 'session_descanso'
    },
    {
        id: 14,
        title: "Como começar pequeno realmente funciona?",
        content: "Começar pequeno vence a resistência da amígdala e gera a primeira gota de dopamina de 'conclusão'. Uma vez em movimento, é muito mais fácil continuar. A física explica: inércia é difícil de vencer.",
        sessionId: 'session_prova'
    },
    {
        id: 15,
        title: "Como usar o MenteAtiva no dia a dia sem cansar?",
        content: "Não tente usar tudo de uma vez. Use como kit de primeiros socorros. Travou? Destrava. Cansou? Pausa. O app deve ser seu porto seguro, não mais uma obrigação na lista.",
        sessionId: 'session_checkin'
    }
];
