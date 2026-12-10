let supportsDisplayTransition;

function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
        return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
}

function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
}

/**
 * Closes a native modal <dialog>, animating its exit in browsers that lack
 * native `overlay` + discrete `display` transition support.
 */
export async function closeModalDialog(dialog) {
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
        dialog.setAttribute('data-closing', '');
        const animations = dialog.getAnimations({ subtree: true });
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => setTimeout(resolve, 400))
            ]);
        }
        if (!dialog.hasAttribute('data-closing')) return;
        dialog.removeAttribute('data-closing');
    }

    if (dialog.open) dialog.close();
}

/**
 * Wires cancel animation, backdrop light-dismiss (including Safari fallback),
 * and close button dismissal on a native <dialog>.
 */
export function wireModalDialog(dialog, closeButton) {
    if (!dialog) return;

    dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        closeModalDialog(dialog);
    });

    if (closeButton) {
        closeButton.addEventListener('click', () => closeModalDialog(dialog));
    }

    // Native closedby="any" handles backdrop clicks where supported; provide pointer fallback otherwise.
    if (!('closedBy' in HTMLDialogElement.prototype)) {
        const isOutside = (event) => {
            const rect = dialog.getBoundingClientRect();
            return (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            );
        };

        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (event) => {
            pressedOutside = event.target === dialog && isOutside(event);
        });
        dialog.addEventListener('pointerup', (event) => {
            if (pressedOutside && event.target === dialog && isOutside(event)) {
                closeModalDialog(dialog);
            }
            pressedOutside = false;
        });
    } else {
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) {
                const rect = dialog.getBoundingClientRect();
                const outside =
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom;
                if (outside) closeModalDialog(dialog);
            }
        });
    }
}
