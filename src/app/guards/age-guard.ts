import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AgeGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const verified = localStorage.getItem('ageVerified');
    if (verified === 'true') {
      return true; // ✅ acceso permitido
    } else {
      this.router.navigate(['/age-verify']);
      return false; // 🚫 acceso denegado
    }
  }
}