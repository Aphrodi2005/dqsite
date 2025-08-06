// frontend/src/pages/NewsPage/Article.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Article.css';

const Article = () => {
    const { newsId } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                // Загружаем все новости и находим нужную по ID
                const response = await fetch('http://localhost:3001/api/news');
                const allNews = await response.json();
                const currentArticle = allNews.find(item => item.id === newsId);
                setArticle(currentArticle);
            } catch (error) {
                console.error("Ошибка при загрузке статьи:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchArticle();
    }, [newsId]);

    if (loading) {
        return <div className="container article-page"><h1>Загрузка...</h1></div>;
    }

    if (!article) {
        return (
            <div className="container article-page">
                <h1>Новость не найдена</h1>
                <Link to="/news">Вернуться к списку новостей</Link>
            </div>
        );
    }

    return (
        <div className="container article-page">
            <p className="article-date">{article.date}</p>
            <h1 className="article-title">{article.title}</h1>
            <img src={article.imageUrl} alt={article.title} className="article-image" />
            <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }}></div>
            <Link to="/news" className="back-to-news-link">← Все новости</Link>
        </div>
    );
};

export default Article;