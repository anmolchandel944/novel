
const books=document.querySelectorAll('.book');

const observer=new IntersectionObserver(e=>{
e.forEach(i=>{
if(i.isIntersecting){
i.target.style.opacity='1';
i.target.style.transform='translateY(0)';
}
});
});

books.forEach(b=>{
b.style.opacity='0';
b.style.transform='translateY(50px)';
b.style.transition='.7s';
observer.observe(b);
});

const particles=document.getElementById("particles");


const icons=[
"✉",
"⌘",
"✎",
"☽",
"❖",
"✦",
"✦","✧","✶","✹"
];

for(let i=0;i<80;i++){

const p=document.createElement("span");

p.classList.add("particle");

p.innerHTML=
icons[Math.floor(Math.random()*icons.length)];

p.style.left=Math.random()*100+"%";

p.style.fontSize=
(Math.random()*12+10)+"px";

p.style.animationDuration=
(Math.random()*12+8)+"s";

p.style.animationDelay=
(Math.random()*5)+"s";

particles.appendChild(p);

}