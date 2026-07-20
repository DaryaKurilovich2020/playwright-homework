import {Locator, Page} from "@playwright/test";

export class ToDoList {
    readonly root: Locator;
    readonly tasksList: Locator;

    constructor(root: Locator) {
        this.root = root;
        this.tasksList = this.root.getByTestId('todo-item');
    }

    async completeItem(item: string) {
        const itemLocator = this.getItemByName(item);
        await itemLocator.getByRole('checkbox').click();

    }

    async editItem(oldItem: string, newItem: string) {
        const taskLocator = this.getItemByName(oldItem);
        await taskLocator.dblclick();
        await taskLocator.getByRole('textbox').fill(newItem);
        await taskLocator.press('Enter');

    }

    getItemByName(item: string) {
        return this.tasksList.filter({hasText: item});
    }
}