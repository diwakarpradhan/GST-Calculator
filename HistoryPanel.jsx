import { useState, useEffect } from 'react'
import { History, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { supabase } from '../lib/supabase'

function HistoryPanel({ darkMode, onClose }) {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    if (!supabase.supabaseUrl) {
      setHistory([])
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from('gst_calculations')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20)

      if (!error) {
        setHistory(data || [])
      }
    } catch (err) {
      console.log('History fetch skipped:', err.message)
    }
    setLoading(false)
  }

  const clearHistory = async () => {
    if (!supabase.supabaseUrl || history.length === 0) return

    try {
      const ids = history.map(h => h.id)
      await supabase.from('gst_calculations').delete().in('id', ids)
      setHistory([])
    } catch (err) {
      console.log('Clear history failed:', err.message)
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(value)
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="card p-5 sticky top-24 animate-slide-up">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <History className={`w-5 h-5 ${darkMode ? 'text-primary-400' : 'text-primary-600'}`} />
          <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Recent Calculations
          </h3>
        </div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className={`p-2 rounded-lg transition-colors ${
              darkMode
                ? 'text-gray-400 hover:text-red-400 hover:bg-gray-700'
                : 'text-gray-500 hover:text-red-500 hover:bg-gray-100'
            }`}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-24 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`} />
          ))}
        </div>
      ) : history.length === 0 ? (
        <div className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          <History className={`w-12 h-12 mx-auto mb-3 opacity-40`} />
          <p className="font-medium">No calculations yet</p>
          <p className="text-sm mt-1 opacity-75">Your history will appear here</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto pr-2">
          {history.map(item => (
            <div
              key={item.id}
              className={`rounded-xl overflow-hidden transition-all duration-300 ${
                darkMode
                  ? 'bg-gray-700/50 hover:bg-gray-700'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <button
                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                className="w-full p-4 flex items-center justify-between"
              >
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      item.calculation_type === 'exclusive'
                        ? darkMode
                          ? 'bg-primary-900/50 text-primary-300'
                          : 'bg-primary-100 text-primary-700'
                        : darkMode
                          ? 'bg-accent-900/50 text-accent-300'
                          : 'bg-accent-100 text-accent-700'
                    }`}>
                      {item.calculation_type === 'exclusive' ? 'Add GST' : 'Remove GST'}
                    </span>
                    <span className={`text-sm font-bold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {item.gst_rate}% GST
                    </span>
                  </div>
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {formatCurrency(item.final_amount)} total
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {formatDate(item.created_at)}
                  </span>
                  {expandedId === item.id ? (
                    <ChevronUp className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  ) : (
                    <ChevronDown className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  )}
                </div>
              </button>

              {expandedId === item.id && (
                <div className={`px-4 pb-4 pt-0`}>
                  <div className={`grid grid-cols-3 gap-3 text-center p-3 rounded-lg ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}>
                    <div>
                      <p className="text-xs opacity-60">Original</p>
                      <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {formatCurrency(item.original_amount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs opacity-60">GST</p>
                      <p className={`text-sm font-semibold ${
                        darkMode ? 'text-primary-400' : 'text-primary-600'
                      }`}>
                        {formatCurrency(item.gst_amount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs opacity-60">Total</p>
                      <p className={`text-sm font-semibold ${
                        darkMode ? 'text-accent-400' : 'text-accent-600'
                      }`}>
                        {formatCurrency(item.final_amount)}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default HistoryPanel
