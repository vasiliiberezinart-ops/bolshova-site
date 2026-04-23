// year
document.getElementById('year').textContent = new Date().getFullYear();

// scroll progress bar
const progress = document.getElementById('progress');
const onScroll = () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
  progress.style.width = (scrolled * 100) + '%';
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// lightbox
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbClose = lb.querySelector('.lb-close');
const lbPrev = lb.querySelector('.lb-prev');
const lbNext = lb.querySelector('.lb-next');

let lbList = [];
let lbIdx = 0;

function openLb(list, idx) {
  lbList = list;
  lbIdx = idx;
  lbImg.src = lbList[lbIdx];
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = '';
}
function stepLb(d) {
  if (!lbList.length) return;
  lbIdx = (lbIdx + d + lbList.length) % lbList.length;
  lbImg.src = lbList[lbIdx];
}

document.querySelectorAll('.card').forEach(card => {
  const img = card.querySelector('.card-img');
  if (!img) return;
  img.addEventListener('click', () => {
    const raw = card.getAttribute('data-gallery');
    if (!raw) return;
    try {
      const arr = JSON.parse(raw);
      openLb(arr, 0);
    } catch (e) {}
  });
});

lbClose.addEventListener('click', closeLb);
lbPrev.addEventListener('click', () => stepLb(-1));
lbNext.addEventListener('click', () => stepLb(1));
lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', (e) => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') stepLb(-1);
  if (e.key === 'ArrowRight') stepLb(1);
});

// pre-fill subject when clicking "Buy"
document.querySelectorAll('[data-order]').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.getAttribute('data-order');
    const subj = document.getElementById('subject');
    if (subj) subj.value = 'Buy: ' + name;
  });
});

// mailto fallback
function sendForm(e) {
  e.preventDefault();
  const f = e.target;
  const name = f.name.value;
  const contact = f.contact.value;
  const subject = f.subject.value || 'Message from the site';
  const message = f.message.value;
  const body = `Name: ${name}%0D%0AContact: ${contact}%0D%0A%0D%0A${encodeURIComponent(message)}`;
  window.location.href = `mailto:mariia.bolshova.art@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  return false;
}
