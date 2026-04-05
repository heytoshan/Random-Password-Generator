import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import './App.css'
export default function App() {
    const [passwords, setPasswords] = useState([])
    const [length, setLength] = useState(16)
    const [useUppercase, setUseUppercase] = useState(true)
    const [useLowercase, setUseLowercase] = useState(true)
    const [useNumbers, setUseNumbers] = useState(true)
    const [useSymbols, setUseSymbols] = useState(true)
    const [copiedIndex, setCopiedIndex] = useState(null)
    const [count, setCount] = useState(1)
    const [category, setCategory] = useState('custom')
    const [showQR, setShowQR] = useState(false)
    const [selectedPassword, setSelectedPassword] = useState(null)
    const [isGenerating, setIsGenerating] = useState(false)

    // Password strength calculation
    const calculateEntropy = (pwd) => {
        let charsetSize = 0
        if (pwd.match(/[a-z]/)) charsetSize += 26
        if (pwd.match(/[A-Z]/)) charsetSize += 26
        if (pwd.match(/[0-9]/)) charsetSize += 10
        if (pwd.match(/[^a-zA-Z0-9]/)) charsetSize += 32

        const entropy = pwd.length * Math.log2(charsetSize)
        return entropy
    }

    const getStrengthLevel = (pwd) => {
        const entropy = calculateEntropy(pwd)
        if (entropy < 30) return { level: 'Weak', color: '#ef5350', progress: 25 }
        if (entropy < 60) return { level: 'Fair', color: '#ffa726', progress: 50 }
        if (entropy < 90) return { level: 'Good', color: '#ffeb3b', progress: 75 }
        return { level: 'Strong', color: '#4CAF50', progress: 100 }
    }

    const estimateCrackTime = (pwd) => {
        const entropy = calculateEntropy(pwd)
        const guessesPerSecond = 1e9 // 1 billion guesses per second
        const secondsToGuess = Math.pow(2, entropy) / 2 / guessesPerSecond

        if (secondsToGuess < 1) return 'Less than 1 second'
        if (secondsToGuess < 60) return Math.round(secondsToGuess) + ' seconds'
        if (secondsToGuess < 3600) return Math.round(secondsToGuess / 60) + ' minutes'
        if (secondsToGuess < 86400) return Math.round(secondsToGuess / 3600) + ' hours'
        if (secondsToGuess < 31536000) return Math.round(secondsToGuess / 86400) + ' days'
        if (secondsToGuess < 31536000 * 100) return Math.round(secondsToGuess / 31536000) + ' years'
        return 'Centuries'
    }

    // Apply category presets
    const applyCategory = (cat) => {
        setCategory(cat)
        if (cat === 'wifi') {
            setLength(16)
            setUseUppercase(true)
            setUseLowercase(true)
            setUseNumbers(true)
            setUseSymbols(true)
        } else if (cat === 'banking') {
            setLength(24)
            setUseUppercase(true)
            setUseLowercase(true)
            setUseNumbers(true)
            setUseSymbols(true)
        } else if (cat === 'social') {
            setLength(12)
            setUseUppercase(true)
            setUseLowercase(true)
            setUseNumbers(true)
            setUseSymbols(false)
        }
    }

    const generatePassword = () => {
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
        const lowercase = 'abcdefghijklmnopqrstuvwxyz'
        const numbers = '0123456789'
        const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?'

        let chars = ''
        if (useUppercase) chars += uppercase
        if (useLowercase) chars += lowercase
        if (useNumbers) chars += numbers
        if (useSymbols) chars += symbols

        if (chars === '') {
            alert('Please select at least one character type!')
            return
        }

        setIsGenerating(true)
        const newPasswords = []

        for (let j = 0; j < count; j++) {
            let newPassword = ''
            for (let i = 0; i < length; i++) {
                newPassword += chars.charAt(Math.floor(Math.random() * chars.length))
            }
            newPasswords.push(newPassword)
        }

        setTimeout(() => {
            setPasswords(newPasswords)
            setSelectedPassword(newPasswords[0])
            setIsGenerating(false)
        }, 300)
    }

    const copyToClipboard = (pwd, index) => {
        navigator.clipboard.writeText(pwd)
        setCopiedIndex(index)
        setTimeout(() => setCopiedIndex(null), 2000)
    }

    const exportAsText = () => {
        if (passwords.length === 0) {
            alert('Generate passwords first!')
            return
        }
        const text = passwords.join('\n')
        const blob = new Blob([text], { type: 'text/plain' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `passwords_${new Date().getTime()}.txt`
        a.click()
    }

    const exportAsCSV = () => {
        if (passwords.length === 0) {
            alert('Generate passwords first!')
            return
        }
        const csv = ['Password,Strength,Crack Time\n', ...passwords.map(pwd => {
            const strength = getStrengthLevel(pwd)
            return `"${pwd}","${strength.level}","${estimateCrackTime(pwd)}"`
        })].join('')

        const blob = new Blob([csv], { type: 'text/csv' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `passwords_${new Date().getTime()}.csv`
        a.click()
    }

    return (
        <div className="container">
            <div className="generator">
                <div className="header">
                    <h1>🔐 Password Generator</h1>
                    <p className="subtitle">Enterprise-grade password security</p>
                </div>

                {/* Password Categories */}
                <div className="categories">
                    <button
                        className={`category-btn ${category === 'custom' ? 'active' : ''}`}
                        onClick={() => applyCategory('custom')}
                        title="Create custom passwords"
                    >
                        Custom
                    </button>
                    <button
                        className={`category-btn ${category === 'wifi' ? 'active' : ''}`}
                        onClick={() => applyCategory('wifi')}
                        title="Optimized for WiFi networks"
                    >
                        🔌 WiFi
                    </button>
                    <button
                        className={`category-btn ${category === 'banking' ? 'active' : ''}`}
                        onClick={() => applyCategory('banking')}
                        title="Maximum security - 24 characters"
                    >
                        🏦 Banking
                    </button>
                    <button
                        className={`category-btn ${category === 'social' ? 'active' : ''}`}
                        onClick={() => applyCategory('social')}
                        title="For social media accounts"
                    >
                        📱 Social
                    </button>
                </div>

                {/* Generated Passwords */}
                {passwords.length > 0 && (
                    <div className={`passwords-section ${isGenerating ? 'generating' : ''}`}>
                        <h3>Generated Passwords ({passwords.length})</h3>
                        <div className="passwords-list">
                            {passwords.map((pwd, index) => {
                                const strength = getStrengthLevel(pwd)
                                const crackTime = estimateCrackTime(pwd)
                                return (
                                    <div key={index} className="password-item" onClick={() => setSelectedPassword(pwd)}>
                                        <div className="password-content">
                                            <div className="password-display">
                                                <input
                                                    type="text"
                                                    value={pwd}
                                                    readOnly
                                                    className="password-input"
                                                />
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        copyToClipboard(pwd, index)
                                                    }}
                                                    className={`copy-btn-small ${copiedIndex === index ? 'copied' : ''}`}
                                                    title="Copy to clipboard"
                                                >
                                                    {copiedIndex === index ? '✓' : '📋'}
                                                </button>
                                            </div>
                                            <div className="strength-bar">
                                                <div
                                                    className="strength-fill"
                                                    style={{
                                                        width: strength.progress + '%',
                                                        backgroundColor: strength.color
                                                    }}
                                                ></div>
                                            </div>
                                            <div className="password-stats">
                                                <span className="strength-label" style={{ color: strength.color }}>
                                                    {strength.level}
                                                </span>
                                                <span className="crack-time" title="Estimated time to crack at 1 billion guesses/sec">
                                                    {crackTime}
                                                </span>
                                            </div>
                                        </div>
                                        {selectedPassword === pwd && (
                                            <button
                                                className="qr-toggle-btn"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    setShowQR(!showQR)
                                                }}
                                                title="Show QR code"
                                            >
                                                {showQR ? '✕' : 'QR'}
                                            </button>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )}

                {/* QR Code Display */}
                {selectedPassword && showQR && (
                    <div className="qr-section">
                        <h3>Scan Password</h3>
                        <div className="qr-container">
                            <QRCodeSVG
                                value={selectedPassword}
                                size={200}
                                level="H"
                                includeMargin={true}
                                bgColor="#ffffff"
                                fgColor="#0f172a"
                            />
                        </div>
                        <p className="qr-tip">Scan with your phone instead of typing</p>
                    </div>
                )}

                {/* Settings */}
                <div className="settings">
                    <div className="setting-group">
                        <div className="length-header">
                            <label>Password Count</label>
                            <span className="length-value">{count}</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={count}
                            onChange={(e) => setCount(Number(e.target.value))}
                            className="slider"
                        />
                        <div className="range-labels">
                            <span>1</span>
                            <span>10</span>
                        </div>
                    </div>

                    <div className="setting-group">
                        <div className="length-header">
                            <label>Password Length</label>
                            <span className="length-value">{length}</span>
                        </div>
                        <input
                            type="range"
                            min="8"
                            max="128"
                            value={length}
                            onChange={(e) => setLength(Number(e.target.value))}
                            className="slider"
                        />
                        <div className="length-hints">
                            <span className={length < 12 ? 'weak' : length < 16 ? 'medium' : 'strong'}>
                                {length < 12 ? 'Weak' : length < 16 ? 'Medium' : 'Strong'}
                            </span>
                        </div>
                    </div>

                    <div className="divider"></div>

                    <div className="checkboxes">
                        <label className="checkbox-label" title="Include uppercase letters A-Z">
                            <input
                                type="checkbox"
                                checked={useUppercase}
                                onChange={(e) => setUseUppercase(e.target.checked)}
                                className="checkbox-input"
                            />
                            <span className="checkbox-custom"></span>
                            <span className="checkbox-text">Uppercase (A-Z)</span>
                        </label>
                        <label className="checkbox-label" title="Include lowercase letters a-z">
                            <input
                                type="checkbox"
                                checked={useLowercase}
                                onChange={(e) => setUseLowercase(e.target.checked)}
                                className="checkbox-input"
                            />
                            <span className="checkbox-custom"></span>
                            <span className="checkbox-text">Lowercase (a-z)</span>
                        </label>
                        <label className="checkbox-label" title="Include numbers 0-9">
                            <input
                                type="checkbox"
                                checked={useNumbers}
                                onChange={(e) => setUseNumbers(e.target.checked)}
                                className="checkbox-input"
                            />
                            <span className="checkbox-custom"></span>
                            <span className="checkbox-text">Numbers (0-9)</span>
                        </label>
                        <label className="checkbox-label" title="Include special symbols">
                            <input
                                type="checkbox"
                                checked={useSymbols}
                                onChange={(e) => setUseSymbols(e.target.checked)}
                                className="checkbox-input"
                            />
                            <span className="checkbox-custom"></span>
                            <span className="checkbox-text">Symbols (!@#$%^&*...)</span>
                        </label>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="button-group">
                    <button
                        onClick={generatePassword}
                        className={`generate-btn ${isGenerating ? 'generating' : ''}`}
                        disabled={isGenerating}
                    >
                        {isGenerating ? '⚡ Generating...' : '⚡ Generate Password'}
                    </button>
                </div>

                {/* Export Options */}
                {passwords.length > 0 && (
                    <div className="export-section">
                        <h3>Export Options</h3>
                        <div className="button-group">
                            <button onClick={exportAsText} className="export-btn txt-btn" title="Download as plain text file">
                                📄 Download .TXT
                            </button>
                            <button onClick={exportAsCSV} className="export-btn csv-btn" title="Download as CSV spreadsheet">
                                📊 Download .CSV
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
