import { animate } from 'animejs';

export function startAboutGalleryAnimation() {
	return animate('.about-gallery__track', {
		id: 'About gallery marquee',
		translateX: { from: '0%', to: '-20%' },
		duration: 30000,
		ease: 'linear',
		loop: true
	});
}
