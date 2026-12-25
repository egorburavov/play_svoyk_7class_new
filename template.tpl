<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Новогодний свояк • Математика, 7 класс</title>
<style>
*{box-sizing:border-box}
:root{color-scheme:dark;--yellow:#ffda70;--navy:#081e54;--ice:#bfe4ff;--s:clamp(7px,1.14vh,13px)}
body{margin:0;background:#051745;font-family:"Segoe UI",Arial,sans-serif;color:white;font-weight:600;min-height:100vh}
body:before{content:"";position:fixed;inset:0;background:url("data:image/webp;base64,SCENE") center/100% 100% no-repeat;z-index:-2}
button,input{font:inherit;color:inherit;border:0;background:none}
button{cursor:pointer;transition:filter .15s,transform .15s,background-color .15s;display:inline-flex;gap:8px;align-items:center;justify-content:center;padding:0}
button:disabled{opacity:.5;cursor:default}
button:hover:enabled{filter:brightness(1.22)}
button:active:enabled{transform:translateY(2px)}
button:focus-visible,input:focus-visible{outline:3px solid #fff;outline-offset:3px}
svg{display:block;flex:none}.icon{width:1.24em;height:1.24em}
#snow{position:fixed;inset:0;pointer-events:none;z-index:-1;overflow:hidden}
#snow i{position:absolute;background:white;border-radius:50%;animation:fall linear infinite;opacity:.67}
@keyframes fall{from{transform:translate(0,-5vh)}to{transform:translate(7vw,105vh)}}
main{width:min(76%,1160px);min-height:100svh;margin:auto;display:flex;flex-direction:column;justify-content:center;padding:2.4vh 0 3vh;gap:clamp(12px,2vh,24px)}
header{text-align:center;text-shadow:0 3px 8px #08205e}
.kicker{font-size:clamp(12px,1.6vh,18px);font-weight:750;color:#c5e9ff;letter-spacing:.23em;text-transform:uppercase;display:flex;align-items:center;justify-content:center;gap:13px}
.kicker .icon{color:#8edbff}
h1,h2,h3,p{margin:0}
h1{font-family:"Segoe UI Black","Segoe UI",Arial,sans-serif;font-size:clamp(36px,min(5vw,7.2vh),84px);font-weight:950;line-height:1.16;letter-spacing:-.04em;text-shadow:0 .06em #0d3682,0 .1em .2em #020d39}
h1 span{color:var(--yellow);text-shadow:0 .054em #af5822,0 .11em .14em #030d39}
h1:before,h1:after{content:"✦";display:inline-block;font-size:.44em;color:var(--yellow);vertical-align:middle;transform:translate(-1em,-.2em);text-shadow:0 0 .45em #ffa315}
h1:after{transform:translate(1em,-.2em)}
#players{display:grid;grid-template-columns:1fr 1fr;gap:1.6vw}
.player{display:flex;align-items:center;gap:1vw;position:relative;padding:.55vh 1.65vw .55vh .9vw;background:linear-gradient(115deg,#113e83fa,#102764f5);border:2px solid #4671b9;border-radius:20px;box-shadow:0 5px 16px #01113845;min-width:0}
.player.active{background:linear-gradient(110deg,#124e9c,#122f72 75%);border-color:#ffda70;box-shadow:0 0 18px #ffbd4338,inset 0 0 12px #fed66017}
.animal{width:clamp(52px,min(6vw,8.5vh),96px);height:auto}
.name{font-size:clamp(17px,1.65vw,26px);font-weight:750;min-width:0;letter-spacing:-.02em}
.name span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.name .icon{font-size:.64em;color:#a6cafe}
.score{margin-left:auto;font:900 clamp(25px,min(2.6vw,4.2vh),42px) "Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
.turn{background:var(--yellow);color:#472b0a;font-size:clamp(11px,1.2vw,15px);padding:3px 10px 4px;border-radius:20px;font-weight:750;white-space:nowrap}
#board{background:linear-gradient(145deg,#102f6af5,#061944f7);border:1px solid #4473bb;border-radius:24px;padding:clamp(12px,1.45vw,22px);box-shadow:0 15px 40px #010f3850}
nav,footer,.row{display:flex;align-items:center;justify-content:space-between;gap:8px}
nav{margin-bottom:calc(var(--s)*1.6)}
.tabs,.tools{display:flex;align-items:center;gap:6px}
nav button,footer button,.soft,.primary,.option{padding:0 14px;min-height:clamp(36px,4.9vh,50px);border-radius:11px;font-size:clamp(14px,1.19vw,18px);font-weight:700}
.tabs button{color:#b4d2ff}
.tabs button.on{background:#2863bf;color:white;box-shadow:inset 0 0 0 1px #4889e7}
.tabs button:not(.on):hover,.tools button:hover,.plain:hover{background:#214584}
.tools button{color:#d7eaff;padding:0 9px}
.tools .icon{font-size:1.08em}
.grid{display:grid;grid-template-columns:1.82fr repeat(5,1fr);gap:var(--s)}
.cat,.cell{min-height:clamp(52px,7.6vh,92px);border-radius:13px;display:flex;align-items:center}
.cat{padding:4px 1vw;font-size:clamp(16px,1.36vw,22px);line-height:1.12;gap:.88vw;background:#173971;font-weight:700;letter-spacing:-.012em}
.cat .icon{width:1.48em;height:1.48em;color:var(--color)}
.cell{background:linear-gradient(#2d71da,#1b51b5);border:1px solid #4d94ed;box-shadow:inset 0 -3px 0 #143d98,0 3px 4px #010f3833;font:900 clamp(24px,min(2.25vw,3.8vh),38px) "Segoe UI",Arial,sans-serif;letter-spacing:.01em;text-shadow:0 2px 3px #0e3899}
.cell:hover:enabled{background:linear-gradient(#458bf2,#2966d8);border-color:#9fdcff;transform:translateY(-2px)}
.cell.used{background:#0e2656;box-shadow:inset 0 0 0 1px #263e70;border:none;color:#a2cdfb;font-size:17px}
footer{margin-top:calc(var(--s)*1.6);font-size:clamp(14px,1.14vw,18px);color:#c3dfff}
.progress{display:flex;align-items:center;gap:14px}
.track{width:8vw;max-width:140px;height:7px;border-radius:8px;background:#274980;overflow:hidden}
.track i{display:block;height:100%;background:#56e7cd}
.primary{color:#372309;background:linear-gradient(#ffe69a,#ffca4c);box-shadow:inset 0 -3px 0 #e7a035;min-height:clamp(40px,5.25vh,54px);padding:0 20px}
.primary:hover:enabled{filter:brightness(1.07)}
.soft,.option{background:#1b4180;border:1px solid #4173b5}
.tools .sep{height:20px;width:1px;background:#3d5d9a}
dialog{background:linear-gradient(140deg,#123a7c,#091d50 80%);border:1px solid #558fda;color:white;border-radius:25px;padding:clamp(18px,3vw,40px);width:min(92vw,780px);max-height:93dvh;box-shadow:0 30px 90px #0007}
dialog::backdrop{background:#000d32ba;backdrop-filter:blur(6px)}
dialog h2{font-size:clamp(23px,2.4vw,36px);line-height:1.17;color:var(--yellow)}
dialog h3{margin:18px 0 8px;font-size:20px}
dialog p,dialog li{font-size:clamp(16px,1.35vw,21px);line-height:1.42;font-weight:500;color:#e3efff}
dialog p{margin:14px 0}
.close{padding:8px;background:#ffffff16;border-radius:50%;align-self:flex-start}
.actions{display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;margin-top:22px}
.actions button,.option{min-height:46px;font-size:17px}
.center{text-align:center}
.prompt{font-size:clamp(22px,2.2vw,35px);line-height:1.32;text-align:center;margin:3vh 0;font-weight:650}
.prompt b{display:block;font-size:1.18em;margin-top:12px}
.figure{width:min(100%,36vh,340px);margin:0 auto 1vh}
#timer{font-size:clamp(22px,2vw,30px);font-weight:750;font-variant-numeric:tabular-nums;color:var(--yellow)}
.timer{display:flex;align-items:center;justify-content:center;gap:16px;margin:12px 0}
.timer button{padding:9px;border-radius:50%;background:#244c91}
.answer{background:#005e693f;border:1px solid #2db5b2;border-radius:16px;padding:16px;margin-top:16px}
.answer strong{font-size:clamp(20px,2vw,29px);color:#7dffdb}
.answer p{margin:6px 0 0}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:18px}
label{display:block;color:var(--ice);overflow-wrap:anywhere}
input{display:block;width:100%;background:#091e4d;border:1px solid #4b7fbc;border-radius:10px;padding:12px;color:white;font-size:18px;margin-top:8px}
.winner{font-size:clamp(27px,3.6vw,52px);color:var(--yellow);margin:14px 0;overflow-wrap:anywhere;font-weight:900}
.result{display:flex;align-items:center;gap:14px;background:#163b76;padding:8px 18px;border-radius:16px;font-size:20px;margin-top:10px;overflow-wrap:anywhere}
.result strong{margin-left:auto}
.gold{color:var(--yellow)}
.option[aria-pressed=true]{background:#087567;border-color:#76ecd3}
.small{font-size:15px;color:#c4dfff}
@media(min-width:1650px){main{width:min(76%,1480px)}}
@media(max-aspect-ratio:6/5){body:before{background-size:cover}main{width:94%}.cat{font-size:16px}.tabs button{padding:0 9px}}
@media(max-width:1000px){main{width:92%}.tools{gap:0}.tabs button{padding:0 8px}.grid{gap:7px}.cat{font-size:15px}.player{border-radius:14px}}
@media(max-width:740px){
main{width:96%;padding:20px 0;gap:14px}h1{font-size:7.6vw}.kicker{font-size:11px}
#players{gap:5px}.player{padding:6px;gap:5px;flex-wrap:wrap}.name{font-size:15px;max-width:calc(100% - 46px)}.animal{width:39px}.score{font-size:21px}.turn{padding:2px 6px;font-size:11px}
#board{padding:9px 6px;border-radius:16px}nav{flex-wrap:wrap;justify-content:center;gap:6px;margin-bottom:8px}.tabs{gap:1px}.tabs button{font-size:13px;padding:0 6px;gap:4px}.tools button{padding:0 12px}
.grid{gap:4px;grid-template-columns:1.9fr repeat(5,1fr)}.cat,.cell{border-radius:8px;min-height:8vh}.cat{flex-direction:column;text-align:center;justify-content:center;gap:4px;font-size:clamp(11px,2.65vw,15px);padding:3px 0;overflow-wrap:anywhere}.cat .icon{width:20px;height:20px}.cell{font-size:clamp(15px,4.2vw,22px)}.cell.used{font-size:12px}
.track{display:none}footer{font-size:13px}footer button.primary{font-size:13px;padding:0 9px}.fields{grid-template-columns:1fr}.actions button{font-size:15px}.prompt{font-size:21px}
}
@media(max-width:740px){
body:before{background-size:140% 100%}
.player{display:grid;grid-template-columns:40px 1fr;grid-template-rows:40px 29px;gap:2px}
.name{max-width:100%;justify-content:flex-start;gap:3px;min-width:0;overflow:hidden}
.score{grid-area:2/2;justify-self:end}
.turn{grid-area:2/1;justify-self:start}
}
@media(prefers-reduced-motion:reduce){#snow{display:none}*{transition:none!important}}
</style></head>
<body><div id="snow" aria-hidden="true"></div>
<main><header><div class="kicker" id="kicker"></div><h1>Новогодний <span>свояк</span></h1></header>
<div id="players"></div><section id="board" aria-label="Игровое поле"></section></main>
<dialog id="modal" aria-labelledby="heading"></dialog>
<script>
/*CODE*/
</script></body></html>
