import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registration-metamask',
  imports: [CommonModule],
  templateUrl: './registration-metamask.component.html',
  styleUrl: './registration-metamask.component.css'
})
export class RegistrationMetamaskComponent {
  connectedAccount: string | null = null;

  constructor(private router: Router) {}

  async connectMetaMask(): Promise<void> {
    if (typeof (window as any).ethereum !== 'undefined') {
      try {
        // Anfrage zur Verbindung mit MetaMask
        const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
        this.connectedAccount = accounts[0];
        console.log(`Verbunden mit Adresse: ${accounts[0]}`);
        this.router.navigate(['/home']).then(() => {
          console.log('Navigation erfolgreich!');
        });
      } catch (error) {
        console.error('Fehler beim Verbinden mit MetaMask:', error);
        alert('Verbindung abgelehnt.');
      }
    } else {
      alert('Bitte installieren Sie MetaMask.');
    }
  }
}
