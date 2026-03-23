import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../services/user-service';
import { DeviceService } from '../services/device-service';
import { TABLE_CONFIG, TableConfig } from '../../config/tables.config';
import { GenericTableComponent } from '../generic-table/generic-table';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, GenericTableComponent],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table implements OnInit {
  item!: keyof TableConfig; // item è una chiave valida di TABLE_CONFIG
  data: any[] = [];
  columns: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private deviceService: DeviceService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit() {
    this.item = this.route.snapshot.paramMap.get('item') as keyof TableConfig;
    const config = TABLE_CONFIG[this.item];
    if (!config) {
      console.error('Config non trovata per:', this.item);
      return;
    }
    this.columns = [...config.columns];
    const service = this.getService(config.service);
    service.getAll().subscribe(
      (res: any[]) => {
        this.data = res;
        this.cdr.detectChanges();
      },
      (error) => {
        console.error('Errore durante il caricamento dei dati:', error);
      },
    );
  }
  getService(serviceName: string) {
    switch (serviceName) {
      case 'UserService':
        return this.userService;
      case 'DeviceService':
        return this.deviceService;
      default:
        throw new Error('Servizio non trovato');
    }
  }
}
