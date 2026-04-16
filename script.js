// 待办事项应用主逻辑
class TodoApp {
    constructor() {
        this.todos = JSON.parse(localStorage.getItem('todos')) || [];
        this.currentFilter = { status: 'all', category: 'all', sort: 'created' };
        this.editingId = null;

        this.initElements();
        this.bindEvents();
        this.render();
        this.updateStats();
    }

    initElements() {
        // 表单元素
        this.todoInput = document.getElementById('todoInput');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.dueDateInput = document.getElementById('dueDateInput');
        this.categorySelect = document.getElementById('categorySelect');
        this.addBtn = document.getElementById('addBtn');

        // 筛选元素
        this.filterStatus = document.getElementById('filterStatus');
        this.filterCategory = document.getElementById('filterCategory');
        this.sortBy = document.getElementById('sortBy');

        // 列表和状态元素
        this.todoList = document.getElementById('todoList');
        this.emptyState = document.getElementById('emptyState');

        // 统计元素
        this.totalCount = document.getElementById('totalCount');
        this.completedCount = document.getElementById('completedCount');
        this.pendingCount = document.getElementById('pendingCount');

        // 模态框元素
        this.editModal = document.getElementById('editModal');
        this.editInput = document.getElementById('editInput');
        this.editPriority = document.getElementById('editPriority');
        this.editDueDate = document.getElementById('editDueDate');
        this.editCategory = document.getElementById('editCategory');
        this.saveEdit = document.getElementById('saveEdit');
        this.cancelEdit = document.getElementById('cancelEdit');
    }

    bindEvents() {
        // 添加待办事项
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });

        // 筛选和排序
        this.filterStatus.addEventListener('change', (e) => {
            this.currentFilter.status = e.target.value;
            this.render();
        });

        this.filterCategory.addEventListener('change', (e) => {
            this.currentFilter.category = e.target.value;
            this.render();
        });

        this.sortBy.addEventListener('change', (e) => {
            this.currentFilter.sort = e.target.value;
            this.render();
        });

        // 模态框事件
        this.saveEdit.addEventListener('click', () => this.saveEdit());
        this.cancelEdit.addEventListener('click', () => this.closeModal());
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) this.closeModal();
        });
    }

    addTodo() {
        const text = this.todoInput.value.trim();
        if (!text) return;

        const todo = {
            id: Date.now(),
            text: text,
            priority: this.prioritySelect.value,
            category: this.categorySelect.value,
            dueDate: this.dueDateInput.value || null,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.unshift(todo);
        this.saveToStorage();
        this.render();
        this.updateStats();

        // 清空表单
        this.todoInput.value = '';
        this.dueDateInput.value = '';
        this.todoInput.focus();
    }

    toggleComplete(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveToStorage();
            this.render();
            this.updateStats();
        }
    }

    deleteTodo(id) {
        if (confirm('确定要删除这个待办事项吗？')) {
            this.todos = this.todos.filter(t => t.id !== id);
            this.saveToStorage();
            this.render();
            this.updateStats();
        }
    }

    startEdit(id) {
        const todo = this.todos.find(t => t.id === id);
        if (!todo) return;

        this.editingId = id;
        this.editInput.value = todo.text;
        this.editPriority.value = todo.priority;
        this.editDueDate.value = todo.dueDate || '';
        this.editCategory.value = todo.category;
        this.editModal.classList.add('active');
        this.editInput.focus();
    }

    saveEdit() {
        const todo = this.todos.find(t => t.id === this.editingId);
        if (!todo) return;

        const newText = this.editInput.value.trim();
        if (!newText) return;

        todo.text = newText;
        todo.priority = this.editPriority.value;
        todo.dueDate = this.editDueDate.value || null;
        todo.category = this.editCategory.value;

        this.saveToStorage();
        this.render();
        this.updateStats();
        this.closeModal();
    }

    closeModal() {
        this.editModal.classList.remove('active');
        this.editingId = null;
    }

    getFilteredAndSortedTodos() {
        let filtered = this.todos.filter(todo => {
            // 状态筛选
            if (this.currentFilter.status === 'pending' && todo.completed) return false;
            if (this.currentFilter.status === 'completed' && !todo.completed) return false;

            // 分类筛选
            if (this.currentFilter.category !== 'all' && todo.category !== this.currentFilter.category) return false;

            return true;
        });

        // 排序
        filtered.sort((a, b) => {
            switch (this.currentFilter.sort) {
                case 'priority':
                    const priorityOrder = { high: 3, medium: 2, low: 1 };
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                case 'dueDate':
                    if (!a.dueDate && !b.dueDate) return 0;
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                case 'created':
                default:
                    return new Date(b.createdAt) - new Date(a.createdAt);
            }
        });

        return filtered;
    }

    formatDueDate(dueDate) {
        if (!dueDate) return '';

        const date = new Date(dueDate);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // 重置时间为同一天以便比较
        today.setHours(0, 0, 0, 0);
        tomorrow.setHours(0, 0, 0, 0);
        date.setHours(0, 0, 0, 0);

        const diffTime = date - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) {
            return `逾期 ${Math.abs(diffDays)} 天`;
        } else if (diffDays === 0) {
            return '今天到期';
        } else if (diffDays === 1) {
            return '明天到期';
        } else {
            return `${diffDays} 天后到期`;
        }
    }

    isOverdue(dueDate) {
        if (!dueDate) return false;
        const date = new Date(dueDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        date.setHours(0, 0, 0, 0);
        return date < today;
    }

    renderTodoItem(todo) {
        const overdue = this.isOverdue(todo.dueDate);
        const dueDateText = this.formatDueDate(todo.dueDate);

        return `
            <div class="todo-item ${todo.priority} ${todo.completed ? 'completed' : ''}">
                <div class="todo-header">
                    <input type="checkbox" class="todo-checkbox"
                           ${todo.completed ? 'checked' : ''}
                           onchange="app.toggleComplete(${todo.id})">
                    <div class="todo-content">
                        <div class="todo-text">${this.escapeHtml(todo.text)}</div>
                        <div class="todo-meta">
                            <span class="todo-category">${todo.category}</span>
                            <span class="todo-priority">${{
                                'high': '🔴 高优先级',
                                'medium': '🟡 中优先级',
                                'low': '🟢 低优先级'
                            }[todo.priority]}</span>
                            ${todo.dueDate ?
                                `<span class="todo-due-date ${overdue ? 'overdue' : ''}">
                                    📅 ${dueDateText}
                                </span>` : ''
                            }
                        </div>
                    </div>
                    <div class="todo-actions">
                        <button class="edit-btn" onclick="app.startEdit(${todo.id})">✏️</button>
                        <button class="delete-btn" onclick="app.deleteTodo(${todo.id})">🗑️</button>
                    </div>
                </div>
            </div>
        `;
    }

    render() {
        const filteredTodos = this.getFilteredAndSortedTodos();

        if (filteredTodos.length === 0) {
            this.todoList.innerHTML = '';
            this.emptyState.style.display = this.todos.length === 0 ? 'block' : 'none';
        } else {
            this.todoList.innerHTML = filteredTodos.map(todo => this.renderTodoItem(todo)).join('');
            this.emptyState.style.display = 'none';
        }
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const pending = total - completed;

        this.totalCount.textContent = `总计: ${total}`;
        this.completedCount.textContent = `已完成: ${completed}`;
        this.pendingCount.textContent = `待完成: ${pending}`;
    }

    saveToStorage() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// 全局应用实例
let app;

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    app = new TodoApp();
});

// 添加一些示例数据（仅在没有数据时）
if (!localStorage.getItem('todos')) {
    const sampleTodos = [
        {
            id: 1,
            text: '学习JavaScript基础知识',
            priority: 'high',
            category: '学习',
            dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // 明天
            completed: false,
            createdAt: new Date().toISOString()
        },
        {
            id: 2,
            text: '完成项目报告',
            priority: 'medium',
            category: '工作',
            dueDate: new Date(Date.now() + 172800000).toISOString().split('T')[0], // 后天
            completed: false,
            createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
            id: 3,
            text: '购买生活用品',
            priority: 'low',
            category: '生活',
            dueDate: null,
            completed: true,
            createdAt: new Date(Date.now() - 172800000).toISOString()
        }
    ];
    localStorage.setItem('todos', JSON.stringify(sampleTodos));
}