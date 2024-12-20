import { Component } from '@angular/core';

@Component({
  selector: 'app-registration-metamask',
  imports: [],
  templateUrl: './registration-metamask.component.html',
  styleUrl: './registration-metamask.component.css'
})
export class RegistrationMetamaskComponent {
  connectedAccount: string | null = null;

  async connectMetaMask(): Promise<void> {
    if (typeof (window as any).ethereum !== 'undefined') {
      try {
        // Anfrage zur Verbindung mit MetaMask
        const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
        this.connectedAccount = accounts[0];
        console.log(`Verbunden mit Adresse: ${accounts[0]}`);
      } catch (error) {
        console.error('Fehler beim Verbinden mit MetaMask:', error);
        alert('Verbindung abgelehnt.');
      }
    } else {
      alert('Bitte installieren Sie MetaMask.');
    }
  }
}
