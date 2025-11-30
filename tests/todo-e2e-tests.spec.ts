import {TodoPage} from "./todo-page";
import {expect, test} from "@playwright/test";

let todoPage: TodoPage

test.beforeEach(async ({page}) => {
    await page.goto('https://todo-app.tallinn-learning.ee/');
    todoPage = new TodoPage(page);
});

test('verify creation of one task', async ({}) => {
    await todoPage.createTask()
    await expect(todoPage.taskItem).toHaveCount(1)
});

test('verify two tasks creation', async ({}) => {
    await todoPage.createTwoTask()
    await expect(todoPage.taskItem).toHaveCount(2)
});

test('verify creation of one task and mark it complete', async ({}) => {
    await todoPage.createTask()
    await todoPage.taskCompleted()
    await todoPage.activeTaskFilter()
    await expect(todoPage.taskItem).toHaveCount(0)
    await todoPage.completeTaskFilter()
    await expect(todoPage.taskItem).toHaveCount(1)
});

test('verify creation of one task and delete it', async ({}) => {
    await todoPage.createTask()
    await expect(todoPage.taskItem).toHaveCount(1)
    await todoPage.deleteTask()
    await expect(todoPage.taskItem).toHaveCount(0)
});

test('verify completed filter', async ({}) => {
    await todoPage.createTask()
    await todoPage.taskCompleted()
    await todoPage.completeTaskFilter()
    await expect(todoPage.taskItem).toHaveCount(1)
});

test('verify all filter', async ({}) => {
    await todoPage.createTwoTask()
    await todoPage.allTaskFilter()
    await expect(todoPage.taskItem).toHaveCount(2)
});

test('verify Active filter', async ({}) => {
    await todoPage.createTwoTask()
    await todoPage.activeTaskFilter()
    await expect(todoPage.taskItem).toHaveCount(2)
});

test('verify clear completed filter', async ({}) => {
    await todoPage.createTask()
    await expect(todoPage.taskItem).toHaveCount(1)
    await todoPage.taskCompleted()
    await todoPage.clearCompletedTask()
    await expect(todoPage.taskItem).toHaveCount(0)
});

test('verify creation of two task and delete only one', async ({}) => {
    await todoPage.createTwoTask()
    await expect(todoPage.taskItem).toHaveCount(2)
    await todoPage.deleteTask()
    await expect(todoPage.taskItem).toHaveCount(1)
});

test('verify creation of two task and filter one as completed and other as active', async ({}) => {
    await todoPage.createTwoTask()
    await expect(todoPage.taskItem).toHaveCount(2)
    await todoPage.taskCompleted()
    await todoPage.completeTaskFilter()
    await expect(todoPage.taskItem).toHaveCount(1)
    await todoPage.activeTaskFilter()
    await expect(todoPage.taskItem).toHaveCount(1)
});

// test.only('verify creation of two task and rename second task', async ({}) => {
//     await todoPage.createTwoTask()
//     await expect(todoPage.taskItem).toHaveCount(2)
//     await todoPage.renameTask()
//     await expect(todoPage.taskItem).toHaveCount(2)
// });