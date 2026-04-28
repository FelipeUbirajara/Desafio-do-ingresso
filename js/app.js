function comprar() {
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    console.log(tipoIngresso)
    let qtd = parseInt(document.getElementById('qtd').value);

    if (qtd < 0) {
        alert('Quantidade escolhida inexistente, por favor escolha outra.');
        return
    } else {

    }
    
    comprarIngresso(qtd, tipoIngresso);
    
}

function comprarIngresso(qtd, tipoIngresso) {
    let quantidadeIngresso = parseInt(document.getElementById(`qtd-${tipoIngresso}`).textContent);
    console.log(document.getElementById(`qtd-${tipoIngresso}`));
    if(qtd > quantidadeIngresso) {
        alert('Quantidade indisponível para esse tipo de ingresso ou o tipo encontra-se esgotado.');
        return
    } else {
        quantidadeIngresso = quantidadeIngresso - qtd;
        document.getElementById(`qtd-${tipoIngresso}`).textContent = quantidadeIngresso;
        alert('Compra realizada com sucesso.');
    }
}