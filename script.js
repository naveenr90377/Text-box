var text = document.getElementById("typebox");
var counter = document.getElementById("counter");
var remaining = document.getElementById("remaining");
var bar = document.getElementById("bar");


var max=200;
text.addEventListener("input",() => {
    let length = text.value.length;
    counter.innerText =`${length}/${max}`;
    let left = max-length;
    remaining.innerText =`${left} characters left`;

    let percent =(left/max) * 100;
    bar.style.width=percent +"%";
});