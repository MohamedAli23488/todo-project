import type {Locator, Page} from "@playwright/test";

export class TodoPage {
    readonly textBox: Locator
    readonly taskItem: Locator
    readonly allFilter: Locator
    readonly activeFilter: Locator
    readonly completedFilter: Locator
    readonly clearCompletedButton: Locator
    readonly taskToggle: Locator
    readonly deleteIcon: Locator
    readonly task1toggle: Locator

    constructor(page: Page) {
        this.textBox = page.getByTestId('text-input');
        this.taskItem = page.getByTestId('todo-item-label');
        this.allFilter = page.getByRole('link', {name: 'All'});
        this.activeFilter = page.getByRole('link', {name: 'Active'});
        this.completedFilter = page.getByRole('link', {name: 'Completed'});
        this.clearCompletedButton = page.getByRole('button', {name: 'Clear completed'});
        this.taskToggle = page.getByTestId('todo-item-toggle');
        this.deleteIcon = page.getByRole('button', {name: '×'});
        this.task1toggle = page.getByRole('listitem').filter({hasText: 'task1'}).getByTestId('todo-item-toggle')
    }

    async createTask() {
        await this.textBox.fill('task1')
        await this.textBox.press('Enter')
        return this.taskItem
    }

    async createTwoTask() {
        await this.textBox.fill('task1')
        await this.textBox.press('Enter')
        await this.textBox.fill('task2')
        await this.textBox.press('Enter')
        return this.taskItem
    }

    async taskCompleted() {
        const task = this.taskItem.filter({hasText: 'task1'});
        await this.task1toggle.click();
        return task;
    }

    async deleteTask() {
        const task = this.taskItem.filter({hasText: 'task1'})
        await task.hover();
        await this.deleteIcon.click();
    }

    async completeTaskFilter() {
        await this.completedFilter.click()
    }

    async allTaskFilter() {
        await this.allFilter.click()
    }

    async activeTaskFilter() {
        await this.activeFilter.click()
    }

    async clearCompletedTask() {
        await this.clearCompletedButton.click()
    }

    async renameTask() {
        const task2 = this.taskItem.filter({hasText: 'task1'});
        await task2.dblclick();
        await task2.press('Control+A');
        await task2.press('Backspace');
        await task2.fill('Newtask2')
        await task2.press('Enter');
        return task2;
    }
}