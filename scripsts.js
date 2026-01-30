


let input_text = document.querySelector(".input_text")
let traducao = document.querySelector(".caixa_de_tradução")


 
async function traduzir() {

    console.log(input_text.value)

let endereco = "https://api.mymemory.translated.net/get?q="
 + input_text.value + "&langpair=pt-BR|en"

 let resposta = await fetch(endereco)

 let dados = await resposta.json ()

 traducao.innerHTML = dados.responseData.translatedText

 console.log (dados)
    
}