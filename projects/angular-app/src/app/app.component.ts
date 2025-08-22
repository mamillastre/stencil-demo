import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MyComponent } from '@stencil-demo/angular';
import { circleUser } from '@stencil-demo/elements/icons';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, MyComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'angular-app';

  circleUserIcon = circleUser;
}
