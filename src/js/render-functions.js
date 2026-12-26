import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const galleryEl = document.querySelector('.gallery');
const loaderWrapEl = document.querySelector('.loader-wrap');

const lightbox = new GLightbox({
  selector: '.gallery a',
  descriptionAttribute: 'data-description',
});

export function createGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => `
        <li class="gallery-item">
          <a
            class="gallery-link"
            href="${largeImageURL}"
            data-description="${tags}"
          >
            <img
              class="gallery-image"
              src="${webformatURL}"
              alt="${tags}"
              loading="lazy"
            />
          </a>

          <div class="info">
            <p class="info-item">
              <b>Likes</b>
              <span>${likes}</span>
            </p>

            <p class="info-item">
              <b>Views</b>
              <span>${views}</span>
            </p>

            <p class="info-item">
              <b>Comments</b>
              <span>${comments}</span>
            </p>

            <p class="info-item">
              <b>Downloads</b>
              <span>${downloads}</span>
            </p>
          </div>
        </li>
      `
    )
    .join('');

  galleryEl.insertAdjacentHTML('beforeend', markup);

  lightbox.reload();
}

export function clearGallery() {
  galleryEl.innerHTML = '';
}

export function showLoader() {
  loaderWrapEl.classList.add('is-visible');
}

export function hideLoader() {
  loaderWrapEl.classList.remove('is-visible');
}
