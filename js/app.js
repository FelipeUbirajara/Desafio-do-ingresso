function comprar() {
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let ingresso = tipoIngresso;
    

    let quantidadePista = document.getElementById('qtd-pista');
    let quantidadeSuperior = document.getElementById('qtd-superior');
    let quantidadeInferior = document.getElementsById('qtd-inferior');

    if (quantidadeInferior||quantidadePista||quantidadeSuperior < 0) {
        alert('Esse tipo de ingresso já se encontra esgotado!!');
        return
    }
}