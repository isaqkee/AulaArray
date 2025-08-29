//Criando um p no HTML e colocando um texto nele pelo JS usando sua ID
let pDinamico = document.getElementById("textDinamico")
pDinamico.innerHTML = 'seila testando '

//Criando um array
const arrCarros = ["Ferrari", "Volvo"];


//Criando aray Vazio e acrescentando depois
const arrFrutas = [];
arrFrutas[0] = "Banana";
arrFrutas[1] = "Manga";
arrFrutas[2] = "Maçã";
arrFrutas[3] = "Abacaxi";


//Dois jeitos de mostrar o que está na array no HTML, uma converte para texto e o outro permanece sendo um array
let pArrayCarros = document.getElementById("txtArrayCarros")
pArrayCarros.innerHTML = arrCarros.toString();

let pPrintArrayCarros = document.getElementById("txtPrintArrayCarros")
pPrintArrayCarros.innerHTML = arrCarros;
// Fim desse

//Mostrando o Array das frutas não ordenado, ou seja, sem ordem
let pArrayFrutasNO = document.getElementById("txtPrintArrayFrutasNaoOrdenado")
pArrayFrutasNO.innerHTML = arrFrutas;

//Mostrando o array das frutas ordenado, ou seja, em ordem alfabética, para isso o uso do sort
let pArrayFrutasO = document.getElementById("txtPrintArrayFrutasOrdenado")
pArrayFrutasO.innerHTML = arrFrutas.sort();
//FIm desse

//Criando um que conte a quantidade de itens que tem na array
let pNumArrFrutas = document.getElementById("numArrFrutas")
pNumArrFrutas.innerHTML = arrFrutas.length;

//Adicionando um item ao array usadno o método push
const brinquedos = ["Cubo mágico", "Ursinho", "BayBlayde"]
brinquedos.push("Max Steel")
console.log(brinquedos)

//Adicionando fazendo concatenação da época das trevas
let pNumArrFrutasAdd = document.getElementById("numArrFrutasAdd");
pNumArrFrutasAdd.innerHTML = "Numero: "+ arrFrutas.length    + " - Frutas: "+ arrFrutas.toString();

//Tirando o primeiro item utilizando o shift
arrFrutas.shift();
let pNumArrFrutasRmv = document.getElementById("numArrFrutasRmv");
pNumArrFrutasRmv.innerHTML = arrFrutas.toString();

//Ponteiro de Array
const newPonteiroArrFrutas = arrFrutas;

//Efetivamente um novo Array   
const newArrFrutas = new Array (arrFrutas);

//Concatenar arrays em um só
const newArrCarrosFrutas = arrCarros.concat(arrFrutas)

//Verificar para saber se o item é realmente um Array
let resultArray = arrFrutas instanceof Array;
console.log(resultArray)