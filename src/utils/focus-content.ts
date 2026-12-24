export const focusToMainContent = (delay: number = 0) => {
  setTimeout(() => {
    if (document.activeElement instanceof HTMLInputElement) {
      return;
    }

    let focusedBlock: HTMLElement | null = document.querySelector('main');
    // The page may be gone by the time the delay runs out.
    if (!focusedBlock) {
      return;
    }
    if (focusedBlock.querySelector('.login-form')) {
      focusedBlock = focusedBlock.querySelector('input');
    } else if (focusedBlock.querySelector('h1')) {
      focusedBlock = focusedBlock.querySelector('h1');
    }
    focusedBlock?.focus();
  }, delay);
};
