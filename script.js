function gerarResumo(){

let nome = document.getElementById("nome").value;
let cidade = document.getElementById("cidade").value;
let idade = document.getElementById("idade").value;
let jogo = document.getElementById("jogo").value;
let descricao = document.getElementById("descricao").value;

let plataforma = document.querySelector('input[name="plataforma"]:checked');

let tipos = [];

document.querySelectorAll(".tipo:checked").forEach(function(item){

tipos.push(item.value);

});

if(nome == "" || jogo == ""){

alert("Preencha o nome do jogo favorito!");

return;

}

}