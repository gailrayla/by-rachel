import { Component, signal } from '@angular/core';
import { EMAIL, ENQUIRY_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../../portfolio';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  readonly email = EMAIL;
  readonly enquiry = ENQUIRY_URL;
  readonly instagramHandle = INSTAGRAM_HANDLE;
  readonly instagramUrl = INSTAGRAM_URL;
  readonly copied = signal(false);

  async copyEmail(address: HTMLElement): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
    } catch {
      // Clipboard blocked: select the address so it can be copied by hand.
      getSelection()?.selectAllChildren(address);
      return;
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1800);
  }
}
