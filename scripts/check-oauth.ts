// Google and Apple sign-in helpers (src/oauth.tsx): window place, plain messages, the address of the answer. Run: npm run test:oauth
import { failText, isCallback, nextStep, windowBox } from '../src/oauth';
import { TEXTS } from '../src/i18n/texts';
import { parse, translate } from '../src/i18n/index';
let ok = 0, bad = 0; const t = (name: string, c: boolean, x: unknown = '') => { if (c) ok++; else { bad++; console.log('FAIL', name, x); } };
const desk = windowBox({ screenX: 100, screenY: 50, outerWidth: 1280, outerHeight: 860, screen: { availWidth: 1440, availHeight: 900 } });
t('in the middle of the site', desk.left === 500 && desk.top === 140 && desk.width === 480 && desk.height === 680, desk);
const phone = windowBox({ screenX: 0, screenY: 0, outerWidth: 390, outerHeight: 844, screen: { availWidth: 390, availHeight: 600 } });
t('never larger than the screen', phone.width === 390 && phone.height === 600 && phone.left === 0 && phone.top >= 0, phone);
t('answer address', isCallback('#/sso-callback?x=1') && !isCallback('#classes') && !isCallback('') && !isCallback('#library/sso-callback'));
const step = nextStep('https://x.kz/#/signup/protect-check'); t('next step stays on the site', step?.form === 'signup' && step.path === '/protect-check', step); t('failed is not a step', nextStep('https://x.kz/#/failed') === null && nextStep('https://accounts.dev/sign-up#/continue') === null);
t('cancelled', /cancelled\. Nothing was changed/.test(failText('oauth_access_denied', 'Google'))); t('too many', /Too many/.test(failText('too_many_requests', 'Apple')));
t('no technical code is shown', !/_/.test(failText('oauth_callback_invalid', 'Apple')));
for (const l of ['ru', 'kk'] as const) for (const c of ['oauth_access_denied', 'too_many_requests', 'other']) t('translated ' + l + ' ' + c, translate(parse(TEXTS, l), failText(c, 'Google')) !== null);
console.log(`oauth: ${ok} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
