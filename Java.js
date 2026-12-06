// Cada pergunta tem "respostas": lista de formas aceites (o jogador escreve a resposta)

const categorias = [
{
    nome: "Mundo",
    perguntas: [
        { pergunta: "Qual é a capital da Austrália?", respostas: ["Camberra", "Canberra"] },
        { pergunta: "Qual é o maior oceano do mundo?", respostas: ["Pacífico", "Oceano Pacífico"] },
        { pergunta: "Quantos continentes existem (modelo mais usado)?", respostas: ["7", "sete"] },
        { pergunta: "Qual é o maior país do mundo em área?", respostas: ["Rússia"] },
        { pergunta: "Qual é a capital de Angola?", respostas: ["Luanda"] },
        { pergunta: "Em que ano Angola proclamou a independência?", respostas: ["1975"] },
        { pergunta: "Qual é o menor país do mundo?", respostas: ["Vaticano", "Cidade do Vaticano"] },
        { pergunta: "Qual é a montanha mais alta do mundo?", respostas: ["Evereste", "Everest", "Monte Evereste"] },
        { pergunta: "Qual é a capital do Japão?", respostas: ["Tóquio", "Tokyo"] },
        { pergunta: "Em que continente fica o deserto do Saara?", respostas: ["África"] },
        { pergunta: "Quem pintou a Mona Lisa?", respostas: ["Leonardo da Vinci", "Da Vinci", "Leonardo"] },
        { pergunta: "Qual é o planeta mais próximo do Sol?", respostas: ["Mercúrio"] },
        { pergunta: "Qual é a moeda do Japão?", respostas: ["Iene", "Yen"] },
        { pergunta: "Qual é a capital do Brasil?", respostas: ["Brasília"] },
        { pergunta: "Quantos países fazem parte da CPLP?", respostas: ["9", "nove"] },
        { pergunta: "Qual é o maior rio inteiramente em território angolano?", respostas: ["Cuanza", "Kwanza"] },
        { pergunta: "Em que ano começou a Segunda Guerra Mundial?", respostas: ["1939"] },
        { pergunta: "Quantos países tem o continente africano?", respostas: ["54", "cinquenta e quatro"] },
        { pergunta: "Qual é o ponto mais alto de Angola?", respostas: ["Morro do Moco", "Moco"] },
        { pergunta: "Qual é a língua mais falada como língua materna no mundo?", respostas: ["Mandarim", "Chinês"] },
        { pergunta: "Qual é o maior animal terrestre do mundo?", respostas: ["Elefante", "Elefante africano"] },
        { pergunta: "Qual é o maior deserto quente do mundo?", respostas: ["Saara", "Deserto do Saara"] },
        { pergunta: "Qual é a capital da Suíça?", respostas: ["Berna"] },
        { pergunta: "Qual é o país conhecido como Terra do Sol Nascente?", respostas: ["Japão"] },
        { pergunta: "Qual é o maior lago de água doce do mundo em volume?", respostas: ["Lago Baikal"] },
        { pergunta: "Qual é o rio mais longo da Europa?", respostas: ["Volga"] },
        { pergunta: "Em que país fica Machu Picchu?", respostas: ["Peru"] },
        { pergunta: "Qual é a capital da Coreia do Sul?", respostas: ["Seul"] },
        { pergunta: "Qual é o país com maior população do mundo?", respostas: ["Índia"] },
        { pergunta: "Qual é a capital da Nova Zelândia?", respostas: ["Wellington"] },
        { pergunta: "Em que continente fica o Nepal?", respostas: ["Ásia"] },
        { pergunta: "Qual é o país conhecido como Terra dos Mil Lagos?", respostas: ["Finlândia"] },
        { pergunta: "Qual é a capital da Turquia?", respostas: ["Ancara"] },
        { pergunta: "Qual é o maior arquipélago do mundo?", respostas: ["Indonésia"] },
        { pergunta: "Em que país se encontra a Torre de Pisa?", respostas: ["Itália"] },
        { pergunta: "Qual é o oceano mais pequeno do mundo?", respostas: ["Ártico", "Oceano Ártico"] },
        { pergunta: "Qual é a capital da Noruega?", respostas: ["Oslo"] },
        { pergunta: "Qual é o país cuja capital é Rabat?", respostas: ["Marrocos"] },
        { pergunta: "Qual é a capital da Argentina?", respostas: ["Buenos Aires"] },
        { pergunta: "Qual é a maior ilha do mundo?", respostas: ["Gronelândia", "Groenlândia"] },
        { pergunta: "Em que país fica a cidade de Petra?", respostas: ["Jordânia"] },
        { pergunta: "Qual é o país africano cuja capital é Kigali?", respostas: ["Ruanda"] },
        { pergunta: "Qual é a capital da Etiópia?", respostas: ["Adis Abeba", "Addis Ababa"] },
        { pergunta: "Qual é o deserto mais frio do mundo?", respostas: ["Antártida"] },
        { pergunta: "Qual é o país conhecido como país dos cangurus?", respostas: ["Austrália"] },
        { pergunta: "Em que país fica o Monte Fuji?", respostas: ["Japão"] },
        { pergunta: "Qual é a capital do Egito?", respostas: ["Cairo"] },
        { pergunta: "Qual é a capital da Islândia?", respostas: ["Reiquiavique", "Reykjavik"] },
        { pergunta: "Qual é o estreito que separa a Europa da África?", respostas: ["Estreito de Gibraltar"] },
        { pergunta: "Qual é o maior país da América do Sul em área?", respostas: ["Brasil"] },
        { pergunta: "Qual é a capital da Tailândia?", respostas: ["Banguecoque", "Bangkok"] },
        { pergunta: "Qual é o país africano cuja capital é Maputo?", respostas: ["Moçambique"] },
        { pergunta: "Qual é a capital do Quénia?", respostas: ["Nairobi"] },
        { pergunta: "Qual é o ponto mais profundo dos oceanos?", respostas: ["Fossa das Marianas"] },
        { pergunta: "Qual é a capital do Chile?", respostas: ["Santiago"] },
        { pergunta: "Em que país nasceu Nelson Mandela?", respostas: ["África do Sul"] },
        { pergunta: "Qual é a capital da Grécia?", respostas: ["Atenas"] },
        { pergunta: "Qual é a capital da Arábia Saudita?", respostas: ["Riade", "Riyadh"] },
        { pergunta: "Qual é o maior país da África Ocidental em área?", respostas: ["Níger"] },
        { pergunta: "Qual é a capital da Tanzânia?", respostas: ["Dodoma"] },
        { pergunta: "Qual é o país africano cuja capital é Banjul?", respostas: ["Gâmbia"] },
        { pergunta: "Em que país se encontra o Taj Mahal?", respostas: ["Índia"] },
        { pergunta: "Qual é a capital de Cuba?", respostas: ["Havana"] },
        { pergunta: "Qual é o maior país da Península Arábica?", respostas: ["Arábia Saudita"] },
        { pergunta: "Qual é a capital da Colômbia?", respostas: ["Bogotá"] },
        { pergunta: "Qual é a capital do Vietname?", respostas: ["Hanói", "Hanoi"] },
        { pergunta: "Qual é o país africano conhecido como a Pérola de África?", respostas: ["Uganda"] },
        { pergunta: "Qual é a capital do Senegal?", respostas: ["Dacar", "Dakar"] },
        { pergunta: "Em que país fica a cidade de Dubrovnik?", respostas: ["Croácia"] },
        { pergunta: "Qual é a capital da Irlanda?", respostas: ["Dublin"] },
        { pergunta: "Qual é o país que tem a cidade de Istambul?", respostas: ["Turquia"] },
        { pergunta: "Qual é a capital do Paquistão?", respostas: ["Islamabad"] },
        { pergunta: "Qual é o maior vulcão ativo da Europa?", respostas: ["Etna"] },
        { pergunta: "Qual é a capital da Hungria?", respostas: ["Budapeste"] },
        { pergunta: "Em que país fica a região da Transilvânia?", respostas: ["Roménia"] },
        { pergunta: "Qual é a capital do Peru?", respostas: ["Lima"] },
        { pergunta: "Qual é o país africano cuja capital é Lomé?", respostas: ["Togo"] },
        { pergunta: "Qual é a capital da República Democrática do Congo?", respostas: ["Kinshasa"] },
        { pergunta: "Qual é o país africano cuja capital é Conacri?", respostas: ["Guiné"] },
        { pergunta: "Qual é a capital da Zâmbia?", respostas: ["Lusaca", "Lusaka"] },
        { pergunta: "Qual é a capital do Zimbabué?", respostas: ["Harare"] },
        { pergunta: "Qual é a capital da Namíbia?", respostas: ["Windhoek"] },
        { pergunta: "Qual é o país africano cuja capital é Gaborone?", respostas: ["Botsuana"] },
        { pergunta: "Qual é a capital de Cabo Verde?", respostas: ["Praia", "Cidade da Praia"] },
        { pergunta: "Qual é a capital da Guiné-Bissau?", respostas: ["Bissau"] },
        { pergunta: "Qual é a capital de São Tomé e Príncipe?", respostas: ["São Tomé"] },
        { pergunta: "Qual é a capital das Filipinas?", respostas: ["Manila"] },
        { pergunta: "Qual é a capital do Bangladesh?", respostas: ["Daca", "Dhaka"] },
        { pergunta: "Qual é a capital do Irão?", respostas: ["Teerão", "Tehran"] },
        { pergunta: "Qual é a capital do Iraque?", respostas: ["Bagdade", "Baghdad"] },
        { pergunta: "Qual é a capital do Cazaquistão?", respostas: ["Astana"] },
        { pergunta: "Qual é a capital da Mongólia?", respostas: ["Ulã Bator", "Ulaanbaatar"] },
        { pergunta: "Qual é o maior planeta do Sistema Solar?", respostas: ["Júpiter"] },
        { pergunta: "Qual é o planeta conhecido como planeta vermelho?", respostas: ["Marte"] },
        { pergunta: "Qual é o nome da galáxia onde se encontra o Sistema Solar?", respostas: ["Via Láctea"] },
        { pergunta: "Qual é o elemento químico representado pelo símbolo Au?", respostas: ["Ouro"] },
        { pergunta: "Qual é o elemento químico representado pelo símbolo Fe?", respostas: ["Ferro"] },
        { pergunta: "Qual é o gás mais abundante na atmosfera terrestre?", respostas: ["Nitrogénio", "Azoto"] },
        { pergunta: "Qual é a velocidade aproximada da luz no vazio em km/s?", respostas: ["300000", "300 mil"] },
        { pergunta: "Quem foi o primeiro homem a pisar a Lua?", respostas: ["Neil Armstrong", "Armstrong"] }
    ]
},

{
    nome: "Futebol",
    perguntas: [
        { pergunta: "Quem ganhou o Mundial de 2022?", respostas: ["Argentina"] },
        { pergunta: "Qual jogador tem mais Bolas de Ouro?", respostas: ["Messi", "Lionel Messi"] },
        { pergunta: "Quem venceu o Mundial de 2002?", respostas: ["Brasil"] },
        { pergunta: "Quantos jogadores de cada equipa estão em campo (incluindo o guarda-redes)?", respostas: ["11", "onze"] },
        { pergunta: "Que país da América do Norte, além dos EUA e do Canadá, co-organizou o Mundial de 2026?", respostas: ["México"] },
        { pergunta: "Em que clube Cristiano Ronaldo começou a carreira profissional?", respostas: ["Sporting", "Sporting CP"] },
        { pergunta: "Qual clube tem mais títulos da Liga dos Campeões?", respostas: ["Real Madrid"] },
        { pergunta: "Quem venceu o Mundial de 2014?", respostas: ["Alemanha"] },
        { pergunta: "Qual seleção tem mais títulos mundiais?", respostas: ["Brasil"] },
        { pergunta: "Em que clube Messi fez a sua formação?", respostas: ["Barcelona", "FC Barcelona"] },
        { pergunta: "Quem venceu o Mundial de 2018?", respostas: ["França"] },
        { pergunta: "Em que ano Angola participou pela primeira vez num Mundial?", respostas: ["2006"] },
        { pergunta: "Qual é o apelido da seleção de Angola?", respostas: ["Palancas Negras"] },
        { pergunta: "Que cartão significa expulsão?", respostas: ["Vermelho", "Cartão vermelho"] },
        { pergunta: "Quanto tempo dura um jogo normal de futebol (sem prolongamento)?", respostas: ["90 minutos", "90"] },
        { pergunta: "Quem venceu o Euro 2016?", respostas: ["Portugal"] },
        { pergunta: "Quantos Mundiais Pelé venceu?", respostas: ["3", "três"] },
        { pergunta: "Em que clube Neymar começou a carreira?", respostas: ["Santos"] },
        { pergunta: "Para que clube Mbappé se transferiu em 2024?", respostas: ["Real Madrid"] },
        { pergunta: "Contra que seleção Maradona marcou o golo da Mão de Deus em 1986?", respostas: ["Inglaterra"] },
        { pergunta: "Em que ano foi realizado o primeiro Mundial de Futebol?", respostas: ["1930"] },
        { pergunta: "Qual país organizou o primeiro Mundial?", respostas: ["Uruguai"] },
        { pergunta: "Quem venceu o primeiro Mundial de Futebol?", respostas: ["Uruguai"] },
        { pergunta: "Qual jogador é conhecido como Rei do Futebol?", respostas: ["Pelé"] },
        { pergunta: "Qual é o nome completo de Cristiano Ronaldo?", respostas: ["Cristiano Ronaldo dos Santos Aveiro"] },
        { pergunta: "Em que clube Diego Maradona ganhou grande destaque na Europa?", respostas: ["Napoli", "Nápoles"] },
        { pergunta: "Qual foi o primeiro clube europeu de Ronaldinho Gaúcho?", respostas: ["Paris Saint-Germain", "PSG"] },
        { pergunta: "Em que país nasceu Lionel Messi?", respostas: ["Argentina"] },
        { pergunta: "Em que país nasceu Kylian Mbappé?", respostas: ["França"] },
        { pergunta: "Em que país nasceu Erling Haaland?", respostas: ["Inglaterra"] },
        { pergunta: "Qual seleção venceu o Mundial de 1998?", respostas: ["França"] },
        { pergunta: "Qual seleção venceu o Mundial de 2006?", respostas: ["Itália"] },
        { pergunta: "Qual seleção venceu o Mundial de 1994?", respostas: ["Brasil"] },
        { pergunta: "Qual seleção venceu o Mundial de 1990?", respostas: ["Alemanha"] },
        { pergunta: "Qual seleção venceu o Mundial de 1986?", respostas: ["Argentina"] },
        { pergunta: "Qual seleção venceu o Mundial de 1982?", respostas: ["Itália"] },
        { pergunta: "Qual seleção venceu o Mundial de 1978?", respostas: ["Argentina"] },
        { pergunta: "Qual seleção venceu o Mundial de 1974?", respostas: ["Alemanha"] },
        { pergunta: "Qual seleção venceu o Mundial de 1970?", respostas: ["Brasil"] },
        { pergunta: "Qual seleção venceu o Mundial de 1966?", respostas: ["Inglaterra"] },
        { pergunta: "Qual seleção venceu o Mundial de 1962?", respostas: ["Brasil"] },
        { pergunta: "Qual seleção venceu o Mundial de 1958?", respostas: ["Brasil"] },
        { pergunta: "Qual seleção venceu o Mundial de 1954?", respostas: ["Alemanha"] },
        { pergunta: "Qual seleção venceu o Mundial de 1950?", respostas: ["Uruguai"] },
        { pergunta: "Qual clube é conhecido como os Red Devils?", respostas: ["Manchester United"] },
        { pergunta: "Qual clube é conhecido como os Merengues?", respostas: ["Real Madrid"] },
        { pergunta: "Qual clube é conhecido como os Blaugrana?", respostas: ["Barcelona"] },
        { pergunta: "Qual clube italiano é conhecido como A Velha Senhora?", respostas: ["Juventus"] },
        { pergunta: "Qual é o estádio do Manchester United?", respostas: ["Old Trafford"] },
        { pergunta: "Qual é o estádio do Real Madrid?", respostas: ["Santiago Bernabéu", "Bernabéu"] },
        { pergunta: "Qual é o estádio do Barcelona?", respostas: ["Camp Nou"] },
        { pergunta: "Qual é o estádio do Bayern de Munique?", respostas: ["Allianz Arena"] },
        { pergunta: "Qual é o estádio do Liverpool?", respostas: ["Anfield"] },
        { pergunta: "Qual é o nome do clássico entre Real Madrid e Barcelona?", respostas: ["El Clásico", "El Classico"] },
        { pergunta: "Como é conhecido o clássico entre Liverpool e Manchester United?", respostas: ["North West Derby"] },
        { pergunta: "Qual é o nome do dérbi entre Arsenal e Tottenham?", respostas: ["North London Derby"] },
        { pergunta: "Qual é o principal rival do Inter de Milão?", respostas: ["AC Milan", "Milan"] },
        { pergunta: "Qual é o nome do prémio individual mais famoso do futebol mundial?", respostas: ["Bola de Ouro"] },
        { pergunta: "Quem ganhou a Bola de Ouro de 2005?", respostas: ["Ronaldinho"] },
        { pergunta: "Quem ganhou a Bola de Ouro de 2007?", respostas: ["Kaká", "Kaka"] },
        { pergunta: "Quem ganhou a Bola de Ouro de 2018?", respostas: ["Luka Modric", "Modric"] },
        { pergunta: "Quem ganhou a Bola de Ouro de 2022?", respostas: ["Karim Benzema", "Benzema"] },
        { pergunta: "Quem ganhou a Bola de Ouro de 2023?", respostas: ["Lionel Messi", "Messi"] },
        { pergunta: "Quem ganhou a Bola de Ouro de 2024?", respostas: ["Rodri", "Rodrigo Hernández"] },
        { pergunta: "Quantos árbitros assistentes existem normalmente num jogo?", respostas: ["2", "dois"] },
        { pergunta: "Quantos minutos dura cada parte de um jogo normal?", respostas: ["45", "45 minutos"] },
        { pergunta: "Qual é a distância da marca de grande penalidade até à baliza?", respostas: ["11 metros", "11"] },
        { pergunta: "Qual é a largura de uma baliza de futebol?", respostas: ["7,32 metros", "7.32 metros", "7,32"] },
        { pergunta: "Qual é a altura de uma baliza de futebol?", respostas: ["2,44 metros", "2.44 metros", "2,44"] },
        { pergunta: "Como se chama o jogador responsável por organizar o ataque?", respostas: ["Médio ofensivo"] },
        { pergunta: "Que posição ocupa normalmente o jogador que atua no centro da defesa?", respostas: ["Defesa central"] },
        { pergunta: "Como se chama o golo marcado diretamente de um pontapé de canto?", respostas: ["Golo olímpico"] },
        { pergunta: "O que significa hat-trick no futebol?", respostas: ["Três golos do mesmo jogador"] },
        { pergunta: "O que é um duplo toque numa grande penalidade?", respostas: ["Tocar duas vezes na bola antes de outro jogador a tocar"] },
        { pergunta: "Que tecnologia ajuda a verificar decisões de arbitragem?", respostas: ["VAR"] },
        { pergunta: "O que significa VAR?", respostas: ["Video Assistant Referee"] },
        { pergunta: "Qual é a confederação que organiza o futebol europeu?", respostas: ["UEFA"] },
        { pergunta: "Qual é a confederação que organiza o futebol africano?", respostas: ["CAF"] },
        { pergunta: "Qual é a confederação que organiza o futebol sul-americano?", respostas: ["CONMEBOL"] },
        { pergunta: "Qual é o nome do organismo que governa o futebol mundial?", respostas: ["FIFA"] },
        { pergunta: "Em que país fica a sede da FIFA?", respostas: ["Suíça"] },
        { pergunta: "Em que ano foi fundada a FIFA?", respostas: ["1904"] },
        { pergunta: "Qual país venceu o primeiro Campeonato Africano das Nações?", respostas: ["Egito"] },
        { pergunta: "Qual seleção africana venceu o CAN de 2019?", respostas: ["Argélia"] },
        { pergunta: "Qual seleção venceu o CAN de 2021?", respostas: ["Senegal"] },
        { pergunta: "Qual seleção venceu o CAN de 2023?", respostas: ["Costa do Marfim"] },
        { pergunta: "Quantas vezes Angola participou no Mundial de Futebol até 2022?", respostas: ["1", "uma vez"] },
        { pergunta: "Qual foi o primeiro adversário de Angola no Mundial de 2006?", respostas: ["Portugal"] },
        { pergunta: "Qual foi o resultado do jogo Angola-México no Mundial de 2006?", respostas: ["0-0", "0 a 0"] },
        { pergunta: "Quem marcou o primeiro golo de Angola num Mundial?", respostas: ["Flávio Amado", "Flávio"] },
        { pergunta: "Em que ano Cristiano Ronaldo chegou ao Manchester United pela primeira vez?", respostas: ["2003"] },
        { pergunta: "Em que ano Cristiano Ronaldo regressou ao Manchester United?", respostas: ["2021"] },
        { pergunta: "Quantos golos marcou Lionel Messi no Mundial de 2022?", respostas: ["7", "sete"] },
        { pergunta: "Qual seleção eliminou Portugal no Mundial de 2006?", respostas: ["França"] },
        { pergunta: "Qual país venceu o Euro 2004?", respostas: ["Grécia"] },
        { pergunta: "Qual país venceu o Euro 2020?", respostas: ["Itália"] },
        { pergunta: "Qual país venceu o Euro 2024?", respostas: ["Espanha"] },
        { pergunta: "Qual país venceu a Copa América de 2021?", respostas: ["Argentina"] },
        { pergunta: "Qual país venceu a Copa América de 2024?", respostas: ["Argentina"] },
        { pergunta: "Qual jogador ficou conhecido pelo apelido Fenómeno?", respostas: ["Ronaldo Nazário", "Ronaldo"] }
    ]
},

{
    nome: "Animais",
    perguntas: [
        { pergunta: "Qual é o maior animal do mundo?", respostas: ["Baleia-azul", "Baleia azul"] },
        { pergunta: "Qual é o animal terrestre mais rápido do mundo?", respostas: ["Chita", "Guepardo"] },
        { pergunta: "Qual é o maior animal terrestre?", respostas: ["Elefante africano", "Elefante"] },
        { pergunta: "Qual é o animal conhecido como rei da selva?", respostas: ["Leão"] },
        { pergunta: "Qual é o animal que tem uma tromba?", respostas: ["Elefante"] },
        { pergunta: "Qual é o animal que muda de cor para se camuflar?", respostas: ["Camaleão"] },
        { pergunta: "Qual é o animal que tem oito braços?", respostas: ["Polvo"] },
        { pergunta: "Qual é o animal conhecido por ter uma memória excelente?", respostas: ["Elefante"] },
        { pergunta: "Qual é o maior felino do mundo?", respostas: ["Tigre"] },
        { pergunta: "Qual é o animal que produz mel?", respostas: ["Abelha"] },
        { pergunta: "Qual é o animal que é conhecido por construir barragens?", respostas: ["Castor"] },
        { pergunta: "Qual é o animal que tem uma bolsa para transportar as crias?", respostas: ["Canguru"] },
        { pergunta: "Qual é a ave que não consegue voar e vive principalmente na Antártida?", respostas: ["Pinguim"] },
        { pergunta: "Qual é o animal que é conhecido por dormir de cabeça para baixo?", respostas: ["Morcego"] },
        { pergunta: "Qual é o animal terrestre mais alto do mundo?", respostas: ["Girafa"] },
        { pergunta: "Qual é o animal que tem o pescoço mais comprido?", respostas: ["Girafa"] },
        { pergunta: "Qual é o animal que se alimenta principalmente de bambu?", respostas: ["Panda"] },
        { pergunta: "Qual é o maior primata do mundo?", respostas: ["Gorila"] },
        { pergunta: "Qual é o animal conhecido por ter uma carapaça?", respostas: ["Tartaruga"] },
        { pergunta: "Qual é o animal que consegue regenerar partes do seu corpo?", respostas: ["Axolote"] },
        { pergunta: "Qual é o animal que tem riscas pretas e brancas?", respostas: ["Zebra"] },
        { pergunta: "Qual é o animal que é conhecido por ter espinhos no corpo?", respostas: ["Porco-espinho"] },
        { pergunta: "Qual é o animal que vive no deserto e armazena gordura na corcova?", respostas: ["Camelo", "Dromedário"] },
        { pergunta: "Qual é o maior réptil do mundo?", respostas: ["Crocodilo-de-água-salgada", "Crocodilo"] },
        { pergunta: "Qual é o animal que consegue voar para trás?", respostas: ["Beija-flor"] },
        { pergunta: "Qual é a ave mais rápida em voo?", respostas: ["Falcão-peregrino"] },
        { pergunta: "Qual é o animal que tem uma língua muito comprida para apanhar formigas?", respostas: ["Tamanduá"] },
        { pergunta: "Qual é o animal conhecido por ter uma juba?", respostas: ["Leão"] },
        { pergunta: "Qual é o animal que é considerado o melhor amigo do homem?", respostas: ["Cão", "Cachorro"] },
        { pergunta: "Qual é o animal doméstico que mia?", respostas: ["Gato"] },
        { pergunta: "Qual é o animal que produz lã?", respostas: ["Ovelha"] },
        { pergunta: "Qual é o animal que fornece leite e tem quatro estômagos?", respostas: ["Vaca"] },
        { pergunta: "Qual é o animal doméstico que põe ovos?", respostas: ["Galinha"] },
        { pergunta: "Qual é o animal que é conhecido por andar muito devagar?", respostas: ["Bicho-preguiça", "Preguiça"] },
        { pergunta: "Qual é o animal que tem uma cauda muito comprida e salta de árvore em árvore?", respostas: ["Macaco"] },
        { pergunta: "Qual é o animal que vive na água e respira através de guelras?", respostas: ["Peixe"] },
        { pergunta: "Qual é o maior peixe do mundo?", respostas: ["Tubarão-baleia"] },
        { pergunta: "Qual é o peixe conhecido por ser um grande predador dos oceanos?", respostas: ["Tubarão-branco"] },
        { pergunta: "Qual é o animal marinho que tem tentáculos e pode produzir tinta?", respostas: ["Polvo"] },
        { pergunta: "Qual é o animal marinho conhecido por ter cinco braços?", respostas: ["Estrela-do-mar"] },
        { pergunta: "Qual é o mamífero marinho conhecido por ser muito inteligente?", respostas: ["Golfinho"] },
        { pergunta: "Qual é o animal marinho que usa ecolocalização para encontrar alimento?", respostas: ["Golfinho", "Morcego"] },
        { pergunta: "Qual é o maior mamífero terrestre da América do Sul?", respostas: ["Anta"] },
        { pergunta: "Qual é o animal que consegue viver tanto na água como em terra?", respostas: ["Sapo", "Rã"] },
        { pergunta: "Qual é o animal que começa a vida como girino?", respostas: ["Sapo", "Rã"] },
        { pergunta: "Qual é o grupo de animais que tem a pele húmida e vive geralmente perto da água?", respostas: ["Anfíbios"] },
        { pergunta: "Qual é o grupo de animais que possui escamas e respira por pulmões?", respostas: ["Répteis"] },
        { pergunta: "Qual é o grupo de animais que alimenta as crias com leite?", respostas: ["Mamíferos"] },
        { pergunta: "Qual é o grupo de animais que possui penas?", respostas: ["Aves"] },
        { pergunta: "Qual é o grupo de animais que não possui coluna vertebral?", respostas: ["Invertebrados"] },
        { pergunta: "Qual é o animal que tem sangue azul e vive no oceano?", respostas: ["Polvo", "Lula"] },
        { pergunta: "Qual é o animal que pode sobreviver durante muito tempo sem beber água?", respostas: ["Camelo"] },
        { pergunta: "Qual é o animal que utiliza a ecolocalização para voar no escuro?", respostas: ["Morcego"] },
        { pergunta: "Qual é o animal que tem uma língua azulada e vive na Austrália?", respostas: ["Lagarto-de-língua-azul"] },
        { pergunta: "Qual é a ave que consegue imitar a voz humana?", respostas: ["Papagaio"] },
        { pergunta: "Qual é a maior ave do mundo?", respostas: ["Avestruz"] },
        { pergunta: "Qual é a ave que é símbolo da paz?", respostas: ["Pomba"] },
        { pergunta: "Qual é a ave conhecida por ser um símbolo de sabedoria?", respostas: ["Coruja"] },
        { pergunta: "Qual é a ave que não voa e consegue correr muito rapidamente?", respostas: ["Avestruz"] },
        { pergunta: "Qual é o animal que tem uma língua comprida e pegajosa para apanhar insetos?", respostas: ["Camaleão"] },
        { pergunta: "Qual é o animal que é conhecido por fingir estar morto como defesa?", respostas: ["Gambá", "Opossum"] },
        { pergunta: "Qual é o animal que tem uma armadura natural no corpo?", respostas: ["Tatu"] },
        { pergunta: "Qual é o animal que tem uma cauda que funciona como reserva de gordura?", respostas: ["Lagartixa-leopardo"] },
        { pergunta: "Qual é o animal que tem os maiores chifres entre os bovinos selvagens?", respostas: ["Búfalo-africano"] },
        { pergunta: "Qual é o animal que é conhecido por viver em grandes manadas na savana africana?", respostas: ["Gnu"] },
        { pergunta: "Qual é o animal que caça em grupo e é conhecido por uivar?", respostas: ["Lobo"] },
        { pergunta: "Qual é o animal que é parente selvagem do cão?", respostas: ["Lobo"] },
        { pergunta: "Qual é o maior canídeo selvagem da América do Sul?", respostas: ["Lobo-guará"] },
        { pergunta: "Qual é o animal que possui uma máscara preta ao redor dos olhos e uma cauda anelada?", respostas: ["Guaxinim"] },
        { pergunta: "Qual é o animal conhecido por roubar alimentos e viver em florestas?", respostas: ["Macaco"] },
        { pergunta: "Qual é o animal que consegue saltar grandes distâncias usando as patas traseiras?", respostas: ["Canguru"] },
        { pergunta: "Qual é o animal que possui uma língua comprida e se alimenta de néctar?", respostas: ["Beija-flor"] },
        { pergunta: "Qual é o inseto que passa por uma transformação chamada metamorfose?", respostas: ["Borboleta"] },
        { pergunta: "Qual é o inseto que começa a vida como lagarta?", respostas: ["Borboleta"] },
        { pergunta: "Qual é o inseto que produz seda?", respostas: ["Bicho-da-seda"] },
        { pergunta: "Qual é o inseto conhecido por viver em colónias organizadas?", respostas: ["Formiga"] },
        { pergunta: "Qual é o inseto que ilumina a noite?", respostas: ["Vaga-lume", "Pirilampo"] },
        { pergunta: "Qual é o inseto que transmite a malária?", respostas: ["Mosquito Anopheles", "Anopheles"] },
        { pergunta: "Qual é o inseto que possui asas coloridas e passa pela fase de crisálida?", respostas: ["Borboleta"] },
        { pergunta: "Qual é o animal que consegue andar sobre a água devido à tensão superficial?", respostas: ["Inseto-sapateiro"] },
        { pergunta: "Qual é o animal que tem oito patas e produz teias?", respostas: ["Aranha"] },
        { pergunta: "Qual é o animal que pertence ao grupo dos aracnídeos e tem uma cauda com ferrão?", respostas: ["Escorpião"] },
        { pergunta: "Qual é o animal que se alimenta de sangue e pode ser encontrado em rios?", respostas: ["Sanguessuga"] },
        { pergunta: "Qual é o animal que possui um corpo dividido em segmentos e vive no solo?", respostas: ["Minhoca"] },
        { pergunta: "Qual é o animal que é conhecido por transportar a sua casa nas costas?", respostas: ["Caracol"] },
        { pergunta: "Qual é o animal que tem uma concha e se desloca lentamente?", respostas: ["Caracol"] },
        { pergunta: "Qual é o animal que se alimenta de cadáveres e ajuda a limpar a natureza?", respostas: ["Abutre"] },
        { pergunta: "Qual é a ave que tem uma cabeça quase sem penas e se alimenta de animais mortos?", respostas: ["Abutre"] },
        { pergunta: "Qual é o animal que tem uma cauda em forma de leque e exibe penas coloridas?", respostas: ["Pavão"] },
        { pergunta: "Qual é o animal que é conhecido por mudar de pele durante o crescimento?", respostas: ["Cobra", "Serpente"] },
        { pergunta: "Qual é a cobra mais comprida do mundo?", respostas: ["Píton-reticulada"] },
        { pergunta: "Qual é a cobra mais pesada do mundo?", respostas: ["Sucuri-verde", "Anaconda-verde"] },
        { pergunta: "Qual é o animal que usa veneno para capturar as suas presas?", respostas: ["Cobra"] },
        { pergunta: "Qual é o animal que tem o nariz em forma de tromba e vive na floresta?", respostas: ["Anta"] },
        { pergunta: "Qual é o animal que é conhecido por ter uma grande crina e viver em África?", respostas: ["Leão"] },
        { pergunta: "Qual é o animal que possui manchas no corpo e é excelente a subir árvores?", respostas: ["Leopardo"] },
        { pergunta: "Qual é o maior felino das Américas?", respostas: ["Onça-pintada", "Jaguar"] },
        { pergunta: "Qual é o animal que tem manchas e é conhecido pela sua velocidade?", respostas: ["Chita", "Guepardo"] },
        { pergunta: "Qual é o animal que vive nas regiões geladas do Ártico e tem pelo branco?", respostas: ["Urso-polar"] },
        { pergunta: "Qual é o maior animal da família dos ursos?", respostas: ["Urso-polar"] },
        { pergunta: "Qual é o animal que hiberna durante o inverno?", respostas: ["Urso"] },
        { pergunta: "Qual é o animal que é conhecido por ter uma audição muito desenvolvida?", respostas: ["Morcego"] },
        { pergunta: "Qual é o animal que possui uma língua comprida e se alimenta principalmente de formigas e térmitas?", respostas: ["Tamanduá"] },
        { pergunta: "Qual é o animal que é considerado um dos símbolos da Austrália?", respostas: ["Canguru"] }
    ]
},

{
    nome: "Tecnologia",
    perguntas: [
        { pergunta: "O que significa HTML?", respostas: ["HyperText Markup Language", "Hypertext Markup Language"] },
        { pergunta: "O que significa CSS?", respostas: ["Cascading Style Sheets"] },
        { pergunta: "Quem criou o Linux?", respostas: ["Linus Torvalds", "Linus"] },
        { pergunta: "Quem fundou a Microsoft?", respostas: ["Bill Gates", "Gates"] },
        { pergunta: "O que significa a sigla CPU?", respostas: ["Unidade Central de Processamento", "Central Processing Unit"] },
        { pergunta: "Qual é a linguagem de programação principal dos navegadores?", respostas: ["JavaScript", "JS"] },
        { pergunta: "Que empresa desenvolve o Android?", respostas: ["Google"] },
        { pergunta: "Quem inventou a World Wide Web?", respostas: ["Tim Berners-Lee", "Berners-Lee"] },
        { pergunta: "Qual cofundador da Apple apresentou o primeiro iPhone?", respostas: ["Steve Jobs", "Jobs"] },
        { pergunta: "Que tipo de memória do computador perde os dados quando é desligado?", respostas: ["RAM"] },
        { pergunta: "Quais são os dois dígitos do sistema binário?", respostas: ["0 e 1", "0 1", "0, 1", "zero e um"] },
        { pergunta: "Quantos bits tem um byte?", respostas: ["8", "oito"] },
        { pergunta: "Qual é a extensão típica de uma página web?", respostas: [".html", "html"] },
        { pergunta: "Que empresa criou o ChatGPT?", respostas: ["OpenAI"] },
        { pergunta: "Quem criou a linguagem Python?", respostas: ["Guido van Rossum", "Guido"] },
        { pergunta: "O que significa URL?", respostas: ["Uniform Resource Locator"] },
        { pergunta: "O Flask é uma framework de que linguagem?", respostas: ["Python"] },
        { pergunta: "Em que ano foi lançado o primeiro iPhone?", respostas: ["2007"] },
        { pergunta: "Qual empresa criou o Claude?", respostas: ["Anthropic"] },
        { pergunta: "Qual é o nome do sistema de controlo de versões criado por Linus Torvalds em 2005?", respostas: ["Git"] },
        { pergunta: "O que significa a sigla HTTP?", respostas: ["Hypertext Transfer Protocol"] },
        { pergunta: "O que significa HTTPS?", respostas: ["Hypertext Transfer Protocol Secure"] },
        { pergunta: "O que significa API?", respostas: ["Application Programming Interface"] },
        { pergunta: "O que significa SQL?", respostas: ["Structured Query Language"] },
        { pergunta: "O que significa IDE?", respostas: ["Integrated Development Environment"] },
        { pergunta: "O que significa GUI?", respostas: ["Graphical User Interface"] },
        { pergunta: "O que significa DNS?", respostas: ["Domain Name System"] },
        { pergunta: "O que significa IP?", respostas: ["Internet Protocol"] },
        { pergunta: "O que significa LAN?", respostas: ["Local Area Network"] },
        { pergunta: "O que significa WAN?", respostas: ["Wide Area Network"] },
        { pergunta: "O que significa GPU?", respostas: ["Graphics Processing Unit"] },
        { pergunta: "O que significa SSD?", respostas: ["Solid State Drive"] },
        { pergunta: "O que significa HDD?", respostas: ["Hard Disk Drive"] },
        { pergunta: "O que significa BIOS?", respostas: ["Basic Input Output System"] },
        { pergunta: "O que significa PDF?", respostas: ["Portable Document Format"] },
        { pergunta: "O que significa USB?", respostas: ["Universal Serial Bus"] },
        { pergunta: "O que significa JSON?", respostas: ["JavaScript Object Notation"] },
        { pergunta: "O que significa XML?", respostas: ["Extensible Markup Language"] },
        { pergunta: "O que significa DOM em JavaScript?", respostas: ["Document Object Model"] },
        { pergunta: "O que significa SEO?", respostas: ["Search Engine Optimization"] },
        { pergunta: "Qual é a principal função do protocolo TCP?", respostas: ["Garantir a transmissão fiável de dados"] },
        { pergunta: "Qual é a função do protocolo DNS?", respostas: ["Traduzir nomes de domínio em endereços IP"] },
        { pergunta: "Qual é a porta padrão do protocolo HTTP?", respostas: ["80"] },
        { pergunta: "Qual é a porta padrão do protocolo HTTPS?", respostas: ["443"] },
        { pergunta: "Qual é a porta padrão do protocolo FTP?", respostas: ["21"] },
        { pergunta: "Qual é a porta padrão do SSH?", respostas: ["22"] },
        { pergunta: "Qual é a diferença principal entre HTTP e HTTPS?", respostas: ["HTTPS utiliza criptografia", "HTTPS usa criptografia"] },
        { pergunta: "O que é um endereço IP?", respostas: ["Endereço que identifica um dispositivo numa rede"] },
        { pergunta: "O que é um domínio na internet?", respostas: ["Nome utilizado para identificar um site"] },
        { pergunta: "O que é alojamento web?", respostas: ["Hospedagem de sites", "Hosting"] },
        { pergunta: "Qual é a função de um servidor web?", respostas: ["Entregar conteúdos e serviços aos clientes"] },
        { pergunta: "O que é um banco de dados?", respostas: ["Sistema organizado de armazenamento de dados"] },
        { pergunta: "Qual é a linguagem mais utilizada para consultar bases de dados relacionais?", respostas: ["SQL"] },
        { pergunta: "Qual é a função da chave primária numa tabela?", respostas: ["Identificar unicamente cada registo"] },
        { pergunta: "O que é uma chave estrangeira?", respostas: ["Campo que referencia a chave de outra tabela"] },
        { pergunta: "Qual é a função do comando SELECT em SQL?", respostas: ["Consultar dados"] },
        { pergunta: "Qual é a função do comando INSERT em SQL?", respostas: ["Inserir dados"] },
        { pergunta: "Qual é a função do comando UPDATE em SQL?", respostas: ["Atualizar dados"] },
        { pergunta: "Qual é a função do comando DELETE em SQL?", respostas: ["Eliminar dados"] },
        { pergunta: "O que é uma variável em programação?", respostas: ["Espaço identificado para armazenar um valor"] },
        { pergunta: "O que é uma função em programação?", respostas: ["Bloco de código reutilizável"] },
        { pergunta: "O que é um algoritmo?", respostas: ["Conjunto de passos para resolver um problema"] },
        { pergunta: "O que é um loop?", respostas: ["Estrutura que repete instruções"] },
        { pergunta: "O que é uma condição numa linguagem de programação?", respostas: ["Instrução que permite tomar decisões"] },
        { pergunta: "Qual é a diferença entre let e const em JavaScript?", respostas: ["let permite reatribuição e const não"] },
        { pergunta: "O que significa NaN em JavaScript?", respostas: ["Not a Number"] },
        { pergunta: "Qual é o resultado de typeof [] em JavaScript?", respostas: ["object"] },
        { pergunta: "Qual é o método JavaScript utilizado para transformar uma string em minúsculas?", respostas: ["toLowerCase()"] },
        { pergunta: "Qual é o método JavaScript utilizado para remover espaços das extremidades de uma string?", respostas: ["trim()"] },
        { pergunta: "Qual é o método utilizado para adicionar elementos ao final de um array?", respostas: ["push()"] },
        { pergunta: "Qual é o método utilizado para remover o último elemento de um array?", respostas: ["pop()"] },
        { pergunta: "Qual é o método utilizado para encontrar um elemento num array?", respostas: ["find()"] },
        { pergunta: "Qual é o método utilizado para verificar se um array contém determinado elemento?", respostas: ["includes()"] },
        { pergunta: "Qual é o método utilizado para transformar cada elemento de um array?", respostas: ["map()"] },
        { pergunta: "Qual é o método utilizado para filtrar elementos de um array?", respostas: ["filter()"] },
        { pergunta: "Qual é o método utilizado para reduzir um array a um único valor?", respostas: ["reduce()"] },
        { pergunta: "Qual é o operador JavaScript utilizado para comparar valor e tipo?", respostas: ["==="] },
        { pergunta: "Qual é o operador lógico que representa E em JavaScript?", respostas: ["&&"] },
        { pergunta: "Qual é o operador lógico que representa OU em JavaScript?", respostas: ["||"] },
        { pergunta: "Qual é o operador lógico que representa negação?", respostas: ["!"] },
        { pergunta: "O que é uma arrow function?", respostas: ["Função escrita com a sintaxe =>"] },
        { pergunta: "O que é um objeto em JavaScript?", respostas: ["Estrutura que armazena propriedades e valores"] },
        { pergunta: "O que é JSON?", respostas: ["Formato de intercâmbio de dados"] },
        { pergunta: "Qual é a função do método JSON.stringify()?", respostas: ["Converter um valor JavaScript em texto JSON"] },
        { pergunta: "Qual é a função do método JSON.parse()?", respostas: ["Converter texto JSON em valor JavaScript"] },
        { pergunta: "O que é o localStorage?", respostas: ["Armazenamento persistente no navegador"] },
        { pergunta: "Qual é a diferença entre localStorage e sessionStorage?", respostas: ["localStorage persiste e sessionStorage dura durante a sessão"] },
        { pergunta: "Qual é a função do método addEventListener()?", respostas: ["Adicionar um ouvinte de eventos"] },
        { pergunta: "Qual é a função de document.getElementById()?", respostas: ["Selecionar um elemento pelo seu ID"] },
        { pergunta: "Qual é a função de document.querySelector()?", respostas: ["Selecionar o primeiro elemento que corresponde a um seletor CSS"] },
        { pergunta: "Qual é a função de innerHTML?", respostas: ["Ler ou alterar o HTML interno de um elemento"] },
        { pergunta: "Qual é a função de textContent?", respostas: ["Ler ou alterar o texto de um elemento"] },
        { pergunta: "O que é Node.js?", respostas: ["Ambiente de execução de JavaScript fora do navegador"] },
        { pergunta: "Qual é o gestor de pacotes padrão do Node.js?", respostas: ["npm"] },
        { pergunta: "Qual é o ficheiro normalmente utilizado para definir dependências de um projeto Node.js?", respostas: ["package.json"] },
        { pergunta: "O que é o Git?", respostas: ["Sistema de controlo de versões"] },
        { pergunta: "Qual é o comando Git utilizado para guardar alterações no histórico?", respostas: ["git commit"] },
        { pergunta: "Qual é o comando Git utilizado para enviar alterações para um repositório remoto?", respostas: ["git push"] },
        { pergunta: "Qual é o comando Git utilizado para obter alterações de um repositório remoto?", respostas: ["git pull"] },
        { pergunta: "O que é GitHub?", respostas: ["Plataforma de alojamento e colaboração de repositórios Git"] },
        { pergunta: "Qual é a principal função de um sistema operativo?", respostas: ["Gerir os recursos do computador"] },
        { pergunta: "O que é computação em nuvem?", respostas: ["Utilização de recursos informáticos através da internet"] },
        { pergunta: "O que é inteligência artificial?", respostas: ["Tecnologia que permite a sistemas realizar tarefas associadas à inteligência humana"] },
        { pergunta: "O que é machine learning?", respostas: ["Área da IA em que sistemas aprendem a partir de dados"] }
    ]
}
];


// ---------- Ligação ao HTML ----------
const selectCategoria = document.getElementById("categorias");
const textoPergunta   = document.getElementById("questao");
const campo           = document.getElementById("campo");
const botao           = document.getElementById("botao");
const feedback        = document.getElementById("feedback");
const pontosEl        = document.getElementById("pontos")
                     || document.querySelector("#ponto p:nth-of-type(2)");

// valor do <select> -> nome da categoria nos dados + ícone
const mapa = {
  mundo:      { nome: "Mundo",           icone: "fa" },
  futebol:    { nome: "Futebol",         icone: "fe" },
  filmes:     { nome: "Animais",         icone: "fi" },
  tecnologia: { nome: "Tecnologia",      icone: "fo" }
};

// ---------- Estado do jogo ----------
let lista = [];         // perguntas da categoria, misturadas
let indice = 0;         // pergunta atual
let pontos = 0;
let respondida = false; // false = à espera de resposta, true = à espera de "Próxima"

// ---------- Funções auxiliares ----------
function embaralhar(arr) {
  const copia = [...arr];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Ignora maiúsculas, acentos, pontuação e espaços a mais
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function atualizarPontos() {
  if (pontosEl) pontosEl.textContent = pontos;

  // acende as barras proporcionalmente ao número de acertos
  const barras = document.querySelectorAll("#ponto .fa-chart-simple");
  const total = lista.length || 1;
  const acesas = Math.round((pontos / total) * barras.length);
  barras.forEach((b, i) => b.classList.toggle("acesa", i < acesas));
}

function mostrarFeedback(texto, classe) {
  if (!feedback) return;
  feedback.textContent = texto;
  feedback.className = classe || "";
}

function destacarIcone(valor) {
  document.querySelectorAll("#cate i").forEach(i => i.classList.remove("ativo"));
  if (mapa[valor]) {
    const el = document.getElementById(mapa[valor].icone);
    if (el) el.classList.add("ativo");
  }
}

// ---------- Escolher categoria (chamada pelo onchange do select) ----------
function escolherCategoria() {
  let valor = selectCategoria.value;
  if (!valor) valor = "mundo";          // sem escolha = Mundo
  selectCategoria.value = valor;

  if (typeof categorias === "undefined") {
    textoPergunta.textContent =
      "Erro: o ficheiro das perguntas não foi carregado. Confirma o <script src> no HTML.";
    return;
  }

  const categoria = categorias.find(c => c.nome === mapa[valor].nome);
  lista = embaralhar(categoria.perguntas);
  indice = 0;
  pontos = 0;
  atualizarPontos();
  destacarIcone(valor);
  mostrarPergunta();
}

// ---------- Mostrar a pergunta atual ----------
function mostrarPergunta() {
  respondida = false;
  textoPergunta.textContent =
    `(${indice + 1}/${lista.length}) ${lista[indice].pergunta}`;
  campo.value = "";
  campo.disabled = false;
  botao.disabled = false;
  botao.textContent = "Responder";
  mostrarFeedback("");
  campo.focus();
}

// ---------- Botão: primeiro verifica, depois avança ----------
function proximo() {
  if (lista.length === 0) return;

  if (!respondida) {
    verificarResposta();
  } else {
    indice++;
    if (indice < lista.length) mostrarPergunta();
    else fimDoQuiz();
  }
}

function verificarResposta() {
  const dada = normalizar(campo.value);
  if (dada === "") {
    mostrarFeedback("Escreve uma resposta primeiro!", "errado");
    return;
  }

  const aceites = lista[indice].respostas.map(normalizar);

  if (aceites.includes(dada)) {
    pontos++;
    atualizarPontos();
    mostrarFeedback("✅ Correto!", "certo");
  } else {
    mostrarFeedback(`❌ Errado! Resposta: ${lista[indice].respostas[0]}`, "errado");
  }

  respondida = true;
  botao.textContent = indice === lista.length - 1 ? "Ver resultado" : "Próxima pergunta";
  botao.focus();   // o Enter seguinte avança para a próxima pergunta
}

function fimDoQuiz() {
  textoPergunta.textContent = `Fim! Acertaste ${pontos} de ${lista.length} perguntas 🏆`;
  mostrarFeedback("Escolhe uma categoria para jogar de novo.");
  campo.value = "";
  campo.disabled = true;
  botao.disabled = true;
}

// ---------- Eventos ----------
botao.addEventListener("click", proximo);
campo.addEventListener("keydown", e => {
  if (e.key === "Enter") proximo();
});

// Começa logo com a categoria Mundo
escolherCategoria();