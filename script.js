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

inputCep.addEventListener('blur', () =>{ 
    window.alert('focus out')
})

