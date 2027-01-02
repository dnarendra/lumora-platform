import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  selector: 'reset-password',
  styleUrls: ['./reset-password.css'],
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  showPassword = false;
}