import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-generic-table',
  imports: [NgFor],
  standalone: true,
  template: `
    <table>
      <thead>
        <tr>
          <th *ngFor="let col of columns">
            {{ col.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let row of data">
          <td *ngFor="let col of columns">
            {{ row[col.key] }}
          </td>
        </tr>
      </tbody>
    </table>
  `,
  styleUrls: ['./generic-table.css'],
})
export class GenericTableComponent {
  @Input() columns: any[] = [];
  @Input() data: any[] = [];
}