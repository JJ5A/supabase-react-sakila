import { ActorCrud } from './components/ActorCrud'
import './App.css'

function App() {
  console.log('App component rendering...')
  
  return (
    <div className="App">
      <h1 style={{ color: 'black', background: 'white', padding: '20px' }}>
        ¡Hola! Supabase Sakila está funcionando
      </h1>
      <p style={{ color: 'black', background: 'white', padding: '10px' }}>
        Si puedes ver esto, React está funcionando correctamente.
      </p>
      <div style={{ background: 'white', minHeight: '500px', padding: '20px' }}>
        <ActorCrud />
      </div>
    </div>
  )
}

export default App
