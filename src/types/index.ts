export interface Order {
  id: number;
  flavor: string;
  name: string;
}

export interface OrderBatch {
  orderNumber: number;
  items: Order[];
  confirmedAt: number;
}
