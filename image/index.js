const noButton = document.querySelector('.no-shape');
const shape = document.querySelector('.shape');

if (noButton && shape) {
  noButton.addEventListener('click', () => {
    shrinkButton();
    moveButton();
  });
}

function moveButton() {
  const shapeRect = shape.getBoundingClientRect();
  const buttonRect = noButton.getBoundingClientRect();
  const maxLeft = shapeRect.width - buttonRect.width;
  const maxTop = shapeRect.height - buttonRect.height;
  const left = Math.random() * Math.max(0, maxLeft);
  const top = Math.random() * Math.max(0, maxTop);

  noButton.style.right = 'auto';
  noButton.style.bottom = 'auto';
  noButton.style.left = `${left}px`;
  noButton.style.top = `${top}px`;
}

function shrinkButton() {
  const currentWidth = noButton.offsetWidth;
  const currentHeight = noButton.offsetHeight;
  const newWidth = Math.max(40, currentWidth * 0.9);
  const newHeight = Math.max(30, currentHeight * 0.9);

  noButton.style.width = `${newWidth}px`;
  noButton.style.height = `${newHeight}px`;
}