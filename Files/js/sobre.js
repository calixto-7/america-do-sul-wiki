//
//-----Configuração do botão "btn-voltar"-----//
//
  function voltar() {
    if (window.opener) {
      window.opener.location.href = "../../index.html";
      window.close();
    } 
    else {
      window.location.href = "../../index.html";
    }
  }