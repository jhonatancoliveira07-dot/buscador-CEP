const formulario = document.querySelector("#form-cep");
const inputCep = document.querySelector("#input-cep");
const btnBuscar = document.querySelector("#btn-buscar");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");

const resCep = document.querySelector("#res-cep");
const resLogradouro = document.querySelector("#res-logradouro");
const resBairro = document.querySelector("#res-bairro");
const resCidade = document.querySelector("#res-cidade");

function exibirMensagem(texto, tipo) {
  if (!mensagem) return;
  mensagem.textContent = texto;
  mensagem.classList.remove("info", "erro");
  if (tipo) {
    mensagem.classList.add(tipo);
  }
}

function limparCep(valor) {
  return String(valor || "").replace(/\D/g, "");
}

async function buscarCep(cep) {
  exibirMensagem("Buscando endereço...", "info");
  resultado?.classList.add("oculto");
  if (btnBuscar) btnBuscar.disabled = true;

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    const dados = await resposta.json();

    if (!dados || dados.erro) {
      throw new Error("CEP não encontrado.");
    }

    if (resCep) resCep.textContent = dados.cep || cep;
    if (resLogradouro) resLogradouro.textContent = dados.logradouro || "Não informado";
    if (resBairro) resBairro.textContent = dados.bairro || "Não informado";
    if (resCidade) {
      const cidade = dados.localidade || "Não informado";
      const uf = dados.uf ? ` - ${dados.uf}` : "";
      resCidade.textContent = `${cidade}${uf}`;
    }

    exibirMensagem("", null);
    resultado?.classList.remove("oculto");
  } catch (erro) {
    const msgErro =
      erro instanceof TypeError
        ? "Não foi possível conectar ao serviço de CEP. Verifique sua conexão."
        : erro.message || "Erro ao consultar o CEP.";

    exibirMensagem(msgErro, "erro");
    resultado?.classList.add("oculto");
  } finally {
    if (btnBuscar) btnBuscar.disabled = false;
  }
}

if (formulario && inputCep) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (btnBuscar?.disabled) return;

    const cepLimpo = limparCep(inputCep.value);

    if (cepLimpo.length !== 8) {
      exibirMensagem("Digite um CEP válido com exatamente 8 números.", "erro");
      resultado?.classList.add("oculto");
      return;
    }

    buscarCep(cepLimpo);
  });
}
