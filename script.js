// DOM Elementlerini Seçiyoruz
const screenColor = document.getElementById('screen-color');
const screenForm = document.getElementById('screen-form');
const screenTicket = document.getElementById('screen-ticket');

const colorOptions = document.querySelectorAll('.color-circle');
const regForm = document.getElementById('registration-form');

const finalImg = document.getElementById('final-ticket-img');
const finalName = document.getElementById('final-ticket-name');

// Hafızada tutacağımız değişkenler
let selectedColorHex = '';
let selectedTicketSrc = '';

// 1. Adım: Renk Seçimi
colorOptions.forEach(button => {
    button.addEventListener('click', () => {
        // Seçilen rengin verilerini al
        selectedColorHex = button.getAttribute('data-color');
        selectedTicketSrc = button.getAttribute('data-ticket');

        // Formun temasını CSS Değişkeni ile güncelle
        document.documentElement.style.setProperty('--theme-color', selectedColorHex);

        // Ekran geçişi
        screenColor.classList.remove('active');
        screenForm.classList.add('active');
    });
});

// 2. Adım: Form Gönderimi
regForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Sayfanın yenilenmesini engeller

    // İsim ve Soyismi al
    const firstName = document.getElementById('fname').value.trim();
    const lastName = document.getElementById('lname').value.trim();

    // Bileti hazırla
    finalImg.src = selectedTicketSrc;
    finalName.innerText = `${firstName} ${lastName}`;
    finalName.style.color = selectedColorHex; // İsmin rengini seçilen renk yap

    // Ekran geçişi
    screenForm.classList.remove('active');
    screenTicket.classList.add('active');
});