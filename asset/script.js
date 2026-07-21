// ===============================
// PORTFOLIO JAVASCRIPT
// ===============================

// Navbar berubah saat di-scroll
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {
        header.style.background = "rgba(15,23,42,0.95)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";
    } else {
        header.style.background = "transparent";
        header.style.boxShadow = "none";
    }
});

// Smooth Scroll
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });
});

// Animasi muncul saat scroll
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

}, {
    threshold:0.2
});

document.querySelectorAll("section").forEach(sec=>{
    observer.observe(sec);
});

// Hover foto profil
const foto = document.querySelector(".hero-image img");

if(foto){

    foto.addEventListener("mouseenter",()=>{

        foto.style.transform="scale(1.05)";
        foto.style.transition=".4s";

    });

    foto.addEventListener("mouseleave",()=>{

        foto.style.transform="scale(1)";

    });

}

// Form Contact
const form=document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Terima kasih, pesan berhasil dikirim!");

form.reset();

});

}
// ===============================
// Efek Logo
// ===============================

const logo = document.querySelector(".logo");

if (logo) {

    logo.addEventListener("mouseenter", function () {
        logo.style.color = "#ff7bd5";
        logo.style.transform = "scale(1.1)";
        logo.style.transition = "0.3s";
    });

    logo.addEventListener("mouseleave", function () {
        logo.style.color = "";
        logo.style.transform = "scale(1)";
    });

}

// ===============================
// Efek Mengetik Judul
// ===============================

const title = document.querySelector(".hero-text h1");

if (title) {

    const text = title.textContent;
    title.textContent = "";

    let i = 0;

    function typing() {

        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(typing, 70);
        }

    }

    typing();

}

// ===============================
// Tahun Footer Otomatis
// ===============================

const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML = "© " + new Date().getFullYear() + " Yulanda Jihan Amelia | Portfolio";
}
// ===============================
// Animasi Card Saat Mouse Masuk
// ===============================

const cards = document.querySelectorAll(
    ".project-card, .skill, .edu-card, .experience-box"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
        card.style.transition = "0.4s";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });

});

// ===============================
// Efek Tombol
// ===============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {
        btn.style.boxShadow = "0 0 25px #ff7bd5";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.boxShadow = "none";
    });

});

// ===============================
// Efek Loading
// ===============================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});