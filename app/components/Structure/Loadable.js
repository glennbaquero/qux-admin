/**
 *
 * Asynchronously loads the component for Structure
 *
 */

import loadable from 'utils/loadable';

export default loadable(() => import('./index'));
