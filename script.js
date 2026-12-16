const input_cep = document.querySelector("#input_cep");
const btn_Buscar = document.querySelector("#btn_Buscar");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado")
const res_cep = document.querySelector("#res_cep");
const res_logradouro = document.querySelector("#res_logradouro"); 
const res_bairro = document.querySelector("#res_bairro");
const res_cidade = document.querySelector("#res_cidade");     


function exibirMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.classList.remove("info", "erro");
  if (tipo) {
    mensagem.classList.add(tipo);
  }
}

const cepLimpo = input_cep.value.replace(/\D/g, "");

async function buscarCep(cep) {
    mensagem.textContent = "Buscando endereço";
    mensagem.className = "info";
    resultado.classList.add("oculto");
    btn_Buscar.disabled = true;

    try {
    const resposta = await fetch("viacep.com.br/ws/01001000/json/");
    
    if (!resposta.ok) {
        throw new Error ("Erro HTTP: ${resposta.status}")
    }
    
    const dados = await resposta.json();

    if (dados.erro) {
        throw new Error("Cep nao Encontrado");
    }

    res_cep.textContent = dados.cep;
    res_logradouro.textContent = dados.logradouro;
    res_bairro.textContent = dados.bairro;
    res_cidade.textContent = '${dados.localidade} - ${dados.uf}';
    
    catch{

    }
}


}

