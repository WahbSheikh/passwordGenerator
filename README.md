# 🔐 Password Generator

A React-based password generator with two different UI implementations, offering secure and customizable password generation with modern, responsive designs.

## ✨ Features

- **Customizable Length**: Generate passwords from 4-32 characters
- **Character Options**: Include/exclude numbers and symbols
- **One-Click Copy**: Copy generated passwords to clipboard instantly
- **Real-time Generation**: Password updates automatically when settings change
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Visual Feedback**: Clear indicators when password is copied

## 🎨 Two Beautiful Implementations

### Gen.jsx - Classic Design
- Clean, minimalist interface with orange accent colors
- Range slider for length selection
- Compact layout perfect for embedding in larger applications
- Gray theme with orange highlights

### Generator.jsx - Modern Design
- Sleek, contemporary interface with indigo accent colors
- Material-UI slider for enhanced UX
- Full-screen centered layout with animations
- Animated copy confirmation popup
- Enhanced visual styling with shadows and gradients

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd password-generator
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. For Generator.jsx (Material-UI version), install additional dependencies:
```bash
npm install @mui/material @emotion/react @emotion/styled
# or
yarn add @mui/material @emotion/react @emotion/styled
```

4. Install Tailwind CSS (if not already configured):
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Usage

#### Using Gen.jsx Component
```jsx
import React from 'react';
import Gen from './components/Gen';

function App() {
  return (
    <div className="App">
      <Gen />
    </div>
  );
}

export default App;
```

#### Using Generator.jsx Component
```jsx
import React from 'react';
import Generator from './components/Generator';

function App() {
  return (
    <div className="App">
      <Generator />
    </div>
  );
}

export default App;
```

## 🛠️ Component Details

### Gen.jsx
- **File Size**: Lightweight and compact
- **Dependencies**: React hooks only
- **Styling**: Tailwind CSS
- **Layout**: Card-based component
- **Length Range**: 8-32 characters
- **Copy Feedback**: Button text changes to "Copied!"

**Key Features:**
- `useState` for state management
- `useCallback` for optimized password generation
- `useEffect` for automatic regeneration
- `useRef` for input field selection

### Generator.jsx
- **File Size**: Feature-rich with enhanced UX
- **Dependencies**: React hooks + Material-UI
- **Styling**: Tailwind CSS + Material-UI components
- **Layout**: Full-screen centered design
- **Length Range**: 4-32 characters
- **Copy Feedback**: Animated popup notification

**Key Features:**
- Material-UI Slider for smooth length selection
- Animated copy confirmation popup
- Enhanced visual styling
- Mobile-responsive design

## 🎛️ Configuration Options

Both components support the following customization options:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| Length | Number | 8 (Gen) / 12 (Generator) | Password length |
| Include Numbers | Boolean | false | Add numbers (0-9) |
| Include Symbols | Boolean | false | Add special characters |

### Character Sets Used:
- **Letters**: `a-z`, `A-Z`
- **Numbers**: `0-9`
- **Symbols**: 
  - Gen.jsx: `~!@#$%&*(){}|[]: ?;/`^,<>.|`
  - Generator.jsx: `!@#$%^&*()_+`

## 📱 Responsive Design

Both components are fully responsive and work seamlessly across:
- 📱 Mobile devices (320px+)
- 📟 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1440px+)

## 🎨 Styling

The project uses **Tailwind CSS** for styling with the following color schemes:

### Gen.jsx Theme:
- Background: Gray-800
- Accent: Orange-500
- Button: Blue-700
- Text: White

### Generator.jsx Theme:
- Background: Gray-800
- Accent: Indigo-400/500
- Success: Green-600
- Text: White/Gray-300

## 🔒 Security Features

- **Cryptographically Random**: Uses `Math.random()` for character selection
- **No Storage**: Passwords are not stored or logged
- **Client-Side Only**: All generation happens in the browser
- **Clipboard API**: Secure copy functionality using modern browser APIs

## 🚀 Performance

- ⚡ **Instant Generation**: Real-time password creation
- 🔄 **Optimized Re-renders**: Uses `useCallback` for performance
- 💾 **Memory Efficient**: Minimal state management
- 📱 **Mobile Optimized**: Smooth performance on all devices

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- Built with React and Tailwind CSS
- Material-UI for enhanced components
- Modern clipboard API for copy functionality

---

**Choose the component that best fits your needs:**
- Use **Gen.jsx** for a compact, embeddable password generator
- Use **Generator.jsx** for a full-featured, modern password generation experience