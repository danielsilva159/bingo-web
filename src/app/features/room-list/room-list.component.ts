import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TemplateComponent } from '../../core/layout/template/template.component';

interface BingoRoom {
  id: string;
  name: string;
  prize: number;
  cardPrice: number;
  players: number;
  maxPlayers: number;
  startAt: Date;
  status: 'OPEN' | 'IN_PROGRESS' | 'FINISHED';
}

@Component({
  selector: 'app-room-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CurrencyPipe,
    DatePipe,
    TemplateComponent,
    TemplateComponent,
  ],
  templateUrl: './room-list.component.html',
  styleUrls: ['./room-list.component.scss'],
})
export class RoomListComponent {
  search = '';

  status = 'OPEN';

  rooms: BingoRoom[] = [
    {
      id: '1',
      name: 'Friday Night Bingo',
      prize: 1000,
      cardPrice: 10,
      players: 18,
      maxPlayers: 50,
      startAt: new Date(),
      status: 'OPEN',
    },
    {
      id: '2',
      name: 'Weekend Bingo',
      prize: 3000,
      cardPrice: 20,
      players: 74,
      maxPlayers: 100,
      startAt: new Date(),
      status: 'OPEN',
    },
  ];
}
