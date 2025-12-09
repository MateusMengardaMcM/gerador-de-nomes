function createName() {
    let nome = document.getElementById("nome").value.trim();

    if (nome === "") {
        document.getElementById("resultado").innerText = "Digite algo!";
        return;
    }

    const finais = [
        "Shadow😎",
        "Legal😀",
        "Blade⚔️",
        "SuperSayajin🔥",
        "BemMassa👍",
        "Storm☀️",
        "Sigma🗿",
        "Destroyer💣",
        "Pro🤖"
    ];

    const finalEscolhido = finais[Math.floor(Math.random() * finais.length)];

    let nomeGerado = `${nome} ${finalEscolhido}`;

    const res = document.getElementById("resultado");
    res.innerText = nomeGerado;

    res.style.textShadow = "0 0 12px yellow";
    res.style.fontSize = "32px";
    res.style.marginTop = "20px";
}
