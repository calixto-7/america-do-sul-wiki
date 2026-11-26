//
//-----Configuração da função "Quiz()"-----//
//
  function Quiz(){
    alert("REGRAS DO QUIZ (aperte *OK* para ver)");
    alert("1. Não aperte *OK*, *Cancelar* ou Enter durante o quiz, ele acabará em bug se você fizer isso.");
    alert("2. Não coloque ponto final nas respostas, você não precisa se preocupar com isso (se colocar ponto final nas respostas você erra a questão).")
    alert("Agora que você já sabe das regras, aperte *OK* para começar definitivamente o quiz!");
    let Quest1, Quest2, Quest3, Quest4, Quest5, Quest6, Quest7, Quest8, Quest9, Quest10;
    Quest01();
    function Quest01(){
        Quest1 = prompt("1. Qual o maior país da América Latina em extensão?");
        if (Quest1 === "Brasil" || Quest1 === "brasil" || Quest1 === "BRASIL"){
            alert("Você acertou! Vamos pra próxima.");
            setTimeout(function(){
                Quest02();
            },1500);
        }
        else {
            alert("Você errou! Que pena.");
            Quest01();
        }
    }
    function Quest02(){
        Quest2 = prompt("2. Machu Picchu é a cidade turística de qual país?");
        if (Quest2 === "Peru" || Quest2 === "peru" || Quest2 === "PERU"){
            alert("Você acertou! Vamos pra próxima.");
            setTimeout(function(){
                Quest03();
            },1500);
        }
        else {
            alert("Você errou! Que pena.");
            Quest01();
        }
    }
    function Quest03(){
        Quest3 = prompt("3. A economia da Guiana é baseada em quê?");
        if (Quest3 === "Mineração de ouro e bauxita e petróleo offshore" || Quest3 === "mineração de ouro e bauxita e petróleo offshore" || Quest3 === "MINERAÇÃO DE OURO E BAUXITA E PETRÓLEO OFFSHORE"){
            alert("Você acertou! Vamos pra próxima. Está indo bem hein!");
            setTimeout(function(){
                Quest04();
            },1500);
        }
        else {
            alert("Você errou, que pena.");
            Quest01();
        }
    }
    function Quest04(){
        Quest4 = prompt("4. Qual é o único país sulamericano que possui a língua neerlandesa (holandês) como língua oficial?");
        if (Quest4 === "Suriname" || Quest4 === "suriname" || Quest4 === "SURINAME"){
            alert("Você acertou! Vamos pra próxima.");
            setTimeout(function(){
                Quest05();
            },1500);
        }
        else {
            alert("Você errou, que pena.");
            Quest01();
        }
    }
    function Quest05(){
        Quest5 = prompt("5. Qual é o nome da principal cadeia de montanhas da América do Sul?");
        if (Quest5 === "Cordilheira dos Andes" || Quest5 === "cordilheira dos andes" || Quest5 === "CORDILHEIRA DOS ANDES"){
            alert("Você acertou! Vamos pra próxima.");
            setTimeout(function(){
                Quest06();
            },1500);
        }
        else {
            alert("Você errou, que pena.");
            Quest01();
        }
    }
    function Quest06(){
        Quest6 = prompt("6. Além de espanhol, qual é a outra língua que o Paraguai fala?");
        if (Quest6 === "Guarani" || Quest6 === "guarani" || Quest6 === "GUARANI"){
            alert("Você acertou! Vamos pra próxima.");
            setTimeout(function(){
                Quest07();
            },1500);
        }
        else {
            alert("Você errou, que pena.");
            Quest01();
        }
    }
    function Quest07(){
        Quest7 = prompt("7. Quais são os dois sítios arqueológicos presentes no México?");
        if (Quest7 === "Teotihuacán e Chichén Itzá" || Quest7 === "Teotihuacán e chichén itzá" || Quest7 === "teotihuacán e chichén itzá" || Quest7 === "TEOTIHUACÁN E CHICHEN ITZÁ" || Quest7 === "Chichen Itzá e Teotihuacán" || Quest7 === "Chichen Itzá e teotihuacán" || Quest7 === "chichen itzá e teotihuacán" || Quest7 === "CHICHEN ITZÁ E TEOTIHUACÁN"){
            alert("Você acertou! Vamos pra próxima.");
            setTimeout(function(){
                Quest08();
            },1500);
        }
        else {
            alert("Você errou, que pena.");
            Quest01();
        }
    }
    function Quest08(){
        Quest8 = prompt("8. A guiana francesa é um território ultramarino de qual país europeu?");
        if (Quest8 === "França" || Quest8 === "frança" || Quest8 === "FRANÇA"){
            alert("Você acertou! Vamos pra próxima. Está chegando no final hein!");
            setTimeout(function(){
                Quest09();
            },1500);
        }
        else {
            alert("Você errou, que pena.");
            Quest01();
        }
    }
    function Quest09(){
        Quest9 = prompt("9. Qual é a capital constitucional da Bolívia?");
        if (Quest9 === "Sucre" || Quest9 === "sucre" || Quest9 === "SUCRE"){
            alert("Você acertou! Vamos para a última. Está preparado?");
            setTimeout(function(){
                Quest010();
            },1500);
        }
        else {
            alert("Você errou, que pena.");
            Quest01();
        }
    }
    function Quest010(){
        Quest10 = confirm("Você gostou do jogo? *OK* = (Sim) e *Cancelar* = (Não)");
        if (Quest10 == true){
            alert("Valeu pelo feedback! Recomende esse site para aquele amigo fanático na geografia dos países!");
            alert("VOCÊ CHEGOU AO FIM DO QUIZ! PARABÉNS!");
        }
        else {
            alert("Você não gostou? Por que não gostou?)");
            alert("Só por causa disso você vai começar o quiz todo de novo.");
            Quest01();
        }
    }
  }
//
//-----Configuração da função VoltarAoSite()-----//
//
  function voltar(){
    if (window.opener) {
      window.opener.location.href = "../html/main.html";
      window.close();
    } 
    else {
      window.location.href = "../html/main.html";
    }
  }