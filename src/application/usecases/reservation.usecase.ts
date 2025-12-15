import { ReservationRepository } from "../../domain/repositories/reservation.repository";

export class ExpiredReservationUseCase {
  constructor(private readonly repository: ReservationRepository) {}

  async execute(): Promise<number> {
    const now = new Date();
    let expired = 0;
    const reservations = await this.repository.findPending(now);

    for (const reservation of reservations) {
      if (reservation.expire(now)) {
        const stock = await this.repository.findStock(reservation.idSiteStock);
        stock.addStock(reservation.quantity);

        await Promise.all([
          this.repository.updateExpired(reservation),
          this.repository.updateStock(
            stock.getStock(),
            reservation.idSiteStock
          ),
        ]);
        expired++;
      }
    }

    return expired;
  }
}
