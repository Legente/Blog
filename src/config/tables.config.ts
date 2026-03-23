export const TABLE_CONFIG = {
  utenti: {
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'nome', label: 'Nome' },
      { key: 'email', label: 'Email' },
    ],
    service: 'UserService',
  },
  devices: {
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'nome', label: 'Cliente' },
      { key: 'totale', label: 'Totale €' },
    ],
    service: 'DeviceService',
  },
} as const;

export type TableConfig = typeof TABLE_CONFIG;