document.addEventListener('DOMContentLoaded', () => {
    // --- Login Logic ---
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');
    const loginContainer = document.getElementById('login-container');
    const dashboardContainer = document.getElementById('dashboard-container');
    const logoutBtn = document.getElementById('logout-btn');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userVal = document.getElementById('username').value.trim();
        const passVal = document.getElementById('password').value.trim();

        // Check mock credentials
        if (userVal === 'admin' && passVal === '1234') {
            loginError.style.display = 'none';
            // Trigger UI Transition
            loginContainer.style.display = 'none';
            dashboardContainer.style.display = 'flex';
        } else {
            loginError.style.display = 'block';
        }
    });

    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
        dashboardContainer.style.display = 'none';
        loginContainer.style.display = 'flex';
    });

    // --- CRM Interactions ---
    // Simulate clicking "Chat via LINE" to open a LINE Official Chat modal
    document.querySelectorAll('.btn-line').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (e.target.innerText.includes('ทัก LINE OA')) {
                alert('เปิดแอปพลิเคชัน LINE Official Account (LINE OA) อัตโนมัติ เพื่อทักหาลูกค้าที่สนใจโปรแกรมนี้...');
            } else if (e.target.innerText.includes('อัปเดตราคา')) {
                alert('ระบบจะส่งแพ็กเกจราคาโปรโมชันไปในห้องแชทของลูกค้าโดยตรง');
            } else if (e.target.innerText.includes('ดูคิวแพทย์')) {
                alert('เปิดหน้าปฏิทินของคลินิก เพื่อดูตารางแพทย์ของวันนัดหมาย...');
            }
        });
    });
    
    // --- Tab Navigation Logic ---
    const navItems = {
        'nav-crm': document.getElementById('sec-crm'),
        'nav-dash': document.getElementById('sec-dash'),
        'nav-hist': document.getElementById('sec-hist'),
        'nav-leads': document.getElementById('sec-leads')
    };

    document.querySelectorAll('.nav-item').forEach(btn => {
        if(btn.id === 'logout-btn') return;
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // Demote all navs and tabs
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.add('hidden'));
            
            // Activate current
            e.currentTarget.classList.add('active');
            if(navItems[e.currentTarget.id]) {
                navItems[e.currentTarget.id].classList.remove('hidden');
            }
        });
    });

    // --- Dynamic Data Rendering ---
    async function renderAdminData() {
        const scans = await DB.getScans();
        const leads = await DB.getLeads();
        const stats = await DB.getStats();

        // --- 0. Kanban Board (Real-time Flow) ---
        const cardsNew = document.getElementById('cards-new');
        const cardsContact = document.getElementById('cards-contact');
        const cardsBook = document.getElementById('cards-book');
        const cardsWon = document.getElementById('cards-won');

        if (cardsNew) {
            cardsNew.innerHTML = '';
            scans.forEach(scan => {
                cardsNew.innerHTML += `
                    <div class="kanban-card fade-in">
                        <div class="card-title">
                            ${scan.id} <span class="card-time">${new Date(scan.date).toLocaleTimeString('th-TH', {hour:'2-digit', minute:'2-digit'})}</span>
                        </div>
                        <div class="card-program">🩺 ${scan.program}</div>
                        <div class="card-issue"><strong>ลูกค้า:</strong> ${scan.issue.split(' - ')[0]}<br><strong>ปัญหา:</strong> ${scan.issue.split(' - ')[1]}</div>
                        <div class="card-actions">
                            <div class="client-info">🆕 สแกนหน้าใหม่</div>
                            <button class="btn-action">💬 ทักแชท</button>
                        </div>
                    </div>
                `;
            });
            document.getElementById('count-new').innerText = scans.length;
        }

        if (cardsContact && cardsBook) {
            cardsContact.innerHTML = '';
            cardsBook.innerHTML = '';
            leads.forEach(lead => {
                const cardHtml = `
                    <div class="kanban-card fade-in">
                        <div class="card-title">
                            LD-${lead.id.split('-')[1]} <span class="card-time">${lead.date || 'เร็วๆ นี้'}</span>
                        </div>
                        <div class="card-program">✨ ${lead.program}</div>
                        <div class="card-issue">📌 ต้องการนัดหมายปรึกษาล่วงหน้า</div>
                        <div class="card-actions">
                            <div class="client-info">👩 ${lead.name}</div>
                            <button class="btn-outline-action">ดูคิว</button>
                        </div>
                    </div>
                `;
                // Split logic: If it has a date, assume it's moving towards booking
                if (lead.date) {
                    cardsBook.innerHTML += cardHtml;
                } else {
                    cardsContact.innerHTML += cardHtml;
                }
            });
            document.getElementById('count-contact').innerText = leads.filter(l => !l.date).length;
            document.getElementById('count-book').innerText = leads.filter(l => l.date).length;
        }

        // 0. Update Stats Dashboard (Optional enhancement)
        const statsBoxes = document.querySelectorAll('#sec-dash strong');
        if(statsBoxes.length >= 3) {
            statsBoxes[0].innerHTML = `${stats.totalScans}<span style="font-size: 1rem; color: var(--clr-status-success); margin-left: 0.5rem;">${stats.growth}</span>`;
            statsBoxes[1].innerText = stats.totalLeads;
            statsBoxes[2].innerText = stats.revenue;
        }

        // 1. Render History Table
        const histTbody = document.getElementById('hist-tbody');
        if (histTbody) {
            histTbody.innerHTML = '';
            scans.forEach(scan => {
                const dateObj = new Date(scan.date);
                const dateStr = dateObj.toLocaleDateString('th-TH') + ' ' + dateObj.toLocaleTimeString('th-TH', {hour: '2-digit', minute:'2-digit'});
                histTbody.innerHTML += `
                    <tr style="border-bottom: 1px dashed rgba(212,175,55,0.2);">
                        <td style="padding: 1rem; font-weight: 500;">${scan.id}</td>
                        <td style="padding: 1rem; color: var(--clr-text-light);">${dateStr}</td>
                        <td style="padding: 1rem;">
                            <div style="font-weight: 600; color: var(--clr-primary);">${scan.program}</div>
                            <div style="font-size: 0.8rem; color: var(--clr-text-light);">${scan.issue}</div>
                        </td>
                        <td style="padding: 1rem; font-size: 0.85rem;">${scan.benefits || '-'}</td>
                        <td style="padding: 1rem; font-size: 0.85rem; color: var(--clr-primary);">${scan.timeframe || '-'}</td>
                        <td style="padding: 1rem;"><span style="background: var(--clr-status-warning); color: white; padding: 4px 10px; border-radius: 99px; font-size: 0.75rem;">รอดึงเข้า CRM</span></td>
                    </tr>
                `;
            });
            if (scans.length === 0) {
                histTbody.innerHTML = '<tr><td colspan="6" style="padding: 2rem; text-align: center; color: var(--clr-text-light);">ยังไม่มีประวัติการสแกนผิว</td></tr>';
            }
        }

        // 2. Render Leads Table
        const leadsTbody = document.getElementById('leads-tbody');
        if (leadsTbody) {
            leadsTbody.innerHTML = '';
            leads.forEach(lead => {
                const dateObj = new Date(lead.timestamp);
                const dateStr = dateObj.toLocaleDateString('th-TH');
                leadsTbody.innerHTML += `
                    <tr style="border-bottom: 1px dashed rgba(212,175,55,0.2);">
                        <td style="padding: 1rem; font-weight: 500;">${lead.name}</td>
                        <td style="padding: 1rem;">${lead.phone}</td>
                        <td style="padding: 1rem; color: var(--clr-text-light);">${lead.date || '-'}</td>
                        <td style="padding: 1rem;">${lead.program}</td>
                        <td style="padding: 1rem;"><button class="btn-outline-action" style="font-size: 0.7rem; padding: 0.3rem 0.6rem;">ดูประวัติ</button></td>
                    </tr>
                `;
            });
            if (leads.length === 0) {
                leadsTbody.innerHTML = '<tr><td colspan="5" style="padding: 2rem; text-align: center; color: var(--clr-text-light);">ยังไม่มีข้อมูล Lead</td></tr>';
            }
        }
    }
    
    // Initial Render
    renderAdminData();

    // --- Real-time Polling (Simulate Socket) ---
    // Refresh data every 3 seconds to pick up new scans/bookings automatically
    setInterval(() => {
        renderAdminData();
    }, 3000);

    // Re-render when switching to certain tabs
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            if(btn.id !== 'logout-btn') renderAdminData();
        });
    });
});
