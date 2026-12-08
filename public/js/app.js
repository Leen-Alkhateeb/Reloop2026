import './features/navigation-prefetch.js';

let profilePreviewUrl = null;
document.querySelector('[data-profile-photo-input]')?.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (profilePreviewUrl) URL.revokeObjectURL(profilePreviewUrl);
    profilePreviewUrl = URL.createObjectURL(file);
    document.querySelectorAll('[data-profile-avatar-image]').forEach((image) => {
        image.src = profilePreviewUrl;
        image.classList.remove('hidden');
    });
    document.querySelectorAll('[data-profile-avatar-initial]').forEach((initial) => initial.classList.add('hidden'));
});

// Keep the shared entry light. Feature code is downloaded only on pages that
// render its controls, so a marketplace visitor does not also pay for maps,
// admin tools, and community interactions.
import('./features/page-delight.js');

if (document.querySelector('[data-welcome-toast]')) {
    import('./features/welcome-toast.js');
}

if (document.querySelector('[data-home-comment-stack]')) {
    import('./features/home-comment-stack.js');
}

if (document.querySelector('[data-reveal]')) {
    import('./features/home-reveal.js');
}

if (document.querySelector('[data-hub-map-panel]')) {
    import('./features/hub-map.js');
}

if (document.querySelector('[data-marketplace-image]')) {
    import('./features/marketplace-images.js');
}

if (document.body.classList.contains('admin-area')) {
    import('./features/admin-dashboard.js');
}

if (document.querySelector('[data-community-comment-form]')) {
    import('./features/community-comments.js');
}

if (document.querySelector('[data-safety-commission-form], [data-safety-ban-form]')) {
    import('./features/admin-community-safety.js');
}
