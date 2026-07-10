import { Component } from '@angular/core';
import { TemplateComponent } from '../../core/layout/template/template.component';
import { CommonModule } from '@angular/common';

interface Room {
  id: number;
  name: string;
  players: number;
  maxPlayers: number;
  prize: number;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [TemplateComponent, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  rooms: Room[] = [
    {
      id: 1,
      name: 'Friday Night Bingo',
      players: 20,
      maxPlayers: 50,
      prize: 1000,
    },
    {
      id: 2,
      name: 'Weekend Bingo',
      players: 45,
      maxPlayers: 100,
      prize: 2500,
    },
  ];
}
