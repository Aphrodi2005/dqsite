
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {

    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-copyright">
                    © 2024 DIGITAL QALQAN
                </div>
                <nav className="footer-nav">
                    <ul>
                        <li><Link to="/">Главная</Link></li>
                        <li><Link to="/about_us">О компании</Link></li>
                        <li><Link to="/services">Услуги</Link></li>
                        <li><Link to="/news">Новости</Link></li>
                        <li><Link to="/contacts">Контакты</Link></li>
                    </ul>
                </nav>
                <div className="footer-scroll-top">
           
                    <div onClick={handleScrollToTop} className="scroll-top-button">
                        Вернуться наверх
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;