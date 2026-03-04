const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

let timeout;

function circlesaclemove() {
    let xsacle = 1;
    let ysacle = 1;

    let xprev = 0;
    let yprev = 0;

    window.addEventListener("mousemove", function(e){
        clearTimeout(timeout)
        xsacle = gsap.utils.clamp(.8, 1.2, e.clientX - xprev)
        ysacle = gsap.utils.clamp(.8, 1.2, e.clientY - yprev)
    
        xprev = e.clientX;
        yprev = e.clientY;
    
        circleMouseFollower(xsacle, ysacle)
        
        timeout =  setTimeout(() => {
            document.querySelector("#miniCircle").style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(1, 1)`            
        }, 100);
    })
}
circlesaclemove();


function circleMouseFollower(xsacle, ysacle) {
    window.addEventListener("mousemove", function(e){
        document.querySelector("#miniCircle").style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(${xsacle}, ${ysacle})`
    })
}
circleMouseFollower()


function firstPageAnimated() {
    let t1 = gsap.timeline();

    t1.from("#nav", {
        y:'-10',
        opacity: 0,
        duration: 1.7,
        delay: -1,
        ease: Expo.easeInOut
    })
      .to(".boundingElem", {
        y: 0,
        duration: 2,
        stagger: .2,
        delay: -1,
        ease: Expo.easeInOut
    })
    .from("#hero_footer", {
        y: 10,
        opacity: 0,
        duration: 1.5,
        delay: -1,
        ease: Expo.easeInOut
    })
}
firstPageAnimated();


document.querySelectorAll(".elem").forEach(function(elem){
    let rotate = 0;
    let diffrot = 0;
    elem.addEventListener("mousemove", function(dets) {
        let diff = dets.clientY - elem.getBoundingClientRect().top; 
        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;      
        gsap.to(elem.querySelector("img"),{
            opacity: 1,
            ease: Power3,
            top: diff,
            left: dets.clientX,
            rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5)
        })
    elem.addEventListener("mouseleave", function(dets) {
        gsap.to(elem.querySelector("img"),{
            opacity: 0,
            duration: 0.5,
            ease: Power3,
        })
        
    })
}) 
}) 
