// У каждой карточки своё состояние лайка и свой таймер обновления текста.
document.querySelectorAll('.card').forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const iconButton = card.querySelector('.card__icon-button');
  const likeButton = card.querySelector('.card__like-button');
  const buttonText = likeButton.querySelector('.button__text');
  let textTimer;

  function toggleLike() {
    const isLiked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(isLiked));

    clearTimeout(textTimer);
    textTimer = setTimeout(() => {
      buttonText.textContent = isLiked ? 'Unlike' : 'Like';
    }, 500);
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
