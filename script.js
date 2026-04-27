(() => {
  const copyToast = document.querySelector('[data-copy-toast]');
  const copyButtons = document.querySelectorAll('[data-copy]');
  const shareButtons = document.querySelectorAll('[data-share]');

  let toastTimeout = 0;

  const showToast = (message) => {
    if (!(copyToast instanceof HTMLElement)) {
      return;
    }

    copyToast.textContent = message;
    copyToast.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      copyToast.classList.remove('is-visible');
    }, 1800);
  };

  const copyText = async (value, successMessage) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(successMessage);
    } catch (error) {
      showToast('Copy failed on this browser.');
    }
  };

  copyButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.getAttribute('data-copy') || '';

      if (!value) {
        return;
      }

      copyText(value, 'Copied to clipboard.');
    });
  });

  shareButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const shareData = {
        title: 'Jon Barkei | 830 Productions',
        text: 'Connect with Jon Barkei directly.',
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (error) {
          if (error instanceof DOMException && error.name === 'AbortError') {
            return;
          }
        }
      }

      copyText(window.location.href, 'Card URL copied.');
    });
  });
})();
