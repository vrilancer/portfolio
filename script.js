/*=========================================
VRILANCER PORTFOLIO
Part 1
=========================================*/


/*=========================
SMOOTH SCROLL
=========================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


/*=========================
ACTIVE NAVBAR
=========================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

const sectionHeight=section.clientHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#" + current){

link.classList.add("active");

}

});

});


/*=========================
HEADER BACKGROUND
=========================*/

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>60){

header.style.background="rgba(232,226,216,.92)";

header.style.boxShadow="0 10px 30px rgba(0,0,0,.08)";

}

else{

header.style.background="rgba(232,226,216,.75)";

header.style.boxShadow="none";

}

});


/*=========================
SCROLL REVEAL
=========================*/

const reveals=document.querySelectorAll(

".service-card,.project-card,.gallery-card,.company,.about-text,.technical,.creative,.contact,.section-title"

);

function reveal(){

const trigger=window.innerHeight*0.85;

reveals.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<trigger){

item.classList.add("active");

item.classList.add("reveal");

}

});

}

window.addEventListener("scroll",reveal);

window.addEventListener("load",reveal);


/*=========================
BACK TO TOP BUTTON
=========================*/

const topButton=document.createElement("a");

topButton.href="#";

topButton.className="top-btn";

topButton.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topButton.classList.add("show");

}

else{

topButton.classList.remove("show");

}

});


/*=========================
BUTTON RIPPLE EFFECT
=========================*/

const buttons=document.querySelectorAll(

".primary-btn,.email-btn,.resume-dropdown button"

);

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const rect=this.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=e.clientX-rect.left-size/2+"px";

ripple.style.top=e.clientY-rect.top-size/2+"px";

ripple.classList.add("ripple");

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});


/*=========================
PROJECT CARD HOVER
=========================*/

document.querySelectorAll(".project-card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

card.style.transform=

`perspective(900px)
rotateY(${(x-rect.width/2)/30}deg)
rotateX(${-(y-rect.height/2)/30}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateY(0deg) rotateX(0deg)";

});

});


/*=========================
GALLERY CARD HOVER
=========================*/

document.querySelectorAll(".gallery-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transition=".35s";

});

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

card.style.transform=

`rotateX(${-(y-rect.height/2)/35}deg)
rotateY(${(x-rect.width/2)/35}deg)
translateY(-8px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0)";

});

});


/*=========================
PREVENT IMAGE DRAG
=========================*/

document.querySelectorAll("img").forEach(img=>{

img.setAttribute("draggable","false");

});


console.log("VRILANCER Portfolio Loaded ✓");

/*=========================================
VRILANCER PORTFOLIO
Part 2
=========================================*/


/*=========================
TYPEWRITER TAGLINE
=========================*/

const tagline = document.querySelector(".hero h3");

const texts = [
"Creative enough to imagine. Technical enough to build.",
"Science meets storytelling.",
"Designing ideas. Engineering impact.",
"Where Biology meets Beautiful Design."
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typeWriter() {

    if (!tagline) return;

    const current = texts[textIndex];

    if (!deleting) {

        tagline.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeWriter, 1800);

            return;
        }

    } else {

        tagline.textContent = current.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= texts.length)
                textIndex = 0;
        }
    }

    setTimeout(typeWriter, deleting ? 35 : 80);

}

window.addEventListener("load", typeWriter);


/*=========================
CURSOR GLOW
=========================*/

const glow = document.createElement("div");

glow.className = "cursor-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove", e => {

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});


/*=========================
FLOATING BACKGROUND
=========================*/

document.querySelectorAll(".circle").forEach(circle => {

    const speed = Math.random() * 12 + 6;

    let angle = Math.random() * 360;

    function animate() {

        angle += .003 * speed;

        circle.style.transform =

            `translate(
            ${Math.sin(angle) * 25}px,
            ${Math.cos(angle) * 25}px
            )`;

        requestAnimationFrame(animate);

    }

    animate();

});


/*=========================
SKILL TAG ANIMATION
=========================*/

const skillTags = document.querySelectorAll(".skill-tags span");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            skillTags.forEach((tag, i) => {

                setTimeout(() => {

                    tag.style.opacity = 1;

                    tag.style.transform = "translateY(0px)";

                }, i * 70);

            });

        }

    });

}, {

    threshold: .3

});

const skillSection = document.querySelector(".skills");

if (skillSection)
    observer.observe(skillSection);

skillTags.forEach(tag => {

    tag.style.opacity = 0;

    tag.style.transform = "translateY(35px)";

});


/*=========================
COMPANY HOVER
=========================*/

document.querySelectorAll(".company").forEach(company => {

    company.addEventListener("mouseenter", () => {

        company.style.boxShadow =
            "0 20px 50px rgba(0,0,0,.18)";

    });

    company.addEventListener("mouseleave", () => {

        company.style.boxShadow = "";

    });

});


/*=========================
PARALLAX HERO
=========================*/

window.addEventListener("mousemove", e => {

    const x = e.clientX / window.innerWidth;

    const y = e.clientY / window.innerHeight;

    document.querySelectorAll(".circle").forEach((circle, index) => {

        const movement = (index + 1) * 15;

        circle.style.marginLeft = x * movement + "px";

        circle.style.marginTop = y * movement + "px";

    });

});


/*=========================
SECTION FADE
=========================*/

const fadeItems = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    fadeItems.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 120) {

            section.style.opacity = 1;

            section.style.transform = "translateY(0px)";

        }

    });

});

fadeItems.forEach(section => {

    section.style.opacity = 0;

    section.style.transform = "translateY(60px)";

    section.style.transition = "1s";

});


/*=========================
GALLERY STAGGER
=========================*/

const galleryCards = document.querySelectorAll(".gallery-card");

galleryCards.forEach((card, index) => {

    card.style.transitionDelay = `${index * .08}s`;

});


/*=========================
PROJECT SHADOW
=========================*/

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 35px 80px rgba(0,0,0,.18)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "";

    });

});


/*=========================
AUTO YEAR
=========================*/

const footer = document.querySelector("footer p:last-child");

if (footer) {

    footer.innerHTML =
        `© ${new Date().getFullYear()} All Rights Reserved.`;

}


/*=========================
CONSOLE MESSAGE
=========================*/

console.log("Animations Loaded ✓");

/*=========================================
VRILANCER PORTFOLIO
Part 3
=========================================*/


/*=========================
LOADING SCREEN
=========================*/

const loader = document.createElement("div");

loader.id = "loader";

loader.innerHTML = `
<div class="loader-content">
<h1>VRILANCER</h1>
<p>Building Experiences...</p>
</div>
`;

document.body.prepend(loader);

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.remove();

        }, 700);

    }, 1000);

});


/*=========================
SCROLL PROGRESS BAR
=========================*/

const progress = document.createElement("div");

progress.id = "progressBar";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progressHeight =
        (window.scrollY / totalHeight) * 100;

    progress.style.width = progressHeight + "%";

});


/*=========================
HAMBURGER MENU
=========================*/

const menuButton = document.createElement("div");

menuButton.className = "menu-btn";

menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

document.querySelector("nav").appendChild(menuButton);

menuButton.addEventListener("click", () => {

    document.querySelector("nav ul").classList.toggle("show");

});


/*=========================
LIGHT / DARK MODE
=========================*/

const modeButton = document.createElement("button");

modeButton.className = "theme-toggle";

modeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';

document.body.appendChild(modeButton);

modeButton.onclick = () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        modeButton.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        modeButton.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

};


/*=========================
CLICK PARTICLES
=========================*/

document.addEventListener("click", e => {

    for (let i = 0; i < 10; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = e.clientX + "px";

        particle.style.top = e.clientY + "px";

        particle.style.setProperty(
            "--x",
            (Math.random() - .5) * 180 + "px"
        );

        particle.style.setProperty(
            "--y",
            (Math.random() - .5) * 180 + "px"
        );

        document.body.appendChild(particle);

        setTimeout(() => {

            particle.remove();

        }, 900);

    }

});


/*=========================
NAVBAR SHRINK
=========================*/

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 80) {

        nav.style.padding = "12px 8%";

    } else {

        nav.style.padding = "18px 8%";

    }

});


/*=========================
LAZY IMAGE FADE
=========================*/

const lazyImages = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = 1;

            entry.target.style.transform = "scale(1)";

        }

    });

});

lazyImages.forEach(img => {

    img.style.opacity = 0;

    img.style.transform = "scale(.96)";

    img.style.transition = ".7s";

    imageObserver.observe(img);

});


/*=========================
COPY EMAIL
=========================*/

const emailButton = document.querySelector(".email-btn");

if (emailButton) {

    emailButton.addEventListener("contextmenu", e => {

        e.preventDefault();

        navigator.clipboard.writeText(
            "vrilancerofficial@gmail.com"
        );

        alert("Email copied!");

    });

}


/*=========================
KEYBOARD SHORTCUT
Press D to toggle theme
=========================*/

document.addEventListener("keydown", e => {

    if (e.key.toLowerCase() === "d") {

        modeButton.click();

    }

});


/*=========================
PRELOAD IMAGES
=========================*/

window.addEventListener("load", () => {

    document.querySelectorAll("img").forEach(img => {

        const preload = new Image();

        preload.src = img.src;

    });

});


/*=========================
WELCOME MESSAGE
=========================*/

setTimeout(() => {

    console.log(
`✨ Welcome to VRILANCER Portfolio

Biotechnology • Bioinformatics • Multimedia Designer

Designed & Developed by Vrinda Sharma`
);

}, 1200);


/*=========================
END
=========================*/