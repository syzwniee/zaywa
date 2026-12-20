"use strict";

const main = document.getElementById("main");
const nav = document.getElementById("nav");
const menu = document.getElementById("menu-toggle");
const dialog = document.getElementById("detail-dialog");
const image = (name, alt, extra = "") => '<img src="assets/' + name + (name === 'modalstyle' ? '.png' : '.jpg') + '" alt="' + alt + '" ' + extra + '>';
const link = (title, route, extra = "") => '<a class="button ' + extra + '" href="#' + route + '">' + title + '</a>';
const title = (text) => '<h1 class="page-title">' + text + '</h1>';

const objectives = [
  "To identify three essential hijab styling accessories and explain their basic functions.",
  "To select suitable hijab materials and styling techniques based on comfort, practicality and personal preference.",
  "To demonstrate the correct techniques for wearing five basic shawl styles by following the instructional guides provided.",
  "To apply the knowledge gained by completing the interactive quiz with at least 80% accuracy.",
  "To select a preferred hijab style based on individual needs and personal preferences."
];

const essentials = [
  { title: "Types of Hijabs", items: [
    ["Bawal", "Square-shaped scarf", "bawal", "A square scarf can be folded into a triangle before styling.", "Useful for a simple, structured wrap."],
    ["Shawl", "Long rectangular scarf", "shawl", "A rectangular scarf with long ends that can be wrapped or draped.", "Allows several different wrapping techniques."],
    ["Instant Hijab", "Ready-to-wear hijab", "instant", "A pre-shaped hijab that needs little adjustment.", "Convenient when you need to get ready quickly."]
  ]},
  { title: "Hijab Materials", items: [
    ["Jersey", "Soft and stretchy", "jersey", "This flexible knit fabric drapes easily and usually stays in place.", "Comfortable for casual everyday wrapping."],
    ["Cotton", "Breathable and comfortable", "cotton", "Cotton fabrics are usually breathable and comfortable, though thickness can vary.", "A practical choice for everyday wear."],
    ["Chiffon", "Lightweight and flowy", "chiffon", "Chiffon has a light, flowing drape. Some types are slippery or sheer.", "An undercap can help keep the scarf in place."],
    ["Satin", "Smooth and lustrous", "satinstyle", "Satin has a smooth surface with a gentle sheen. It can be slippery.", "A suitable undercap or gentle magnet can help secure the fabric."],
    ["Modal", "Soft and drapey", "modalstyle", "Modal shawls typically have a soft, fluid drape. Thickness and texture vary with the fabric blend.", "Useful for relaxed everyday wrapping."]
  ]},
  { title: "Hijab Accessories", items: [
    ["Undercap", "Helps prevent slipping", "undercap", "A cap worn under the hijab to help hold hair and fabric in place.", "Useful with slippery fabrics or loose wraps."],
    ["Brooch", "Secures and decorates", "brooch", "A decorative fastener that can secure fabric folds.", "A finishing touch; avoid pulling the fabric."],
    ["Hijab Pin", "Holds fabric in place", "pin", "Use a suitable, undamaged pin carefully or a pinless hijab magnet.", "Securing folds without wrapping too tightly."]
  ]}
];

const lessons = [
  {id:"cotton", name:"Cotton Shawl", style:"Simple Everyday Wrap", photo:"cottonstyle", material:"cotton",
   steps:["Put on a comfortable undercap if you need one, and lay the shawl over your head with one end longer.","Adjust the front edge and bring both ends under your chin, leaving enough room to move comfortably.","Secure the fabric gently using a suitable hijab pin or magnet.","Bring the longer end over the opposite shoulder and arrange the remaining fabric.","Check that the wrap is secure, comfortable and easy to move in."]},
  {id:"jersey", name:"Jersey Shawl", style:"Effortless Casual Wrap", photo:"jerseystyle", material:"jersey",
   steps:["Place the jersey shawl over your head, leaving one end slightly longer.","Arrange the fabric loosely around the front and under your chin.","Secure the fabric lightly if needed; avoid stretching the jersey.","Bring the longer end around your neck and drape it over the opposite shoulder.","Smooth the folds and make sure you can move comfortably."]},
  {id:"chiffon", name:"Chiffon Shawl", style:"Elegant Draped Style", photo:"chiffonstyle", material:"chiffon",
   steps:["Wear an undercap if the chiffon slips and place the shawl over your head with one long end.","Adjust the front edge and hold the two ends gently beneath your chin.","Secure the fabric without tugging it, using a suitable pin or magnet.","Sweep the longer end across the front and over the opposite shoulder, letting the fabric drape naturally.","Adjust the folds and check that nothing slips or feels tight."]},
  {id:"satin", name:"Satin Shawl", style:"Classic Polished Look", photo:"satinstyle", material:"satinstyle",
   steps:["Place a comfortable undercap underneath the satin shawl if needed.","Set the shawl over your head with one end longer and arrange the front edge.","Secure the two sides gently with a suitable magnet or pin that will not damage the fabric.","Bring the longer end around and lay it neatly over your shoulder.","Arrange the folds and ensure the scarf is comfortable and secure."]},
  {id:"modal", name:"Modal Shawl", style:"Relaxed Everyday Drape", photo:"modalstyle", material:"modalstyle",
   steps:["Lay a modal shawl over your head with one end slightly longer.","Adjust the front edge and arrange both sides comfortably under your chin.","Secure the sides gently using a suitable hijab pin or magnet if needed.","Drape the longer end loosely over the opposite shoulder and allow the shorter end to hang naturally.","Arrange the folds and check that the shawl is secure and comfortable."]}
];

const questions = [
  {text:"Which hijab is square-shaped?", options:["Bawal","Shawl","Instant Hijab"], correct:0, why:"A bawal is a square-shaped scarf."},
  {text:"Which material has a smooth, lustrous surface?", options:["Cotton","Satin","Jersey"], correct:1, why:"Satin is known for its smooth surface and gentle sheen."},
  {text:"Which hijab material is soft and stretchy?", options:["Cotton","Chiffon","Jersey"], correct:2, why:"Jersey is a flexible knit fabric."},
  {text:"Which accessory helps prevent your hijab from slipping?", options:["Undercap","Brooch","Hijab Pin"], correct:0, why:"An undercap helps hold the fabric in place."},
  {text:"Which of the following is a hijab pin?", options:["Decorative brooch","Pearl-headed hijab pin","Tie-back undercap"], images:["qbrooch","qpin","qcap"], correct:1, why:"The pearl-headed pin is used to hold fabric folds in place."},
  {text:"How should you secure your hijab comfortably?", options:["Wrap it tightly","Stretch the fabric","Use suitable hijab pins"], correct:2, why:"Use suitable pins or magnets without wrapping too tightly."},
  {text:"Which material is described as lightweight and flowy in the Essentials guide?", options:["Chiffon","Jersey","Cotton"], correct:0, why:"Chiffon has a light, flowing drape."},
  {text:"Which shawl tutorial teaches the Relaxed Everyday Drape?", options:["Satin Shawl","Modal Shawl","Chiffon Shawl"], correct:1, why:"The Modal Shawl tutorial teaches the Relaxed Everyday Drape."},
  {text:"Which practice should you avoid?", options:["Wearing an undercap","Choosing comfortable fabric","Using damaged or rusty pins"], correct:2, why:"Avoid damaged or rusty pins."},
  {text:"Which items are listed in the cotton shawl tutorial?", options:["Cotton shawl, undercap and hijab pin","Instant hijab and brooch","Cotton shawl only"], correct:0, why:"The guide lists a cotton shawl, an undercap and a hijab pin."}
];

let quiz = {index:0, answers:Array(questions.length).fill(null), complete:false};
let localVideoUrl = null;
let lastRoute = "";
try {
  const saved = JSON.parse(sessionStorage.getItem("zaywa-quiz-five"));
  if (saved && Array.isArray(saved.answers) && saved.answers.length === questions.length &&
      saved.answers.every(a=>a===null || (Number.isInteger(a)&&a>=0&&a<3)) &&
      Number.isInteger(saved.index) && saved.index>=0 && saved.index<questions.length) quiz=saved;
} catch (_) {}
const saveQuiz = () => {try {sessionStorage.setItem("zaywa-quiz-five",JSON.stringify(quiz));} catch (_) {}};
const move = route => { if(location.hash==="#"+route) render(); else location.hash=route; };
const startQuiz = () => {quiz={index:0,answers:Array(questions.length).fill(null),complete:false};saveQuiz();move("quiz-question");};

function split(photo, alt, content, extra="") {
  return '<section class="split '+extra+'">'+image(photo,alt,'class="split-picture"')+'<div class="split-copy">'+content+'</div></section>';
}

function home() {
  return '<section class="hero"><div class="hero-visual">'+image("hero","",'class="hero-art"')+'</div>'+
  '<div class="hero-copy"><p class="eyebrow">WELCOME TO YOUR HIJAB JOURNEY</p><h1>Beginners’ Hijab Styles!</h1><p class="subtitle">Simple styles, everyday confidence.</p><p>Learn the basics of hijab styling through easy, step-by-step tutorials designed for beginners.</p></div><div class="hero-action">'+link("Start Learning","essentials")+'</div></section>';
}
function about() {
  return split("about","Folded neutral-coloured hijabs beside flowers and a mirror",
  '<h1>GET TO KNOW US</h1><p class="subtitle">Your first step towards effortless hijab styling.</p><p>ZAYWA is an interactive learning website designed to help beginners learn how to wear and style hijabs with ease and confidence.</p><p>Through visual guides and step-by-step tutorials, learners can explore different hijab types, materials and essential accessories, learn five basic shawl styles, discover practical styling tips and test their understanding through an interactive quiz at their own pace.</p>');
}
function objectivePage() {
  return '<section>'+title("LEARNING OBJECTIVES")+'<ol class="objectives">'+objectives.map((o,i)=>'<li class="objective"><span class="objective-number" aria-hidden="true">0'+(i+1)+'</span><span>'+o+'</span></li>').join("")+'</ol></section>';
}
function essentialPage() {
  return '<section class="essentials-page">'+title("HIJAB ESSENTIALS")+'<div class="essential-grid">'+essentials.map((group,i)=>'<article class="essential-panel"><h2>'+group.title+'</h2>'+group.items.map(([name,desc,photo],j)=>'<button class="essential-item" data-detail="'+i+'-'+j+'" aria-label="Learn more about '+name+'">'+image(photo,name)+'<span><span class="item-name">'+name+'</span><span class="item-desc">'+desc+'</span></span></button>').join("")+'</article>').join("")+'</div><p class="essential-hint">Select any item to learn more.</p></section>';
}
function openDetail(group,index) {
  const [name,desc,photo,how,use] = essentials[group].items[index];
  document.getElementById("detail-content").innerHTML=image(photo,name)+'<div><h2 id="detail-title">'+name+'</h2><p>'+desc+'</p><h3>What to know</h3><p>'+how+'</p><h3>When to use it</h3><p>'+use+'</p></div>';
  dialog.showModal();
}
function tutorialsPage() {
  return '<section class="tutorials-page">'+title("HIJAB STYLING TUTORIALS")+'<div class="tutorial-grid">'+lessons.map(lesson=>'<article class="style-card">'+image(lesson.photo,lesson.name+' styling examples')+'<h2>'+lesson.name+'</h2><p>'+lesson.style+'</p>'+link("View Tutorial","tutorial-"+lesson.id)+'</article>').join("")+'</div></section>';
}
function tutorialPage(lesson) {
  const essentialsNeeded=[[lesson.name,lesson.material],["Undercap","undercap"],["Hijab Pin","pin"]];
  return '<section class="tutorial-page"><div class="tutorial-layout"><div><div class="video-panel" id="video-panel"><div class="video-placeholder" id="video-placeholder"><span class="play" aria-hidden="true">▶</span><p id="video-status">Video not yet added. You can follow the written steps below or select your tutorial MP4.</p><button class="button" data-action="select-video">Select video</button></div><video id="lesson-video" controls playsinline preload="metadata" hidden aria-label="'+lesson.name+' tutorial video"></video></div><input class="file-input" type="file" id="video-file" accept="video/mp4,video/*" tabindex="-1" aria-label="Select tutorial video"><p class="video-caption">Watch the video and follow the steps.</p><button class="button secondary video-change" data-action="select-video" id="change-video" hidden>Change video</button></div>'+
  '<div class="tutorial-details"><p class="tutorial-name">'+lesson.name.toUpperCase()+' TUTORIAL</p><h1>What You Will Need</h1><p>Prepare these essentials before following the tutorial.</p><div class="needs-grid">'+essentialsNeeded.map(([name,photo])=>'<div>'+image(photo,name)+'<p>'+name+'</p></div>').join("")+'</div>'+link("Back to Tutorials","tutorials")+'</div></div>'+
  '<div class="steps-panel"><h2>'+lesson.style+'</h2><ol>'+lesson.steps.map(step=>'<li>'+step+'</li>').join("")+'</ol><div class="actions left-actions">'+link("Back to Tutorials","tutorials","secondary")+link("Take the Quiz","quiz")+'</div></div></section>';
}
function activateVideo(lesson) {
  const video = document.getElementById("lesson-video");
  const placeholder = document.getElementById("video-placeholder");
  const choose = document.getElementById("video-file");
  const change = document.getElementById("change-video");
  const status = document.getElementById("video-status");
  let triedAlternate=false;
  video.addEventListener("loadedmetadata",()=>{video.hidden=false;placeholder.hidden=true;change.hidden=false;});
  video.addEventListener("error",()=>{if(!localVideoUrl&&!triedAlternate){triedAlternate=true;video.src="videos/"+lesson.id+"-style-1.mp4";video.load();return;}video.hidden=true;placeholder.hidden=false;change.hidden=true;status.textContent=localVideoUrl?"This video could not be played. Please choose a supported MP4.":"Video not yet added. You can follow the written steps below or select your tutorial MP4.";});
  choose.addEventListener("change",()=>{
    if(!choose.files?.length)return;
    if(localVideoUrl)URL.revokeObjectURL(localVideoUrl);
    localVideoUrl=URL.createObjectURL(choose.files[0]);
    video.src=localVideoUrl;
    video.load();
  });
  // Add a file named after the material to the videos folder for permanent playback.
  video.src="videos/"+lesson.id+".mp4";
  video.load();
}
function tipsPage() {
  const dos=["Choose a comfortable and suitable hijab material","Wear an undercap if your hijab slips","Use suitable pins to secure the fabric"];
  const donts=["Avoid wrapping your hijab too tightly","Avoid using damaged or rusty pins","Do not pull or stretch the fabric excessively"];
  const panel=(name,items,css,mark)=>'<article class="tip-panel '+css+'"><h2>'+name+'</h2><ul>'+items.map(item=>'<li><span class="marker" aria-hidden="true">'+mark+'</span><span>'+item+'</span></li>').join("")+'</ul></article>';
  return '<section>'+title("HIJAB STYLING TIPS")+'<div class="tips-grid"><div class="tips-intro"><h2>Do’s and Don’ts</h2><p>Simple tips to help you style your hijab neatly, comfortably and confidently.</p></div>'+panel("Do’s",dos,"","✓")+panel("Don’ts",donts,"donts","×")+'</div></section>';
}
function quizPage() {
  return split("quiz","Folded hijab fabrics in neutral shades",
  '<h1>THE BEGINNERS’<br> HIJAB QUIZ</h1><p class="subtitle sans">Test Your Hijab Styling Knowledge</p><p>Learn the basics, style with confidence.</p><p>Test your understanding of basic hijab styles, materials, essential accessories and simple styling techniques through our interactive quiz designed for beginners.</p><div class="stats"><div><strong>10</strong><span>Questions</span></div><div><strong>80%</strong><span>Target Score</span></div><div><strong>5 min</strong><span>Estimated Time</span></div></div><button class="button quiz-start" data-action="start">Start Quiz</button>');
}
function questionPage() {
  const q=quiz.index, item=questions[q], percent=(q+1)*10;
  return '<section class="quiz-page"><h1 class="quiz-count">Question '+(q+1)+' of '+questions.length+'</h1><div class="progress" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'"><div class="track"><div class="fill" style="width:'+percent+'%"></div></div><span>'+percent+'%</span></div><h2 class="question">'+item.text+'</h2><p class="question-hint">Select one answer.</p><div class="options '+(item.images?"pictures":"")+'" role="group" aria-label="Answer choices">'+
  item.options.map((option,i)=>'<button class="option '+(quiz.answers[q]===i?"selected":"")+'" aria-pressed="'+(quiz.answers[q]===i)+'" aria-label="'+String.fromCharCode(65+i)+': '+option+'" data-answer="'+i+'">'+(item.images?image(item.images[i],option):"")+'<span class="letter">'+String.fromCharCode(65+i)+'</span>'+(item.images?"":'<span>'+option+'</span>')+'</button>').join("")+
  '</div><div class="actions quiz-actions"><button class="button" data-action="previous" '+(q===0?"disabled":"")+'>Previous</button><button class="button" data-action="next" '+(quiz.answers[q]===null?"disabled":"")+'>'+(q===questions.length-1?"Submit Quiz":"Next Question")+'</button></div></section>';
}
function resultPage() {
  const score=quiz.answers.reduce((total,answer,i)=>total+(answer===questions[i].correct?1:0),0);
  return '<section class="quiz-page"><h1>QUIZ COMPLETED!</h1><div class="result-layout"><div class="ring" style="--score:'+score*10+'%" aria-label="Score '+score*10+' percent"><span>'+score*10+'%</span></div><div class="result-copy"><h2>'+(score>=8?"Well Done!":"Keep Practising!")+'</h2><p>You answered '+score+' out of 10 questions correctly.</p><p>'+(score>=8?"You have achieved the target score.":"The target score is 80%. Review your answers and try again.")+'</p><p>Keep practising and enjoy your hijab styling journey!</p></div></div><div class="actions quiz-actions"><button class="button" data-action="start">Try Again</button>'+link("Back to Home","home")+'</div><details class="review"><summary>Review your answers</summary><ol>'+questions.map((item,i)=>'<li><strong>'+item.text+'</strong><br><span class="'+(quiz.answers[i]===item.correct?"correct":"incorrect")+'">Your answer: '+item.options[quiz.answers[i]]+'</span><br>Correct answer: '+item.options[item.correct]+'<br>'+item.why+'</li>').join("")+'</ol></details></section>';
}
function contactPage() {
  return split("contact","Notebook, flowers and folded rose-coloured hijab fabric",
    '<h1>CONTACT US</h1><p class="subtitle sans">We’d Love to Hear from You!</p><p>Have a question, suggestion or feedback about ZAYWA? Feel free to get in touch with us through the details below.</p><div class="contact-list">'+
    [["✉","Email","zaywahijab@gmail.com"],["☎","Phone / WhatsApp","+60 19-934 7896"],["◎","Website","https://zaywahijab.com"]].map(([icon,name,info])=>'<div class="contact-row"><span class="contact-icon" aria-hidden="true">'+icon+'</span><div><strong>'+name+'</strong><span>'+info+'</span></div></div>').join("")+
    '</div><p class="contact-note">Contact details are from the assignment proposal and have not been verified.</p>',"contact");
}

function render() {
  let route=location.hash.slice(1).toLowerCase()||"home";
  if(/^tutorial-[0-4]$/.test(route))route="tutorial-"+lessons[Number(route.split("-")[1])].id;
  const lesson=lessons.find(item=>"tutorial-"+item.id===route);
  const pages={"home":home,"about":about,"objectives":objectivePage,"essentials":essentialPage,"tutorials":tutorialsPage,"tips":tipsPage,"quiz":quizPage,"contact-us":contactPage,"quiz-question":questionPage,"quiz-result":resultPage};
  if (!lesson && !Object.prototype.hasOwnProperty.call(pages,route)) route="home";
  if(route==="quiz-result" && (!quiz.complete || quiz.answers.some(a=>a===null))) {location.replace("#quiz");return;}
  const active=lesson?"tutorials":route.startsWith("quiz-")?"quiz":route;
  nav.querySelectorAll("a").forEach(a=>{
    if(a.getAttribute("href")==="#"+active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  });
  const activeLink=nav.querySelector('[aria-current="page"]');
  document.title=(lesson?lesson.name+" Tutorial":activeLink?.textContent||"Home")+" | ZAYWA";
  if(localVideoUrl){URL.revokeObjectURL(localVideoUrl);localVideoUrl=null;}
  if(dialog.open)dialog.close();
  main.innerHTML=lesson?tutorialPage(lesson):pages[route]();
  if(lesson)activateVideo(lesson);
  if(route!==lastRoute){window.scrollTo({top:0,behavior:"instant"});main.focus({preventScroll:true});}
  lastRoute=route;
  nav.classList.remove("open");menu.setAttribute("aria-expanded","false");
}
function updateSelection(answer) {
  quiz.answers[quiz.index]=answer;
  quiz.complete=false;saveQuiz();
  main.querySelectorAll("[data-answer]").forEach(btn=>{
    const selected=Number(btn.dataset.answer)===answer;
    btn.classList.toggle("selected",selected);
    btn.setAttribute("aria-pressed",String(selected));
  });
  main.querySelector('[data-action="next"]').disabled=false;
}

main.addEventListener("click",event=>{
  const button=event.target.closest("button");
  if(!button)return;
  if(button.dataset.detail){openDetail(...button.dataset.detail.split("-").map(Number));return;}
  if(button.dataset.answer!==undefined){updateSelection(Number(button.dataset.answer));return;}
  switch(button.dataset.action){
    case "start":startQuiz();break;
    case "previous":if(quiz.index>0){quiz.index--;saveQuiz();main.innerHTML=questionPage();main.querySelector(".quiz-count").setAttribute("tabindex","-1");main.querySelector(".quiz-count").focus({preventScroll:true});}break;
    case "next":if(quiz.answers[quiz.index]===null)break;if(quiz.index===questions.length-1){quiz.complete=true;saveQuiz();move("quiz-result");}else{quiz.index++;saveQuiz();main.innerHTML=questionPage();main.querySelector(".quiz-count").setAttribute("tabindex","-1");main.querySelector(".quiz-count").focus({preventScroll:true});}break;
    case "select-video":document.getElementById("video-file").click();break;
  }
});
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");});
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.querySelector(".skip-link").addEventListener("click",event=>{event.preventDefault();main.focus();main.scrollIntoView()});
window.addEventListener("hashchange",render);
render();
