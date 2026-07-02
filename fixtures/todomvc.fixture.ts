import {test as base, Page} from '@playwright/test';

type MyFixtures = {
    todomvc: Page;
};

export const test = base.extend<MyFixtures>({
    todomvc: async ({page}, use) => {
        await page.goto('https://demo.playwright.dev/todomvc/');
        await use(page);
    },
});


export {expect} from '@playwright/test';