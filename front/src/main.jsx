
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.jsx';
import HomePage from './pages/HomePage/HomePage.jsx';
import AboutPage from './pages/AboutPage/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage/ServicesPage.jsx';
import NewsPage from './pages/NewsPage/NewsPage.jsx';
import Article from './pages/NewsPage/Article.jsx'; 
import ContactsPage from './pages/ContactsPage/ContactsPage.jsx';
import './index.css';

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { path: "/", element: <HomePage /> },
            { path: "about_us", element: <AboutPage /> },
            { path: "services", element: <ServicesPage /> },
            { path: "news", element: <NewsPage /> },
            { path: "news/:newsId", element: <Article /> }, 
            { path: "contacts", element: <ContactsPage /> },
        ]
    }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)