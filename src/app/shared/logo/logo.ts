import { Component } from '@angular/core';

/**
 * Emblema del Classic Motor Club (SVG original, decorativo).
 * Se marca aria-hidden porque el texto del enlace que lo envuelve ya da el nombre.
 */
@Component({
  selector: 'app-logo',
  template: `
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="logo-chrome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset=".5" stop-color="#c9ced3" />
          <stop offset="1" stop-color="#7c8389" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#logo-chrome)" />
      <circle cx="32" cy="32" r="25" fill="#6b1e2a" />
      <circle cx="32" cy="32" r="21" fill="none" stroke="#b8893a" stroke-width="1.2" />
      <text
        x="32"
        y="38"
        text-anchor="middle"
        font-family="Playfair Display, Georgia, serif"
        font-size="17"
        font-weight="700"
        fill="#f6f1e7"
      >CM</text>
      <path d="M18 44h28" stroke="#b8893a" stroke-width="1.2" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
    }
  `,
})
export class Logo {}
