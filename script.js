const texto = document.getElementById("texto");
const btnGerar = document.getElementById("gerar");
const aviso = document.getElementById("aviso");
const resultado = document.getElementById("resultado");
const qr = document.getElementById("qr");
const baixar = document.getElementById("baixar");

function gerarQRCode() {
  const valor = texto.value.trim();

  if (!valor) {
    aviso.style.color = "var(--warn)";
    aviso.textContent = "⚠️ Digite um texto ou URL para gerar o QR Code.";
    resultado.hidden = true;
    return;
  }

  aviso.textContent = "";

  const url = "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" + encodeURIComponent(valor);

  qr.onload = () => { resultado.hidden = false; };
  qr.onerror = () => {
    aviso.style.color = "var(--warn)";
    aviso.textContent = "❌ Não foi possível gerar o QR Code. Verifique sua conexão.";
    resultado.hidden = true;
  };

  qr.src = url;

  // Faz o download buscando a imagem como blob (garante o salvamento do arquivo)
  baixar.onclick = async (e) => {
    e.preventDefault();
    try {
      const resp = await fetch(url);
      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = "qrcode.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      // Fallback: abre a imagem em nova aba
      window.open(url, "_blank");
    }
  };
}

btnGerar.addEventListener("click", gerarQRCode);
texto.addEventListener("keydown", (e) => {
  if (e.key === "Enter") gerarQRCode();
});
