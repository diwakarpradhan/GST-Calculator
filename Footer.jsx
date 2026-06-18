import { ExternalLink } from 'lucide-react'

function Footer({ darkMode }) {
  return (
    <footer className={`mt-16 border-t ${
      darkMode
        ? 'bg-gray-900/80 border-gray-700'
        : 'bg-white/80 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Developer Info */}
          <div className="text-center md:text-left">
            <h3 className={`font-display font-bold text-lg mb-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Developed By
            </h3>
            <p className={`text-xl font-semibold ${
              darkMode ? 'text-primary-400' : 'text-primary-600'
            }`}>
              Diwakar Pradhan
            </p>
            <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              your-email@example.com
            </p>
          </div>

          {/* Branding */}
          <div className="text-center">
            <div className={`inline-flex items-center gap-3 mb-4`}>
              <div className={`p-2 rounded-xl ${
                darkMode
                  ? 'bg-gradient-to-br from-primary-500 to-accent-500'
                  : 'bg-gradient-to-br from-primary-600 to-accent-600'
              }`}>
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h4 className={`font-display font-bold text-xl ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  GST Calculator
                </h4>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Professional Tax Tool
                </p>
              </div>
            </div>
          </div>

          {/* Digital Heroes Button */}
          <div className="text-center md:text-right">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                darkMode
                  ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:from-primary-500 hover:to-accent-500'
                  : 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:from-primary-700 hover:to-accent-700'
              } shadow-lg hover:shadow-xl transform hover:-translate-y-0.5`}
            >
              Built for Digital Heroes
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className={`my-8 h-px ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />

        {/* Bottom Footer */}
        <div className={`flex flex-col sm:flex-row justify-between items-center gap-4 ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <p className="text-sm">
            © 2024 GST Calculator. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <span className={`px-3 py-1 rounded-full ${
              darkMode ? 'bg-gray-800' : 'bg-gray-100'
            }`}>
              Made with passion in India
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
