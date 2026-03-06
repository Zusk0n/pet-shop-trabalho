function cadastrarPet(){
let nomePet = document.getElementById("nome").value;
let nome = document.getElementById("nome").value
let especie = document.getElementById("especie").value
let especiePet = document.getElementById("especie").value;
let sexo = document.querySelector('input[name="sexo"]:checked');
    
sexo = sexo.value

let opcaoSexo = document.querySelector('input[name="sexo"]:checked');
    let sexoPet = "Não informado";
    if (opcaoSexo) {sexoPet = opcaoSexo.value;}


let servicosSelecionados = document.querySelectorAll(".serv:checked");
    let listaServicos = "";
    for (let cont = 0; cont < servicosSelecionados.length; cont++) {
        let nomeServico = servicosSelecionados[cont].value;
        listaServicos += nomeServico + " ";

    }

let pet = {

nome:nome,
especie:especie,
sexo:sexo,
}
 
let pets = JSON.parse(localStorage.getItem("pets")) || []

pets.push(pet)

localStorage.setItem("sexoPet", sexoPet);

localStorage.setItem("especiePet", especiePet);

localStorage.setItem("nomePet", nomePet);

localStorage.setItem("pets",JSON.stringify(pets))

localStorage.setItem("petAtual",JSON.stringify(pet))

localStorage.setItem("listaServicos", listaServicos);

window.location="comprovante.html"

}