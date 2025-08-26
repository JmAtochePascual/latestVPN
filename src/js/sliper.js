import Splide from '@splidejs/splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';
import '@splidejs/splide/css';

const splide = new Splide('.splide', {
  type: 'loop',
  drag: false,
  focus: 'center',
  autoplay: false,
  width: '100%',
  perPage: 'auto',
  gap: '1rem',
  arrows: false,
  pagination: false,
  fixedWidth: '40rem',
  autoScroll: {
    speed: 1,
    autoStart: true,
    pauseOnHover: true,
    rewind: true,
  },
  easing: 'linear',
  speed: 1000,
});

splide.mount({ AutoScroll });