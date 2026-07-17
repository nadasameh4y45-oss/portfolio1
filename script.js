const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Message Sent Successfully ❤️");
    });
}
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});