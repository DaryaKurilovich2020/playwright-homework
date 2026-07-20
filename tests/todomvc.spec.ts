import {test, expect} from '../fixtures/todomvc.fixture'
import {TODO_DATA} from '../test-data/todomvc.testdata';

test.describe('TodoMVC tests with POM', () => {
    test('should load correctly', async ({todoPage}) => {
        await expect(todoPage.header).toHaveText('todos');
        await expect(todoPage.taskInput).toBeVisible();
    });

    test('should add multiple tasks', async ({todoPage}) => {
        const tasks = TODO_DATA.defaultTasks;
        const tasksCount = tasks.length;
        const tasksCountRegExp = new RegExp(`^${tasksCount} items? left$`);

        for (const item of tasks) {
            await todoPage.addItem(item);
        }
        const tasksList = todoPage.todoList.tasksList;

        await expect(tasksList).toHaveCount(tasks.length);
        await expect(tasksList).toHaveText(tasks);

        await expect(todoPage.tasksCounter).toHaveText(tasksCountRegExp);
    });

    test('should set completed status to marked task and correctly filter tasks', async ({todoPage}) => {
        const tasks = TODO_DATA.defaultTasks;

        for (const item of tasks) {
            await todoPage.addItem(item);
        }

        const firstTask = tasks[0];
        const activeTasks = tasks.slice(1);

        const firstItemLocator = todoPage.todoList.getItemByName(firstTask);

        await todoPage.todoList.completeItem(firstTask);

        await expect(firstItemLocator).toHaveClass(/completed/);

        const tasksList = todoPage.todoList.tasksList;

        await todoPage.switchToTab('Active');
        await expect(tasksList).toHaveCount(activeTasks.length);
        await expect(tasksList).toHaveText(activeTasks);

        await todoPage.switchToTab('All');
        await expect(tasksList).toHaveCount(tasks.length);
        await expect(tasksList).toHaveText(tasks);
    });

    test('should edit existing task', async ({todoPage}) => {
        const oldTask = TODO_DATA.editing.oldName;
        const updatedTask = TODO_DATA.editing.newName;

        await todoPage.addItem(oldTask);
        await todoPage.todoList.editItem(oldTask, updatedTask);

        await expect(todoPage.todoList.getItemByName(updatedTask)).toBeVisible();
        await expect(todoPage.todoList.getItemByName(updatedTask)).toHaveText(updatedTask);
    });

    test('should save application state', async ({page, todoPage, context}) => {
        const tasksNames = TODO_DATA.persistentTasks;

        for (const item of tasksNames) {
            await todoPage.addItem(item);
        }

        const firstTask = tasksNames[0];
        const firstItemLocator = todoPage.todoList.getItemByName(firstTask);

        await todoPage.todoList.completeItem(firstTask);
        await expect(firstItemLocator).toHaveClass(/completed/);

        await context.storageState({path: 'storageState.json'});
        await page.reload();

        const tasksList = todoPage.todoList.tasksList;

        await expect(tasksList).toHaveCount(tasksNames.length);
        await expect(tasksList).toHaveText(tasksNames);
        await expect(firstItemLocator).toHaveClass(/completed/);
    });

    test('should match screenshot', async ({todoPage}) => {
        const tasks = TODO_DATA.persistentTasks;

        for (const item of tasks) {
            await todoPage.addItem(item);
        }

        const firstTask = tasks[0];
        const firstItemLocator = todoPage.todoList.getItemByName(firstTask);
        await todoPage.todoList.completeItem(firstTask);
        await expect(firstItemLocator).toHaveClass(/completed/);

        await expect(todoPage.mainSection).toHaveScreenshot();
    });
});


test.describe('ToDoMvc mobile tests', () => {
    test.use({
        viewport: {width: 390, height: 844}
    });

    test('should display tasks correctly on mobile', async ({todoPage}) => {
        const tasksNames = TODO_DATA.mobileTasks;

        for (const item of tasksNames) {
            await todoPage.addItem(item);
        }

        const tasksList = todoPage.todoList.tasksList;

        await expect(tasksList).toHaveCount(tasksNames.length);
        await expect(tasksList).toHaveText(tasksNames);

        await expect(todoPage.mainSection).toHaveScreenshot();
    })
});