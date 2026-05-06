const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const notesFile = path.join(app.getPath('userData'), 'notes.json');

function createWindow(noteData = null) {
    const win = new BrowserWindow({
        width: 450,
        height: 400,
        frame: false, // Removes default OS window frame
        transparent: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    win.loadFile('index.html');
    
    // Send initial data to renderer once ready
    win.webContents.on('did-finish-load', () => {
        if (noteData) win.webContents.send('load-note', noteData);
    });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

// IPC Communications
ipcMain.on('toggle-always-on-top', (event, isAlwaysOnTop) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    win.setAlwaysOnTop(isAlwaysOnTop);
});

ipcMain.on('close-window', (event, noteData) => {
    // Save note before closing
    let notes = [];
    if (fs.existsSync(notesFile)) {
        notes = JSON.parse(fs.readFileSync(notesFile));
    }
    
    // Update or push new note
    const index = notes.findIndex(n => n.id === noteData.id);
    if (index > -1) {
        notes[index] = noteData;
    } else if (noteData.text.trim() !== '' || noteData.heading !== 'Untitled') {
        notes.push(noteData);
    }
    
    fs.writeFileSync(notesFile, JSON.stringify(notes, null, 2));
    
    const win = BrowserWindow.fromWebContents(event.sender);
    win.close();
});

ipcMain.on('open-new-note', () => {
    createWindow();
});

ipcMain.handle('get-saved-notes', () => {
    if (fs.existsSync(notesFile)) {
        return JSON.parse(fs.readFileSync(notesFile));
    }
    return [];
});

ipcMain.on('delete-note', (event, id) => {
    if (fs.existsSync(notesFile)) {
        let notes = JSON.parse(fs.readFileSync(notesFile));
        notes = notes.filter(n => n.id !== id);
        fs.writeFileSync(notesFile, JSON.stringify(notes, null, 2));
    }
});
