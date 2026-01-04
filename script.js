// Character Prompt Manager for Nano Banana Pro
// Stores character data in localStorage for persistence

class CharacterManager {
    constructor() {
        this.characters = [];
        this.editingCharacterId = null;
        this.init();
    }

    init() {
        this.loadCharacters();
        this.bindEvents();
        this.renderCharacters();
    }

    // Load characters from localStorage
    loadCharacters() {
        const stored = localStorage.getItem('nanobanana_characters');
        if (stored) {
            try {
                this.characters = JSON.parse(stored);
            } catch (error) {
                console.error('Error loading characters:', error);
                this.characters = [];
            }
        }
    }

    // Save characters to localStorage
    saveCharacters() {
        try {
            localStorage.setItem('nanobanana_characters', JSON.stringify(this.characters));
            return true;
        } catch (error) {
            console.error('Error saving characters:', error);
            this.showToast('Error saving character!', 'error');
            return false;
        }
    }

    // Generate unique ID
    generateId() {
        return 'char_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Add new character
    addCharacter(characterData) {
        const character = {
            id: this.generateId(),
            name: characterData.name,
            prompt: characterData.prompt,
            tags: characterData.tags,
            notes: characterData.notes,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.characters.unshift(character);
        this.saveCharacters();
        this.renderCharacters();
        this.showToast('Character saved successfully!');
    }

    // Update character
    updateCharacter(id, characterData) {
        const index = this.characters.findIndex(char => char.id === id);
        if (index !== -1) {
            this.characters[index] = {
                ...this.characters[index],
                name: characterData.name,
                prompt: characterData.prompt,
                tags: characterData.tags,
                notes: characterData.notes,
                updatedAt: new Date().toISOString()
            };
            this.saveCharacters();
            this.renderCharacters();
            this.showToast('Character updated successfully!');
        }
    }

    // Delete character
    deleteCharacter(id) {
        if (confirm('Are you sure you want to delete this character?')) {
            this.characters = this.characters.filter(char => char.id !== id);
            this.saveCharacters();
            this.renderCharacters();
            this.showToast('Character deleted!');
        }
    }

    // Copy prompt to clipboard
    copyPrompt(id) {
        const character = this.characters.find(char => char.id === id);
        if (character) {
            navigator.clipboard.writeText(character.prompt).then(() => {
                this.showToast('Prompt copied to clipboard!');
            }).catch(err => {
                console.error('Failed to copy:', err);
                this.showToast('Failed to copy prompt', 'error');
            });
        }
    }

    // Search/filter characters
    searchCharacters(query) {
        const lowerQuery = query.toLowerCase().trim();

        if (!lowerQuery) {
            this.renderCharacters();
            return;
        }

        const filtered = this.characters.filter(char => {
            return char.name.toLowerCase().includes(lowerQuery) ||
                   char.prompt.toLowerCase().includes(lowerQuery) ||
                   char.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
                   (char.notes && char.notes.toLowerCase().includes(lowerQuery));
        });

        this.renderCharacters(filtered);
    }

    // Render characters list
    renderCharacters(charactersToRender = null) {
        const charactersList = document.getElementById('charactersList');
        const emptyState = document.getElementById('emptyState');
        const characters = charactersToRender || this.characters;

        if (characters.length === 0) {
            charactersList.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');

        charactersList.innerHTML = characters.map(char => {
            const tagsHTML = char.tags.length > 0
                ? `<div class="character-tags">
                    ${char.tags.map(tag => `<span class="tag">${this.escapeHtml(tag)}</span>`).join('')}
                   </div>`
                : '';

            const notesHTML = char.notes
                ? `<div class="character-notes">📝 ${this.escapeHtml(char.notes)}</div>`
                : '';

            const date = new Date(char.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });

            return `
                <div class="character-card" data-id="${char.id}">
                    <div class="character-header">
                        <div>
                            <div class="character-name">${this.escapeHtml(char.name)}</div>
                            <div class="character-date">Created: ${date}</div>
                        </div>
                        <div class="character-actions">
                            <button class="btn btn-success btn-small copy-btn" data-id="${char.id}">📋 Copy</button>
                            <button class="btn btn-primary btn-small edit-btn" data-id="${char.id}">✏️ Edit</button>
                            <button class="btn btn-danger btn-small delete-btn" data-id="${char.id}">🗑️ Delete</button>
                        </div>
                    </div>
                    <div class="character-prompt">${this.escapeHtml(char.prompt)}</div>
                    ${tagsHTML}
                    ${notesHTML}
                </div>
            `;
        }).join('');

        this.bindCharacterActions();
    }

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Show toast notification
    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Bind character action buttons
    bindCharacterActions() {
        // Copy buttons
        document.querySelectorAll('.copy-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.copyPrompt(btn.dataset.id);
            });
        });

        // Edit buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.openEditModal(btn.dataset.id);
            });
        });

        // Delete buttons
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.deleteCharacter(btn.dataset.id);
            });
        });
    }

    // Open edit modal
    openEditModal(id) {
        const character = this.characters.find(char => char.id === id);
        if (!character) return;

        document.getElementById('editCharacterId').value = character.id;
        document.getElementById('editCharacterName').value = character.name;
        document.getElementById('editCharacterPrompt').value = character.prompt;
        document.getElementById('editCharacterTags').value = character.tags.join(', ');
        document.getElementById('editCharacterNotes').value = character.notes || '';

        const modal = document.getElementById('editModal');
        modal.classList.add('show');
    }

    // Close edit modal
    closeEditModal() {
        const modal = document.getElementById('editModal');
        modal.classList.remove('show');
        document.getElementById('editCharacterForm').reset();
    }

    // Bind all event listeners
    bindEvents() {
        // Add character form
        document.getElementById('characterForm').addEventListener('submit', (e) => {
            e.preventDefault();

            const characterData = {
                name: document.getElementById('characterName').value.trim(),
                prompt: document.getElementById('characterPrompt').value.trim(),
                tags: document.getElementById('characterTags').value
                    .split(',')
                    .map(tag => tag.trim())
                    .filter(tag => tag.length > 0),
                notes: document.getElementById('characterNotes').value.trim()
            };

            this.addCharacter(characterData);
            e.target.reset();
        });

        // Clear form button
        document.getElementById('clearFormBtn').addEventListener('click', () => {
            document.getElementById('characterForm').reset();
        });

        // Search input
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchCharacters(e.target.value);
        });

        // Edit form
        document.getElementById('editCharacterForm').addEventListener('submit', (e) => {
            e.preventDefault();

            const id = document.getElementById('editCharacterId').value;
            const characterData = {
                name: document.getElementById('editCharacterName').value.trim(),
                prompt: document.getElementById('editCharacterPrompt').value.trim(),
                tags: document.getElementById('editCharacterTags').value
                    .split(',')
                    .map(tag => tag.trim())
                    .filter(tag => tag.length > 0),
                notes: document.getElementById('editCharacterNotes').value.trim()
            };

            this.updateCharacter(id, characterData);
            this.closeEditModal();
        });

        // Close modal button
        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeEditModal();
        });

        // Cancel edit button
        document.getElementById('cancelEditBtn').addEventListener('click', () => {
            this.closeEditModal();
        });

        // Close modal when clicking outside
        document.getElementById('editModal').addEventListener('click', (e) => {
            if (e.target.id === 'editModal') {
                this.closeEditModal();
            }
        });

        // Export/Import functionality
        this.addExportImportButtons();
    }

    // Add export and import functionality
    addExportImportButtons() {
        const header = document.querySelector('header');
        const buttonsDiv = document.createElement('div');
        buttonsDiv.style.marginTop = '20px';
        buttonsDiv.style.display = 'flex';
        buttonsDiv.style.gap = '10px';
        buttonsDiv.style.justifyContent = 'center';

        // Export button
        const exportBtn = document.createElement('button');
        exportBtn.className = 'btn btn-primary btn-small';
        exportBtn.textContent = '💾 Export Characters';
        exportBtn.addEventListener('click', () => this.exportCharacters());

        // Import button
        const importBtn = document.createElement('button');
        importBtn.className = 'btn btn-secondary btn-small';
        importBtn.textContent = '📂 Import Characters';
        importBtn.addEventListener('click', () => this.importCharacters());

        buttonsDiv.appendChild(exportBtn);
        buttonsDiv.appendChild(importBtn);
        header.appendChild(buttonsDiv);
    }

    // Export characters to JSON file
    exportCharacters() {
        if (this.characters.length === 0) {
            this.showToast('No characters to export!', 'error');
            return;
        }

        const dataStr = JSON.stringify(this.characters, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `nanobanana_characters_${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
        this.showToast('Characters exported successfully!');
    }

    // Import characters from JSON file
    importCharacters() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';

        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const imported = JSON.parse(event.target.result);

                    if (!Array.isArray(imported)) {
                        throw new Error('Invalid format');
                    }

                    const confirmMsg = `Import ${imported.length} character(s)? This will add to your existing characters.`;
                    if (confirm(confirmMsg)) {
                        this.characters = [...imported, ...this.characters];
                        this.saveCharacters();
                        this.renderCharacters();
                        this.showToast(`Imported ${imported.length} character(s)!`);
                    }
                } catch (error) {
                    console.error('Import error:', error);
                    this.showToast('Error importing file!', 'error');
                }
            };
            reader.readAsText(file);
        });

        input.click();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CharacterManager();
});
