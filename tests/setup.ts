import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(cleanup);
// O jsdom não implementa showModal.
if (typeof window !== 'undefined') {
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true; };
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };
window.scrollTo = () => undefined;
Element.prototype.setPointerCapture = () => undefined;
}
