// "2026-10-14T00:00:00.000Z" becomes "14 Oct 2026"
export const formatDate = (date) => {
    if (!date) return 'Not yet';
    return new Date(date).toLocaleDateString('en-IE', {
        day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
    });
};

