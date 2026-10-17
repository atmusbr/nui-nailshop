import { getCurrentInstance, onBeforeUnmount, onMounted } from "vue";

const handlers = new Map();
let listenerRegistered = false;
let messageListener = null;

export function useNuiEvent(action, callback) {
  const instance = getCurrentInstance();
  const register = () => {
    if (!listenerRegistered) {
      messageListener = (event) => {
        const { Action, Payload } = event.data ?? {};
        const set = handlers.get(Action);
        if (set?.size) set.forEach((handler) => handler(Payload));
      };
      window.addEventListener("message", messageListener);
      listenerRegistered = true;
    }
    if (!handlers.has(action)) handlers.set(action, new Set());
    handlers.get(action).add(callback);
  };
  const unregister = () => {
    const set = handlers.get(action);
    if (set) {
      set.delete(callback);
      if (!set.size) handlers.delete(action);
    }
    if (listenerRegistered && !handlers.size && messageListener) {
      window.removeEventListener("message", messageListener);
      listenerRegistered = false;
      messageListener = null;
    }
  };
  if (instance) {
    onMounted(register, instance);
    onBeforeUnmount(unregister, instance);
  } else register();
  return unregister;
}
