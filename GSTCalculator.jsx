import { useState } from 'react'
import { Calculator, Copy, Check, RefreshCw, ArrowRightLeft } from 'lucide-react'
import { supabase } from '../lib/supabase'

const GST_RATES = [5, 12, 18, 28]

function GSTCalculator({ darkMode, onCalculate }) {
  const [calculationType, setCalculationType] = useState('exclusive')
  const [amount, setAmount] = useState('')
  const [gstRate, setGstRate] = useState(18)
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(false)

  const calculateGST = async () => {
    const numAmount = parseFloat(amount)
    if (isNaN(numAmount) || numAmount <= 0) return

    setLoading(true)
    let originalAmount, gstAmount, finalAmount, cgst, sgst

    if (calculationType === 'exclusive') {
      originalAmount = numAmount
      gstAmount = (numAmount * gstRate) / 100
      finalAmount = numAmount + gstAmount
    } else {
      finalAmount = numAmount
      originalAmount = (numAmount * 100) / (100 + gstRate)
      gstAmount = numAmount - originalAmount
    }

    cgst = gstAmount / 2
    sgst = gstAmount / 2

    const calculationResult = {
      type: calculationType,
      originalAmount: originalAmount.toFixed(2),
      gstAmount: gstAmount.toFixed(2),
      finalAmount: finalAmount.toFixed(2),
      cgst: cgst.toFixed(2),
      sgst: sgst.toFixed(2),
      gstRate,
      timestamp: new Date().toISOString()
    }

    setResult(calculationResult)

    if (supabase.supabaseUrl) {
      try {
        await supabase.from('gst_calculations').insert([{
          calculation_type: calculationType,
          original_amount: originalAmount,
          gst_amount: gstAmount,
          final_amount: finalAmount,
          gst_rate: gstRate,
          cgst: cgst,
          sgst: sgst
        }])
        onCalculate()
      } catch (error) {
        console.log('History save skipped:', error.message)
      }
    }

    setLoading(false)
  }

  const copyResult = async () => {
    if (!result) return

    const text = `GST Calculation Result
=======================
Type: ${result.type === 'exclusive' ? 'GST Exclusive' : 'GST Inclusive'}
GST Rate: ${result.gstRate}%

Original Amount: ₹${result.originalAmount}
GST Amount: ₹${result.gstAmount}
Final Amount: ₹${result.finalAmount}

CGST (9%): ₹${result.cgst}
SGST (9%): ₹${result.sgst}

Calculated on: ${new Date().toLocaleString()}`

    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const reset = () => {
    setAmount('')
    setResult(null)
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(value)
  }

  return (
    <div className="card p-6 sm:p-8 animate-slide-up">
      {/* Calculation Type Toggle */}
      <div className="mb-6">
        <label className={`block text-sm font-medium mb-3 ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Calculation Type
        </label>
        <div className={`grid grid-cols-2 rounded-xl p-1 ${
          darkMode ? 'bg-gray-700' : 'bg-gray-100'
        }`}>
          <button
            onClick={() => setCalculationType('exclusive')}
            className={`py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              calculationType === 'exclusive'
                ? 'bg-primary-600 text-white shadow-lg'
                : darkMode
                  ? 'text-gray-400 hover:text-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4" />
            Add GST
          </button>
          <button
            onClick={() => setCalculationType('inclusive')}
            className={`py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              calculationType === 'inclusive'
                ? 'bg-accent-600 text-white shadow-lg'
                : darkMode
                  ? 'text-gray-400 hover:text-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4 rotate-180" />
            Remove GST
          </button>
        </div>
        <p className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {calculationType === 'exclusive'
            ? 'Calculate GST on the base amount'
            : 'Extract GST from the total amount'}
        </p>
      </div>

      {/* Amount Input */}
      <div className="mb-6">
        <label className={`block text-sm font-medium mb-2 ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          {calculationType === 'exclusive' ? 'Original Amount (Excluding GST)' : 'Total Amount (Including GST)'}
        </label>
        <div className="relative">
          <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            ₹
          </span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="input-field pl-10 text-lg font-semibold"
          />
        </div>
      </div>

      {/* GST Rate Selection */}
      <div className="mb-6">
        <label className={`block text-sm font-medium mb-3 ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          GST Rate
        </label>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {GST_RATES.map(rate => (
            <button
              key={rate}
              onClick={() => setGstRate(rate)}
              className={`py-3 sm:py-4 rounded-xl font-bold transition-all duration-300 ${
                gstRate === rate
                  ? 'bg-primary-600 text-white shadow-lg scale-105'
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {rate}%
            </button>
          ))}
        </div>
      </div>

      {/* Calculate Button */}
      <div className="flex gap-3">
        <button
          onClick={calculateGST}
          disabled={!amount || parseFloat(amount) <= 0}
          className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
            !amount || parseFloat(amount) <= 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-primary text-white hover:shadow-xl hover:-translate-y-0.5'
          }`}
        >
          {loading ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : (
            <Calculator className="w-5 h-5" />
          )}
          Calculate GST
        </button>
        {result && (
          <button
            onClick={reset}
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
              darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Reset
          </button>
        )}
      </div>

      {/* Results */}
      {result && (
        <div className={`mt-8 p-6 rounded-2xl ${
          darkMode
            ? 'bg-gradient-to-br from-primary-900/50 to-accent-900/50 border border-primary-700/50'
            : 'bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200'
        }`}>
          <div className="flex justify-between items-start mb-6">
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Calculation Result
            </h3>
            <button
              onClick={copyResult}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                copied
                  ? 'bg-accent-600 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <div className="space-y-4">
            {/* Main Amounts */}
            <div className={`p-4 rounded-xl ${
              darkMode ? 'bg-gray-800/50' : 'bg-white/70'
            }`}>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {result.type === 'exclusive' ? 'Original' : 'Base Amount'}
                  </p>
                  <p className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatCurrency(result.originalAmount)}
                  </p>
                </div>
                <div>
                  <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    GST ({result.gstRate}%)
                  </p>
                  <p className={`text-lg sm:text-xl font-bold ${
                    darkMode ? 'text-primary-400' : 'text-primary-600'
                  }`}>
                    {formatCurrency(result.gstAmount)}
                  </p>
                </div>
                <div>
                  <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {result.type === 'exclusive' ? 'Total' : 'Final Amount'}
                  </p>
                  <p className={`text-lg sm:text-xl font-bold ${
                    darkMode ? 'text-accent-400' : 'text-accent-600'
                  }`}>
                    {formatCurrency(result.finalAmount)}
                  </p>
                </div>
              </div>
            </div>

            {/* CGST/SGST Breakdown */}
            <div className={`p-4 rounded-xl ${
              darkMode ? 'bg-gray-800/50' : 'bg-white/70'
            }`}>
              <p className={`text-sm font-medium mb-3 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                CGST & SGST Breakdown
              </p>
              <div className="flex justify-around">
                <div className="text-center">
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    CGST ({result.gstRate / 2}%)
                  </p>
                  <p className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatCurrency(result.cgst)}
                  </p>
                </div>
                <div className="w-px h-10 bg-gray-300 dark:bg-gray-600" />
                <div className="text-center">
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    SGST ({result.gstRate / 2}%)
                  </p>
                  <p className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatCurrency(result.sgst)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GSTCalculator
