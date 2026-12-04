(() => {
  const $ = id => document.getElementById(id);
  const start = $("startGame"), board = $("gameBoard"), intro = $("gameStart");
  if (!start || !board) return;

  const zones = [
    {name:"BOSQUE VIVO", badge:"🌳", title:"Protector del bosque", desc:"Reconoce qué acciones ayudan a mantener sanos los árboles y las plantas.", hint:"Piensa en el suelo, el agua y el espacio que necesitan las raíces.", questions:[
      {q:"Encuentras una planta pequeña junto al camino. ¿Qué haces?",v:"🌱",a:["La arrancas para llevártela","La dejas crecer y evitas pisarla","Le echas cualquier líquido"],correct:1,why:"¡Correcto! Respetar las plantas permite que sigan creciendo y formando parte del ecosistema."},
      {q:"¿Qué ayuda más a los polinizadores como abejas y mariposas?",v:"🦋",a:["Conservar flores y plantas nativas","Perseguirlos para verlos de cerca","Retirar todas las flores"],correct:0,why:"Las flores ofrecen alimento a muchos polinizadores. Observarlos sin molestarlos es lo mejor."},
      {q:"¿Qué necesita un árbol para desarrollarse?",v:"🌳",a:["Pintura en el tronco","Agua, suelo adecuado y espacio","Clavar objetos en su corteza"],correct:1,why:"El agua, el suelo y el espacio permiten que las raíces y el árbol se desarrollen."}
    ]},
    {name:"HOGAR DE LAS AVES",badge:"🐦",title:"Aliado de la fauna",desc:"Las aves y otros animales necesitan tranquilidad y un entorno seguro. Elige cómo actuar.",hint:"La mejor opción protege al animal y evita alterar su comportamiento natural.",questions:[
      {q:"Ves un ave descansando. ¿Cómo la observas?",v:"🐦",a:["A distancia y sin hacer ruido","La persigues para tomar una foto","Intentas tocarla"],correct:0,why:"Mantener distancia evita estrés y permite que el ave continúe con sus actividades."},
      {q:"¿Qué haces si encuentras un animal silvestre que parece herido?",v:"🦉",a:["Lo llevas a casa y lo alimentas","Lo manipulas para revisarlo","Avisas a personal capacitado o autoridades ambientales"],correct:2,why:"El personal especializado puede valorar al animal y atenderlo de forma segura."},
      {q:"¿Cuál es una forma responsable de ayudar a la fauna?",v:"🪺",a:["Darles comida procesada","No destruir nidos ni refugios","Hacer ruido para que se acerquen"],correct:1,why:"Respetar nidos y refugios protege a las especies y sus ciclos naturales."}
    ]},
    {name:"ZONA LIMPIA",badge:"♻️",title:"Maestro de las 5R",desc:"Clasifica los residuos y toma decisiones para reducir la contaminación.",hint:"Antes de tirar algo, piensa si puedes rechazarlo, reducirlo, reutilizarlo o reciclarlo.",sort:true,items:[
      {icon:"🍌",name:"Cáscara de fruta",type:"org",why:"Los restos de frutas son residuos orgánicos y pueden aprovecharse mediante compostaje adecuado."},
      {icon:"🧴",name:"Botella de plástico vacía",type:"rec",why:"Una botella limpia y separada puede dirigirse al reciclaje según las reglas locales."},
      {icon:"📄",name:"Hoja de papel limpia",type:"rec",why:"El papel limpio y seco suele ser reciclable."},
      {icon:"🥫",name:"Lata vacía",type:"rec",why:"Los metales pueden recuperarse si se separan correctamente."}
    ]},
    {name:"RETO FINAL",badge:"🏞️",title:"Decisión por el futuro",desc:"El parque está organizando una jornada de cuidado. Elige el plan que genera un beneficio duradero.",hint:"Busca una acción que combine prevención, participación y respeto por la naturaleza.",questions:[
      {q:"¿Qué plan beneficia más al parque a largo plazo?",v:"🌎",a:["Hacer una jornada de limpieza y reducir residuos desde el origen","Limpiar una vez y seguir usando desechables","Cortar plantas para que todo se vea despejado"],correct:0,why:"Prevenir residuos y participar de forma constante ayuda a mantener el parque saludable."},
      {q:"Un visitante deja basura en el jardín. ¿Qué respuesta es mejor?",v:"🗑️",a:["Ignorarla siempre","Depositarla correctamente si es seguro y promover que todos mantengan limpio el lugar","Esconderla entre los arbustos"],correct:1,why:"La limpieza responsable y la participación de visitantes ayudan a proteger el espacio."},
      {q:"¿Qué significa cuidar Ehécatl?",v:"💚",a:["Cuidar solo los juegos","Proteger plantas, animales, agua y espacios comunes","Visitarlo sin respetar las reglas"],correct:1,why:"Un parque sano depende del cuidado de todos sus elementos y de quienes lo visitan."}
    ]}
  ];

  let zone=0, step=0, score=0, lives=3, correct=0, answered=0, hintUsed=false, locked=false, earned=[];
  const setText=(id,value)=>$(id).textContent=value;
  const updateHud=()=>{
    setText("score",score); setText("lives","❤️".repeat(lives)+"🖤".repeat(3-lives));
    setText("badgeCount",earned.length+" / 4");
    document.querySelectorAll("#zoneProgress span").forEach((el,i)=>{el.classList.toggle("active",i===zone);el.classList.toggle("done",i<zone||earned.includes(i));});
  };
  const feedback=(msg,good=false)=>{const el=$("gameFeedback");el.textContent=msg;el.style.color=good?"#397447":"#9a553b";};
  const showNext=()=>{$("continueButton").classList.remove("hidden");};
  const begin=()=>{intro.classList.add("hidden");$("gameFinish").classList.add("hidden");board.classList.remove("hidden");zone=0;step=0;score=0;lives=3;correct=0;answered=0;earned=[];updateHud();render();};
  function render(){
    locked=false;hintUsed=false;$("continueButton").classList.add("hidden");$("hintButton").disabled=false;feedback("");
    const z=zones[zone];setText("zoneKicker","ZONA "+(zone+1)+" · "+z.name);setText("challengeNumber","RETO "+(step+1)+" DE "+(z.sort?1:z.questions.length));
    $("challengeVisual").textContent=z.badge+"  "+(z.sort?"♻️":"✦");
    setText("challengeTitle",z.title);setText("challengeText",z.desc);
    const area=$("challengeArea");area.innerHTML="";
    if(z.sort){renderSort(area,z);}else{renderQuestion(area,z.questions[step]);}
  }
  function renderQuestion(area,item){
    $("challengeVisual").textContent=item.v;
    item.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer-option";b.textContent=String.fromCharCode(65+i)+". "+answer;b.addEventListener("click",()=>choose(i,item,b));area.appendChild(b);});
  }
  function choose(index,item,button){
    if(locked)return;locked=true;answered++;
    const buttons=[...$("challengeArea").querySelectorAll("button")];
    buttons.forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add("correct");});
    if(index===item.correct){score+=10;correct++;feedback("¡Respuesta correcta! "+item.why,true);}
    else{lives=Math.max(0,lives-1);button.classList.add("wrong");feedback("No exactamente. "+item.why);}
    updateHud();showNext();
  }
  function renderSort(area,z){
    const prompt=document.createElement("p");prompt.textContent="Selecciona el contenedor correcto para cada residuo:";area.appendChild(prompt);
    z.items.forEach((item,i)=>{
      const wrap=document.createElement("div");wrap.className="sort-card";
      const label=document.createElement("strong");label.textContent=item.icon+" "+item.name;wrap.appendChild(label);
      const choices=document.createElement("div");choices.className="sort-grid";
      [["org","🟤 Orgánico"],["rec","🔵 Reciclable"]].forEach(([type,name])=>{const b=document.createElement("button");b.className="sort-option";b.textContent=name;b.addEventListener("click",()=>{
        if(b.disabled||locked)return;const siblings=[...choices.querySelectorAll("button")];siblings.forEach(x=>x.disabled=true);
        if(type===item.type){b.classList.add("correct");score+=5;correct++;feedback("¡Bien clasificado! "+item.why,true);}
        else{b.classList.add("wrong");lives=Math.max(0,lives-1);feedback("Revisa la clasificación. "+item.why);}
        answered++;updateHud();if(i===z.items.length-1){locked=true;showNext();}
      });choices.appendChild(b);});
      wrap.append(label,choices);area.appendChild(wrap);
    });
  }
  $("hintButton").addEventListener("click",()=>{if(hintUsed)return;hintUsed=true;const z=zones[zone];const item=z.sort?z.hint:z.questions[step].hint||z.hint;$("gameFeedback").textContent="💡 Pista: "+item;score=Math.max(0,score-2);updateHud();$("hintButton").disabled=true;});
  $("continueButton").addEventListener("click",()=>{
    const z=zones[zone];
    if(z.sort||step===z.questions.length-1){earned.push(zone);zone++;step=0;if(zone>=zones.length){finish();return;}}
    else step++;
    updateHud();render();
  });
  function finish(){
    board.classList.add("hidden");$("gameFinish").classList.remove("hidden");
    const percent=answered?Math.round(correct/answered*100):0;
    setText("finalScore",score);setText("finalBadges",earned.length+"/4");setText("finalAccuracy",percent+"%");
    setText("finishTitle",score>=90?"¡Guardián extraordinario!":score>=60?"¡Gran protector del parque!":"¡Misión completada!");
    setText("finishText",score>=90?"Tus decisiones ayudan a construir un parque más saludable. ¡Sigue compartiendo lo aprendido!": "Cada reto es una oportunidad para aprender. Recuerda aplicar estas acciones cuando visites un espacio natural.");
    setText("finishIcon",score>=90?"🏆":score>=60?"🥇":"🌱");
    $("badgeShelf").innerHTML=zones.map((z,i)=>`<div class="badge-item"><b>${earned.includes(i)?z.badge:"🔒"}</b><small>${earned.includes(i)?z.name:"Insignia pendiente"}</small></div>`).join("");
  }
  start.addEventListener("click",begin);$("restartGame").addEventListener("click",begin);
})();