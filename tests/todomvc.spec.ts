import {test, expect} from '../fixtures/todomvc.fixture'
import {TODO_DATA} from './todomvc.testdata';

test.describe('ToDoMvc web tests', () => {
    test('should load correctly', async ({todomvc}) => {
        await expect(todomvc.locator("h1")).toHaveText('todos');
        await expect(todomvc.getByRole('textbox', {name: 'What needs to be done?'})).toBeVisible();
    });

    test('should add multiple tasks', async ({todomvc}) => {
        const tasks = TODO_DATA.defaultTasks;
        const tasksCount = tasks.length;
        const tasksCountRegExp = new RegExp(`^${tasksCount} items? left$`);
        const taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (const item of tasks) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        const tasksList = todomvc.getByTestId('todo-item');

        await expect(tasksList).toHaveCount(tasks.length);
        await expect(tasksList).toHaveText(tasks);

        const taskCounter = todomvc.getByTestId('todo-count');
        await expect(taskCounter).toHaveText(tasksCountRegExp);
    });

    test('should set completed status to marked task and correctly filter tasks', async ({todomvc}) => {
        const tasks = TODO_DATA.defaultTasks;
        const taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (const item of tasks) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        const firstTask = tasks[0];
        const activeTasks = tasks.slice(1);

        const firstItemLocator = todomvc.getByTestId('todo-item').filter({hasText: firstTask});

        await firstItemLocator.locator('input.toggle').click();

        await expect(firstItemLocator).toHaveClass(/completed/);

        const tasksList = todomvc.getByTestId('todo-item');

        await todomvc.getByRole("link", {name: 'Active'}).click();
        await expect(tasksList).toHaveCount(activeTasks.length);
        await expect(tasksList).toHaveText(activeTasks);

        await todomvc.getByRole("link", {name: 'All'}).click();
        await expect(tasksList).toHaveCount(tasks.length);
        await expect(tasksList).toHaveText(tasks);
    });

    test('should edit existing task', async ({todomvc}) => {
        const oldTask = TODO_DATA.editing.oldName;
        const updatedTask = TODO_DATA.editing.newName;

        await todomvc.getByRole('textbox', {name: 'What needs to be done?'}).fill(oldTask);
        await todomvc.keyboard.press('Enter');

        const taskLocator = todomvc.getByTestId('todo-item');

        await taskLocator.locator('label').dblclick();
        await taskLocator.locator('input.edit').fill(updatedTask);
        await todomvc.keyboard.press('Enter');

        await expect(taskLocator.filter()).toBeVisible();
        await expect(taskLocator).toHaveText(updatedTask);
    });

    test('should save application state', async ({todomvc, context}) => {
        const tasksNames = TODO_DATA.persistentTasks;
        const taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (const item of tasksNames) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        const firstTask = tasksNames[0];
        const firstItemLocator = todomvc.getByTestId('todo-item').filter({hasText: firstTask});

        await firstItemLocator.locator('input.toggle').click();
        await expect(firstItemLocator).toHaveClass(/completed/);

        await context.storageState({path: 'storageState.json'});
        await todomvc.reload();

        const tasksList = todomvc.getByTestId('todo-item');

        await expect(tasksList).toHaveCount(tasksNames.length);
        await expect(tasksList).toHaveText(tasksNames);
        await expect(firstItemLocator).toHaveClass(/completed/);
    });

    test('should match screenshot', async ({todomvc}) => {
        const tasks = TODO_DATA.persistentTasks;
        const taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (const item of tasks) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        const firstTask = tasks[0];

        const firstItemLocator = todomvc.getByTestId('todo-item').filter({hasText: firstTask});

        await firstItemLocator.locator('input.toggle').click();
        await expect(firstItemLocator).toHaveClass(/completed/);

        const tasksSection = todomvc.locator('section.main');
        await expect(tasksSection).toHaveScreenshot();
    });
});


test.describe('ToDoMvc mobile tests', () => {
    test.use({
        viewport: {width: 390, height: 844}
    });

    test('should display tasks correctly on mobile', async ({todomvc}) => {
        const tasksNames = TODO_DATA.mobileTasks;
        const taskInput = todomvc.getByRole('textbox', {name: 'What needs to be done?'});

        for (const item of tasksNames) {
            await taskInput.fill(item);
            await todomvc.keyboard.press('Enter');
        }

        const tasksList = todomvc.getByTestId('todo-item');

        await expect(tasksList).toHaveCount(tasksNames.length);
        await expect(tasksList).toHaveText(tasksNames);

        const tasksSection = todomvc.locator('section.main');
        await expect(tasksSection).toHaveScreenshot();
    })
});