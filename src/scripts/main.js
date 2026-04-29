/* global IntersectionObserver */
'use strict';

const yearElement = document.getElementById('current-year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('_active');
    } else {
      entry.target.classList.remove('_active');
    }
  });
}, observerOptions);

const elementsToFadeUp = ['.section-title'];

elementsToFadeUp.forEach((selector) => {
  document.querySelectorAll(selector).forEach((el) => observer.observe(el));
});

const gridContainers = ['.recommended__products'];

gridContainers.forEach((containerSelector) => {
  const container = document.querySelector(containerSelector);

  if (container) {
    const children = Array.from(container.children).filter(
      (child) => child.tagName === 'ARTICLE'
      || child.classList.contains('product')
      || child.classList.contains('category'),
    );

    children.forEach((child, index) => {
      child.style.setProperty('--delay', `${index * 0.2}s`);
      child.classList.add('staggered-item');
      observer.observe(child);
    });
  }
});

const sideElements = [
  '.form',
  '.contact-us__contacts',
  '.category__link',
  '.about-us__title',
  '.about-us__description',
];

sideElements.forEach((selector) => {
  document.querySelectorAll(selector).forEach((el) => observer.observe(el));
});
