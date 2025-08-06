
import React, { useState } from 'react';
import ContactSection from '../../components/ContactSection/ContactSection.jsx';
import MapSection from '../../components/MapSection/MapSection.jsx';
import './AboutPage.css';

const AboutHero = () => (
    <section className="about-hero">
        <div className="container about-hero-container">
            <div className="about-hero-left">
                <h1 className="about-hero-title">О Компании</h1>
                <div className="about-hero-divider"></div>
                <p className="about-hero-text">
                    Мы являемся бизнес-партнером ведущих мировых производителей программного обеспечения и оборудования в области информационной безопасности...
                </p>
                <a href="#contact" className="about-hero-button">Узнать подробнее</a>
            </div>
            <div className="about-hero-right">
                <img src="https://static.tildacdn.pro/tild6662-6163-4638-b864-613530306537/885ed0e510ed549502d1.png" alt="About Us Illustration" />
            </div>
        </div>
    </section>
);


const WhyUsSection = () => {
    const whyUsData = [
        {
            title: 'Лицензия ОЦИБ',
            description: 'Лицензия ОЦИБ не просто ваша защита, а залог надежности и доверия клиентов. Наше лицензирование гарантирует, что деятельность соответствует стандартам безопасности.'
        },
        {
            title: 'Многолетний Опыт',
            description: 'С годами наша команда наработала безценный опыт в области информационной безопасности. Наш многолетний опыт обеспечивает вашу безопасность. Наш приоритет, это ваша безопасность.'
        },
        {
            title: 'Специалисты',
            description: <>Наши специалисты – это ваша линия защиты, обладающая сертификациями <strong>C|EH, C|SA, C|TIA, E|CIH, C|HFI, C|ND и C|CISO</strong>. Что свидетельствуют о глубоких знаниях и навыках, гарантируя, что ваша информационная среда находится под надежной защитой.</>
        },
        {
            title: 'Сертификаты',
            description: <>Наше партнерство с технологическими гигантами, включая <strong>IBM, Checkpoint, Microsoft и Cisco</strong>, подтверждено сертификатами, которые являются знаком качества и надежности наших решений.</>
        }
    ];
    return (
        <section className="why-us-section">
            <div className="container">
                <h2 className="section-title">Почему Digital Qalqan?</h2>
                <div className="why-us-list">
                    {whyUsData.map((item, index) => (
                        <div className="why-us-item" key={index}>
                            <div className="why-us-number-wrapper">
                                <div className="why-us-circle">{index + 1}</div>
                                <div className="why-us-line"></div>
                            </div>
                            <div className="why-us-text-wrapper">
                                <h3 className="why-us-item-title">{item.title}</h3>
                                <p className="why-us-item-description">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CertificationsSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const allLogos = [
        'https://static.tildacdn.pro/tild3638-6435-4335-a232-376632663334/GREM.png',
        'https://static.tildacdn.pro/tild6231-3736-4032-a564-393636396263/image_2_3.png',
        'https://static.tildacdn.pro/tild3563-6232-4439-b463-363135636161/fgfdgfdggf.png',
        'https://static.tildacdn.pro/tild6634-6633-4366-b962-306539346233/image_3-removebg-pre.png',
        'https://static.tildacdn.pro/tild3463-6231-4064-b337-646533616338/iso-31000-risk-manag.png',
        'https://static.tildacdn.pro/tild6434-6135-4766-a633-363165366532/IC_CIR_ISO_ISO27035.png',
        'https://static.tildacdn.pro/tild3964-3363-4431-b833-623835313830/CTIA.png',
        'https://static.tildacdn.pro/tild3832-6566-4263-a132-316266333130/image_4-removebg-pre.png',
        'https://static.tildacdn.pro/tild6461-6632-4831-a466-363538636639/ECIH-Logo-certificat.png',
        'https://static.tildacdn.pro/tild3065-3764-4433-b837-363239323666/CHFI-Copy_1200x1200.png',
        'https://static.tildacdn.pro/tild6638-6434-4831-b563-323737336366/1569396830393.png',
        'https://static.tildacdn.pro/tild3133-6633-4362-b134-316231383330/___.png'
    ];
    

    const slidesData = [];
    for (let i = 0; i < allLogos.length; i += 6) {
        slidesData.push(allLogos.slice(i, i + 6));
    }

    const nextSlide = () => setCurrentSlide(prev => (prev === slidesData.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrentSlide(prev => (prev === 0 ? slidesData.length - 1 : prev - 1));

    return (
        <section className="cert-section">
            <h2 className="section-title">Сертификация</h2>
            <div className="cert-slider-container">
                <button onClick={prevSlide} className="cert-page-arrow prev">‹</button>
                <div className="cert-slider-wrapper">
                    {slidesData.map((slideLogos, slideIndex) => (
                        <div className={`cert-slide ${slideIndex === currentSlide ? 'active' : ''}`} key={slideIndex}>
                            <div className="cert-grid">
                                {slideLogos.map((logo, logoIndex) => (
                                    <div className="cert-logo" key={logoIndex}>
                                        <img src={logo} alt={`Cert ${logoIndex + 1}`} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <button onClick={nextSlide} className="cert-page-arrow next">›</button>
            </div>
            <div className="cert-slider-dots">
                {slidesData.map((_, index) => (
                    <span
                        key={index}
                        className={`cert-dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                    ></span>
                ))}
            </div>
        </section>
    );
};
const PartnersSection = () => {

    const logos = [
        'https://static.tildacdn.pro/tild6261-3239-4064-b162-623637633435/image-6.png', // Avanpost
        'https://static.tildacdn.pro/tild6461-3137-4137-b931-366231653336/image-7.png', // Kaspersky
        'https://static.tildacdn.pro/tild6436-6332-4137-a561-373166303038/image-8.png', // Check Point
        'https://static.tildacdn.pro/tild3765-6330-4430-a361-303939306266/svg.png',     // IBM
        'https://static.tildacdn.pro/tild3338-6162-4839-b435-663835646632/svg-1.png', // Positive Technologies
        'https://static.tildacdn.pro/tild3039-3961-4331-b536-313432646530/svg-2.png', // Microsoft
        'https://static.tildacdn.pro/tild3231-3863-4539-b239-666132663535/cisco.jpeg',  // Cisco
        'https://static.tildacdn.pro/tild3162-3432-4035-b865-353732666631/R.png',     // Fortinet
        'https://static.tildacdn.pro/tild6234-3534-4938-a139-373065356362/OIP.jpeg',    // HP
        'https://static.tildacdn.pro/tild6331-6532-4563-b638-383239623037/R_1.png',   // Palo Alto
        'https://static.tildacdn.pro/tild6366-6639-4363-b137-303933336465/OIP_1.jpeg',  // Red Hat
        'https://static.tildacdn.pro/tild6365-6139-4437-b635-343536313334/Trend-Micro-Logo.png' // Trend Micro
    ];

    return (
        <section className="partners-section">
            <div className="container">
                <h2 className="section-title">Поставщики решений и сервисов</h2>
                <div className="partners-grid">
                    {logos.map((logo, index) => (
                        <div className="partner-item" key={index}>
                            <img src={logo} alt={`Partner ${index + 1}`} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const AboutPage = () => {
    return (
        <>
            <AboutHero />
            <WhyUsSection />
            <CertificationsSection />
            <PartnersSection />
            <ContactSection />
            <MapSection />
        </>
    );
};

export default AboutPage;