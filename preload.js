const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    toggleAlwaysOnTop: (state) => ipcRenderer.send('toggle-always-on-top', state),
    closeWindow: (data) => ipcRenderer.send('close-window', data),
    openNewNote: () => ipcRenderer.send('open-new-note'),
    getSavedNotes: () => ipcRenderer.invoke('get-saved-notes'),
    deleteNote: (id) => ipcRenderer.send('delete-note', id),
    onLoadNote: (callback) => ipcRenderer.on('load-note', (event, data) => callback(data))
});
