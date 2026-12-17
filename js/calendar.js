document.addEventListener('DOMContentLoaded', function () {
    const calendarEl = document.getElementById('calendar');
    let currentDate = new Date();

    // Sample events (uses YYYY-MM-DD format)
    let events = [
        { date: '2026-12-25', title: 'christmas' }
    ];

    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth(); // 0 = Jan, 11 = Dec

        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        // First day of the month (0 = Sun, 6 = Sat) and total days in month
        const firstDayIndex = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        let html = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <button id="prevMonth">&lt; Prev</button>
                <h2>${monthNames[month]} ${year}</h2>
                <button id="nextMonth">Next &gt;</button>
            </div>
            <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:4px; text-align:left;">
                <div><strong>Sun</strong></div>
                <div><strong>Mon</strong></div>
                <div><strong>Tue</strong></div>
                <div><strong>Wed</strong></div>
                <div><strong>Thu</strong></div>
                <div><strong>Fri</strong></div>
                <div><strong>Sat</strong></div>
        `;

        // Blank boxes before the 1st of the month
        for (let i = 0; i < firstDayIndex; i++) {
            html += `<div style="border:1px solid rgb(184, 169, 146); min-height:80px; background:rgb(255, 233, 205);;"></div>`;
        }

        // Boxes for each day of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const monthStr = String(month + 1).padStart(2, '0');
            const dayStr = String(day).padStart(2, '0');
            const dateStr = `${year}-${monthStr}-${dayStr}`;

            const dayEvents = events.filter(e => e.date === dateStr);
            const eventsHtml = dayEvents
                .map(e => `<div style="background:#dbeafe; color:#1e40af; padding:2px 4px; margin-top:4px; border-radius:3px; font-size:12px;">${e.title}</div>`)
                .join('');

            html += `
                <div class="cal-day" data-date="${dateStr}" style="border:1px solid rgb(75, 64, 48); min-height:80px; padding:6px; cursor:pointer;">
                    <div><strong>${day}</strong></div>
                    ${eventsHtml}
                </div>
            `;
        }

        html += `</div>`;
        calendarEl.innerHTML = html;

        // Month navigation
        document.getElementById('prevMonth').onclick = () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        };

        document.getElementById('nextMonth').onclick = () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
        };

        // Click any day to add an assignment or test
        document.querySelectorAll('.cal-day').forEach(box => {
            box.onclick = () => {
                const title = prompt(`Add assignment or test for ${box.dataset.date}:`);
                if (title && title.trim() !== '') {
                    events.push({ date: box.dataset.date, title: title.trim() });
                    renderCalendar();
                }
            };
        });
    }

    renderCalendar();
});
