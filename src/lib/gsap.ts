import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register once for the whole app; import { gsap, ScrollTrigger } from this module.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
