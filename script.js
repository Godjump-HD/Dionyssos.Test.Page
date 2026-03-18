function showCat(cat, btn) {
    ['vorspeisen', 'hauptspeisen', 'grill', 'desserts'].forEach(c => {
        document.getElementById('cat-' + c).style.display = c === cat ? 'block' : 'none';
    });
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}
const days = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const today = days[new Date().getDay()];
document.querySelectorAll('.hours-table tr').forEach(row => {
    if (row.cells[0] && row.cells[0].textContent.trim().startsWith(today)) row.classList.add('today');
});