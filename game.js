const $=s=>document.querySelector(s), modal=$('#modal'), key='snowMath-seven-v1'
const initial=()=>({names:['Игрок 1','Игрок 2'],moves:[],r:0,sound:true,end:null})
let s=initial(), audioCtx, interval, live=null, time=0, deadline=0
try{s=JSON.parse(localStorage.getItem(key))||s}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
function tone(hz=600,dur=.17){
 if(!s.sound)return
 try{
 audioCtx??=new AudioContext()
 const a=audioCtx,o=a.createOscillator(),v=a.createGain()
 o.frequency.value=hz;o.connect(v);v.connect(a.destination)
 v.gain.setValueAtTime(.08,a.currentTime);v.gain.exponentialRampToValueAtTime(.0001,a.currentTime+dur)
 o.start();o.stop(a.currentTime+dur)
 }catch{}
}
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const nameOf=i=>esc(s.names[i])
const price=(r,n)=>(r+1)*100*(n%5+1)
const points=i=>s.moves.reduce((tot,m)=>tot+(m.w===i?price(m.r,m.n):0),0)
const turn=()=>s.moves.length%2
const fmt=n=>n.toLocaleString('ru-RU')
const label=(i)=>i?'Алгебра':'Геометрия'
function btn(title,action,cl='',attr=''){return `<button type="button" class="${cl}" onclick="${action}" ${attr}>${title}</button>`}
const tool=(k,h,a,cl='')=>btn(icon(k),a,cl,'title="'+h+'" aria-label="'+h+'"')
const action=(t,a)=>btn(t,a,'primary')
const soft=(t,a)=>btn(t,a,'soft')
function draw(){
 save()
 $('#players').innerHTML=[0,1].map(i=>`<div class="player ${!s.end&&turn()==i?'active':''}">${avatar(i)}${btn('<span>'+nameOf(i)+'</span>'+icon('edit'),'edit('+i+')','name','title="Изменить имена"')}${!s.end&&turn()==i?'<span class="turn">Ходит</span>':''}<span class="score">${fmt(s.end?s.end[i]:points(i))}</span></div>`).join('')
 const r=s.r, history=s.moves.filter(m=>m.r===r),count=history.length
 let grid=''
 for(let i=0;i<5;i++){
 const topic=topics[r][i],k=['triangle','parallel','segment','angle','question','mono','equal','pow','book','gift'][r*5+i]
 grid+='<div class="cat" style="--color:'+['#5cf5d2','#ffce60','#ff95ba','#a69bff','#65dafa'][i]+'">'+icon(k)+topic+'</div>'
 for(let j=0;j<5;j++){
 const n=5*i+j,m=history.find(m=>m.n==n),v=price(r,n)
 grid+=m?btn(m.w<0?'—':icon('check')+' И'+(m.w+1),'review('+n+')','cell used','title="Посмотреть разбор · '+v+'" aria-label="Разбор. '+topic+' за '+v+'"'):btn(v,'ask('+n+')','cell','aria-label="'+topic+' за '+v+'"')
 }}
 $('#board').innerHTML=`<nav><div class="tabs">${[0,1].map(i=>btn((i+1)+'. '+label(i),'round('+i+')',r===i?'on':'','aria-pressed="'+(r===i)+'"')).join('')}${btn(icon('cup')+'Финал','finale()')}</div>
 <div class="tools">${btn(icon('question')+'Правила','rules()')}<i class="sep"></i>${tool('undo','Отменить последний ход','undo()')}${tool(s.sound?'sound':'mute',s.sound?'Выключить звук':'Включить звук','sound()')}${tool('full','На весь экран','fullscreen()')}${tool('reset','Новая игра','resetGame()')}</div></nav>
 <div class="grid">${grid}</div><footer><div class="progress">Сыграно ${count} из 25<div class="track"><i style="width:${count*4}%"></i></div></div>${s.end?action('Итоги игры','results()'):action((r?'К финалу':'Далее · Алгебра')+icon('next'),r?'finale()':'breakTime()')}</footer>`
 if(s.end)document.querySelectorAll('.cell:not(.used)').forEach(b=>b.disabled=true)
}
function sound(){s.sound=!s.sound;tone();draw()}
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{show('Полный экран','<p>Для перехода в полноэкранный режим нажмите F11 на клавиатуре.</p>')}}
function stop(){clearInterval(interval);interval=null}
function hide(){stop();modal.close();live=null}
modal.oncancel=e=>{e.preventDefault();hide()}
function show(title,body){
 stop()
 modal.innerHTML='<div class="row"><h2 id="heading">'+title+'</h2>'+tool('close','Закрыть','hide()','close')+'</div>'+body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function edit(i){
 show('Участники','<form id="names"><div class="fields">'+[0,1].map(j=>'<label>Игрок '+(j+1)+'<input maxlength="14" id="p'+j+'" value="'+nameOf(j)+'" required></label>').join('')+'</div><p class="small">Имена и счёт сохраняются в этом браузере, если разрешено локальное хранилище.</p><div class="actions"><button class="primary">Сохранить</button></div></form>')
 $('#p'+i).select()
 $('#names').onsubmit=e=>{e.preventDefault();let names=[0,1].map(j=>$('#p'+j).value.trim());if(!names.every(Boolean)||names[0].toLowerCase()===names[1].toLowerCase()){modal.querySelector('p').textContent='Укажите два разных имени.';return}s.names=names;hide();draw()}
}
function rules(){
 show('Как играть вдвоём',`<p>Нажмите на имена и впишите свои. У каждого игрока свой счёт. Золотая рамка показывает, кто выбирает вопрос и отвечает первым.</p>
 <h3>Ход игры</h3><p>Выберите тему и стоимость. Чем больше очков, тем сложнее задача. Оба решают на бумаге. Если первый ошибся, второй может дать свой ответ. Затем ведущий открывает решение и выбирает, кому начислить очки.</p>
 <p>За ошибку очки не снимаются. Право выбора переходит по очереди. Галочка с номером игрока отмечает верный ответ, прочерк — пропуск. Нажмите на сыгранную ячейку, чтобы повторить разбор.</p>
 <h3>План на 120 минут</h3>
 <p>5 мин — знакомство с правилами<br>50 мин — геометрия<br>5 мин — перерыв<br>50 мин — алгебра<br>10 мин — ставки, финальная задача и итоги</p>
 <p>Таймер можно остановить или продлить. По сигналу ответ остаётся скрытым. Раунды можно переключать в любой момент. Если время поджимает, переходите к финалу.</p>
 <p>В финале каждый тайно записывает ставку от нуля до своего счёта. Верный ответ прибавляет ставку, ошибка вычитает её. Побеждает тот, у кого больше очков.</p>
 <div class="actions">${action('К игре','hide()')}</div>`)
}
function undo(){
 if(s.end){show('Отменить финал?','<p>Ставки и результат финала будут сброшены. Набранные за раунды очки сохранятся.</p><div class="actions">'+soft('Назад','results()')+action('Отменить финал','s.end=null;hide();draw()')+'</div>');return}
 const m=s.moves.at(-1)
 if(!m){show('Отмена хода','<p>Пока нет сыгранных вопросов.</p>');return}
 show('Отменить последний ход?',`<p>${topics[m.r][Math.floor(m.n/5)]} за ${price(m.r,m.n)}. ${m.w<0?'Никто не ответил.':'Очки получил игрок «'+nameOf(m.w)+'».'} Вопрос снова станет доступен, а счёт и очередь хода восстановятся.</p><div class="actions">${soft('Назад','hide()')}${action('Отменить ход','s.r=s.moves.pop().r;hide();draw()')}</div>`)
}
function resetGame(){
 show('Начать заново?','<p>Счёт и все ответы будут сброшены. Имена сохранятся.</p><div class="actions">'+soft('Назад',s.end?'results()':'hide()')+action('Новая игра','restart()')+'</div>')
}
function restart(){s={...initial(),names:s.names,sound:s.sound};hide();draw()}
function round(i){s.r=i;hide();draw()}
function clockUI(){return '<div class="timer"><span id="timer" role="timer"></span><button id="pause" onclick="toggleClock()"></button>'+btn('+30 с','more()')+'</div>'}
function tick(){
 if(interval)time=Math.max(0,Math.ceil((deadline-Date.now())/1000))
 if(!time&&interval){stop();tone(320,.65)}
 $('#timer').textContent=[Math.floor(time/60),time%60].map(v=>String(v).padStart(2,'0')).join(':')
 $('#timer').style.color=time<=10?'#ff9b93':''
 const pause=$('#pause')
 pause.innerHTML=icon(interval?'pause':'play');pause.disabled=!time
 pause.title=pause.ariaLabel=interval?'Пауза':'Продолжить'
}
function start(t){stop();time=t;deadline=Date.now()+time*1000;interval=setInterval(tick,250);tick()}
function toggleClock(){if(interval){stop();tick()}else start(time)}
function more(){if(interval||!time)start(time+30);else{time+=30;tick()}}
function breakTime(){show('Перерыв перед алгеброй','<p class="center">Пять минут, чтобы размяться и отдохнуть. К оставшимся вопросам геометрии можно вернуться.</p>'+clockUI()+'<div class="actions">'+action('Начать второй раунд','round(1)')+'</div>');start(300)}
function problem(q){return '<div class="prompt">'+q[0]+'</div>'+figure(q[3])}
function answer(q){return '<div class="answer"><strong>'+q[1]+'</strong><p>'+q[2]+'</p></div>'}
function heading(n){return topics[s.r][Math.floor(n/5)]+' · '+price(s.r,n)}
function review(n){const q=questions[s.r][n];show(heading(n),problem(q)+answer(q)+'<div class="actions">'+action('К полю','hide()')+'</div>')}
function ask(n){
 live=n;tone(690)
 show(heading(n),'<p class="center">Первым отвечает <b>'+nameOf(turn())+'</b></p>'+problem(questions[s.r][n])+clockUI()+'<div class="actions">'+action('Показать ответ','reveal()')+'</div>')
 start([45,60,90,120,150][n%5])
}
function reveal(){
 const q=questions[s.r][live]
 show(heading(live),problem(q)+answer(q)+'<h3 class="center">Кто ответил верно?</h3><div class="actions">'+[0,1].map(i=>action(nameOf(i)+' +'+price(s.r,live),'award('+i+')')).join('')+soft('Никто','award(-1)')+'</div>')
}
function award(w){
 if(live===null||s.moves.some(m=>m.r===s.r&&m.n===live))return
 s.moves.push({r:s.r,n:live,w});tone(w<0?270:940,.35);hide();draw()
 if(s.moves.filter(m=>m.r===s.r).length===25){
 show('Раунд завершён!',scores()+'<div class="actions">'+soft('К полю','hide()')+action(s.r?'К финалу':'Перерыв · 5 минут',s.r?'finale()':'breakTime()')+'</div>')
 }
}
function scores(total=false){return [0,1].map(i=>'<div class="result">'+avatar(i)+nameOf(i)+'<strong>'+fmt(total?s.end[i]:points(i))+'</strong></div>').join('')}
function finale(){
 if(s.end){results();return}
 show('Финал · Мастерская подарков',scores()+'<p>Запишите ставки на бумаге, не показывая друг другу. Минимум — 0, максимум — ваш счёт. Запишите и ответы, а ставки откройте после решения.</p><p>Верный ответ прибавит ставку, ошибка вычтет её. На решение — 5 минут.</p><div class="actions">'+soft('К полю','hide()')+action('Открыть задачу','lastTask()')+'</div>')
}
function lastTask(){show('Финал · Мастерская подарков',problem(last)+clockUI()+'<div class="actions">'+action('Показать решение','checkFinal()')+'</div>');start(300)}
function checkFinal(){
 show('Финал · Проверка',problem(last)+answer(last)+'<div class="actions">'+action('Ввести ставки и ответы','wager()')+'</div>')
}
function wager(){
 show('Итоги финала','<p>Введите ставки с листков и отметьте результат каждого участника.</p><form id="wagers">'+[0,1].map(i=>`<h3>${nameOf(i)}</h3><div class="fields"><label>Ставка от 0 до ${fmt(points(i))}<input type="number" id="bet${i}" min="0" max="${points(i)}" step="1" value="${points(i)?'':'0'}" required></label><label>Ответ<select required id="mark${i}" style="display:block;width:100%;margin-top:8px;font:inherit;background:#091e4d;color:white;padding:12px;border:1px solid #4b7fbc;border-radius:10px"><option value="">Выберите</option><option value="1">Верно (+)</option><option value="-1">Ошибка (−)</option></select></label></div>`).join('')+'<div class="actions">'+soft('К решению','checkFinal()')+'<button class="primary">Подвести итоги</button></div></form>')
 $('#wagers').onsubmit=e=>{e.preventDefault();s.end=[0,1].map(i=>points(i)+Number($('#bet'+i).value)*Number($('#mark'+i).value));save();tone(990,.7);results()}
}
function results(){
 draw()
 const [a,b]=s.end
 show('Итоги игры','<div class="center"><div class="winner">'+(a===b?'Ничья!':'Победитель — '+nameOf(a>b?0:1)+'!')+'</div><p>С Новым годом!</p></div>'+scores(true)+'<div class="actions">'+soft('Исправить финал','wager()')+action('Новая игра','resetGame()')+'</div>')
}
$('#snow').innerHTML=Array.from({length:48},()=>{let d=1+Math.random()*3;return `<i style="left:${Math.random()*100}%;width:${d}px;height:${d}px;animation-delay:-${Math.random()*24}s;animation-duration:${12+Math.random()*14}s"></i>`}).join('')
$('#kicker').innerHTML=icon('snow')+'Математика · 7 класс'+icon('snow')
draw()
if(s.end)results()
