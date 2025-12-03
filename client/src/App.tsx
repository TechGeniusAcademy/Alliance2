import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';

// Styles must be imported in correct order: variables first, then reset, then global
import './styles/variables.css';
import './styles/reset.css';
import './styles/global.css';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
