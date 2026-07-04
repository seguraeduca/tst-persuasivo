// ============================================================
// O TÉCNICO PERSUASIVO, parte 1 (Módulos 01 a 03)
// Comunicação e influência para TST, com base em evidência.
// ============================================================

export const MOD1 = {
  id: 'm1', num: '01', nome: 'Por que ninguém te escuta',
  lede: 'Você tem razão técnica e mesmo assim a equipe ignora, o encarregado atropela e o gestor corta a verba. O problema quase nunca é o conteúdo do que você fala. É o idioma.',
  blocos: [
    { t: 'h', eyebrow: 'O diagnóstico', tit: 'O erro de falar norma com quem fala prazo' },
    { t: 'p', txt: 'O TST sai do curso fluente em um idioma: o normativo. NR, item, subitem, portaria. Só que ninguém na operação pensa em norma. O trabalhador pensa em ir pra casa inteiro e no salário do mês. O encarregado pensa no prazo de sexta. O gestor pensa em custo e resultado. Quando você responde a essas pessoas com "o item 18.9 exige", você está tecnicamente certo e comunicativamente mudo.' },
    { t: 'box', kind: 'erro', txt: 'Repetir mais alto o que não funcionou. Se "a norma manda" não moveu ninguém na primeira vez, na quinta vez com voz firme também não vai. Insistência no idioma errado não é firmeza, é ruído.' },
    { t: 'p', txt: 'Persuadir não é enganar nem enrolar. É traduzir a mesma verdade técnica para o interesse legítimo de quem ouve. A proteção de máquina continua a mesma; o que muda é a embalagem: para o operador, é o dedo dele; para o encarregado, é a linha que não para por acidente; para o gestor, é o processo que não nasce.' },

    { t: 'h', eyebrow: 'Mapa de tradução', tit: 'Os 4 idiomas da operação' },
    { t: 'mapa', id: 'mapa-idiomas' },
    { t: 'table', head: ['Interlocutor', 'O que importa pra ele', 'Como traduzir segurança'], rows: [
      ['Trabalhador', 'Voltar inteiro, família, respeito, não passar vergonha', 'Risco pessoal concreto e história real: "o dedo do Fulano", nunca estatística abstrata'],
      ['Encarregado', 'Prazo, equipe rendendo, não ser cobrado', 'Segurança como protetora do cronograma: "acidente para a frente por 3 dias, isso aqui evita"'],
      ['Gestor / diretoria', 'Custo, risco jurídico, reputação, previsibilidade', 'Números: passivo, multa, parada, processo. Opções com preço, não problemas soltos'],
      ['Jurídico / RH', 'Prova, conformidade documental, prazo processual', 'Registro, evidência, notificação formal. Você fala com eles por escrito']
    ]},
    { t: 'box', kind: 'campo', txt: 'Antes de qualquer conversa importante, responda em uma linha: "o que essa pessoa ganha ou deixa de perder se me ouvir?". Se você não sabe a resposta, ainda não está pronto pra conversa.' },

    { t: 'h', eyebrow: 'A base', tit: 'Autoridade × influência' },
    { t: 'p', txt: 'O TST quase nunca manda em alguém. Autoridade é o crachá que obriga; influência é o que faz a pessoa escolher fazer certo quando você não está olhando. Autoridade emprestada (do gestor, da multa, da fiscalização) funciona por minutos. Influência construída funciona por anos. Este handbook inteiro é sobre construir a segunda.' },
    { t: 'oklist', items: [
      { tit: 'Influência se constrói antes de precisar', txt: 'A hora de ter a confiança da equipe é antes da emergência. Quem só aparece pra cobrar não tem crédito pra gastar.' },
      { tit: 'Coerência é a sua autoridade real', txt: 'Você de capacete e óculos vale mais que qualquer discurso. A primeira incoerência sua vira a desculpa de todo mundo.' },
      { tit: 'Crédito se acumula em moedas pequenas', txt: 'Resolver a luva ruim, voltar quando prometeu, dar crédito ao encarregado. Cada gesto é depósito. Cobrança é saque.' }
    ]},
    { t: 'ficha', itens: [
      { tit: 'O problema é o idioma.', txt: 'Norma para trabalhador, prazo para gestor: tradução errada, resultado zero.' },
      { tit: 'Uma pergunta antes de toda conversa.', txt: '"O que essa pessoa ganha se me ouvir?" Sem resposta, sem conversa.' },
      { tit: 'Influência > autoridade.', txt: 'O crachá obriga por minutos; a confiança muda comportamento por anos.' },
      { tit: 'Coerência é moeda.', txt: 'Seu EPI, sua palavra cumprida e seu retorno prometido valem mais que qualquer técnica.' }
    ]}
  ]
};

export const MOD2 = {
  id: 'm2', num: '02', nome: 'A ciência da persuasão',
  lede: 'Técnicas de influência com base em pesquisa, traduzidas para o dia a dia do SST. E uma conversa honesta sobre PNL: o que ela promete, o que a ciência confirma e o que você deve aproveitar.',
  blocos: [
    { t: 'h', eyebrow: 'Robert Cialdini', tit: 'Os 6 princípios, aplicados ao SST' },
    { t: 'p', txt: 'Cialdini passou décadas estudando o que faz pessoas dizerem sim. Os seis princípios dele são o arroz com feijão da persuasão com evidência. Aqui está cada um aplicado à sua rotina, seja em obra, indústria, hospital ou logística:' },
    { t: 'steps', items: [
      { tit: 'Reciprocidade', txt: 'Gente retribui quem ajuda primeiro. Resolva uma dor real do trabalhador (a luva que machuca, o bebedouro quebrado) ANTES de cobrar qualquer coisa. Quem recebeu tende a retribuir com cooperação.' },
      { tit: 'Compromisso e coerência', txt: 'Quem declara em voz alta tende a cumprir. Por isso o DDS termina com combinado dito pela EQUIPE, não por você: "então ficou combinado: ninguém sobe sem talabarte, certo?". O sim público vale mais que dez placas.' },
      { tit: 'Prova social', txt: 'Pessoas copiam pessoas parecidas. "A equipe do bloco B já trava a prancha assim e ganhou tempo" move mais que qualquer norma. Encontre e divulgue o exemplo interno.' },
      { tit: 'Autoridade', txt: 'Não é gritar mais alto: é demonstrar competência e coerência. Explicar o PORQUÊ técnico com segurança, admitir o que não sabe e aparecer de EPI impecável constroem a autoridade que convence.' },
      { tit: 'Afeição', txt: 'A gente ouve quem gosta da gente. Almoce com a equipe, aprenda os nomes, pergunte da família. Não é manipulação: é a relação que torna a mensagem audível.' },
      { tit: 'Escassez', txt: 'Janelas fecham. "A parada de manutenção do mês que vem é a única chance de instalar a proteção sem parar produção" cria urgência legítima. Use prazos reais, nunca inventados.' }
    ]},
    { t: 'box', kind: 'campo', txt: 'Não tente usar os seis de uma vez. Escolha UM princípio por situação. Reciprocidade e prova social resolvem 80% da operação; escassez e enquadramento de custo resolvem 80% da diretoria.' },

    { t: 'h', eyebrow: 'Conversa honesta', tit: 'E a PNL? O que a ciência diz' },
    { t: 'p', txt: 'A Programação Neurolinguística promete muito: identificar se a pessoa é "visual, auditiva ou cinestésica", ler pistas oculares, espelhar postura para criar rapport, ancorar estados emocionais. O problema: essas afirmações centrais foram testadas em pesquisa controlada e não se confirmaram. A psicologia acadêmica classifica os pilares da PNL como pseudociência. Isso não significa que praticantes de PNL nunca comunicam bem; significa que, quando comunicam bem, é pelos mecanismos que a ciência JÁ explica: atenção genuína, escuta, adaptação ao interlocutor, clareza.' },
    { t: 'table', head: ['O que a PNL promete', 'O que a evidência diz', 'O que aproveitar'], rows: [
      ['Sistemas "visual/auditivo/cinestésico"', 'Sem suporte empírico; estilos de aprendizagem também não se confirmaram', 'Variar formato (mostrar, contar, praticar) ajuda a TODOS, não a "tipos"'],
      ['Pistas oculares revelam pensamento', 'Refutado em estudos controlados', 'Nada. Olhe nos olhos por respeito, não pra "ler mente"'],
      ['Espelhamento cria rapport automático', 'Rapport real vem de interesse genuíno; mímica deliberada pode soar falsa', 'Atenção plena na pessoa, celular no bolso, escuta de verdade'],
      ['Âncoras emocionais instaladas', 'Sem evidência no formato prometido', 'Rituais e gatilhos de contexto (o DDS no mesmo horário) funcionam por hábito, não por "ancoragem"']
    ]},
    { t: 'box', kind: 'atencao', tit: 'Por que isso importa para a sua marca pessoal', txt: 'Você constrói carreira em cima de rigor: norma, medição, evidência. Vender técnica sem base é minar o próprio ativo. A postura profissional é a mesma do handbook de insalubridade: diga o que a evidência sustenta, sinalize o que não sustenta, e entregue o que funciona. Isso É persuasão, aliás: honestidade gera confiança, e confiança gera sim.' },

    { t: 'h', eyebrow: 'Linha vermelha', tit: 'Influência ética × manipulação' },
    { t: 'p', txt: 'A régua é simples e tem três perguntas: a informação é verdadeira? O interesse da pessoa está sendo respeitado? Você se importaria se ela descobrisse exatamente o que você está fazendo? Três sins: influência. Qualquer não: manipulação, e manipulação descoberta destrói anos de crédito em um dia.' },
    { t: 'ficha', itens: [
      { tit: 'Um princípio por situação.', txt: 'Reciprocidade e prova social no chão; escassez e custo na diretoria.' },
      { tit: 'Compromisso falado.', txt: 'O combinado dito pela equipe vale mais que a regra dita por você.' },
      { tit: 'PNL: aproveite o embrulho, descarte o mito.', txt: 'Escuta e adaptação funcionam; pistas oculares e tipos sensoriais não têm base.' },
      { tit: 'Teste das 3 perguntas.', txt: 'Verdade + interesse do outro + transparência = influência ética.' }
    ]}
  ]
};

export const MOD3 = {
  id: 'm3', num: '03', nome: 'Conversas de campo',
  lede: 'A abordagem de 90 segundos que corrige sem humilhar, a escuta que abre portas e o feedback que muda comportamento. É aqui que a teoria vira músculo.',
  blocos: [
    { t: 'h', eyebrow: 'Abordagem', tit: 'Corrigir sem humilhar' },
    { t: 'p', txt: 'Regra de ouro: elogie em público, corrija a sós. Correção na frente dos colegas gera vergonha, e vergonha gera resistência, não mudança. A pessoa passa a te evitar e a esconder o risco de você, que é o pior cenário possível para um TST.' },
    { t: 'steps', items: [
      { tit: 'Chegue pelo lado, não por cima', txt: 'Aproxime-se, cumprimente, chame pra fora do grupo: "posso te roubar um minuto?". O tom da abertura define a conversa inteira.' },
      { tit: 'Pergunte antes de afirmar', txt: '"Me explica como você tá fazendo essa etapa?" Muita vez existe um motivo real (EPI que atrapalha, ferramenta errada) e a pergunta revela o problema de verdade.' },
      { tit: 'Nomeie o risco, não o defeito da pessoa', txt: '"Sem o cutelo, essa serra rejeita a peça na sua barriga" e não "você tá trabalhando errado". O alvo é o comportamento, nunca o caráter.' },
      { tit: 'Feche com combinado e saída digna', txt: '"Fechado, cutelo montado antes do próximo corte?" Aperto de mão, sem plateia, sem sermão. A pessoa sai da conversa inteira.' }
    ]},
    { t: 'box', kind: 'campo', txt: 'Cronometre: uma boa abordagem de campo dura 90 segundos. Passou de 3 minutos, virou sermão; sermão não muda comportamento, só encerra escuta.' },

    { t: 'h', eyebrow: 'Escuta', tit: 'Perguntas que abrem, perguntas que fecham' },
    { t: 'p', txt: 'Pergunta fechada ("você usou o cinto?") gera resposta defensiva de uma palavra. Pergunta aberta ("o que dificultaria usar o cinto nessa tarefa?") gera informação. E informação é a matéria-prima do seu trabalho: quem escuta primeiro, convence depois.' },
    { t: 'oklist', items: [
      { tit: 'As 4 aberturas que sempre funcionam', txt: '"Me explica como...", "O que dificultaria...", "O que você mudaria...", "Como vocês resolviam isso antes?"' },
      { tit: 'Escute até o fim', txt: 'Interromper para corrigir mata a fonte. Anote, deixe terminar, e só então responda. A pessoa que foi ouvida inteira aceita muito mais a resposta.' },
      { tit: 'Devolva o que ouviu', txt: '"Então o problema é que a luva P não tem no almoxarifado, é isso?" Confirmar o entendimento mostra respeito e evita resolver o problema errado.' }
    ]},

    { t: 'h', eyebrow: 'Feedback', tit: 'SBI: o feedback em 3 frases' },
    { t: 'p', txt: 'SBI é a estrutura mais simples com respaldo em prática de gestão: Situação, comportamento, impacto. Descreve o contexto, o comportamento observável e a consequência concreta. Sem julgamento de caráter, sem "você sempre", sem achismo.' },
    { t: 'table', head: ['Peça', 'Errado (julgamento)', 'Certo (SBI)'], rows: [
      ['Situação', '"Você vive fazendo isso"', '"Hoje de manhã, na concretagem da laje 4..."'],
      ['Comportamento', '"Você é relaxado com segurança"', '"...você subiu na periferia sem conectar o talabarte..."'],
      ['Impacto', '"Um dia você vai ver"', '"...a 12 metros do chão. Uma escorregada ali e a gente não tá conversando agora."']
    ]},
    { t: 'box', kind: 'campo', txt: 'SBI vale pro positivo também, e é aí que ele mais rende: "vi que você parou a betoneira pra recolocar a proteção (S+B); a equipe inteira te viu fazer certo (I)". Comportamento reconhecido em público se repete e se espalha.' },

    { t: 'h', eyebrow: 'A muralha', tit: 'Vencendo o "sempre fizemos assim"' },
    { t: 'steps', items: [
      { tit: 'Valide a experiência antes de desafiar', txt: '"Vocês fazem esse trabalho há 20 anos, tem coisa que só a prática ensina." Quem se sente respeitado baixa a guarda; quem se sente atacado dobra a aposta.' },
      { tit: 'Traga o dado concreto, não a opinião', txt: '"Nesses 20 anos o equipamento mudou, o disco gira 30% mais rápido. O que antes machucava, hoje amputa." Fato novo justifica prática nova sem desmerecer a antiga.' },
      { tit: 'Proponha teste piloto, não revolução', txt: '"Topa testar do jeito novo só nessa semana, nessa frente? Se atrapalhar o serviço, a gente senta e revê." Compromisso pequeno e reversível quebra a resistência (e ativa o princípio da coerência).' },
      { tit: 'Deixe o resultado convencer', txt: 'Funcionou? Dê o crédito à equipe e transforme em prova social para as outras frentes: "a turma do João testou e aprovou".' }
    ]},
    { t: 'check', id: 'chk-abordagem', tit: 'Checklist: antes de uma conversa difícil', items: [
      'Sei o que essa pessoa ganha ou deixa de perder se me ouvir',
      'Escolhi o lugar certo (a sós para corrigir, em público para reconhecer)',
      'Tenho a pergunta de abertura pronta (aberta, não acusatória)',
      'Tenho o fato/dado concreto, não só opinião',
      'Sei qual combinado quero fechar ao final',
      'Estou de EPI impecável (coerência antes da fala)'
    ]},
    { t: 'ficha', itens: [
      { tit: 'Elogio em público, correção a sós.', txt: 'Vergonha gera esconderijo de risco, não mudança.' },
      { tit: '90 segundos.', txt: 'Abordagem boa é curta: lado, pergunta, risco nomeado, combinado.' },
      { tit: 'Pergunta aberta é ferramenta.', txt: '"O que dificultaria..." revela o problema real que a bronca esconde.' },
      { tit: 'SBI em 3 frases.', txt: 'Situação + comportamento + impacto, para o negativo e para o positivo.' },
      { tit: 'Piloto vence muralha.', txt: 'Validar experiência + dado novo + teste reversível derruba o "sempre foi assim".' }
    ]}
  ]
};
