// ===============================
// TYPEWRITER EFFECT
// ===============================

const text = "Error 404: Your Smile Not Found 💔";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 70);
    }
}

window.onload = () => {
    typeWriter();
    createHearts();
};

// ===============================
// FLOATING HEARTS
// ===============================

function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = ["❤️","💖","💕","💗","💘"][Math.floor(Math.random()*5)];

        heart.style.left = Math.random()*100+"vw";

        heart.style.fontSize = (20 + Math.random()*20)+"px";

        heart.style.animationDuration = (5 + Math.random()*4)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },9000);

    },350);

}

// ===============================
// RUNAWAY NO BUTTON
// ===============================

const noBtn = document.getElementById("no");

noBtn.addEventListener("mouseover",()=>{

    const x = Math.random()*(window.innerWidth-180);

    const y = Math.random()*(window.innerHeight-100);

    noBtn.style.position="fixed";
    noBtn.style.left=x+"px";
    noBtn.style.top=y+"px";

});

// Mobile click
noBtn.addEventListener("click",()=>{

    alert("Oops! 😝 This option has been disabled by the Department of Loving Shreya ❤️");

});

// ===============================
// YES BUTTON
// ===============================

const yesBtn = document.getElementById("yes");

yesBtn.addEventListener("click",()=>{

    document.getElementById("popup").style.display="block";

    yesBtn.innerHTML="❤️ Thank You Pookie ❤️";

    yesBtn.disabled=true;

    rainHearts();

    window.scrollTo({

        top:document.body.scrollHeight,

        behavior:"smooth"

    });

});

// ===============================
// HEART RAIN
// ===============================

function rainHearts(){

    for(let j=0;j<120;j++){

        setTimeout(()=>{

            const heart=document.createElement("div");

            heart.className="heart";

            heart.innerHTML=["❤️","💖","💕","💘","💝"][Math.floor(Math.random()*5)];

            heart.style.left=Math.random()*100+"vw";

            heart.style.fontSize=(18+Math.random()*25)+"px";

            heart.style.animationDuration=(3+Math.random()*2)+"s";

            document.body.appendChild(heart);

            setTimeout(()=>{

                heart.remove();

            },6000);

        },j*70);

    }

}

// ===============================
// TITLE GLOW
// ===============================

setInterval(()=>{

    document.querySelector(".title").style.textShadow=
    "0 0 "+(10+Math.random()*20)+"px #ff4d88";

},600);

// ===============================
// HEART CURSOR
// ===============================

document.addEventListener("click",(e)=>{

    const heart=document.createElement("div");

    heart.innerHTML="💖";

    heart.style.position="fixed";
    heart.style.left=e.clientX+"px";
    heart.style.top=e.clientY+"px";
    heart.style.fontSize="30px";
    heart.style.pointerEvents="none";
    heart.style.transition="1s";
    heart.style.zIndex="9999";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.transform="translateY(-120px) scale(2)";
        heart.style.opacity="0";

    },50);

    setTimeout(()=>{

        heart.remove();

    },1000);

});

// ===============================
// RANDOM LOVE QUOTES
// ===============================

const quotes = [

"Your smile is my favorite place. ❤️",

"I'll keep trying until you smile again. 🌸",

"You deserve flowers every day. 🌹",

"My favorite notification would always be from you. 💕",

"You are worth every apology. ❤️"

];

setInterval(()=>{

    console.log(quotes[Math.floor(Math.random()*quotes.length)]);

},5000);