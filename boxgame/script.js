let s1=document.getElementById("box1");
let s2=document.getElementById("box2");
let s3=document.getElementById("box3");
let s4=document.getElementById("box4");

s1.addEventListener("mouseenter",function(){  
    let r=Math.floor(Math.random()*100);
    s1.innerHTML=`<h1>${r}</h1>`;
});

s1.addEventListener("mouseleave",function(){  
    s1.innerHTML="<h1>1</h1>";
});

let clr="red";
s2.addEventListener("mouseenter",function(){ 
    if(clr==="red"){
        s2.style.backgroundColor="red";
        clr="blue";
    } 
   else if (clr==="blue") {
        s2.style.backgroundColor="blue";
        clr="green";
    }
    else{
        s2.style.backgroundColor="green";
        clr="red";
    }
}); 
s2.addEventListener("mouseleave",function(){
    s2.style.backgroundColor="white";
});
    
s3.addEventListener("mouseenter",function(){
    s3.style.backgroundColor=`rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})`;
});

s3.addEventListener("mouseleave",function(){
     s3.style.backgroundColor="white";

});
s4.addEventListener("click",function(){
    let r1 = Math.floor(Math.random()*256);
    let r2 = Math.floor(Math.random()*256);
    let r3 = Math.floor(Math.random()*256);
    s1.style.backgroundColor=`rgb(${r1},${r3},${r2})`;
    s2.style.backgroundColor=`rgb(${r3},${r2},${r1})`;
    s3.style.backgroundColor=`rgb(${r2},${r1},${r3})`;
});
s4.addEventListener("mouseleave",function(){
     s1.style.backgroundColor="white";
     s2.style.backgroundColor="white";
     s3.style.backgroundColor="white";
});