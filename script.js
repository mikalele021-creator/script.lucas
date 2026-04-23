// let number1 = 5
// let number2 = 5

//soma = number1 / number2
//console.log(soma)

//var nome = "lucas"

//CONCATENAR
//let userName = "Lucas"
//let email = "lucas@gmail.com"

//console.log(userName, email, "teste")

//let message = "Olá, " + userName + " Você conectou com o email "+ email 

//console.log(message)

//console.log(` Olá,  ${userName}  Você conectou com o email  ${email}`)

//let numberOne = 10
//let numberTwo = 5

//let soma = numberOne + numberTwo
//let mult = numberOne * numberTwo
//let men = numberOne - numberTwo
//let div = numberOne / numberTwo
//let resto = numberOne % numberTwo
//let pot = numberOne ** numberTwo

//console.log( ` A Multiplicação de ${numberOne} e ${numberTwo} é ${mult}`)
//console.log(` A soma de ${numberOne} e ${numberTwo} é ${soma}`)
//console.log(` A subtração de ${numberOne} e ${numberTwo} é ${men}`)
//console.log( `A divisão de ${numberOne} e ${numberTwo} é ${div}`)
//console.log(` O resto de ${numberOne} e ${numberTwo} é ${resto}`)
//console.log( `A potência de ${numberOne} e ${numberTwo} é ${pot}`)


//let number = 30
//number+=100
//console.log(number)


//AND &&
//OR ||
//NOT !

//let email = true
//let password = false

//console.log(email && password)
//console.log(email || password)
//console.log(!email)

//let idade = 17;
//let temIngresso = false;


//if (idade >= 20 || temIngresso) {
//   console.log("Pode entrar no evento!");
//} else {
//    console.log("Não pode entrar.");
//}


// let horas = 5

// if(horas <= 12){
//   console.log("Bom dia!")
// }else if(horas > 12 && horas <= 18){
//   console.log("Boa tarde!")
// }else{
//   console.log("Boa Noite")
// }

//let numero = 10;

//if (numero % 2 == 0) {
 // console.log("É par");
//} else {
//  console.log("É ímpar");
//}

//LISTA DE TAREFAS
const input = document.querySelector(".minhaTarefa");
const button = document.querySelector(".add-btn");
const list = document.querySelector(".tarefas");

button.addEventListener("click", addTask);

function addTask() {
  const taskText = input.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");

  li.innerHTML = `
    <span class="task-text">${taskText}</span>
    <button class="remove-btn">X</button>
  `;

  // marcar como concluída
  li.querySelector(".task-text").addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // remover tarefa
  li.querySelector(".remove-btn").addEventListener("click", () => {
    li.remove();
  });

  list.appendChild(li);
  input.value = "";
}
