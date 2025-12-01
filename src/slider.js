// src/components/slider.js
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

export function initSlider() {
  new Swiper('.swiper', {
    modules: [Navigation, Pagination],
    loop: true,
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  });
}
