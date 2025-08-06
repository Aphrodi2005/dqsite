import React from 'react';
import './MapSection.css';

const MapSection = () => {
    return (
        <section className="map-section">
            <div className="container">
                <h2 className="map-title">Мы на карте</h2>
                <div className="map-wrapper">
                    <iframe
                        key={Date.now()} 
                        src="https://yandex.ru/map-widget/v1/?ll=71.439285%2C51.111867&z=17&pt=71.439285%2C51.111867"
                        width="100%"
                        height="450"
                        frameBorder="0"
                        allowFullScreen={true}
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default MapSection;