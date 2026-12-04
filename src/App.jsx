import { calculateEMI , formatCurrency } from './utils/calculateEMI'
import './App.css'
import EMICalculator from './components/EMICalculator';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const result = calculateEMI(50000 , 10 , 5);
  console.log(result);
  console.log(formatCurrency);
  
  return (
    <div>
      <Navbar/>
      <EMICalculator/>
      <Footer/>
    </div>
  )
}

export default App
