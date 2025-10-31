import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Project } from '../../models/project.interface';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      description:
        'A full-featured e-commerce platform with product management, cart functionality, and secure checkout.',
      technologies: ['Angular', 'Node.js', 'MongoDB', 'Express'],
      imageUrl: 'https://picsum.photos/800/600?random=1',
      githubUrl: 'https://github.com/username/ecommerce',
      liveUrl: 'https://ecommerce-demo.com',
    },
    {
      id: 2,
      title: 'Task Management App',
      description:
        'A real-time task management application with team collaboration features.',
      technologies: ['Angular', 'Firebase', 'RxJS', 'Bootstrap'],
      imageUrl: 'https://picsum.photos/800/600?random=2',
      githubUrl: 'https://github.com/username/taskmanager',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description:
        'A weather dashboard showing real-time weather data with interactive maps.',
      technologies: ['Angular', 'OpenWeather API', 'Leaflet', 'Chart.js'],
      imageUrl: 'https://picsum.photos/800/600?random=3',
      githubUrl: 'https://github.com/username/weather',
      liveUrl: 'https://weather-dashboard-demo.com',
    },
  ];
}
