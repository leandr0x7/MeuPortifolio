/*
 * Modelos prontos do /criar-orcamento (hoje: advocacia).
 * Texto formal, sem emoji, dentro do Estatuto da Advocacia e do Provimento 205/2021 da OAB.
 * [escritório] e [áreas principais] ficam marcados para trocar pelos dados reais: o link
 * só é gerado depois de trocar. Nunca inventar áreas, formação ou número da OAB.
 */

export const AVISTA = { nome: 'Pagamento à vista', tipo: '%', valor: 10 }

// texto que ainda precisa ser trocado pelo dado real do cliente
export const PENDENTE = /\[(nome|escrit[óo]rio|[áa]reas[^\]]*)\]/gi

/* "Dra. Fabianna" → feminino; "Dr. João" → masculino; sem título → forma neutra "o(a)". */
function tratamento(cliente = '') {
  const nome = cliente.trim()
  if (/^dra\.?\s/i.test(nome)) return { nome, g: (m, f) => f }
  if (/^dr\.?\s/i.test(nome)) return { nome, g: (m) => m }
  return { nome: `Dr(a). ${nome || '[nome]'}`, g: (m, f, n) => n }
}

const dominio = (dono) =>
  `O registro do domínio e a contratação da hospedagem ficam por conta do contratante, com o domínio registrado ${dono}. Caso o contratante prefira deixar essa parte sob minha responsabilidade (contratação, configuração e manutenção), esses serviços serão cobrados à parte, fora do valor desta proposta.`

export function modelosAdvocacia(cliente) {
  const { nome, g } = tratamento(cliente)
  const senhor = g('o senhor', 'a senhora', 'o(a) senhor(a)')
  const adv = g('advogado', 'advogada', 'advogado(a)')
  return {
    pagina: {
      nome: 'Página institucional jurídica',
      prazo: '5 dias úteis',
      indicada: g('Advogado que atua sozinho', 'Advogada que atua sozinha', 'Advogado(a) que atua sozinho(a)') + ' e quer uma apresentação objetiva.',
      resumo: `${nome}, esta é a opção mais enxuta, no formato do modelo que ${senhor} já conheceu. É uma página única, pensada para apresentar o seu trabalho de forma clara e moderna, com destaque para [áreas principais] e o caminho direto para o seu WhatsApp. Tudo dentro do Estatuto da Advocacia e do Provimento 205/2021 da OAB.`,
      itens: [
        {
          nome: 'Página institucional jurídica',
          qtd: 1,
          valor: 997,
          desc: [
            'Página única com a identidade visual do escritório',
            `Apresentação ${g('do advogado', 'da advogada', 'do(a) advogado(a)')}, com trajetória e formação`,
            'Destaque para as áreas de atuação principais',
            'Demais áreas de atuação em resumo',
            'Direitos explicados em linguagem simples',
            'Botões diretos para WhatsApp e Instagram',
            'Site responsivo, feito primeiro para o celular',
            'Otimização básica para o Google',
            'Conteúdo dentro do Provimento 205/2021 da OAB',
          ].join('\n'),
        },
      ],
      descontos: [AVISTA],
      obs: `Esta opção reúne tudo em uma única página, ideal para uma apresentação objetiva. Novas páginas, como uma página por ${adv} ou por área de atuação, não estão incluídas e podem ser contratadas à parte.`,
      dominio: dominio(g('no nome dele', 'no nome dela', 'no nome do contratante')),
    },
    completo: {
      nome: 'Site institucional jurídico completo',
      prazo: '10 dias úteis',
      recomendada: true,
      indicada: 'Escritórios com mais de um advogado ou com várias áreas de atuação.',
      resumo: `${nome}, esta é a opção que eu recomendo para o [escritório]. É um site institucional completo, com várias páginas, pensado para apresentar a equipe e cada área de atuação com o destaque que merece. As áreas principais ganham páginas próprias e as demais ficam organizadas em segundo plano. Tudo com a identidade visual do escritório e dentro do Estatuto da Advocacia e do Provimento 205/2021 da OAB.`,
      itens: [
        {
          nome: 'Site institucional jurídico completo',
          qtd: 1,
          valor: 2497,
          desc: [
            'Site com várias páginas e a identidade visual do escritório',
            'Página inicial com a apresentação do escritório',
            `Página da equipe ou ${g('do advogado', 'da advogada', 'do(a) advogado(a)')}, com trajetória, formação e OAB`,
            'Página própria para cada área principal, com os direitos explicados em linguagem simples',
            'Página com as demais áreas de atuação',
            'Guia "qual é a sua situação", que leva o visitante ao primeiro passo',
            'Seção de conteúdos e novidades da lei',
            'Página de contato com WhatsApp, Instagram e localização',
            'Site responsivo, feito primeiro para o celular',
            'Otimização para o Google em cada página',
            'Conteúdo dentro do Provimento 205/2021 da OAB',
            'Ajustes e seções extras combinados com o cliente, dentro do que a OAB permite',
          ].join('\n'),
        },
      ],
      descontos: [AVISTA],
      obs: 'Esta opção foi pensada para crescer junto com o escritório: novas áreas, advogados ou conteúdos podem ser adicionados com facilidade.',
      dominio: dominio('no nome do escritório e o acesso com ele'),
    },
  }
}

export const PAGAMENTO_PADRAO = 'À vista com 10% de desconto, ou em até 3x sem juros no cartão'
