const coracao = document.getElementById("coracao");
const mensagem = document.getElementById("mensagem");
const heartsContainer = document.getElementById("hearts-container");

coracao.addEventListener("click", () => {

    mensagem.style.display = "block";

    for(let i = 0; i < 30; i++){

        const heart = document.createElement("div");

        heart.textContent = "❤️";
        heart.classList.add("heart");

        heart.style.left = Math.random() * 100 + "%";
        heart.style.top = Math.random() * 100 + "%";

        heartsContainer.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },3000);

    }

});