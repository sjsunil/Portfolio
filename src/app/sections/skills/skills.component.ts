import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

interface Skill {
  name: string;
  level: number;
  icon: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [NgFor],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  skills: Skill[] = [
    { name: 'Angular', level: 95, icon: 'bi-code-square' },
    { name: 'TypeScript', level: 90, icon: 'bi-braces' },
    { name: 'JavaScript', level: 90, icon: 'bi-filetype-js' },
    { name: 'HTML5', level: 95, icon: 'bi-file-earmark-code' },
    { name: 'CSS3/SCSS', level: 85, icon: 'bi-palette' },
    { name: 'Bootstrap', level: 90, icon: 'bi-bootstrap' },
    { name: 'REST API', level: 85, icon: 'bi-cloud-arrow-up-down' },
    { name: 'RxJS', level: 85, icon: 'bi-diagram-2' },
    { name: 'Git', level: 88, icon: 'bi-git' },
  ];
}
