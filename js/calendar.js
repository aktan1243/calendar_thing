import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    onSnapshot,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

document.addEventListener('DOMContentLoaded', function () {
    const calendarEl = document.getElementById('calendar');
    let currentDate = new Date();
    const eventList = document.getElementById("eventlist");
    const eventEditor = document.getElementById("thing1");
    eventEditor.style.transition = "transform 0.1s ease-out";

    // Sample events (uses YYYY-MM-DD format)
    /*let events = [
        { id: crypto.randomUUID(), date: '2026-12-25', title: 'christmas' },
        { id: crypto.randomUUID(), date: '2026-05-15', title: 'qwertyuiopasdfghjklzxcvbnm' },
        { id: crypto.randomUUID(), date: '2026-12-25', title: 'hey its me' },
        { id: crypto.randomUUID(), date: '2026-12-25', title: 'mcverity' }
    ];*/


    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const eventsRef = collection(db, "events1");
    let events = [];

    onSnapshot(eventsRef, (snapshot) => {
        events = [];
        snapshot.forEach((document) => {
            events.push({
                id: document.id,
                ...document.data()
            });
        });

        renderCalendar();
        renderEventList();
        eventMenu();
    });

    let selectedDay = null;

    function getColorFromTitle(title) {
        let hash = 0;
        for (let i = 0; i < title.length; i++) {
            hash = title.charCodeAt(i) + ((hash << 5) - hash);
        }

        const hue = Math.abs(hash % 360);

        return `hsl(${hue}, 50%, 70%)`;
    }


    async function addEvent() {
        let title = document.getElementById("eventName").value;
        if (title && title.trim() !== '') {
            await addDoc(collection(db, "events1"), {
                date: selectedDay,
                eventid: crypto.randomUUID(),
                title: title.trim()
            });
            renderCalendar();
            renderEventList();
            eventMenu();
        }
        document.getElementById("eventName").value = "";
    }

    /*function addEvent() {
        let title = document.getElementById("eventName").value;
        if (title && title.trim() !== '') {
            events.push({ id: crypto.randomUUID(), date: selectedDay, title: title.trim() });
            renderCalendar();
            renderEventList();
            eventMenu();
        }
        document.getElementById("eventName").value = "";
    }*/

    function confirmClear() {
        document.getElementById("clearEventBtn").style.display = "none";
        document.getElementById("confirmClearBtn").style.display = "inline";

        setTimeout(() => {
            document.getElementById("clearEventBtn").style.display = "inline";
        document.getElementById("confirmClearBtn").style.display = "none";

        renderCalendar();
        renderEventList();
        eventMenu();
        }, 2000);
    }
    /*function clearDayEvents() {
        events = events.filter(e => e.date !== selectedDay);

        document.getElementById("clearEventBtn").style.display = "inline";
        document.getElementById("confirmClearBtn").style.display = "none";

        renderCalendar();
        renderEventList();
        eventMenu();
    }*/

    async function clearDayEvents() {
        const eventsToDelete = events.filter(
            e => e.date === selectedDay
        );
    
        await Promise.all(
            eventsToDelete.map(e =>
                deleteDoc(doc(db, "events1", e.id))
            )
        );
    
        document.getElementById("clearEventBtn").style.display = "inline";
        document.getElementById("confirmClearBtn").style.display = "none";
    }

    

    function addEventMenu() {
        document.getElementById("viewWrap").classList.add("show-view2");
    }
    function returnToEventList() {
        document.getElementById("viewWrap").classList.remove("show-view2");
    }

    document.getElementById("clearEventBtn").addEventListener("click", confirmClear);
    document.getElementById("confirmClearBtn").addEventListener("click", clearDayEvents);
    document.getElementById("addEventBtn").addEventListener("click", addEventMenu);
    document.getElementById("returnToEventList").addEventListener("click", returnToEventList);
    document.getElementById("confirmAddEvent").addEventListener("click", addEvent);
    document.getElementById("closeEventMenu").addEventListener("click", function() {
        selectedDay = null;
        eventEditor.classList.remove("open");
        returnToEventList();
    });

    async function handleDeleteClick(e) {
        console.log(e.target.dataset);
        if (e.target.classList.contains("deleteBtn")) {
            await deleteDoc(doc(db, "events1", e.target.dataset.id));
        
            renderCalendar();
            renderEventList();
            if (selectedDay) {
                eventMenu(); // Only refresh the side panel if a day is currently open
            }
        }
        
    }

    /*function handleDeleteClick(e) {
        if (e.target.classList.contains("deleteBtn")) {
            // Keep it as a string (NO Number() wrapper!)
            const idToDelete = e.target.dataset.eventid;
    
            events = events.filter(ev => ev.id !== idToDelete);
    
            renderCalendar();
            renderEventList();
            if (selectedDay) {
                eventMenu(); // Only refresh the side panel if a day is currently open
            }
        }
    }*/
    
    document.getElementById("currentDayEventList").addEventListener("click", handleDeleteClick);
    document.getElementById("eventlist").addEventListener("click", handleDeleteClick);


    function eventMenu() {
        if (!selectedDay) {
            return;
        }

        const dateObj = new Date(selectedDay + "T00:00:00");
        document.getElementById("currentDay").innerHTML = dateObj.toLocaleDateString("en-US", { weekday: "long" }) + ", " +  monthNames[selectedDay.slice(5, 7)-1] + " " + selectedDay.slice(8, 10) + ", " + selectedDay.slice(0, 4);

        let currentDayEventList = document.getElementById("currentDayEventList");
        let currentDayEvents = events.filter(e=> e.date === selectedDay);
        let currentDayEventListContent = "";

        for (let k=0; k<currentDayEvents.length; k++) {
            const ev = currentDayEvents[k];
            const eventDate = monthNames[currentDayEvents[k].date.slice(5, 7)-1].slice(0,3) + " " + currentDayEvents[k].date.slice(8, 10) + ", " + currentDayEvents[k].date.slice(0, 4);
            let eventLine = `
            <li class="eventRow" style="border-bottom: 2px solid ${getColorFromTitle(currentDayEvents[k].title)};">
                <span class="eventTitle">${currentDayEvents[k].title}</span>
                <span class="eventDate">${eventDate}</span>
                <button class="deleteBtn" data-id="${ev.id}">X</button>
            </li>`;
            currentDayEventListContent += eventLine;
        }
        if (currentDayEventListContent == "") {
            currentDayEventListContent = "...";
        }

        currentDayEventList.innerHTML = currentDayEventListContent;
    }

    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth(); // 0 = Jan, 11 = Dec

        // First day of the month (0 = Sun, 6 = Sat) and total days in month
        const firstDayIndex = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // ← →  ⇐ ⇒  ⇚ ⇛  ◀ ▶  &lt; &gt;
        let html = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <button id="prevMonth" class="btn2">◀ Prev</button>
                <h2>${monthNames[month]} ${year}</h2>
                <button id="nextMonth" class="btn2">Next ▶</button>
            </div>
            <div style="display:grid; grid-template-columns:repeat(7, minmax(0, 1fr)); gap:4px; text-align:left;">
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
            html += `<div style="border:1px solid rgb(165, 148, 126); min-height:80px; min-width: 0; background:rgb(255, 240, 220);"></div>`;
        }


        // Boxes for each day of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const monthStr = String(month + 1).padStart(2, '0');
            const dayStr = String(day).padStart(2, '0');
            const dateStr = `${year}-${monthStr}-${dayStr}`;

            const dayEvents = events.filter(e => e.date === dateStr);
            const eventsHtml = dayEvents
                .map(e => `<div class="eventdiv" style="background: `+getColorFromTitle(e.title)+`; color:rgb(255, 245, 235); padding:1px 4px; margin-top:4px; border-radius:3px; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${e.title}</div>`)
                .join('');

            html += `
                <div class="cal-day" data-date="${dateStr}" style="border:1px solid rgb(75, 64, 48); height:80px; min-width: 0; overflow: hidden; padding:6px; cursor:pointer;">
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
                if (selectedDay == box.dataset.date) {
                    eventEditor.classList.remove("open");
                    selectedDay = null;
                } else {
                    eventEditor.classList.add("open");
                    selectedDay = box.dataset.date;
                    returnToEventList()
                    eventMenu();
                }
                
            };
        });
    }

    function renderEventList() {
        let eventListContent = "";
        events.sort((a, b) => a.date.localeCompare(b.date));
        for (let i=0; i<events.length; i++) {
            let eventDate = monthNames[events[i].date.slice(5, 7)-1].slice(0,3) + " " + events[i].date.slice(8, 10) + ", " + events[i].date.slice(0, 4);
            let eventLine = `
            <li class="eventRow" style="border-bottom: 2px solid ${getColorFromTitle(events[i].title)};">
                <span class="eventTitle">${events[i].title}</span>
                <span class="eventDate">${eventDate}</span>
                <button class="deleteBtn" data-id="${events[i].id}">X</button>
            </li>`;
            eventListContent += eventLine;
        }
        eventList.innerHTML = eventListContent;
    }

    renderCalendar();
    renderEventList();
});
