const $ = (id) => document.getElementById(id)
const params = new URLSearchParams(location.search)

if (params.get('modo') === 'error') {
  $('titulo').textContent = params.get('titulo') || 'No se pudo iniciar'
  $('detalle').textContent = params.get('mensaje') || ''
  $('girando').hidden = true
  $('acciones').hidden = false
  const log = params.get('log')
  if (log) {
    $('log').textContent = log
    $('detalles').hidden = false
  }
}

$('reintentar').addEventListener('click', () => window.mutant.reintentar())
$('configurar').addEventListener('click', () => window.mutant.configurar())
$('registro').addEventListener('click', () => window.mutant.abrirRegistro())
$('salir').addEventListener('click', () => window.mutant.salir())
