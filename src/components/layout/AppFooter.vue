<template>
    <footer class="app-footer">
        <span>My Application © 2026</span>
        <span>Version 1.0.0</span>
    </footer>
</template>

<style scoped>
.app-footer {
    grid-area: footer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    background: var(--color-bg-default);
    border-top: 1px solid var(--color-border-card);
    color: var(--color-text-secondary);
    font-size: 12px;
}
</style>
