import {test as base} from '@playwright/test';
import {ToDoPage} from "../pages/ToDoPage";

type MyFixtures = {
    todoPage: ToDoPage;
};

export const test = base.extend<MyFixtures>({
    todoPage: async ({page}, use) => {
        const todoPage = new ToDoPage(page);
        await page.goto('/todomvc');
        await use(todoPage);
    },
});


export {expect} from '@playwright/test';