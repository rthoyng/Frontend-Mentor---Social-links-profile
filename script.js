const card = document.querySelector(".card"); 
const profile = document.querySelector(".profile");

const imageDefault = "images/image03.png";
const imageChange = "images/image03b.png";


function swapImage(newSrc) {
    profile.classList.add('fade-out');


    setTimeout(() =>{
        profile.src = newSrc;
        profile.classList.remove('fade-out');
    }, 150)
}

card.addEventListener("mouseover", ()=>
    swapImage(imageChange));

card.addEventListener("mouseleave", ()=>
    swapImage(imageDefault));


/*card.addEventListener("mouseover", ()=>{
    profile.src = "./images/image03b.png";
   // profile.classList.toggle("fadeOut");
})
card.addEventListener("mouseleave", ()=>{
    profile.src = "./images/image03.png"
   // profile.classList.toggle("fadeOut");
})
*/


