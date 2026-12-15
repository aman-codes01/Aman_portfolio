const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// marquee
const w=['Python','Scikit-Learn','XGBoost','RAG','PyTorch','FastAPI','Docker','SQL','FAISS'];
let h='';for(let r=0;r<2;r++)w.forEach((t,i)=>h+=`<span class="${i%2?'o':''}">${t}</span><i>A</i>`);$('#tr').innerHTML=h;
// nav
const nav=$('#nav'),lk=$('#lk'),bg=$('#bg');
addEventListener('scroll',()=>nav.classList.toggle('s',scrollY>40),{passive:true});
bg.onclick=()=>{const o=lk.classList.toggle('o');bg.setAttribute('aria-expanded',o)};
lk.onclick=e=>{if(e.target.tagName==='A'){lk.classList.remove('o');bg.setAttribute('aria-expanded',false)}};
const secs=['about','projects','experience','skills','contact'].map(id=>$('#'+id));
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(x=>so.observe(x));
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach((e,i)=>{e.style.transitionDelay=(i%3)*90+'ms';io.observe(e)});
// tabs
const code=[
'<span class="k">→</span> python train.py<br>INFO eda complete<br><span class="b">fit</span> XGBRegressor <span class="k">ok</span><br><span class="y">R²</span> 0.91',
'<span class="k">→</span> rag.ingest(docs)<br>INFO embeddings stored<br><span class="b">faiss</span>.search(q, k=3)<br><span class="y">answer</span> grounded',
'<span class="k">→</span> docker build -t api .<br>INFO startup complete<br><span class="b">POST</span> /predict <span class="k">200</span><br><span class="b">GET</span> /health <span class="k">200</span>'];
const tabs=$$('.tab');let cur=0,t;
function go(i){cur=i;tabs.forEach((x,j)=>{x.classList.remove('on');if(j===i){void x.offsetWidth;x.classList.add('on')}});$('#tc').innerHTML=code[i];clearTimeout(t);t=setTimeout(()=>go((cur+1)%3),5000)}
tabs.forEach((x,i)=>x.onclick=()=>go(i));go(0);
// skills
const sk={'Programming & Data Analysis':['Python','SQL','Pandas','NumPy','SciPy','EDA'],'Machine Learning':['Scikit-Learn','XGBoost','LightGBM','Regression','Classification','Clustering','Feature Engineering','Hyperparameter Tuning'],'Deep Learning & GenAI':['PyTorch','Hugging Face','LLMs','RAG','FAISS','Vector Embeddings','NLP'],'MLOps, Visualization & Tools':['FastAPI','Docker','Git','Power BI','Matplotlib','Seaborn','Jupyter','AWS Fundamentals']};
$('#sg').innerHTML=Object.entries(sk).map(([k,v])=>`<div class="sc rv"><header><h3>${k}</h3><span class="dot">${String(v.length).padStart(2,'0')}</span></header><ul>${v.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
$$('#sg .rv').forEach(e=>io.observe(e));
// certificates: add a file name from assets/certificates/ to show a View button
const certs=[{title:'Python for Data Science & Machine Learning',file:''},{title:'Hackovation in Cybersecurity',file:''}];
$('#certs').innerHTML=certs.map(c=>`<div><span>${c.title}</span>${c.file?`<a href="assets/certificates/${c.file}" target="_blank" rel="noopener">View ↗</a>`:''}</div>`).join('');
// copy
$('#cp').onclick=async function(){let ok=true;try{await navigator.clipboard.writeText('tivaritivari70198@gmail.com')}catch(e){ok=false}this.textContent=ok?'✓ Copied':'Copy failed — use the email button';setTimeout(()=>this.textContent='⧉ Copy',2000)};

// premium layer
const hide=()=>$('#pre').classList.add('x');addEventListener('load',()=>setTimeout(hide,700));setTimeout(hide,2500);
addEventListener('scroll',()=>{const d=document.documentElement;$('#prog').style.width=(scrollY/(d.scrollHeight-innerHeight)*100)+'%'},{passive:true});
const gl=$('#glow');let gx=innerWidth/2,gy=200,tx=gx,ty=gy;
addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});
(function f(){gx+=(tx-gx)*.1;gy+=(ty-gy)*.1;gl.style.transform=`translate(${gx}px,${gy}px)`;requestAnimationFrame(f)})();
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.pc,.sc,.lk a');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});
$$('.pill.d').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.12)+'px '+((e.clientY-r.top-r.height/2)*.2)+'px'});b.addEventListener('pointerleave',()=>b.style.translate='')});
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.n,t0=performance.now();(function st(t){const p=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+el.dataset.s;if(p<1)requestAnimationFrame(st)})(t0)}),{threshold:.6});
$$('[data-n]').forEach(e=>co.observe(e));

// projects: auto-highlight cards in turn (pauses while hovering)
const pcs=$$('.pc');let pi=0,hov=false;
pcs.forEach(p=>{p.addEventListener('pointerenter',()=>{hov=true;pcs.forEach(x=>x.classList.remove('act'))});p.addEventListener('pointerleave',()=>hov=false)});
setInterval(()=>{if(hov)return;pcs.forEach((p,i)=>p.classList.toggle('act',i===pi));pi=(pi+1)%pcs.length},2800);
