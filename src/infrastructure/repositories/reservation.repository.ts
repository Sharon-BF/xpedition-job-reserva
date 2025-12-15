import { Pool } from 'pg';
import { Reservation } from "../../domain/entities/reservation.entity";
import { ReservationRepository } from "../../domain/repositories/reservation.repository";
import { Stock } from '../../domain/entities/stock.entity';

export class DatabaseReservationRepository implements ReservationRepository{
    constructor(
        private readonly pool: Pool
    ) {}

    async findPending(now: Date): Promise<Reservation[]> {
        const result = await this.pool.query(
            `
            SELECT id, quantity, status, expires_at, item_site_stock_id
            FROM reservations
            WHERE status = 'PENDING'
                AND expires_at <= $1
            `,
            [now]
        );

        return result.rows.map(row =>
            new Reservation(
                row.id,
                row.quantity,
                row.status,
                new Date(row.expires_at),
                row.item_site_stock_id
            )
        );
    }

    async updateExpired(reservation: Reservation): Promise<void> {
        await this.pool.query(
            `
            UPDATE reservations
            SET status = $1
            WHERE id = $2
            AND status = 'PENDING'
            `,
            [reservation.status, reservation.id]
        );
    }

    async findStock(id: string): Promise<Stock> {
        const result = await this.pool.query(
            `
            SELECT id, stock
            FROM item_site_stock
            WHERE id = $1
            `,
            [id]
        )

        if(result.rows.length === 0) {
            return null;
        }
        const row = result.rows[0];

        return new Stock(
            row.id,
            row.stock
        )
    }

    async updateStock(newStock:number, idStock: string): Promise<void> {
        await this.pool.query(
            `
            UPDATE item_site_stock
            SET stock = $1
            WHERE id = $2
            `,
            [newStock, idStock]
        );
    }

}