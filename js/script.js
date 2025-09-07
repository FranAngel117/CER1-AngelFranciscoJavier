(function() {
  const countdownElement = document.getElementById('countdown');
  if (!countdownElement) return;
  const eventoFecha = new Date('Sep 15, 2025 10:00:00').getTime();
  const interval = setInterval(() => {
    const ahora = new Date().getTime();
    const distancia = eventoFecha - ahora;
    if (distancia <= 0) {
      clearInterval(interval);
      countdownElement.innerHTML = '🎉 El evento ha comenzado 🎉';
      return;
    }
    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);
    countdownElement.innerHTML = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
  }, 1000);
})();

(function() {
  const form = document.getElementById('form-comentario');
  const lista = document.getElementById('comentarios');
  if (!form || !lista) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    if (!nombre || !mensaje) return;
    const fecha = new Date().toLocaleString();
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.innerHTML = `<strong>${escapeHtml(nombre)}</strong> <span class="text-muted">(${fecha})</span><br>${escapeHtml(mensaje)}`;
    lista.appendChild(li);
    form.reset();
  });
  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }
})();
