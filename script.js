const input = document.getElementById("searchInput");

function searchGoogle() {
    const query = input.value.trim();

    if (query !== "") {
        window.location.href =
            "https://www.google.com/search?q=" +
            encodeURIComponent(query);
    } else {
        input.focus();
    }
}
const luckyBtn = document.getElementById("luckyBtn");

luckyBtn.addEventListener("click", function () {
    feelingLucky();
});
function feelingLucky() {
    const query = input.value.trim();

    if (query !== "") {
        window.location.href =
            "https://www.google.com/search?btnI=I&q=" +
            encodeURIComponent(query);
    }
}

// Enter key support
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        searchGoogle();
    }
});

// "I'm Feeling Lucky" button
document.querySelectorAll(".buttons button")[1]
.addEventListener("click", feelingLucky);
// Dark Mode

const themeBtn=document.getElementById("themeBtn");

themeBtn.onclick=()=>{

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

themeBtn.innerHTML="☀️";

localStorage.setItem("theme","dark");

}else{

themeBtn.innerHTML="🌙";

localStorage.setItem("theme","light");

}

};

if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark-mode");

themeBtn.innerHTML="☀️";

}