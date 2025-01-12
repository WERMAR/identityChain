import { Component } from '@angular/core';
import {MatExpansionModule} from '@angular/material/expansion';
import {Router} from "@angular/router";

@Component({
  selector: 'app-institution',
  imports: [MatExpansionModule],
  templateUrl: './institution.component.html',
  styleUrl: './institution.component.css'
})
export class InstitutionComponent {
  constructor(private router:Router){}
  onclick() {
    console.log("Klickt");
    this.router.navigateByUrl("/login");
  }
}
