/*
 * Conta e assinatura do Arsenal 2x7. O conteúdo pago mora no banco e só sai para
 * assinante ou administrador (regras em supabase/arsenal.sql); aqui é só a tela.
 * O login é o mesmo do resto do site.
 */
const PRECO = 'R$ 19,97'; // o valor cobrado de verdade fica em supabase/functions/assinatura/index.ts
const WHATS = 'https://wa.me/5581991436201?text=' + encodeURIComponent('Olá! Preciso de ajuda com minha conta do Arsenal 2x7.');
const banco = supabase.createClient('https://aofodhmxmqkpwxqlkeno.supabase.co', 'sb_publishable_GVDfIggLWQD2VB92VEwpvA_BU_AvG7q');
const conta = $('#conta'), corpo = $('#conta-corpo');
const dataBR = d => new Date(d).toLocaleDateString('pt-BR');
const ativa = a => !!a?.valido_ate && new Date(a.valido_ate) > new Date();

const sessao = async () => (await banco.auth.getSession()).data.session;

async function chamar(acao, extra = {}) {
  const { data, error } = await banco.functions.invoke('assinatura', { body: { acao, ...extra } });
  if (!error) return data;
  const r = await error.context?.json?.().catch(() => null);
  throw new Error(r?.erro ?? 'Não foi possível falar com o servidor. Tente de novo em instantes.');
}

async function minhaAssinatura(id) {
  const { data, error } = await banco.from('assinaturas').select('status, valido_ate').eq('user_id', id).maybeSingle();
  if (error) throw error;
  return data;
}

const guardados = {};
/* Só no computador do Leandro (npm run dev): tudo aberto, lido de arsenal-pago/, pasta que não vai
   para o git nem para o site. Publicado, esse arquivo não existe e vale a regra da assinatura. */
const tudoAberto = location.hostname === 'localhost'
  ? fetch('/arsenal-pago/conteudo.json').then(r => r.json()).then(l => { l.forEach(c => { guardados[c.id] = c; }); return true; }).catch(() => false)
  : Promise.resolve(false);

/* Pergunta silenciosa, para abrir o elemento já liberado sem mostrar janela a quem só está olhando */
const temAcesso = async () => {
  if (await tudoAberto) return true;
  const s = await sessao();
  if (!s) return false;
  const [{ data: admin }, { data: assinante }] = await Promise.all([banco.rpc('is_admin'), banco.rpc('is_assinante')]);
  return !!(admin || assinante);
};

/* Conteúdo pago de um elemento. null = sem acesso (e a janela da conta já abriu). */
async function conteudoPago(id) {
  await tudoAberto;
  if (guardados[id]) return guardados[id];
  const s = await sessao();
  if (!s) { abrirConta(); return null; }
  const ler = async () => {
    const { data, error } = await banco.from('arsenal_conteudo').select('prompt, estudo, exercicio, codigo').eq('id', id).maybeSingle();
    if (error) throw error;
    return data;
  };
  let c = await ler();
  if (!c) { // venceu? pode ter sido renovada: confere no Mercado Pago antes de barrar
    const a = await minhaAssinatura(s.user.id);
    if (a && !ativa(a) && ativa(await chamar('conferir').catch(() => null))) c = await ler();
  }
  if (!c) { abrirConta(); return null; }
  return guardados[id] = c;
}

/* ---------- janela da conta ---------- */
let modo = 'criar';

const telaEntrar = () => `
  <h2>${modo === 'criar' ? 'Crie sua conta' : 'Entre na sua conta'}</h2>
  <p class="muted">${modo === 'criar' ? `Assinatura de ${PRECO} por mês. Primeiro a conta, depois o pagamento.` : 'Use o e-mail e a senha do seu cadastro.'}</p>
  <form id="f-entrar">
    <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
    <label>Senha<input name="senha" type="password" minlength="8" autocomplete="${modo === 'criar' ? 'new-password' : 'current-password'}" required></label>
    <p class="erro" role="alert"></p>
    <button class="btn primary">${modo === 'criar' ? 'Criar conta' : 'Entrar'}</button>
  </form>
  <p class="muted"><button class="elo" data-modo>${modo === 'criar' ? 'Já tenho conta' : 'Ainda não tenho conta'}</button> · <a class="elo" href="${WHATS}" target="_blank" rel="noopener">Preciso de ajuda</a></p>`;

const telaAssinar = email => `
  <h2>Assine o Arsenal 2x7</h2>
  <p class="preco"><b>${PRECO}</b> por mês</p>
  <ul class="vantagens">
    <li>Todos os ${CATALOG.length} elementos liberados</li>
    <li>Código pronto, prompt fiel e estudo de cada animação</li>
    <li>Novos elementos incluídos enquanto a assinatura estiver ativa</li>
    <li>Cancele aqui mesmo, quando quiser</li>
  </ul>
  <form id="f-assinar">
    <label>E-mail da sua conta no Mercado Pago<input name="email" type="email" value="${esc(email)}" required></label>
    <p class="muted">Precisa ser o mesmo e-mail que você vai usar no pagamento, senão ele é recusado. A cobrança é no cartão de crédito.</p>
    <p class="erro" role="alert"></p>
    <button class="btn primary">Ir para o pagamento</button>
  </form>`;

const telaAtiva = a => `
  <h2>Sua assinatura</h2>
  <p>${a.status === 'cancelled' ? `Cancelada. Você ainda tem acesso até <b>${dataBR(a.valido_ate)}</b>.` : `Ativa. Acesso garantido até <b>${dataBR(a.valido_ate)}</b>, e renova sozinha.`}</p>
  <p class="erro" role="alert"></p>
  <button class="btn" data-${a.status === 'cancelled' ? 'reassinar>Assinar de novo' : 'cancelar>Cancelar assinatura'}</button>`;

const telaAdmin = () => `
  <h2>Administrador</h2>
  <p class="muted">Você tem acesso a tudo. Depois de criar ou editar elementos, envie o arquivo <code>arsenal-pago/conteudo.json</code>.</p>
  <label class="btn primary arquivo">Enviar conteúdo<input id="envio" type="file" accept=".json"></label>
  <p class="erro" role="alert"></p>`;

const aviso = msg => { const e = corpo.querySelector('.erro'); if (e) e.textContent = msg; };

async function abrirConta() {
  corpo.innerHTML = '<p class="muted">Carregando…</p>';
  if (!conta.open) conta.showModal();
  try {
    const s = await sessao();
    if (!s) { corpo.innerHTML = telaEntrar(); return; }
    const { data: admin } = await banco.rpc('is_admin');
    let a = admin ? null : await minhaAssinatura(s.user.id);
    if (a && !ativa(a)) a = await chamar('conferir').catch(() => a); // pagou agora há pouco ou renovou
    corpo.innerHTML = (admin ? telaAdmin() : ativa(a) ? telaAtiva(a) : telaAssinar(s.user.email))
      + `<p class="muted rodape-conta">${esc(s.user.email)} · <button class="elo" data-sair>Sair</button></p>`;
  } catch {
    corpo.innerHTML = '<h2>Sem conexão</h2><p class="muted">Não consegui carregar sua conta. Feche e tente de novo.</p>';
  }
}

corpo.addEventListener('submit', async ev => {
  ev.preventDefault();
  const f = ev.target, b = f.querySelector('.btn'), texto = b.textContent;
  aviso(''); b.disabled = true; b.textContent = 'Um momento…';
  try {
    if (f.id === 'f-entrar') {
      const dados = { email: f.email.value.trim(), password: f.senha.value };
      const { error } = await (modo === 'criar' ? banco.auth.signUp(dados) : banco.auth.signInWithPassword(dados));
      if (error) throw new Error({
        user_already_exists: 'Esse e-mail já tem conta. Toque em "Já tenho conta".',
        invalid_credentials: 'E-mail ou senha não conferem.',
        weak_password: 'Escolha uma senha mais forte, com pelo menos 8 caracteres.',
        email_address_invalid: 'Confira o e-mail digitado.',
        over_request_rate_limit: 'Muitas tentativas seguidas. Espere um minuto.',
      }[error.code] ?? 'Não foi possível entrar agora. Tente de novo.');
      return abrirConta();
    }
    const r = await chamar('assinar', { email: f.email.value.trim() });
    if (r.link) return location.assign(r.link);
    if (ativa(r)) return abrirConta(); // já estava paga
    throw new Error('Sua assinatura existe, mas a última cobrança não passou. Confira o cartão na sua conta do Mercado Pago.');
  } catch (e) { aviso(e.message); }
  b.disabled = false; b.textContent = texto;
});

corpo.addEventListener('click', async ev => {
  const b = ev.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('modo' in d) { modo = modo === 'criar' ? 'entrar' : 'criar'; corpo.innerHTML = telaEntrar(); }
  if ('sair' in d) { await banco.auth.signOut({ scope: 'local' }); location.reload(); }
  if ('reassinar' in d) corpo.innerHTML = telaAssinar((await sessao()).user.email);
  if ('cancelar' in d) {
    if (!('certeza' in d)) { d.certeza = ''; b.textContent = 'Toque de novo para confirmar'; return; }
    b.disabled = true;
    try { await chamar('cancelar'); await abrirConta(); toast('Assinatura cancelada'); }
    catch (e) { b.disabled = false; aviso(e.message); }
  }
});

corpo.addEventListener('change', async ev => {
  if (ev.target.id !== 'envio' || !ev.target.files[0]) return;
  try {
    const linhas = JSON.parse(await ev.target.files[0].text()).map(l => ({ ...l, atualizado_em: new Date().toISOString() }));
    const { error } = await banco.from('arsenal_conteudo').upsert(linhas);
    if (error) throw error;
    aviso(`${linhas.length} elementos enviados.`);
  } catch (e) { aviso(`Não enviou: ${e.message}`); }
});

$('#minha-conta').addEventListener('click', abrirConta);
$('#conta-fechar').addEventListener('click', () => conta.close());
conta.addEventListener('click', ev => { if (ev.target === conta) conta.close(); });

/* ---------- volta do pagamento ---------- */
if (new URLSearchParams(location.search).get('assinatura') === 'retorno') (async () => {
  history.replaceState(null, '', location.pathname);
  if (!await sessao()) return abrirConta();
  conta.showModal();
  corpo.innerHTML = '<h2>Confirmando o pagamento</h2><p class="muted">Leva alguns segundos…</p>';
  for (let i = 0; i < 4; i++) {
    if (ativa(await chamar('conferir').catch(() => null))) { await abrirConta(); return toast('Acesso liberado ✦'); }
    await new Promise(r => setTimeout(r, 3000));
  }
  corpo.innerHTML = '<h2>Pagamento em análise</h2><p class="muted">O Mercado Pago ainda não confirmou. Assim que confirmar, o acesso abre sozinho: volte aqui e abra "Minha conta" em alguns minutos.</p>';
})();
