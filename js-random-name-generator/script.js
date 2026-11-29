let container = document.querySelector(".container");
let btn = document.querySelector(".btn-change");


let names = ["MS Dhoni", "Sachin", "Virat", "Goutam", "Suresh", "Yuvraj", "Kapil", "Harbhajan", "Rahul Dravid", "Sourav", "Virander", "Zaheer Khan" ];

let randomColour=()=>{
    let r= Math.floor(Math.random()*256);//color
    let g= Math.floor(Math.random()*256);//color
    let b= Math.floor(Math.random()*256);//color

    return `rgb(${r},${g}, ${b})`;

}

let randomPosition=()=>{
    let l = Math.floor((Math.random()*100));
    let r= Math.floor((Math.random()*100));

    return [l,r];
}


btn.addEventListener("click", ()=>{
    let random = Math.floor((Math.random()*names.length));

    let [l,r]=randomPosition(); //destructuring 





    let h2 = document.createElement("h2");
    h2.textContent= names[random];
    h2.style.color=randomColour();

    h2.style.top=`${l}%`;
    h2.style.left=`${r}%`

    container.appendChild(h2);

})



