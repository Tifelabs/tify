// click an article image to view it full size; click anywhere or Esc to close
const box = document.createElement('dialog');
box.className = 'zoom';
box.innerHTML = '<img alt="">';
document.body.append(box);
box.addEventListener('click', () => box.close());

document.addEventListener('click', e => {
  const img = e.target.closest('article img, main img');
  if (!img) return;
  box.firstChild.src = img.src;
  box.firstChild.alt = img.alt;
  box.showModal();
});