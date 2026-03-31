let main=document.getElementById("main");
let s="";
let arr = [
    "https://i.pinimg.com/736x/bf/c7/51/bfc7516cc33aff4953ed51a262e4636e.jpg",
    "https://i.pinimg.com/736x/92/c3/07/92c307470891d3fd1a66c6bbacae7bb2.jpg",
    "https://i.pinimg.com/736x/23/f5/bf/23f5bfce5b9763840cefb92a1c40d2d0.jpg",
    "https://i.pinimg.com/736x/be/32/b4/be32b4e0e345088661739e4fb5dc8c3f.jpg",
    "https://i.pinimg.com/736x/13/b0/89/13b089674155707081967eae7c89a766.jpg",
    "https://i.pinimg.com/736x/7a/64/b9/7a64b9b2806eeaef82882a4b26a91ae8.jpg",
    "https://i.pinimg.com/736x/79/77/06/797706224d8c4b16aa5129d6b329ce14.jpg"
];
let l = ["Squirtle","Bulbasaur","Chikorita","Pikachu","Charmander","Eevee","Jigglypuff"];
let n = [1001,1002,1003,1004,1005,1006,1007];
let lastIndex = -1;
document.getElementById("shuffle").addEventListener("click", function() {
    main.innerHTML = "";
for(let i=0;i< 40;i++){
    let card = document.createElement("div");
    card.className = "card";
    let img = document.createElement("img");
    img.src = arr[Math.floor(Math.random()*arr.length)];
    img.alt = "Pokemon Card";
    let label = document.createElement("div");
    label.className = "label";
    label.innerText = `${l[arr.indexOf(img.src)]}`;
    card.appendChild(label);
    card.appendChild(img);
    card.style.animationDelay = `${i*0.05}s`
    card.addEventListener("click",()=>{
        alert(`pokemon ID: ${n[arr.indexOf(img.src)]}`);
    })
    main.appendChild(card);
}
});
/*for(let i=1;i<=40;i++){
    s+=Math.floor(Math.random()*7);
    main.innerHTML += `<div class="card"><img src="${arr[Math.floor(Math.random()*arr.length)]}" alt="Pokemon Card"></div>`;
}*/
//	https://i.pinimg.com/736x/bf/c7/51/bfc7516cc33aff4953ed51a262e4636e.jpg //Squirtle Pictures
//  https://i.pinimg.com/736x/92/c3/07/92c307470891d3fd1a66c6bbacae7bb2.jpg //Bulbasaur Pictures
//  https://i.pinimg.com/736x/23/f5/bf/23f5bfce5b9763840cefb92a1c40d2d0.jpg // chikorita Pictures
// 	https://i.pinimg.com/736x/be/32/b4/be32b4e0e345088661739e4fb5dc8c3f.jpg // pikachu Pictures
//  https://i.pinimg.com/736x/13/b0/89/13b089674155707081967eae7c89a766.jpg // Charmander Pictures
//  https://i.pinimg.com/736x/7a/64/b9/7a64b9b2806eeaef82882a4b26a91ae8.jpg //eevee Pictures
//  https://i.pinimg.com/736x/79/77/06/797706224d8c4b16aa5129d6b329ce14.jpg // jigglypuff Pictures

// https://i.pinimg.com/736x/9b/b2/df/9bb2df073ec1fbc183ed351fd0b4b67d.jpg // back
