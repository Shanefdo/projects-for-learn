import { Page, Locator } from "@playwright/test";

export class ProductsPage {

  static readonly PRODUCTS_PAGE_NAVIGATION = '[id="HeaderMenu-products"]';
  static readonly PRODUCTS_PAGE_TITLE = '.collection-hero__title';
  static readonly PRODUCTS_PAGE_DECREASE_BUTTON = '[name="minus"]';
  static readonly PRODUCTS_PAGE_INCREASE_BUTTON = '[name="plus"]';
  static readonly PRODUCTS_PAGE_QUANTITY_INPUT = '.quantity__input[type="number"]';

  readonly page: Page;
  readonly productsPageNavigation: Locator;
  readonly productsPageTitle: Locator;
  readonly productsPageItem: Locator;
  readonly productsPageItemImage: Locator;
  readonly productsPageItemIncrementButton: Locator;
  readonly productsPageItemDecrementButton: Locator;
  readonly productsPageItemCount: Locator;
  readonly productsPageItemInformation: Locator;
  readonly productsPageItemInformationHeading: Locator;
  readonly productsPageDecreaseButton: Locator;
  readonly productsPageIncreaseButton: Locator;
  readonly productsPageQuantityInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsPageNavigation = page.locator(ProductsPage.PRODUCTS_PAGE_NAVIGATION);
    this.productsPageTitle = page.locator(ProductsPage.PRODUCTS_PAGE_TITLE);
    this.productsPageItem = page.locator('#product-grid').locator('li').nth(0);
    this.productsPageItemImage = page.locator('.card__media').first();
    this.productsPageItemIncrementButton = page.locator('button').filter({ hasText: 'Increase quantity for Default Title' }).first();
    this.productsPageItemDecrementButton = page.locator('button').filter({ hasText: 'Decrease quantity for Default Title' }).first();
    this.productsPageItemCount = page.locator('.quantity__input').first();
    this.productsPageItemInformation = page.locator('h3.card__heading.h5').first();
    this.productsPageItemInformationHeading = page.locator('h1:visible');
    this.productsPageDecreaseButton = page.locator(ProductsPage.PRODUCTS_PAGE_DECREASE_BUTTON);
    this.productsPageIncreaseButton = page.locator(ProductsPage.PRODUCTS_PAGE_INCREASE_BUTTON);
    this.productsPageQuantityInput = page.locator(ProductsPage.PRODUCTS_PAGE_QUANTITY_INPUT);
  }
}