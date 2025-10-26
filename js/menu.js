(function(){

    const openButton = document.querySelector('.nav__menu');
    const menu = document.querySelector('.nav__link');
    const closeMenu = document.querySelector('.nav__close');

    


    openButton.addEventListener('click', ()=>{
        menu.classList.add('nav__link--show');

    });

    closeMenu.addEventListener('click', ()=>{
        menu.classList.remove('nav__link--show');
    });

})();



// ---------SCROLL REVIEW----------- //

ScrollReveal({ 
    distance:'80px',
    duration: 2000,
    delay: 200,
    easing: "ease-out",
    interval:200,
    // reset: true,

});


ScrollReveal().reveal('.hero__container, .section-services, .estudio, .nosotros, .estudio, .footer');
