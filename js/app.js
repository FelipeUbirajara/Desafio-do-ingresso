function comprar() {
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let qtd = document.getElementById('qtd').value;

    let quantidadeIngresso = document.getElementById(`qtd-${tipoIngresso}`).value;
    alert(quantidadeIngresso);


    if (quantidadeIngresso < 0) {
        alert('Esse tipo de ingresso já se encontra esgotado!!');
        return
    }
}