'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calculator } from 'lucide-react'

type Result = { bmi: number; category: string; color: string }

function calculateBMI(heightCm: number, weightKg: number): Result {
  const heightM = heightCm / 100
  const bmi = weightKg / (heightM * heightM)
  let category = 'Normal weight'
  let color = 'var(--accent)'
  if (bmi < 18.5) { category = 'Underweight'; color = '#3498db' }
  else if (bmi >= 25 && bmi < 30) { category = 'Overweight'; color = '#f39c12' }
  else if (bmi >= 30) { category = 'Obese'; color = 'var(--primary)' }
  return { bmi: Math.round(bmi * 10) / 10, category, color }
}

export default function BMICalculator() {
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('female')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [result, setResult] = useState<Result | null>(null)

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    const h = parseFloat(height)
    const w = parseFloat(weight)
    if (h > 0 && w > 0) setResult(calculateBMI(h, w))
  }

  return (
    <section style={{ padding: '6rem 5%', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: 8, padding: '2.5rem', boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <Calculator size={30} color="var(--primary)" style={{ margin: '0 auto 0.75rem', display: 'block' }} />
            <h2 className="display-heading" style={{ fontSize: '1.8rem', color: 'var(--text)' }}>BMI Calculator</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '0.4rem' }}>Get a quick estimate of your Body Mass Index</p>
          </div>
          <form onSubmit={handleCalculate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <input required type="number" min="1" className="form-input" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
            <select className="form-input" value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
            <input required type="number" min="1" className="form-input" placeholder="Height (cm)" value={height} onChange={(e) => setHeight(e.target.value)} />
            <input required type="number" min="1" className="form-input" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} />
            <button type="submit" className="cta-btn" style={{ gridColumn: '1 / -1', border: 'none' }}>Calculate BMI</button>
          </form>

          <AnimatePresence>
            {result && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', padding: '1.75rem', background: 'var(--surface)', borderRadius: 8 }}>
                <p className="display-heading" style={{ fontSize: '2.5rem', color: result.color }}>{result.bmi}</p>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{result.category}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <p style={{ color: '#94a3b8', fontSize: '0.72rem', textAlign: 'center', marginTop: '1.5rem', lineHeight: 1.6 }}>
            This calculator is for general informational purposes only and does not constitute medical advice. Consult a healthcare professional for personalized guidance.
          </p>
        </div>
      </div>
    </section>
  )
}
