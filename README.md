# 🍌 Nano Banana Pro - Character Prompt Manager

A simple web application to save and manage character prompts for AI comic creation. Perfect for maintaining consistent characters across your AI-generated comics!

## 🌐 Live Demo

You can host this app for free on GitHub Pages! Once set up, you'll have a URL like:
`https://YOUR-USERNAME.github.io/Nano_banana_prompt/`

### How to Enable GitHub Pages

1. **Merge to main branch**:
   - Create a Pull Request from `claude/save-character-prompts-4iHYH` to `main`
   - Merge the PR

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click on **Settings** tab
   - Scroll down to **Pages** section (in the left sidebar)
   - Under **Source**, select:
     - Branch: `main`
     - Folder: `/ (root)`
   - Click **Save**

3. **Wait a few minutes**:
   - GitHub will build and deploy your site
   - Your app will be live at `https://YOUR-USERNAME.github.io/Nano_banana_prompt/`

4. **Access your app**:
   - Visit the URL and bookmark it
   - You can access it from any device with internet
   - All data is still stored locally in your browser

## Features

- **Save Character Prompts**: Store detailed character descriptions with names, prompts, tags, and notes
- **Search & Filter**: Quickly find characters by searching through names, prompts, tags, or notes
- **Edit & Update**: Modify existing character prompts anytime
- **Copy to Clipboard**: One-click copy of prompts for use in Nano Banana Pro or other AI tools
- **Export/Import**: Backup your characters or share them across devices
- **Persistent Storage**: All data is saved in your browser's local storage
- **Beautiful UI**: Clean, responsive design with a banana-themed color scheme

## How to Use

### Getting Started

1. **Open the App**:
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended for best experience)

2. **Add Your First Character**:
   - Fill in the character name (required)
   - Write a detailed prompt describing your character
   - Add tags (optional) like "hero", "villain", "sidekick"
   - Add notes (optional) for additional context
   - Click "Save Character"

### Managing Characters

- **View Characters**: All saved characters appear in the right panel
- **Search**: Use the search box to filter characters
- **Copy Prompt**: Click the "Copy" button to copy the prompt to clipboard
- **Edit**: Click "Edit" to modify a character's details
- **Delete**: Click "Delete" to remove a character (with confirmation)

### Export & Import

- **Export**: Click "Export Characters" to download all your characters as a JSON file
- **Import**: Click "Import Characters" to load characters from a JSON file
- **Backup**: Regular exports are recommended to backup your character library

## Example Character Prompt

```
Character Name: Captain Stellar

Character Prompt: A tall male superhero in his 30s with short silver hair and glowing blue eyes. Wearing a sleek navy blue and silver costume with a star emblem on the chest. Athletic build, confident posture, kind expression. Background: futuristic city skyline at sunset.

Tags: hero, male, sci-fi, leader

Notes: Main protagonist for my space adventure comic series
```

## Tips for Writing Good Prompts

1. **Be Specific**: Include details like age, gender, hair color, eye color, clothing, etc.
2. **Describe Expressions**: Mention facial expressions and posture for consistency
3. **Include Context**: Add background or scene details if needed
4. **Use Tags**: Tag characters by role, genre, or series for easy organization
5. **Save Variations**: Create multiple versions of a character for different scenes

## Technical Details

- **No Backend Required**: Runs entirely in the browser
- **Storage**: Uses browser localStorage (approximately 5-10MB limit)
- **Compatible**: Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- **Privacy**: All data stays on your device - nothing is sent to servers

## File Structure

```
Nano_banana_prompt/
├── index.html      # Main HTML file
├── styles.css      # Styling
├── script.js       # Application logic
└── README.md       # This file
```

## Tips for AI Comic Creators

1. **Create Character Sheets**: Save variations of the same character in different poses or expressions
2. **Scene Consistency**: Include background details in prompts for consistent settings
3. **Character Relationships**: Use tags to group related characters
4. **Version Control**: Export your characters regularly to track changes
5. **Share with Team**: Export and share character libraries with collaborators

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Opera: ✅ Full support

## Data Storage

All character data is stored in your browser's localStorage. This means:
- ✅ Fast and offline-capable
- ✅ Private - data never leaves your device
- ⚠️ Clearing browser data will delete your characters (use export to backup!)
- ⚠️ Data is browser-specific (export/import to sync across browsers)

## Support

For issues or feature requests, please create an issue in the repository.

## License

Free to use for personal and commercial projects.

---

Made with 🍌 for AI comic creators
