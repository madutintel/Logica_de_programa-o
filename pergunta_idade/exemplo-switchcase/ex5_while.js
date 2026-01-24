let nome = "Maria Eduarda"
let nomeusuario;

while (nomeusuario !== nome){
    nomeusuario = prompt("Digite seu nome: ");

    if (nomeusuario !== nome){
        alert("Nome incorreto, tente novamente!");
    }   
}
    alert(`Seja bem vinda(o) ${nomeusuario}!`);