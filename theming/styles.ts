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
      color: 'black',
    },
    '.editorLegalNote': {
      backgroundColor: '#000',
    },
  },
};

export default DEFAULT_STYLES;
