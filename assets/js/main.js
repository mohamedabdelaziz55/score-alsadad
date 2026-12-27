/** Entry point (ES module). */
import { captureAttribution } from './attribution.js';
import { bindContactLinks } from './tracking.js';

bindContactLinks(captureAttribution());
