const state = {
    title: "Redesign the onboarding flow",
    description: "Revamp the new user onboarding screens to improve conversion and reduce drop off. Include user testing sessions and feedback iteration cycles before final sign off.",
    priority: "High",
    status: "In Progress",
    dueDate: new Date('2026-04-18T18:00:00Z'),
    isEditing: false,
    isExpanded: false
};

const card = document.querySelector('[data-testid="test-todo-card"]');
const viewMode = document.getElementById('todo-view-mode');
const editForm = document.getElementById('todo-edit-mode');
const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const statusControl = document.querySelector('[data-testid="test-todo-status-control"]');
const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');

function render() {
    document.querySelector('[data-testid="test-todo-title"]').textContent = state.title;
    const descEl = document.querySelector('[data-testid="test-todo-description"]');
    descEl.textContent = state.description;

    statusControl.value = state.status;
    checkbox.checked = (state.status === "Done");
    card.classList.toggle('is-done', state.status === "Done");
    document.getElementById('todo-title-text').classList.toggle('done', state.status === "Done");

    const indicator = document.querySelector('[data-testid="test-todo-priority-indicator"]');
    indicator.className = `priority-indicator priority-${state.priority.toLowerCase()}`;
    document.querySelector('[data-testid="test-todo-priority"]').textContent = state.priority;

    document.querySelector('[data-testid="test-todo-due-date"]').textContent = `Due ${state.dueDate.toLocaleDateString()}`;
    updateRelativeTime();

    const expandBtn = document.querySelector('[data-testid="test-todo-expand-toggle"]');
    descEl.classList.toggle('collapsed', !state.isExpanded);
    expandBtn.textContent = state.isExpanded ? "Show Less" : "Show More";
    expandBtn.setAttribute('aria-expanded', state.isExpanded);

    viewMode.classList.toggle('hidden', state.isEditing);
    editForm.classList.toggle('hidden', !state.isEditing);
    
    if (state.isEditing) {
        document.getElementById('edit-title').focus();
    }
}

function updateRelativeTime() {
    const timeEl = document.getElementById('time-remaining');
    const overdueInd = document.querySelector('[data-testid="test-todo-overdue-indicator"]');
    
    if (state.status === "Done") {
        timeEl.textContent = "Completed";
        overdueInd.classList.add('hidden');
        return;
    }

    const now = new Date();
    const diff = state.dueDate - now;
    const abs = Math.abs(diff);
    const isOverdue = diff < 0;

    const mins = Math.floor(abs / 60000);
    const hours = Math.floor(mins / 60);
    const days = Math.floor(hours / 24);

    let str = "";
    if (days > 0) str = `${isOverdue ? 'Overdue by' : 'Due in'} ${days} day${days > 1 ? 's' : ''}`;
    else if (hours > 0) str = `${isOverdue ? 'Overdue by' : 'Due in'} ${hours} hour${hours > 1 ? 's' : ''}`;
    else str = `${isOverdue ? 'Overdue by' : 'Due in'} ${mins} minute${mins !== 1 ? 's' : ''}`;

    timeEl.textContent = str;
    overdueInd.classList.toggle('hidden', !isOverdue);
}


checkbox.addEventListener('change', (e) => {
    state.status = e.target.checked ? "Done" : "Pending";
    render();
});

statusControl.addEventListener('change', (e) => {
    state.status = e.target.value;
    render();
});

editBtn.addEventListener('click', () => {
    state.isEditing = true;
    document.getElementById('edit-title').value = state.title;
    document.getElementById('edit-desc').value = state.description;
    document.getElementById('edit-priority').value = state.priority;
    document.getElementById('edit-due').value = state.dueDate.toISOString().slice(0,16);
    render();
});

document.querySelector('[data-testid="test-todo-cancel-button"]').addEventListener('click', () => {
    state.isEditing = false;
    render();
    editBtn.focus(); 
});

editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.title = document.getElementById('edit-title').value;
    state.description = document.getElementById('edit-desc').value;
    state.priority = document.getElementById('edit-priority').value;
    state.dueDate = new Date(document.getElementById('edit-due').value);
    state.isEditing = false;
    render();
    editBtn.focus();
});

document.querySelector('[data-testid="test-todo-expand-toggle"]').addEventListener('click', () => {
    state.isExpanded = !state.isExpanded;
    render();
});

render();
setInterval(updateRelativeTime, 30000); 