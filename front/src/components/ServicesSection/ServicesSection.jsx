
import React from 'react';
import './ServicesSection.css';

const servicesData = [
    { 
        icon: 'https://static.tildacdn.pro/tild3438-6539-4830-b034-626134653534/5c56a554-5dbd-4756-9.png',
        title: 'Управление инцидентами'
    },
    { 
        icon: 'https://static.tildacdn.pro/tild3535-3730-4130-b838-613330363638/bfa78a83-b721-4bc0-8.png',
        title: 'Управление уязвимостями'
    },
    { 
        icon: 'https://static.tildacdn.pro/tild3637-3637-4362-b839-383431643463/d00d3b75-0d0d-4f15-9.png',
        title: 'Threat Intelligence'
    },
    { 
        icon: 'https://static.tildacdn.pro/tild6532-6164-4339-b934-336639333461/46d35e7d-fb59-4acb-a.png',
        title: 'Защита веб-приложений'
    },
    { 
        icon: 'https://static.tildacdn.pro/tild3136-3836-4262-a463-303636333166/d635b124-1aef-43c8-b.png',
        title: 'Повышение осведомленности'
    },
    { 
        icon: 'https://static.tildacdn.pro/tild6530-3536-4666-b539-343432623764/65585232-b6cf-4cb9-8.png',
        title: 'Тестирования на проникновение'
    },
    { 
        icon: 'https://static.tildacdn.pro/tild3530-6232-4765-b135-343832643836/6e6ac411-ef33-44d4-9.png',
        title: 'Аудит исходного кода'
    },
    { 
        icon: 'https://static.tildacdn.pro/tild3939-6164-4033-b439-633833616433/80c7ba2a-b7b7-4f06-8.png',
        title: 'Внедрение DLP'
    },
];

const ServiceCard = ({ icon, title }) => (
    <div className="service-card">
        <img src={icon} alt={title} className="service-icon" />
        <h3 className="service-card-title">{title}</h3>
        <a href="/services" className="service-button">Подробнее</a>
    </div>
);

const ServicesSection = () => {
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

export default ServicesSection;