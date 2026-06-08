function resposta(){
    alert("✅ Resposta Correta!");
}

const dataEnem = new Date("2026-11-08");

function atualizarContador(){

    const hoje = new Date();

    const diferenca = dataEnem - hoje;

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    document.getElementById("contador").innerHTML =
    dias + " dias para o ENEM";
}

atualizarContador();