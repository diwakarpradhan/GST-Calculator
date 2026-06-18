import { useState, useEffect } from 'react'
import { Calculator, History, Sun, Moon, Menu, X } from 'lucide-react'
import GSTCalculator from './components/GSTCalculator'
import HistoryPanel from './components/HistoryPanel'
import Footer from './components/Footer'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode')
      if (saved !== null) return JSON.parse(saved)
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return false
  })
  const [showHistory, setShowHistory] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [historyKey, setHistoryKey] = useState(0)

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleNewCalculation = () => {
    setHistoryKey(prev => prev + 1)
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
        : 'bg-gradient-to-br from-blue-50 via-white to-emerald-50'
    }`}>
      {/* Navigation */}
      <nav className={`sticky top-0 z-50 backdrop-blur-xl ${
        darkMode
          ? 'bg-gray-900/80 border-gray-700'
          : 'bg-white/80 border-gray-200'
      } border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl ${
                darkMode
                  ? 'bg-gradient-to-br from-primary-500 to-accent-500'
                  : 'bg-gradient-to-br from-primary-600 to-accent-600'
              }`}>
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={`font-display font-bold text-xl ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  GST Calculator
                </h1>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Professional Tax Calculator
                </p>
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  showHistory
                    ? darkMode
                      ? 'bg-primary-600 text-white'
                      : 'bg-primary-100 text-primary-700'
                    : darkMode
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <History className="w-4 h-4" />
                History
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-xl transition-all duration-300 ${
                  darkMode
                    ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-xl ${
                darkMode
                  ? 'bg-gray-800 text-gray-300'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className={`md:hidden pb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setShowHistory(!showHistory)
                    setMobileMenuOpen(false)
                  }}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium ${
                    showHistory
                      ? 'bg-primary-600 text-white'
                      : darkMode
                        ? 'bg-gray-800'
                        : 'bg-gray-100'
                  }`}
                >
                  <History className="w-4 h-4" />
                  History
                </button>
                <button
                  onClick={() => {
                    setDarkMode(!darkMode)
                    setMobileMenuOpen(false)
                  }}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium ${
                    darkMode ? 'bg-gray-800' : 'bg-gray-100'
                  }`}
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  {darkMode ? 'Light Mode' : 'Dark Mode'}
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Calculator Section */}
          <div className={`flex-1 ${showHistory ? 'lg:w-2/3' : 'w-full max-w-2xl mx-auto'}`}>
            {/* Hero Section */}
            <div className="text-center mb-8 animate-fade-in">
              <h2 className={`font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Calculate Your
                <span className="text-gradient"> GST</span>
              </h2>
              <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fast, accurate GST calculations with exclusive and inclusive options
              </p>
            </div>

            {/* Calculator Card */}
            <GSTCalculator
              darkMode={darkMode}
              onCalculate={handleNewCalculation}
            />

            {/* GST Rates Info */}
            <div className={`mt-8 p-6 rounded-2xl ${
              darkMode
                ? 'bg-gray-800/50 border-gray-700'
                : 'bg-white/50 border-gray-200'
            } border backdrop-blur-sm`}>
              <h3 className={`font-semibold text-lg mb-4 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                GST Rates in India
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[5, 12, 18, 28].map(rate => (
                  <div
                    key={rate}
                    className={`text-center p-4 rounded-xl ${
                      darkMode ? 'bg-gray-700/50' : 'bg-gray-100'
                    }`}
                  >
                    <div className={`text-2xl font-bold ${
                      darkMode ? 'text-primary-400' : 'text-primary-600'
                    }`}>
                      {rate}%
                    </div>
                    <div className={`text-sm ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {rate === 5 && 'Essential Items'}
                      {rate === 12 && 'Standard Rate'}
                      {rate === 18 && 'Most Goods'}
                      {rate === 28 && 'Luxury Items'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* History Panel */}
          {showHistory && (
            <div className="lg:w-1/3 animate-slide-up">
              <HistoryPanel
                darkMode={darkMode}
                onClose={() => setShowHistory(false)}
                key={historyKey}
              />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} />
    </div>
  )
}

export default App
