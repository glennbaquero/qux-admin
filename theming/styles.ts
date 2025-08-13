const DEFAULT_STYLES = {
  global: {
    'html, body': {
      fontFamily: "'Roboto', sans-serif",
      overflow: 'hidden',
    },
    '.custom-scroll::-webkit-scrollbar-track': {
      WebkitBoxShadow: 'inset 0 0 6px rgba(0,0,0,0.3)',
      borderRadius: '10px',
      background: 'rgba(127, 127, 127, 0.32)',
    },
    '.custom-scroll::-webkit-scrollbar': {
      width: '8px',
      background: '#231F1F',
    },
    '.custom-scroll::-webkit-scrollbar-thumb': {
      borderRadius: '10px',
      background: 'rgba(127, 127, 127, 0.32)',
      WebkitBoxShadow: 'inset 0 0 6px rgba(0,0,0,.3)',
    },
    '.multiSelectContainer ul': {
      color: 'black',
    },

    '.editor': {
      backgroundColor: '#fff',
      color: 'black',
    },

    '.wrapperClassName': {
      height: 400,
    },
    '.editorLegalNote': {
      backgroundColor: '#000',
    },
    '.rdw-image-modal': {
      backgroundColor: '#000',
      color: 'white',
    },
    '.rdw-image-modal-btn': {
      color: 'black',
    },
    '.rdw-image-modal input': {
      color: 'black',
    },
    '.rdw-block-wrapper': {
      color: 'black',
    },
    '.rdw-fontsize-wrapper': {
      color: 'black',
    },
    '.rdw-fontfamily-wrapper': {
      color: 'black',
    },
    '.rdw-embedded-modal': {
      backgroundColor: '#000',
      color: 'white',
    },
    '.rdw-embedded-modal input': {
      color: 'black',
    },
    '.rdw-embedded-modal button': {
      color: 'black',
    },
    '.rdw-link-modal': {
      backgroundColor: 'gray',
      color: 'white',
    },
    '.rdw-link-modal input': {
      color: 'black',
    },
    '.rdw-link-modal label': {
      color: 'black',
    },
    '.rdw-link-modal button': {
      color: 'black',
    },
  },
};

export default DEFAULT_STYLES;
