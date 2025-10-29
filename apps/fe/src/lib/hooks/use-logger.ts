import { browser } from '$app/environment';
import adze, { setup } from 'adze';

setup();

const logger = adze.ns(browser ? 'CLIENT' : 'SERVER').timestamp.seal();

export default logger;
