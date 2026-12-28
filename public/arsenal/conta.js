/*
 * Conta e compra do Arsenal 2x7. O conteúdo pago mora no banco e só sai para
 * quem comprou ou administrador (regras em supabase/arsenal.sql); aqui é só a tela.
 * O login é o mesmo do resto do site.
 */
const PRECO = 'R$ 47,90'; // o valor cobrado de verdade fica em supabase/functions/compra/index.ts
const WHATS = 'https://wa.me/5581991436201?text=' + encodeURIComponent('Olá! Preciso de ajuda com minha conta do Arsenal 2x7.');
const banco = supabase.createClient('https://aofodhmxmqkpwxqlkeno.supabase.co', 'sb_publishable_GVDfIggLWQD2VB92VEwpvA_BU_AvG7q');
const conta = $('#conta'), corpo = $('#conta-corpo');
const dataBR = d => new Date(d).toLocaleDateString('pt-BR');

const sessao = async () => (await banco.auth.getSession()).data.session;

async function chamar(acao) {
  const { data, error } = await banco.functions.invoke('compra', { body: { acao } });
  if (!error) return data;
  const r = await error.context?.json?.().catch(() => null);
  throw new Error(r?.erro ?? 'Não foi possível falar com o servidor. Tente de novo em instantes.');
}

async function minhaCompra(id) {
  const { data, error } = await banco.from('compras').select('pago_em').eq('user_id', id).maybeSingle();
  if (error) throw error;
  return data;
}

const guardados = {};
/* Só no computador do Leandro (npm run dev): tudo aberto, lido de arsenal-pago/, pasta que não vai
   para o git nem para o site. Publicado, esse arquivo não existe e só abre para quem comprou. */
const tudoAberto = location.hostname === 'localhost'
  ? fetch('/arsenal-pago/conteudo.json').then(r => r.json()).then(l => { l.forEach(c => { guardados[c.id] = c; }); return true; }).catch(() => false)
  : Promise.resolve(false);

/* Pergunta silenciosa, para abrir o elemento já liberado sem mostrar janela a quem só está olhando */
const temAcesso = async () => {
  if (await tudoAberto) return true;
  const s = await sessao();
  if (!s) return false;
  const [{ data: admin }, { data: comprou }] = await Promise.all([banco.rpc('is_admin'), banco.rpc('is_assinante')]);
  return !!(admin || comprou);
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
  if (!c) { // foi pagar e fechou a página (Pix)? confere no Mercado Pago antes de barrar
    const m = await minhaCompra(s.user.id);
    if (m && !m.pago_em && (await chamar('conferir').catch(() => null))?.pago_em) c = await ler();
  }
  if (!c) { abrirConta(); return null; }
  return guardados[id] = c;
}

/* ---------- janela da conta ---------- */
let modo = 'criar';

const telaEntrar = () => `
  <h2>${modo === 'criar' ? 'Crie sua conta' : 'Entre na sua conta'}</h2>
  <p class="muted">${modo === 'criar' ? `${PRECO} uma vez só, com acesso vitalício. Primeiro a conta, depois o pagamento.` : 'Use o e-mail e a senha do seu cadastro.'}</p>
  <form id="f-entrar">
    <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
    <label>Senha<input name="senha" type="password" minlength="8" autocomplete="${modo === 'criar' ? 'new-password' : 'current-password'}" required></label>
    <p class="erro" role="alert"></p>
    <button class="btn primary">${modo === 'criar' ? 'Criar conta' : 'Entrar'}</button>
  </form>
  <p class="muted"><button class="elo" data-modo>${modo === 'criar' ? 'Já tenho conta' : 'Ainda não tenho conta'}</button> · <a class="elo" href="${WHATS}" target="_blank" rel="noopener">Preciso de ajuda</a></p>`;

const telaComprar = () => `
  <h2>Acesso vitalício ao Arsenal 2x7</h2>
  <p class="preco"><b>${PRECO}</b> uma vez só</p>
  <ul class="vantagens">
    <li>Todos os ${CATALOG.length} efeitos liberados</li>
    <li>Código pronto, prompt fiel e estudo de cada animação</li>
    <li>Novos efeitos incluídos, sem pagar de novo</li>
    <li>Sem mensalidade</li>
  </ul>
  <form id="f-comprar">
    <p class="muted">Pix, cartão ou saldo, na página do Mercado Pago. Você tem 7 dias para desistir e receber o dinheiro de volta.</p>
    <p class="erro" role="alert"></p>
    <button class="btn primary">Ir para o pagamento</button>
  </form>`;

const COROA = `
  <svg class="coroa" viewBox="0 0 96 66" aria-hidden="true">
    <defs>
      <linearGradient id="prata" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".38" stop-color="#c3c5ca"/><stop offset=".6" stop-color="#83868d"/><stop offset="1" stop-color="#eceef1"/></linearGradient>
      <clipPath id="coroa-forma"><path d="M13 48 6 19l20 13L48 8l22 24 20-13-7 29zM13 52h70v9H13z"/></clipPath>
    </defs>
    <g fill="url(#prata)" stroke="url(#prata)" stroke-width="3" stroke-linejoin="round">
      <path d="M13 48 6 19l20 13L48 8l22 24 20-13-7 29z"/><path d="M13 53h70v8H13z"/>
    </g>
    <path d="M48 8v40h35l7-29-20 13z" fill="#000" opacity=".16"/>
    <g fill="#f4f5f7"><circle cx="6" cy="17" r="4.5"/><circle cx="48" cy="6" r="5.5"/><circle cx="90" cy="17" r="4.5"/></g>
    <g fill="#d4ff3d"><path d="m48 26 6 8-6 8-6-8z"/><circle cx="27" cy="57" r="2.4"/><circle cx="48" cy="57" r="2.4"/><circle cx="69" cy="57" r="2.4"/></g>
    <g clip-path="url(#coroa-forma)"><path class="coroa-brilho" d="M-30 70-8-4H6l-22 74z" fill="#fff" opacity=".85"/></g>
  </svg>`;

const telaPago = (c, email) => `
  <div class="membro">
    ${COROA}
    <h2>${esc(email.split('@')[0])}</h2>
    <p>Acesso vitalício</p>
    <dl><div><dt>Desde</dt><dd>${dataBR(c.pago_em)}</dd></div><div><dt>Liberados</dt><dd>${CATALOG.length} efeitos</dd></div></dl>
  </div>
  <p class="muted membro-nota">Está tudo aberto para você, inclusive os efeitos que ainda vão chegar.</p>`;

const telaAdmin = () => `
  <h2>Administrador</h2>
  <p class="muted">Você tem acesso a tudo. Depois de criar ou editar efeitos, envie o arquivo <code>arsenal-pago/conteudo.json</code>.</p>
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
    let m = admin ? null : await minhaCompra(s.user.id);
    if (m) m = await chamar('conferir').catch(() => m); // pagou agora há pouco, ou foi estornado
    corpo.innerHTML = (admin ? telaAdmin() : m?.pago_em ? telaPago(m, s.user.email) : telaComprar())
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
    const r = await chamar('comprar');
    if (r.link) return location.assign(r.link);
    return abrirConta(); // já estava pago
  } catch (e) { aviso(e.message); }
  b.disabled = false; b.textContent = texto;
});

corpo.addEventListener('click', async ev => {
  const b = ev.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('modo' in d) { modo = modo === 'criar' ? 'entrar' : 'criar'; corpo.innerHTML = telaEntrar(); }
  if ('sair' in d) { await banco.auth.signOut({ scope: 'local' }); location.reload(); }
});

corpo.addEventListener('change', async ev => {
  if (ev.target.id !== 'envio' || !ev.target.files[0]) return;
  try {
    const linhas = JSON.parse(await ev.target.files[0].text()).map(l => ({ ...l, atualizado_em: new Date().toISOString() }));
    const { error } = await banco.from('arsenal_conteudo').upsert(linhas);
    if (error) throw error;
    aviso(`${linhas.length} efeitos enviados.`);
  } catch (e) { aviso(`Não enviou: ${e.message}`); }
});

$('#minha-conta').addEventListener('click', abrirConta);
$('#conta-fechar').addEventListener('click', () => conta.close());
conta.addEventListener('click', ev => { if (ev.target === conta) conta.close(); });

/* ---------- volta do pagamento ---------- */
if (new URLSearchParams(location.search).get('compra') === 'retorno') (async () => {
  history.replaceState(null, '', location.pathname);
  if (!await sessao()) return abrirConta();
  conta.showModal();
  corpo.innerHTML = '<h2>Confirmando o pagamento</h2><p class="muted">Leva alguns segundos…</p>';
  for (let i = 0; i < 4; i++) {
    if ((await chamar('conferir').catch(() => null))?.pago_em) { await abrirConta(); return toast('Acesso liberado ✦'); }
    await new Promise(r => setTimeout(r, 3000));
  }
  corpo.innerHTML = '<h2>Ainda não recebi a confirmação</h2><p class="muted">Se você já pagou, espere alguns minutos e abra "Minha conta": o acesso libera assim que o Mercado Pago confirmar. Se desistiu, nada foi cobrado.</p>';
})();
