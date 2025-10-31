import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="logo-container">
      <div class="logo">
        <span class="initials">SJ</span>
      </div>
    </div>
  `,
  styles: [
    `
      .logo-container {
        display: inline-block;
      }

      .logo {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: linear-gradient(135deg, #007bff, #00ff88);
        position: relative;
        transition: transform 0.3s ease;

        &:hover {
          transform: scale(1.05);
        }
      }

      .initials {
        color: white;
        font-weight: bold;
        font-size: 1.2rem;
        letter-spacing: -1px;
        font-family: 'Arial', sans-serif;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
      }
    `,
  ],
})
export class LogoComponent {}
