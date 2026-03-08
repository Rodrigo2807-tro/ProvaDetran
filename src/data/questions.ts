export interface Question {
  id: number;
  text: string;
  options: { id: string; text: string }[];
  correctAnswerId: string;
}

export const questions: Question[] = [
  {
    id: 1,
    text: 'Qual o tempo máximo para que a criança utilize o dispositivo de retenção do tipo "Assento de elevação"?',
    options: [
      { id: 'A', text: 'Até os 5 anos.' },
      { id: 'B', text: 'Até os 4 anos.' },
      { id: 'C', text: 'Até os 7 anos e meio.' },
      { id: 'D', text: 'Até os 6 anos.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 2,
    text: 'O "T.W.I." (Tread Wear Indicator) pode nos ajudar a:',
    options: [
      { id: 'A', text: 'saber quando devemos trocar o óleo de freio.' },
      { id: 'B', text: 'saber quando devemos substituir os pneus do veículo.' },
      { id: 'C', text: 'saber quando devemos substituir os amortecedores.' },
      { id: 'D', text: 'frear de forma mais segura, pois impede o travamento das rodas.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 3,
    text: 'Um acidente ocorreu e precisamos fazer uma sinalização adequada. Começamos a contar a distância, mas nos deparamos com uma curva. O que devemos fazer?',
    options: [
      { id: 'A', text: 'Continuar normalmente a contagem.' },
      { id: 'B', text: 'Parar a contagem e ao chegar ao final dela, continuar a contagem de onde havia parado.' },
      { id: 'C', text: 'Parar a contagem e, após o fim da curva, reiniciar a contar a partir de zero.' },
      { id: 'D', text: 'Dobrar a contagem estabelecida para uma pista reta.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 4,
    text: 'Violar a suspensão ou a proibição de se obter a PPD ou a CNH imposta com fundamento no CTB é um crime de trânsito que prevê:',
    options: [
      { id: 'A', text: 'Multa mais 7 pontos na CNH multiplicados por 60.' },
      { id: 'B', text: 'Suspensão do direito de dirigir por mais 12 meses.' },
      { id: 'C', text: 'Pena de 6 meses a 1 ano de detenção.' },
      { id: 'D', text: 'Penalidade de remoção do veículo por 6 meses.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 5,
    text: 'Entende-se por "condições adversas":',
    options: [
      { id: 'A', text: 'situações inadequadas geradas exclusivamente pelas autoridades de trânsito e que podem causar acidentes.' },
      { id: 'B', text: 'condições pessoais do condutor ou fora do seu controle que podem ser causa de acidentes.' },
      { id: 'C', text: 'condições geradoras de risco e acidentes de trânsito totalmente fora do controle do condutor.' },
      { id: 'D', text: 'situações normais no trânsito que, por distração do condutor, podem gerar risco e até acidentes.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 6,
    text: 'Faz parte da direção defensiva o cuidado com a manutenção do veículo. No caso dos itens de segurança abaixo listados, é indicador de problema de funcionamento:',
    options: [
      { id: 'A', text: 'Direção × O volante direcionado em linha reta "puxa" para um dos lados.' },
      { id: 'B', text: 'Freios × Redução da estabilidade.' },
      { id: 'C', text: 'Iluminação × Aumento nos "pontos cegos" do veículo.' },
      { id: 'D', text: 'Air Bag × Redução na distância de frenagem.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 7,
    text: 'Ao conduzir motocicleta com habilitação na categoria "B", além dos riscos de acidentes, o condutor terá como penalidade (CTB Art. 162, inciso III):',
    options: [
      { id: 'A', text: 'multa e prisão.' },
      { id: 'B', text: 'multa fator agravante (duas vezes).' },
      { id: 'C', text: 'multa e apreensão do veículo.' },
      { id: 'D', text: 'multa e suspensão do direito de dirigir.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 8,
    text: 'O pagamento de multa poderá ser efetuado até a data do vencimento expressa na notificação, por:',
    options: [
      { id: 'A', text: '100% do seu valor.' },
      { id: 'B', text: '80% do seu valor.' },
      { id: 'C', text: '60% do seu valor.' },
      { id: 'D', text: '70% do seu valor.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 9,
    text: 'A desobediência aos sinais de placas de advertência:',
    options: [
      { id: 'A', text: 'Não é punível, mas devem ser observadas sempre, visto que nos advertem.' },
      { id: 'B', text: 'É punível com multa.' },
      { id: 'C', text: 'É punível somente se a desobediência ocorrer em vias urbanas.' },
      { id: 'D', text: 'É punível somente se a desobediência ocorrer em rodovias.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 10,
    text: 'O CONAMA e o PROCONVE são órgãos e programas relacionados a:',
    options: [
      { id: 'A', text: 'Segurança no trânsito.' },
      { id: 'B', text: 'Controle de poluição do ar e sonora por veículos automotores.' },
      { id: 'C', text: 'Construção de rodovias.' },
      { id: 'D', text: 'Formação de condutores.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 11,
    text: 'O tempo de reação de um condutor médio, em boas condições físicas e mentais, é de aproximadamente:',
    options: [
      { id: 'A', text: '3/4 de segundo.' },
      { id: 'B', text: '2 segundos.' },
      { id: 'C', text: '3 segundos.' },
      { id: 'D', text: '1/2 segundo.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 12,
    text: 'É obrigatório o uso do cinto de segurança para condutor e passageiros em todas as vias do território nacional, salvo em situações regulamentadas pelo CONTRAN. A não utilização do cinto é infração:',
    options: [
      { id: 'A', text: 'Leve.' },
      { id: 'B', text: 'Média.' },
      { id: 'C', text: 'Grave.' },
      { id: 'D', text: 'Gravíssima.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 13,
    text: 'O condutor que deixar de manter distância de segurança lateral e frontal entre o seu veículo e os demais, bem como em relação ao bordo da pista, comete infração:',
    options: [
      { id: 'A', text: 'Leve.' },
      { id: 'B', text: 'Média.' },
      { id: 'C', text: 'Grave.' },
      { id: 'D', text: 'Gravíssima.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 14,
    text: 'A ergonomia no veículo está relacionada a:',
    options: [
      { id: 'A', text: 'Potência do motor.' },
      { id: 'B', text: 'Consumo de combustível.' },
      { id: 'C', text: 'Conforto e postura adequada do condutor ao dirigir.' },
      { id: 'D', text: 'Design externo do veículo.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 15,
    text: 'Condutores com idade igual ou superior a 50 anos e inferior a 70 anos devem renovar o exame de aptidão física e mental:',
    options: [
      { id: 'A', text: 'de 10 em 10 anos.' },
      { id: 'B', text: 'de 5 em 5 anos.' },
      { id: 'C', text: 'de 4 em 4 anos.' },
      { id: 'D', text: 'de 3 em 3 anos.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 16,
    text: 'Nas vias rurais sem sinalização regulamentadora, a velocidade máxima permitida para automóveis é de:',
    options: [
      { id: 'A', text: '70 km/h, quando em rodovia.' },
      { id: 'B', text: '80 km/h, quando em rodovia.' },
      { id: 'C', text: '60 km/h, quando em estrada.' },
      { id: 'D', text: '70 km/h, quando em estrada.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 17,
    text: 'Qual elemento interfere de forma ativa no trânsito?',
    options: [
      { id: 'A', text: 'O veículo.' },
      { id: 'B', text: 'O tempo.' },
      { id: 'C', text: 'A via.' },
      { id: 'D', text: 'O homem.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 18,
    text: 'Marque a alternativa que indica o tipo de sinistro que ocorre no trânsito, mesmo quando o condutor faz todo o possível para evitá-lo:',
    options: [
      { id: 'A', text: 'Adverso.' },
      { id: 'B', text: 'Inevitável.' },
      { id: 'C', text: 'Misterioso.' },
      { id: 'D', text: 'Evitável.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 19,
    text: 'Usar no veículo equipamento com sons em volume ou frequência que não sejam autorizados pelo CONTRAN:',
    options: [
      { id: 'A', text: 'Infração média, penalidade multa, medida administrativa apreensão do veículo.' },
      { id: 'B', text: 'Infração grave, penalidade multa, medida administrativa retenção do veículo para regularização.' },
      { id: 'C', text: 'Infração gravíssima, penalidade multa e apreensão do veículo.' },
      { id: 'D', text: 'Infração leve, penalidade multa.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 20,
    text: 'Transitar em marcha à ré, salvo na distância necessária a pequenas manobras e de forma a não causar riscos à segurança, é infração:',
    options: [
      { id: 'A', text: 'leve.' },
      { id: 'B', text: 'média.' },
      { id: 'C', text: 'grave.' },
      { id: 'D', text: 'gravíssima.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 21,
    text: 'A distância percorrida pelo veículo do momento em que o condutor tira o pé do acelerador e o coloca sobre o pedal do freio é denominada:',
    options: [
      { id: 'A', text: 'distância de reação.' },
      { id: 'B', text: 'distância de frenagem.' },
      { id: 'C', text: 'distância de seguimento.' },
      { id: 'D', text: 'distância de parada.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 22,
    text: 'De acordo com o CTB, dirigir com apenas uma das mãos, exceto para mudar marcha ou acionar equipamentos, é:',
    options: [
      { id: 'A', text: 'Permitido.' },
      { id: 'B', text: 'Infração média.' },
      { id: 'C', text: 'Infração leve.' },
      { id: 'D', text: 'Penalidade administrativa sem multa.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 23,
    text: 'Quando o condutor tem seu direito de dirigir suspenso por soma de pontos, qual o prazo mínimo de cumprimento dessa penalidade?',
    options: [
      { id: 'A', text: '6 (seis) meses.' },
      { id: 'B', text: '12 (doze) meses.' },
      { id: 'C', text: '3 (três) meses.' },
      { id: 'D', text: '1 (um) mês.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 24,
    text: 'Os órgãos normativos e consultivos do Sistema Nacional de Trânsito (SNT) são:',
    options: [
      { id: 'A', text: 'CETRAN, DETRAN, DER.' },
      { id: 'B', text: 'CONTRAN, CETRAN e CONTRANDIFE.' },
      { id: 'C', text: 'SENATRAN, DETRAN e JARI.' },
      { id: 'D', text: 'CONTRAN, JARI e DETRAN.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 25,
    text: 'A partir de qual categoria será permitido conduzir um trator?',
    options: [
      { id: 'A', text: 'Categoria B.' },
      { id: 'B', text: 'Categoria C.' },
      { id: 'C', text: 'Categoria D.' },
      { id: 'D', text: 'Categoria E.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 26,
    text: 'Em via de mão dupla, a circulação pela contramão é:',
    options: [
      { id: 'A', text: 'possível quando a sinalização permitir.' },
      { id: 'B', text: 'possível quando for ultrapassar outro veículo e pelo espaço necessário a esse fim.' },
      { id: 'C', text: 'possível quando houver pouca movimentação de veículos na via em sentido contrário.' },
      { id: 'D', text: 'sempre proibida.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 27,
    text: 'Em que cor é pintado o cordão da calçada quando indica que ali é permitido estacionar?',
    options: [
      { id: 'A', text: 'Na cor branca.' },
      { id: 'B', text: 'Na cor preta.' },
      { id: 'C', text: 'Na cor vermelha.' },
      { id: 'D', text: 'Na cor amarela.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 28,
    text: 'A sigla SAMU significa:',
    options: [
      { id: 'A', text: 'Serviço de Atendimento Médico Urbano' },
      { id: 'B', text: 'Serviço de Auxílio Médico de Urgência' },
      { id: 'C', text: 'Serviço de Auxílio Móvel ao Usuário' },
      { id: 'D', text: 'Serviço de Atendimento Móvel de Urgência' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 29,
    text: 'Em via de trânsito rápido, qual a distância mínima para iniciar a sinalização de acidente ocorrido à noite, em pista molhada ou com neblina?',
    options: [
      { id: 'A', text: 'a 160 metros do veículo ou, aproximadamente, 160 passos' },
      { id: 'B', text: 'a 60 metros do veículo ou, aproximadamente, 60 passos' },
      { id: 'C', text: 'a 100 metros do veículo ou, aproximadamente, 100 passos' },
      { id: 'D', text: 'a 80 metros do veículo ou, aproximadamente, 160 passos' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 30,
    text: 'Estacionar o veículo na área de cruzamento de vias, prejudicando a circulação de veículos e pedestres, é uma infração (CTB Art. 181, inciso VIII)',
    options: [
      { id: 'A', text: 'gravíssima' },
      { id: 'B', text: 'Leve' },
      { id: 'C', text: 'Grave' },
      { id: 'D', text: 'média' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 31,
    text: 'Tratando-se de automóveis, as velocidades máximas permitidas nas estradas e nas vias de trânsito rápido são, respectivamente:',
    options: [
      { id: 'A', text: '80 km/h - 110 km/h' },
      { id: 'B', text: '60 km/h - 80 km/h' },
      { id: 'C', text: '60 km/h - 110 km/h' },
      { id: 'D', text: '80 km/h - 80 km/h' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 32,
    text: '(DETRAN CE) - O que significa quando o agente de trânsito emite sinal sonoro de um silvo longo?',
    options: [
      { id: 'A', text: 'Que o condutor deve parar.' },
      { id: 'B', text: 'Que o condutor deve retornar até onde o agente de trânsito está.' },
      { id: 'C', text: 'Que o condutor deve seguir.' },
      { id: 'D', text: 'Que o condutor deve diminuir a marcha.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 33,
    text: '(DETRAN BA) - Quando não houver sinalização regulamentadora, a velocidade máxima permitida nas rodovias de pista simples para motocicletas será de:',
    options: [
      { id: 'A', text: '110 km/h.' },
      { id: 'B', text: '100 km/h.' },
      { id: 'C', text: '90 km/h.' },
      { id: 'D', text: '80 km/h.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 34,
    text: '(DETRAN AM) - Dirigindo um veículo numa via dividida ao centro por sinalização com duas linhas, sendo a primeira linha à sua esquerda tracejada e a Segunda contínua, você poderá:',
    options: [
      { id: 'A', text: 'Estacionar junto à linha central.' },
      { id: 'B', text: 'Ultrapassar outro veículo pela direita, quando as condições forem favoráveis.' },
      { id: 'C', text: 'Ultrapassar outro veículo pela esquerda, quando as condições forem favoráveis' },
      { id: 'D', text: 'Transitar continuamente pela faixa da esquerda' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 35,
    text: '(DETRAN DF) - Marque a alternativa correta, quanto aos conceitos e definições:',
    options: [
      { id: 'A', text: 'Bicicleta - veículo de propulsão humana similar à motocicleta.' },
      { id: 'B', text: 'Caminhão-trator - veículo destinado exclusivamente ao trabalho rural.' },
      { id: 'C', text: 'Carroça - veículo de tração animal destinado ao transporte de carga ou passageiro' },
      { id: 'D', text: 'Camioneta - veículo misto destinado ao transporte de passageiros e carga no mesmo compartimento.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 36,
    text: 'Dirigir com CNH ou PPD de categoria diferente da do veículo que esteja conduzindo, tem como punição_____________ e Medida Administrativa_________________.',
    options: [
      { id: 'A', text: 'Multa Grave (2x); Suspensão da CNH.' },
      { id: 'B', text: 'Multa Gravíssima (2x); Advertência por escrito.' },
      { id: 'C', text: 'Multa Gravíssima (2x); Retenção do Veículo.' },
      { id: 'D', text: 'Multa Grave (3x); Retenção do Veículo.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 37,
    text: 'O aparelho que marca a pressão do óleo lubrificante denomina-se:',
    options: [
      { id: 'A', text: 'Amperímetro;' },
      { id: 'B', text: 'Manômetro;' },
      { id: 'C', text: 'Hodômetro;' },
      { id: 'D', text: 'Termômetro.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 38,
    text: 'Marque a alternativa correta sobre os documentos de Porte obrigatório:',
    options: [
      { id: 'A', text: 'CRV, CRLV e PPD.' },
      { id: 'B', text: 'ACC, PPD, CNH e CRLV.' },
      { id: 'C', text: 'LADV, PPD, CNH e CRV.' },
      { id: 'D', text: 'Carteira de identidade, CNH e CRV.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 39,
    text: 'Marque a alternativa INCORRETA. São pré-requisitos ao candidato à habilitação:',
    options: [
      { id: 'A', text: 'Ser maior de 18 anos' },
      { id: 'B', text: 'Saber ler e escrever' },
      { id: 'C', text: 'Possuir documento de identificação' },
      { id: 'D', text: 'Possuir Cadastro de Pessoa Física (CPF)' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 40,
    text: 'Ultrapassar pela direita é uma infração média, a menos que',
    options: [
      { id: 'A', text: 'o veículo da frente não queira permitir a ultrapassagem' },
      { id: 'B', text: 'o condutor do veículo da frente permita' },
      { id: 'C', text: 'o veículo da frente esteja na faixa apropriada e dê sinal de que vai entrar à esquerda' },
      { id: 'D', text: 'o veículo da frente esteja na faixa em que o veículo quer ultrapassar' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 41,
    text: 'Qual a velocidade máxima permitida para motonetas em rodovias de pista dupla quando não existir sinalização regulamentadora de velocidade?',
    options: [
      { id: 'A', text: '110 km/h' },
      { id: 'B', text: '90 km/h' },
      { id: 'C', text: 'Motonetas não podem circular em rodovias.' },
      { id: 'D', text: '100 km/h' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 42,
    text: 'Com o objetivo de respeitar as normas de circulação e conduta descritas no Código de Trânsito Brasileiro, um condutor de caminhonete, numa rodovia de pista dupla, deverá respeitar a velocidade mínima de:',
    options: [
      { id: 'A', text: '110 km/h' },
      { id: 'B', text: '100 km/h' },
      { id: 'C', text: '80 km/h' },
      { id: 'D', text: '55 km/h' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 43,
    text: 'Decorridos 02 anos da cassação da Carteira Nacional de Habilitação (CNH), o infrator poderá requerer sua reabilitação, submetendo-se a:',
    options: [
      { id: 'A', text: 'exame de direção, apenas' },
      { id: 'B', text: 'todos os exames necessários à habilitação' },
      { id: 'C', text: 'curso de reciclagem' },
      { id: 'D', text: 'Exame de legislação, apenas.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 44,
    text: 'O condutor que estiver com o direito de dirigir suspenso e for flagrado conduzindo veículo, será punido com:',
    options: [
      { id: 'A', text: 'remoção do veículo' },
      { id: 'B', text: 'cassação do documento de habilitação' },
      { id: 'C', text: 'retenção do veículo' },
      { id: 'D', text: 'advertência por escrito' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 45,
    text: 'O documento onde se encontram o pagamento do IPVA é:',
    options: [
      { id: 'A', text: 'CRLV.' },
      { id: 'B', text: 'PPD.' },
      { id: 'C', text: 'CNH.' },
      { id: 'D', text: 'CRV.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 46,
    text: 'As placas que indicam o sentido de circulação da via, na qual o condutor pretende entrar ou cruzar, são placas:',
    options: [
      { id: 'A', text: 'De advertência.' },
      { id: 'B', text: 'Educativas.' },
      { id: 'C', text: 'De orientação.' },
      { id: 'D', text: 'De regulamentação.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 47,
    text: 'A sinalização horizontal de cor vermelha regulamenta:',
    options: [
      { id: 'A', text: 'Faixas de sentido único, de pedestres e estacionamento.' },
      { id: 'B', text: 'Para dar contraste entre o pavimento e a pintura.' },
      { id: 'C', text: 'A limitação de espaço de ciclovias e símbolos de emergência.' },
      { id: 'D', text: 'Símbolos em áreas especiais embarque e desembarque.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 48,
    text: 'Em várias de suas atribuições, uma delas é organizar e manter o RENAVAM. Essa é uma atribuição do:',
    options: [
      { id: 'A', text: 'CONTRAN.' },
      { id: 'B', text: 'CETRAN.' },
      { id: 'C', text: 'SENATRAN.' },
      { id: 'D', text: 'CIRETRAN.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 49,
    text: 'O transporte de crianças de 0 a 1 ano em veículo automotor deve ser feito:',
    options: [
      { id: 'A', text: 'Em assento de elevação.' },
      { id: 'B', text: 'No cinto de segurança de três pontos.' },
      { id: 'C', text: 'No bebê-conforto.' },
      { id: 'D', text: 'Em cadeira de segurança.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 50,
    text: 'Em uma freada brusca, arrastando os pneus do veículo você vai:',
    options: [
      { id: 'A', text: 'Diminuir a distância de parada.' },
      { id: 'B', text: 'Não há diferença.' },
      { id: 'C', text: 'Depende do tipo de pavimento.' },
      { id: 'D', text: 'Aumentar a distância de parada' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 51,
    text: 'Quando o veículo desgarrar a parte dianteira, saindo da curva, está acontecendo um comportamento de:',
    options: [
      { id: 'A', text: 'Aquaplanagem.' },
      { id: 'B', text: 'Hidroplanagem.' },
      { id: 'C', text: 'Sobresterçamento' },
      { id: 'D', text: 'Subesterçamento' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 52,
    text: 'Não sendo possível identificar o infrator, a responsabilidade pela infração será:',
    options: [
      { id: 'A', text: 'Do arrendante.' },
      { id: 'B', text: 'Do proprietário do veículo.' },
      { id: 'C', text: 'Do condutor.' },
      { id: 'D', text: 'Não haverá um responsável, pois não foi possível identificar o infrator.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 53,
    text: 'O órgão que fornece embasamento técnico às deliberações do CONTRAN, formando por especialistas, é denominado:',
    options: [
      { id: 'A', text: 'Órgão regulador.' },
      { id: 'B', text: 'Câmara recursora.' },
      { id: 'C', text: 'Câmara temática.' },
      { id: 'D', text: 'CETRAN.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 54,
    text: 'Nos veículos mais modernos, o carburador vem sendo substituído por:',
    options: [
      { id: 'A', text: 'Ignição eletrônica.' },
      { id: 'B', text: 'Distribuidor e bobina.' },
      { id: 'C', text: 'Ligação direta.' },
      { id: 'D', text: 'Injeção eletrônica.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 55,
    text: 'A faixa de Travessia de Pedestre é um tipo de Marca denominada:',
    options: [
      { id: 'A', text: 'Longitudinal.' },
      { id: 'B', text: 'Canalização.' },
      { id: 'C', text: 'Transversal.' },
      { id: 'D', text: 'Controle de Estacionamento e/ou Parada.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 56,
    text: 'Numa via cujas faixas de tráfego sejam separadas por linhas brancas, podemos dizer que:',
    options: [
      { id: 'A', text: 'É uma via de mão única.' },
      { id: 'B', text: 'É uma via de mão dupla.' },
      { id: 'C', text: 'É uma estrada.' },
      { id: 'D', text: 'É uma ciclovia.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 57,
    text: 'O que a Penalidade de Multa pode acompanhar, fazendo parte de um processo administrativo?',
    options: [
      { id: 'A', text: 'Advertência verbal.' },
      { id: 'B', text: 'Cassação e suspensão respectivamente.' },
      { id: 'C', text: 'A pontuação na carteira.' },
      { id: 'D', text: 'Apreensão do veículo.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 58,
    text: 'O que é infração de trânsito?',
    options: [
      { id: 'A', text: 'É o desrespeito às sinalização de trânsito de advertência.' },
      { id: 'B', text: 'É a desobediência às normas criadas pelo DETRAN.' },
      { id: 'C', text: 'É um comunicado informando que você foi multado.' },
      { id: 'D', text: 'É a inobservância de qualquer preceito do CTB.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 59,
    text: 'A imobilização de veículos por tempo superior ao necessário para embarque ou desembarque de passageiros, denomina-se:',
    options: [
      { id: 'A', text: 'Transposição de faixas.' },
      { id: 'B', text: 'Estacionamento.' },
      { id: 'C', text: 'Parada.' },
      { id: 'D', text: 'Ultrapassagem.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 60,
    text: 'Qual alternativa não descreve uma condição adversa relativa ao condutor?',
    options: [
      { id: 'A', text: 'Sono.' },
      { id: 'B', text: 'Fadiga.' },
      { id: 'C', text: 'Atenção.' },
      { id: 'D', text: 'Estresse.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 61,
    text: 'As técnicas para remoção e transporte de acidentados visam a proteção da vítima traumatizada, buscando evitar lesões secundárias, que são aquelas causadas após o trauma inicial. Por isso, é importante que as técnicas para remoção e transporte de acidentados sejam utilizadas por socorristas leigos somente em situações excepcionais, quando a vida do acidentado está em risco caso permaneça no local, como no caso um de incêndio ou desmoronamento. Uma dessas técnicas é conhecida como:',
    options: [
      { id: 'A', text: 'Transporte de cadeirinha.' },
      { id: 'B', text: 'RCP.' },
      { id: 'C', text: 'Torniquete.' },
      { id: 'D', text: 'Tala.' },
      { id: 'E', text: 'Sutura.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 62,
    text: 'Qual das infrações abaixo, prevê, além da multa, também a suspensão do direito de dirigir?',
    options: [
      { id: 'A', text: 'Recusar-se a se submeter à teste de alcoolemia.' },
      { id: 'B', text: 'Dirigir ameaçando os pedestres.' },
      { id: 'C', text: 'Permitir que passageiro seja transportado sem capacete em moto.' },
      { id: 'D', text: 'Ultrapassar a velocidade máxima da via em mais de 50%.' },
      { id: 'E', text: 'Todas as opções estão corretas.' }
    ],
    correctAnswerId: 'E'
  },
  {
    id: 63,
    text: 'Nas paradas, nas operações de carga ou descarga e nos estacionamentos, o veículo deverá ser posicionado no sentido do fluxo, paralelo ao bordo da pista de rolamento e junto à guia da calçada. Já no caso dos veículos motorizados de duas rodas será feito em posição perpendicular à guia da calçada (meio-fio) e junto a ela, salvo quando houver sinalização que determine outra condição. Esta informação:',
    options: [
      { id: 'A', text: 'Está totalmente errada.' },
      { id: 'B', text: 'Só está correta quando se trata de motocicletas.' },
      { id: 'C', text: 'Foi excluída do CTB em maio de 2014.' },
      { id: 'D', text: 'Está totalmente correta.' },
      { id: 'E', text: 'Não consta no CTB.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 64,
    text: 'Complete a sentença: "Localizar a metade inferior do osso esterno e subir dois dedos à partir do início da costela, é um procedimento recomendado para executar uma .................... à qual deve ser repetida cerca de .................... por minuto".',
    options: [
      { id: 'A', text: 'massagem cardíaca; 100 vezes.' },
      { id: 'B', text: 'massagem cardíaca; 50 vezes.' },
      { id: 'C', text: 'respiração artificial; 15 insuflações.' },
      { id: 'D', text: 'respiração cárdio-pulmonar; 39 insuflações.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 65,
    text: 'Advertência por escrito e frequência obrigatória em curso de reciclagem são:',
    options: [
      { id: 'A', text: 'Medidas administrativas aplicadas ao infrator.' },
      { id: 'B', text: 'Recursos de infração que pode ser protocolado junto ao DETRAN.' },
      { id: 'C', text: 'Consequências advindas de um crime de trânsito.' },
      { id: 'D', text: 'Penalidades que podem ser aplicadas por condutas infracionais.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 66,
    text: 'Um condutor atingiu 40 pontos em 12 meses, porém sem ter cometido nenhuma infração gravíssima. O que acontecerá após esse total de pontos?',
    options: [
      { id: 'A', text: 'Ele terá que fazer curso obrigatório de especialização.' },
      { id: 'B', text: 'Ele terá que ficar sem dirigir pelo período de 24 meses.' },
      { id: 'C', text: 'Ele terá obrigatoriamente que fazer prova de atualização.' },
      { id: 'D', text: 'O condutor poderá responder a processo de suspensão do direito de dirigir.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 67,
    text: 'Uma motocicleta trafega a 100km/h em uma via de trânsito rápido não sinalizada. Neste caso, o condutor está:',
    options: [
      { id: 'A', text: 'Dentro da velocidade máxima permitida.' },
      { id: 'B', text: 'Ultrapassando a velocidade máxima em até 20%.' },
      { id: 'C', text: 'Ultrapassando a velocidade máxima entre 20% e 50%.' },
      { id: 'D', text: 'Ultrapassando a velocidade máxima em mais de 50%.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 68,
    text: 'Em um sinistro, Paula parou para ajudar uma vítima que estava consciente mas com sede. Qual item Paula não deve dar à vítima sob nenhuma hipótese, mesmo que ela peça?',
    options: [
      { id: 'A', text: 'Agasalho para se aquecer.' },
      { id: 'B', text: 'Água, comida ou medicamentos.' },
      { id: 'C', text: 'O celular para ligar para um parente.' },
      { id: 'D', text: 'Todas as alternativas estão incorretas.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 69,
    text: 'Juninho estava brincando no quintal de sua casa quando, ao cair, teve o braço transfixado por um galho de árvore. Neste caso, quem o socorre deverá:',
    options: [
      { id: 'A', text: 'Retirar imediatamente o objeto do braço de Juninho.' },
      { id: 'B', text: 'Aplicar torniquete acima do ferimento e retirar com cuidado o objeto do braço do Juninho.' },
      { id: 'C', text: 'Iniciar transportar o Juninho às pressas para o hospital sem manusear o ferimento ou o objeto.' },
      { id: 'D', text: 'Imobilizar o braço de Juninho, fixando objeto para que não se mova no ferimento e solicitar o socorro especializado sem retirar o galho.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 70,
    text: 'É uma peça da mecânica de automóveis que leva a centelha elétrica da bobina para uma vela em cada local do cilindro, evitando que a faísca seja encaminhada para a câmara de explosão errada. Estamos falando do...:',
    options: [
      { id: 'A', text: 'alternador.' },
      { id: 'B', text: 'sistema ABS.' },
      { id: 'C', text: 'amortecedor.' },
      { id: 'D', text: 'distribuidor.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 71,
    text: 'O AIT, somente valerá como notificação de autuação quando...:',
    options: [
      { id: 'A', text: 'o AIT for gerado sem abordagem.' },
      { id: 'B', text: 'o condutor for simultaneamente o proprietário do veículo e consentir em assinar o AIT.' },
      { id: 'C', text: 'no AIT não conste data do término do prazo para apresentação de defesa.' },
      { id: 'D', text: 'o condutor se recusa a assinar o AIT.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 72,
    text: 'O freio de estacionamento de um veículo tem por função:',
    options: [
      { id: 'A', text: 'Reduzir gradativamente a velocidade do veículo.' },
      { id: 'B', text: 'Imobilizar o veículo nas paradas temporárias.' },
      { id: 'C', text: 'Auxiliar na troca de marcha de um veículo.' },
      { id: 'D', text: 'segurar o veículo imóvel quando está parado, especialmente em locais inclinados, impedindo seu movimento involuntário.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 73,
    text: 'No que se refere aos comportamentos esterçantes de um veículo, é incorreto se dizer que:',
    options: [
      { id: 'A', text: 'Comportamento sub-esterçante, é a perda de aderência das rodas dianteiras.' },
      { id: 'B', text: 'Comportamento sobre-esterçante, é a perda de aderência das rodas traseiras.' },
      { id: 'C', text: 'Verificar sempre a suspensão, a calibragem, o alinhamento e o balanceamento dos pneus, é importante para se evitar esses comportamentos.' },
      { id: 'D', text: 'Tombamento é um acidente no qual o veículo gira sobre si mesmo em 360 graus ou mais.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 74,
    text: 'Nos veículos dotados de sistema de arrefecimento à água, os componentes básicos que regulam o aquecimento do motor são:',
    options: [
      { id: 'A', text: 'Válvula termostática, reservatório e alternador.' },
      { id: 'B', text: 'Termômetro, radiador e amortecedor.' },
      { id: 'C', text: 'Bomba d\'água, câmara de resfriamento e volante.' },
      { id: 'D', text: 'Radiador, bomba d\'água e depósito de expansão do radiador.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 75,
    text: 'Vera, inadvertidamente estacionou seu veículo em local proibido e foi almoçar. Um agente de trânsito flagrou a conduta e autuou Vera, porém, sem solicitar a remoção do veículo. 40 minutos mais tarde, outro agente, ao passar pelo local, autuou novamente o veículo sem efetuar a remoção. Neste caso:',
    options: [
      { id: 'A', text: 'Só vale a primeira autuação.' },
      { id: 'B', text: 'As duas autuações são válidas.' },
      { id: 'C', text: 'Nenhuma das autuações são válidas pelo motivo da não remoção.' },
      { id: 'D', text: 'Somente a segunda autuação é válida.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 76,
    text: 'Pablo, habilitado na categoria "AB" e proprietário de uma motocicleta, emprestou seu veículo para seu filho que, por possuir apenas categoria "B" em sua CNH foi, pela segunda vez em 10 dias, flagrado conduzindo veículo em via pública com CNH de categoria diferente. Podemos afirmar então que:',
    options: [
      { id: 'A', text: 'Pablo poderá ter sua habilitação cassada pois foi reincidente no cometimento desta infração.' },
      { id: 'B', text: 'Todas as afirmativas estão corretas.' },
      { id: 'C', text: 'Pablo receberá multa na categoria "A" de sua habilitação.' },
      { id: 'D', text: 'Pablo perderá a categoria "A" de sua habilitação.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 77,
    text: 'Lidia possui habilitação categoria "B" e pretende mudar para "C", porém, ela possui uma multa pendente, pois há dois meses, foi flagrada conduzindo sem cinto de segurança. Neste caso podemos dizer que:',
    options: [
      { id: 'A', text: 'Ela não poderá mudar de categoria pois possui multa não paga.' },
      { id: 'B', text: 'Ela não conseguirá mudar de categoria pois cometeu infração gravíssima.' },
      { id: 'C', text: 'Enquanto não pagar a multa, ela estará impedida de realizar mudança de categoria.' },
      { id: 'D', text: 'Ela poderá mudar de categoria tranquilamente.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 78,
    text: 'As pupilas, em condições normais, devem ser simétricas e de tamanhos semelhantes. Se houver diferenças significativas de tamanho ou se uma pupila estiver muito dilatada (midríase) ou muito contraída (miose):',
    options: [
      { id: 'A', text: 'Pode indicar que haverá parada cardiorrespiratória.' },
      { id: 'B', text: 'Pode indicar presença de lesão neurológica.' },
      { id: 'C', text: 'Indica inexistência de fraturas.' },
      { id: 'D', text: 'Todas as afirmativas estão corretas.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 79,
    text: 'A distância do acidente para iniciar a sinalização do local numa rodovia de pista simples em caso de chuva deverá ser de:',
    options: [
      { id: 'A', text: '60 passos longos' },
      { id: 'B', text: '100 passos longos' },
      { id: 'C', text: '200 passos longos' },
      { id: 'D', text: '160 passos longos' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 80,
    text: 'São consideradas medidas administrativas:',
    options: [
      { id: 'A', text: 'multa e retenção do veículo' },
      { id: 'B', text: 'advertência por escrito e remoção do veículo' },
      { id: 'C', text: 'retenção do veículo e recolhimento de Carteira Nacional de Habilitação' },
      { id: 'D', text: 'realização de teste de dosagem de alcoolemia e frequência obrigatória em curso de reciclagem' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 81,
    text: 'Uma das circunstâncias que agravam as penalidades dos crimes de trânsito é dirigir',
    options: [
      { id: 'A', text: 'sem estar habilitado' },
      { id: 'B', text: 'com a Carteira Nacional de Habilitação vencida' },
      { id: 'C', text: 'com apenas umas das mãos ao volante' },
      { id: 'D', text: 'sem que o veículo esteja devidamente licenciado' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 82,
    text: 'É direito de todo condutor, quando multado, interpor recurso pela infração, que será julgado:',
    options: [
      { id: 'A', text: 'pelas Polícias Militares Estaduais e pela Polícia Rodoviária Federal' },
      { id: 'B', text: 'pelo SENATRAN' },
      { id: 'C', text: 'pelo CETRAN' },
      { id: 'D', text: 'pela JARI' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 83,
    text: 'A sinalização de manobras com a seta é opcional ou obrigatória?',
    options: [
      { id: 'A', text: 'Obrigatória apenas nos casos de ultrapassagens.' },
      { id: 'B', text: 'É obrigatória e deve ser usada com pelo menos 3 segundos de antecedência.' },
      { id: 'C', text: 'Obrigatória apenas nos casos de conversões.' },
      { id: 'D', text: 'Obrigatória apenas nos casos de mudanças de faixas.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 84,
    text: 'São equipamentos obrigatórios exigidos para veículos automotores, exceto...:',
    options: [
      { id: 'A', text: 'triângulo, estepe, macaco e limpador do parabrisas.' },
      { id: 'B', text: 'estepe, triângulo, macaco e extintor de incêndio.' },
      { id: 'C', text: 'farol, luzes de seta, luz de posição, farol de ré.' },
      { id: 'D', text: 'estepe, triângulo, macaco, chave de roda, limpador do vidro traseiro.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 85,
    text: 'Violar a suspensão ou a proibição de se obter a PPD ou a CNH imposta com fundamento no CTB é um crime de trânsito que prevê:',
    options: [
      { id: 'A', text: 'Multa mais 7 pontos na CNH multiplicados por 60.' },
      { id: 'B', text: 'Suspensão do direito de dirigir por mais 12 meses.' },
      { id: 'C', text: 'Pena de 6 meses a 1 ano de detenção.' },
      { id: 'D', text: 'Penalidade de remoção do veículo por 6 meses.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 86,
    text: 'No que se refere aos cursos especializados para condutores de transporte escolar, transporte coletivo de passageiros, transporte de produtos perigosos, transporte de cargas indivisíveis, mototaxistas e motofretistas, podemos dizer que é verdade, exceto:',
    options: [
      { id: 'A', text: 'A carga horária a ser cumprida para todos esses cursos é de 50h.' },
      { id: 'B', text: 'A idade mínima exigida para frequentar esses cursos é de 21 anos.' },
      { id: 'C', text: 'Para frequentar esses cursos, o candidato não pode estar com o direito de dirigir suspenso ou cassado.' },
      { id: 'D', text: 'Para participar desses cursos, o candidato não pode estar sob algum impedimento judicial de exercer seus direitos.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 87,
    text: 'Conduzir veículos automotores transportando pessoas, animais ou volumes à sua esquerda ou entre braços e pernas...:',
    options: [
      { id: 'A', text: 'é uma Infração grave, com multa (10X) e suspensão da PPD.' },
      { id: 'B', text: 'não é uma Infração de trânsito mas sim crime de trânsito.' },
      { id: 'C', text: 'é uma Infração gravíssima, com multa e advertência por escrito.' },
      { id: 'D', text: 'é uma Infração média.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 88,
    text: 'Assinale a única alternativa que apresenta uma informação correta.',
    options: [
      { id: 'A', text: 'O serviço do SAMU deve sempre ser acionado em casos de sinistros de trânsito com risco de explosões e/ou vítimas presas às ferragens.' },
      { id: 'B', text: 'Verificar respiração, pulsação e sangramento são atitudes não urgentes no atendimento à vítimas de sinistros de trânsito.' },
      { id: 'C', text: 'Informar local do acidente, estado geral e número de vítimas, não são tão importantes assim para o acionamento de um socorro.' },
      { id: 'D', text: 'Pés e mãos frias, são sintomas de hemorragia interna.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 89,
    text: 'Água, ar, ventoinha, reservatório de expansão e termômetro, são componentes integrantes do sistema ........... responsável pelo ........:',
    options: [
      { id: 'A', text: 'de alimentação; funcionamento do motor.' },
      { id: 'B', text: 'de arrefecimento; controle de temperatura do motor.' },
      { id: 'C', text: 'de frenagem; resfriamento do veículo.' },
      { id: 'D', text: 'de ignição; resfriamento do motor.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 90,
    text: 'O registrador instantâneo e inalterável de velocidade e tempo (tacógrafo) é equipamento obrigatório para os seguintes veículos, exceto para:',
    options: [
      { id: 'A', text: 'Todos os veículos de transporte de passageiros com mais de 10 lugares.' },
      { id: 'B', text: 'Veículos de duas ou três rodas com ou sem carro lateral.' },
      { id: 'C', text: 'Veículos de transporte e de condução de escolares.' },
      { id: 'D', text: 'Veículos de carga com PBT superior a 4536 kg.' }
    ],
    correctAnswerId: 'B'
  },
  {
    id: 91,
    text: 'Transitar com veículo pela contramão nas vias de sentido único é uma infração...:',
    options: [
      { id: 'A', text: 'gravíssima com multa.' },
      { id: 'B', text: 'grave com multa X 5.' },
      { id: 'C', text: 'média com multa X 10.' },
      { id: 'D', text: 'Leve com multa X 3.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 92,
    text: 'João conduzia um ônibus numa rodovia federal de pista simples a 147 km/h. Ele ultrapassou o limite de velocidade o suficiente para ter seu direito de dirigir suspenso?',
    options: [
      { id: 'A', text: 'Sim, pois ao ultrapassar em mais de 50% a velocidade máxima permitida, está prevista a penalidade de suspensão do direito de dirigir.' },
      { id: 'B', text: 'Sim, pois ultrapassar a velocidade máxima em qualquer rodovia, é infração gravíssima.' },
      { id: 'C', text: 'Não, pois não se aplica suspensão de CNH em nenhuma infração por excesso de velocidade.' },
      { id: 'D', text: 'Não, pois isso não se aplica a ônibus.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 93,
    text: 'É um exemplo de infração de trânsito para à qual não se registra pontos ao prontuário de um infrator:',
    options: [
      { id: 'A', text: 'Conduzir veículo automotor sem utilizar cinto de segurança.' },
      { id: 'B', text: 'Conduzir veículo automotor com licenciamento “vencido”.' },
      { id: 'C', text: 'Conduzir com coisas entre braços e pernas.' },
      { id: 'D', text: 'Conduzir um veículo com placas em desacordo com as especificações do CONTRAN.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 94,
    text: 'Ao conduzir em uma rodovia de sua cidade, Fábio foi flagrado realizando ultrapassagem de outro veículo pelo acostamento. Como nesta situação Fábio realiza 02 ações proibidas pelo CTB, a de transitar pelo acostamento e a de ultrapassar pelo acostamento, é de se supor que:',
    options: [
      { id: 'A', text: 'Fábio será autuado apenas 01 vez pois as condutas infracionais são concorrentes.' },
      { id: 'B', text: 'Fábio receberá 02 autuações e 02 multas.' },
      { id: 'C', text: 'Fábio receberá 01 autuação e 02 multas.' },
      { id: 'D', text: 'Fábio receberá 02 autuações e 01 multa.' }
    ],
    correctAnswerId: 'A'
  },
  {
    id: 95,
    text: 'Contada em tempo, qual deve ser a distância recomendada a ser mantida de um veículo que circula à sua frente?',
    options: [
      { id: 'A', text: '10 minutos.' },
      { id: 'B', text: '0,5 segundo.' },
      { id: 'C', text: 'Distância de segmento.' },
      { id: 'D', text: '2 segundos.' }
    ],
    correctAnswerId: 'D'
  },
  {
    id: 96,
    text: 'O condutor habilitado na categoria B que, posteriormente, habilitar-se na categoria A, receberá:',
    options: [
      { id: 'A', text: 'Dois registros no RENACH.' },
      { id: 'B', text: 'Um único registro no RENA' },
      { id: 'C', text: 'Um único registro no RENACH.' },
      { id: 'D', text: 'Dois registros no RENACOM.' }
    ],
    correctAnswerId: 'C'
  },
  {
    id: 97,
    text: 'As marcas separadoras de faixas de trânsito, em linha interrompida, indicam:',
    options: [
      { id: 'A', text: 'Proibido parar e estacionar no acostamento.' },
      { id: 'B', text: 'Existência de via de mão dupla' },
      { id: 'C', text: 'Proibição de ultrapassagem.' },
      { id: 'D', text: 'Permissão de ultrapassagem.' }
    ],
    correctAnswerId: 'D'
  }
];
