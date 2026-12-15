const input_cep = document.querySelector("input_cep");
const btn_Buscar = document.querySelector("btn_Buscar");
const mensagem = document.querySelector("mensagem");
const resultado = document.querySelector("resultado")
const res_cep = document.querySelector("res_cep");
const res_logradouro = document.querySelector("res_logradouro"); 
const res_bairro = document.querySelector("res_bairro");
const res_cidade = document.querySelector("res_cidade");     

const cepLimpo = input_cep.value.replace(/\D/g, "");

async function buscarCep(cep) {
    mensagem.textContent = "Buscando endereço";
    mensagem.className = "info";
    resultado.classList.add("oculto");
    btn_Buscar.disabled = true;
}


