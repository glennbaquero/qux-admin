const Button = {
  variants: {
    simple: {
      fontSize: '14px',
      lineHeight: '16px',
      fontWeight: 500,
      background: '#FFFFFF',
      color: '#000000',
      height: '39px',
      _hover: {
        cursor: 'pointer',
        background: '#ffffff',
      },
      _disabled: {
        background: '#6d6d6d',
      },
    },
    success: {
      fontSize: '14px',
      lineHeight: '16px',
      fontWeight: 500,
      background: 'btn.success',
      color: '#ffff',
      height: '2rem',
      width: '144px',
      _hover: {
        cursor: 'pointer',
        background: 'btn.success',
      },
      _disabled: {
        background: '#6d6d6d',
      },
    },
    danger: {
      fontSize: '14px',
      lineHeight: '16px',
      fontWeight: 500,
      background: 'btn.danger',
      color: '#ffff',
      height: '2rem',
      width: '144px',
      _hover: {
        cursor: 'pointer',
        background: 'btn.danger',
      },
      _disabled: {
        background: '#6d6d6d',
      },
    },
    transparent: {
      fontSize: '14px',
      lineHeight: '16px',
      fontWeight: 500,
      background: 'white',
      color: 'black',
      height: '2rem',
      width: '144px',
      _hover: {
        cursor: 'pointer',
        background: 'white',
      },
      _disabled: {
        background: '#6d6d6d',
      },
    },
    add: {
      fontSize: '14px',
      lineHeight: '16px',
      fontWeight: 500,
      background: 'btn.success',
      color: '#ffff',
      _hover: {
        cursor: 'pointer',
        background: 'btn.success',
      },
      _disabled: {
        background: '#6d6d6d',
      },
    },
  },
};

const Text = {
  variants: {
    simple: {
      fontSize: '14px',
      lineHeight: '16px',
      fontWeight: '400',
      color: '#FFFFFF',
    },
    'semi-simple': {
      fontSize: '14px',
      lineHeight: '16px',
      fontWeight: '500',
    },
  },
};

const COMPONENTS = {
  Button,
  Text,
};

export default COMPONENTS;
