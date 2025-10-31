import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class HeroComponent {
  readonly profileImage = '/assets/images/portfolio-profile.jpg';
  readonly placeholderImage = '/assets/images/profile-placeholder.svg';
  imageLoaded = false;
  imageError = false;

  onImageLoad() {
    console.log('Image loaded successfully');
    this.imageLoaded = true;
    this.imageError = false;
  }

  onImageError() {
    console.error('Error loading profile image');
    this.imageError = true;
    this.imageLoaded = false;
  }
}
