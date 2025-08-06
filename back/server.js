const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const https = require('https');

const TOKEN = '8438117655:AAExe3gQxYxo62LMt_AjQXxKDKI2xpZNyMM';
const CHAT_ID = '807495437';




const app = express();
const bot = new TelegramBot(TOKEN, { polling: true });

const dbPath = path.join(__dirname, 'db.json');
const imagesDir = path.join(__dirname, 'public', 'images'); 

fs.mkdirSync(imagesDir, { recursive: true });

const userSteps = {};
const userArticleData = {};

app.use(cors());
app.use(express.json());
app.use(express.static('public'));



app.post('/api/contact', (req, res) => {

    const { name, email, phone, message } = req.body;

    if (!name || !phone) {
        return res.status(400).send({ message: 'Имя и телефон обязательны' });
    }

    
    const text = `
        <b>Новая заявка с сайта!</b>
        -------------------------
        <b>Имя:</b> ${name}
        <b>Телефон:</b> ${phone}
        <b>Email:</b> ${email || 'Не указан'}
        
        <b>Сообщение:</b>
        ${message || 'Не указано'}
    `;

    // Отправляем сообщение в ваш чат
    bot.sendMessage(CHAT_ID, text, { parse_mode: 'HTML' })
        .then(() => {
            console.log('Заявка успешно отправлена в Telegram');
            res.status(200).send({ message: 'Заявка успешно отправлена!' });
        })
        .catch((error) => {
            console.error('Ошибка отправки в Telegram:', error.response.body);
            res.status(500).send({ message: 'Ошибка на сервере при отправке сообщения' });
        });
});

app.get('/api/news', (req, res) => {
    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            console.error('Ошибка чтения db.json:', err);
            return res.status(500).send({ message: 'Ошибка сервера' });
        }
        res.status(200).send(JSON.parse(data));
    });
});


bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "Привет! Я бот для управления сайтом Digital Qalqan. Используйте команду /article, чтобы добавить новую новость.");
});


bot.onText(/\/article/, (msg) => {
    const chatId = msg.chat.id;
    userSteps[chatId] = 'awaiting_title';
    userArticleData[chatId] = {};
    bot.sendMessage(chatId, "Отлично! Напишите заголовок для новой статьи.");
});


bot.on('message', async (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;

    if (text && text.startsWith('/')) {
        return;
    }

    if (userSteps[chatId] && !msg.photo) {
        switch (userSteps[chatId]) {
            case 'awaiting_title':
                userArticleData[chatId].title = text;
                userSteps[chatId] = 'awaiting_description';
                bot.sendMessage(chatId, "Заголовок принят. Теперь напишите короткое описание (подзаголовок).");
                break;
            case 'awaiting_description':
                userArticleData[chatId].description = text;
                userSteps[chatId] = 'awaiting_content';
                bot.sendMessage(chatId, "Описание принято. Теперь введите полный текст статьи.");
                break;
            case 'awaiting_content':
                userArticleData[chatId].content = `<p>${text.replace(/\n/g, '</p><p>')}</p>`; 
                userSteps[chatId] = 'awaiting_photo';
                bot.sendMessage(chatId, "Текст принят. Теперь загрузите картинку для статьи.");
                break;
        }
    }
});

bot.on('photo', async (msg) => {
    const chatId = msg.chat.id;

    if (userSteps[chatId] === 'awaiting_photo') {
        bot.sendMessage(chatId, "Картинка получена, сохраняю...");

        const photo = msg.photo[msg.photo.length - 1]; 
        const fileId = photo.file_id;
        const fileLink = await bot.getFileLink(fileId);
        
        const fileName = `${Date.now()}_${path.basename(fileLink.split('?')[0])}`;
        const filePath = path.join(__dirname, 'public', 'images', fileName);

        const file = fs.createWriteStream(filePath);
        https.get(fileLink, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(() => {
                    console.log('Файл успешно скачан:', fileName);
    
                    const newArticle = {
                        ...userArticleData[chatId],
                        id: `article-${Date.now()}`,
                        link: `/tpost/article-${Date.now()}`, 
                        date: new Date().toLocaleDateString('ru-RU'),
                        imageUrl: `http://localhost:3001/images/${fileName}` 
                    };
                    
                    const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
                    db.unshift(newArticle); 
                    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

                    bot.sendMessage(chatId, "Готово! Новость опубликована на сайте.");
                    
                    delete userSteps[chatId];
                    delete userArticleData[chatId];
                });
            });
        }).on('error', (err) => {
            console.error(err);
            bot.sendMessage(chatId, "Не удалось скачать картинку. Попробуйте еще раз.");
        });
    }
});


const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Сервер запущен и работает на порту ${PORT}`);
});