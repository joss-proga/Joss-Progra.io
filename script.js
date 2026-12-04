// Navegación, progreso de lectura, animaciones y componentes interactivos.
const menuBtn=document.querySelector(".menu-btn"),menu=document.getElementById("navMenu");
if(menuBtn&&menu){menuBtn.addEventListener("click",()=>{const open=menu.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(open));menuBtn.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú")});menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");menuBtn.setAttribute("aria-expanded","false")}))}
const progress=document.getElementById("progress"),toTop=document.getElementById("toTop");
function scrollUI(){const max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";if(toTop)toTop.classList.toggle("show",scrollY>450)}
addEventListener("scroll",scrollUI,{passive:true});scrollUI();if(toTop)toTop.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>io.observe(el))}else document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));
// Filtros de la galería
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");document.querySelectorAll(".photo-tile").forEach(tile=>tile.classList.toggle("hidden",btn.dataset.filter!=="all"&&tile.dataset.category!==btn.dataset.filter))}));
// Lightbox
const lb=document.getElementById("lightbox"),lbImg=document.getElementById("lightboxImg"),lbClose=document.getElementById("lightboxClose");
function closeLb(){if(lb){lb.classList.remove("open");document.body.style.overflow=""}}
document.querySelectorAll(".photo-tile").forEach(tile=>tile.addEventListener("click",()=>{if(!lb)return;lbImg.src=tile.dataset.full;lbImg.alt=tile.querySelector("img").alt;lb.classList.add("open");document.body.style.overflow="hidden"}));
if(lbClose)lbClose.addEventListener("click",closeLb);if(lb)lb.addEventListener("click",e=>{if(e.target===lb)closeLb()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLb()});
// Eco-reto: ocho preguntas de opción múltiple. No recopila datos personales.
const questions=[
 {topic:"BIODIVERSIDAD",q:"¿Qué significa biodiversidad?",a:["La variedad de seres vivos de un lugar","La cantidad de edificios de una ciudad","El clima de una región","El número de caminos"],c:0,why:"La biodiversidad incluye plantas, animales, hongos y microorganismos."},
 {topic:"POLINIZADORES",q:"¿Qué función realizan las abejas y mariposas al visitar flores?",a:["Cambian el color de las hojas","Ayudan a transportar polen","Limpian los ríos","Producen semillas directamente"],c:1,why:"Al transportar polen, muchos polinizadores ayudan a la reproducción de las plantas."},
 {topic:"BIENESTAR ANIMAL",q:"¿Cuál es la mejor forma de observar a un animal en el aviario?",a:["Gritarle para que se acerque","Darle comida propia","Observarlo sin molestarlo","Golpear suavemente la reja"],c:2,why:"Mantener distancia y evitar ruidos ayuda a reducir el estrés de los animales."},
 {topic:"RESIDUOS",q:"¿Qué debes hacer con la basura durante tu visita?",a:["Dejarla junto a un árbol","Llevarla o depositarla en el contenedor adecuado","Esconderla entre plantas","Arrojarla al agua"],c:1,why:"La disposición correcta de residuos ayuda a mantener limpio el parque."},
 {topic:"AGUA",q:"¿Por qué es importante evitar desperdiciar agua?",a:["Porque es un recurso necesario para la vida","Porque las plantas no la necesitan","Porque solo se usa para beber","Porque no tiene relación con la naturaleza"],c:0,why:"El agua es esencial para los seres vivos y el funcionamiento de los ecosistemas."},
 {topic:"FLORA",q:"Si encuentras una flor que te gusta, ¿qué es lo correcto?",a:["Arrancarla para llevártela","Pisarla para verla mejor","Dejarla en su sitio y observarla","Cortar sus hojas"],c:2,why:"Dejar las plantas en su lugar protege el hábitat y los recursos de los polinizadores."},
 {topic:"CONSERVACIÓN",q:"¿Qué acción beneficia a las áreas verdes?",a:["Dañar las ramas","Participar en jornadas de cuidado y reforestación autorizadas","Pisar los jardines","Dejar residuos"],c:1,why:"Las actividades organizadas de cuidado ayudan a mantener los espacios verdes."},
 {topic:"VISITA RESPONSABLE",q:"¿Qué debes hacer si no sabes si puedes alimentar a un animal?",a:["Darle cualquier alimento","Preguntar al personal y seguir sus indicaciones","Lanzarle comida desde lejos","Dejar comida en su recinto"],c:1,why:"Solo el personal responsable puede indicar si existe una alimentación autorizada."}
];
const start=document.getElementById("startGame"),quiz=document.getElementById("quiz"),startPanel=document.getElementById("gameStart"),result=document.getElementById("gameResult");
if(start&&quiz&&startPanel&&result){
 let index=0,score=0,locked=false;
 const count=document.getElementById("questionCount"),scoreEl=document.getElementById("score"),meter=document.getElementById("meterFill"),topic=document.getElementById("questionTopic"),qText=document.getElementById("questionText"),answers=document.getElementById("answers"),feedback=document.getElementById("feedback"),next=document.getElementById("nextQuestion");
 function showQuestion(){locked=false;const item=questions[index];count.textContent=`PREGUNTA ${index+1} DE ${questions.length}`;scoreEl.textContent=score;meter.style.width=`${(index/questions.length)*100}%`;topic.textContent=item.topic;qText.textContent=item.q;feedback.textContent="";feedback.className="feedback";next.classList.add("hidden");answers.innerHTML="";item.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=String.fromCharCode(65+i)+". "+answer;b.addEventListener("click",()=>choose(i));answers.appendChild(b)})}
 function choose(choice){if(locked)return;locked=true;const item=questions[index];const buttons=[...answers.children];buttons.forEach((b,i)=>{b.disabled=true;if(i===item.c)b.classList.add("correct");if(i===choice&&choice!==item.c)b.classList.add("wrong")});if(choice===item.c){score+=10;feedback.textContent="¡Correcto! "+item.why;feedback.classList.add("good")}else{feedback.textContent="¡Sigue aprendiendo! "+item.why;feedback.classList.add("bad")}scoreEl.textContent=score;next.textContent=index===questions.length-1?"Ver resultado →":"Siguiente pregunta →";next.classList.remove("hidden")}
 function finish(){quiz.classList.add("hidden");result.classList.remove("hidden");meter.style.width="100%";document.getElementById("finalScore").textContent=score;let title,message,medal;if(score>=70){title="¡Guardián ejemplar!";message="Tienes grandes conocimientos sobre el cuidado de la naturaleza. Sigue compartiendo buenas prácticas.";medal="🏅"}else if(score>=40){title="¡Explorador consciente!";message="Vas por buen camino. Con cada visita puedes aprender algo nuevo y ayudar al parque.";medal="🌿"}else{title="¡Aprendiz de la naturaleza!";message="Cada respuesta es una oportunidad para aprender. Explora las demás secciones y vuelve a intentarlo.";medal="🌱"}document.getElementById("resultTitle").textContent=title;document.getElementById("resultText").textContent=message;document.getElementById("resultMedal").textContent=medal}
 start.addEventListener("click",()=>{index=0;score=0;startPanel.classList.add("hidden");result.classList.add("hidden");quiz.classList.remove("hidden");showQuestion()});
 next.addEventListener("click",()=>{index++;if(index<questions.length)showQuestion();else finish()});
 document.getElementById("restartGame").addEventListener("click",()=>{result.classList.add("hidden");startPanel.classList.remove("hidden");meter.style.width="0%"});
}


// Compromisos para cuidar Ehécatl: contador y barra de avance.
const pledgeList=document.getElementById("pledgeList");
if(pledgeList){
  const checks=[...pledgeList.querySelectorAll('input[type="checkbox"]')];
  const count=document.getElementById("pledgeCount");
  const fill=document.getElementById("pledgeFill");
  function updatePledges(){
    const done=checks.filter(c=>c.checked).length;
    count.textContent=`${done} de ${checks.length}`;
    fill.style.width=`${done/checks.length*100}%`;
  }
  checks.forEach(c=>c.addEventListener("change",updatePledges));
  updatePledges();
}


// Rueda interactiva de fauna: el contenido se muestra al pasar el cursor o tocar.
const animalData={
 birds:{type:"AVES",name:"Aves del aviario",description:"En enero de 2026 se reportaron alrededor de 89 ejemplares de aves en el aviario. El dato representa ejemplares, no necesariamente especies.",count:"≈ 89 ejemplares reportados",caution:"La cantidad puede cambiar. Observa sin hacer ruido y nunca les des comida."},
 pollinators:{type:"POLINIZADORES",name:"Mariposas, abejas y otros visitantes florales",description:"El jardín de polinizadores ofrece plantas y flores que pueden atraer mariposas, abejas, abejorros y colibríes.",count:"Conteo público no confirmado",caution:"Evita arrancar flores o tocar insectos; son parte importante del ecosistema."},
 mammals:{type:"MAMÍFEROS",name:"Fauna del zoológico",description:"El parque cuenta con un espacio de zoológico para la observación y cuidado de fauna. La composición de especies y el número de ejemplares puede variar.",count:"Cantidad actual no verificada",caution:"No se publica aquí una cifra sin una fuente oficial vigente."},
 farm:{type:"ANIMALES DE GRANJA",name:"Animales de la granja",description:"Las áreas de granja permiten aprender sobre animales domésticos y la responsabilidad que implica su cuidado.",count:"Cantidad actual no verificada",caution:"Respeta barreras, indicaciones del personal y reglas de interacción."}
};
const wheelButtons=document.querySelectorAll(".wheel-segment");
wheelButtons.forEach(btn=>{
 const show=()=>{const d=animalData[btn.dataset.animal];if(!d)return;wheelButtons.forEach(b=>b.classList.toggle("active",b===btn));
 ["animalType","animalName","animalDescription","animalCount","animalCaution"].forEach((id,i)=>{const el=document.getElementById(id);if(el)el.textContent=[d.type,d.name,d.description,d.count,d.caution][i]})};
 btn.addEventListener("mouseenter",show);btn.addEventListener("focus",show);btn.addEventListener("click",show);
});
// Mini práctica de clasificación de residuos.
const recycleDescriptions={
 organic:["Residuo orgánico","Puede aprovecharse mediante compostaje cuando exista un sistema adecuado. Sepáralo de acuerdo con las indicaciones locales.","Correcto: orgánico."],
 recyclable:["Material reciclable","Si está limpio y seco, puede recuperarse. Deposítalo en el contenedor indicado y evita mezclarlo con restos de comida.","Correcto: reciclable."],
 nonrecyclable:["Residuo no reciclable común","Por su uso o contaminación, no suele recuperarse en el reciclaje común. Deposítalo en el contenedor correspondiente.","Correcto: no reciclable."],
 special:["Residuo de manejo especial o peligroso","No debe ir al bote común. Llévalo a un centro de acopio o punto de recepción autorizado; evita romperlo o manipularlo innecesariamente.","Correcto: manejo especial."]
};
document.querySelectorAll(".recycle-items button").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".recycle-items button").forEach(b=>b.classList.toggle("selected",b===btn));
 const d=recycleDescriptions[btn.dataset.waste];if(!d)return;
 document.getElementById("recycleTitle").textContent=d[0];
 document.getElementById("recycleText").textContent=d[1];
 document.getElementById("recycleFeedback").textContent=d[2];
}));
