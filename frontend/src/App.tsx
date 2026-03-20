import Heading from './components/Heading';
import BowlersTable from './components/BowlersTable';

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5143';

export default function App() {
  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: '1rem' }}>
      <Heading />
      <BowlersTable apiBase={API_BASE} />
    </main>
  );
}
