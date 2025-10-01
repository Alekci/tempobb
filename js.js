// 1. Selecionar o elemento pelo ID
var campoCep = document.getElementById('cep');
// 2. Adicionar o event listener para o evento 'blur'(executado quando é retirado o mouse)
campoCep.addEventListener('blur', function () {
    let valorCep = campoCep.value; // pegar o valor do campoCep
    fetch("https://viacep.com.br/ws/" + valorCep + "/json/")
        .then(response => response.json())
        .then(data => {
            console.log(data);
            document.getElementById('localidade').value = data.localidade || '';
            document.getElementById('logradouro').value = data.logradouro || '';
            document.getElementById('bairro').value = data.bairro || '';
            document.getElementById('estado').value = data.estado || '';
            mudaBorda(0)
        })
        .catch(error => mudaBorda(1));
});
function mudaBorda(cor) {
    if (cor == 1) {
        campoCep.style.border = '4px solid red';
    } else {
        campoCep.style.border = '4px solid green';
    }
}