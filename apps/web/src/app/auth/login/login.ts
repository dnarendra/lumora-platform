
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormField, form } from "@angular/forms/signals";
import { LOGIN } from "./../../interface";

@Component({
  imports: [RouterLink,FormField],
  selector: 'login',
  styleUrls: ['./login.css'],
  templateUrl: './login.html',
})
export class Login {
  showPassword = false;

  loginModel=signal<LOGIN>({
    email:'',
    password:''
  });

  protected loginForm=form(this.loginModel);

  onSubmit(e:Event) {
    e.preventDefault();
    const credentials=
  }

}