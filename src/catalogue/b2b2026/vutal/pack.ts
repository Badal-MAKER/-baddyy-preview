import { spec } from './content';
import { photos } from './vutal-photos.js';
import { makeB2BRuntime } from '../runtime';

export const runtime = makeB2BRuntime(spec, photos);
export { spec };
