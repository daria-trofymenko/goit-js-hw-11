import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '31881801-614fc163428ae77a79b859075';

export function getImagesByQuery(query) {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
}
