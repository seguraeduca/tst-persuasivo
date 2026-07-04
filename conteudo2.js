// ============================================================
// O TÉCNICO PERSUASIVO, parte 2 (Módulos 04 a 07 + Quiz)
// ============================================================

export const MOD4 = {
  id: 'm4', num: '04', nome: 'DDS que gruda',
  lede: 'O DDS é o palco diário da sua influência: 5 minutos que podem salvar uma vida ou virar ruído de fundo. A diferença entre os dois é técnica de comunicação, e ela se aprende.',
  blocos: [
    { t: 'h', eyebrow: 'O mecanismo', tit: 'Por que história gruda e norma escorrega' },
    { t: 'p', txt: 'O cérebro evoluiu para lembrar narrativas, não artigos de norma. Uma história tem personagem, decisão, consequência: o ouvinte se coloca no lugar e sente o risco. "É proibido operar sem a coifa" evapora em minutos; "o Carlos, marceneiro há 15 anos, levantou a coifa pra agilizar UM corte" fica na cabeça na hora exata em que a pessoa pensa em fazer o mesmo.' },
    { t: 'steps', items: [
      { tit: 'Personagem parecido com a plateia', txt: 'Profissão, experiência, contexto. "Um cara experiente como vocês" desarma o "comigo não acontece", que é a principal muralha mental.' },
      { tit: 'A decisão pequena', txt: 'Todo acidente tem o momento da escolha que parecia inofensiva: "era só um corte". É essa decisão que a plateia precisa reconhecer na própria rotina.' },
      { tit: 'Consequência concreta e humana', txt: 'Não é "lesão de membro superior". É "perdeu dois dedos e nunca mais segurou o violão que tocava na igreja". Detalhe humano é o que fixa.' },
      { tit: 'A lição em uma frase', txt: 'Feche curto: "coifa abaixada não é frescura, é o seu violão". Uma frase repetível que a equipe vai citar depois.' }
    ]},
    { t: 'box', kind: 'atencao', txt: 'Use casos reais anonimizados ou declaradamente ilustrativos. Inventar caso como se fosse real e ser desmascarado custa toda a sua credibilidade: a plateia nunca mais acredita em nenhuma história sua.' },

    { t: 'h', eyebrow: 'A fórmula', tit: 'Um tema, um caso, uma pergunta, uma ação' },
    { t: 'p', txt: 'DDS bom cabe numa fórmula de 5 minutos: UM tema ligado ao risco de hoje; UM caso que ilustra; UMA pergunta aberta pra plateia falar ("alguém já viu isso quase acontecer aqui?"); UMA ação combinada, dita pela equipe. Quem fala se compromete: é o princípio do compromisso trabalhando de graça pra você.' },
    { t: 'modelo', id: 'mod-dds', tit: 'Roteiro de DDS persuasivo (adapte e use)', txt: `TEMA: [o risco de HOJE nesta frente, ex.: trabalho na periferia da laje]

ABERTURA (30s): "Hoje a gente vai trabalhar em [tarefa]. Antes de começar, uma história rápida."

CASO (2min): "[Personagem parecido com a equipe] estava fazendo [mesma tarefa]. Tomou a decisão de [atalho pequeno]. Resultado: [consequência concreta e humana]."

PERGUNTA (1min): "Alguém aqui já viu uma situação parecida? O que quase deu errado?"
(Deixe responderem. Não corrija, não interrompa. Agradeça quem falar.)

AÇÃO (1min): "Então qual vai ser o nosso combinado de hoje?"
(Deixe a EQUIPE formular. Repita em voz alta o que eles disseram.)

FECHO (30s): "[Frase-lição curta e repetível]. Eu confiro, mas a vida é de vocês. Bom trabalho."` },

    { t: 'h', eyebrow: 'Memória', tit: 'Fazendo a mensagem sobreviver à semana' },
    { t: 'oklist', items: [
      { tit: 'Repetição espaçada', txt: 'O tema importante volta em 3 dias e de novo em 10, com caso diferente. Uma exposição não fixa nada; o reencontro espaçado fixa.' },
      { tit: 'Gancho no ambiente', txt: 'A frase-lição vira adesivo no ponto exato do risco: "o seu violão" colado na serra vale mais que o cartaz genérico no refeitório.' },
      { tit: 'Nomeie o risco do dia no início do turno', txt: '"Hoje o inimigo é a chuva no andaime." Dar nome ao risco do dia cria atenção seletiva: a equipe passa a enxergá-lo.' }
    ]},
    { t: 'xlist', items: [
      { tit: 'Virar palestra.', txt: '20 minutos de monólogo e ninguém retém nada. Cinco minutos, um tema.' },
      { tit: 'Ler norma em voz alta.', txt: 'Artigo de NR não muda ninguém. Caso real muda.' },
      { tit: 'Tema genérico.', txt: '"Segurança é importante" não diz nada. Fale do risco de HOJE, desta tarefa.' },
      { tit: 'Não fechar com ação.', txt: 'DDS sem combinado é conversa fiada. Termine com algo checável.' }
    ]},
    { t: 'ficha', itens: [
      { tit: 'História > norma.', txt: 'Personagem parecido + decisão pequena + consequência humana + lição em uma frase.' },
      { tit: 'A fórmula dos 5 minutos.', txt: 'Um tema, um caso, uma pergunta, uma ação dita pela equipe.' },
      { tit: 'Quem fala se compromete.', txt: 'O combinado formulado pela plateia vale por dez placas.' },
      { tit: 'Reapresente espaçado.', txt: 'O tema volta em 3 e em 10 dias, com roupagem nova. É assim que fixa.' }
    ]}
  ]
};

export const MOD5 = {
  id: 'm5', num: '05', nome: 'Vendendo para quem assina',
  lede: 'Com a diretoria, a conversa é outra: você deixa de ser o técnico e vira o vendedor de um investimento. Quem chega com problema irrita; quem chega com opções e números decide.',
  blocos: [
    { t: 'h', eyebrow: 'O idioma do decisor', tit: 'A conta do risco em reais' },
    { t: 'p', txt: '"Não tem orçamento" quase nunca é sobre dinheiro: é sobre prioridade. Sua função é mostrar que o risco JÁ custa dinheiro, só que escondido. Monte a conta na frente do gestor:' },
    { t: 'table', head: ['Item do custo do risco', 'Como estimar'], rows: [
      ['Parada de produção', 'Horas paradas por acidente/interdição × custo-hora da linha ou frente'],
      ['Passivo trabalhista', 'Adicional retroativo + reflexos × nº de expostos × até 5 anos'],
      ['Multa e interdição', 'Autos de infração por item + custo por dia de embargo'],
      ['Processo e perícia', 'Honorários, indenização, sucumbência por ação'],
      ['Efeito manada', 'Um processo ganho = fila no sindicato; multiplique pelos expostos'],
      ['Reputação e cliente', 'Auditoria de cliente reprovada, obra desclassificada de concorrência']
    ]},
    { t: 'box', kind: 'campo', txt: 'Apresente o custo do risco ANTES do custo da solução. R$ 38 mil de proteção parece caro no vácuo; depois de R$ 400 mil de passivo mapeado, parece barganha. Isso é enquadramento, e é a técnica de maior impacto individual desta página.' },

    { t: 'h', eyebrow: 'Estrutura da proposta', tit: 'Opções A/B/C: decisor escolhe, não obedece' },
    { t: 'steps', items: [
      { tit: 'Opção A: resolver na fonte', txt: 'Engenharia que elimina o risco (e o adicional, licitamente). Custo maior, resolve de vez, payback calculado.' },
      { tit: 'Opção B: reduzir e controlar', txt: 'EPC parcial + EPI com gestão + pagamento do devido. Custo médio, risco residual declarado.' },
      { tit: 'Opção C: só conformidade mínima', txt: 'Pagar adicional e provisionar passivo. Custo aparentemente menor, sangria permanente. Apresente também: a opção ruim EXPLÍCITA torna as outras comparáveis.' },
      { tit: 'Recomende uma e cale a boca', txt: '"Minha recomendação técnica é a A; se o caixa apertar, a B reduz 80% do risco por metade do preço." Depois disso, silêncio: quem fala primeiro depois da proposta enfraquece a própria posição.' }
    ]},
    { t: 'modelo', id: 'mod-reuniao', tit: 'Roteiro de reunião com o gestor (15 minutos)', txt: `ANTES: agende 15 min com pauta clara ("decisão sobre risco X do setor Y"). Leve UMA página impressa.

1. O FATO (2min): "No setor Y temos [risco] atingindo [n] pessoas. Medição/evidência em anexo."

2. O CUSTO DE NÃO AGIR (3min): "Hoje esse risco custa: [passivo estimado] + [parada provável] + [multa]. Total exposto: R$ ___."

3. AS OPÇÕES (5min): "Existem três caminhos:
   A) [solução definitiva]: R$ ___, elimina o risco e cessa o adicional licitamente. Payback: ___ meses.
   B) [controle parcial]: R$ ___, reduz ___% do risco.
   C) [mínimo legal]: R$ ___/ano, permanente, e o passivo continua crescendo."

4. RECOMENDAÇÃO (1min): "Minha recomendação técnica é a opção ___ porque ___." (Silêncio. Deixe perguntar.)

5. FECHO (2min): "Qual caminho seguimos?" Registre a decisão no e-mail de resumo no mesmo dia:
"Conforme reunião de hoje, ficou decidido ___. Seguem próximos passos e prazos."` },
    { t: 'mapa', id: 'mapa-venda' },
    { t: 'box', kind: 'erro', txt: 'Levar o problema sem o preço da solução ("temos um risco grave!") e sair da reunião sem registrar a decisão. A primeira atitude te transforma em portador de má notícia; a segunda joga fora a reunião inteira. Problema + opções + números + e-mail de resumo, sempre.' },

    { t: 'h', eyebrow: 'Quando a resposta é não', tit: 'Registrar sem queimar a ponte' },
    { t: 'p', txt: 'O gestor pode dizer não, e ele tem esse poder. Sua resposta profissional tem duas partes: aceitar a decisão com respeito ("entendido, a decisão é sua") e registrar com elegância. O e-mail de resumo não é ameaça, é memória organizacional: "conforme alinhado, a opção ficou para o próximo orçamento; reapresentarei na revisão do PGR". Você se protegeu, manteve a porta aberta e plantou a reapresentação.' },
    { t: 'ficha', itens: [
      { tit: 'Custo do risco antes do custo da solução.', txt: 'Enquadramento muda a percepção do mesmo número.' },
      { tit: 'Três opções, uma recomendação.', txt: 'Decisor escolhe, não obedece. E a opção ruim explícita valoriza as boas.' },
      { tit: 'Silêncio depois da proposta.', txt: 'Quem fala primeiro cede primeiro.' },
      { tit: 'E-mail de resumo no mesmo dia.', txt: 'Decisão sem registro não existe; registro sem azedume mantém a ponte.' }
    ]}
  ]
};

export const MOD6 = {
  id: 'm6', num: '06', nome: 'Situações de fogo',
  lede: 'Os quatro cenários que testam o técnico de verdade: recusa de EPI, desautorização pública, pressão para maquiar laudo e a hora de falar com fiscal ou juiz. Scripts prontos para cada um.',
  blocos: [
    { t: 'h', eyebrow: 'Fogo 1', tit: 'O trabalhador que se recusa a usar EPI' },
    { t: 'steps', items: [
      { tit: 'Investigue antes de punir', txt: '"Me ajuda a entender: o que te incomoda nesse EPI?" Na maioria das vezes há causa real: tamanho errado, desconforto, atrapalha a tarefa. Resolver a causa resolve o comportamento.' },
      { tit: 'Conecte ao interesse dele', txt: 'História real + o que ele perde (o violão, o futebol, o colo do filho). O adicional que ele "ganharia" não paga o que ele perde.' },
      { tit: 'Escalone com transparência', txt: 'Persistindo sem causa: "meu papel é te proteger; recusar EPI me obriga a formalizar. Prefiro resolver aqui entre a gente". A pessoa escolhe sabendo as consequências.' },
      { tit: 'Formalize se necessário', txt: 'Ordem de serviço, registro de recusa, comunicação ao gestor. Sem raiva, sem plateia: procedimento é procedimento, e amanhã a relação continua.' }
    ]},

    { t: 'h', eyebrow: 'Fogo 2', tit: 'O encarregado que te desautoriza na frente da equipe' },
    { t: 'p', txt: 'Ele mandou continuar o serviço que você orientou parar, na frente de todo mundo. Reagir no calor transforma divergência em duelo, e duelo público você perde mesmo ganhando. O script: se não há risco grave e iminente, não discuta na plateia; chame-o de lado NA HORA: "posso te falar uma coisa rápido?". A sós: "quando a orientação cai na frente da equipe, nós dois perdemos: eles deixam de ouvir a mim E a você. Divergiu de mim, me chama de canto que a gente resolve em um minuto". Depois, ofereça a saída conjunta: voltar aos dois alinhados diante da equipe. Se HÁ risco grave e iminente, a interrupção se sustenta (direito de recusa, NR-01) e a conversa de relacionamento fica para depois de a área estar segura.' },
    { t: 'box', kind: 'licao', txt: 'A regra dos dois chapéus: em público, vocês são um time; em particular, resolvem as divergências. Encarregado que aprende que você o protege na frente da equipe vira o seu maior alto-falante.' },

    { t: 'h', eyebrow: 'Fogo 3', tit: 'O gestor que manda "dar um jeito" no laudo' },
    { t: 'p', txt: 'A situação mais perigosa da sua carreira, e a resposta precisa estar decorada ANTES de acontecer. Primeiro passo: não confronte, redirecione com o interesse dele: "entendo a preocupação com o custo. Maquiar o documento não elimina o custo, só o transforma em crime com prova escrita. Deixa eu te mostrar dois caminhos LEGAIS de chegar perto do mesmo resultado". Aí apresente as opções verdadeiras (eliminar o risco na fonte cessa o adicional licitamente; reclassificar por medição correta; renegociar escopo). Se a pressão persistir, a recusa é firme e serena: "esse documento com informação falsa leva a minha assinatura e o meu registro. Isso eu não posso fazer, por você e por mim". E registre a conversa no seu e-mail de resumo.' },
    { t: 'box', kind: 'erro', txt: 'Ceder "só dessa vez". Documento falso não tem só dessa vez: ele fica nos autos para sempre, com a sua digital, e a empresa que pediu não vai assumir no seu lugar. Reveja o módulo de blindagem do handbook de insalubridade: a linha vermelha é a mesma.' },

    { t: 'h', eyebrow: 'Fogo 4', tit: 'Fiscal, perito e juiz: a plateia que não se convence, se respeita' },
    { t: 'oklist', items: [
      { tit: 'Com fiscalização', txt: 'Cooperação sem servilismo: apresente o que existe, anote o que falta, nunca invente resposta. Fiscal respeita quem conhece a própria casa, defeitos incluídos.' },
      { tit: 'Com perito', txt: 'Cordialidade e tecnicidade: divergência vai por escrito (quesito, parecer), nunca por debate de ego na diligência.' },
      { tit: 'Em audiência', txt: 'Responda o que sabe, como sabe, com base em quê. "Não sei" e "não acompanhei essa área" são respostas profissionais; chute é perjúrio em câmera lenta.' },
      { tit: 'A regra universal', txt: 'Nessas mesas, quem tenta "vender" perde. Credibilidade técnica sóbria é a única persuasão que funciona com quem tem o poder da caneta.' }
    ]},
    { t: 'check', id: 'chk-fogo', tit: 'Checklist: kit de sobrevivência das situações de fogo', items: [
      'Tenho o script da recusa de EPI na ponta da língua (investigar, conectar, escalonar, formalizar)',
      'Combinei com os encarregados o protocolo "divergiu, me chama de canto"',
      'Tenho decorada a resposta para "dá um jeito no laudo"',
      'Meu e-mail de resumo pós-conversa difícil sai no mesmo dia',
      'Sei diferenciar risco grave e iminente (paro na hora) de divergência comum (resolvo a sós)',
      'Em fiscalização/audiência: falo o que sei, admito o que não sei'
    ]},
    { t: 'ficha', itens: [
      { tit: 'Recusa de EPI é sintoma.', txt: 'Investigue a causa antes de punir o comportamento.' },
      { tit: 'Dois chapéus.', txt: 'Em público, time; em particular, divergência. Nunca duelo na plateia.' },
      { tit: 'Resposta decorada para o "dá um jeito".', txt: 'Redirecionar para caminhos legais; recusar com serenidade; registrar.' },
      { tit: 'Com quem tem a caneta, sobriedade.', txt: 'Fiscal, perito e juiz não se convencem, se respeitam.' }
    ]}
  ]
};

export const MOD7 = {
  id: 'm7', num: '07', nome: 'Ferramentas + Quiz',
  lede: 'As frases prontas para os momentos em que a cabeça dá branco, a trilha de leitura com base científica e o quiz para testar seu novo repertório.',
  blocos: [
    { t: 'h', eyebrow: 'Arsenal', tit: '20 frases prontas para situações reais' },
    { t: 'modelo', id: 'fr-abordagem', tit: 'Abordagem e correção (1 a 6)', txt: `1. "Posso te roubar um minuto?" (tirar a pessoa da plateia antes de corrigir)
2. "Me explica como você tá fazendo essa etapa?" (abrir sem acusar)
3. "O que dificultaria fazer com a proteção montada?" (revelar a causa real)
4. "Não é sobre você, é sobre o que essa máquina faz com qualquer um." (despersonalizar)
5. "Fechado então: [combinado]. Conto com você." (fechar com compromisso)
6. "Vi que você parou pra recolocar a proteção. A equipe inteira te viu fazer certo." (reforço público)` },
    { t: 'modelo', id: 'fr-encarregado', tit: 'Encarregado e equipe (7 a 12)', txt: `7. "Como vocês costumam tocar essa etapa? Quero entender antes de sugerir." (respeito primeiro)
8. "Isso aqui protege o SEU prazo: acidente para a frente por três dias." (idioma do prazo)
9. "A outra equipe testou e ganhou tempo. Topa testar uma semana?" (prova social + piloto)
10. "Divergiu de mim? Me chama de canto que a gente resolve em um minuto." (protocolo dos dois chapéus)
11. "O mérito é de vocês: a ideia do suporte foi da equipe." (crédito gera aliado)
12. "Hoje o inimigo é [risco do dia]. Olho nele." (nomear o risco do turno)` },
    { t: 'modelo', id: 'fr-gestor', tit: 'Gestor e situações críticas (13 a 20)', txt: `13. "Esse risco já custa R$ ___ por ano, só que escondido. Deixa eu te mostrar a conta." (enquadramento)
14. "Existem três caminhos. Minha recomendação é o A, e explico por quê." (opções + recomendação)
15. "Se o caixa apertar, a opção B reduz 80% do risco por metade do preço." (plano B pronto)
16. "Entendido, a decisão é sua. Vou registrar o alinhamento e reapresento na revisão do PGR." (não sem queimar ponte)
17. "Maquiar o documento não elimina o custo, só o transforma em crime com prova escrita." (redirecionar o 'dá um jeito')
18. "Esse documento leva minha assinatura e meu registro. Isso eu não posso fazer, por você e por mim." (recusa serena)
19. "Conforme nossa reunião de hoje, ficou decidido ___. Seguem os próximos passos." (e-mail de resumo)
20. "Não sei essa informação de cabeça; prefiro confirmar e te responder certo." (a frase que salva em audiência)` },

    { t: 'h', eyebrow: 'Estudo', tit: 'Trilha de leitura (só material com lastro)' },
    { t: 'steps', amarelo: true, items: [
      { tit: 'As Armas da Persuasão (Robert Cialdini)', txt: 'A base dos 6 princípios do Módulo 02. Leitura obrigatória; releia uma vez por ano.' },
      { tit: 'Comunicação Não Violenta (Marshall Rosenberg)', txt: 'Observação sem julgamento, sentimento, necessidade, pedido. A gramática das conversas difíceis.' },
      { tit: 'Conversas Difíceis (Stone, Patton e Heen, Projeto de Negociação de Harvard)', txt: 'Como separar fato, sentimento e identidade quando a conversa esquenta.' },
      { tit: 'Como Chegar ao Sim (Fisher e Ury)', txt: 'Negociação por interesses, não por posições. Vale para acordo com gestor e com sindicato.' },
      { tit: 'Rápido e Devagar (Daniel Kahneman)', txt: 'Por que as pessoas decidem no automático e o que isso muda na sua comunicação de risco.' },
      { tit: 'Segurança comportamental (BBS) e cultura justa', txt: 'Literatura de Geller e Dekker: reforço positivo, reporte sem punição e por que culpar indivíduo esconde falha de sistema.' }
    ]},
    { t: 'h', eyebrow: 'Teste-se', tit: 'Quiz: 10 situações de comunicação' },
    { t: 'quiz', id: 'quiz-principal' },
    { t: 'ficha', itens: [
      { tit: 'Frase pronta é muleta boa.', txt: 'Nos momentos de branco, o script decorado te carrega até o repertório voltar.' },
      { tit: 'Leia a fonte, não o resumo.', txt: 'Cialdini, Rosenberg, Harvard: a trilha inteira tem lastro. Um livro por bimestre.' },
      { tit: 'Persuasão é treino.', txt: 'Uma técnica nova por semana, aplicada de verdade no campo. Repertório se constrói praticando.' }
    ]}
  ]
};

export const QUIZ = [
  { q: 'O encarregado diz que a proteção "atrasa o serviço". A melhor tradução de segurança para o idioma dele é:', ops: ['"A NR-12 exige a proteção"', '"Acidente nessa serra para a sua frente por três dias; a proteção evita a parada"', '"Vou comunicar a diretoria"', '"É pra sua segurança"'], c: 1, exp: 'O idioma do encarregado é prazo. Segurança apresentada como protetora do cronograma conversa com o interesse real dele.' },
  { q: 'No DDS, você quer que a equipe cumpra o combinado. Pelo princípio do compromisso, o combinado deve ser:', ops: ['Dito por você, com firmeza', 'Escrito no quadro em letras grandes', 'Formulado e dito em voz alta pela própria equipe', 'Enviado por mensagem depois'], c: 2, exp: 'Quem declara publicamente tende a agir de forma coerente com o que declarou. O sim dito pela equipe vale mais que a regra dita por você.' },
  { q: '"A equipe do outro setor já trava a prancha assim e ganhou tempo" é aplicação de qual princípio?', ops: ['Escassez', 'Autoridade', 'Prova social', 'Reciprocidade'], c: 2, exp: 'Pessoas copiam pessoas parecidas. O exemplo interno de um grupo semelhante é a prova social em ação.' },
  { q: 'Sobre as pistas oculares e os "tipos visual/auditivo/cinestésico" da PNL, a pesquisa controlada mostra que:', ops: ['Foram confirmados e devem guiar sua comunicação', 'Não se confirmaram; a psicologia acadêmica os classifica como pseudociência', 'Só funcionam com pessoas treinadas', 'Valem apenas para vendas'], c: 1, exp: 'Os pilares clássicos da PNL não se sustentaram em teste controlado. O que funciona (escuta, atenção genuína, adaptação) é explicado por mecanismos já conhecidos.' },
  { q: 'Você flagra um ajudante sem o cinto na periferia, junto com a equipe. A abordagem correta é:', ops: ['Corrigir na hora, na frente de todos, para servir de exemplo', 'Ignorar e relatar ao encarregado depois', 'Chamá-lo de lado, perguntar antes de afirmar e fechar um combinado', 'Fotografar e advertir por escrito direto'], c: 2, exp: 'Correção pública gera vergonha e esconderijo de risco. A sós: pergunta de abertura, risco nomeado, combinado, saída digna. (Havendo risco grave e iminente, primeiro tira a pessoa da condição, depois conversa.)' },
  { q: 'Qual das frases é um feedback no formato SBI?', ops: ['"Você é relaxado com segurança"', '"Você sempre faz isso errado"', '"Hoje na laje 4 você subiu na periferia sem conectar o talabarte, a 12 metros do chão"', '"Um dia você ainda vai ver o que acontece"'], c: 2, exp: 'Situação (hoje, laje 4) + comportamento observável (subiu sem conectar) + impacto concreto (12 metros). Sem julgamento de caráter.' },
  { q: 'Diante do "sempre fizemos assim e nunca aconteceu nada", o primeiro passo é:', ops: ['Citar a norma que proíbe', 'Validar a experiência da pessoa antes de trazer o dado novo', 'Ameaçar com advertência', 'Chamar o gestor'], c: 1, exp: 'Quem se sente respeitado baixa a guarda. Validação + fato novo + teste piloto reversível é a sequência que derruba a muralha.' },
  { q: 'Na reunião com a diretoria, a ordem mais persuasiva de apresentação é:', ops: ['Custo da solução primeiro, para mostrar economia', 'Custo do risco primeiro, depois as opções de solução com preço', 'Só o problema, para a diretoria propor a solução', 'A norma que obriga, para não haver escolha'], c: 1, exp: 'Enquadramento: depois do passivo mapeado, o preço da solução parece pequeno. E decisor decide sobre opções com números, não sobre problemas soltos.' },
  { q: 'Você apresentou as opções A/B/C e a recomendação. O próximo movimento é:', ops: ['Preencher o silêncio reforçando os argumentos', 'Oferecer desconto na opção A', 'Silêncio: deixar o decisor processar e perguntar', 'Ameaçar acionar a fiscalização'], c: 2, exp: 'Quem fala primeiro depois da proposta enfraquece a própria posição. Silêncio confortável é técnica, não constrangimento.' },
  { q: 'O gestor pressiona: "dá um jeito nesse laudo". A resposta profissional começa por:', ops: ['Aceitar só dessa vez para manter o emprego', 'Gritar que isso é crime e sair da sala', 'Redirecionar para caminhos legais que atacam o mesmo custo, e recusar com serenidade se a pressão persistir', 'Fingir que aceita e não fazer'], c: 2, exp: 'Redirecionar pelo interesse dele ("maquiar não elimina o custo, transforma em crime documentado"), oferecer as alternativas lícitas, recusar com firmeza serena e registrar. A linha vermelha não se negocia.' }
];
