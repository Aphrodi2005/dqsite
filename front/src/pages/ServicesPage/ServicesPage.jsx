
import React, { useState } from 'react';
import ContactSection from '../../components/ContactSection/ContactSection.jsx';
import MapSection from '../../components/MapSection/MapSection.jsx';
import './ServicesPage.css';


const ServicesGrid = () => {
    const servicesData = [
        { icon: 'https://static.tildacdn.pro/tild3633-6633-4436-a334-316638646136/4b0a02a7-4d70-4af0-b.png', title: 'Управление инцидентами', description: 'Сбор коррелированных событий ИБ, распознавание инцидентов, реагирование на них' },
        { icon: 'https://static.tildacdn.pro/tild3530-3964-4066-b362-613161383965/b8cdaec3-3c75-40dc-a.png', title: 'Управление уязвимостями', description: 'Периодичное сканирование на уязвимости информационных активов, разработка рекомендаций' },
        { icon: 'https://static.tildacdn.pro/tild3430-6461-4233-b234-323237626565/44fde428-207b-4032-a.png', title: 'Threat Intelligence', description: 'Сбор и отправка информации об актуальных угрозах, настройка дополнительных правил реагирования' },
        { icon: 'https://static.tildacdn.pro/tild6363-3163-4964-b134-313338666466/a8fbb217-a14f-4b1a-8.png', title: 'Защита веб-приложений', description: 'Защита веб-приложений с помощью WAF от целенаправленных атак' },
        { icon: 'https://static.tildacdn.pro/tild3934-3038-4664-b939-663262323266/119af1e4-d26f-4cc5-9.png', title: 'Повышение осведомленности', description: 'Проведение курсов для повышения осведомленности об основных угрозах ИБ' },
        { icon: 'https://static.tildacdn.pro/tild3830-3465-4736-a665-383936666161/ab63e8d1-028a-46d9-8.png', title: 'Тестирования на проникновение', description: '3 линия мониторинга проводит тестирование на проникновение информационных активов Заказчика по согласованию' },
        { icon: 'https://static.tildacdn.pro/tild6464-3861-4637-a337-376234383065/bfe6b9b4-b0e8-4444-a.png', title: 'Аудит исходного кода', description: 'Сканирование на уязвимости исходного кода, ручной разбор ошибок и уязвимостей' },
        { icon: 'https://static.tildacdn.pro/tild6132-6334-4533-b830-643232303337/168a01a6-0193-4222-b.png', title: 'Внедрение DLP', description: 'Внедрение системы предотвращения утечки конфиденциальных данных' },
    ];

    return (
        <div className="services-page-grid-section">
            <h1 className="services-page-title">Список оказываемых услуг</h1>
            <div className="services-page-grid">
                {servicesData.map((service, index) => (
                    <div className="service-page-card" key={index}>
                        <div className="service-page-card-icon-wrapper">
                            <div className="service-page-card-icon-bg"></div>
                            <img src={service.icon} alt="" className="service-page-card-icon" />
                        </div>
                        <h3 className="service-page-card-title">{service.title}</h3>
                        <p className="service-page-card-description">{service.description}</p>
                        <a href="#contact" className="service-page-card-button">Консультация</a>
                    </div>
                ))}
            </div>
        </div>
    );
};

const KvoikiAccordion = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const accordionData = [
        {
            title: '1) Влияние объекта информационно-коммуникационной инфраструктуры',
            content: 'На непрерывную эксплуатацию особо важных государственных объектов,при нарушении функционирования которого будет остановлена деятельность особо важных государственных объектов.'
        },
        {
            title: '2) Влияние объекта информационно-коммуникационной инфраструктуры',
            content: 'На непрерывную и безопасную эксплуатацию стратегических объектов, при нарушении функционирования которого будет остановлена деятельность стратегических объектов либо возникает угроза чрезвычайнойситуации техногенного характера.'
        },
        {
            title: '3) Влияние объекта информационно-коммуникационной инфраструктуры',
            content: 'На непрерывную и безопасную эксплуатацию объектов отраслей экономики, имеющих стратегическое значение, при нарушении функционирования которого будет остановлена деятельность объектов отраслей экономики, имеющих стратегическое значение, либо возникает угроза чрезвычайной ситуации техногенного характера.'
        },
        {
            title: '4) Влияние объекта информационно-коммуникационной инфраструктуры',
            content: 'На обеспечение устойчивого функционирования объекта информатизации"электронного правительства" и иных информационно-коммуникационных услуг, частичное или полное нарушение (прекращение) функционирования которых может привести к чрезвычайной ситуации социального характера.'
        }
    ];

    return (
        <section className="kvoiki-section">
            <h2 className="kvoiki-main-title">Критически важные объекты информационно-коммуникационной инфраструктуры</h2>
            <p className="kvoiki-subtitle">Квоики должны быть подключены к оциб</p>
            <div className="accordion-wrapper">
                {accordionData.map((item, index) => (
                    <div className="accordion-item" key={index}>
                        <div className="accordion-header" onClick={() => handleToggle(index)}>
                            <span className="accordion-title">{item.title}</span>
                            <div className="accordion-icon">
                                {openIndex === index ? '–' : '+'}
                            </div>
                        </div>
                        <div className={`accordion-content ${openIndex === index ? 'open' : ''}`}>
                            <p className="accordion-description">{item.content}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const LawsSection = () => {
    return (
   
        <section className="laws-section-wrapper">
           
            <div className="container">
           
                <div className="laws-section-content">
                    <h2 className="laws-title">Какие законы регулируют кибербезопасность</h2>
                    <div className="laws-grid">
                        <div className="laws-row">
                            <div className="law-card">Закон РК «Об Информатизации» № 418-Vот 24 ноября 2015 года, с изменениями и дополнениями от 28.12.2017 № 128-VI</div>
                            <div className="law-card">Единые требования в области ИКТ и обеспечения ИБ, утверждённые Постановлением Правительства РК № 832 от 20 декабря 2016 года</div>
                        </div>
                        <div className="laws-row">
                            <div className="law-card full-width">Приказ МОАП от 19 марта 2018 года № 48/НҚ «Об утверждении Правил обмена информацией, необходимой для обеспечения информационной безопасности, между оперативными центрамиобеспечения ИБ и Национальный координанным центром»</div>
                        </div>
                        <div className="laws-row">
                            <div className="law-card wide">Концепция кибербезопасности «Киберщит Казахстана», утверждённая Постановлением Правительства РК № 407 от 30.06.2017 (Национальный координационный центр ИБ)</div>
                            <div className="law-card narrow">Международные стандарты: ISO 27001, PCI DSS</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
const StatsSection = () => {
 
    const statsData = [
        { 
            iconUrl: 'https://static.tildacdn.pro/tild6161-6631-4663-b164-666166643963/image_2.png',
            title: 'ВИРУСЫ ШИФРОВАЛЬЩИКИ', 
            description: 'Угроза потери доступа к критичным активам' 
        },
        { 
            iconUrl: 'https://static.tildacdn.pro/tild6637-6464-4664-b335-643738633830/5d00e545-c2b6-45e0-9.png',
            title: 'ЦЕЛЕНАПРАВЛЕННЫЕ АТАКИ', 
            description: 'Поиск и эксплуатация уязвимости' 
        },
        { 
            iconUrl: 'https://static.tildacdn.pro/tild6236-3238-4337-a162-396332386234/a8d84794-9421-4236-b.png',
            title: 'МАЙНИНГ НА СЕРВЕРАХ', 
            description: 'Уменьшение производительности ресурсов' 
        },
        { 
            iconUrl: 'https://static.tildacdn.pro/tild3034-3562-4963-b266-376631343861/a8585926-f417-4b1e-8.png',
            title: 'РАСПРОСТРАНЕНИЕ BOT-NET', 
            description: 'Использование ваших ресурсов в преступных целях' 
        }
    ];

    return (
        <section className="stats-section">
            <h2 className="stats-main-title">Статистика</h2>
            <p className="stats-subtitle">Реальные угрозы информационной безопасности в государственных органах республики казахстан в 2021 году</p>
            <div className="stats-grid">
                {statsData.map((stat, index) => (
                    <div className="stat-card" key={index}>
                        <img src={stat.iconUrl} alt="" className="stat-icon-img" />
                        <div className="stat-text-content">
                            <h3 className="stat-title">{stat.title}</h3>
                            <p className="stat-description">{stat.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const ServicesPage = () => {
    return (
        <>
            <div className="container">
                <ServicesGrid />
                <KvoikiAccordion />
            </div>
            <LawsSection />
            <div className="container">
                <StatsSection /> 
                <ContactSection />
                <MapSection />
            </div>
        </>
    );
};

export default ServicesPage;