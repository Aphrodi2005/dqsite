
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../../components/ContactSection/ContactSection.jsx';
import MapSection from '../../components/MapSection/MapSection.jsx';
import './HomePage.css'; 


const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = [
        {
            title: 'ОПЕРАТИВНЫЙ ЦЕНТР ИНФОРМАЦИОННОЙ БЕЗОПАСНОСТИ',
            description: 'Поможем защитить вашу компанию от цифровых рисков.',
            imageUrl: 'https://static.tildacdn.pro/tild6366-3163-4161-b764-336430663438/back_2.png',
            buttonText: 'Получить консультацию',
            buttonLink: '#contact' 
        },
        {
            title: 'Признаны Лучшим коммерческим ОЦИБ-ом',
            description: 'Продемонстрировали высочайшие результаты, защитив инфраструктуру Министерства образования и успешно реализовав атаки в рамках киберучений 2024 года.',
            imageUrl: 'https://static.tildacdn.pro/tild3261-6236-4532-b563-633534383134/_2.png',
            linkText: 'Ссылка на Новость Bluescreen:',
            linkUrl: 'https://bluescreen.kz/kvoiki-iest-komu-zashchishchat-iest-nad-chiem-porabotat/',
            buttonText: 'Посмотреть достижения',
            buttonLink: '/news/txeha8ikn1-pobediteli-kiberuchenii-nktsib-2024'
        }
    ];

    const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 5000);
        return () => clearInterval(slideInterval);
    }, []);

    return (
        <div className="hero-slider">
            {slides.map((slide, index) => (
                <div key={index} className={`slide ${index === currentSlide ? 'active' : ''}`} style={{ backgroundImage: `url(${slide.imageUrl})` }}>
                    <div className="slide-filter"></div>
                    <div className="slide-content">
                        <h1 className="slide-title">{slide.title}</h1>
                        <p className="slide-description">
                            {slide.description}
                            {slide.linkUrl && (
                                <span className="slide-inline-link-wrapper">
                                    {slide.linkText}{' '}
                                    <a href={slide.linkUrl} target="_blank" rel="noopener noreferrer" className="slide-inline-link">{slide.linkUrl}</a>
                                </span>
                            )}
                        </p>
                        <a href={slide.buttonLink} className="slide-button">{slide.buttonText}</a>
                    </div>
                </div>
            ))}
            <button onClick={prevSlide} className="slider-arrow prev-arrow">‹</button>
            <button onClick={nextSlide} className="slider-arrow next-arrow">›</button>
            <div className="slider-dots">
                {slides.map((_, index) => (
                    <span key={index} className={`dot ${index === currentSlide ? 'active' : ''}`} onClick={() => setCurrentSlide(index)}></span>
                ))}
            </div>
        </div>
    );
};


const ServicesSection = () => {
    const servicesData = [
        { icon: 'https://static.tildacdn.pro/tild3438-6539-4830-b034-626134653534/5c56a554-5dbd-4756-9.png', title: 'Управление инцидентами' },
        { icon: 'https://static.tildacdn.pro/tild3535-3730-4130-b838-613330363638/bfa78a83-b721-4bc0-8.png', title: 'Управление уязвимостями' },
        { icon: 'https://static.tildacdn.pro/tild3637-3637-4362-b839-383431643463/d00d3b75-0d0d-4f15-9.png', title: 'Threat Intelligence' },
        { icon: 'https://static.tildacdn.pro/tild6532-6164-4339-b934-336639333461/46d35e7d-fb59-4acb-a.png', title: 'Защита веб-приложений' },
        { icon: 'https://static.tildacdn.pro/tild3136-3836-4262-a463-303636333166/d635b124-1aef-43c8-b.png', title: 'Повышение осведомленности' },
        { icon: 'https://static.tildacdn.pro/tild6530-3536-4666-b539-343432623764/65585232-b6cf-4cb9-8.png', title: 'Тестирования на проникновение' },
        { icon: 'https://static.tildacdn.pro/tild3530-6232-4765-b135-343832643836/6e6ac411-ef33-44d4-9.png', title: 'Аудит исходного кода' },
        { icon: 'https://static.tildacdn.pro/tild3939-6164-4033-b439-633833616433/80c7ba2a-b7b7-4f06-8.png', title: 'Внедрение DLP' },
    ];

    const ServiceCard = ({ icon, title }) => (
        <div className="service-card">
            <img src={icon} alt={title} className="service-icon" />
            <h3 className="service-card-title">{title}</h3>
           
            <Link to="/services" className="service-button">Подробнее</Link>
        </div>
    );

    return (
        <section className="services-section">
            <div className="container">
                <h2 className="services-title">Список оказываемых услуг</h2>
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <ServiceCard key={index} icon={service.icon} title={service.title} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const HomePage = () => {
    return (
        <>
            <HeroSlider />
            <ServicesSection />
            <ContactSection />
            <MapSection />
        </>
    );
};

export default HomePage;