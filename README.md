# Enterprise Password Generator 🔐

A high-performance, secure, and modern password generation tool built with **React** and **Vite**. Designed for users who demand both security and ease of use.

![Live Demo](https://img.shields.io/badge/Status-Perfect-success)
![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-5-646CFF)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- **Advanced Generation**: Create up to 10 secure passwords at once.
- **Customizable Complexity**:
  - Adjustable length (8 - 128 characters)
  - Toggle Uppercase, Lowercase, Numbers, and Symbols
- **Smart Category Presets**: Quick-start templates for:
  - 🔌 WiFi
  - 🏦 Banking
  - 📱 Social Media
- **Real-time Security Insights**:
  - Entropy-based strength calculation (Weak, Fair, Good, Strong)
  - Estimated time to crack (at 1 billion guesses per second)
- **Innovative Sharing & Exporting**:
  - **QR Code Integration**: Scan passwords directly to your mobile device!
  - **Bulk Export**: Download lists as `.TXT` or `.CSV` (spreadsheet ready).
- **Premium UX**: Responsive design with sleek animations and dark-mode aesthetic.

---

## 🛠️ Tech Stack
- [React](https://reactjs.org/) - UI Library
- [Vite](https://vitejs.dev/) - Build Tool
- [QRCode.react](https://github.com/zpao/qrcode.react) - SVG-based QR Code generation
- [Vanilla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) - Modern styling with Glassmorphism

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/[YOUR-USERNAME]/password-generator.git
   cd password-generator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

---

## 🔒 Security Behind the Scenes

### Entropy Calculation
The app calculates password entropy using the formula:  
`E = L * log2(R)`  
where **L** is length and **R** is character set size.
- **Weak**: < 30 bits
- **Fair**: 30 - 60 bits
- **Good**: 60 - 90 bits
- **Strong**: > 90 bits

### Precision Presets
- **WiFi**: 16 chars with full symbols for maximum WPA2 security.
- **Banking**: High-security 24-character generation with maximum entropy.
- **Social**: 12-character alphanumeric generation (no symbols) for broad compatibility.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! If you have suggestions or want to add a feature:
1. Fork the repo
2. Create a feature branch (`git checkout -b feature/NewFeature`)
3. Commit your changes (`git commit -m 'Add NewFeature'`)
4. Push to the branch (`git push origin feature/NewFeature`)
5. Open a Pull Request

---

