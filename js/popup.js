'use strict';

const CLUB_EMAIL = 'promin.cv.1996@gmail.com';

let popupLink = document.querySelector('.navbar__feedback');
let popupLinkParallax = document.querySelector('.parallax__content_feedback');
let burgerPopupLink = document.querySelector('.burger__feedback');
let body = document.querySelector('body');
let modal = document.getElementById('popup');
let closeModal = document.querySelector('.popup__close');
let feedbackForm = document.querySelector('.popup__info');

function bodyLock() {
	const lockPaddingValue = window.innerWidth - document.querySelector('.wrapper').offsetWidth + 'px';
	body.style.paddingRight = lockPaddingValue;
}

function zeroPadding(el) {
	el.style.paddingRight = '0';
}

function openModal() {
	bodyLock();
	modal.classList.add('open');
	body.style.overflowY = 'hidden';
}

function hideModal() {
	modal.classList.remove('open');
	body.style.overflowY = 'auto';
	zeroPadding(body);
}

/* .parallax__content_feedback є лише на index.html, тому кожне посилання
   перевіряється окремо — інакше сторінки без нього падають на TypeError. */
if (popupLink) {
	popupLink.addEventListener('click', openModal);
}

if (popupLinkParallax) {
	popupLinkParallax.addEventListener('click', openModal);
}

if (burgerPopupLink) {
	burgerPopupLink.addEventListener('click', openModal);
}

if (closeModal) {
	closeModal.addEventListener('click', hideModal);
}

if (modal) {
	modal.addEventListener('click', function (e) {
		if (!e.target.closest('.popup__info')) {
			hideModal();
		}
	});
}

document.addEventListener('keydown', function (e) {
	if (modal && modal.classList.contains('open') && e.which === 27) {
		hideModal();
	}
});

/* Заявка з форми йде на пошту клубу: форма не має бекенду, тому лист
   формується у поштовому клієнті користувача. */
if (feedbackForm) {
	feedbackForm.addEventListener('submit', function (e) {
		e.preventDefault();

		const nameInput = feedbackForm.querySelector('#info__enter_name');
		const phoneInput = feedbackForm.querySelector('#info__enter_number');
		const name = nameInput ? nameInput.value.trim() : '';
		const phone = phoneInput ? phoneInput.value.trim() : '';

		if (!name) {
			if (nameInput) nameInput.focus();
			return;
		}

		if (!phone) {
			if (phoneInput) phoneInput.focus();
			return;
		}

		const subject = 'Заявка з сайту КСБТ «Промінь»';
		const message = 'Ім’я: ' + name + '\nТелефон: ' + phone;

		window.location.href =
			'mailto:' + CLUB_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
	});
}
