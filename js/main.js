
// 1. Өнөөдрийн он сар өдөр, цаг
function tick(){var d=new Date(),p=n=>String(n).padStart(2,"0");
document.getElementById("today").textContent=d.getFullYear()+" оны "+(d.getMonth()+1)+" сарын "+d.getDate()+" өдөр";
document.getElementById("clock").textContent=p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds());}
tick();setInterval(tick,1000);
// 2. Гарчиг үсэг үсгээр бичигдэх хөдөлгөөн
var t=document.getElementById("typed");
if(t){var s=t.dataset.text,i=0;(function f(){t.textContent=s.slice(0,i++);if(i<=s.length)setTimeout(f,70)})();}
// 3. Тоо өсөх хөдөлгөөн
document.querySelectorAll(".count").forEach(function(e){var n=+e.dataset.n,c=0,st=Math.ceil(n/60);
var id=setInterval(function(){c+=st;if(c>=n){c=n;clearInterval(id)}e.textContent=c},30)});
// 4. Хэрэглэгч бүртгэх, нэвтрэх (localStorage)
var users=JSON.parse(localStorage.getItem("users")||"[]");
var rf=document.getElementById("regForm");
if(rf)rf.onsubmit=function(e){e.preventDefault();var u=ru.value.trim();
 if(users.some(x=>x.u==u)){msg.textContent="Энэ нэр бүртгэлтэй байна.";return}
 users.push({u:u,e:re.value,p:rp.value});localStorage.setItem("users",JSON.stringify(users));
 msg.className="text-success";msg.textContent="Амжилттай бүртгэгдлээ! Нэвтэрнэ үү.";setTimeout(()=>location="login.html",1200)};
var lf=document.getElementById("loginForm");
if(lf)lf.onsubmit=function(e){e.preventDefault();
 var f=users.find(x=>x.u==lu.value&&x.p==lp.value);
 if(f){localStorage.setItem("current",f.u);location="index.html"}else msg.textContent="Нэр эсвэл нууц үг буруу байна."};
var cur=localStorage.getItem("current");
if(cur)document.getElementById("userbox").innerHTML='<i class="bi bi-person-check-fill"></i> Сайн уу, '+cur+' | <a href="#" id="out">Гарах</a>',
 document.getElementById("out").onclick=function(){localStorage.removeItem("current");location="index.html"};
// 5. Захиалгын форм
var of=document.getElementById("orderForm");
if(of)of.onsubmit=function(e){e.preventDefault();alert("Таны захиалга хүлээн авлаа. Бид тантай удахгүй холбогдоно!");of.reset()};
// Zurag deer darahad tomruulj haruulah
document.querySelectorAll(".gal").forEach(function(img){
  img.style.cursor="zoom-in";
  img.onclick=function(){
    document.getElementById("bigImg").src=img.src;
    new bootstrap.Modal(document.getElementById("imgModal")).show();
  };
});
// Ажилласан хугацаа (2014-01-01-ээс өнөөдрийг хүртэл)
var wy=document.getElementById("wy");
if(wy){
  var start=new Date(2014,0,1), now=new Date();
  var y=now.getFullYear()-start.getFullYear();
  var m=now.getMonth()-start.getMonth();
  var d=now.getDate()-start.getDate();
  if(d<0){m--; d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}
  if(m<0){y--; m+=12;}
  document.getElementById("wy").textContent=y;
  document.getElementById("wm").textContent=m;
  document.getElementById("wd").textContent=d;
  document.getElementById("wtotal").textContent=Math.floor((now-start)/86400000).toLocaleString();
}
// Тээврийн машин сонгох tsesnii tovch
var vd=document.querySelector(".vd");
if(vd){
  document.getElementById("vdBtn").onclick=function(e){e.stopPropagation();vd.classList.toggle("open")};
  document.addEventListener("click",function(e){if(!vd.contains(e.target))vd.classList.remove("open")});
}