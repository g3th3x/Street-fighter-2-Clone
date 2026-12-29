const images = new Map();
const audios = new Map();

export function getImage(alt) {
  if (!images.has(alt)) {
    images.set(alt, document.querySelector(`img[alt="${alt}"]`));
  }
  return images.get(alt);
}

export function getAudio(id) {
  if (!audios.has(id)) {
    audios.set(id, document.querySelector(`audio#${id}`));
  }
  return audios.get(id);
}