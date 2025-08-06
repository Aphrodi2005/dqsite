
import React from 'react';
import ContactSection from '../../components/ContactSection/ContactSection.jsx';
import MapSection from '../../components/MapSection/MapSection.jsx';
import './ContactsPage.css';

const ContactsPage = () => {
    return (
        <div className="contacts-page-wrapper">
            <h1 className="contacts-page-title">Контакты</h1>
            <ContactSection />
            <MapSection />
        </div>
    );
};

export default ContactsPage;
