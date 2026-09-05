import type { Metadata } from 'next'
import SectionReveal from '@/components/SectionReveal'
import BMICalculator from '@/components/BMICalculator'
import Breadcrumbs from '@/components/Breadcrumbs'
import { BRAND } from '@/lib/brand'

export const metadata: Metadata = { title: `BMI Calculator - ${BRAND.name}` }

export default function BMICalculatorPage() {
  return (
    <>
      <div style={{ paddingTop: '114px', background: 'var(--secondary)', padding: '6rem 5% 3rem' }}>
        <SectionReveal style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.25rem' }}><Breadcrumbs items={[{ label: 'BMI Calculator' }]} /></div>
          <span className="section-tag">Health Tools</span>
          <h1 className="display-heading" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'white' }}>BMI Calculator</h1>
        </SectionReveal>
      </div>
      <BMICalculator />
    </>
  )
}
