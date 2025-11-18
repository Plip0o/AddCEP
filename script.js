let inputCep = document.getElementById('cep');
let inputEndereco = document.getElementById('endereco');
let inputNResidencia = document.getElementById('nResidencia');
let inputComplemento = document.getElementById('complemento');
let inputBairro = document.getElementById('bairro');
let inputCidade = document.getElementById('cidade');
let inputEstado = document.getElementById('estado');

let limpaformulario = (() => {
    inputCep.value = ''
    inputEndereco.value = ''
    inputNResidencia.value = ''
    inputComplemento.value = ''
    inputBairro.value = ''
    inputCidade.value = ''
    inputEstado.value = '' 
})

function pesquisaCep () {
  let cep = inputCep.value;

  if(cep.lenght !== 8){
    
  }
  let url = `https://viacep.com.br/ws/${cep}/json/`


}

pesquisaCep();

// testa se o cep e valido
// tirar qualquer coisa que não seja um numero
// cofere a quantidae de caracteres
inputCep.addEventListener('focusout', () =>{ 
    // se estiver tudo certo, 
    // pega os dados 
    // prenche os inputs 
    //bloqueia os outros inputs
})

