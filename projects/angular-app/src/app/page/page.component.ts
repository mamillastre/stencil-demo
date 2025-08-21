import { Component } from '@angular/core';
import { MyComponent } from "@stencil-demo/angular";

@Component({
  selector: 'app-page',
  standalone: true,
  imports: [MyComponent],
  templateUrl: './page.component.html',
  styleUrl: './page.component.scss'
})
export class PageComponent {
  date = new Date();
}
