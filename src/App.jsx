import BookTrip from './components/BookTrip';
import Destinations from './components/Destinations';
import Hero from './components/Hero';
import Services from './components/Services';

function App() {
  return (
    <div className="min-h-screen bg-white font-googleSans">
      <Hero />
      <Services />
      <Destinations />
      <BookTrip />
    </div>
  );
};

export default App ;