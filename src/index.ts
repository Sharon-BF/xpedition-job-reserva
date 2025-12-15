import 'dotenv/config';
import { pool } from "./infrastructure/config/databaseConnection";
import { ExpiredReservationUseCase } from "./application/usecases/reservation.usecase";
import { DatabaseReservationRepository } from "./infrastructure/repositories/reservation.repository"

const repository = new DatabaseReservationRepository(pool);
const useCase = new ExpiredReservationUseCase(repository);

export const init = async(): Promise<void> => {
    const expired = await useCase.execute();
    console.log(`${expired} reservas actualizadas`);
}

init();