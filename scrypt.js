
async function buscarTempo() {

const nomeCidade = document.getElementById("cidade").value;

const chave = "c956f597218bc408b89492abd9faba64";

const url =`https://api.openweathermap.org/data/2.5/weather?q=${nomeCidade}&appid=${chave}&units=metric&lang=pt_br`;

try {

const resposta = await fetch(url);

const dados = await resposta.json();

if (dados.cod === 200) {

document.getElementById("resultado").innerHTML =

"Município: " + dados.name + "<br>" + 

"Temperatura: " + dados.main.temp + "°C <br>" + 

"Céu: " + dados.weather[0].description + "<br>" + 

"Umidade: " + dados.main.humidity + "%"; 

} else {

document.getElementById("resultado").innerHTML = "Cidade Inexistente";
}
    
} catch (error) {

document.getElementById("resultado").innerHTML = "Problemas no Servidor, contactar o Suporte";
}
}