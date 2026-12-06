// electron/preload-local.cjs
// Solo para las pantallas propias de la app (configuración y errores).
// La ventana del sistema NO recibe este preload.
const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('mutant', {
  estado: () => ipcRenderer.invoke('mutant:estado'),
  probar: (datos) => ipcRenderer.invoke('mutant:probar', datos),
  guardar: (datos) => ipcRenderer.invoke('mutant:guardar', datos),
  reintentar: () => ipcRenderer.invoke('mutant:reintentar'),
  configurar: () => ipcRenderer.invoke('mutant:configurar'),
  abrirRegistro: () => ipcRenderer.invoke('mutant:abrir-registro'),
  salir: () => ipcRenderer.invoke('mutant:salir'),
})
