
export class Stock{
    constructor(
        public readonly id: string,
        private stock: number,
    ) {}

    addStock(quantity: number): void {
        this.stock += quantity;
    }

    getStock(): number{
        return this.stock;
    }
}