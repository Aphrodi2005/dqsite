
import React, { useState } from 'react';
import './ContactSection.css';

const ContactSection = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState(''); 

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Отправка...');

        try {
            
            const response = await fetch('http://localhost:3001/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, phone, message }),
            });
            
            const result = await response.json();

            if (response.ok) {
                setStatus('Заявка успешно отправлена!');
               
                setName('');
                setEmail('');
                setPhone('');
                setMessage('');
            } else {
                
                setStatus(`Ошибка: ${result.message}`);
            }
        } catch (error) {
            console.error('Ошибка при отправке формы:', error);
            setStatus('Сетевая ошибка! Не удалось связаться с сервером.');
        }
    };

    return (
        <section className="contact-section-wrapper" id="contact">
            <div className="container">
                <div className="contact-container">
                    <div className="contact-left">
                        <h2 className="contact-title">Связаться с нами</h2>
                        <div className="info-block">
                            <div className="info-item">
                                <h4>рабочее время</h4>
                                <p>Пн-Пт<br />С 9:00 до 18:00</p>
                            </div>
                            <div className="info-item">
                                <h4>Почта</h4>
                                <p>info@dq.kz</p>
                            </div>
                        </div>
                        <div className="info-block">
                            <div className="info-item">
                                <h4>АДРЕС</h4>
                                <p>Астана, Казахстан<br />ул. Керей-Жанибек хандар, 32</p>
                            </div>
                            <div className="info-item">
                                <h4>Телефон</h4>
                                <p>+7 (7172) 399974<br />+7 (7172) 399975</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-right">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <input 
                                type="text" 
                                placeholder="ФИО" 
                                required 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            <input 
                                type="email" 
                                placeholder="Адрес эл. почты"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <input 
                                type="tel" 
                                placeholder="Номер телефона" 
                                required
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                            <textarea 
                                placeholder="Сообщение (необязательно)"
                                rows="4"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            ></textarea>
                            <button type="submit" disabled={status === 'Отправка...'}>
                                {status === 'Отправка...' ? 'Подождите...' : 'Оставить заявку'}
                            </button>
                         
                            {status && <p className="form-status">{status}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;