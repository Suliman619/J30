var mode = document.getElementById("mode");
var header = document.querySelector("header");


mode.addEventListener("click", () =>{
    //HEADER
    document.querySelector("header").style.backgroundColor = "#3846b6";
    document.querySelectorAll("header a").forEach(a => a.style.color = "white");
    document.querySelector("header img").style.filter = "brightness(0) invert(1)";
    document.querySelector("header i").style.filter = "brightness(0) invert(1)";
    
    //MAIN
    document.querySelector("main").style.background = "#1a1e29";
    document.querySelector("main h1").style.color = "#c9dfff";
    document.querySelector("main h3").style.color = "#ffffff";
    document.querySelector("main p").style.color = "#ffffff";

    //SECTIONS
    document.querySelector("#section1").style.background = "linear-gradient(to bottom, #1a1e29, #2f3252)";
    document.querySelector("#section2").style.background = "#2f3252";
    document.querySelector("#section3").style.background = "#2f3252";
    
    //#info
    document.querySelector("#info h1").style.color = "#c9dfff";
    document.querySelector("#info span").style.color = "#ffffff";
    document.querySelector("#info p").style.color = "#ffffff";
    document.querySelector("#info h4").style.color = "#ffffff";
    
    //SECTION2
    document.querySelector("#section2 h1").style.color = "#c9dfff";

    //SECTION3
    document.querySelector("#section3 span").style.color = "#fff";
    document.querySelector("#section3 h1").style.color = "#c9dfff";
    document.querySelector("#products .cards").style.backgroundColor = "";
    
    
    //FOOTER
    document.querySelector("footer").style.background = "#000";
    
});