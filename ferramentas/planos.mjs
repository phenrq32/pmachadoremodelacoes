// Planos de manutenção (senhorios, empresas, hotéis, condomínios): conteúdo da página manutencao.html
// Todas as regras do contrato estão aqui, num só sítio, para serem fáceis de rever e alterar.
// Não há preços na página: cada cliente recebe uma proposta escrita depois da visita de diagnóstico.

/* Enquanto for false, a página mostra os planos como "em breve" e não aceita pedidos de proposta. */
export const DISPONIVEL = false;

/* Números das regras (mudar aqui atualiza o texto da página inteira) */
export const REGRAS = {
  carenciaDias: 30,
  fidelizacaoMeses: 6,
  avisoCancelamentoDias: 15,
  avisoAtualizacaoDias: 30,
  pagamentoAteDia: 8,
  suspensaoAtrasoDias: 15,
  horario: "dias úteis, das 9h às 18h"
};

export const PLANOS = [
  {
    id: "prime",
    nome: "Prime",
    para: "Senhorios com 1 ou 2 casas, escritórios e lojas",
    resumo: "Prevenção regular das instalações de água e eletricidade, para evitar avarias antes de acontecerem.",
    visitas: "1 visita preventiva por trimestre",
    resposta: "Avarias: deslocação até 7 dias úteis",
    inclui: [
      "Verificação da canalização: fugas, torneiras, autoclismos, sifões e esgotos",
      "Verificação da eletricidade: quadro, disjuntores, diferenciais, tomadas e iluminação",
      "Pequenas reparações dentro das horas mensais do plano",
      "Relatório escrito depois de cada visita",
      "Pedidos de avaria do inquilino ou do responsável do espaço atendidos diretamente",
      "Desconto na mão de obra de obras e reparações fora do plano"
    ]
  },
  {
    id: "elite",
    nome: "Elite",
    para: "Senhorios com várias casas, alojamento local, restaurantes e clínicas",
    resumo: "Para quem tem vários imóveis ou espaços com muito uso, onde a imagem e o funcionamento não podem falhar.",
    visitas: "1 visita preventiva por mês",
    resposta: "Avarias: deslocação até 5 dias úteis",
    destaque: true,
    inclui: [
      "Tudo o que inclui o plano Prime",
      "Retoques de pintura interior em paredes, tetos e portas",
      "Reparação de pladur, juntas, silicones e pequenas zonas de pavimento",
      "Mais horas mensais incluídas do que no Prime",
      "Relatório mensal com fotografias",
      "Vistoria com fotografias à entrada e à saída de cada inquilino",
      "Preparação da casa entre inquilinos com o desconto do plano",
      "Desconto maior na mão de obra de obras fora do plano"
    ]
  },
  {
    id: "signature",
    nome: "Signature",
    para: "Hotéis, condomínios, gestores de imóveis e empresas com vários espaços",
    resumo: "Manutenção completa, com um técnico responsável fixo e um plano anual para o edifício.",
    visitas: "Visitas quinzenais ou calendário à medida",
    resposta: "Avarias: deslocação até 3 dias úteis",
    inclui: [
      "Tudo o que inclui o plano Elite",
      "Zonas comuns, quartos, corredores e espaços técnicos",
      "Inspeção de fachadas e pintura exterior pontual",
      "Técnico responsável fixo, que conhece o edifício",
      "Plano anual de manutenção, com prioridades e custos previstos",
      "Prioridade no agendamento de obras e o maior desconto"
    ]
  }
];

export const PASSOS = [
  ["Pedido de proposta", "Diz-nos o tipo de imóvel ou de espaço, a localidade e a dimensão. Respondemos no próprio dia útil."],
  ["Visita de diagnóstico gratuita", "Vamos ao local, verificamos as instalações e registamos em relatório, com fotografias, o estado em que tudo está."],
  ["Proposta escrita", "Recebe o plano recomendado, a mensalidade, as horas incluídas, os tempos de resposta e a lista do que não está incluído."],
  ["Contrato e início", "Assinamos o contrato, marcamos o calendário de visitas e começa o período de carência."],
  ["Visitas e relatórios", "Fazemos as visitas combinadas, resolvemos o que for preciso e enviamos relatório de tudo o que foi feito."]
];

const R = REGRAS;
/* Condições: perguntas e respostas mostradas na página. Resumo do contrato, que prevalece. */
export const CONDICOES = [
  ["Problemas que já existem antes do contrato",
    "Antes de assinar, fazemos uma visita de diagnóstico gratuita e entregamos um relatório com fotografias do estado das instalações. Os problemas encontrados nessa visita não entram no plano: são orçamentados à parte e o cliente decide se os quer corrigir. Assim, o cliente sabe exatamente de onde parte e nós sabemos o que estamos a assumir."],
  ["Período de carência",
    `Os primeiros ${R.carenciaDias} dias depois do início do contrato são de carência. Nesse período, as visitas preventivas e a assistência a avarias já funcionam, mas as reparações só passam a estar incluídas nas horas do plano depois dos ${R.carenciaDias} dias. As reparações feitas durante a carência são orçamentadas com o desconto do plano. A carência só se aplica uma vez, no início do contrato.`],
  ["Duração e renovação",
    `O contrato tem a duração de ${R.fidelizacaoMeses} meses e renova-se automaticamente por períodos iguais. Quem não quiser renovar só tem de avisar por escrito com ${R.avisoCancelamentoDias} dias de antecedência do fim do período.`],
  ["Cancelar antes do fim do contrato",
    `O cliente pode cancelar a qualquer momento, com aviso por escrito de ${R.avisoCancelamentoDias} dias. Não há multa fixa: fazemos um acerto justo. Somamos o valor dos trabalhos feitos ao abrigo do plano, ao preço normal, e subtraímos as mensalidades já pagas. Se o cliente recebeu mais do que pagou, paga a diferença. Se pagou mais do que recebeu, não paga nada além das mensalidades já vencidas. Se formos nós a terminar o contrato, avisamos com a mesma antecedência e devolvemos a parte das mensalidades pagas que corresponda a serviço não prestado.`],
  ["Horas de mão de obra incluídas",
    "Cada plano inclui um número de horas de mão de obra por mês, definido na proposta. As horas não usadas não passam para o mês seguinte, porque a mensalidade paga também a disponibilidade da equipa. Quando um trabalho precisa de mais horas, informamos antes de começar e só avançamos com aprovação do cliente. As horas a mais são cobradas com o desconto do plano."],
  ["Material",
    "O material não está incluído na mensalidade. É faturado à parte, com a fatura do fornecedor disponível para consulta. Compras acima do valor combinado na proposta só são feitas com aprovação prévia do cliente."],
  ["O que não está incluído",
    "Obras novas e remodelações (que têm orçamento próprio com o desconto do plano). Substituição de equipamentos, como esquentadores, termoacumuladores e eletrodomésticos. Instalações de gás, elevadores, ar condicionado e outros equipamentos com contrato ou garantia de terceiros. Danos causados por mau uso, vandalismo, inundações, incêndios ou outras catástrofes. Trabalhos que exijam projeto, licença ou certificação de outra entidade."],
  ["Avarias e urgências",
    `Consideramos urgência uma fuga de água ativa, um esgoto entupido ou uma falha elétrica que impeça o funcionamento do espaço. Em todos os planos, nas urgências deslocamo-nos ao local no próprio dia útil; um pedido feito na última hora do horário de assistência pode ser atendido no início do dia útil seguinte. O tempo de resposta conta a partir do pedido por telefone ou WhatsApp, em ${R.horario}, e é o tempo até chegarmos ao local, não até o problema estar resolvido. Fora deste horário, a assistência depende de disponibilidade e tem um acréscimo definido na proposta.`],
  ["Pagamento",
    `A mensalidade é paga adiantada, até ao dia ${R.pagamentoAteDia} de cada mês, por transferência bancária, com fatura. Com um atraso superior a ${R.suspensaoAtrasoDias} dias, o plano fica suspenso até o pagamento ser regularizado, e o contrato mantém-se.`],
  ["Preço e atualizações",
    `A mensalidade não muda durante os ${R.fidelizacaoMeses} meses do contrato. Na renovação pode ser atualizada, com aviso por escrito de ${R.avisoAtualizacaoDias} dias, e o cliente pode decidir não renovar.`],
  ["Mudar de plano",
    "Pode subir de plano a qualquer momento, com efeito a partir do mês seguinte e sem nova carência. Descer de plano é possível na renovação do contrato."],
  ["Casas arrendadas e inquilinos",
    `Nas casas arrendadas, o cliente é o senhorio: é a ele que faturamos e é ele que aprova os custos. O inquilino pode contactar-nos diretamente para pedir uma reparação. Avançamos sem perguntar ao senhorio quando o trabalho cabe nas horas do plano. Quando é preciso material ou horas a mais, só avançamos depois de o senhorio aprovar, exceto numa urgência que cause danos ao imóvel, como uma fuga de água ativa, em que fazemos só o necessário para travar o dano e avisamos logo. Os estragos causados pelo inquilino não estão incluídos no plano: orçamentamos a reparação ao senhorio e entregamos o relatório com fotografias, que o senhorio pode usar junto do inquilino. A divisão de custos entre senhorio e inquilino é decidida entre eles e pelo contrato de arrendamento, não por nós.`],
  ["Acesso aos espaços",
    "O cliente garante o acesso aos espaços nas datas combinadas, incluindo, nas casas arrendadas, o acordo do inquilino. Se não for possível entrar, remarcamos a visita uma vez. Uma segunda falta seguida de acesso conta como visita feita."],
  ["Garantia das reparações",
    "Se uma reparação feita por nós voltar a falhar pelo mesmo motivo, voltamos e corrigimos sem custo de mão de obra."],
  ["Registo de tudo o que é feito",
    "Cada visita e cada reparação ficam registadas em relatório, com data, trabalho feito, horas e material. O cliente sabe sempre o que recebeu pela mensalidade."]
];

export const TIPOS = ["Senhorio com uma casa arrendada", "Senhorio com várias casas arrendadas", "Gestão de imóveis ou imobiliária", "Alojamento local", "Hotel", "Condomínio", "Restaurante ou café", "Escritório", "Loja", "Clínica ou consultório", "Ginásio", "Outro"];
