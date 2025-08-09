// เตรียมไฟล์เสียง: ต้องสร้างไฟล์ชื่อ notification.mp3 หรือเปลี่ยนชื่อไฟล์
const notificationSound = new Audio('notification.mp3');

// ฟังก์ชันสำหรับเล่นเสียง
function playNotificationSound() {
    notificationSound.play();
}

// ใช้ localStorage เพื่อเก็บข้อมูลการบ้านให้ไม่หายเมื่อรีเฟรชหน้า
const homeworks = JSON.parse(localStorage.getItem('homeworks')) || [];

const homeworkForm = document.getElementById('homeworkForm');
const homeworkList = document.getElementById('homeworkList');

// ฟังก์ชันสำหรับสุ่มเวลาทำ โดยจะอิงจากความซับซ้อนของงาน
function getAiSuggestedTime() {
    // สุ่มตัวเลขระหว่าง 15-45 นาที
    return Math.floor(Math.random() * (45 - 15 + 1)) + 15;
}

// ฟังก์ชันสำหรับแสดงรายการการบ้านทั้งหมด
function renderHomeworks() {
    homeworkList.innerHTML = '';
    if (homeworks.length === 0) {
        homeworkList.innerHTML = '<p class="text-center text-muted">ไม่มีการบ้านที่ต้องทำ</p>';
        return;
    }

    homeworks.forEach((hw, index) => {
        const homeworkItem = document.createElement('div');
        homeworkItem.classList.add('homework-item');
        if (hw.completed) {
            homeworkItem.classList.add('completed');
        }
        
        // แก้ไขส่วนนี้เพื่อให้แสดงชื่อครูเสมอ
        const teacherName = hw.teacher || '-'; 

        homeworkItem.innerHTML = `
            <div class="task-info">
                <h4>${hw.subject}</h4>
                <p>ครูผู้สอน: ${teacherName}</p>
                <p>${hw.task}</p>
                <small>ส่งวันที่: ${hw.dueDate} เวลา: ${hw.dueTime}</small><br>
                <small>เวลาที่ AI แนะนำ: ${hw.suggestedTime} นาที</small>
            </div>
            <div class="actions">
                <button class="btn btn-sm btn-success complete-btn" data-index="${index}">เสร็จแล้ว</button>
                <button class="btn btn-sm btn-danger delete-btn" data-index="${index}">ลบ</button>
            </div>
        `;

        homeworkList.appendChild(homeworkItem);
    });

    // เพิ่ม Event Listener ให้กับปุ่ม "เสร็จแล้ว" และ "ลบ"
    document.querySelectorAll('.complete-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const index = e.target.dataset.index;
            toggleComplete(index);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const index = e.target.dataset.index;
            deleteHomework(index);
        });
    });
}

// ฟังก์ชันสำหรับเพิ่มการบ้านใหม่
homeworkForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newHomework = {
        subject: document.getElementById('subject').value,
        teacher: document.getElementById('teacher').value, // เพิ่มข้อมูลชื่อครูผู้สอน
        task: document.getElementById('task').value,
        dueDate: document.getElementById('dueDate').value,
        dueTime: document.getElementById('dueTime').value,
        suggestedTime: getAiSuggestedTime(), // ใช้ฟังก์ชัน AI สุ่มเวลา
        completed: false
    };

    homeworks.push(newHomework);
    localStorage.setItem('homeworks', JSON.stringify(homeworks)); // บันทึกข้อมูลลง localStorage
    homeworkForm.reset();
    renderHomeworks();
    playNotificationSound(); // เล่นเสียงเมื่อเพิ่มการบ้าน
});

// ฟังก์ชันสำหรับสลับสถานะ "เสร็จแล้ว"
function toggleComplete(index) {
    homeworks[index].completed = !homeworks[index].completed;
    localStorage.setItem('homeworks', JSON.stringify(homeworks));
    renderHomeworks();
    playNotificationSound(); // เล่นเสียงเมื่อกดเสร็จ
}

// ฟังก์ชันสำหรับลบการบ้าน
function deleteHomework(index) {
    homeworks.splice(index, 1);
    localStorage.setItem('homeworks', JSON.stringify(homeworks));
    renderHomeworks();
    playNotificationSound(); // เล่นเสียงเมื่อลบการบ้าน
}

// เรียกใช้ฟังก์ชันเมื่อเปิดหน้าเว็บ
document.addEventListener('DOMContentLoaded', renderHomeworks);
document.addEventListener('DOMContentLoaded', () => {
    const homeworkForm = document.getElementById('homeworkForm');
    const homeworkList = document.getElementById('homeworkList');
    const notificationSound = document.getElementById('notificationSound');

    // โหลดการบ้านที่บันทึกไว้ใน Local Storage
    let homeworks = JSON.parse(localStorage.getItem('homeworks')) || [];

    // แสดงรายการการบ้านทั้งหมด
    function renderHomeworks() {
        homeworkList.innerHTML = '';
        if (homeworks.length === 0) {
            homeworkList.innerHTML = '<div class="no-homework text-center text-muted">ไม่มีการบ้านที่ต้องทำ</div>';
        } else {
            homeworks.forEach((hw, index) => {
                const homeworkItem = document.createElement('div');
                homeworkItem.className = `homework-item ${hw.completed ? 'completed' : ''}`;
                homeworkItem.innerHTML = `
                    <div class="task-info">
                        <p><strong>วิชา:</strong> ${hw.subject}</p>
                        <p><strong>รายละเอียด:</strong> ${hw.details}</p>
                        <span class="timestamp">กำหนดส่ง: ${hw.dueDate} เวลา ${hw.dueTime}</span>
                    </div>
                    <div class="btn-group">
                        <button class="btn btn-success btn-sm" onclick="toggleCompleted(${index})">
                            เสร็จแล้ว
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteHomework(${index})">
                            ลบ
                        </button>
                    </div>
                `;
                homeworkList.appendChild(homeworkItem);
            });
        }
    }

    // ฟังก์ชันสำหรับบันทึกการบ้านใหม่
    homeworkForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const subject = document.getElementById('subject').value;
        const details = document.getElementById('details').value;
        const dueDate = document.getElementById('dueDate').value;
        const dueTime = document.getElementById('dueTime').value;

        const newHomework = {
            subject,
            details,
            dueDate,
            dueTime,
            completed: false
        };

        homeworks.push(newHomework);
        localStorage.setItem('homeworks', JSON.stringify(homeworks));
        renderHomeworks();
        homeworkForm.reset();

        // เล่นเสียงเมื่อบันทึกการบ้านสำเร็จ
        notificationSound.play();
    });

    // ตั้งค่าฟังก์ชันให้สามารถเข้าถึงจากภายนอกได้
    window.toggleCompleted = (index) => {
        homeworks[index].completed = !homeworks[index].completed;
        localStorage.setItem('homeworks', JSON.stringify(homeworks));
        renderHomeworks();
    };

    window.deleteHomework = (index) => {
        homeworks.splice(index, 1);
        localStorage.setItem('homeworks', JSON.stringify(homeworks));
        renderHomeworks();
    };

    // ฟังก์ชันตรวจสอบการแจ้งเตือน
    function checkNotifications() {
        const now = new Date();
        const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        const currentDate = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
        
        homeworks.forEach(hw => {
            if (!hw.completed && hw.dueDate === currentDate && hw.dueTime === currentTime) {
                if (document.visibilityState === 'visible') {
                    // เล่นเสียงและแสดง popup เมื่อหน้าเว็บเปิดอยู่
                    notificationSound.play();
                    showNotificationPopup(hw.subject, hw.details);
                } else {
                    // สร้าง Push Notification เมื่อหน้าเว็บถูกซ่อนอยู่
                    showPushNotification(hw.subject, hw.details);
                }
            }
        });
    }

    // ฟังก์ชันแสดง popup
    function showNotificationPopup(title, body) {
        const popup = document.createElement('div');
        popup.className = 'notification-popup';
        popup.innerHTML = `
            <div class="notification-title">การบ้านใกล้หมดเวลาแล้ว!</div>
            <div class="notification-body"><strong>${title}:</strong> ${body}</div>
            <button class="notification-close-btn">ปิด</button>
        `;
        document.body.appendChild(popup);

        popup.querySelector('.notification-close-btn').addEventListener('click', () => {
            popup.remove();
        });

        // ลบ popup อัตโนมัติหลังจาก 10 วินาที
        setTimeout(() => {
            popup.remove();
        }, 10000);
    }
    
    // ฟังก์ชันสร้าง Push Notification (ถ้าเบราว์เซอร์รองรับ)
    function showPushNotification(title, body) {
        if (!("Notification" in window)) {
            console.log("This browser does not support desktop notification");
        } else if (Notification.permission === "granted") {
            new Notification(title, { body: body });
        } else if (Notification.permission !== "denied") {
            Notification.requestPermission().then(permission => {
                if (permission === "granted") {
                    new Notification(title, { body: body });
                }
            });
        }
    }

    // ตรวจสอบทุกๆ 60 วินาที
    setInterval(checkNotifications, 60000);

    renderHomeworks();
});