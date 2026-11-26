let txt = document.querySelector("h1");
let btn= document.getElementById("color-btn");

btn.addEventListener("click", ()=>{

    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);

    const ramdomColor = `rgb(${r}, ${g}, ${b})`;

    txt.style.color=ramdomColor;

    

})