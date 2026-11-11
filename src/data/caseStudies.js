/*
 * Conteúdo dos estudos de caso — um objeto por projeto (chave = slug).
 *
 * ▸ COMO EDITAR: todos os textos abaixo são placeholders em pt-BR.
 *   Troque livremente os textos, hex das cores, fontes e URLs de imagem.
 *   As imagens genéricas vêm do Unsplash/Picsum (banco gratuito) — substitua
 *   pelas suas capturas reais quando tiver.
 *
 * ▸ ESTRUTURA DE CADA ESTUDO DE CASO (todas as seções são opcionais —
 *   se remover uma chave, a seção simplesmente não renderiza):
 *   overview   → texto de abertura + meta (papel, timeline, plataforma)
 *   structure  → seção texto + imagem ("estrutura do projeto")
 *   design     → design system: tipografia e paleta de cores (swatches)
 *   visual     → texto + grid de telas desktop
 *   features   → blocos alternados de texto + imagem ("o que foi feito")
 *   ticker     → itens do letreiro infinito (marquee)
 *   carousel   → título + imagens do carrossel (drag + autoplay)
 *   mobile     → texto + grid de telas mobile
 *   fullBleed  → imagem de largura total com parallax
 *   results    → texto de resultados + estatísticas
 */

const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

const picsum = (seed, w = 640, h = 1280) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

export const caseStudies = {
  /* ──────────────────────────── INFOPLAY / INFOWAY PRO ─────────────────── */
  infoplay: {
    overview: {
      text: 'O InfoPlay junta estudo e competição saudável. O aluno avança pelas trilhas de informática, mantém uma sequência diária de estudo e disputa o ranking da temporada; desafia amigos, entra em clãs, ganha conquistas e troca moedas por itens para o perfil. Também pratica no computador, inclusive num Word dentro do app. Professores acompanham tudo e enviam avisos pelo painel da escola.',
      role: 'Produto · UI · Front · Back (Supabase)',
      timeline: '2025 — 2026 · em produção',
      platform: 'Celular · instala como app',
    },
    structure: {
      title: 'Mapa do produto',
      text: 'Quatro abas resolvem tudo para o aluno: Aprender (trilhas, material, atividades e computador online), Arena (competição, ranking e campeões), Amigos e Perfil. Do lado da escola, um painel separado cuida de turmas, avisos e acompanhamento — sem misturar com o app do aluno.',
      image: '/projects/infoplay/comp-mapa.webp',
    },
    design: {
      typography: [
        { name: 'Lilita One Italic', role: 'Títulos de tela e cards — APRENDER, TRILHAS, ARENA, RANQUEADA' },
        { name: 'Inter Bold', role: 'Nomes de trilhas, botões, PA e moedas' },
        { name: 'Inter Regular', role: 'Perguntas do quiz, descrições e microcopy' },
      ],
      palette: {
        label: 'Cores principais',
        main: [
          { name: 'Night', hex: '#13132b' },
          { name: 'Lavanda', hex: '#a78bfa' },
          { name: 'Acerto', hex: '#7ac943' },
          { name: 'Ofensiva', hex: '#ff8a3d' },
        ],
        supportLabel: 'Cores de apoio — trilhas e feedback',
        support: [
          { name: 'Word', hex: '#2b579a' },
          { name: 'Excel', hex: '#217346' },
          { name: 'Erro', hex: '#ff4d6d' },
          { name: 'Ouro', hex: '#f5c542' },
        ],
      },
    },
    visual: {
      title: 'Princípios de produto',
      text: 'Estudo e competição ficam separados, para o ranking nunca atrapalhar o aprendizado. A evolução é sempre visível — lição, trilha, patente, temporada — e a motivação vem de várias fontes ao mesmo tempo: sequência diária, ranking, conquistas, amigos e itens para personalizar o perfil. Cada temporada tem começo, fim e campeão, e a próxima já é anunciada.',
      images: [
        '/projects/infoplay/comp-estudo.webp',
        '/projects/infoplay/comp-arena.webp',
      ],
    },
    features: [
      {
        title: 'Aprender — trilhas (o coração pedagógico)',
        text: 'Caminho estilo path: o aluno avança lição a lição em 7 trilhas essenciais (Introdução, Windows, Segurança, Word, Excel, PowerPoint, Google Workspace). Completar 100% libera Informática Avançada. Quizzes curtos com feedback imediato; ofensiva e XP ligados à conclusão.',
        images: [
          '/projects/infoplay/trilhas-lista.webp',
          '/projects/infoplay/trilha-ipd.mp4',
          '/projects/infoplay/trilhas-caminho.webp',
        ],
      },
      {
        title: 'Atividades semanais — fixação pós-aula',
        text: 'Com uma aula por semana, o aprendizado precisa durar até o próximo encontro. Depois de cada aula o aluno responde questões abertas da apostila no app; ao enviar, a próxima atividade libera em 3 dias (ou na hora, se ele demorou uma semana ou mais). O professor acompanha quem enviou e o aluno vê o progresso módulo a módulo.',
        images: ['/projects/infoplay/atividades-lista.webp', '/projects/infoplay/atividades-aula.webp'],
      },
      {
        title: 'Material digital',
        text: 'As apostilas e materiais de apoio de cada assunto ficam a um toque: o aluno abre a pasta do Google Drive da trilha direto do app, sem depender de grupo de WhatsApp ou pendrive.',
        images: ['/projects/infoplay/material.webp'],
      },
      {
        title: 'Computador Online — prática de verdade',
        text: 'Saber marcar a alternativa certa não é o mesmo que saber usar o programa. No Computador Online o aluno pratica de verdade, inclusive num Word dentro do app, com folha A4, abas e salvamento automático. E essa prática não conta para o ranking: estudo e competição ficam separados de propósito.',
        images: [
          '/projects/infoplay/word-inserir.webp',
          '/projects/infoplay/word-inicio.webp',
          '/projects/infoplay/word-editando.webp',
        ],
      },
      {
        title: 'Arena — onde a competição acontece',
        text: 'O aluno vê sua patente, seus pontos e sua posição na temporada, e escolhe como jogar: Ranqueada, Treino ou Duelo. O ranking tem abas por turma, amigos, escola e campeões — status social que faz o aluno querer voltar.',
        images: [
          '/projects/infoplay/arena.webp',
          '/projects/infoplay/arena-jogos.mp4',
          '/projects/infoplay/ranking.webp',
        ],
      },
      {
        title: 'Área diversão — jogos na Arena',
        text: 'Além do quiz, a Arena tem uma área de jogos arcade (como o Info Ice) para o aluno voltar ao app mesmo fora do horário de estudo — mais tempo de tela dentro do produto, sem misturar com a pontuação ranqueada.',
        images: ['/projects/infoplay/arena-jogos.webp', '/projects/infoplay/arena-ranking.mp4'],
      },
      {
        title: 'Ranqueada + temporada',
        text: 'O modo principal: rodadas de 8 perguntas cronometradas sobre todas as trilhas, incluindo questões com várias respostas certas. Acertar, errar ou deixar o tempo acabar muda a pontuação. A temporada fecha numa data marcada e os vencedores entram para o mural de campeões — e a escola premia o primeiro lugar.',
        images: ['/projects/infoplay/ranqueada-pergunta.webp'],
      },
      {
        title: 'Notificações — ninguém fica parado',
        text: 'Atualizações, eventos, avisos da escola e conquistas desbloqueadas chegam numa central de notificações. O sistema também avisa quando alguém passa o aluno no ranking — e como a escola premia quem termina a temporada em primeiro, o aviso vira motivo para voltar e jogar.',
        images: ['/projects/infoplay/notificacoes.webp'],
      },
      {
        title: 'Duelo 1x1 contra um amigo',
        text: 'O aluno desafia um amigo escolhendo a matéria do duelo, o nível de dificuldade e se vai apostar Pontos de Arena ou jogar só pela disputa, sem pontos em jogo. Competição direta entre colegas, com risco opcional.',
        images: ['/projects/infoplay/duelo.mp4'],
      },
      {
        title: 'Campeonatos e dinâmicas da turma',
        text: 'Professores — e até alunos — montam um mini campeonato em segundos: solo ou em equipes (dupla a sexteto), mata-mata ou fase de grupos + mata-mata, uma ou várias matérias, nível, perguntas por confronto e tempo por pergunta. A chave vai de grupos à final, e quem não joga assiste com um código. Uma aula vira evento.',
        images: ['/projects/infoplay/campeonato.webp'],
      },
      {
        title: 'Comunidade — chat, amigos, duelos e clãs',
        text: 'Os alunos vão à escola uma vez por semana, em dias e horários diferentes — antes, não tinham como se conhecer. O app virou o ponto de encontro: chat geral e chat individual por perfil (sem links, com limite de caracteres), amigos pelo ID, duelos e clãs da escola, com ranking alimentado por vitórias inter-clã. Comunidade e disputa saudável no mesmo lugar.',
        images: ['/projects/infoplay/chat.webp', '/projects/infoplay/amigos.webp', '/projects/infoplay/clas.webp'],
      },
      {
        title: 'Perfil, ofensiva e conquistas',
        text: 'Cada aluno tem sua identidade: avatar, sequência de dias estudando, nível, centenas de conquistas e itens equipados. É reconhecimento que vai além da nota — no vídeo, um passeio pelo perfil de uma aluna destaque.',
        images: [
          '/projects/infoplay/perfil.webp',
          '/projects/infoplay/perfil-editar.mp4',
          '/projects/infoplay/perfil-destaque.mp4',
        ],
      },
      {
        title: 'Loja de cosméticos',
        text: 'As moedas ganhas estudando e competindo viram identidade: baús por raridade (comum a lendário), banners, molduras animadas, medalhas, nomes e títulos. Tudo aparece no perfil e no ranking — o aluno tem motivo para voltar e jogar mais.',
        images: [
          '/projects/infoplay/loja-baus.webp',
          '/projects/infoplay/loja-banners.webp',
          '/projects/infoplay/loja-molduras.webp',
          '/projects/infoplay/loja-banners-2.webp',
        ],
      },
      {
        title: 'Super Painel — a escola no controle',
        text: 'A escola opera o app sem depender de programador: turmas, alunos e professores, atividades, banco de perguntas, ranking da Arena, liberações do concurso, avisos no celular dos alunos e emblemas, tudo num painel próprio.',
        images: ['/projects/infoplay/super-painel.webp'],
      },
    ],
    ticker: [
      '4.968 questões',
      '7 trilhas essenciais',
      'Arena ranqueada',
      'Duelos 1x1',
      'Ofensiva diária',
      'Patentes',
      'Word Online',
      'Clãs',
      'Conquistas',
      'Loja',
      'Super Painel',
      'Temporadas',
      'Feito para o celular',
    ],
    carousel: {
      title: 'Tour pelas áreas',
      text: 'Arraste para percorrer os pilares do InfoPlay: entrada, trilhas, Computador Online, Arena, loja, social e Super Painel.',
      images: [
        '/projects/infoplay/tour-entrada.webp',
        '/projects/infoplay/tour-trilhas.webp',
        '/projects/infoplay/tour-computador.webp',
        '/projects/infoplay/tour-arena.webp',
        '/projects/infoplay/tour-loja.webp',
        '/projects/infoplay/tour-social.webp',
        '/projects/infoplay/tour-painel.webp',
      ],
    },
    mobile: {
      label: 'App',
      title: 'Feito para o celular',
      text: 'O aluno estuda no celular, nos intervalos do dia. O app foi pensado para essa tela: menu inferior com Aprender, Arena, Amigos e Perfil, partidas em tela cheia e a sequência de estudo sempre à vista. Pode ser instalado na tela inicial como um aplicativo comum. Do login, aluno ou professor caem direto na tela certa.',
      images: [
        '/projects/infoplay/login.webp',
        '/projects/infoplay/home.webp',
        '/projects/infoplay/trilhas-lista.webp',
      ],
    },
    fullBleed: {
      image: '/projects/infoplay/comp-tudo.webp',
    },
    results: {
      text: 'Um produto completo em uso por alunos e professores, com motivos para o aluno voltar todo dia — sequência de estudo, temporadas, conquistas e amigos — e conteúdo de sobra para isso: são 4.968 questões que alimentam trilhas, treino, ranqueada, duelos e campeonatos. Só as 7 trilhas principais têm 4.462 questões em 7 formatos diferentes, do básico ao avançado, além de atividades dos professores, revisões, desafios práticos no computador e uma trilha só de questões de concurso.',
      stats: [
        { value: '4.968', label: 'Questões no banco principal' },
        { value: '7', label: 'Trilhas ativas · 102 módulos' },
        { value: '910', label: 'Lições nas trilhas ativas' },
        { value: '7', label: 'Formatos de questão' },
        { value: '~4.800', label: 'Questões elegíveis na Arena' },
        { value: '485', label: 'Questões de concurso' },
      ],
    },
  },

  /* ──────────────────────────── INFOWAY PRO (SITE) ─────────────────────── */
  'infoway-pro': {
    overview: {
      text: 'Escolas profissionalizantes do interior competem com cursos online baratos e com a desconfiança de quem nunca pisou na escola. O site precisava resolver três coisas: provar que a Infoway é sólida, ajudar cada visitante a achar o curso certo entre mais de 50, e vender sem depender só do atendimento presencial. São mais de 25 páginas pensadas para quem está escolhendo onde estudar, para pais e para empresas parceiras.',
      role: 'UI · Direção de arte · Front-end · Animações · Foto e vídeo',
      timeline: '2026 · no ar em infowaypro.com.br',
      platform: 'Web responsiva · do celular à TV',
    },
    tour: {
      title: 'O site em 2 minutos',
      text: 'Veja o site funcionando do jeito que o aluno vê: a página inicial conduzindo de "quem é a escola" até "garanta sua vaga", e depois as páginas de cursos, pacotes, equipe, eventos e contato.',
      video: '/projects/infoway-pro/tour-site.mp4',
      poster: '/projects/infoway-pro/tour-poster.webp',
    },
    structure: {
      title: 'Cada página responde a uma dúvida',
      text: 'Ninguém entra num site de escola para passear: entra com uma dúvida. Por isso todo caminho leva a uma resposta em poucos cliques — "que curso combina comigo?", "quanto custa?", "a escola é boa?", "como falo com alguém?". O catálogo organiza mais de 50 cursos por área e modalidade, cada curso leva direto à matrícula e as páginas institucionais respondem à desconfiança antes que ela vire desistência.',
      image: '/projects/infoway-pro/catalogo.webp',
    },
    design: {
      typography: [
        { name: 'Chakra Petch', role: 'Títulos em caixa alta — tom técnico e jovem, coerente com tecnologia e mecânica' },
      ],
      palette: {
        label: 'Cores principais',
        // ponytail: hex aproximados a partir dos prints, trocar pelos do código do site
        main: [
          { name: 'Azul Infoway', hex: '#1e5eff' },
          { name: 'Azul-marinho', hex: '#0a1633' },
          { name: 'Papel', hex: '#f4f5f8' },
        ],
      },
    },
    visual: {
      title: 'Modernizar sem apagar a história',
      text: 'Mudar demais a identidade de uma escola com 28 anos confunde quem já a conhece. Mantive o azul da marca e troquei o que passava amadorismo: fotos de banco viraram fotos reais dos laboratórios, da oficina e da fachada; cards genéricos viraram uma diagramação de revista, com números e títulos grandes. O resultado é a mesma Infoway, só que com a cara do tamanho que ela tem.',
      images: [
        '/projects/infoway-pro/quem-somos-2.webp',
        '/projects/infoway-pro/area-tecnologia-2.webp',
      ],
    },
    features: [
      {
        title: 'Os primeiros segundos vendem a escola',
        text: 'Quem chega ao site decide em segundos se fica. Por isso o topo abre com um filme curto feito com fotos reais da escola, em vez de uma foto parada de banco de imagens. E o mesmo espaço vira vitrine de campanhas — matrículas abertas, novos cursos, o app InfoPlay — que a equipe troca sozinha, escolhendo inclusive se a arte aparece no celular, no computador ou nos dois.',
        image: '/projects/infoway-pro/hero.mp4',
      },
      {
        title: '28 anos que geram confiança',
        text: 'O maior trunfo da escola é o tempo de mercado, e ele estava escondido. Agora ele aparece logo de cara: "28 anos formando profissionais", com números que sobem na tela — mais de 10.000 alunos formados, mais de 50 cursos — ao lado da foto real da fachada. Para quem tem dúvida se a escola é séria, a resposta vem antes da pergunta.',
        image: '/projects/infoway-pro/historia.webp',
      },
      {
        title: 'Ajuda para quem não sabe o que estudar',
        text: 'Muita gente chega querendo "fazer um curso", sem saber qual. A pergunta "Qual área combina com você?" abre uma lista simples — Tecnologia, Mecânica, Idiomas, Gestão, Saúde e Infoway Casa — com uma frase curta sobre cada uma. Ao passar o mouse, a linha se destaca em azul e convida ao clique.',
        image: '/projects/infoway-pro/areas.webp',
      },
      {
        title: 'Mostrar a estrutura antes da visita',
        text: 'A objeção "será que a escola tem estrutura?" é respondida com imagens reais: laboratório de informática, oficina de motos, sala interativa, laboratório de enfermagem. As fotos aparecem como se uma cortina se abrisse, um detalhe que prende o olhar e faz o visitante parar para ver.',
        image: '/projects/infoway-pro/aula-pratica.webp',
      },
      {
        title: 'Por que estudar aqui e não em outro lugar',
        text: 'Em vez de uma lista solta, seis motivos numerados — certificado nacional, kit do aluno grátis, horários flexíveis, entre outros — com o título fixo ao lado enquanto o visitante rola. Logo depois, a palavra de quem já estudou: depoimentos de alunos passando em sequência. Argumento e prova social, um seguido do outro.',
        image: '/projects/infoway-pro/diferenciais.webp',
      },
      {
        title: 'Um empurrão na hora certa',
        text: 'Depois de convencer, o site pede a ação: "Garanta sua vaga hoje", com chamada direta para um consultor. Para quem ainda prefere conversar, o contato reúne WhatsApp, telefone, e-mail, endereço, horário e mapa num só lugar — sem o visitante precisar caçar informação.',
        image: '/projects/infoway-pro/garanta.webp',
      },
      {
        title: 'Fechamento que reforça a marca',
        text: 'Até o rodapé trabalha: atalhos para cursos e páginas institucionais para quem chegou ao fim sem decidir, e o nome INFOWAY gigante surgindo letra por letra, deixando a marca gravada na última impressão.',
        image: '/projects/infoway-pro/rodape.mp4',
      },
      {
        title: 'Mais de 50 cursos sem confusão',
        text: 'Com tantos cursos, o risco é o visitante se perder e desistir. O catálogo tem busca e filtros por área e por formato (presencial, semipresencial, a distância), e cada área tem sua própria página com foto do ambiente real e os cursos organizados. O aluno chega ao curso certo em poucos cliques.',
        image: '/projects/infoway-pro/area-tecnologia.webp',
      },
      {
        title: 'Tudo o que o aluno pergunta antes de se matricular',
        text: 'A página de cada curso responde às perguntas que travam a decisão: o que vou aprender, para quem é, quanto tempo dura, quanto custa e como posso parcelar. O resumo com preço e o botão de compra acompanham a leitura, e quem ainda tiver dúvida fala com um consultor com um clique.',
        image: '/projects/infoway-pro/curso-casa-materias.webp',
      },
      {
        title: 'Vender para quem não pode ir até a escola',
        text: 'Nem todo aluno consegue frequentar aulas presenciais. A Infoway Casa reúne os cursos para estudar de qualquer lugar, com preço, parcelamento e botão "Adquirir" à vista em cada card. A escola passou a vender para toda a região — e para fora dela — sem depender do horário de atendimento.',
        image: '/projects/infoway-pro/casa-precos.webp',
      },
      {
        title: 'Compra simples, do começo ao fim',
        text: 'Checkout que trava é venda perdida. A compra pede só o essencial, começando por uma pergunta que evita confusão — quem vai fazer o curso, o próprio aluno ou um responsável — e aceita Pix, cartão ou boleto.',
        image: '/projects/infoway-pro/comprar.webp',
      },
      {
        title: 'Mostrar o caminho, não só o curso',
        text: 'Para o jovem que quer entrar no mercado, um curso solto parece pouco. A página do PROJUP desenha a jornada: um personagem percorre uma trilha conforme a rolagem, passando por cada formação até chegar à profissão. O aluno (e os pais) enxergam onde aquilo vai dar.',
        image: '/projects/infoway-pro/projup-trilha.mp4',
      },
      {
        title: 'Pacotes que aumentam o valor de cada venda',
        text: 'Em vez de vender um curso por vez, a escola oferece formações completas — Técnico em Suporte de TI, Profissional Administrativo com IA, Design Criativo e outras. Cada pacote mostra o que está incluído, os bônus e o investimento parcelado com botão de compra: o aluno entende que está levando muito mais, e a escola vende mais por matrícula.',
        image: '/projects/infoway-pro/pacote.webp',
      },
      {
        title: 'Rostos que geram confiança',
        text: 'Escolher uma escola é confiar em pessoas. A página da equipe apresenta diretoria, coordenação, secretaria, professores e consultores com foto, nome e área — o aluno sabe quem vai encontrar antes mesmo de chegar.',
        image: '/projects/infoway-pro/equipe-professores.webp',
      },
      {
        title: 'A história que diferencia a escola',
        text: 'Concorrente novo não tem 28 anos de história. A página conta a trajetória desde 1998, mostra a recepção e a fachada reais e apresenta missão, visão e valores — o argumento de autoridade que nenhum curso online barato consegue copiar.',
        image: '/projects/infoway-pro/quem-somos.webp',
      },
      {
        title: 'Uma escola viva, cheia de gente',
        text: 'Fotos e vídeos de formaturas, São João e eventos mostram o que folheto nenhum mostra: alunos felizes e uma escola movimentada. A equipe publica tudo sozinha, organizado por categoria, e o visitante sente vontade de fazer parte.',
        image: '/projects/infoway-pro/eventos.webp',
      },
      {
        title: 'Engajar turmas numa causa',
        text: 'Para a campanha de arrecadação entre turmas, criei um ranking ao vivo com a pontuação de cada turma e seu professor. A competição saudável multiplica a participação — e a ação solidária ainda reforça a imagem da escola na cidade.',
        image: '/projects/infoway-pro/desafio-ranking.webp',
      },
      {
        title: 'Da sala de aula ao emprego',
        text: 'A pergunta de todo aluno é "isso vai me dar trabalho?". A Oficina do Trabalho responde: programa de estágio, banco de currículos encaminhados a empresas parceiras e benefícios gratuitos para quem contrata. E as empresas ganham uma página própria para capacitar suas equipes — mais uma fonte de receita para a escola.',
        image: '/projects/infoway-pro/oficina.webp',
      },
      {
        title: 'Menos dúvidas na secretaria',
        text: 'Aluno que não sabe acessar a plataforma liga, manda mensagem, ocupa a secretaria. As páginas do Portal Evolua e da Área do Aluno explicam o acesso passo a passo e levam direto ao login e ao aplicativo.',
        image: '/projects/infoway-pro/evolua.webp',
      },
      {
        title: 'Nenhum interessado sem resposta',
        text: 'Telefone, WhatsApp, e-mail, endereço, horário e mapa num só lugar, e um formulário que envia a mensagem direto para o WhatsApp da escola. Quem quer falar com alguém consegue em um clique.',
        image: '/projects/infoway-pro/contato-form.webp',
      },
      {
        title: 'A escola atualiza o site sozinha',
        text: 'Antes, trocar um banner exigia programador — e às vezes nem assim funcionava. Agora a equipe entra num painel simples, com login seguro, e atualiza banners, cursos, eventos e contatos, escolhendo até a data em que cada campanha aparece. Este banner do InfoPlay, por exemplo, foi publicado pela própria escola.',
        image: '/projects/infoway-pro/banner-infoplay.webp',
      },
    ],
    ticker: [
      'Desde 1998',
      'Palmares/PE',
      '+25 páginas',
      'PROJUP',
      'Mercado Pago',
      'Fotos reais',
      'Fácil de escolher',
      'Matrícula online',
      'Equipe em destaque',
      'Atualizado pela própria escola',
      'Painel de banners',
      'Mais de 50 cursos',
    ],
    carousel: {
      title: 'Páginas internas',
      text: 'Cada página foi pensada para uma pessoa e uma dúvida: o jovem procurando o primeiro curso, a mãe avaliando o Infoway Kids, o adulto que só pode estudar de casa, a empresa atrás de mão de obra qualificada. Arraste para ver.',
      images: [
        '/projects/infoway-pro/catalogo-2.webp',
        '/projects/infoway-pro/area-mecanica.webp',
        '/projects/infoway-pro/area-saude.webp',
        '/projects/infoway-pro/ead.webp',
        '/projects/infoway-pro/curso-ead.webp',
        '/projects/infoway-pro/casa.webp',
        '/projects/infoway-pro/casa-gestao.webp',
        '/projects/infoway-pro/projup.webp',
        '/projects/infoway-pro/projup-precos.webp',
        '/projects/infoway-pro/kids.webp',
        '/projects/infoway-pro/equipe-profissionais.webp',
        '/projects/infoway-pro/quem-somos-3.webp',
        '/projects/infoway-pro/eventos-videos.webp',
        '/projects/infoway-pro/desafio.webp',
        '/projects/infoway-pro/aluno.webp',
        '/projects/infoway-pro/empresas.webp',
        '/projects/infoway-pro/pg-infoplay.webp',
        '/projects/infoway-pro/pg-contato.webp',
      ],
    },
    mobile: {
      title: 'Primeiro no celular',
      text: 'A maioria dos alunos chega pelo celular, muitas vezes com internet fraca. O site foi feito primeiro para essa tela: textos legíveis, botões grandes, imagens leves que carregam rápido e o WhatsApp sempre à mão.',
      images: [
        '/projects/infoway-pro/mobile-home.webp',
        '/projects/infoway-pro/mobile-area.webp',
        '/projects/infoway-pro/mobile-catalogo.webp',
      ],
    },
    fullBleed: {
      image: '/projects/infoway-pro/depoimentos.webp',
    },
    results: {
      text: 'A Infoway Pro ganhou um site à altura da sua história: passa confiança a quem nunca visitou a escola, ajuda o visitante a escolher entre mais de 50 cursos, vende cursos e pacotes pela internet a qualquer hora e deixa a equipe no controle do que é publicado, sem custo extra com programador.',
      stats: [
        { value: '28', label: 'Anos de escola em Palmares/PE' },
        { value: '25+', label: 'Páginas no site' },
        { value: '50+', label: 'Cursos no catálogo' },
        { value: '6', label: 'Áreas de cursos' },
        { value: '34', label: 'Cursos e pacotes à venda online' },
        { value: '10.000+', label: 'Alunos formados' },
      ],
    },
  },

  /* ──────────────────────────── A PEQUENA DE OURO ──────────────────────── */
  'a-pequena-de-ouro': {
    overview: {
      text: 'Quem compra joia quer ver, comparar e confiar — e tem medo de errar o tamanho. O site foi desenhado para resolver isso em seis frentes: valorizar a marca, colocar a loja no Google além do Instagram, permitir escolher com calma de casa, vender, tirar dúvidas e mostrar a qualidade real das peças. Tudo isso em três páginas: início, loja e guia de joias.',
      role: 'Direção de arte · UX · Copy · Front-end',
      timeline: '2026',
      platform: 'Web · pensado primeiro para o celular',
    },
    tour: {
      title: 'O site em 2 minutos',
      text: 'Veja o site do jeito que o cliente usa: a abertura com o anel girando, a história da loja, a vitrine de formatura, a loja com filtros, uma peça em detalhe indo para a sacola e o guia que descobre o tamanho do anel em casa.',
      video: '/projects/a-pequena-de-ouro/tour-site.mp4',
      poster: '/projects/a-pequena-de-ouro/tour-poster.webp',
    },
    structure: {
      title: 'Seis problemas, um site',
      text: 'Marca pouco valorizada: visual de alta joalheria e a história de 50 anos em destaque. Invisível no Google: um endereço próprio, além do Instagram. Cliente sem tempo para ir à loja: catálogo completo para escolher do sofá, a qualquer hora. Venda travada em perguntas: pedido pronto no WhatsApp. Medo de errar o tamanho: calculadora de aro. Desconfiança na qualidade: fotos reais em destaque.',
      image: '/projects/a-pequena-de-ouro/loja.webp',
    },
    design: {
      typography: [
        { name: 'Bodoni Moda', role: 'Títulos — serifada de alto contraste, de revista de luxo' },
        { name: 'Jost', role: 'Textos e botões — geométrica e leve' },
      ],
      palette: {
        label: 'Base neutra — a única cor é a do ouro e das pedras',
        main: [
          { name: 'Platina', hex: '#F3F3F1' },
          { name: 'Névoa', hex: '#E7E7E4' },
          { name: 'Grafite', hex: '#3A3B39' },
          { name: 'Carvão', hex: '#2B2C2B' },
        ],
      },
    },
    visual: {
      title: 'Para uma joalheria, o produto é a cor',
      text: 'Num site de joias, qualquer cor compete com o produto. Criei uma base em cinza e branco para que o dourado e as pedras sejam sempre a primeira coisa que o olho vê. Palavras gigantes ao fundo — "Ouro", "Formatura", "50 anos" — dão o ar de revista de luxo, e as fotos de ambiente em preto e branco ganham cor quando o cliente passa o mouse. Cada efeito existe para valorizar a peça, nenhum é só enfeite.',
      images: [
        '/projects/a-pequena-de-ouro/vitrine-2.webp',
        '/projects/a-pequena-de-ouro/comprar.webp',
      ],
    },
    features: [
      {
        title: 'Encantar no primeiro segundo',
        text: 'A primeira impressão define se a loja parece de bairro ou de alto padrão. O site abre como uma cortina revelando um anel de formatura que gira e acompanha o movimento do visitante. É o tipo de momento que faz a pessoa parar, explorar — e lembrar da loja.',
        image: '/projects/a-pequena-de-ouro/abertura.mp4',
      },
      {
        title: 'Meio século de confiança à vista',
        text: 'Os diferenciais que o cliente quer saber — ouro 16k e 18k, prata 925, relógios Orient, Technos e Seculus — passam numa faixa logo no início, sem ninguém precisar perguntar. Em seguida, "Mais de 50 anos fazendo parte dos momentos de Palmares": a frase da bio do Instagram virou uma história de marca, com números que sobem na tela e reforçam a confiança.',
        image: '/projects/a-pequena-de-ouro/historia.webp',
      },
      {
        title: 'A variedade da loja num só olhar',
        text: 'Seis peças reais escolhidas para mostrar que a loja tem de tudo — anéis de formatura, alianças, conjuntos e relógios — já com o botão de salvar e de adicionar à sacola no próprio card. Quem gosta de uma peça age na hora.',
        image: '/projects/a-pequena-de-ouro/destaque.webp',
      },
      {
        title: 'Vender o produto que mais sai',
        text: 'Anel de formatura é o carro-chefe da loja, então ganhou um espaço de editorial de luxo: enquanto o cliente rola, a seção fica parada e conta a história em três atos — os anéis mudam de lugar, a palavra ao fundo troca de "Formatura" para "50 anos" e "Opções". O próprio visitante conduz a apresentação.',
        image: '/projects/a-pequena-de-ouro/vitrine.mp4',
      },
      {
        title: 'Tirar o medo de comprar joia pela internet',
        text: 'Três atalhos levam direto ao que mais vende: Alianças, Formatura e Relógios. Depois, a compra explicada em três passos — escolha no site, chame no WhatsApp, garanta a sua peça — para quem nunca comprou joia online. E o conteúdo que a loja já posta no Instagram ganha uma vitrine mais elegante dentro do site.',
        images: ['/projects/a-pequena-de-ouro/ig-correntes-masculinas.mp4', '/projects/a-pequena-de-ouro/ig-correntes-prata.mp4'],
      },
      {
        title: 'O catálogo que estava perdido no feed',
        text: 'As peças viviam espalhadas entre posts do Instagram. Agora estão numa loja de verdade: seis categorias, busca que entende "Orient" ou "prata" mesmo sem acento, ordenação por preço e um coração para salvar as favoritas e decidir depois. Quando a loja prefere não divulgar o valor, o card mostra "Sob consulta" e o cliente pede o preço com um toque.',
        image: '/projects/a-pequena-de-ouro/loja-busca.webp',
      },
      {
        title: 'Tirar a dúvida antes da conversa',
        text: 'Ao clicar numa peça, ela abre grande, com foto real, descrição, ficha completa e — para anéis e alianças — a escolha do aro. Dali o cliente decide: coloca na sacola para montar o pedido ou pergunta no WhatsApp com o nome da peça já escrito na mensagem.',
        image: '/projects/a-pequena-de-ouro/produto-anel.webp',
      },
      {
        title: 'O vendedor recebe o pedido pronto',
        text: 'Em vez de um checkout complicado, a sacola junta as peças, os tamanhos e as quantidades — e continua lá mesmo se o cliente fechar o site. Ao finalizar, o WhatsApp da loja abre com o pedido inteiro já escrito. O vendedor para de responder "tem esse?" e "quanto custa?" e passa a receber clientes decididos.',
        image: '/projects/a-pequena-de-ouro/jornada.mp4',
      },
      {
        title: 'Acabar com o medo de errar o tamanho',
        text: 'Errar o tamanho é o maior motivo para não comprar anel a distância. Com uma tira de papel e a calculadora do site, o cliente mede o dedo em casa e descobre o aro na hora. O guia ainda explica a diferença entre ouro 18k, 16k, prata e banhado, como escolher um diamante e como cuidar da joia — e posiciona a loja como quem entende do assunto.',
        image: '/projects/a-pequena-de-ouro/calculadora.mp4',
      },
    ],
    ticker: [
      'Mais de 50 anos',
      'Palmares-PE',
      'Anel 3D',
      'Peça girando em 3D',
      'Visual de alto padrão',
      'Loja online',
      'Pedido no WhatsApp',
      'Calculadora de aro',
      'Ouro 18k',
      'Prata 925',
      'Sem mensalidade',
      'Escolha sem sair de casa',
    ],
    carousel: {
      title: 'Tour pelo site',
      text: 'Arraste para ver a vitrine de formatura nos três atos, uma peça em detalhe, o guia de joias e o convite final para visitar a loja. E um bônus para o dono do negócio: o site não tem mensalidade de plataforma e pode ficar no ar sem custo fixo.',
      images: [
        '/projects/a-pequena-de-ouro/vitrine-1.webp',
        '/projects/a-pequena-de-ouro/vitrine-2.webp',
        '/projects/a-pequena-de-ouro/vitrine-3.webp',
        '/projects/a-pequena-de-ouro/colecoes.webp',
        '/projects/a-pequena-de-ouro/produto-relogio.webp',
        '/projects/a-pequena-de-ouro/guia-4cs.webp',
        '/projects/a-pequena-de-ouro/guia-ouro.webp',
        '/projects/a-pequena-de-ouro/instagram.webp',
        '/projects/a-pequena-de-ouro/visita.webp',
      ],
    },
    mobile: {
      title: 'Primeiro no celular',
      text: 'A maioria dos clientes chega pelo celular, vindo do Instagram. Por isso cada tela foi pensada primeiro para o telefone: menu grande, categorias que deslizam com o dedo, a peça abrindo em tela cheia e o WhatsApp sempre a um toque. Quem prefere menos movimento na tela vê o site sem animações.',
      video: '/projects/a-pequena-de-ouro/celular.mp4',
      poster: '/projects/a-pequena-de-ouro/celular.webp',
      images: [
        '/projects/a-pequena-de-ouro/mobile-inicio.webp',
        '/projects/a-pequena-de-ouro/mobile-loja.webp',
        '/projects/a-pequena-de-ouro/produto-anel-mobile.webp',
      ],
    },
    fullBleed: {
      image: '/projects/a-pequena-de-ouro/vitrine-1.webp',
    },
    results: {
      text: 'Mais do que um site bonito, uma ferramenta de venda: a loja passa a ter presença à altura de joalherias de capital, vende fora do horário comercial, recebe pedidos organizados em vez de perguntas soltas e usa um único link na bio, no status do WhatsApp e no cartão — valorizando meio século de tradição.',
      stats: [
        { value: '50+', label: 'Anos de loja em Palmares-PE' },
        { value: '26', label: 'Peças reais no catálogo' },
        { value: '6', label: 'Categorias na loja' },
        { value: '3', label: 'Páginas · início, loja e guia' },
        { value: '375px', label: 'Testado primeiro no celular' },
        { value: 'R$ 0', label: 'Mensalidade de plataforma' },
      ],
    },
  },

  /* ──────────────────────────── GLÓRIA ELIZA ───────────────────────────── */
  'gloria-eliza': {
    overview: {
      text: 'Glória Eliza fotografa ensaios, casamentos, eventos e marcas. Ela precisava de duas coisas: ser vista como a profissional que é, com um endereço próprio além das redes sociais, e vender cada ensaio sem improviso, com segurança para ela e facilidade para o cliente.',
      role: 'Direção de arte · UX · Front-end · Painel',
      timeline: '2026',
      platform: 'Web · computador e celular',
    },
    tour: {
      title: 'A primeira impressão já é uma cena',
      text: 'O nome da fotógrafa aparece, a cortina se abre e o visitante passa a ver o mundo pelo visor da câmera dela. Cada troca de foto imita o clique do obturador: antes de ler qualquer palavra, a pessoa já entendeu que está diante de um trabalho autoral.',
      video: '/projects/gloria-eliza/abertura.mp4',
      poster: '/projects/gloria-eliza/hero.webp',
    },
    siteVideo: {
      title: 'Menos de 2 minutos de site',
      text: 'Veja o site do jeito que o visitante usa: a abertura, o mergulho na câmera, os ensaios em destaque, os serviços e o álbum.',
      video: '/projects/gloria-eliza/site-completo.mp4',
      poster: '/projects/gloria-eliza/site-completo.webp',
    },
    structure: {
      title: 'Quatro problemas, uma resposta',
      text: 'Marca pouco valorizada: uma experiência autoral que trata cada foto como obra. Presença só nas redes: um endereço próprio com serviços, valores e contato. Trabalho perdido no feed: portfólio e álbum com filtro por tipo de ensaio. Venda sem processo: link privado por cliente, fotos protegidas, seleção numerada e entrega controlada por ela.',
      image: '/projects/gloria-eliza/grid1.webp',
    },
    design: {
      typography: [
        { name: 'Cormorant Garamond', role: 'Títulos — elegante, com ar de álbum impresso' },
        { name: 'Pinyon Script', role: 'Detalhes — o toque pessoal, como uma assinatura' },
        { name: 'Inter', role: 'Textos — leitura fácil em qualquer tela' },
      ],
      palette: {
        label: 'As cores saíram do material da própria Glória',
        main: [
          { name: 'Azul-ardósia', hex: '#647B86' },
          { name: 'Creme de papel', hex: '#F5F2E8' },
        ],
      },
    },
    visual: {
      title: 'Para parecer dela, não um modelo pronto',
      text: 'O universo da fotografia guia tudo: visor, diafragma, lente e rolo de filme. Cantos retos, linhas finas e nada de enfeite que dispute atenção. A foto é sempre a protagonista.',
      images: [
        '/projects/gloria-eliza/hero.webp',
        '/projects/gloria-eliza/carrossel.webp',
      ],
    },
    features: [
      {
        title: 'Aproximar quem está atrás da lente',
        text: 'Quem contrata uma fotógrafa quer saber com quem vai passar aquele momento. A apresentação sobe como uma folha de papel sobre a abertura e mostra a Glória trabalhando, com o jeito dela de conduzir um ensaio.',
        image: '/projects/gloria-eliza/sobre.mp4',
      },
      {
        title: 'Explicar o valor de uma foto sem falar de preço',
        text: 'O texto acende conforme a leitura, no ritmo de quem está lendo, e quatro palavras resumem o que uma foto entrega: emoção, identidade, conexão e memória. É o que faz o cliente enxergar mais do que um arquivo de imagem.',
        image: '/projects/gloria-eliza/frase.mp4',
      },
      {
        title: 'Mostrar a variedade do trabalho num só olhar',
        text: 'Pré-wedding, 15 anos, família, infantil, eventos. As fotos se distribuem com ritmo de revista, para o visitante encontrar logo um trabalho parecido com o que ele procura.',
        image: '/projects/gloria-eliza/grid2.webp',
      },
      {
        title: 'O momento que ninguém esquece',
        text: 'A assinatura do site: ao rolar a página, o visitante mergulha na câmera. As peças se aproximam, o diafragma abre e a lente vira a próxima seção. É um momento feito para ser lembrado, que tira a Glória da comparação com qualquer outro perfil.',
        image: '/projects/gloria-eliza/camera.mp4',
      },
      {
        title: 'Passear pelo trabalho como numa exposição',
        text: 'Em vez de uma lista de fotos, a rolagem vira um passeio de lado, como caminhar por uma galeria. Cada foto ganha tempo, título e uma frase sobre aquele momento.',
        image: '/projects/gloria-eliza/galeria.mp4',
      },
      {
        title: 'Encontrar o tipo de ensaio que interessa',
        text: 'Os ensaios em destaque giram em três dimensões, organizados por nicho e sem fim. O visitante passa pelas setas, pelo teclado ou arrastando, e clica para ver a foto em tela cheia.',
        image: '/projects/gloria-eliza/carrossel.mp4',
      },
      {
        title: 'Ver cada foto de perto, sem pressa',
        text: 'Um cartucho de filme solta o rolo de fotos pela tela. Com o mouse em cima, o filme desacelera e a foto se destaca: o controle fica com quem está olhando, e a referência à fotografia reforça a marca.',
        image: '/projects/gloria-eliza/filme.mp4',
      },
      {
        title: 'Uma pausa antes de falar de valores',
        text: 'Uma pequena moldura cresce até ocupar a tela inteira. "Histórias que merecem ser lembradas": o visitante chega aos serviços lembrando primeiro do que está comprando.',
        image: '/projects/gloria-eliza/moldura.mp4',
      },
      {
        title: 'Serviços e valores sem precisar perguntar',
        text: 'Seis serviços com o que está incluído e quanto custa, em uma lista clara. Ao passar o mouse, uma foto daquele tipo de trabalho acompanha o cursor. O cliente chega à conversa já sabendo o que quer, e a Glória responde menos perguntas repetidas.',
        image: '/projects/gloria-eliza/servicos.mp4',
      },
      {
        title: 'Um convite direto para a conversa',
        text: 'O final se abre em círculo com uma pergunta simples, "Vamos eternizar a sua história?", e leva direto ao Instagram da Glória para combinar a data.',
        image: '/projects/gloria-eliza/contato.mp4',
      },
      {
        title: 'Todas as fotos em um só lugar',
        text: 'O álbum tem página própria: 42 fotos em 9 categorias, com filtro por tipo de trabalho e ampliação em tela cheia. Quem quer um ensaio de casal vê só casais, sem rolar o feed inteiro do Instagram.',
        image: '/projects/gloria-eliza/album.mp4',
      },
    ],
    process: {
      label: 'Venda das fotos',
      title: 'Do ensaio à entrega, sem troca de mensagens com número de arquivo',
      text: 'Além do site, a Glória ganhou um painel para vender cada ensaio. Ela envia as fotos, o cliente escolhe pelo link, as fotos a mais são cobradas à parte e a entrega só acontece quando ela libera. Este é o caminho completo de uma sessão real.',
      steps: [
        {
          title: 'Ela cria a sessão com o pacote e o valor da foto extra',
          text: 'Para cada cliente, a Glória informa quantas fotos o pacote inclui e quanto custa cada foto a mais. A lista de clientes mostra em que ponto cada sessão está: aguardando a escolha, fotos para editar ou fotos entregues.',
          image: '/projects/gloria-eliza/painel-lista.webp',
        },
        {
          title: 'Envia todas as fotos do ensaio, já com marca d\'água',
          text: 'Ela arrasta as fotos de uma vez e o painel numera cada uma. A prévia que o cliente vê sai sozinha em tamanho reduzido e com a marca d\'água gravada na própria imagem. O original continua guardado e nunca vai para o link do cliente.',
          image: '/projects/gloria-eliza/painel-sessao-aguardando.webp',
        },
        {
          title: 'Manda o link pelo WhatsApp',
          text: 'Um botão abre o WhatsApp com a mensagem pronta e o link privado da galeria. Só quem tem o link vê as fotos, e ele não aparece no Google. O cliente não precisa criar conta nem baixar aplicativo.',
          image: '/projects/gloria-eliza/painel-cliente-aguardando-d.webp',
        },
        {
          title: 'O cliente escolhe, e as fotos a mais já entram com o valor',
          text: 'Cada foto tem número e um círculo de seleção. O contador mostra na hora quantas estão no pacote e quanto custam as extras: escolheu 10 num pacote de 8, a tela já mostra "+ 2 fotos extras × R$ 15,00 = R$ 30,00". Ninguém precisa fazer conta nem mandar lista de números pelo WhatsApp.',
          image: '/projects/gloria-eliza/painel-escolha.mp4',
        },
        {
          title: 'Dá para ver cada foto em tela cheia antes de decidir',
          text: 'O cliente amplia a foto, passa para a próxima e marca ali mesmo. Escolher fica tão simples quanto folhear um álbum, no celular ou no computador.',
          image: '/projects/gloria-eliza/painel-lightbox-d.webp',
        },
        {
          title: 'Travas que dificultam a cópia antes do pagamento',
          text: 'Na galeria, o clique direito, arrastar a foto e os atalhos de salvar e de print são bloqueados, e a tela fica borrada quando o cliente aperta Print Screen ou abre a ferramenta de recorte. Nenhum site consegue impedir 100% uma foto da tela tirada com outro celular. Por isso a proteção que garante é a marca d\'água gravada na imagem e a resolução reduzida: a foto boa, sem marca, só sai quando a Glória libera.',
          image: '/projects/gloria-eliza/painel-protecao.mp4',
        },
        {
          title: 'Ela recebe as escolhidas, edita e anexa as versões finais',
          text: 'Quando o cliente envia, a sessão mostra as fotos escolhidas sem marca d\'água, com a opção de baixar todas em ZIP para editar. Depois ela anexa as fotos editadas, que encontram a original sozinhas pelo nome do arquivo, e marca o pagamento das extras.',
          image: '/projects/gloria-eliza/painel-sessao-entregue.webp',
        },
        {
          title: 'O cliente baixa as fotos editadas pelo mesmo link',
          text: 'Quando a Glória libera a entrega, o mesmo link do cliente vira a página de download: todas de uma vez em ZIP ou uma a uma, em alta qualidade. Só ela decide quando o cliente recebe os arquivos finais.',
          image: '/projects/gloria-eliza/painel-cliente-entregue-d.webp',
        },
      ],
    },
    ticker: [
      'Eternizo emoções',
      'Você vive',
      'Mergulho na câmera',
      'Rolo de filme',
      'Álbum com filtros',
      'Link privado por cliente',
      'Sem cadastro',
      'Valor sempre à vista',
      'Fotos protegidas',
      'Entrega controlada',
    ],
    carousel: {
      title: 'Tour pelo site',
      text: 'Arraste para ver os valores, o portfólio, a galeria que passa de lado, os ensaios em destaque, o rolo de filme, os serviços, o contato e o álbum.',
      images: [
        '/projects/gloria-eliza/valores.webp',
        '/projects/gloria-eliza/grid1.webp',
        '/projects/gloria-eliza/horizontal.webp',
        '/projects/gloria-eliza/carrossel.webp',
        '/projects/gloria-eliza/filme.webp',
        '/projects/gloria-eliza/servicos.webp',
        '/projects/gloria-eliza/contato.webp',
        '/projects/gloria-eliza/album-filtro.webp',
      ],
    },
    mobile: {
      title: 'A mesma experiência no celular',
      text: 'Quem vem do Instagram ou recebe o link pelo WhatsApp já está com o celular na mão. A abertura, o álbum e os filtros foram pensados para funcionar com o polegar, sem perder o cuidado com cada imagem.',
      video: '/projects/gloria-eliza/celular.mp4',
      poster: '/projects/gloria-eliza/celular.webp',
      images: [
        '/projects/gloria-eliza/m-hero.webp',
        '/projects/gloria-eliza/m-album.webp',
        '/projects/gloria-eliza/m-album2.webp',
      ],
    },
    fullBleed: {
      image: '/projects/gloria-eliza/hero.webp',
    },
    results: {
      text: 'Mais do que um site bonito, a Glória ganhou uma presença própria na internet e um processo completo de venda, da primeira impressão à entrega das fotos.',
      stats: [
        { value: '42', label: 'Fotos no álbum' },
        { value: '9', label: 'Categorias de trabalho' },
        { value: '6', label: 'Serviços com valor à vista' },
        { value: '5', label: 'Passos do link à entrega' },
        { value: '0', label: 'Cadastro para o cliente' },
        { value: '2', label: 'Arquivos por foto · prévia e original' },
      ],
    },
  },

  /* ──────────────────────────── BELL MODAS ─────────────────────────────── */
  'bell-modas': {
    overview: {
      text: 'Uma marca forte na cidade, agora forte também na internet. O site segue o caminho do cliente: conhecer a marca, explorar as peças, escolher com calma e comprar no canal que ele já usa, o WhatsApp da loja.',
      role: 'Direção de arte · UX · Front-end',
      timeline: '2026',
      platform: 'Web · computador e celular',
    },
    tour: {
      title: 'A primeira impressão é a mensagem',
      text: 'O slogan da marca é "Sua imagem chega primeiro". O espelho de LED do provador virou a entrada do site e se abre em cinco espelhos com vídeos reais da loja. Antes de ler qualquer coisa, o visitante já vê o padrão da marca.',
      video: '/projects/bell-modas/hero.mp4',
      poster: '/projects/bell-modas/hero.webp',
    },
    siteVideo: {
      title: '2 minutos de site',
      text: 'Veja o caminho de quem compra: a entrada pelo espelho, as categorias, os looks, o catálogo com filtros e a página do produto.',
      video: '/projects/bell-modas/site-completo.mp4',
      poster: '/projects/bell-modas/site-completo.webp',
    },
    structure: {
      title: 'Cinco objetivos, uma vitrine',
      text: 'Valorizar a marca: o mesmo padrão da loja na internet. Posicionar a empresa: um endereço próprio para divulgar. Dar conforto ao cliente: ver os produtos de casa, sem precisar perguntar. Revelar o catálogo: mostrar peças que ele nem sabia que a loja tinha. Facilitar a venda: o cliente chega ao WhatsApp com o pedido pronto.',
      image: '/projects/bell-modas/espelhos.webp',
    },
    features: [
      {
        title: 'Do desejo ao produto em um toque',
        text: 'Cada look mostra o nome e o preço da peça e leva direto a ela. Quem se interessou não precisa procurar.',
        image: '/projects/bell-modas/seletor.mp4',
      },
      {
        title: 'Tudo o que a loja vende, à primeira vista',
        text: 'Polos, calças, costumes, calçados e chinelos em painéis grandes. É aqui que o cliente que entrou por uma camiseta descobre que a loja também veste para um casamento.',
        image: '/projects/bell-modas/categorias.mp4',
      },
      {
        title: 'Um atalho para quem não sabe por onde começar',
        text: 'As abas reúnem o que mais sai e o que acabou de chegar, e ajudam na decisão de quem ainda está só olhando.',
        image: '/projects/bell-modas/destaques.mp4',
      },
      {
        title: 'O produto como protagonista',
        text: 'A rolagem folheia os modelos com fotos reais, enquanto o texto explica o que justifica o valor: couro nobre, couro interno de carneiro, solado leve e palmilha confortável.',
        image: '/projects/bell-modas/calcados.mp4',
      },
      {
        title: 'Vende o conjunto, não só a peça',
        text: 'Cada look lista suas peças. O cliente vê como combinar, e a loja tem mais chance de vender mais de um item, como faria um bom vendedor.',
        image: '/projects/bell-modas/looks.mp4',
      },
      {
        title: 'Confiança antes da compra',
        text: 'História, endereço e números reais: 10 anos, 28,5 mil seguidores e mais de 100 avaliações no Google. Quem não conhece a loja entende que há uma empresa de verdade por trás do site. E o jeito de atender, que já é o diferencial, também vai para a internet: boa conversa, escolha certa e ajuste perfeito.',
        image: '/projects/bell-modas/a-loja.mp4',
      },
      {
        title: 'Ver tudo, com calma e sem perguntar',
        text: '49 peças com filtros por categoria, marca, tamanho, cor e preço, além de busca e favoritos. O cliente explora no próprio tempo e encontra produtos que nunca apareceram no feed dele.',
        image: '/projects/bell-modas/catalogo.mp4',
      },
      {
        title: 'As respostas antes da pergunta',
        text: 'Fotos, tecido, diferenciais, tamanhos e preço por forma de pagamento. As dúvidas de sempre já vêm respondidas, e o atendimento ganha tempo.',
        image: '/projects/bell-modas/d-produto.webp',
      },
      {
        title: 'Comprar várias peças sem se perder',
        text: 'O cliente junta tudo o que quer em um só lugar, ajusta quantidades e já vê quanto economiza no Pix.',
        image: '/projects/bell-modas/d-carrinho.webp',
      },
      {
        title: 'A venda chega pronta para a loja',
        text: 'O cliente informa dados, entrega e pagamento, e o pedido abre no WhatsApp já escrito, com peça, cor, tamanho e total. A loja confirma estoque e valor, sem o vai e vem de mensagens.',
        image: '/projects/bell-modas/pedido.mp4',
      },
      {
        title: 'Feito para onde o cliente já está',
        text: 'Quem vem do Instagram chega pelo celular. Por isso o site foi adaptado a essa tela, com o botão de compra já na primeira tela.',
        images: ['/projects/bell-modas/m-hero.mp4', '/projects/bell-modas/m-pedido.mp4'],
      },
    ],
    ticker: [
      'Sua imagem chega primeiro',
      'Primeira loja 100% masculina',
      'Palmares-PE',
      'Vitrine aberta o dia todo',
      'Pedido no WhatsApp',
      'Filtros e favoritos',
      'Looks prontos',
      'Preço no Pix',
    ],
    carousel: {
      title: 'Tour pelo site',
      text: 'Arraste para ver os espelhos, as categorias, os destaques, a seção de calçados, a loja, o atendimento, o catálogo e o fechamento do pedido.',
      images: [
        '/projects/bell-modas/espelhos.webp',
        '/projects/bell-modas/paineis.webp',
        '/projects/bell-modas/destaques.webp',
        '/projects/bell-modas/calc2.webp',
        '/projects/bell-modas/a-loja.webp',
        '/projects/bell-modas/atendimento.webp',
        '/projects/bell-modas/catalogo.webp',
        '/projects/bell-modas/d-pedido.webp',
      ],
    },
    mobile: {
      title: 'A mesma loja, no celular',
      text: 'Da primeira tela ao pedido, tudo pensado para o polegar: o catálogo com filtros, a página do produto e o formulário que termina no WhatsApp.',
      video: '/projects/bell-modas/celular.mp4',
      poster: '/projects/bell-modas/celular.webp',
      images: [
        '/projects/bell-modas/m-hero.webp',
        '/projects/bell-modas/m-catalogo.webp',
        '/projects/bell-modas/m-produto.webp',
        '/projects/bell-modas/m-tamanho.webp',
        '/projects/bell-modas/m-carrinho.webp',
        '/projects/bell-modas/m-pedido.webp',
      ],
    },
    fullBleed: {
      image: '/projects/bell-modas/espelhos-wide.webp',
    },
    results: {
      text: 'A Bell Modas ganha uma vitrine própria, que mostra o catálogo a qualquer hora e não depende do alcance de cada post; um link que cabe na bio, nos anúncios e no atendimento; mais peças à vista; e pedidos claros, com peça, tamanho, cor, pagamento e entrega. Sua empresa também merece chegar primeiro na internet. Vamos conversar?',
      stats: [
        { value: '10', label: 'Anos de loja em Palmares-PE' },
        { value: '28,5 mil', label: 'Seguidores no Instagram' },
        { value: '100+', label: 'Avaliações no Google' },
        { value: '49', label: 'Peças no catálogo' },
        { value: '5', label: 'Filtros · categoria, marca, tamanho, cor e preço' },
        { value: '1', label: 'Link para a bio, anúncios e atendimento' },
      ],
    },
  },

  /* ──────────────────────────── LINS PERFUMARIA ────────────────────────── */
  'lins-perfumaria': {
    overview: {
      text: 'Revenda de Natura, O Boticário e perfumes árabes com cerca de 18,7 mil seguidores e 5 lojas: Lage Grande, Bonito, Catende, Camocim de São Félix e Palmares. O objetivo era dar à Lins uma vitrine que trabalha 24 horas por dia — o cliente encontra sozinho o que quer e chega ao WhatsApp já decidido, na loja certa.',
      role: 'Estratégia · UX/UI · Identidade digital · Front-end · Painel',
      timeline: '2026',
      platform: 'Web · celular primeiro, desktop completo',
    },
    tour: {
      title: 'A abertura',
      text: 'O site abre com o logo cursivo da loja, um contador até 100 e o topo amarelo surgindo — a primeira impressão de uma rede regional sólida, não de mais um perfil de Instagram.',
      video: '/projects/lins-perfumaria/abertura.mp4',
      poster: '/projects/lins-perfumaria/hero.webp',
    },
    siteVideo: {
      title: '2 minutos de site',
      text: 'Veja o caminho de quem compra: o topo amarelo, os destaques, as lojas, o catálogo completo e a sacola.',
      video: '/projects/lins-perfumaria/site-completo.mp4',
      poster: '/projects/lins-perfumaria/site-completo.webp',
    },
    structure: {
      title: 'Cinco dores, um site',
      text: 'Catálogo invisível: 255 produtos com foto oficial num só lugar. Status poluído: departamentos, busca e filtros no lugar de fotos em sequência. Atendimento repetitivo: preço, tamanho e marca à vista antes da conversa. Cinco lojas sem porta única: o pedido vai sozinho para a filial mais perto. Fora do Google: um endereço próprio com cidades, marcas e produtos.',
      image: '/projects/lins-perfumaria/destaques.webp',
    },
    design: {
      typography: [
        { name: 'Anton', role: 'Títulos — condensada e pesada, como os cartazes de promoção da loja' },
        { name: 'Great Vibes', role: 'Destaques — cursiva que conversa com o "Lins" do logo' },
      ],
      palette: {
        label: 'A cor saiu da arte de horário da loja, não de um template',
        main: [
          { name: 'Amarelo Lins', hex: '#F9C903' },
          { name: 'Preto cartaz', hex: '#0A0A0A' },
          { name: 'Creme', hex: '#FBF7EC' },
          { name: 'Branco', hex: '#FFFFFF' },
        ],
      },
    },
    visual: {
      title: 'A identidade veio da própria loja',
      text: 'O amarelo da sacola, o preto dos cartazes e o "Lins" cursivo do logo: quem já comprou na loja reconhece a marca no primeiro segundo. Os produtos aparecem integrados ao amarelo, como numa vitrine, e o topo mostra um perfume por vez — limpo, valorizado e fácil de comprar.',
      images: [
        '/projects/lins-perfumaria/hero.webp',
        '/projects/lins-perfumaria/final.webp',
      ],
    },
    features: [
      {
        title: 'Um produto em destaque, compra em um toque',
        text: 'No topo, um arco troca o perfume em destaque, com marca, preço e o botão + que coloca na sacola na hora. No celular, onde a maioria dos clientes chega pelo Instagram, a vitrine cabe inteira na tela e a compra fica a um toque do polegar.',
        images: ['/projects/lins-perfumaria/m-vitrine.mp4', '/projects/lins-perfumaria/m-home.webp'],
      },
      {
        title: 'O cliente descobre o que nem sabia que a loja vendia',
        text: 'Quem entrava pela Malbec agora vê na mesma rolagem perfumaria, maquiagem, corpo e banho, cabelos, skincare, presentes e infantil — 7 departamentos que antes não apareciam juntos em lugar nenhum. A seção corre na horizontal enquanto o visitante rola a página.',
        image: '/projects/lins-perfumaria/departamentos.mp4',
      },
      {
        title: 'Tudo o que a loja vende, no conforto de casa',
        text: 'Busca que acha "malbec" em segundos, filtros por departamento, categoria, marca, linha e faixa de preço, e ordenação por valor. O catálogo fica no ar depois que a loja fecha: dá para comparar, ver o tamanho em ml e voltar no dia seguinte. E cada filtro vira um link — a vendedora manda "todos os kits até R$ 100" numa mensagem.',
        image: '/projects/lins-perfumaria/catalogo.mp4',
      },
      {
        title: 'Do catálogo ao WhatsApp da loja certa',
        text: 'O cliente junta vários produtos na sacola, vê o total calculado e, na primeira compra, toca na cidade dele. O site lembra a escolha e abre o WhatsApp daquela filial com o pedido escrito: "Quero fazer este pedido: 2x Malbec Icon, 1x Malbec Magnetic, 1x Combo Floratta. Total: R$ 843,40. Como posso efetuar o pagamento?". Menos perguntas repetidas, mais conversas que começam no fechamento.',
        images: ['/projects/lins-perfumaria/m-pedido.mp4', '/projects/lins-perfumaria/m-pick.webp'],
      },
      {
        title: 'Uma empresa, cinco cidades, uma porta de entrada',
        text: 'Cada loja com endereço, horário, WhatsApp e botão "Como chegar" no Google Maps. O dono cadastra o produto uma vez e ele aparece para clientes de todas as cidades. Abrir a sexta filial é preencher cidade e WhatsApp no painel — o site, o rodapé e a escolha de loja se atualizam sozinhos. Perfumes, preços, promoções e banners também: o dono muda tudo por um painel no celular, sem depender de programador.',
        image: '/projects/lins-perfumaria/lojas.webp',
      },
      {
        title: 'De uma mala perfumada a cinco lojas',
        text: 'Natura e O Boticário têm sites próprios; o diferencial da Lins é preço, atendimento e presença local. A história surge palavra por palavra com a rolagem, seguida dos números e dos prêmios reais — Destaque Empresarial em Lage Grande e 2 anos no Transformadores da Beleza O Boticário.',
        image: '/projects/lins-perfumaria/historia.mp4',
      },
      {
        title: 'Prova social que vem da própria loja',
        text: 'Frases de clientes de verdade e os posts do Instagram da Lins aparecem dentro do site. Quem chega desconfiado vê que outras pessoas da mesma cidade já compram ali.',
        image: '/projects/lins-perfumaria/ig.webp',
      },
    ],
    ticker: [
      '5 lojas, um site',
      '255 produtos reais',
      '7 departamentos',
      'Pedido no WhatsApp',
      'Loja mais perto',
      'Sem cadastro',
      'Busca e filtros',
      'Painel pelo celular',
      'Natura',
      'O Boticário',
      'Beleza que encanta',
      'Preços que surpreendem',
    ],
    carousel: {
      title: 'Tour pelo site',
      text: 'Arraste para ver o topo com o arco, os destaques, as marcas, a história, os números, as lojas, o catálogo com busca e o convite final.',
      images: [
        '/projects/lins-perfumaria/hero.webp',
        '/projects/lins-perfumaria/destaques.webp',
        '/projects/lins-perfumaria/marcas.webp',
        '/projects/lins-perfumaria/historia.webp',
        '/projects/lins-perfumaria/numeros.webp',
        '/projects/lins-perfumaria/lojas.webp',
        '/projects/lins-perfumaria/catalogo.webp',
        '/projects/lins-perfumaria/busca.webp',
        '/projects/lins-perfumaria/final.webp',
      ],
    },
    mobile: {
      title: 'A mesma vitrine, no celular',
      text: 'O cliente vem do Instagram e do WhatsApp com o celular na mão. Veja como ele navega pela vitrine e encontra o produto usando só o polegar.',
      video: '/projects/lins-perfumaria/celular.mp4',
      poster: '/projects/lins-perfumaria/celular.webp',
      images: [
        '/projects/lins-perfumaria/m-home.webp',
        '/projects/lins-perfumaria/m-pick.webp',
      ],
    },
    fullBleed: {
      image: '/projects/lins-perfumaria/final.webp',
    },
    results: {
      text: 'Uma rede que cresceu para cinco cidades passa a ter presença à altura: um endereço próprio que não depende do algoritmo, um link da bio que vende e pedidos que chegam organizados na loja certa. Próximos passos: domínio próprio, Google Meu Negócio com o link do site e medir pedidos por loja, ticket médio e buscas mais feitas.',
      stats: [
        { value: '5', label: 'Lojas atendidas por um só site' },
        { value: '255', label: 'Produtos reais com foto oficial' },
        { value: '7', label: 'Departamentos' },
        { value: '3', label: 'Marcas · Natura, O Boticário, Quem Disse, Berenice?' },
        { value: '18,7 mil', label: 'Seguidores levados para o site' },
        { value: '0', label: 'Cadastro para comprar' },
      ],
    },
  },

  /* ──────────────────────────── MÓVEIS PLANEJADOS ──────────────────────── */
  'moveis-planejados': {
    overview: {
      text: 'Feito para quem atende poucos clientes por mês, trabalha de casa ou da oficina e precisa parecer profissional sem pagar por software de fábrica. O sistema cobre o caminho inteiro de uma venda: montar o móvel, mostrar ao cliente, calcular o preço e o corte, enviar a proposta e acompanhar a obra.',
      role: 'Produto · UX · Front-end · Back-end',
      timeline: '2026',
      platform: 'Web · funciona no navegador',
    },
    structure: {
      title: 'Montar, mostrar, orçar',
      text: 'Cliente demora a receber resposta: o móvel sai pronto a partir de um modelo, em minutos. Cliente não consegue imaginar o resultado: 3D, cenário pronto e até a foto da casa dele. Orçamento no chute: preço calculado com os valores do próprio marceneiro. Chapa desperdiçada: plano de corte automático. Proposta sem padrão: PDF com a marca dele e aprovação por link.',
      image: '/projects/moveis-planejados/seletor.webp',
    },
    visual: {
      title: 'Feito para quem nunca usou programa de projeto',
      text: 'A tela segue a ordem do trabalho real em quatro passos — Montar, Preços, Ambiente e Proposta — e cada área tem um botão de ajuda com o passo a passo. Linguagem de oficina, nada de termo técnico: lateral, tampo, porta, chapa, fita de borda.',
      images: [
        '/projects/moveis-planejados/ed-3d.webp',
        '/projects/moveis-planejados/precos.webp',
      ],
    },
    features: [
      {
        title: 'Começar de um modelo, não do zero',
        text: '95 modelos prontos em 8 famílias — guarda-roupa, armário, cozinha, sala, quarto, banheiro, escritório e personalizado — cada um com foto de referência e medidas realistas. O marceneiro escolhe o mais parecido com o pedido, troca as medidas e as cores, e o móvel já nasce com todas as peças.',
        image: '/projects/moveis-planejados/seletor-cozinha.webp',
      },
      {
        title: 'O cliente mandou uma foto? O sistema começa por ela',
        text: 'Muito pedido chega como foto da internet ou um rabisco no papel. O marceneiro envia a imagem e a inteligência artificial escolhe o modelo mais parecido, estima as medidas e sugere as cores. Ele confere, ajusta o que precisar e segue — a IA dá a largada, quem decide é o profissional.',
        image: '/projects/moveis-planejados/seletor-3d.webp',
      },
      {
        title: 'Ver o móvel antes de cortar a primeira chapa',
        text: 'O móvel aparece em 3D e em desenho de frente, e muda na hora a cada medida, cor ou puxador trocado. Dá para girar, abrir portas e gavetas e até separar o móvel para mostrar cada peça. Mais de 30 acabamentos e objetos de decoração dão noção de tamanho.',
        image: '/projects/moveis-planejados/montagem-3d.mp4',
      },
      {
        title: 'Guarda-roupa de parede a parede em poucos cliques',
        text: 'Para móveis grandes, o marceneiro só diz quantas colunas são e o que vai em cada espaço: nicho, cabideiro, gavetas ou porta. O sistema desenha, calcula cada peça e já mostra quantas chapas vai gastar. Uma cozinha em L vira dois módulos no mesmo projeto.',
        image: '/projects/moveis-planejados/grade.mp4',
      },
      {
        title: 'Preço certo, com os valores dele',
        text: 'O sistema não inventa preço: usa a tabela do próprio marceneiro — chapa, fita, ferragem, mão de obra e margem. Sugere as ferragens que o móvel precisa, mostra o custo e o lucro só para ele e o valor final para o cliente. Acabou o orçamento no chute.',
        image: '/projects/moveis-planejados/precos.webp',
      },
      {
        title: 'Menos chapa no lixo',
        text: 'O plano de corte encaixa as peças nas chapas para aproveitar ao máximo, mostra quantas chapas comprar e quantos metros de fita de borda usar. Sai em PDF para a oficina, com etiquetas, e em arquivo para máquina de corte.',
        image: '/projects/moveis-planejados/ed-corte.webp',
      },
      {
        title: 'O cliente vê o móvel na casa dele',
        text: 'O móvel entra num cenário pronto — sala, cozinha, quarto, banheiro ou escritório — ou sobre a foto do ambiente do cliente, podendo ser girado e posicionado. É a diferença entre o cliente imaginar e o cliente ver.',
        image: '/projects/moveis-planejados/cenario-cozinha.webp',
      },
      {
        title: 'Proposta de empresa grande, aprovada por link',
        text: 'Uma proposta em PDF com a marca do marceneiro, peças, valores, prazo, forma de pagamento e garantia — com o texto de apresentação escrito pela IA. O cliente recebe um link, vê o projeto e responde ali mesmo: aprova ou pede ajuste. O marceneiro vê a resposta no sistema.',
        image: '/projects/moveis-planejados/proposta.webp',
      },
      {
        title: 'O negócio organizado num lugar só',
        text: 'Cadastro de clientes, agenda de visita, medição, corte, montagem e entrega, e o controle do que já entrou de dinheiro em cada obra. Planos mensais e anuais com pagamento recorrente pelo Mercado Pago, e um modo grátis para testar sem cadastro.',
        image: '/projects/moveis-planejados/planos.webp',
      },
    ],
    ticker: [
      '95 modelos prontos',
      'Móvel em 3D',
      'Foto vira projeto',
      'Plano de corte',
      'Preço com os seus valores',
      'Proposta em PDF',
      'Aprovação por link',
      'Cliente no ambiente',
      'Agenda de obras',
      'Funciona no navegador',
    ],
    carousel: {
      title: 'Tour pelo sistema',
      text: 'Arraste para ver o caminho de um projeto: a escolha do modelo, o móvel aberto em 3D, a vista de frente, a montagem por colunas, o plano de corte, o orçamento e a proposta para o cliente.',
      images: [
        '/projects/moveis-planejados/seletor.webp',
        '/projects/moveis-planejados/ed-3d-aberto.webp',
        '/projects/moveis-planejados/ilha-3d.webp',
        '/projects/moveis-planejados/ed-2d.webp',
        '/projects/moveis-planejados/grade-1.webp',
        '/projects/moveis-planejados/ed-corte.webp',
        '/projects/moveis-planejados/precos.webp',
        '/projects/moveis-planejados/proposta.webp',
      ],
    },
    fullBleed: {
      image: '/projects/moveis-planejados/cenario-cozinha.webp',
    },
    results: {
      text: 'O que levava dias entre caderno, calculadora e mensagem agora sai numa conversa: o marceneiro monta o móvel na frente do cliente, mostra em 3D, dá o preço com segurança e envia a proposta na hora. E por trás, cerca de 250 verificações automáticas garantem que todos os modelos montam certo a cada atualização.',
      stats: [
        { value: '95', label: 'Modelos prontos em 8 famílias' },
        { value: '30+', label: 'Acabamentos e cores' },
        { value: '~250', label: 'Verificações automáticas' },
        { value: '4', label: 'Passos · montar, preços, ambiente, proposta' },
        { value: '1', label: 'Projeto vira 3D, corte, orçamento e proposta' },
        { value: 'R$ 0', label: 'Para testar, sem cadastro' },
      ],
    },
  },
}

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null
}
