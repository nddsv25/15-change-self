const days = [
    { title: "Thanh lọc không gian & Kỹ thuật số", goal: "Tạo môi trường sạch để bớt xao nhãng.", guide: "Dọn bàn học và điện thoại. Xóa app gây tốn thời gian.", options: "Dọn mạnh 15p HOẶC dọn đúng mặt bàn." },
    { title: "Kích hoạt năng lượng thể chất", goal: "Cơ thể khỏe mạnh thì trí óc mới minh mẫn.", guide: "Thực hiện 20 phút vận động (chạy bộ, nhảy dây).", options: "Chạy bộ ngoài trời HOẶC tập Yoga tại nhà." },
    { title: "Cai nghiện thông tin", goal: "Lấy lại khả năng tập trung sâu.", guide: "Thiết lập khung giờ 'không màn hình' (19h - 21h).", options: "Đọc 10 trang sách HOẶC viết nhật ký tương lai." },
    { title: "Con ếch mục tiêu", goal: "Ngừng trì hoãn việc khó.", guide: "Làm việc bạn sợ nhất đầu tiên vào buổi sáng.", options: "Giải bài tập khó HOẶC bù bài ngoại ngữ cũ." },
    { title: "Thiết lập nhịp sinh học", goal: "Tối ưu giấc ngủ và sự tỉnh táo.", guide: "Uống đủ nước và ngủ trước 23h.", options: "Không điện thoại 30p trước ngủ HOẶC thiền 5p." },
    { title: "Kỹ thuật Pomodoro", goal: "Duy trì tập trung không mệt mỏi.", guide: "Học 25 phút - nghỉ 5 phút. Lặp lại 4 lần.", options: "Dùng app hỗ trợ HOẶC nhìn đồng hồ treo tường." },
    { title: "Định hướng tương lai", goal: "Tìm hiểu xem mình thực sự thích gì.", guide: "Làm trắc nghiệm Holland/MBTI và nghiên cứu nghề nghiệp.", options: "Tìm 3 nghề phù hợp HOẶC hỏi anh chị khóa trên." },
    { title: "Rèn luyện diễn đạt", goal: "Tăng sự tự tin khi giao tiếp.", guide: "Nói về chủ đề yêu thích trong 3-5 phút trước gương.", options: "Quay video xem lại HOẶC viết bài blog sâu sắc." },
    { title: "Học cách học", goal: "Học ít nhưng hiểu sâu.", guide: "Thử giải thích một vấn đề khó cho trẻ 5 tuổi.", options: "Vẽ Mindmap chương học HOẶC giảng cho thú cưng." },
    { title: "Tư duy tích cực", goal: "Rèn luyện sức khỏe tinh thần.", guide: "Viết ra 3 điều tích cực bạn đã làm được hôm nay.", options: "Cảm ơn một người HOẶC tự thưởng món quà nhỏ." },
    { title: "Vượt qua vùng an toàn", goal: "Đối mặt nỗi sợ để trưởng thành.", guide: "Làm việc bạn ngại ngùng (phát biểu, bắt chuyện).", options: "Giơ tay trên lớp HOẶC nhắn tin bạn mới." },
    { title: "Quản lý tài chính", goal: "Học cách kiểm soát nguồn lực.", guide: "Thống kê tiền tiêu vặt và chia vào 3 hũ tiết kiệm.", options: "Dùng app quản lý HOẶC ghi chép sổ tay." },
    { title: "Kết nối chất lượng", goal: "Xây dựng mối quan hệ bền vững.", guide: "Trò chuyện trực tiếp 30 phút với người thân.", options: "Giúp bố mẹ việc nhà HOẶC đi dạo với bạn thân." },
    { title: "Nhìn lại hành trình", goal: "Đánh giá sự thay đổi của bản thân.", guide: "So sánh với mục tiêu ban đầu xem đã tiến bộ ra sao.", options: "Viết thư cho chính mình HOẶC trang trí sổ tổng kết." },
    { title: "Lập bản đồ mới", goal: "Duy trì thói quen bền vững lâu dài.", guide: "Chọn ra 3 thói quen bạn thích nhất để duy trì tiếp.", options: "Rủ bạn cùng làm HOẶC nâng cấp mục tiêu khó hơn." }
];

let currentDay = parseInt(localStorage.getItem('day')) || 0;
let points = parseInt(localStorage.getItem('pts')) || 0;
let myGoal = localStorage.getItem('goal') || "";

function startChallenge() {
    const input = document.getElementById('inputGoal').value;
    if (!input.trim()) return alert("Hãy nhập mục tiêu để bắt đầu!");
    myGoal = input;
    localStorage.setItem('goal', myGoal);
    updateUI();
}

function updateUI() {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));

    if (!myGoal) {
        document.getElementById('goalStep').classList.remove('hidden');
    } else if (currentDay < 15) {
        document.getElementById('challengeStep').classList.remove('hidden');
        renderDay();
    } else {
        document.getElementById('finalStep').classList.remove('hidden');
        document.getElementById('reviewGoal').innerText = myGoal;
    }
}

function renderDay() {
    const data = days[currentDay];
    document.getElementById('expPoint').innerText = points + " EXP";
    document.getElementById('progressBarFill').style.width = (currentDay / 15 * 100) + "%";
    
    // Phần hiển thị nội dung chính
    document.getElementById('dayContent').innerHTML = `
        <div class="day-indicator">Ngày ${currentDay + 1} / 15</div>
        
        <div class="day-card">
            <strong class="day-title" style="display: block; text-align: center; margin-bottom: 20px;">
                ${data.title}
            </strong>
            
            <div class="info-box">
                <b>🎯 Mục tiêu:</b>
                <p>${data.goal}</p>
            </div>
            
            <div class="info-box">
                <b>📝 Hướng dẫn:</b>
                <p>${data.guide}</p>
            </div>
            
            <div class="option-tag" style="margin-top: 20px;">
                💡 <b>Lựa chọn thực hiện:</b><br>
                <span style="display: block; margin-top: 5px; line-height: 1.5;">${data.options}</span>
            </div>
            
            <button class="btn-main" style="margin-top: 25px;" onclick="nextDay()">
                Hoàn thành ngày ${currentDay + 1}
            </button>
        </div>
    `;
    
    // Cập nhật huy hiệu dựa trên điểm
    const badge = document.getElementById('rankBadge');
    if (points >= 1500) badge.innerText = "💎 Huyền thoại";
    else if (points >= 800) badge.innerText = "🔥 Chiến binh";
    else badge.innerText = "🌱 Tập sự";
}

function nextDay() {
    currentDay++;
    points += 100;
    localStorage.setItem('day', currentDay);
    localStorage.setItem('pts', points);
    updateUI();
}

function finishSuccess() {
    alert("🌟 Chúc mừng bạn đã chinh phục mục tiêu!");
    document.getElementById('feelingArea').classList.remove('hidden');
    document.querySelector('.choice-group').classList.add('hidden');
}

function finishFail() {
    alert("Đừng nản lòng! Hãy rút kinh nghiệm và bắt đầu lại nhé.");
    restart();
}

function restart() {
    localStorage.clear();
    location.reload();
}

updateUI();