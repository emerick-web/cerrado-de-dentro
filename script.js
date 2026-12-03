
/* ===== Utilidades ===== */
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const R=document.documentElement;
// localStorage protegido: se o navegador bloquear, o site continua funcionando
const mem={
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
};

/* ===== Acessibilidade: tema, tamanho da letra, alto contraste, animações ===== */
const P=Object.assign({tema:null,z:1,hc:false,calm:false},mem.get('prefs',{}));
const escuro=()=>(R.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark';
function aplicar(){
  if(P.tema)R.dataset.theme=P.tema;
  R.style.setProperty('--z',P.z);
  R.toggleAttribute('data-hc',P.hc); R.toggleAttribute('data-calm',P.calm);
  $('#tema').setAttribute('aria-pressed',escuro());
  $('#hc').setAttribute('aria-pressed',P.hc); $('#calm').setAttribute('aria-pressed',P.calm);
  $('#zv').textContent=Math.round(P.z*100)+'%';
  mem.set('prefs',P); contraste();
}
$('#abtn').onclick=e=>{const p=$('#a11y');p.hidden=!p.hidden;e.currentTarget.setAttribute('aria-expanded',!p.hidden)};
$('#tema').onclick=()=>{P.tema=escuro()?'light':'dark';aplicar()};
$('#hc').onclick=()=>{P.hc=!P.hc;aplicar()};
$('#calm').onclick=()=>{P.calm=!P.calm;aplicar();auto()};
$('#mais').onclick=()=>{P.z=Math.min(1.5,+(P.z+.125).toFixed(3));aplicar()};
$('#menos').onclick=()=>{P.z=Math.max(1,+(P.z-.125).toFixed(3));aplicar()};
matchMedia('(prefers-color-scheme: dark)').onchange=aplicar;

/* ===== Contraste WCAG calculado ao vivo =====
   Fórmula do W3C: luminância relativa de cada cor, depois (L1+0,05)/(L2+0,05). */
const lum=h=>{const [r,g,b]=[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const razao=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)};
const PARES=[['Texto principal × fundo','--ink','--bg'],['Texto secundário × cartão','--muted','--card'],['Texto do botão × roxo','--on','--pri'],['Links roxos × fundo','--pri','--bg'],['Verde × fundo','--verde','--bg'],['Terra (avisos) × cartão','--solo','--card'],['Amarelo × fundo (só decoração)','--ipe','--bg']];
function contraste(){
  if(!$('#tb'))return;
  const cs=getComputedStyle(R),v=n=>cs.getPropertyValue(n).trim();
  $('#tb').innerHTML=PARES.map(([t,a,b])=>{
    const r=razao(v(a),v(b));
    const n=r>=7?'AAA ✓':r>=4.5?'AA ✓':r>=3?'Só texto grande ou ícones':'✗ Não usar em texto';
    return `<tr><td>${t}</td><td>${v(a)} / ${v(b)}</td><td>${r.toFixed(2).replace('.',',')}:1</td><td>${n}</td></tr>`;
  }).join('');
}

/* ===== Carrossel em JavaScript puro ===== */
let pausado=matchMedia('(prefers-reduced-motion: reduce)').matches,indice=0,temporizador;
const slides=$$('#carIpe .carousel-item'),indicadores=$$('#carIpe [data-slide]');
function ir(n){
  indice=(n+slides.length)%slides.length;
  slides.forEach((el,i)=>el.classList.toggle('active',i===indice));
  indicadores.forEach((el,i)=>{el.classList.toggle('active',i===indice);if(i===indice)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current')});
}
function auto(){
  clearInterval(temporizador);
  const toca=!pausado&&!P.calm;
  if(toca)temporizador=setInterval(()=>ir(indice+1),6500);
  $('#pp').textContent=toca?'Ⅱ Pausar':'▶ Reproduzir';
  $('#pp').setAttribute('aria-pressed',!toca);
}
$('#pp').onclick=()=>{pausado=!pausado;auto()};
$('#carIpe .carousel-control-prev').onclick=()=>{ir(indice-1);auto()};
$('#carIpe .carousel-control-next').onclick=()=>{ir(indice+1);auto()};
indicadores.forEach(b=>b.onclick=()=>{ir(Number(b.dataset.slide));auto()});
$('#carIpe').tabIndex=0;
$('#carIpe').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ir(indice+(e.key==='ArrowRight'?1:-1));auto()}};

/* ===== Explorar: abas + pesquisa + favoritos ===== */
const ITENS=[
 ['Pequi','frutos','🟡','Perfumado e marcante, vai no arroz e no frango. Cuidado: dentro do caroço há espinhos, então se come roendo, não mordendo.'],
 ['Baru','frutos','🌰','A castanha do baru é crocante e nutritiva. Colher e vender baru ajuda famílias do Cerrado e mantém a árvore em pé.'],
 ['Buriti','frutos','🌴','O fruto alaranjado vira doce, suco e sorvete. A palmeira costuma marcar lugares com água por perto.'],
 ['Cagaita','frutos','🍋','Fruta ácida e refrescante, ótima em suco. Aparece na virada da seca para a chuva.'],
 ['Lobo-guará','bichos','🐺','O maior canídeo da América do Sul. As pernas longas ajudam a enxergar acima do capim alto.'],
 ['Tamanduá-bandeira','bichos','🐾','Não tem dentes: a língua comprida recolhe cupins e formigas. O rabo largo serve de cobertor.'],
 ['Ema','bichos','🐦','A maior ave do Brasil não voa, mas corre rápido. É o pai quem cuida dos ovos e dos filhotes.'],
 ['Povos indígenas','gente','🌱','Habitam o Cerrado há milênios e guardam saberes sobre plantas, fogo e água.'],
 ['Quilombolas','gente','🏡','Comunidades que mantêm roças, festas e saberes de origem africana, protegendo o território.'],
 ['Apanhadoras de flores','gente','🌼','Colhem à mão, no tempo certo, flores sempre-vivas: secas, continuam bonitas e viram artesanato.'],
 ['Geraizeiros','gente','🌳','Moradores dos gerais do norte de Minas que plantam e colhem frutos nativos.']
];
const FOTOS_ITENS={"Pequi": "cerrado-pequi-fruto.jpg", "Baru": "cerrado-frutos-nativos.jpg", "Buriti": "buritis-em-veredas.jpg", "Cagaita": "cerrado-cagaita-fruto.jpg", "Lobo-guará": "lobo-guar-andando.jpg", "Tamanduá-bandeira": "037-giant-anteater-in-encontro-das-guas.jpg", "Ema": "cerrado-ema-campo.jpg", "Povos indígenas": "cerrado-fitofisionomia.jpg", "Quilombolas": "cerrado-capim-dourado.jpg", "Apanhadoras de flores": "cerrado-sempre-vivas.jpg", "Geraizeiros": "cerrado-frutos-nativos.jpg"};
let aba='todos',busca='';
const favs=new Set(mem.get('favs',[]));
const sem=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); // busca sem acento
function lista(foco){
  const r=ITENS.filter(([n,c,e,t])=>(aba==='todos'||c===aba)&&sem(n+' '+t).includes(sem(busca)));
  $('#cards').innerHTML=r.map(([n,c,e,t])=>`<li class="item" data-c="${c}"><img class="foto-conteudo" src="img/${FOTOS_ITENS[n]}" alt="${n}" loading="lazy"><h3><span aria-hidden="true">${e}</span> ${n}</h3><p>${t}</p><button class="btn alt sm" aria-pressed="${favs.has(n)}" data-n="${n}"><span aria-hidden="true">${favs.has(n)?'♥':'♡'}</span> Guardar</button></li>`).join('');
  $('#cont').textContent=r.length?`${r.length} resultado(s) na aba “${$('[aria-selected=true]',$('#tabs')).textContent}”.`:'Nada encontrado. Tente outra palavra ou volte para “Todos”.';
  $('#favs').textContent='♥ '+favs.size;
  if(foco)$(`#cards [data-n="${foco}"]`)?.focus();
}
$('#cards').onclick=e=>{
  const b=e.target.closest('button'); if(!b)return;
  const n=b.dataset.n; favs.has(n)?favs.delete(n):favs.add(n);
  mem.set('favs',[...favs]); lista(n);
};
$('#q').oninput=e=>{busca=e.target.value;lista()};
const abas=$$('[role=tab]',$('#tabs'));
function escolher(b){
  abas.forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});
  aba=b.dataset.a; lista();
}
abas.forEach((b,k)=>{
  b.onclick=()=>escolher(b);
  b.onkeydown=e=>{ // setas do teclado trocam de aba
    const d={ArrowRight:1,ArrowLeft:-1}[e.key]; if(!d)return;
    const p=abas[(k+d+abas.length)%abas.length]; escolher(p); p.focus();
  };
});

/* ===== Formulários com validação acessível ===== */
const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function checar(f,regras){
  let ok=true,primeiro;
  for(const [id,teste,msg] of regras){
    const el=f.elements[id],bom=teste(el);
    $('#e-'+id).textContent=bom?'':'⚠ '+msg; // o ícone evita depender só da cor
    el.setAttribute('aria-invalid',!bom);
    if(!bom){ok=false;primeiro??=el}
  }
  primeiro?.focus(); return ok;
}
$('#fc').onsubmit=e=>{
  e.preventDefault(); $('#st').textContent='';
  const f=e.target;
  if(checar(f,[['nome',v=>v.value.trim().length>=3,'Digite seu nome (3 letras ou mais).'],['email',v=>EMAIL.test(v.value),'Use um e-mail como nome@exemplo.com.'],['msg',v=>v.value.trim().length>=10,'Escreva pelo menos 10 caracteres.'],['aceito',v=>v.checked,'Marque a caixa para continuar.']])){
    $('#st').textContent='Mensagem recebida (demonstração). Valeu pela conversa!'; f.reset();
  }
};
$('#fl').onsubmit=e=>{
  e.preventDefault(); $('#lst').textContent='';
  if(checar(e.target,[['lemail',v=>EMAIL.test(v.value),'Use um e-mail como nome@exemplo.com.'],['lsenha',v=>v.value.length>=6,'A senha precisa de pelo menos 6 caracteres.']]))
    $('#lst').textContent='Você entrou em modo demonstração: nada foi enviado nem salvo.';
};
const troca=cad=>{$('#fl').hidden=cad;$('#fcad').hidden=!cad;$(cad?'#cnome':'#lemail').focus()};
$('#irCriar').onclick=()=>troca(true); $('#irEntrar').onclick=()=>troca(false);
$('#fcad').onsubmit=e=>{
  e.preventDefault(); $('#cst').textContent='';
  if(checar(e.target,[['cnome',v=>v.value.trim().length>=2,'Escreva seu nome.'],['cemail',v=>EMAIL.test(v.value),'Use um e-mail como nome@exemplo.com.'],['csenha',v=>v.value.length>=6,'A senha precisa de pelo menos 6 caracteres.'],['cconf',v=>v.value===$('#csenha').value&&v.value!=='','As senhas não são iguais.']]))
    $('#cst').textContent='Conta criada em modo demonstração: nada foi enviado nem salvo.';
};
$('#ver').onchange=e=>$('#lsenha').type=e.target.checked?'text':'password';

/* ===== Navegação por abas: cada opção mostra uma página do site ===== */
function rota(){
  const destino = location.hash.replace('#','') || 'inicio';
  const login = destino === 'login';
  $('#home').hidden = login;
  $('#login').hidden = !login;

  if (!login) {
    const paginas = ['inicio','sobre','explorar','vida','contato'];
    const alvo = paginas.includes(destino) ? destino : destino;
    const existe = document.querySelector(`[data-page="${alvo}"]`);
    const paginaFinal = existe ? alvo : 'inicio';
    document.querySelectorAll('#home [data-page]').forEach(secao => {
      secao.hidden = secao.dataset.page !== paginaFinal;
    });
    document.querySelectorAll('nav .page-tab').forEach(link => {
      const ativo = link.getAttribute('href') === `#${destino}` ||
        (paginaFinal === 'inicio' && link.getAttribute('href') === '#inicio');
      if (ativo) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
  } else {
    document.querySelectorAll('nav .page-tab').forEach(link => {
      if (link.getAttribute('href') === '#login') link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
  }
  window.scrollTo({top:0, behavior:'auto'});
  if (login) $('#lemail').focus();
}
addEventListener('hashchange',rota);

/* ===== Início ===== */
ir(0); aplicar(); lista(); rota(); auto();


/* ===== Interações extras ===== */
(() => {
  // Botão voltar ao topo
  const topo = document.createElement('button');
  topo.id = 'topo';
  topo.type = 'button';
  topo.setAttribute('aria-label', 'Voltar ao topo');
  topo.textContent = '↑';
  document.body.appendChild(topo);
  const atualizarTopo = () => topo.classList.toggle('show', window.scrollY > 500);
  window.addEventListener('scroll', atualizarTopo, { passive: true });
  topo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  atualizarTopo();

  // Mensagens rápidas sem interromper a navegação
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  let toastTimer;
  window.mostrarAviso = (mensagem) => {
    toast.textContent = mensagem;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  // Animação discreta de entrada ao rolar a página
  const blocos = document.querySelectorAll('main section, footer .wrap > *');
  blocos.forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    blocos.forEach((el) => observer.observe(el));
  } else {
    blocos.forEach((el) => el.classList.add('visible'));
  }

  // Fecha o painel de acessibilidade com Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const painel = document.getElementById('a11y');
      const botao = document.getElementById('abtn');
      if (painel && !painel.hidden) {
        painel.hidden = true;
        botao?.setAttribute('aria-expanded', 'false');
        botao?.focus();
      }
    }
  });

  // Melhora a resposta visual ao guardar favoritos
  const cards = document.getElementById('cards');
  cards?.addEventListener('click', (event) => {
    if (event.target.closest('button[data-n]')) {
      const nome = event.target.closest('button[data-n]').dataset.n;
      window.mostrarAviso(`"${nome}" atualizado nos seus favoritos.`);
    }
  });
})();
