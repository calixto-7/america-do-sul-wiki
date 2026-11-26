//
//-----Configuração dos botões da aba de "DÊ SEU FEEDBACK", "SOBRE" e "SUPORTE"-----//
//
  function EmailSuporte() {
    document.getElementById("btn-suporte").addEventListener("click", function () {
      const email = "raphaelsoares979@gmail.com";
      const assunto = "Ajuda - Site Tudo Sobre a América do Sul";
      const mensagem = "Olá,%0D%0A%0D%0APreciso de ajuda com o site.";

      const mailto =
        "mailto:" + email +
        "?subject=" + encodeURIComponent(assunto) +
        "&body=" + mensagem;

      window.open(mailto, "_blank")
    });
  }
  function EmailFeedback() {
    document.getElementById("btn-feedback").addEventListener("click", function () {
      const email = "raphaelsoares979@gmail.com";
      const assunto = "Feedback - Site Tudo Sobre a América do Sul";
      const mensagem = "Olá,%0D%0A%0D%0AGostaria de deixar o seguinte feedback sobre o site.";

      const mailto =
        "mailto:" + email +
        "?subject=" + encodeURIComponent(assunto) +
        "&body=" + mensagem;

      window.open(mailto, "_blank")
    });
  }
  function AbrirPaginaSobre(){
      window.open("Files/html/sobre.html", "_blank");
  }
//
//-----Configuração da função "VoltarAoTopo()"-----//
//
  function VoltarAoTopo() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
//
//-----Configuração da função "PaginaQuiz()"-----//
//
  function PaginaQuiz(){
    window.open("Files/html/quiz.html", "_blank");
  }
//
//-----Configuração dos atalhos de países-----//
//
  function AtalhoBrasil() {
    document.getElementById("brasil").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoArgentina() {
    document.getElementById("argentina").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoChile() {
    document.getElementById("chile").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoPeru() {
    document.getElementById("peru").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoEquador() {
    document.getElementById("equador").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoColombia() {
    document.getElementById("colombia").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoGuiana() {
    document.getElementById("guiana").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoGuianaFrancesa() {
    document.getElementById("guiana-francesa").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoSuriname() {
    document.getElementById("suriname").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoUruguai() {
    document.getElementById("uruguai").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoParaguai() {
    document.getElementById("paraguai").scrollIntoView({
        behavior: "smooth"
    })
  }
  function AtalhoBolivia() {
    document.getElementById("bolivia").scrollIntoView({
        behavior: "smooth"
    })
  }
//
//-----Configuração da função "fecharAviso()"-----//
//
  function fecharAviso() {
    document.getElementById("aviso").style.display = "none";
  }