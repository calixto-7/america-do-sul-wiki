//
//-----Configuração do botão "btn-voltar"-----//
//
  function voltar() {
    if (window.opener) {
      window.opener.location.href = "../html/main.html";
      window.close();
    } 
    else {
      window.location.href = "../html/main.html";
    }
  }