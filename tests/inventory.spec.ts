import test, { expect } from "@playwright/test"
import users from "../fixtures/users.json"
import { LoginPage } from "../pages/LoginPage"
import { InventoryPage } from "../pages/InventoryPage"
import { Navigation } from "../pages/Navigation"

let loginPage: LoginPage
let inventoryPage: InventoryPage
let navigation: Navigation

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    inventoryPage = new InventoryPage(page)
    navigation = new Navigation(page)

    // Navigate to SauceDemo
    await navigation.navigateToUrl("")
    await loginPage.assertLoginPageTitle("Swag Labs")

    // Login
    await loginPage.fillLoginForm(users.validUser.username, users.validUser.password)
    await loginPage.clickLoginButton()
    await inventoryPage.assertInventoryPageTitle('Products')
})

test.describe("Inventory page verification", async () => {
    test("Verify all products are visible", async ({ page }) => {
        await inventoryPage.verifyAllProductsVisible(6)
    })
})

test.describe("Inventory page validation", () => {
    test.only("Product name should match in inventory and cart page", async ({ page }) => {

    const inventoryName = await inventoryPage.getFirstProductName()
    const inventoryDesc = await inventoryPage.getFirstProductDescription()

    await inventoryPage.addFirstProductToCart()
    await inventoryPage.goToCart()

    const cartName = await inventoryPage.getCartProductName()
    const cartDesc = await inventoryPage.getCartProductDescription()

    expect(cartName).toBe(inventoryName)
    expect(cartDesc).toBe(inventoryDesc)
})
})

test.describe("Sorting tests", () => {
    test("Sort inventory items - Low to High", async ({ page }) => {
        await inventoryPage.verifyInventoryPageUrl('inventory.html')
        await inventoryPage.selectOptionFromDropdown('lohi')
        await inventoryPage.validateSorting()
    })

    // TODO: Implement other soring tests

    test.only("Sort inventory items - A to Z", async ({ page }) => {
        await inventoryPage.verifyInventoryPageUrl('inventory.html')
        await inventoryPage.selectOptionFromDropdown('az')
        await inventoryPage.validateSortingAZ()
    })
})

test.describe("Adding products to cart", () => {
    test('Add all product to cart', async () => {
        await inventoryPage.addAllProductsToCart()
        await inventoryPage.goToCart()
    })
})

