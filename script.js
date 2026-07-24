// ===============================
// Smooth Scrolling
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});



// ===============================
// Contact Form Validation
// ===============================

const contactForm = document.getElementById("contactForm");


if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();


        let name = document.getElementById("name").value;

        let email = document.getElementById("email").value;

        let message = document.getElementById("message").value;



        if(name === "" || email === "" || message === ""){

            alert("Please fill all required fields");

            return;

        }



        alert(
            "Thank you " + name +
            "! Your message has been sent successfully."
        );


        contactForm.reset();


    });

}




// ===============================
// Scroll Reveal Animation
// ===============================


const cards = document.querySelectorAll(
    ".service-card, .portfolio-card, .testimonial-card, .pricing-card"
);



function revealOnScroll(){

    cards.forEach(card => {


        let position =
        card.getBoundingClientRect().top;


        let screenHeight =
        window.innerHeight;



        if(position < screenHeight - 100){

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }


    });

}



cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(50px)";

    card.style.transition = "0.6s ease";

});



window.addEventListener(
    "scroll",
    revealOnScroll
);


revealOnScroll();




// ===============================
// Navbar Shadow On Scroll
// ===============================


const nav = document.querySelector("nav");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        nav.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.12)";

    }

    else{

        nav.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.05)";

    }


});



// ===============================
// Current Year Update
// ===============================


const year = new Date().getFullYear();


const copyright =
document.querySelector(".copyright");


if(copyright){

    copyright.innerHTML =
    `© ${year} NorthPeak Digital. All Rights Reserved.`;

}