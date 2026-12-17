<script setup lang="ts">
import { ref } from 'vue'

import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  SwitchRoot,
  SwitchThumb,
} from 'reka-ui'

const notificationsEnabled = ref(true)

function saveSettings() {
  console.log('Notifications:', notificationsEnabled.value)
}
</script>

<template>
  <div class="settings-panel">
    <h2>Settings</h2>
    <p>Manage your application preferences.</p>

    <DialogRoot>
      <DialogTrigger class="primary-button">
        Open settings
      </DialogTrigger>

      <DialogPortal>
        <DialogOverlay class="dialog-overlay" />

        <DialogContent class="dialog-content">
          <DialogTitle class="dialog-title">
            Preferences
          </DialogTitle>

          <DialogDescription class="dialog-description">
            Configure your notification preferences.
          </DialogDescription>

          <div class="setting-row">
            <label for="notifications">
              Enable notifications
            </label>

            <SwitchRoot
              id="notifications"
              v-model:checked="notificationsEnabled"
              class="switch-root"
            >
              <SwitchThumb class="switch-thumb" />
            </SwitchRoot>
          </div>

          <div class="dialog-actions">
            <DialogClose class="secondary-button">
              Cancel
            </DialogClose>

            <DialogClose
              class="primary-button"
              @click="saveSettings"
            >
              Save changes
            </DialogClose>
          </div>
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  </div>
</template>

<style>
.settings-panel {
  max-width: 500px;
  margin: 40px auto;
  padding: 24px;
  font-family: Arial, sans-serif;
  color: #222;
}

.settings-panel h2 {
  margin-bottom: 8px;
}

.settings-panel p {
  color: #666;
  margin-bottom: 24px;
}

.primary-button,
.secondary-button {
  border: none;
  border-radius: 6px;
  padding: 10px 16px;
  cursor: pointer;
  font-size: 14px;
}

.primary-button {
  background: #2563eb;
  color: white;
}

.secondary-button {
  background: #eee;
  color: #222;
}

.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgb(0 0 0 / 50%);
  z-index: 100;
}

.dialog-content {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(400px, calc(100vw - 40px));
  padding: 24px;
  background: white;
  border-radius: 12px;
  z-index: 101;
  box-shadow: 0 10px 30px rgb(0 0 0 / 15%);
}

.dialog-title {
  font-size: 20px;
  font-weight: 600;
}

.dialog-description {
  display: block;
  color: #666;
  font-size: 14px;
  margin-top: 8px;
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 28px 0;
}

.switch-root {
  width: 42px;
  height: 24px;
  background: #ccc;
  border: none;
  border-radius: 20px;
  padding: 3px;
  cursor: pointer;
  transition: background 0.2s;
}

.switch-root[data-state="checked"] {
  background: #2563eb;
}

.switch-thumb {
  display: block;
  width: 18px;
  height: 18px;
  background: white;
  border-radius: 50%;
  transition: transform 0.2s;
}

.switch-thumb[data-state="checked"] {
  transform: translateX(18px);
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
