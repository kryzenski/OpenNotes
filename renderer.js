let noteId = Date.now().toString();
let isAlwaysOnTop = false;

const appContainer = document.getElementById('appContainer');
const noteHeading = document.getElementById('noteHeading');
const noteBody = document.getElementById('noteBody');
const btnOverlay = document.getElementById('btnOverlay');
const btnSettings = document.getElementById('btnSettings');
const btnPalette = document.getElementById('btnPalette');
const btnSavedNotes = document.getElementById('btnSavedNotes');
const settingsMenu = document.getElementById('settingsMenu');
const paletteMenu = document.getElementById('paletteMenu');
const savedNotesModal = document.getElementById('savedNotesModal');

window.api.onLoadNote((data) => {
    noteId = data.id;
    noteHeading.value = data.heading;
    noteBody.value = data.text;
    applyTheme(data.theme || '#78D0FF');
    noteBody.style.fontFamily = data.fontFamily || 'Consolas';
    noteBody.style.fontSize = (data.fontSize || 16) + 'px';
    noteBody.style.color = data.fontColor || '#2a2a2a';
});

btnOverlay.addEventListener('click', () => {
    isAlwaysOnTop = !isAlwaysOnTop;
    btnOverlay.classList.toggle('active', isAlwaysOnTop);
    window.api.toggleAlwaysOnTop(isAlwaysOnTop);
});

function toggleMenu(btn, menu) {
    const isHidden = menu.classList.contains('hidden');
    document.querySelectorAll('.dropdown, .modal').forEach(m => m.classList.add('hidden'));
    document.querySelectorAll('.icon-btn').forEach(b => b.classList.remove('active'));
    
    if (isHidden) {
        menu.classList.remove('hidden');
        btn.classList.add('active');
    }
}

btnSettings.addEventListener('click', () => toggleMenu(btnSettings, settingsMenu));
btnPalette.addEventListener('click', () => toggleMenu(btnPalette, paletteMenu));
btnSavedNotes.addEventListener('click', async () => {
    toggleMenu(btnSavedNotes, savedNotesModal);
    if (!savedNotesModal.classList.contains('hidden')) {
        loadSavedNotesUI();
    }
});

document.getElementById('btnAdd').addEventListener('click', () => {
    window.api.openNewNote();
});

document.getElementById('btnClose').addEventListener('click', () => {
    window.api.closeWindow({
        id: noteId,
        heading: noteHeading.value,
        text: noteBody.value,
        theme: appContainer.style.backgroundColor,
        fontFamily: noteBody.style.fontFamily,
        fontSize: parseInt(document.getElementById('fontSizeInput').value),
        fontColor: noteBody.style.color
    });
});

document.getElementById('fontSizeInput').addEventListener('input', (e) => {
    let size = Math.max(6, Math.min(72, e.target.value));
    noteBody.style.fontSize = size + 'px';
});

document.querySelectorAll('.font-option').forEach(el => {
    el.addEventListener('click', (e) => {
        document.querySelectorAll('.font-option').forEach(opt => opt.classList.remove('active'));
        e.target.classList.add('active');
        noteBody.style.fontFamily = e.target.style.fontFamily;
    });
});

document.querySelectorAll('.color-toggle').forEach(el => {
    el.addEventListener('click', (e) => {
        document.querySelectorAll('.color-toggle').forEach(c => c.classList.remove('active'));
        e.target.classList.add('active');
        noteBody.style.color = e.target.dataset.color;
        noteHeading.style.color = e.target.dataset.color;
    });
});

function applyTheme(color) {
    appContainer.style.backgroundColor = color;
}

document.querySelectorAll('.theme-color').forEach(el => {
    el.addEventListener('click', (e) => {
        applyTheme(e.target.dataset.theme);
    });
});

async function loadSavedNotesUI() {
    const notes = await window.api.getSavedNotes();
    const list = document.getElementById('savedNotesList');
    list.innerHTML = '';
    
    if (notes.length === 0) {
        list.innerHTML = '<div class="saved-note-item">No saved notes</div>';
        return;
    }

    notes.forEach(note => {
        const div = document.createElement('div');
        div.className = 'saved-note-item';
        div.innerHTML = `
            <span>${note.heading}</span>
            <div class="saved-note-actions">
                <button class="btn-open" onclick="openNote('${note.id}')">Open</button>
                <button class="btn-delete" onclick="deleteNote('${note.id}')">Delete</button>
            </div>
        `;
        list.appendChild(div);
    });
}

window.openNote = async (id) => {
    const notes = await window.api.getSavedNotes();
    const note = notes.find(n => n.id === id);
    if (note) {
        noteId = note.id;
        noteHeading.value = note.heading;
        noteBody.value = note.text;
        applyTheme(note.theme);
        savedNotesModal.classList.add('hidden');
        btnSavedNotes.classList.remove('active');
    }
};

window.deleteNote = (id) => {
    window.api.deleteNote(id);
    loadSavedNotesUI();
};
