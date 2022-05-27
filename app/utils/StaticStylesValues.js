import { theme } from '../theme';

export const staticStyle = {
  spacing: {
    '-78': '-4.875rem',
    '-72': '-4.5rem',
    '1': '1px',
    '2': '2px',
    '4': '.25rem',
    '6': '.375rem',
    '8': '.5rem',
    '12': '.75rem',
    '14': '.875rem',
    '16': '1rem',
    '18': '1.125rem',
    '20': '1.25rem',
    '24': '1.5rem',
    '32': '2rem',
    '36': '2.25rem',
    '40': '2.5rem',
    '48': '3rem',
    '52': '3.25rem',
    '56': '3.5rem',
    '60': '3.75rem',
    '64': '4rem',
    '72': '4.5rem',
    '78': '4.875rem',
    '80': '5rem',
    '92': '5.75rem',
    '96': '6rem',
    '112': '7rem',
    '120': '7.5rem',
    '160': '10rem',
    '272': '17rem',
    '1/2': '50%',
    '1080': '1080px',
    full: '100%',
    screen: '100vh',
  },
  borderRadius: {
    '20': '1.25rem',
  },
  initial: 'initial',
  position: {
    absolute: 'absolute',
    relative: 'relative',
    fixed: 'fixed',
  },
};

const css = staticStyle;

export const whyBecomePage = {
  mainWrapper: {
    marginTop: '-6.3rem',
    paddingTop: css.spacing['78'],
    background: '#000000',
  },
  mainContentWrapper: {
    '@media screen and (min-height: 1080px)': {
      minHeight: css.initial,
      maxHeight: css.spacing['1080'],
      height: css.spacing.screen,
    },

    '& > div': {
      paddingTop: css.spacing['92'],
      paddingBottom: css.spacing['92'],
    },
  },
};

export const videoThumbnail = {
  // paddingTop: css.spacing['1/2'],
  width: css.spacing.full,
  margin: `${css.spacing['32']} 0`,
  borderRadius: css.borderRadius['20'],
  border: '1px solid white',
};

export const clippedSection = {
  container: {
    color: '#000000',
    position: css.position.relative,
  },
  display: {
    transform: `translateY(${css.spacing['-72']})`,
    width: css.spacing.full,
  },
};

export const paperRoot = {
  backgroundColor: theme.palette.primary.blackShaft,
  borderRadius: 14,
};

export const changeImgBtn = {
  default: {
    position: css.position.absolute,
    borderRadius: '50%',
    border: 0,
    cursor: 'pointer',
    zIndex: 1,
    minWidth: 'initial',
    padding: 0,
    height: css.spacing['32'],
    width: css.spacing['32'],
  },
  bg: {
    bottom: css.spacing['8'],
    right: css.spacing['8'],
    background: 'rgba(255, 255, 255, .2)',
    '&:hover': {
      background: 'rgba(255, 255, 255, .5)',
    },
  },
  profile: {
    bottom: 0,
    right: 0,
    background: theme.palette.primary.gray,
    boxShadow: `0 0 0 .25rem ${theme.palette.primary.blackShaft}`,
    '&:hover': {
      background: theme.palette.secondary.main,
    },
  },
};

export const draftButton = {
  background: theme.palette.primary.gray,
  color: theme.palette.primary.whiteCottonCandy,
};

export const button = {
  width: 186,
  margin: '0px 5px',
  height: 50,
};

export const buttonError = {
  width: '100%',
  margin: '0px 5px',
  background: theme.palette.error.main,
  height: 50,
  color: theme.palette.primary.whiteCottonCandy,
};
