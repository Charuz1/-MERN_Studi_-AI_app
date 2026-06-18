# MERN Studio AI

A modern desktop IDE application inspired by Visual Studio Code, specifically designed for MERN stack developers. Built with Electron, React, TypeScript, and Tailwind CSS.

![MERN Studio AI](https://img.shields.io/badge/MERN-Studio%20AI-blue?style=for-the-badge)

## ✨ Features

### VS Code-like Interface
- Left sidebar with Activity Bar (Explorer, Search, Git, AI, Tools)
- Multi-tab Monaco code editor with syntax highlighting
- Integrated terminal (real PowerShell/CMD shell)
- Dark theme with modern glassmorphism design
- Resizable split panels

### AI Assistant
- Floating AI chatbot powered by OpenAI API
- Generate React components, Express routes, MongoDB schemas
- Code explanation, error detection, and optimization
- MERN-specific development assistance

### MERN Developer Tools
- One-click project scaffolding
- Component generators
- Route generators
- Schema generators
- CRUD operation generators

### File Explorer
- Real filesystem access via Electron IPC
- Create new files directly from the UI
- Expandable folder tree with file type icons
- Auto-filtering of node_modules, .git, dist folders

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Electron** | Desktop framework (cross-platform) |
| **React + TypeScript** | Frontend UI |
| **Tailwind CSS** | Styling |
| **Monaco Editor** | Code editing (same editor as VS Code) |
| **xterm.js** | Integrated terminal |
| **Express.js** | Local API server |
| **OpenAI API** | AI assistant |

## 📦 Project Structure

```
pro3/
├── packages/
│   ├── main/          # Electron main process
│   ├── preload/       # Electron preload (IPC bridge)
│   ├── renderer/      # React frontend (Vite)
│   └── server/        # Express.js API server
├── package.json       # Root workspace config
└── tsconfig.base.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation
```bash
git clone https://github.com/Charu21/-MERN_Studi_-AI_app.git
cd -MERN_Studi_-AI_app
npm install
```

### Development
```bash
# Build all packages
npm run build

# Start the Electron app
npm start
```

### Build Desktop App (.exe)
```bash
npm run build
npx electron-packager . "MERN Studio AI" --platform=win32 --arch=x64 --out=dist-packager --overwrite
```

## 🤖 AI Setup

To use the AI assistant, you need an OpenAI API key:
1. Get your key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Enter it in the AI Chat panel within the app

## 📄 License

MIT License

## 👨‍💻 Author

**Charu21**
