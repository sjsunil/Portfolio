import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Experience } from '../../models/experience.interface';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [NgFor],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      id: 1,
      position: 'Senior Frontend Developer',
      company: 'Tech Solutions Inc.',
      duration: '2020 - Present',
      description: [
        'Led development of enterprise-level Angular applications',
        'Implemented modern UI/UX designs using Angular Material and Bootstrap',
        'Reduced application load time by 40% through optimization',
        'Mentored junior developers and conducted code reviews',
      ],
      technologies: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Bootstrap'],
    },
    {
      id: 2,
      position: 'Frontend Developer',
      company: 'Digital Innovations',
      duration: '2018 - 2020',
      description: [
        'Developed responsive web applications using Angular',
        'Implemented RESTful API integrations',
        'Collaborated with UX designers for optimal user experience',
        'Participated in agile development processes',
      ],
      technologies: ['Angular', 'JavaScript', 'SCSS', 'REST APIs'],
    },
  ];
}
