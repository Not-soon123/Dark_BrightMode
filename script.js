function DarkMode(){
    const text = document.querySelector("h1");
    const body = document.querySelector("body");
    text.style.color = "white";
    body.style.background = "black";
}

function BrightMode(){
    const text = document.querySelector("h1");
    const body = document.querySelector("body");
    text.style.color = "black";
    body.style.background = "white";


}

document.getElementById("darkbtn").addEventListener("click", DarkMode);
document.getElementById("brightbtn").addEventListener("click",BrightMode);