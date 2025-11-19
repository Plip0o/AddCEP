let inputCep = document.getElementById('cep');
let inputEndereco = document.getElementById('endereco');
let inputNResidencia = document.getElementById('nResidencia');
let inputComplemento = document.getElementById('complemento');
let inputBairro = document.getElementById('bairro');
let inputCidade = document.getElementById('cidade');
let inputEstado = document.getElementById('estado');

let limpaformulario = () => {
    inputCep.value = ''
    inputEndereco.value = ''
    inputNResidencia.value = ''
    inputComplemento.value = ''
    inputBairro.value = ''
    inputCidade.value = ''
    inputEstado.value = '' 
}

let testeCep = (cep) => {
  let cepT = cep.replace(/\D/g, '')
  if (cepT.length !== 8 ){
    return false;
  }else{
    return cepT;
  }
}

inputCep.addEventListener('focusout', () => {
  let cep = testeCep(inputCep.value)

  if(!cep){
    window.alert('cep invalido');
    inputCep.value = ''
    // inputCep.focus();
    // ativa um loop de alert
  }else{
    let url = `https://viacep.com.br/ws/${cep}/json/`
    
    fetch(url)
    .then(response => response.json())
    .then(conteudo => {
        inputEndereco.value = conteudo.logradouro;
        inputBairro.value = conteudo.bairro;
        inputCidade.value = conteudo.localidade;
        inputEstado.value = conteudo.estado;
    })
    .catch(() => window.alert('erro ao buscar cep'));
  }
})

// let travaFormulario = () => {
//   inputEndereco
//   inputBairro
//   inputCidade
//   inputEstado
// }
