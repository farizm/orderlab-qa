import type { Locator, Page } from '@playwright/test';

export class OrdersPage {
  readonly page: Page;
  readonly confirmationBanner: Locator;
  readonly orderNumber: Locator;
  readonly orderStatus: Locator;
  readonly orderNumbers: Locator;

  constructor(page: Page) {
    this.page = page;
    this.confirmationBanner = page.getByRole('status');
    this.orderNumber = this.confirmationBanner.getByTestId('order-number');
    this.orderStatus = this.confirmationBanner.getByTestId('order-status');
    this.orderNumbers = page.getByTestId('order-number');
  }

  orderRow(orderId: string): Locator {
    const matchingOrderNumber = this.orderNumbers.filter({ hasText: orderId });

    return this.page.getByRole('listitem').filter({
      has: matchingOrderNumber,
    });
  }

  historyOrderNumber(orderId: string): Locator {
    return this.orderRow(orderId).getByTestId('order-number');
  }

  historyOrderStatus(orderId: string): Locator {
    return this.orderRow(orderId).getByTestId('order-status');
  }

  historyOrderSubtotal(orderId: string): Locator {
    return this.orderRow(orderId)
      .getByText('Subtotal', { exact: true })
      .locator('..')
      .getByText(/^\$\d+\.\d{2}$/);
  }

  async confirmedOrderId(): Promise<string> {
    const orderId = (await this.orderNumber.textContent())?.trim();

    if (!orderId) {
      throw new Error('Order confirmation did not include an order ID');
    }

    return orderId;
  }
}
