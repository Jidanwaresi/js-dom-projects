let btn = document.querySelector(".btn-change");
let img = document.querySelector("img");

// //Switch between the first and second image on each click
// let key= true;
// btn.addEventListener("click", ()=>{
//     if(key){
//         img.setAttribute("src", "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")
//         key=false;
//     }else{
//         img.setAttribute("src","https://plus.unsplash.com/premium_photo-1685086785054-d047cdc0e525?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")
//         key=true;
//     }
// })


// Cycle through multiple images on each button click
let arr =["https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1669023414180-4dcf35d943e1?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1564865878688-9a244444042a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://plus.unsplash.com/premium_photo-1664298147945-7682ce2aa53f?q=80&w=1429&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1626159592381-f6e8bccda33f?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1609954044392-859c21f03569?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1607523751675-a5c894ceb6bc?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1631169482140-d94ebc2668d9?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1625931195769-2cd501c2237b?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1537444532052-2afbf769b76c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "https://images.unsplash.com/photo-1618556391870-aa21debfe537?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"];

let index = 0;
btn.addEventListener("click", ()=>{
    index++;

    if(index>=arr.length){
        index=0;
    }
    img.setAttribute("src", arr[index]);
})

