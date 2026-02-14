function sayYes() {
    const newLocal = document.getElementById("result").innerHTML =
        "YEAAAAH!!! I KNEW YOU WOULD SAY YES! <br> I LOVE YOU SO MUCH THANISHA!!!❤️🥰🫂<br> Sorry na unna neraiya hurt pannirken please idhuku aprm unna nalla pathukiren SORRYYYYYY  ";
}

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", function() {

    const x = Math.floor(Math.random() * (window.innerWidth - 100));
    const y = Math.floor(Math.random() * (window.innerHeight - 50));

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});
