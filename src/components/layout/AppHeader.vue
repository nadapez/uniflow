<script setup lang="ts">
import {
    DropdownMenuRoot,
    DropdownMenuTrigger,
    DropdownMenuPortal,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
} from "reka-ui";
</script>

<template>
    <header class="app-header">
        <div class="brand">Knowledge Base</div>

        <DropdownMenuRoot>
            <DropdownMenuTrigger class="menu-trigger"> ☰ </DropdownMenuTrigger>

            <DropdownMenuPortal>
                <DropdownMenuContent
                    class="menu-content"
                    align="end"
                    :side-offset="8"
                >
                    <DropdownMenuItem class="menu-item">
                        Profile
                    </DropdownMenuItem>

                    <DropdownMenuItem class="menu-item">
                        Preferences
                    </DropdownMenuItem>

                    <DropdownMenuSeparator class="menu-separator" />

                    <DropdownMenuItem class="menu-item">
                        About
                    </DropdownMenuItem>

                    <DropdownMenuItem class="menu-item">
                        Sign out
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenuPortal>
        </DropdownMenuRoot>
    </header>
</template>

<style scoped>
.app-header {
    grid-area: header;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    background: var(--color-bg-default);

    border-bottom: 1px solid var(--color-border-card);
}

.brand {
    font-weight: 700;
    font-size: 17px;
}

.menu-trigger {
    border: 1px solid var(--color-border-card);
    border-radius: 6px;
    background: var(--color-bg-card);
    padding: 7px 11px;
    font-size: 19px;
    cursor: pointer;
}

:deep(.menu-content) {
    min-width: 180px;
    color: var(--color-text-menu, #222d);
    background: var(--color-bg-menu, #ccfd);
    padding: 5px;
    border: 1px solid var(--color-border-menu, #ddd);
    border-radius: 6px;
    box-shadow: 0 8px 20px rgb(0 0 0 / 10%);
    z-index: 200;
    font-family: "Inter", system-ui, sans-serif;
}

.menu-item {
    padding: 3px 5px;
    font-size: 13px;
    cursor: pointer;
    outline: none;
    background: transparent;

}

.menu-item[data-highlighted] {

    border: 1px solid rgba(50, 100, 50, 0.15);
    border-radius: 5px;
    margin: -1px;
    border-color: var(--color-border-menu-item-h, #777b);
}

.menu-separator {
    height: 1px;
    background: var(--color-border-card);
    margin: 5px;
}
</style>
