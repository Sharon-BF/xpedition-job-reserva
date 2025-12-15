export type ReservationStatus = 'PENDING' | 'CONFIRMED' | 'EXPIRED';

export class Reservation {
    constructor(
        public readonly id: string,
        public quantity: number,
        public status: ReservationStatus,
        public readonly expiredAt: Date,
        public readonly idSiteStock: string
    ) {}

    expire(now: Date): boolean {
        if( this.status === 'PENDING' && this.expiredAt <= now ){
            this.status = 'EXPIRED';
            return true;
        }
        return false;
    }
}