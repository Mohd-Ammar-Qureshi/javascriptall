a =document.getElementById("ele1");
b =document.getElementById("ele2");
c =document.getElementById("ele3");
d =document.getElementById("ele4");
e =document.getElementById("ele5");
f =document.querySelector(".container2");

a.addEventListener("mouseenter",function(){  
    a.style.color = "white";
    a.style.backgroundColor = "orange";
    a.style.fontFamily = "gill sans";
});
a.addEventListener("mouseleave",function(){  
    a.style.color = "black";
    a.style.backgroundColor = "white";
    a.style.fontFamily = "gill sans";
});

b.addEventListener("mouseover",function(){  
    b.style.color = "white";
    b.style.backgroundColor = "yellowgreen";
    b.style.fontFamily = "gill sans";
});
b.addEventListener("mouseleave",function(){  
    b.style.color = "black";
    b.style.backgroundColor = "white";
    b.style.fontFamily = "gill sans";
});
c.addEventListener("click",function(){  
    c.style.color = "white";
    c.style.backgroundColor = "yellow";
    c.style.fontFamily = "gill sans";
});

c.addEventListener("mouseleave",function(){  
    c.style.color = "black";
    c.style.backgroundColor = "white";
    c.style.fontFamily = "gill sans";
});
d.addEventListener("click",function(){  
    d.style.color = "white";
    d.style.backgroundColor = "purple";
    d.style.fontFamily = "gill sans";
});

d.addEventListener("mouseleave",function(){  
    d.style.color = "black";
    d.style.backgroundColor = "white";
    d.style.fontFamily = "gill sans";
});

e.addEventListener("click",function(){  
    e.style.color = "white";
    e.style.backgroundColor = "lightblue";
    e.style.fontFamily = "gill sans";

    a.style.color = "white";
    a.style.backgroundColor = "lightblue";
    a.style.fontFamily = "gill sans";

    b.style.color = "white";
    b.style.backgroundColor = "lightblue";
    b.style.fontFamily = "gill sans";

    c.style.color = "white";
    c.style.backgroundColor = "lightblue";
    c.style.fontFamily = "gill sans";

    d.style.color = "white";
    d.style.backgroundColor = "lightblue";
    d.style.fontFamily = "gill sans";
});

f.addEventListener("click",function(){
    a.style.color = "white";
    a.style.backgroundColor = "orange";
    a.style.fontFamily = "gill sans";

    b.style.color = "white";
    b.style.backgroundColor = "yellowgreen";
    b.style.fontFamily = "gill sans";

    c.style.color = "white";
    c.style.backgroundColor = "yellow";
    c.style.fontFamily = "gill sans";

    d.style.color = "white";
    d.style.backgroundColor = "purple";
    d.style.fontFamily = "gill sans";

    e.style.color = "white";
    e.style.backgroundColor = "lightblue";
    e.style.fontFamily = "gill sans";
});
f.addEventListener("mouseleave",function(){
    a.style.color = "black";
    a.style.backgroundColor = "white";
    a.style.fontFamily = "gill sans";

    b.style.color = "black";
    b.style.backgroundColor = "white";
    b.style.fontFamily = "gill sans";

    c.style.color = "black";
    c.style.backgroundColor = "white";
    c.style.fontFamily = "gill sans";

    d.style.color = "black";
    d.style.backgroundColor = "white";
    d.style.fontFamily = "gill sans";

    e.style.color = "black";
    e.style.backgroundColor = "white";
    e.style.fontFamily = "gill sans";
});