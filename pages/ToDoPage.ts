import {Locator, Page} from "@playwright/test";
import {ToDoList} from "../components/ToDoList";

export class ToDoPage {
    private readonly page: Page;
    readonly taskInput: Locator;
    readonly tasksCounter: Locator;
    readonly mainSection: Locator;
    readonly header: Locator;
    readonly todoList: ToDoList;

    constructor(page: Page) {
        this.page = page;
        this.taskInput = page.getByRole('textbox', {name: 'What needs to be done?'});
        this.tasksCounter = page.getByTestId('todo-count');
        this.mainSection = page.locator('section.main');
        this.header = page.locator('h1');
        this.todoList = new ToDoList(page.locator('ul.todo-list'));
    }

    async addItem(item: string) {
        await this.taskInput.fill(item);
        await this.page.keyboard.press('Enter');
    }

    async switchToTab(tab: string) {
        await this.page.getByRole("link", {name: tab}).click();
    }
}