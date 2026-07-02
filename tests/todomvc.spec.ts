import {test, expect} from '../fixtures/todomvc.fixture'

test.describe('ToDoMvc web tests', () => {
    test('should load correctly', async ({todomvc}) => {
        await expect(todomvc.locator("h1")).toHaveText('todos');
        await expect(todomvc.getByRole('textbox', {name: 'What needs to be done?'})).toBeVisible();
    });

    test('should add multiple tasks', async ({todomvc}) => {
        let tasks = ['Learn Playwright', 'Write API tests', 'Review homework'];
        let tasksCount = tasks.length;
        let tasksCountRegExp = new RegExp(`^${tasksCount} items? left$`);
        let taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (let item of tasks) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        let tasksList = todomvc.locator('//li[@data-testid="todo-item"]');

        await expect(tasksList).toHaveCount(tasks.length);
        await expect(tasksList).toHaveText(tasks);

        let taskCounter = todomvc.locator('//span[@data-testid="todo-count"]');
        await expect(taskCounter).toHaveText(tasksCountRegExp);
    });

    test('should set completed status to marked task and correctly filter tasks', async ({todomvc}) => {
        let tasks = ['Learn Playwright', 'Write API tests', 'Review homework'];
        let taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (let item of tasks) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        let firstTask = tasks[0];
        let activeTasks = tasks.slice(1);

        let firstItemLocator = todomvc.getByTestId('todo-item').filter({hasText: firstTask});

        await firstItemLocator.locator('input.toggle').click();

        await expect(firstItemLocator).toHaveClass(/completed/);

        let tasksList = todomvc.locator('//li[@data-testid="todo-item"]');

        await todomvc.getByRole("link", {name: 'Active'}).click();
        await expect(tasksList).toHaveCount(activeTasks.length);
        await expect(tasksList).toHaveText(activeTasks);

        await todomvc.getByRole("link", {name: 'All'}).click();
        await expect(tasksList).toHaveCount(tasks.length);
        await expect(tasksList).toHaveText(tasks);
    });

    test('should edit existing task', async ({todomvc}) => {
        let oldTask = 'Old task name';
        let updatedTask = 'Updated task name';

        await todomvc.getByRole('textbox', {name: 'What needs to be done?'}).fill(oldTask);
        await todomvc.keyboard.press('Enter');

        let taskLocator = todomvc.getByTestId('todo-item');

        await taskLocator.locator('label').dblclick();
        await taskLocator.locator('input.edit').fill(updatedTask);
        await todomvc.keyboard.press('Enter');

        await expect(taskLocator).toBeVisible();
        await expect(taskLocator).toHaveText(updatedTask);
    });

    test('should save application state', async ({todomvc, context}) => {
        let tasksNames = ['Persistent task 1', 'Persistent task 2'];
        let taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (let item of tasksNames) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        let firstTask = tasksNames[0];
        let firstItemLocator = todomvc.getByTestId('todo-item').filter({hasText: firstTask});

        await firstItemLocator.locator('input.toggle').click();
        await expect(firstItemLocator).toHaveClass(/completed/);

        await context.storageState({path: 'storageState.json'});
        await todomvc.reload();

        let tasksList = todomvc.locator('//li[@data-testid="todo-item"]');

        await expect(tasksList).toHaveCount(tasksNames.length);
        await expect(tasksList).toHaveText(tasksNames);
        await expect(firstItemLocator).toHaveClass(/completed/);
    });

    test('should match screenshot', async ({todomvc}) => {
        let tasks = ['Learn Playwright', 'Write API tests', 'Review homework'];
        let taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (let item of tasks) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        let firstTask = tasks[0];

        let firstItemLocator = todomvc.getByTestId('todo-item').filter({hasText: firstTask});

        await firstItemLocator.locator('input.toggle').click();
        await expect(firstItemLocator).toHaveClass(/completed/);

        let tasksSection = todomvc.locator('section.main');
        await expect(tasksSection).toHaveScreenshot();
    });
});


test.describe('ToDoMvc mobile tests', () => {
    test.use({
        viewport: { width: 390, height: 844 }
    });

    test('should display tasks correctly on mobile', async ({todomvc}) => {
        let tasksNames = ['Mobile task 1', 'Mobile task 2'];
        let taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (let item of tasksNames) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        let tasksList = todomvc.locator('//li[@data-testid="todo-item"]');

        await expect(tasksList).toHaveCount(tasksNames.length);
        await expect(tasksList).toHaveText(tasksNames);

        let tasksSection = todomvc.locator('section.main');
        await expect(tasksSection).toHaveScreenshot();
    })
});