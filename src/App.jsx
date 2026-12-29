import Logo from './components/Logo.jsx';
import EmiCalculator from './components/EmiCalculator.jsx';

function App() {
  return (
    <>
      <header className="header">
        <Logo />
      </header>

      <main className="page">
        <EmiCalculator />
      </main>
    </>
  );
}

export default App;
