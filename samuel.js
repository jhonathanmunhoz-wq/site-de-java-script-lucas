// Seleciona todos os clientes da tabela
const pacientes = document.querySelectorAll(".paciente");

// Passa por cada cliente para calcular o IMC
pacientes.forEach(paciente => {
    // Captura os dados de peso e altura
    const peso = parseFloat(paciente.querySelector(".info-peso").textContent);
    const altura = parseFloat(paciente.querySelector(".info-altura").textContent);
    const tdImc = paciente.querySelector(".info-imc");

    // Validação simples dos dados
    const pesoValido = peso > 0 && peso < 1000;
    const alturaValida = altura > 0 && altura < 3.00;

    if (pesoValido && alturaValida) {
        // Calcula o IMC (peso dividido por altura ao quadrado)
        const imc = peso / (altura * altura);
        // Exibe o IMC na tabela com duas casas decimais
        tdImc.textContent = imc.toFixed(2);
    } else {
        // Mensagem de erro caso os dados estejam incorretos
        tdImc.textContent = "Dados inválidos";
        paciente.style.color = "red"; // Destaca a linha com erro
    }
});
