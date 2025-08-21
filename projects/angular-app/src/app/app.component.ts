import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MyButton, MyComponent, MyIcon } from '@stencil-demo/angular';
import { circleUser } from '@stencil-demo/elements/icons';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MyComponent, MyButton, MyIcon, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'angular-app';

  circleUserIcon = circleUser;
}
