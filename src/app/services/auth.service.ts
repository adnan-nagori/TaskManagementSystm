import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly KEY = 'auth_user';

  login(username: string, password: string): boolean {
    //  Authentication
    if (username === 'admin' && password === 'admin') {
      localStorage.setItem(this.KEY, 'loggedin');
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.KEY);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.KEY) === 'loggedin';
  }


}
