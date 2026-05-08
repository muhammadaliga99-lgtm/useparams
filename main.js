const lessons = [
    {
        title: "useParams nima?",
        content: `
            <h1>React Router: <span style="color:var(--primary)">useParams</span></h1>
            <p>Dinamik marshrutlash - bu zamonaviy web-ilovalar poydevori. <code>useParams</code> hooki orqali biz URL'dagi o'zgaruvchan qismlarni tutib olamiz.</p>
            <div class="video-placeholder">
                <i class="fas fa-play"></i>
                <p style="position:absolute; bottom:20px">Video Darslikni ko'rish</p>
            </div>
            <h3>Asosiy tushuncha:</h3>
            <p>Tasavvur qiling, sizda minglab mahsulotlar bor. Har biri uchun alohida sahifa ochmaysiz, bitta <code>/product/:id</code> shablonidan foydalanasiz.</p>
            <button class="neon-btn" onclick="loadContent(1)">Keyingi darsga o'tish</button>
        `
    },
    {
        title: "Route sozlamalari",
        content: `
            <h1>Marshrutni <span style="color:var(--secondary)">Sozlash</span></h1>
            <p>App.js ichida dinamik parametrlarni qanday e'lon qilishni ko'rib chiqamiz:</p>
            <pre>
&lt;Route path="/user/:username" element={&lt;UserProfile /&gt;} /&gt;
            </pre>
            <p>Bu yerda <code>:username</code> - bu ixtiyoriy qiymat qabul qiluvchi parametr hisoblanadi.</p>
            <button class="neon-btn" onclick="loadContent(2)">Kodlashni boshlash</button>
        `
    },
    {
        title: "Amaliy Kod",
        content: `
            <h1>Amaliyotda <span style="color:var(--primary)">Qo'llash</span></h1>
            <p>Komponent ichida ma'lumotni qanday o'qiymiz?</p>
            <pre>
import { useParams } from 'react-router-dom';

function UserProfile() {
    const { username } = useParams();
    return &lt;h1&gt;Salom, {username}!&lt;/h1&gt;;
}
            </pre>
            <div class="quiz-option">
                <i class="fas fa-lightbulb"></i> Ma'lumot: useParams har doim ob'ekt qaytaradi!
            </div>
            <button class="neon-btn" onclick="loadContent(3)">Bilimni sinash</button>
        `
    },
    {
        title: "Yakuniy Test",
        content: `
            <h1>Interaktiv <span style="color:var(--secondary)">Test</span></h1>
            <p>useParams haqidagi bilimlaringizni sinab ko'ring:</p>
            <div class="quiz-container">
                <div class="quiz-option" onclick="checkAnswer(this, true)">
                    A) URL'dagi dinamik parametrlarni olish uchun
                </div>
                <div class="quiz-option" onclick="checkAnswer(this, false)">
                    B) State'larni boshqarish uchun
                </div>
                <div class="quiz-option" onclick="checkAnswer(this, false)">
                    C) Sahifani yangilash uchun
                </div>
            </div>
            <div id="feedback"></div>
        `
    }
];

function loadContent(index) {
    const mainContent = document.getElementById('main-content');
    const listItems = document.querySelectorAll('#lesson-list li');
    
    mainContent.style.opacity = '0';
    
    setTimeout(() => {
        mainContent.innerHTML = lessons[index].content;
        mainContent.style.opacity = '1';
        
        listItems.forEach(item => item.classList.remove('active'));
        listItems[index].classList.add('active');
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
}

function checkAnswer(element, isCorrect) {
    const feedback = document.getElementById('feedback');
    if(isCorrect) {
        element.style.background = "rgba(0, 255, 0, 0.2)";
        element.style.borderColor = "#00ff00";
        feedback.innerHTML = "<h2 style='color:#00ff00; margin-top:20px'>To'g'ri! Siz useParams ustasisiz! 🏆</h2>";
    } else {
        element.style.background = "rgba(255, 0, 0, 0.2)";
        element.style.borderColor = "#ff0000";
        feedback.innerHTML = "<h2 style='color:#ff0000; margin-top:20px'>Xato. Yana bir bor urinib ko'ring! 🔄</h2>";
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadContent(0);
});