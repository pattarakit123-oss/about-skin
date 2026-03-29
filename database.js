/**
 * about skin - Database Service (Simulation Layer)
 * This utility abstracts the LocalStorage logic, making it easy to swap 
 * for a real backend (like Firebase or Supabase) in the future.
 */

const DB = {
    // --- Leads Management ---
    async saveLead(leadData) {
        console.log("DB: Saving Lead...", leadData);
        const leads = JSON.parse(localStorage.getItem('clinic_leads') || '[]');
        const newLead = {
            id: 'L-' + Math.floor(1000 + Math.random() * 9000),
            timestamp: new Date().toISOString(),
            ...leadData
        };
        leads.unshift(newLead);
        localStorage.setItem('clinic_leads', JSON.stringify(leads));
        return newLead;
    },

    async getLeads() {
        let leads = JSON.parse(localStorage.getItem('clinic_leads') || '[]');
        if (leads.length === 0) {
            // Seed initial data
            leads = [
                { id: 'L-1001', name: 'คุณมานี ใจดี', phone: '081-222-3333', program: 'Premium Stem Cell Booster', date: '2026-04-05', timestamp: new Date().toISOString() },
                { id: 'L-1002', name: 'คุณวิชัย รักเรียน', phone: '089-444-5555', program: 'Acne Clear Laser', date: '', timestamp: new Date().toISOString() }
            ];
            localStorage.setItem('clinic_leads', JSON.stringify(leads));
        }
        return leads;
    },

    // --- AI Skin Scan History ---
    async saveScan(scanData) {
        console.log("DB: Saving AI Scan...", scanData);
        const scans = JSON.parse(localStorage.getItem('clinic_scans') || '[]');
        const newScan = {
            id: 'SCN-' + Math.floor(1000 + Math.random() * 9000),
            date: new Date().toISOString(),
            status: 'pending_crm',
            ...scanData
        };
        scans.unshift(newScan);
        localStorage.setItem('clinic_scans', JSON.stringify(scans));
        return newScan;
    },

    async getScans() {
        let scans = JSON.parse(localStorage.getItem('clinic_scans') || '[]');
        if (scans.length === 0) {
            // Seed initial data
            scans = [
                { id: 'SCN-9901', date: new Date().toISOString(), issue: 'ผิวแห้ง - พบสลิก้าและริ้วรอยเล็กๆ...', program: 'Premium Stem Cell Booster', benefits: 'ผิวอิ่มฟู ฉ่ำน้ำดูสุขภาพดี', timeframe: '3-5 วัน' },
                { id: 'SCN-9902', date: new Date().toISOString(), issue: 'ผิวมัน/สิว - พบการอุดตันบริเวณ T-Zone...', program: 'Acne Clear Laser & Advanced Peeling', benefits: 'ลดการอักเสบและรูขุมขนสะอาด', timeframe: '24-48 ชม.' }
            ];
            localStorage.setItem('clinic_scans', JSON.stringify(scans));
        }
        return scans;
    },

    // --- Stats / Dashboard ---
    async getStats() {
        const scans = await this.getScans();
        const leads = await this.getLeads();
        return {
            totalScans: scans.length + 142, // Mocking existing data + new
            totalLeads: leads.length + 48,
            revenue: "฿1.2M",
            growth: "+12%"
        };
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined') {
    module.exports = DB;
}
