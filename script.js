const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('requestForm').addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const city = document.getElementById('customerCity').value.trim();
  const service = document.getElementById('customerService').value;
  const details = document.getElementById('customerDetails').value.trim();

  if (!name || !phone || !city || !service) {
    alert('يرجى تعبئة الحقول المطلوبة.');
    return;
  }

  const message = [
    'السلام عليكم، أرغب في طلب خدمة من شركة أرجوان الخليج الحديثة للمقاولات.',
    '',
    `الاسم: ${name}`,
    `رقم الجوال: ${phone}`,
    `المدينة: ${city}`,
    `الخدمة المطلوبة: ${service}`,
    `تفاصيل الطلب: ${details || 'لا توجد تفاصيل إضافية'}`
  ].join('\n');

  const whatsappUrl = `https://wa.me/966505611086?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});
