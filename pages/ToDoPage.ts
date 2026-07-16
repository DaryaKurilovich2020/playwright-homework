import {Locator, Page} from "@playwright/test";

export class ToDoPage {
    private readonly page: Page;
    readonly taskInput: Locator;
    readonly tasksList: Locator;
    readonly tasksCounter: Locator;
    readonly mainSection: Locator;
    readonly header: Locator;

    constructor(page: Page) {
        this.page = page;
        this.taskInput = page.getByRole('textbox', {name: 'What needs to be done?'});
        this.tasksList = page.getByTestId('todo-item');
        this.tasksCounter = page.getByTestId('todo-count');
        this.mainSection = page.locator('section.main');
        this.header = page.locator('h1');
    }

    async addItem(item: string) {
        await this.taskInput.fill(item);
        await this.page.keyboard.press('Enter');
    }

    async completeItem(item: string) {
        const itemLocator = this.getItemByName(item);
        await itemLocator.getByRole('checkbox').click();

    }

    async editItem(oldItem: string, newItem: string) {
        const taskLocator = this.getItemByName(oldItem);
        await taskLocator.dblclick();
        await taskLocator.getByRole('textbox').fill(newItem);
        await this.page.keyboard.press('Enter');

    }

    async switchToTab(tab: string) {
        await this.page.getByRole("link", {name: tab}).click();
    }

    getItemByName(item: string) {
        return this.tasksList.filter({hasText: item});
    }
}