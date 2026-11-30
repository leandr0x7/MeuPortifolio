/* ============================================================================
   ARSENAL DE CORES — paletas prontas por nicho
   Cada linha: [nome, nicho, tema, [fundo, superfície, texto, texto suave, primária, destaque], fontes, por que funciona]
   - fundo: cor de fundo da página      - superfície: cards, seções alternadas
   - texto / texto suave: títulos e parágrafos
   - primária: botões e links principais - destaque: detalhes, selos, ícones
   Para adicionar: copie uma linha e troque os valores. O nicho novo aparece sozinho no filtro.
   ========================================================================== */
window.PALETAS = [
  /* ---------- Alimentação ---------- */
  ['Brasa', 'Hamburgueria', 'escuro', ['#120d0a', '#1f1612', '#fff4e8', '#b8a593', '#ff5a1f', '#ffc53d'], 'Anton + Inter', 'Laranja de fogo sobre marrom quase preto lembra a chapa e abre o apetite.'],
  ['Smash', 'Hamburgueria', 'claro', ['#fff8ec', '#ffe9c7', '#2b1406', '#7a5539', '#d7261e', '#2b1406'], 'Bebas Neue + DM Sans', 'Vermelho ketchup e mostarda clara: divertido, popular e com cara de cardápio.'],
  ['Trattoria', 'Restaurante', 'claro', ['#f7f1e6', '#ece2cf', '#26221c', '#6e6455', '#8c2f1e', '#5d6b3a'], 'Cormorant Garamond + Lato', 'Terracota e oliva sobre linho: cozinha artesanal, vinho e mesa posta.'],
  ['Noir Gastronomia', 'Restaurante', 'escuro', ['#0e0e0c', '#1a1916', '#f2ede3', '#9c958a', '#c9a45c', '#7a1e2c'], 'Playfair Display + Inter', 'Dourado e bordô no escuro: alta gastronomia, ambiente à luz de velas.'],
  ['Forno a lenha', 'Pizzaria', 'claro', ['#fffaf2', '#f6e8d4', '#2a1a10', '#7d6450', '#c8321c', '#2f7d32'], 'Fraunces + Inter', 'As três cores da Itália suavizadas sobre massa clara, sem parecer bandeira.'],
  ['Grão torrado', 'Cafeteria', 'claro', ['#f4ede4', '#e7dbcc', '#2a1d14', '#7b6553', '#6b3f22', '#c98b4b'], 'DM Serif Display + DM Sans', 'Tons de café com leite: aconchego, manhã e cheiro de torra.'],
  ['Espresso', 'Cafeteria', 'escuro', ['#15100c', '#221a14', '#f3e9dc', '#a8978a', '#d9a066', '#8fb48a'], 'Fraunces + Manrope', 'Fundo cor de grão com caramelo e um verde-folha para frescor.'],
  ['Algodão-doce', 'Confeitaria & Doceria', 'claro', ['#fff6f8', '#ffe3ea', '#3d1f2b', '#8a6371', '#e4577f', '#7cc6c1'], 'Pacifico + Nunito', 'Rosa e menta claros: delicado, festivo e feito à mão.'],
  ['Chocolate belga', 'Confeitaria & Doceria', 'escuro', ['#1b0f0b', '#2a1a14', '#fbeee4', '#b79c8c', '#e8a3b6', '#d9a066'], 'Playfair Display + Nunito Sans', 'Chocolate amargo com rosa e caramelo: doceria premium e presenteável.'],
  ['Pedido rápido', 'Delivery', 'claro', ['#ffffff', '#f3f5f7', '#111418', '#5c6670', '#ea1d2c', '#ffb800'], 'Poppins + Inter', 'Vermelho de urgência com amarelo de oferta: botão de pedir sempre em evidência.'],

  /* ---------- Beleza e saúde ---------- */
  ['Navalha', 'Barbearia', 'escuro', ['#0d0d0d', '#1a1a1a', '#f1eee8', '#9a958c', '#c8a25a', '#8b2a2a'], 'Oswald + Inter', 'Preto, couro e dourado envelhecido: tradição masculina e capricho.'],
  ['Vintage pole', 'Barbearia', 'claro', ['#f3efe6', '#e5ded0', '#1d2a3a', '#5f6b78', '#b3261e', '#1d2a3a'], 'Rye + Work Sans', 'O vermelho e o azul do poste de barbeiro em versão clássica e sóbria.'],
  ['Blush', 'Salão de beleza', 'claro', ['#fdf7f4', '#f6e6df', '#3a2a2a', '#7a6260', '#c97b7b', '#d9b08c'], 'Cormorant + Jost', 'Nude e rosé: feminino, acolhedor e sofisticado sem exagero.'],
  ['Lumière', 'Estética & Saúde', 'claro', ['#f5efe6', '#ebe1d4', '#2d2621', '#6e6157', '#c98f7c', '#a9b5a0'], 'Cormorant Garamond + Manrope', 'Creme, rosé e sálvia: pele saudável, natural e cuidado premium.'],
  ['Clean Skin', 'Estética & Saúde', 'claro', ['#fbfbf9', '#eef1ee', '#1f2a2a', '#66706e', '#3d8f86', '#e7c3b0'], 'Instrument Serif + Inter', 'Verde-água clínico com pêssego: técnica e confiança com toque humano.'],
  ['Sorriso', 'Odontologia', 'claro', ['#f7fbff', '#e6f1fb', '#0f2740', '#53677d', '#1f7ae0', '#37c6b0'], 'Plus Jakarta Sans + Inter', 'Azul de limpeza com turquesa: higiene, tecnologia e leveza.'],
  ['Clínica premium', 'Odontologia', 'escuro', ['#0b1620', '#13222f', '#eef5fb', '#8ea3b5', '#6fc3df', '#d8c3a5'], 'Sora + Inter', 'Azul-petróleo escuro com champanhe: odontologia estética de alto padrão.'],
  ['Prontuário', 'Clínica médica', 'claro', ['#ffffff', '#f1f6f8', '#0e2433', '#5a6b77', '#0a7ea4', '#2bb673'], 'IBM Plex Sans + IBM Plex Sans', 'Azul hospitalar e verde de saúde: seriedade, clareza e cuidado.'],
  ['Acolher', 'Psicologia', 'claro', ['#f8f5f0', '#ece6dc', '#2e3230', '#62655f', '#7b9e89', '#d9a48f'], 'Lora + Nunito Sans', 'Verde-acinzentado e terracota suave: calma, segurança e escuta.'],
  ['Horta', 'Nutrição', 'claro', ['#fbfaf4', '#eef1e2', '#22301f', '#677060', '#4f8a3a', '#f0a43a'], 'Fraunces + Inter', 'Verde de folha e laranja de fruta: comida de verdade e energia.'],
  ['Pulso', 'Fitness & Academia', 'escuro', ['#0a0a0b', '#161618', '#f5f5f5', '#9a9a9f', '#d4ff3d', '#ff3d3d'], 'Anton + Inter', 'Preto com verde-limão elétrico: intensidade, suor e resultado.'],
  ['Cross', 'Fitness & Academia', 'escuro', ['#101114', '#1b1d22', '#f2f3f5', '#9097a3', '#ff6a00', '#2ec4ff'], 'Bebas Neue + Barlow', 'Laranja de esforço e azul de recuperação: treino funcional e comunidade.'],
  ['Respira', 'Yoga & Bem-estar', 'claro', ['#f6f3ee', '#e9e4da', '#34302b', '#6b6459', '#a3866a', '#8ca89a'], 'Cormorant + Karla', 'Areia, argila e eucalipto: equilíbrio, natureza e silêncio.'],

  /* ---------- Serviços profissionais ---------- */
  ['Toga', 'Advocacia', 'escuro', ['#0c1118', '#151c26', '#eef1f5', '#8f9aa8', '#b8925a', '#5b7aa6'], 'Playfair Display + Source Sans 3', 'Azul-marinho profundo e dourado: autoridade, tradição e discrição.'],
  ['Pareceres', 'Advocacia', 'claro', ['#f7f5f0', '#ebe7dd', '#1b2330', '#5c6573', '#1f3a5f', '#9c7a3c'], 'Libre Baskerville + Inter', 'Papel e tinta: escritório sério, claro e confiável.'],
  ['Balanço', 'Contabilidade', 'claro', ['#ffffff', '#f2f5f9', '#14213d', '#5b6478', '#1d4ed8', '#16a34a'], 'Manrope + Inter', 'Azul de confiança com verde de lucro: números organizados.'],
  ['Chave na mão', 'Imobiliária', 'claro', ['#fbfaf7', '#f0ece4', '#1d2321', '#646a66', '#1f5f4a', '#c59d5f'], 'DM Serif Display + Inter', 'Verde-garrafa e dourado: patrimônio, segurança e alto padrão.'],
  ['Cobertura', 'Imobiliária', 'escuro', ['#0e0f10', '#191b1d', '#f3f1ec', '#9a978f', '#d6b47a', '#6f8f8a'], 'Cormorant Garamond + Manrope', 'Grafite e champanhe: lançamentos de luxo e vista para o mar.'],
  ['Concreto', 'Arquitetura & Interiores', 'claro', ['#f2f1ee', '#e3e1dc', '#1c1c1b', '#6b6a66', '#1c1c1b', '#b5652f'], 'Neue Montreal* + Inter (*ou Inter Tight)', 'Cinza concreto com um único acento de cobre: minimalismo e material.'],
  ['Madeira e linho', 'Arquitetura & Interiores', 'claro', ['#f6f1ea', '#e8dfd2', '#2b2520', '#776b60', '#8a5a3b', '#6d7a5c'], 'Fraunces + Inter', 'Tons quentes de madeira e verde-musgo: casa aconchegante e autoral.'],
  ['Canteiro', 'Construção & Reformas', 'claro', ['#ffffff', '#f4f4f2', '#1b1b1b', '#5e5e5a', '#f2a900', '#1b1b1b'], 'Archivo Black + Inter', 'Amarelo de obra com preto: força, segurança e execução.'],
  ['Painel solar', 'Energia solar', 'claro', ['#f8fbff', '#e8f2fb', '#0d2436', '#55697b', '#0a6cbd', '#ffb400'], 'Sora + Inter', 'Azul do painel e amarelo do sol: economia e tecnologia limpa.'],
  ['Motor', 'Automotivo & Oficina', 'escuro', ['#0d0e10', '#18191c', '#f1f2f4', '#9195a0', '#e10600', '#c7ccd4'], 'Rajdhani + Inter', 'Preto, vermelho de pista e cromado: potência e precisão.'],
  ['Colheita', 'Agro', 'claro', ['#f9f7ef', '#ece7d4', '#23301c', '#68705a', '#3f7d2c', '#d9a21b'], 'Bitter + Inter', 'Verde de lavoura e amarelo de grão: produção e tradição do campo.'],

  /* ---------- Comércio e moda ---------- */
  ['Ouro 18k', 'Joalheria', 'claro', ['#f3f3f1', '#e7e7e4', '#2b2c2b', '#6c6d6a', '#3a3b39', '#b8913c'], 'Bodoni Moda + Jost', 'Base neutra para o dourado das peças brilhar sozinho.'],
  ['Vitrine noturna', 'Joalheria', 'escuro', ['#0b0b0c', '#161617', '#f4f1ea', '#9b968c', '#d4b06a', '#9fb7c9'], 'Cormorant Garamond + Jost', 'Preto de veludo com ouro e um azul-diamante: joias de alto padrão.'],
  ['Ateliê', 'Moda feminina', 'claro', ['#faf6f2', '#efe6de', '#2a2523', '#7a6f69', '#b0614c', '#c7a27c'], 'Playfair Display + Jost', 'Terracota e caramelo sobre off-white: elegância descontraída.'],
  ['Street', 'Moda masculina', 'escuro', ['#0b0b0b', '#171717', '#f2f2f2', '#9a9a9a', '#ff4d00', '#f2f2f2'], 'Anton + Inter', 'Preto e laranja de impacto: streetwear, presença e atitude.'],
  ['Alfaiataria', 'Moda masculina', 'claro', ['#f4f1ec', '#e6e0d6', '#1c2230', '#5f6472', '#1c2230', '#a8865a'], 'Cormorant + Inter', 'Azul-marinho de terno e caramelo de couro: clássico e bem-vestido.'],
  ['Amarelo vitrine', 'Perfumaria & Cosméticos', 'claro', ['#fffaf0', '#fff1c4', '#141414', '#5d5a52', '#f9c903', '#141414'], 'Anton + Great Vibes', 'Amarelo de sacola e preto de cartaz: varejo popular que chama atenção.'],
  ['Essência', 'Perfumaria & Cosméticos', 'escuro', ['#120f14', '#1e1922', '#f5eff7', '#a397a8', '#c9a0dc', '#e2c08d'], 'Italiana + Manrope', 'Ameixa escura, lilás e dourado: fragrância, mistério e luxo.'],
  ['Carrinho cheio', 'E-commerce', 'claro', ['#ffffff', '#f5f6f8', '#121417', '#5b616b', '#2563eb', '#f59e0b'], 'Inter + Inter', 'Base limpa, azul de confiança e laranja de oferta: converte sem distrair.'],
  ['Petshop feliz', 'Pet shop & Veterinária', 'claro', ['#fffcf5', '#fff0d6', '#2b2118', '#7a6a5a', '#ff8a3d', '#3db5a6'], 'Baloo 2 + Nunito', 'Laranja alegre e turquesa: carinho, brincadeira e saúde animal.'],
  ['Clínica vet', 'Pet shop & Veterinária', 'claro', ['#f7fbfa', '#e4f2ef', '#14302b', '#58706b', '#1f8a78', '#f2b84b'], 'Nunito + Nunito Sans', 'Verde veterinário com amarelo acolhedor: cuidado profissional e afeto.'],

  /* ---------- Educação, fé e eventos ---------- */
  ['Lousa', 'Escola & Cursos', 'claro', ['#f8fafc', '#e8eef6', '#0f1b2d', '#566479', '#1e4fd8', '#f97316'], 'Lexend + Inter', 'Azul institucional e laranja de energia: aprendizado sério e motivador.'],
  ['Turma', 'Escola & Cursos', 'escuro', ['#0b1020', '#141b33', '#eef2ff', '#94a0c3', '#7c5cff', '#22d3ee'], 'Sora + Inter', 'Roxo e ciano no escuro: curso de tecnologia, gamificação e futuro.'],
  ['Recreio', 'Infantil', 'claro', ['#fffdf7', '#fff1d0', '#26324a', '#6a7490', '#ff6b6b', '#4dabf7'], 'Fredoka + Nunito', 'Cores primárias suaves: brincadeira com segurança e organização.'],
  ['Santuário', 'Igreja', 'claro', ['#f9f7f3', '#eee9df', '#1f2433', '#616779', '#2c3e70', '#c9a44c'], 'Cinzel + Lato', 'Azul profundo e dourado: reverência, esperança e comunhão.'],
  ['Comunidade', 'Igreja', 'escuro', ['#0e1116', '#181d25', '#f2f4f8', '#949bab', '#f5b942', '#6aa6ff'], 'Montserrat + Inter', 'Escuro com luz âmbar: igreja jovem, culto e transmissão ao vivo.'],
  ['Para sempre', 'Casamento & Eventos', 'claro', ['#fbf8f4', '#f1eae1', '#2f2a26', '#6c635b', '#a8836a', '#9aaa94'], 'Pinyon Script + Cormorant', 'Nude, bege e sálvia: romântico, atemporal e leve.'],
  ['Festa', 'Casamento & Eventos', 'escuro', ['#100c18', '#1c1527', '#f7f2ff', '#a99cbd', '#ff3d8b', '#ffd23d'], 'Syne + Inter', 'Pink e amarelo no roxo escuro: balada, aniversário e celebração.'],
  ['Película', 'Fotografia', 'claro', ['#f5f2e8', '#e9e4d6', '#2f3a40', '#5f676b', '#647b86', '#c79f6e'], 'Cormorant Garamond + Inter', 'Creme de papel e azul-ardósia: estética de álbum impresso e filme.'],
  ['Câmara escura', 'Fotografia', 'escuro', ['#0b0b0b', '#161616', '#efefef', '#8f8f8f', '#efefef', '#e5484d'], 'Instrument Serif + Inter', 'Preto e branco com um vermelho de luz de revelação: a foto é a cor.'],
  ['Pé na areia', 'Turismo & Hotelaria', 'claro', ['#fbf8f2', '#efe6d6', '#173038', '#5f7177', '#0f7c8c', '#f2a65a'], 'DM Serif Display + Inter', 'Mar turquesa e pôr do sol: férias, descanso e experiência.'],
  ['Pousada serrana', 'Turismo & Hotelaria', 'escuro', ['#0f1311', '#18201c', '#eff2ee', '#929b94', '#c6a26a', '#5f8f6e'], 'Fraunces + Manrope', 'Verde de mata e madeira à noite: lareira, vinho e montanha.'],
  ['Palco', 'Música & Shows', 'escuro', ['#07070a', '#121218', '#f4f4f8', '#8f90a0', '#b14bff', '#00e0ff'], 'Monument* + Inter (*ou Syne)', 'Roxo e ciano neon no preto: show, festival e luz de palco.'],

  /* ---------- Tecnologia e digital ---------- */
  ['Aurora', 'SaaS & IA', 'escuro', ['#05060a', '#0e1018', '#f5f7ff', '#9aa3b8', '#7c5cff', '#22d3ee'], 'Inter Tight + Inter', 'Roxo e ciano com brilho: IA, inovação e produto moderno.'],
  ['Clean SaaS', 'SaaS & IA', 'claro', ['#ffffff', '#f5f6fa', '#0f172a', '#5b6476', '#4f46e5', '#06b6d4'], 'Geist* + Inter (*ou Inter Tight)', 'Branco com índigo: produto confiável, claro e fácil de usar.'],
  ['Cofre', 'Fintech & Investimentos', 'escuro', ['#06100c', '#0e1b16', '#effaf5', '#8fa79c', '#2ee59d', '#f5c451'], 'Sora + Inter', 'Verde de dinheiro e dourado no escuro: crescimento e segurança.'],
  ['Conta digital', 'Fintech & Investimentos', 'claro', ['#ffffff', '#f3f6f9', '#0b1b2b', '#56657a', '#0052ff', '#00c389'], 'Manrope + Inter', 'Azul de banco digital e verde de aprovado: simples e confiável.'],
  ['Estúdio', 'Agência criativa', 'escuro', ['#09090a', '#141416', '#f2f0ea', '#8d8b85', '#d4ff3d', '#ff5c35'], 'Bricolage Grotesque + Inter', 'Preto com limão e laranja: ousadia, criatividade e portfólio forte.'],
  ['Editorial', 'Agência criativa', 'claro', ['#f1ede6', '#e4ded4', '#111111', '#615d57', '#111111', '#ff4f1f'], 'Instrument Serif + Inter', 'Papel e tinta com um laranja pontual: revista, branding e autoria.'],
  ['Lançamento', 'Infoproduto', 'escuro', ['#08070d', '#14121e', '#f6f4ff', '#a09cb8', '#ffd23d', '#8b5cf6'], 'Anton + Inter', 'Amarelo de urgência sobre roxo escuro: lançamento, escassez e ação.'],
  ['Mentoria', 'Infoproduto', 'claro', ['#fbfaf7', '#f0ece4', '#16181d', '#5f636b', '#16181d', '#e0a526'], 'Fraunces + Inter', 'Preto e dourado sobre off-white: autoridade e alto valor percebido.'],
  ['Arcade', 'Games & eSports', 'escuro', ['#07060b', '#120f1c', '#f5f3ff', '#9d97b7', '#00ff9c', '#ff2e88'], 'Orbitron + Rajdhani', 'Verde e pink neon: games, competição e energia.'],
]
