
import React, { useState, useEffect } from 'react';
import './HeroSlider.css';


const slides = [
    {
        title: 'ОПЕРАТИВНЫЙ ЦЕНТР ИНФОРМАЦИОННОЙ БЕЗОПАСНОСТИ',
        description: 'Поможем защитить вашу компанию от цифровых рисков.',
        buttonText: 'Получить консультацию',
        imageUrl: 'https://static.tildacdn.pro/tild6366-3163-4161-b764-336430663438/back_2.png'
    },
    {
        title: 'Признаны Лучшим коммерческим ОЦИБ-ом',
        description: 'Продемонстрировали высочайшие результаты в рамках киберучений 2024 года',
        buttonText: 'Посмотреть достижения',
        imageUrl: 'https://static.tildacdn.pro/tild3261-6236-4532-b563-633534383134/_2.png'
    }
];

const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

  
    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 5000); 
        return () => clearInterval(slideInterval);
    }, []);


    return (
        <div className="hero-slider">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`slide ${index === currentSlide ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${slide.imageUrl})` }}
                >
                    <div className="slide-filter"></div>
                    <div className="slide-content">
                        <h1 className="slide-title">{slide.title}</h1>
                        <p className="slide-description">{slide.description}</p>
                        <a href="#" className="slide-button">{slide.buttonText}</a>
                    </div>
                </div>
            ))}

            <button onClick={prevSlide} className="slider-arrow prev-arrow">‹</button>
            <button onClick={nextSlide} className="slider-arrow next-arrow">›</button>

            <div className="slider-dots">
                {slides.map((_, index) => (
                    <span 
                      key={index} 
                      className={`dot ${index === currentSlide ? 'active' : ''}`}
                      onClick={() => setCurrentSlide(index)}
                    ></span>
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;