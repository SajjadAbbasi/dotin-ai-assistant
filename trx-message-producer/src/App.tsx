import { MappingForm } from './components/MappingForm'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <p className="eyebrow">Transaction client</p>
        <h1>Trx Message Producer</h1>
        <p className="subtitle">
          Enter values for each mapped key. Toggle array mode when a field should send multiple
          strings. Data type choices are remembered for your next visit.
        </p>
      </header>

      <main>
        <MappingForm />
      </main>
    </div>
  )
}

export default App
