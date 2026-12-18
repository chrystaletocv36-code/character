{
const KEY='sp-mb-p1a-v1';
const IV=[1,3,7,14,30];
const view=document.getElementById('view');

/* ---------- 20 周计划 / plan ---------- */
const PLAN=[
 {w:1,ph:'A 基础期 Foundations',m:'f1',p:null,x:'每天 2 小时，先补算术与代数。Daily 2 h; rebuild arithmetic & algebra.'},
 {w:2,ph:'A 基础期 Foundations',m:'f2',p:null,x:'方程、不等式、移项的“为什么”。Equations & inequalities.'},
 {w:3,ph:'A 基础期 Foundations',m:'f3',p:null,x:'坐标、直线、科学计数法与单位——物理的语言。Graphs, lines, units.'},
 {w:4,ph:'B 课程期 Course',m:'m1',p:'p1',x:'数学与物理并行：上午数学，下午物理。Run both courses in parallel.'},
 {w:5,ph:'B 课程期 Course',m:'m2',p:'p2'},
 {w:6,ph:'B 课程期 Course',m:'m3',p:'p3'},
 {w:7,ph:'B 课程期 Course',m:'m4',p:'p4'},
 {w:8,ph:'B 课程期 Course',m:'m5',p:'p5'},
 {w:9,ph:'缓冲 + 期中复习 Buffer',m:null,p:null,x:'不学新课。重做所有 <80% 单元、清空错题本、做一次 m1–m5 / p1–p5 混合复习。No new content: fix weak units, clear mistakes.'},
 {w:10,ph:'B 课程期 Course',m:'m6',p:'p6'},
 {w:11,ph:'B 课程期 Course',m:'m7',p:'p7'},
 {w:12,ph:'B 课程期 Course',m:'m8',p:'p8'},
 {w:13,ph:'B 课程期 Course',m:'m9',p:'p9'},
 {w:14,ph:'B 课程期 Course',m:'m10',p:'p10'},
 {w:15,ph:'缓冲 Buffer',m:null,p:null,x:'第二个缓冲周：给深度教学和落后进度用。Second buffer for deep teaching / catching up.'},
 {w:16,ph:'C 冲刺期 Exam prep',m:null,p:null,x:'数学总复习：每天 2 个单元的测验重做 + 公式表默写。Math full review.'},
 {w:17,ph:'C 冲刺期 Exam prep',m:null,p:null,x:'物理总复习：每天 2 个单元 + 自己写一页“解题流程卡”。Physics full review.'},
 {w:18,ph:'C 冲刺期 Exam prep',m:null,p:null,x:'第一次期末模拟（两科），按报告回到薄弱单元。Mock finals #1, then repair.'},
 {w:19,ph:'C 冲刺期 Exam prep',m:null,p:null,x:'第二次期末模拟（选项顺序会打乱），目标两科都 ≥ 80%。Mock #2, target ≥ 80%.'},
 {w:20,ph:'考试周 Exam week',m:null,p:null,x:'只复习错题本 + 公式表，保证睡眠。Only mistakes + formula sheet; sleep well.'}
];

/* ---------- parse units ---------- */
const UN=(window.UNITS||[]);
const byId={};
for(const u of UN){
 const parts=u.raw.split(/^@(\w+)[ \t]*$/m);
 u.s={};
 for(let i=1;i<parts.length;i+=2)u.s[parts[i]]=parts[i+1].trim();
 u.quiz=parseQuiz(u.s.quiz||'');
 byId[u.id]=u;
}
function parseQuiz(t){
 const qs=[];let q=null,f=null;
 for(const line of t.split('\n')){
  const l=line.trim();if(!l)continue;
  if(l.startsWith('? ')){q={q:l.slice(2),o:[],a:-1,e:''};qs.push(q);f='q';
   const m=q.q.match(/^\[(\w+)\]\s*/);if(m){q.tag=m[1];q.q=q.q.slice(m[0].length)}}
  else if(q&&(l.startsWith('- ')||l.startsWith('+ '))){if(l[0]=='+')q.a=q.o.length;q.o.push(l.slice(2));f='o'}
  else if(q&&l.startsWith('= ')){q.e=l.slice(2);f='e'}
  else if(q){if(f=='q')q.q+=' '+l;else if(f=='e')q.e+=' '+l;else if(f=='o')q.o[q.o.length-1]+=' '+l}
 }
 return qs;
}
function inl(s){return s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}
function md(t){
 if(!t)return'';
 return t.split(/\n\s*\n/).map(b=>{
  b=b.trim();
  if(b.startsWith('<'))return b;
  if(b.startsWith('### '))return'<h4>'+inl(b.slice(4))+'</h4>';
  if(b.startsWith('~ '))return'<p class="en">'+inl(b.slice(2))+'</p>';
  if(b.startsWith('!! '))return'<div class="tip">'+inl(b.slice(3)).replace(/\n/g,'<br>')+'</div>';
  if(b.startsWith('> '))return'<div class="ex">'+b.split('\n').map(l=>inl(l.replace(/^>\s?/,''))).join('<br>')+'</div>';
  if(b.startsWith('P: '))return b.split('\n').map(l=>{const[q,a]=l.replace(/^P:\s*/,'').split('||');return'<details><summary>'+inl(q.trim())+'</summary><p><b>答案 Answer：</b>'+inl((a||'').trim())+'</p></details>'}).join('');
  if(b.startsWith('- '))return'<ul>'+b.split('\n').map(l=>'<li>'+inl(l.replace(/^-\s/,''))+'</li>').join('')+'</ul>';
  return'<p>'+inl(b.replace(/\n/g,' '))+'</p>';
 }).join('');
}
function list(t){return'<ul>'+(t||'').split('\n').filter(l=>l.trim()).map(l=>'<li>'+inl(l.replace(/^-\s*/,''))+'</li>').join('')+'</ul>'}
function res(t){return'<ul>'+(t||'').split('\n').filter(l=>l.trim()).map(l=>{const[n,url]=l.replace(/^-\s*/,'').split(/\s*\|\s*(?=https?:)/);return'<li>'+(url?'<a href="'+url.trim()+'" target="_blank" rel="noopener">'+inl(n)+'</a>':inl(n))+'</li>'}).join('')+'</ul>'}

/* ---------- state ---------- */
let S={start:'',u:{},wrong:{},fin:{}};
try{const j=JSON.parse(localStorage.getItem(KEY));if(j)S=Object.assign(S,j)}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function pd(s){const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)}
function fd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function addD(s,n){const d=pd(s);d.setDate(d.getDate()+n);return fd(d)}
function hist(id){return(S.u[id]&&S.u[id].h)||[]}
function last(id){const h=hist(id);return h.length?h[h.length-1]:null}
function st(id){const l=last(id);if(!l)return'no';return l.s>=80?'ok':l.s>=60?'mid':'bad'}
const SL={ok:'已掌握 Mastered',mid:'需复习 Review',bad:'需深度教学 Relearn',no:'未开始 Not started'};
function nextDue(id){
 const h=hist(id);if(!h.length)return null;
 const l=h[h.length-1];
 if(l.s<80)return l.s<60?addD(l.d,1):addD(l.d,2);
 const passes=h.filter(x=>x.s>=80).length;
 return passes>5?null:addD(l.d,IV[Math.min(passes-1,4)]);
}
function curWeek(){if(!S.start)return 0;const d=Math.floor((pd(today())-pd(S.start))/864e5);return d<0?0:Math.min(20,Math.floor(d/7)+1)}

/* ---------- roadmap ---------- */
function road(){
 const cw=curWeek();
 const row=(lab,key,cls)=>'<div class="rrow"><div>'+lab+'</div><div class="rtrack">'+PLAN.map(p=>{
  const id=p[key];
  if(key=='m'&&!id){const t=p.w<=8||p.w==9||p.w==15?'b':'x';return'<a class="cell '+(p.w>=16?'x':'b')+(p.w==cw?' now':'')+'" href="#plan" title="'+p.ph+'">'+(p.w>=16?'复习':p.w==9||p.w==15?'缓冲':'')+'</a>'}
  if(!id)return'<a class="cell '+(p.w>=16?'x':'b')+(p.w==cw?' now':'')+'" href="#plan" title="'+p.ph+'">'+(p.w>=16?'冲刺':'')+'</a>';
  const u=byId[id];const c=id[0]=='f'?'f':cls;const s=st(id);
  return'<a class="cell '+c+(s!='no'?' s-'+s:'')+(p.w==cw?' now':'')+'" href="#unit-'+id+'" title="'+(u?u.zh+' / '+u.en:id)+'">'+id.toUpperCase()+'</a>';
 }).join('')+'</div></div>';
 document.getElementById('road').innerHTML=
  '<div class="rrow"><div>周 Week</div><div class="wk">'+PLAN.map(p=>'<span>'+p.w+'</span>').join('')+'</div></div>'+
  row('数学 Math','m','m')+row('物理 Physics','p','p')+
  '<div class="legend"><span><i style="background:#ffffff40"></i>基础</span><span><i style="background:#ffffffd0"></i>数学</span><span><i style="background:#ff9a62"></i>物理</span><span><i style="background:#ffe08a"></i>冲刺</span><span><i style="outline:3px solid #5ed68f;outline-offset:-3px"></i>已掌握</span><span><i style="outline:3px solid #ffd166;outline-offset:-3px"></i>需复习</span><span><i style="outline:3px solid #ff5d5d;outline-offset:-3px"></i>需深度教学</span></div>';
}

/* ---------- views ---------- */
function unitLink(id){const u=byId[id];if(!u)return'';const s=st(id);return'<a href="#unit-'+id+'"><span><b>'+id.toUpperCase()+'</b> '+u.zh+' · <span class="k">'+u.en+'</span></span><span class="badge '+s+'">'+SL[s]+(last(id)?' '+last(id).s+'%':'')+'</span></a>'}

function vOverview(){
 const cw=curWeek(),t=today();
 const all=UN.map(u=>u.id);
 const bad=all.filter(id=>st(id)=='bad');
 const mid=all.filter(id=>st(id)=='mid');
 const due=all.filter(id=>st(id)=='ok'&&nextDue(id)&&nextDue(id)<=t);
 const thisW=cw?PLAN.filter(p=>p.w==cw).flatMap(p=>[p.m,p.p]).filter(Boolean):[];
 const behind=cw?PLAN.filter(p=>p.w<cw).flatMap(p=>[p.m,p.p]).filter(id=>id&&st(id)=='no'):[];
 const pct=c=>{const us=UN.filter(u=>u.c==c);return us.length?Math.round(100*us.filter(u=>st(u.id)=='ok').length/us.length):0};
 const extra=Math.ceil((bad.length*3+mid.length+behind.length*5)/12);
 const buffers=PLAN.filter(p=>(p.w==9||p.w==15)&&p.w>=cw).length;
 let adj;
 if(!S.start)adj='先在上面选择开始日期，计划才会按周对齐。Pick a start date first.';
 else if(extra==0)adj='进度正常，按原计划走。On track — follow the original plan.';
 else if(extra<=buffers)adj='有 '+(bad.length+mid.length+behind.length)+' 个单元需要补，约需 '+extra+' 周。把它们放进剩余的缓冲周（第 9 / 15 周）即可，不用改总时长。Use the remaining buffer week(s).';
 else adj='需补的内容约 '+extra+' 周，超过剩余缓冲周（'+buffers+'）。建议：把整个计划顺延 '+(extra-buffers)+' 周，或每天多学 1 小时，直到“需深度教学”清零。Extend the plan by '+(extra-buffers)+' week(s) or add 1 h/day.';
 const sec=(title,ids,empty)=>'<div class="card"><h3>'+title+'</h3>'+(ids.length?'<div class="list">'+ids.map(unitLink).join('')+'</div>':'<p class="k">'+empty+'</p>')+'</div>';
 view.innerHTML=
 '<h2>今天该做什么 / What to do today</h2>'+
 '<div class="row" style="margin-bottom:18px"><label for="start">计划开始日期 Start date（建议选一个周一）</label><input type="date" id="start" value="'+(S.start||'')+'"><span class="k">'+(cw?'现在是第 '+cw+' 周 · Week '+cw+' — '+PLAN[cw-1].ph:'未设置 Not set')+'</span></div>'+
 '<div class="grid">'+
  '<div class="card"><h3 class="m-c">数学 Math</h3><div class="big m-c">'+pct('math')+'%</div><p class="k">单元已掌握（最近一次 ≥ 80%）Units mastered</p><div class="bar"><span style="width:'+pct('math')+'%"></span></div></div>'+
  '<div class="card"><h3 class="p-c">物理 Physics</h3><div class="big p-c">'+pct('phys')+'%</div><p class="k">单元已掌握 Units mastered</p><div class="bar"><span style="width:'+pct('phys')+'%;background:var(--p)"></span></div></div>'+
  '<div class="card"><h3>计划调整 Plan adjustment</h3><p>'+adj+'</p></div>'+
 '</div><h3>按优先级做 / In priority order</h3><div class="grid">'+
  sec('① 深度教学（最优先）Relearn first',bad,'没有低于 60% 的单元。Nothing below 60%.')+
  sec('② 今天到期的间隔复习 Reviews due',due,'今天没有到期复习。No reviews due.')+
  sec('③ 需复习（60–79%）Review',mid,'没有。None.')+
  sec('④ 本周新单元 This week',thisW,cw?'本周是缓冲/复习周，见 20 周计划。Buffer or review week.':'设置开始日期后显示。')+
  sec('⑤ 落后的单元 Behind schedule',behind,'没有落后。Not behind.')+
 '</div>'+
 '<h3>规则：分数如何改变计划 / How scores change the plan</h3>'+
 '<table class="stack"><thead><tr><th>测验分数 Score</th><th>判定 Status</th><th>计划怎么变 What happens</th></tr></thead><tbody>'+
 '<tr><td>≥ 80%</td><td><span class="badge ok">已掌握</span></td><td>进入下一单元；系统在 1、3、7、14、30 天后提醒你重测（间隔复习）。Move on; reviews at +1, +3, +7, +14, +30 days.</td></tr>'+
 '<tr><td>60–79%</td><td><span class="badge mid">需复习</span></td><td>重读错题对应的讲解，做“深度教学”里的练习，2 天后重测。可以同时开始下一单元。Reread, practise, retest in 2 days.</td></tr>'+
 '<tr><td>&lt; 60%</td><td><span class="badge bad">需深度教学</span></td><td>暂停这门课的新内容；第二天整天学“深度教学”部分 + 推荐视频，然后重测；占用缓冲周。Pause new content in that course, relearn, retest next day.</td></tr>'+
 '</tbody></table>';
 const si=document.getElementById('start');
 si.addEventListener('change',()=>{S.start=si.value;save();road();vOverview()});
}

function vMethod(){view.innerHTML='<div class="read">'+md(window.METHOD||'')+'</div>'}

function vPlan(){
 view.innerHTML='<h2>20 周总计划 / The 20-week plan</h2>'+
 '<p>总时长 20 周，每周 6 天学习、1 天休息与复盘。基础期每天约 2 小时，课程期每天约 3 小时（数学 1.5 h + 物理 1.5 h），冲刺期每天约 3 小时。20 weeks, 6 study days a week; ~2 h/day in foundations, ~3 h/day afterwards.</p>'+
 '<div class="tip"><b>为什么是这个顺序？Why this order?</b><br>物理的每一步都要用数学：矢量要三角函数（M4），运动学要斜率与面积（M6、M9）。所以先用 3 周把算术、代数、图像补牢，再让数学比物理“领先半步”。如果你的学校开学比第 4 周早，就把基础期压缩成每天 4 小时、1.5 周完成。<br><span class="k">Physics runs on maths, so maths stays half a step ahead. If term starts sooner, compress the foundation phase.</span></div>'+
 '<div class="scroll"><table class="stack"><thead><tr><th>周 Week</th><th>阶段 Phase</th><th>数学 Math</th><th>物理 Physics</th><th>重点 Focus</th></tr></thead><tbody>'+
 PLAN.map(p=>'<tr><td>'+p.w+'</td><td>'+p.ph+'</td><td>'+(p.m?'<a href="#unit-'+p.m+'">'+p.m.toUpperCase()+' '+byId[p.m].zh+'</a>':'—')+'</td><td>'+(p.p?'<a href="#unit-'+p.p+'">'+p.p.toUpperCase()+' '+byId[p.p].zh+'</a>':'—')+'</td><td>'+(p.x||'按单元页的“怎么掌握”执行，周日做测验。Follow each unit page; quiz on Sunday.')+'</td></tr>').join('')+
 '</tbody></table></div>'+
 '<h3>每天怎么学（课程期）/ A study day in the course phase</h3>'+
 '<table class="stack"><thead><tr><th>时段 Block</th><th>做什么 What</th><th>为什么 Why</th></tr></thead><tbody>'+
 [['10 分钟','回忆昨天：合上书，写出昨天的 3 个公式和 1 道例题','提取练习（retrieval）比重读记得牢得多。Recall beats rereading.'],
  ['40 分钟','读本单元“讲解”的一部分，边读边把例题自己算一遍','主动计算才会暴露你哪一步不会。Working the example exposes gaps.'],
  ['10 分钟','休息，离开屏幕','注意力有限，番茄钟保持效率。Breaks keep focus.'],
  ['40 分钟','做练习：先看例题再做同类题，然后不看例题做','“示例→渐退”是新手最快的学法。Worked example, then fade.'],
  ['15 分钟','费曼法：用中文和英文各讲一遍今天的核心概念','讲不出来的地方就是没懂的地方；英文是考试语言。Explaining reveals gaps; exams are in English.'],
  ['5 分钟','把错题记进错题本（或本网站的测验会自动记录）','错误是最有价值的数据。Errors are your best data.']
 ].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+
 '</tbody></table>'+
 '<h3>每周节奏 / Weekly rhythm</h3><ul><li><b>周一–周三</b>：学讲解 + 例题。Mon–Wed: lesson + examples.</li><li><b>周四–周五</b>：练习题、教材课后题（每个单元页的“资源”里有对应章节）。Thu–Fri: textbook exercises.</li><li><b>周六</b>：做本单元测验；按结果走“计划调整”规则。Sat: unit quiz; follow the adjustment rules.</li><li><b>周日</b>：休息半天；另半天做到期的间隔复习和错题本。Sun: half rest, half reviews & mistakes.</li></ul>';
}

function vCourse(c){
 const us=UN.filter(u=>u.c==c||(c=='math'&&u.c=='found'));
 view.innerHTML='<h2>'+(c=='math'?'数学单元 / Maths units':'物理单元 / Physics units')+'</h2>'+
 (c=='math'?'<p>F1–F3 是零基础补课单元（物理同样依赖它们），M1–M10 对应 Fundamentals of Mathematics B 的常见内容。F1–F3 rebuild the basics; M1–M10 cover the course.</p>':'<p>P1–P10 对应大学一年级力学、振动与波、热学（Physics 1A 的常见范围）。开始 P1 前请先完成 F1–F3。Complete F1–F3 before P1.</p>')+
 '<div class="list">'+us.map(u=>unitLink(u.id)).join('')+'</div>';
}

function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function quizHTML(qs,pre){
 return qs.map((q,i)=>{
  const ord=shuffle(q.o.map((_,k)=>k));
  return'<div class="q" id="'+pre+i+'" data-a="'+q.a+'"><div class="qt">'+(i+1)+'. '+inl(q.q)+'</div>'+
  ord.map(k=>'<label><input type="radio" name="'+pre+i+'" value="'+k+'"><span>'+inl(q.o[k])+'</span></label>').join('')+
  '<div class="fb"><b>解析 Explanation：</b>'+inl(q.e)+'</div></div>';
 }).join('');
}
function grade(qs,pre){
 let right=0;const wrongIdx=[];
 qs.forEach((q,i)=>{
  const box=document.getElementById(pre+i);
  const pick=box.querySelector('input:checked');
  box.classList.add('done');
  box.querySelectorAll('label').forEach(l=>{const v=+l.querySelector('input').value;if(v==q.a)l.classList.add('c');else if(pick&&v==+pick.value)l.classList.add('w')});
  if(pick&&+pick.value==q.a){right++;box.classList.add('right')}else{box.classList.add('wrong');wrongIdx.push(i)}
 });
 return{right,wrongIdx,s:Math.round(100*right/qs.length)};
}

function vUnit(id){
 const u=byId[id];if(!u){view.innerHTML='<p>找不到这个单元。Unit not found.</p>';return}
 const order=UN.map(x=>x.id),i=order.indexOf(id);
 const prev=order[i-1],next=order[i+1];
 const h=hist(id);
 const cls=u.c=='phys'?'p':'m';
 view.innerHTML='<article class="read">'+
 '<div class="unit-head"><span class="tag '+cls+'">'+(u.c=='phys'?'物理 PHSC1321':u.c=='math'?'数学 MTHS1312':'基础 Foundations')+'</span><span class="tag">第 '+u.wk+' 周 Week '+u.wk+'</span><span class="tag">'+u.time+'</span><span class="tag">'+SL[st(id)]+(h.length?' · 最近 '+last(id).s+'%':'')+'</span>'+
 '<h2>'+id.toUpperCase()+' '+u.zh+'</h2><p class="k" style="font-size:18px;margin:0">'+u.en+'</p></div>'+
 '<section class="sec"><h3>为什么要学 / Why this matters</h3>'+md(u.s.why)+'</section>'+
 '<section class="sec"><h3>学完你能做到 / Learning goals</h3>'+list(u.s.goals)+'</section>'+
 '<section class="sec"><h3>讲解 / Lesson</h3>'+md(u.s.lesson)+'</section>'+
 '<section class="sec"><h3>怎么掌握 / How to master it</h3>'+list(u.s.master)+'</section>'+
 '<section class="sec"><h3>网上资源 / Resources</h3><p class="k">都是公开免费的经典资源，按推荐顺序排列。Free, well-known resources in suggested order.</p>'+res(u.s.res)+'</section>'+
 '<section class="sec" id="quiz"><h3>自测 / Self-test（'+u.quiz.length+' 题）</h3><p class="k">闭卷，可以用草稿纸和计算器。每次重测选项顺序都会打乱。Closed book; options reshuffle each attempt.</p>'+
 (h.length?'<p class="k">历史 History：'+h.map(x=>x.d+' → '+x.s+'%').join('；')+'</p>':'')+
 '<form id="qf">'+quizHTML(u.quiz,'q'+id+'-')+'<button type="submit">交卷评分 Submit</button></form><div id="out"></div></section>'+
 '<section class="sec"><details class="deep" id="deep" '+(st(id)=='bad'||st(id)=='mid'?'open':'')+'><summary><h3 style="display:inline;border:0">深度教学 / Deep teaching</h3></summary>'+md(u.s.deep)+'</details></section>'+
 '<div class="row" style="margin-top:28px">'+(prev?'<a class="btn ghost" href="#unit-'+prev+'">← '+prev.toUpperCase()+'</a>':'')+(next?'<a class="btn" href="#unit-'+next+'">'+next.toUpperCase()+' →</a>':'')+'</div>'+
 '</article>';
 document.getElementById('qf').addEventListener('submit',e=>{
  e.preventDefault();
  const r=grade(u.quiz,'q'+id+'-');
  S.u[id]=S.u[id]||{h:[]};S.u[id].h.push({d:today(),s:r.s});
  u.quiz.forEach((q,k)=>{const key=id+'#'+k;if(r.wrongIdx.includes(k)){S.wrong[key]={n:((S.wrong[key]||{}).n||0)+1,d:today()}}});
  save();road();
  const out=document.getElementById('out');
  const s=st(id);
  const wrongList=r.wrongIdx.map(k=>'第 '+(k+1)+' 题').join('、');
  let msg;
  if(s=='ok')msg='<div class="result ok"><h3 style="margin-top:0">'+r.s+'% · 已掌握 Mastered</h3><p>可以进入下一单元。下次复习日期：<b>'+nextDue(id)+'</b>（到期会出现在“总览”）。'+(r.wrongIdx.length?'仍有错题（'+wrongList+'），已记入错题本。':'')+'</p><p class="en">Move on. Your next spaced review is on '+nextDue(id)+'.</p></div>';
  else if(s=='mid')msg='<div class="result mid"><h3 style="margin-top:0">'+r.s+'% · 部分掌握 Partly there</h3><p>错在：'+wrongList+'。做法：① 看每题解析 ② 回到讲解中对应部分重算例题 ③ 做下面“深度教学”的练习 ④ <b>'+nextDue(id)+'</b> 重测。可以同时开始下一单元。</p><p class="en">Read each explanation, redo the matching lesson examples, do the deep-teaching practice, retest on '+nextDue(id)+'.</p></div>';
  else msg='<div class="result bad"><h3 style="margin-top:0">'+r.s+'% · 需要深度教学 Relearn</h3><p>这说明基础概念还没建立，继续往下学会越来越吃力。计划已调整：这门课暂停新内容，明天整天学习下面的“深度教学”（已展开）并看资源里的第一个视频/章节，然后在 <b>'+nextDue(id)+'</b> 重测。也可以点下面按钮，把错题复制给 Claude，让它一对一讲解。</p><p class="en">Pause new content in this course. Study the deep-teaching section tomorrow, then retest on '+nextDue(id)+'. You can also copy your mistakes to ask Claude for one-to-one teaching.</p></div>';
  const prompt='我在学 '+u.en+'（'+u.zh+'），测验得分 '+r.s+'%。我做错的题：\n'+r.wrongIdx.map(k=>'- '+u.quiz[k].q+'（正确答案：'+u.quiz[k].o[u.quiz[k].a]+'）').join('\n')+'\n请从最基础的地方用中英双语一步步给我讲，并出 5 道类似的题给我练习。';
  out.innerHTML=msg+(r.wrongIdx.length?'<div class="row"><button type="button" id="cp" class="ghost">复制错题，向 Claude 求讲解 Copy for Claude</button><span id="cps" class="k"></span></div>':'')+'<div class="row" style="margin-top:12px"><button type="button" id="again">重新做一遍 Retake</button></div>';
  if(s!='ok')document.getElementById('deep').open=true;
  const cp=document.getElementById('cp');
  if(cp)cp.addEventListener('click',()=>{navigator.clipboard.writeText(prompt).then(()=>{document.getElementById('cps').textContent='已复制 Copied'}).catch(()=>{document.getElementById('cps').textContent='浏览器不允许复制，请手动选中：'+prompt})});
  document.getElementById('again').addEventListener('click',()=>{vUnit(id);tex(view);document.getElementById('quiz').scrollIntoView()});
  tex(out);
  out.scrollIntoView({block:'nearest'});
 });
}

function vMistakes(){
 const keys=Object.keys(S.wrong);
 if(!keys.length){view.innerHTML='<h2>错题本 / Mistake notebook</h2><p>还没有错题。做完任意单元测验后，答错的题会自动出现在这里。Wrong answers from quizzes appear here.</p>';return}
 const groups={};
 for(const k of keys){const[uid,qi]=k.split('#');(groups[uid]=groups[uid]||[]).push(+qi)}
 view.innerHTML='<h2>错题本 / Mistake notebook</h2><p>先遮住答案自己重做；做对两次再点“移出”。Cover the answer, redo it; remove only after getting it right twice.</p>'+
 Object.keys(groups).filter(uid=>byId[uid]).map(uid=>{const u=byId[uid];return'<h3><a href="#unit-'+uid+'">'+uid.toUpperCase()+' '+u.zh+'</a></h3>'+
  groups[uid].map(qi=>{const q=u.quiz[qi];if(!q)return'';const key=uid+'#'+qi;return'<div class="q"><div class="qt">'+inl(q.q)+' <span class="k">（错 '+S.wrong[key].n+' 次）</span></div><details><summary>看答案 Show answer</summary><p><b>'+inl(q.o[q.a])+'</b></p><p>'+inl(q.e)+'</p></details><button class="ghost" data-k="'+key+'">已会了，移出 Remove</button></div>'}).join('')}).join('');
 view.querySelectorAll('button[data-k]').forEach(b=>b.addEventListener('click',()=>{delete S.wrong[b.dataset.k];save();vMistakes();tex(view)}));
}

function vFinal(c){
 const F=(window.FINALS||{})[c];if(!F){view.innerHTML='<p>Loading…</p>';return}
 const qs=parseQuiz(F.raw);
 const h=(S.fin[c]||[]);
 view.innerHTML='<article class="read"><h2>'+F.zh+'</h2><p class="k" style="font-size:18px">'+F.en+'</p>'+md(F.intro)+
 (h.length?'<p class="k">历史 History：'+h.map(x=>x.d+' → '+x.s+'%').join('；')+'</p>':'')+
 '<form id="ff">'+quizHTML(qs,'f'+c+'-')+'<button type="submit">交卷 Submit</button></form><div id="out"></div></article>';
 document.getElementById('ff').addEventListener('submit',e=>{
  e.preventDefault();
  const r=grade(qs,'f'+c+'-');
  (S.fin[c]=S.fin[c]||[]).push({d:today(),s:r.s});save();
  const per={};qs.forEach((q,i)=>{const t=q.tag;per[t]=per[t]||{n:0,r:0};per[t].n++;if(!r.wrongIdx.includes(i))per[t].r++});
  const weak=Object.keys(per).filter(t=>per[t].r<per[t].n);
  document.getElementById('out').innerHTML='<div class="result '+(r.s>=80?'ok':r.s>=60?'mid':'bad')+'"><h3 style="margin-top:0">'+r.s+'%（'+r.right+' / '+qs.length+'）</h3><p>'+(r.s>=80?'达到目标。考前只需维持：错题本 + 间隔复习。Target reached.':r.s>=60?'及格但不稳。下面每个薄弱单元：重读讲解 → 重做单元测验到 ≥ 80% → 3 天后再做一次模拟。Pass but fragile.':'离通过还有距离。按下表从最弱单元开始，每个单元用 1 天深度教学，然后重做模拟。Not yet: relearn the weakest units first.')+'</p></div>'+
  '<h3>按单元的得分 / Score by unit</h3><table class="stack"><thead><tr><th>单元 Unit</th><th>对 / 总</th><th>建议 Action</th></tr></thead><tbody>'+
  Object.keys(per).sort().map(t=>'<tr><td><a href="#unit-'+t+'">'+t.toUpperCase()+' '+(byId[t]?byId[t].zh:'')+'</a></td><td>'+per[t].r+' / '+per[t].n+'</td><td>'+(per[t].r==per[t].n?'保持 Keep':'回到该单元：讲解 + 深度教学 + 重测 Revisit')+'</td></tr>').join('')+'</tbody></table>';
  tex(document.getElementById('out'));
 });
}

function tex(el){if(window.renderMathInElement)try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})}catch(e){}}
window.mathReady=()=>tex(view);

function route(){
 const h=(location.hash||'#overview').slice(1);
 document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+h||(h.startsWith('unit-m')||h.startsWith('unit-f'))&&a.getAttribute('href')=='#math'||h.startsWith('unit-p')&&a.getAttribute('href')=='#physics'));
 if(h=='method')vMethod();
 else if(h=='plan')vPlan();
 else if(h=='math')vCourse('math');
 else if(h=='physics')vCourse('phys');
 else if(h=='mistakes')vMistakes();
 else if(h=='final-math')vFinal('math');
 else if(h=='final-phys')vFinal('phys');
 else if(h.startsWith('unit-'))vUnit(h.slice(5));
 else vOverview();
 tex(view);
 if(h!='overview'&&location.hash)window.scrollTo(0,document.querySelector('nav').offsetTop);
}
addEventListener('hashchange',route);
addEventListener('claude:export',e=>{try{e.detail.setRows('#view',UN.map(u=>({'单元 Unit':u.id.toUpperCase()+' '+u.zh+' / '+u.en,'周 Week':u.wk,'状态 Status':SL[st(u.id)],'最近分数 Last score':last(u.id)?last(u.id).s+'%':''})))}catch(x){}});
road();route();
}
