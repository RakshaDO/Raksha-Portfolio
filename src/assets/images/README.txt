Place Raksha D O's confirmed portrait photograph in this folder (for example, `raksha-portrait.jpg`),
then import it in `src/data/profile.js` and assign it to `profile.portrait.src`:

  import portraitImg from '../assets/images/raksha-portrait.jpg';
  ...
  portrait: {
    src: portraitImg,
    ...
  }

Alternatively, place the image in `public/images/raksha-portrait.jpg` and set:
  src: '/images/raksha-portrait.jpg'
