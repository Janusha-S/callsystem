import React from 'react';
import { RouterProvider } from 'react-router-dom';
import router from './router';  // Import the routes setup from router.jsx
import './index.css';
import 'leaflet/dist/leaflet.css';







const App = () => {
  return <RouterProvider router={router} />;  // Render the RouterProvider with routes
};

export default App;
