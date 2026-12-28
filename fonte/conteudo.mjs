// Textos do site. Edite aqui e rode: node fonte/construir.mjs
export const EQUIPE = ['Dra. Márcia', 'Dr. Alexandre', 'Dr. Fabiano'];

export const SERVICOS = [
  { id: 'consultas', nome: 'Consultas', curto: 'O veterinário ouve a história, examina com calma e explica o plano. É por ordem de chegada.',
    longo: 'É por onde quase tudo começa: um check-up, um sintoma que apareceu do nada ou o acompanhamento de uma condição que já existe.',
    itens: ['Exame físico completo, do focinho à barriga.', 'Explicação clara do que ele tem, do que será feito e por quê.', 'Exames no mesmo dia, quando necessário.', 'Retorno com a mesma equipe.'],
    botao: 'Perguntar sobre consulta', zap: 'Olá! Quero saber sobre consulta.' },
  { id: 'vacinas', nome: 'Vacinas', curto: 'Calendário montado conforme a idade e a rotina do pet, com os reforços anotados na carteira.',
    longo: 'Quem passeia na rua ou frequenta pet shop tem necessidades diferentes de quem vive só dentro de casa. O calendário é montado na consulta.',
    itens: ['Avaliação antes da dose: só se vacina pet saudável.', 'Filhotes acompanhados dose a dose.', 'Datas dos reforços anotadas na carteira.', 'Confirme pelo WhatsApp se a vacina está disponível antes de vir.'],
    botao: 'Ver se a vacina está disponível', zap: 'Olá! Quero saber se uma vacina está disponível.' },
  { id: 'exames', nome: 'Exames laboratoriais', curto: 'A coleta é feita aqui, e quem explica o resultado é o veterinário que conhece o caso.',
    longo: 'O que o exame clínico levanta, o laboratório ajuda a confirmar. A coleta é feita no hospital, com o mínimo de estresse.',
    itens: ['Exames de rotina e pré-cirúrgicos.', 'Investigação de sintomas específicos.', 'Resultado explicado junto com a conduta.', 'Alguns pedem jejum: a equipe avisa ao solicitar.'],
    botao: 'Perguntar sobre exames', zap: 'Olá! Quero saber sobre exames laboratoriais.' },
  { id: 'ultrassom', nome: 'Ultrassom e imagem', curto: 'Ajuda a investigar dor na barriga, vômito que não passa, alterações urinárias e gestação.',
    longo: 'Para enxergar o que a mão e o estetoscópio não alcançam: dor abdominal, vômito persistente, alterações urinárias, suspeita de gestação.',
    itens: ['Indolor, e com o pet acordado na maioria dos casos.', 'Feito no mesmo lugar da consulta.', 'Preparo orientado antes do dia do exame.'],
    botao: 'Perguntar sobre ultrassom', zap: 'Olá! Quero saber sobre ultrassom.' },
  { id: 'cirurgias', nome: 'Cirurgias', curto: 'Avaliação antes, anestesista durante todo o procedimento e orientação clara para a volta para casa.',
    longo: 'Toda cirurgia começa antes da sala: avaliação, exames quando indicados e orientação para você preparar o pet em casa.',
    itens: ['Risco anestésico avaliado antes de marcar a data.', 'Anestesista do início ao fim.', 'Medicação, curativo e alimentação explicados na saída.', 'Retorno para tirar os pontos e ver a cicatrização.'],
    botao: 'Falar sobre cirurgia', zap: 'Olá! Quero falar sobre uma cirurgia.' },
  { id: 'castracao', nome: 'Castração', curto: 'Para cães e gatos, machos e fêmeas. A idade certa é definida na consulta que vem antes.',
    longo: 'É um dos procedimentos mais procurados, e continua sendo uma cirurgia, tratada com a seriedade de uma.',
    itens: ['Consulta prévia e exames, quando indicados.', 'O mesmo cuidado anestésico das outras cirurgias.', 'Você decide sabendo o que muda na saúde e no comportamento.', 'Acompanhamento até a retirada dos pontos.'],
    botao: 'Falar sobre castração', zap: 'Olá! Quero saber sobre castração.' },
];

export const FASES = [
  { nome: 'Filhote', foto: 'filhote', titulo: 'Os primeiros meses definem muita coisa.', texto: 'É hora de completar as vacinas, controlar vermes e tirar todas as dúvidas de primeira viagem.', itens: ['Vacinas acompanhadas dose a dose.', 'Vermifugação e controle de parasitas.', 'Alimentação, socialização e quando castrar.'] },
  { nome: 'Adulto', foto: 'adulto', titulo: 'A fase em que é fácil relaxar.', texto: 'E, por isso mesmo, a que mais pede rotina em dia.', itens: ['Check-up periódico e reforço das vacinas.', 'Atenção a peso, dentes, pele e comportamento.', 'Castração e cirurgias eletivas com preparo.'] },
  { nome: 'Idoso', foto: 'idoso', titulo: 'Não é só ficar mais devagar.', texto: 'Rim, coração, articulações e visão pedem acompanhamento de perto. Mudança pequena em casa vale ser contada.', itens: ['Consultas e exames mais frequentes.', 'Olho na sede, no apetite, no sono e na disposição.', 'Controle da dor crônica e qualidade de vida.'] },
];

// Copiadas do perfil do hospital no Google. Não editar o texto.
export const AVALIACOES = [
  { nome: 'Norma Gomes', texto: 'Conheço os profissionais do Hospital dos Animais há mais de 20 anos. Trabalham com muito amor e carinho, e por isso os resultados são sempre maravilhosos.' },
  { nome: 'Tony', texto: 'Atendimento excepcional. Desde a recepção até os cuidados veterinários, toda a equipe demonstrou profissionalismo, carinho e dedicação com meus pets.' },
  { nome: 'Eliane Carvalho', texto: 'Dr. Fabiano maravilhoso! Todos da equipe são muito bons, o anestesista, total confiabilidade. Super recomendo!' },
];

const p = (...t) => t.map((x) => `<p>${x}</p>`).join('');
export const DUVIDAS = [
  { nome: 'A visita', itens: [
    ['Preciso agendar?', p('Não. O atendimento é por ordem de chegada, dentro do horário. Alguns serviços podem ser combinados antes, pelo <a href="/contato#agendar">formulário</a> ou pelo WhatsApp.')],
    ['Qual é o horário?', p('Segunda a sábado, das 9h às 20h. Domingo, das 9h às 14h. Feriados podem ter escala reduzida: confirme no WhatsApp antes de vir.')],
    ['Vocês atendem emergência?', p('Sim, dentro do horário de funcionamento. Avise no WhatsApp (21) 96404-7262 que é urgente e venha.', 'Fora do horário o hospital está fechado. Você pode mandar mensagem, e respondemos sempre que possível. Se for grave, não espere a resposta: procure um plantão veterinário 24 horas.')],
    ['Tem muita espera?', p('Depende do movimento e da gravidade dos casos: urgência passa na frente da rotina. Para saber como está agora, pergunte no WhatsApp.')],
    ['O que levo na primeira consulta?', p('Carteira de vacinação, exames anteriores e a lista de remédios em uso. Se for um sintoma, anote quando começou e o que mudou.', 'Cães na guia. Gatos sempre em caixa de transporte fechada.')],
  ] },
  { nome: 'Exames e procedimentos', itens: [
    ['Quais animais vocês atendem?', p('Cães e gatos, de todas as raças, portes e idades. Se for outra espécie, pergunte no WhatsApp antes de vir.')],
    ['Precisa de exame antes da cirurgia?', p('Na maior parte dos casos, sim. O veterinário indica quais conforme a idade, o porte e a saúde do pet, para avaliar o risco da anestesia. Dá para fazer aqui mesmo.')],
    ['Com que idade posso castrar?', p('Varia com a espécie, o porte e a saúde do animal. Por isso a castração começa por uma consulta.')],
    ['Meu pet precisa de jejum para exames?', p('Alguns exames pedem, outros não. A equipe explica o preparo ao solicitar, e você pode confirmar pelo WhatsApp.')],
    ['Quanto custa a consulta?', p('A recepção informa os valores atualizados pelo WhatsApp (21) 96404-7262 ou pelo telefone (21) 4106-2887.')],
  ] },
  { nome: 'Local e contato', itens: [
    ['Onde fica?', p('Rua Barão de Mesquita, 408, Tijuca, Rio de Janeiro. O mapa e a rota estão na página de <a href="/contato">contato</a>.')],
    ['Vocês atendem em casa?', p('O atendimento acontece no hospital, onde está a estrutura de exames e cirurgia. Se for difícil trazer o pet, fale com a gente pelo WhatsApp.')],
  ] },
];
