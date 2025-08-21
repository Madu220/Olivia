//Criar JSON

var json1 = `{
    "id": 1,
    "nome": "Sour",
    "sobrenome": " Olivia Rodrigo",
    "cidade": "Pop rock, Pop funk e Teen pop",
    "pais": "EUA",
    "imagem": "<img src='img/olivia.jpg' width='400px'>",
    "link": "https://store.oliviarodrigo.com"
}`

var json2 = `{
    "id": 1,
    "nome": "Guts",
    "sobrenome": "Olivia Rodrigo",
    "cidade": "Pop rock, Pop funk e Power pop",
    "pais": "EUA",
    "imagem": "<img src='img/OLIVI.jpg' width='400px'>",
    "link": "https://store.oliviarodrigo.com"
}`

//Converter o texto STRING para JSON
var dados1 = JSON.parse(json1)

var dados2 = JSON.parse(json2)

//Criar variavel para o link
var link1 = `<a href="${dados1.link}">Visite nosso site</a>`;
var link1 = `<a href="${dados2.link}">Visite nosso site</a>`;

//FRONT-END
function apertar1() {
    document.getElementById('imagem').innerHTML = dados1.imagem
    document.getElementById('nome').innerHTML = dados1.nome
    document.getElementById('sobrenome').innerHTML = dados1.sobrenome
    document.getElementById('cidade').innerHTML = dados1.cidade
    document.getElementById('link').innerHTML = dados1.link
}

    function apertar2() {
        document.getElementById('imagem').innerHTML = dados2.imagem
        document.getElementById('nome').innerHTML = dados2.nome
        document.getElementById('sobrenome').innerHTML = dados1.sobrenome
        document.getElementById('cidade').innerHTML = dados2.cidade
        document.getElementById('link').innerHTML = dados2.link
}
console.log(dados1)
