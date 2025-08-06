// frontend/src/pages/NewsPage/NewsPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NewsPage.css';

const NewsPage = () => {
    const [news, setNews] = useState([]); // Состояние для хранения новостей

    useEffect(() => {
        // Запрашиваем новости с бэкенда при загрузке страницы
        const fetchNews = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/news');
                const data = await response.json();
                setNews(data);
            } catch (error) {
                console.error("Ошибка при загрузке новостей:", error);
            }
        };

        fetchNews();
    }, []); // Пустой массив означает, что эффект выполнится один раз

    return (
        <div className="container news-page">
            <h1 className="news-page-title">Последние новости</h1>
            <div className="news-list">
                {news.map((item) => (
                    <Link to={`/news/${item.id}`} className="news-card" key={item.id}>
                        <div className="news-card-image">
                            <img src={item.imageUrl} alt={item.title} />
                        </div>
                        <div className="news-card-content">
                            <p className="news-card-date">{item.date}</p>
                            <h3 className="news-card-title">{item.title}</h3>
                            {item.description && <p className="news-card-description">{item.description}</p>}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default NewsPage;