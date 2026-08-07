'use strict';

/* Кнопка «Записатись» на головній: показує посилання на Instagram і Telegram.
   Блок існує тільки на index.html, тому всі звернення захищені перевіркою. */

const signupBtn = document.querySelector('.signup__btn');
const signupLinks = document.querySelector('.signup__links');

function closeSignup() {
	signupLinks.hidden = true;
	signupBtn.setAttribute('aria-expanded', 'false');
}

if (signupBtn && signupLinks) {
	signupBtn.addEventListener('click', function (e) {
		e.stopPropagation();
		const isOpen = !signupLinks.hidden;

		signupLinks.hidden = isOpen;
		signupBtn.setAttribute('aria-expanded', String(!isOpen));
	});

	document.addEventListener('click', function (e) {
		if (!signupLinks.hidden && !e.target.closest('.signup')) {
			closeSignup();
		}
	});

	document.addEventListener('keydown', function (e) {
		if (!signupLinks.hidden && e.which === 27) {
			closeSignup();
			signupBtn.focus();
		}
	});
}
