import { Reservation } from "../entities/reservation.entity";
import { Stock } from "../entities/stock.entity";

export interface ReservationRepository {
    findPending(now: Date): Promise<Reservation[]>;
    updateExpired(reservation: Reservation): Promise<void>;
    findStock(id: string): Promise<Stock>;
    updateStock(newStock:number,idStock:string): Promise<void>;
}