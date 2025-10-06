import '../css/style.scss'
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@fortawesome/fontawesome-free/js/all.min.js';

let devicePixelRatio = window.devicePixelRatio || 1;

const updateScale = () => {
    const poster = document.getElementById('app');
    const wrapper = document.getElementById('poster-wrapper');
    if (!poster || !wrapper) return;

    const { innerWidth, innerHeight } = window;
    const { offsetWidth, offsetHeight } = poster;

    const fullScale = 1 / Math.max(offsetWidth / innerWidth, offsetHeight / innerHeight);

    wrapper.style.transformOrigin = 'center center';
    wrapper.style.transform = `scale(${fullScale})`;
};

const updateScaleOnResize = () => {
    // Do not rescale if zoom level is changed (i.e., devicePixelRatio changes)
    if ((window.devicePixelRatio || 1) !== devicePixelRatio) {
        devicePixelRatio = window.devicePixelRatio || 1;
        return;
    }
    updateScale();
}

window.addEventListener('resize', updateScaleOnResize);
window.addEventListener('load', updateScale);
