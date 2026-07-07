const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.onclick = () => {
    nav.classList.toggle("active");
};

// Scroll Reveal

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if(top < windowHeight - 100){
            section.classList.add("active");
        }

    });

});

// Counter Animation

const counters = document.querySelectorAll(".counter");

let started = false;

window.addEventListener("scroll", () => {

    const stats = document.querySelector(".stats");

    const top = stats.getBoundingClientRect().top;

    if(top < window.innerHeight && !started){

        started = true;

        counters.forEach(counter => {

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 150;

            const update = () => {

                count += speed;

                if(count < target){

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(update);

                }else{

                    counter.innerText = target.toLocaleString();

                }

            };

            update();

        });

    }

});