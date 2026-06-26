function cekPassword(){

let password = document.getElementById("password").value;

if(password=="er1006"){
    window.location.href="home.html";
}
else{
    document.getElementById("pesan").innerHTML="Salah Sayang!!! 😠";
}

}

// ==========================
// OPEN WHEN FUNCTION
// ==========================

function tampilSurat(type){

let judul = "";
let isi = "";

if(type=="kangen"){
    judul = "💌 Open when lo kangen gue";
    isi = "Er... Aku juga kangen Kamu. Kalau lagi baca ini, berarti kamu lagi kangen ya?";
}

else if(type=="capek"){
    judul = "💌 Open when lo capek";
    isi = "Istirahat dulu ya. Aku bangga sama kamu.";
}

else if(type=="sedih"){
    judul = "💌 Open when lo sedih";
    isi = "Sini aku peluk dari jauh dulu 🫂";
}

else if(type=="seneng"){
    judul = "💌 Open when lo seneng";
    isi = "Ikut seneng banget buat kamu 😆❤️";
}

else if(type=="berantem"){
    judul = "💌 Open when kita berantem";
    isi = "Yuk baikan ya. Aku nggak mau kehilangan kamu.";
}

document.getElementById("judulSurat").innerText = judul;

// reset isi dulu
document.getElementById("isiSurat").innerText = "";

document.getElementById("envelope").classList.remove("hidden");

// typing effect
typeWriter(isi, 0);

}
function tutupSurat(){
document.getElementById("suratBox").classList.add("hidden");
}
function createHearts(){
    const hearts = document.querySelector(".hearts");

    for(let i=0;i<20;i++){
        let span = document.createElement("span");
        span.innerHTML = "❤️";

        span.style.left = Math.random()*100 + "vw";
        span.style.animationDuration = (3 + Math.random()*5) + "s";
        span.style.fontSize = (10 + Math.random()*20) + "px";

        hearts.appendChild(span);
    }
}

createHearts();
let targetDate = new Date("2026-07-27").getTime();

function updateCountdown(){

let now = new Date().getTime();
let selisih = targetDate - now;

let hari = Math.floor(selisih / (1000 * 60 * 60 * 24));

document.getElementById("countdown").innerText =
"⏳ Menuju 1 bulan: " + hari + " hari lagi";

}

updateCountdown();
setInterval(updateCountdown, 1000);
function typeWriter(text, i){

if(i < text.length){

document.getElementById("isiSurat").innerHTML += text.charAt(i);

setTimeout(function(){
typeWriter(text, i + 1);
}, 30);

}

}
function tutupEnvelope(){
document.getElementById("envelope").classList.add("hidden");
document.getElementById("isiSurat").innerHTML = "";
}