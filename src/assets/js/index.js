import { gsap } from 'gsap';
import { MotionPathPlugin} from 'gsap/MotionPathPlugin';
gsap.registerPlugin(MotionPathPlugin);

import op from './_modules/_op.js';
import menu from './_modules/_menu.js';
import header from './_modules/_header.js';
import hoverVideo from './_modules/_hoverVideo.js';
import toc from './_modules/_toc.js';
import caseVideo from './_modules/_caseVideo.js';
import fadeIn from './_modules/_fadein.js';
import active from './_modules/_active.js';
import hero from './_modules/_hero.js';
import navCurrent from './_modules/_navCurrent.js';
import footerHide from './_modules/_footerHide.js';

op();
menu();
header();
hoverVideo();
toc();
fadeIn();
caseVideo();
active();
hero();
navCurrent();
footerHide();

