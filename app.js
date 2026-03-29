document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .fade-in-up').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });

    // --- Expert Dermatologist System (Form -> Camera -> Processing) ---
    const pdpaCheckbox = document.getElementById('pdpa-consent');
    const uploadActions = document.getElementById('upload-actions');
    const pdpaHint = document.getElementById('pdpa-hint');
    
    const skinTypeSelect = document.getElementById('skin-type');
    const skinConcernSelect = document.getElementById('skin-concern');

    const uploadBtn = document.getElementById('upload-btn');
    const scanBtn = document.getElementById('scan-btn');
    const fileInput = document.getElementById('skin-photo');
    
    const cameraContainer = document.getElementById('camera-container');
    const video = document.getElementById('camera-video');
    const canvas = document.getElementById('camera-canvas');
    const captureBtn = document.getElementById('capture-btn');
    
    const resultArea = document.getElementById('analysis-result');
    const loader = resultArea.querySelector('.loader');
    const resultContent = resultArea.querySelector('.result-content');
    
    let stream = null;

    // Toggle interaction based on PDPA consent
    pdpaCheckbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            uploadActions.style.opacity = '1';
            uploadActions.style.pointerEvents = 'auto';
            pdpaHint.style.display = 'none';
        } else {
            uploadActions.style.opacity = '0.5';
            uploadActions.style.pointerEvents = 'none';
            pdpaHint.style.display = 'block';
            stopCamera();
        }
    });

    // Upload Photo Flow
    uploadBtn.addEventListener('click', () => {
        stopCamera();
        cameraContainer.classList.add('hidden');
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
            simulateDermatologistEvaluation();
        }
    });

    // Handle Drag and Drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadActions.addEventListener(eventName, e => { e.preventDefault(); e.stopPropagation(); }, false);
    });

    uploadActions.addEventListener('drop', (e) => {
        if (!pdpaCheckbox.checked) return;
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files && files.length > 0) {
            fileInput.files = files;
            simulateDermatologistEvaluation();
        }
    }, false);

    // Live Camera Scan Flow
    scanBtn.addEventListener('click', async () => {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
            video.srcObject = stream;
            cameraContainer.classList.remove('hidden');
            video.style.display = 'block';
            canvas.style.display = 'none';
            captureBtn.style.display = 'block';
            resultArea.classList.add('hidden');
        } catch (err) {
            alert('ไม่สามารถเปีดกล้องได้ กรุณาตรวจสอบสิทธิ์ของเบราว์เซอร์ หรือกดใช้วิธีแนบไฟล์ภาพจากเครื่องแทนครับ');
            console.error(err);
        }
    });

    // Capture Photo Logic
    captureBtn.addEventListener('click', () => {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        video.style.display = 'none';
        canvas.style.display = 'block';
        captureBtn.style.display = 'none';
        
        stopCamera();
        simulateDermatologistEvaluation();
    });

    function stopCamera() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            video.srcObject = null;
            stream = null;
        }
    }

    // Medical Diagnostic Logic Output (Comprehensive)
    function simulateDermatologistEvaluation() {
        resultArea.classList.remove('hidden');
        loader.classList.remove('hidden');
        resultContent.classList.add('hidden');
        
        // Scroll slightly
        resultArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        const type = skinTypeSelect.value;
        const concern = skinConcernSelect.value;

        const logicMatrix = {
            'acne': {
                issue: 'พบการทำงานของต่อมไขมัน (Sebaceous Glands) ที่ผลิตน้ำมันมากเกินความจำเป็น ผสานกับการสะสมของเซลล์ผิวเสื่อมสภาพบริเวณปากรูขุมขน ทำให้เกิดวงจรการอุดตัน (Comedones) และนำไปสู่สิวอักเสบเรื้อรัง (Inflammatory Acne) หากปล่อยทิ้งไว้อาจทิ้งรอยดำและพังผืดหลุมสิว (Acne Scar) อย่างถาวร',
                ingredients: [
                    { name: 'Salicylic BHA', percent: 45 },
                    { name: 'Zinc PCA', percent: 35 },
                    { name: 'Niacinamide', percent: 20 }
                ],
                sliderBefore: 'service_skincare_1774774316986.png', // Fallback mockup
                sliderAfter: 'patient_glow_1774773305619.png',
                homecare: `<strong>การดูแลบำรุงเบื้องต้น (Home-care Routine):</strong>
                           <ul style="margin-left: 1.5rem; margin-top: 0.5rem; margin-bottom: 1rem; color: var(--clr-text-light); font-size: 0.95rem; line-height: 1.6;">
                               <li><strong>ขั้นตอนทำความสะอาด:</strong> ใช้คลีนเซอร์สูตรอ่อนโยนที่มี <em>Salicylic Acid (BHA)</em> 1-2% ช่วยละลายไขมันอุดตันลึกในรูขุมขน ซับหน้าด้วยทิชชู่แทนผ้าเช็ดตัว</li>
                               <li><strong>ส่วนผสมที่ควรเน้น (Actives):</strong> มองหาสกินแคร์ที่มี <em>Niacinamide (Vit B3)</em> และ <em>Zinc PCA</em> เพื่อลดการอักเสบ คุมความมัน และลดกำเนิดสิวใหม่</li>
                               <li><strong>การบำรุง:</strong> เลือกมอยส์เจอไรเซอร์เนื้อเจล (Water-based) ไม่มีน้ำมัน (Oil-free) อย่าหยุดทามอยส์เจอร์เด็ดขาดเพราะผิวจะยิ่งขจัดน้ำมันออกมาทดแทน</li>
                               <li><strong>สุขอนามัย:</strong> เปลี่ยนปลอกหมอนสัปดาห์ละ 2 ครั้ง เลี่ยงการบีบแกะสิวโดยเด็ดขาด ควรงดของหวาน/นมวัวชั่วคราว</li>
                           </ul>`,
                program: 'Acne Clear Laser & Advanced Peeling',
                programDesc: 'โปรแกรมรักษาสิวระดับคลินิก 5 ขั้นตอน: ฆ่าเชื้อสิวด้วยแสงแสงบำบัด เลเซอร์ลดรอยแดงอักเสบ และผลัดเซลล์ผิวระดับลึกเพื่อเคลียร์สิวอุดตัน พร้อมกดสิวโดยผู้เชี่ยวชาญแบบไม่ทิ้งรอยช้ำ <br><br><strong style="color: var(--clr-primary); font-size: 1.1rem;">💰 ราคาเริ่มต้น: 3,500.- / ครั้ง</strong>',
                benefits: 'ลดการอักเสบและระคายเคืองของสิว รูขุมขนสะอาดปราศจากไขมันอุดตัน ป้องกันการเกิดหลุมสิวใหม่ รอยแดงและจุดด่างดำจางลงอย่างเห็นได้ชัด ผิวแข็งแรงขึ้นความมันลดลง',
                timeframe: 'สิวอักเสบจะแห้งและยุบตัวลงภายใน 24-48 ชั่วโมง เห็นความกระจ่างใสและรอยแดงจางลงชัดเจนใน 1-2 สัปดาห์'
            },
            'aging': {
                issue: 'พบสัญญาณกระบวนการสูญเสียคอลลาเจนและอีลาสตินในชั้นผิวหนังแท้ (Dermal Layer) โครงสร้างผิวเริ่มฝ่อตัว (Volume Loss) ประกอบกับแรงโน้มถ่วงและชั้นไขมันหน้าแก้มที่เริ่มเลื่อนคล้อยลง ทำให้ร่องแก้มดูตื้นและกรอบหน้าสูญเสียความคมชัด (Skin Laxity)',
                ingredients: [
                    { name: 'Peptides Matrix', percent: 50 },
                    { name: 'Retinol A', percent: 30 },
                    { name: 'Ceramides', percent: 20 }
                ],
                sliderBefore: 'hero_skin_clinic_1774771765195.png', // Mockup
                sliderAfter: 'patient_glow_1774773305619.png',
                homecare: `<strong>การดูแลบำรุงเบื้องต้น (Home-care Routine):</strong>
                           <ul style="margin-left: 1.5rem; margin-top: 0.5rem; margin-bottom: 1rem; color: var(--clr-text-light); font-size: 0.95rem; line-height: 1.6;">
                               <li><strong>สกินแคร์กลางคืน:</strong> เริ่มปรับใช้กลุ่ม <em>Retinoids (Vitamin A)</em> เพื่อซ่อมแซม DNA ผิว กระตุ้นการสร้างคอลลาเจนใหม่ และเร่งการผลัดเซลล์ผิวอย่างเป็นวงจร</li>
                               <li><strong>ต่อต้านอนุมูลอิสระ (AM Routine):</strong> ทาเซรั่ม <em>Vitamin C</em> เข้มข้นในตอนเช้าควบคู่กับครีมกันแดด เพื่อเป็นเกราะป้องกันการทำลายโครงสร้างผิวด้วยรังสี UV และมลภาวะ</li>
                               <li><strong>กักเก็บความเนียนเด้ง:</strong> ใช้ครีมที่อุดมด้วย <em>Peptides</em> หลายโมเลกุล และ <em>Ceramides</em> เพื่อเสริมความแข็งแรงเนียนใสให้ปราการผิว</li>
                               <li><strong>ข้อควรระวัง:</strong> ปกป้องผิวห้ามให้โดนแดดจัด ทาครีมกันแดด ปริมาณ 2 ข้อนิ้ว (SPF 50 PA++++) ทุกๆ 4 ชั่วโมง</li>
                           </ul>`,
                program: 'Ulthera SPT & Premium Filler Re-Design',
                programDesc: 'นวัตกรรมยกกระชับ MFU-V ลงลึกถึงชั้นเยื่อหุ้มกล้ามเนื้อ (SMAS) ช่วยลิฟต์กรอบหน้าโดยไม่เกิดแผลผ่าตัด ผสานกับการใช้ Filler ปรับสมดุลเติมเต็มร่องลึกหน้าแก้ม ให้ดูเด็กลงอย่างเป็นธรรมชาติ <br><br><strong style="color: var(--clr-primary); font-size: 1.1rem;">💰 ราคาประเมิน: เริ่ม 29,900.- / โปรแกรม</strong>',
                benefits: 'กรอบหน้าคมชัดมีมิติขึ้นโดยไม่ต้องผ่าตัดศัลยกรรม ร่องแก้มดูตื้นและใบหน้าถูกยกกระชับ (Lifting) โครงสร้างผิวชั้นลึกถูกกระตุ้นให้สร้างคอลลาเจนใหม่ สภาพผิวดูเด็กลง',
                timeframe: 'รู้สึกถึงความตึงกระชับทันที 20-30% หลังทำ และจะเห็นผลลัพธ์ยกกระชับสูงสุดเมื่อคอลลาเจนฟอร์มตัวเต็มที่ใน 1-3 เดือน (ผลลัพธ์อยู่ได้ยาวนาน 1-2 ปี)'
            },
            'pigment': {
                issue: 'ตรวจพบการผลิตเม็ดสีเมลานินที่ทำงานผิดปกติ (Hyperpigmentation) เกิดการสะสมตัวของเม็ดสีที่ผิวกำพร้าชั้นบน และบางส่วนฝังลึกลงในชั้นหนังหนังแท้ (Dermal Melasma) มักถูกกระตุ้นอย่างต่อเนื่องจากแสงแดดหรือฮอร์โมนวัย ทำให้เกิดรอยกระ ฝ้าฝังลึก สีผิวดูดรอปไม่สม่ำเสมอ',
                ingredients: [
                    { name: 'Tranexamic', percent: 40 },
                    { name: 'Vit C 15%', percent: 40 },
                    { name: 'Kojic Acid', percent: 20 }
                ],
                sliderBefore: 'hero_skin_clinic_1774771765195.png',
                sliderAfter: 'patient_glow_1774773305619.png',
                homecare: `<strong>การดูแลบำรุงเบื้องต้น (Home-care Routine):</strong>
                           <ul style="margin-left: 1.5rem; margin-top: 0.5rem; margin-bottom: 1rem; color: var(--clr-text-light); font-size: 0.95rem; line-height: 1.6;">
                               <li><strong>บล็อกการเกิดเม็ดสี (Brightening):</strong> เลือกเซรั่มที่มี <em>Tranexamic Acid, Alpha Arbutin, Kojic Acid</em> หรือ <em>Licorice Extract</em> ทาอย่างสม่ำเสมอเพื่อยับยั้งเอนไซม์ตัวการสร้างเม็ดสี</li>
                               <li><strong>เร่งการหลุดลอก (Exfoliation):</strong> ใช้โทนเนอร์หรือเซรั่มที่มีกลุ่ม <em>AHA (Glycolic หรือ Lactic Acid)</em> 1-2 ครั้งต่อสัปดาห์ ช่วยขจัดเซลล์คราบหมองคล้ำชั้นบนออกอย่างนุ่มนวล</li>
                               <li><strong>ป้องกันแดดคูณสอง:</strong> รังสี UVA และแสงสีฟ้าจากจอคอมเป็นตัวกระตุ้นฝ้าชั้นดี จำเป็นต้องทาครีมกันแดดทั้งในและนอกบ้าน พร้อมพกร่มกางเกงแดดเสมอ</li>
                           </ul>`,
                program: 'Meso Melasma & Pico Bright Laser',
                programDesc: 'เลเซอร์ระดับ Picosecond (1 ต่อล้านล้านวินาที) ยิงกระแทกทำลายเม็ดสีที่ฝังแน่นให้แตกตัวละเอียดเป็นฝุ่นทราย ผสานการผลักวิตามินสลายฝ้าลงสู่ใต้ชั้นผิวโดยตรง เพื่อฟื้นคืนความสว่างใสระดับออร่า <br><br><strong style="color: var(--clr-primary); font-size: 1.1rem;">💰 ราคาเริ่มต้น: 5,900.- / ครั้ง</strong>',
                benefits: 'เม็ดสีฝ้าลึกและกระแดดถูกสลาย จุดด่างดำจางลงอย่างมีประสิทธิภาพ สภาพสีผิวสม่ำเสมอ รอยหมองคล้ำรอบดวงตาลดลง ผิวหน้าเรียบเนียนกระจ่างใส (Aura Bright)',
                timeframe: 'เม็ดสีที่ถูกยิงจะค่อยๆ สลายตัวและถูกขับออกตามธรรมชาติ ทำให้สีผิวสว่างใสขึ้นภายใน 7-14 วันแรก (แนะนำทำติดต่อกัน 3-5 ครั้งเพื่อผลลัพธ์ที่ถาวร)'
            },
            'hydration': {
                issue: 'วิเคราะห์พบว่าความชื้นและปราการป้องกันผิว (Skin Barrier) อยู่ในระดับที่อ่อนแอมาก เกิดภาวะสูญเสียน้ำระเหยออกง่าย (TEWL) ทำให้ผิวแสดงอาการสาก แตกลอก แดงง่าย ดูอิดโรย และเป็นสาเหตุการเกิดริ้วรอยเล็กๆ (Fine lines) รอบดวงตาก่อนวัย',
                ingredients: [
                    { name: 'Pure Exosome', percent: 65 },
                    { name: 'Cross-linked HA', percent: 25 },
                    { name: 'Ceramides', percent: 10 }
                ],
                sliderBefore: 'hero_skin_clinic_1774771765195.png', // Fallback mockup
                sliderAfter: 'patient_glow_1774773305619.png',
                homecare: `<strong>การดูแลบำรุงเบื้องต้น (Home-care Routine):</strong>
                           <ul style="margin-left: 1.5rem; margin-top: 0.5rem; margin-bottom: 1rem; color: var(--clr-text-light); font-size: 0.95rem; line-height: 1.6;">
                               <li><strong>ขั้นตอนล้างหน้า:</strong> เลิกใช้โฟมล้างหน้าที่ทำให้ผิวหน้าแห้งตึงหลังล้าง หันมาใช้สูตรเจล (Gel cleanser) หรือน้ำนม (Milky) ที่มีค่า pH 5.5 สมดุล</li>
                               <li><strong>ลำดับการเติมน้ำรวดเร็ว:</strong> ใช้ <em>Hyaluronic Acid (HA)</em> หรือน้ำตบ (Essence) ทาลงบนผิวที่ยังเปียกหมาดๆ จะช่วยดึงน้ำเข้าเซลล์ผิวได้ดีเยี่ยม</li>
                               <li><strong>ล็อกน้ำให้อยู่หมัด (Occlusive):</strong> ขาดไม่ได้คือการซีลผิวชั้นนอกด้วยมอยส์เจอไรเซอร์เนื้อครีมเข้มข้นที่ประกอบไปด้วย <em>Ceramides</em>, <em>Cholesterol</em>, หรือ <em>Squalane</em></li>
                               <li><strong>การดื่มน้ำ:</strong> จิบน้ำให้ได้ 2.5 - 3 ลิตรต่อวัน หลีกเลี่ยงดารอาบ/ล้างหน้าด้วยน้ำอุ่นจัด และงดการสครับผิวเด็ดขาด</li>
                           </ul>`,
                program: 'Premium Stem Cell Booster & Exosome',
                programDesc: 'โปรแกรมเติมเต็มน้ำล่อเลี้ยงผิวสูตรไฮยาลูรอนิคข้ามสาย ผสานหยดอาหารสเต็มเซลล์บริสุทธิ์ (Exosome) ซึมลึกถึงระดับ DNA เพื่อซ่อมแซมโครงสร้างผิวที่พังให้กลับมาอิ่มฟู ฉ่ำวาว เปล่งปลั่งดุจผิวกระจก (Glass Skin) <br><br><strong style="color: var(--clr-primary); font-size: 1.15rem;">💰 ราคาโปรแกรม: 15,000.- / ครั้ง</strong>',
                benefits: 'ผิวหน้าอิ่มฟู ฉ่ำน้ำดูสุขภาพดีแบบ Glass Skin รูขุมขนกระชับเล็กลง เมคอัพติดทนขึ้นทันที และช่วยสร้างปราการผิว (Skin Barrier) ให้แข็งแรงสู้กับมลภาวะ ลดอาการระคายเคืองแพ้ง่าย',
                timeframe: 'รู้สึกถึงผิวที่ฟูเด้งชุ่มชื้นขึ้นใน 3-5 วันแรกที่ทำ และเซลล์ผิวจะเกิดการซ่อมแซมตัวเองเห็นผลลัพธ์กระจ่างใสชัดเจนที่สุดในสัปดาห์ที่ 2 ถึง 3'
            }
        };

        const typeText = skinTypeSelect.options[skinTypeSelect.selectedIndex].text;
        const diagnosis = logicMatrix[concern];

        setTimeout(() => {
            loader.classList.add('hidden');
            resultContent.classList.remove('hidden');
            
            // Inject Detailed Diagnosis
            document.getElementById('detected-issue').innerHTML = `
                <div style="background: rgba(212, 175, 55, 0.05); padding: 1.5rem; border-radius: var(--radius-sm); border-left: 3px solid var(--clr-primary); margin-bottom: 1.5rem;">
                    <span style="font-size: 0.85rem; color: var(--clr-primary); display: block; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 1px;">Patient Skin Type: ${typeText}</span>
                    <strong style="color: var(--clr-charcoal); display: block; font-size: 1.15rem; margin-bottom: 0.75rem;">ผลการวินิจฉัยผิวเชิงลึก (Medical Diagnosis):</strong> 
                    <p style="font-size: 0.95rem; line-height: 1.7; color: var(--clr-text); margin-bottom: 0;">${diagnosis.issue}</p>
                </div>
                
                <!-- 🧬 DNA Skincare Dashboard -->
                <div class="dna-dashboard">
                    <div class="dna-header">
                        <span style="font-family: 'Outfit', sans-serif; font-size: 1.1rem; letter-spacing: 1px;">DNA Custom Formulation</span>
                        <span style="font-size: 0.75rem; color: var(--clr-primary); border: 1px solid var(--clr-primary); padding: 0.2rem 0.5rem; border-radius: 20px;">AI Precision 98%</span>
                    </div>
                    <p style="font-size: 0.85rem; color: rgba(255,255,255,0.7); margin-bottom: 2rem;">ระบบได้วิเคราะห์ Active Ingredients ที่เหมาะสมที่สุดสำหรับเยียวยาเซลล์ผิวของคุณ:</p>
                    <div class="dna-vial-container">
                        <div class="dna-vial vial-1">
                            <span class="dna-label">${diagnosis.ingredients[0].name}</span>
                            <div class="dna-liquid" style="height: ${diagnosis.ingredients[0].percent}%;"></div>
                            <div class="dna-percent">${diagnosis.ingredients[0].percent}%</div>
                        </div>
                        <div class="dna-vial vial-2">
                            <span class="dna-label">${diagnosis.ingredients[1].name}</span>
                            <div class="dna-liquid" style="height: ${diagnosis.ingredients[1].percent}%;"></div>
                            <div class="dna-percent">${diagnosis.ingredients[1].percent}%</div>
                        </div>
                        <div class="dna-vial vial-3">
                            <span class="dna-label">${diagnosis.ingredients[2].name}</span>
                            <div class="dna-liquid" style="height: ${diagnosis.ingredients[2].percent}%;"></div>
                            <div class="dna-percent">${diagnosis.ingredients[2].percent}%</div>
                        </div>
                    </div>
                </div>

                <!-- ⏱️ Time-Travel Skin Slider -->
                <h3 style="color: var(--clr-charcoal); font-size: 1.15rem; margin-bottom: 1rem; font-weight: 600;">Time-Travel Simulation (จำลองผลลัพธ์)</h3>
                <div class="skin-slider-container" id="skin-slider" style="touch-action: pan-y;">
                    <img src="${diagnosis.sliderBefore}" class="skin-slider-img" alt="Before">
                    <img src="${diagnosis.sliderAfter}" class="skin-slider-img skin-after" id="skin-after-img" alt="After">
                    <div class="slider-label label-before">Current Skin</div>
                    <div class="slider-label label-after">In <span>3 Months</span></div>
                    <div class="slider-handle" id="slider-handle"></div>
                </div>

                <div style="margin-bottom: 2rem; margin-top: 1.5rem;">
                    ${diagnosis.homecare}
                </div>
            `;
            
            // Inject Clinic Recommendation Overwriting the Card
            document.querySelector('.recommendation-card').innerHTML = `
                <h5 style="color: var(--clr-charcoal); margin-bottom: 0.5rem; font-size: 1rem;">โปรแกรมการรักษาที่แพทย์แนะนำ (Treatment Plan)</h5>
                <h4 style="color: var(--clr-primary); font-size: 1.25rem; font-weight: 500; margin-bottom: 0.75rem;">🩺 ${diagnosis.program}</h4>
                <p style="font-size: 0.95rem; color: var(--clr-text-light); line-height: 1.6; margin-bottom: 1.25rem;">${diagnosis.programDesc}</p>
                
                <div style="background: rgba(255,255,255,0.6); padding: 1.25rem; border-radius: var(--radius-sm); border: 1px solid rgba(212,175,55,0.2); margin-bottom: 1.5rem;">
                    <strong style="color: var(--clr-charcoal); display: block; font-size: 0.95rem; margin-bottom: 0.25rem;">✨ ประโยชน์และผลลัพธ์ (Expected Benefits):</strong>
                    <p style="font-size: 0.9rem; color: var(--clr-text-light); margin-bottom: 1rem; line-height: 1.5;">${diagnosis.benefits}</p>
                    
                    <strong style="color: var(--clr-charcoal); display: block; font-size: 0.95rem; margin-bottom: 0.25rem;">⏱️ ระยะเวลาเห็นผล (Timeframe):</strong>
                    <p style="font-size: 0.9rem; color: var(--clr-text-light); margin-bottom: 0; line-height: 1.5;">${diagnosis.timeframe}</p>
                </div>

                <a href="booking.html" class="btn btn-primary btn-sm" style="width: 100%; border-radius: var(--radius-sm);">จองคิวรับบริการ หรือทักไลน์เพื่อปรึกษาต่อ</a>
            `;
            
            // Save to LocalStorage for Admin Dashboard via DB service
            if (typeof DB !== 'undefined') {
                DB.saveScan({
                    issue: typeText + ' - ' + diagnosis.issue.substring(0, 40) + '...',
                    program: diagnosis.program,
                    benefits: diagnosis.benefits,
                    timeframe: diagnosis.timeframe
                });
            }

            // Initialize Time-Travel Slider Drag Logic
            initSkinSlider();
            
        }, 1200); // 1.2 seconds simulation representing a fast medical analysis
    }

    // --- Time-Travel Slider Logic ---
    function initSkinSlider() {
        const sliderContainer = document.getElementById('skin-slider');
        const sliderHandle = document.getElementById('slider-handle');
        const skinAfter = document.getElementById('skin-after-img');
        
        if (!sliderContainer) return;

        let isDragging = false;

        const updateSlider = (clientX) => {
            const rect = sliderContainer.getBoundingClientRect();
            let xPos = clientX - rect.left;
            xPos = Math.max(0, Math.min(xPos, rect.width)); // Clamp between 0 and width
            const percent = (xPos / rect.width) * 100;
            
            sliderHandle.style.left = percent + '%';
            skinAfter.style.clipPath = `polygon(0 0, ${percent}% 0, ${percent}% 100%, 0 100%)`;
        };

        sliderContainer.addEventListener('mousedown', (e) => {
            isDragging = true;
            updateSlider(e.clientX);
        });

        window.addEventListener('mouseup', () => { isDragging = false; });
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            updateSlider(e.clientX);
        });

        // Touch support
        sliderContainer.addEventListener('touchstart', (e) => {
            isDragging = true;
            updateSlider(e.touches[0].clientX);
        });
        window.addEventListener('touchend', () => { isDragging = false; });
        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            updateSlider(e.touches[0].clientX);
        });
    }
});
