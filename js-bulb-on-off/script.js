let bulb = document.querySelector(".bulb"); // selection1
let btn = document.querySelector("#btn1"); // selection2

let flag=true;

btn.addEventListener("click", ()=>{
    
    // if(flag){
    //     bulb.style.backgroundColor = "yellow";
    //     btn.textContent="OFF";
    //     flag=false;
    // }else{
    //     bulb.style.backgroundColor="transparent";
    //     btn.textContent="ON"
    //     flag=true;
    // } // 1st approach

    if(bulb.classList.toggle("bg")){
        btn.textContent="OFF";
    }else{
        btn.textContent="ON";
    }
})
