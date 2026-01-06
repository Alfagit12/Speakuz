let user=null;
let question="";

const aiQuestions={
 travel:"Describe your last travel experience.",
 job:"Tell me about your dream job."
};

function show(id){
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 document.getElementById(id).classList.add("active");
}

function signup(){
 user={
  name:su_name.value,
  email:su_email.value,
  pass:su_pass.value,
  points:0,
  level:1
 };
 localStorage.setItem("user",JSON.stringify(user));
 alert("Ro‘yxatdan o‘tdingiz!");
 show("login");
}

function login(){
 const u=JSON.parse(localStorage.getItem("user"));
 if(!u||u.email!==li_email.value||u.pass!==li_pass.value){
  alert("Login xato");
  return;
 }
 user=u;
 uname.innerText=user.name;
 points.innerText=user.points;
 level.innerText=user.level;
 authBtn.innerText="Chiqish";
 authBtn.onclick=()=>{localStorage.clear();location.reload();}
 show("dashboard");
}

function startAI(t){
 question=aiQuestions[t];
 aiQuestion.innerText=question;
 userAnswer.value="";
 feedback.innerHTML="";
 show("practice");
}

function analyze(){
 const text=userAnswer.value;
 if(text.length<10){
  feedback.innerHTML="❌ Javob juda qisqa";
  return;
 }

 let score=Math.min(100, text.length*2);
 user.points+=10;
 if(user.points>=50) user.level=2;

 localStorage.setItem("user",JSON.stringify(user));

 feedback.innerHTML=`
 <b>AI Bahosi:</b> ${score}/100<br>
 ✅ Grammar: yaxshi<br>
 💡 Maslahat: ko‘proq misol keltiring
 `;
}
let recognition=null;

function startVoice(){
 if(!("webkitSpeechRecognition" in window)){
  alert("Brauzeringiz ovoz tanimaydi (Chrome ishlating)");
  return;
 }

 recognition = new webkitSpeechRecognition();
 recognition.lang = "en-US";
 recognition.continuous = false;
 recognition.interimResults = false;

 recognition.onstart = () => {
  userAnswer.value = "🎙 Tinglanmoqda...";
 };

 recognition.onresult = (e) => {
  const text = e.results[0][0].transcript;
  userAnswer.value = text;
 };

 recognition.onerror = () => {
  alert("Ovoz aniqlanmadi, yana urinib ko‘ring");
 };

 recognition.start();
}
