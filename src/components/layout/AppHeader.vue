
<script setup lang="ts">
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator
} from 'reka-ui'
</script>

<template>
  <header class="app-header">
    <div class="brand">
      Knowledge Base
    </div>

    <DropdownMenuRoot>
      <DropdownMenuTrigger class="menu-trigger">
        ☰
      </DropdownMenuTrigger>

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
  background: white;
  border-bottom: 1px solid #e2e8f0;
}

.brand {
  font-weight: 700;
  font-size: 17px;
}

.menu-trigger {
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  padding: 7px 11px;
  font-size: 19px;
  cursor: pointer;
}

.menu-content {
  min-width: 180px;
  padding: 5px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0 8px 20px rgb(0 0 0 / 10%);
  z-index: 200;
}

.menu-item {
  padding: 9px 12px;
  font-size: 13px;
  border-radius: 4px;
  cursor: pointer;
  outline: none;
}

.menu-item[data-highlighted] {
  background: #f1f5f9;
}

.menu-separator {
  height: 1px;
  background: #e2e8f0;
  margin: 5px;
}
</style>
