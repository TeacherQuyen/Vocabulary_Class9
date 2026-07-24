const vocabList = [
    // Unit 1
    { topic: "Local Places & Facilities", word: "Community", type: "N", meaning: "Cộng đồng, Khu dân cư", image: "images/Unit_1/Community.jpg" },
    { topic: "Local Places & Facilities", word: "Suburb", type: "N", meaning: "Vùng ngoại ô", image: "images/Unit_1/Suburb.jpg" },
    { topic: "Local Places & Facilities", word: "Neighbourhood", type: "N", meaning: "Khu phố, Vùng lân cận", image: "images/Unit_1/Neighbourhood.jpg" },
    { topic: "Local Places & Facilities", word: "City centre", type: "N", meaning: "Trung tâm thành phố", image: "images/Unit_1/City centre.jpg" },
    { topic: "Local Places & Facilities", word: "Facilities", type: "N", meaning: "Cơ sở vật chất, Tiện nghi", image: "images/Unit_1/Facilities.jpg" },
    { topic: "Local Places & Facilities", word: "Shopping mall", type: "N", meaning: "Trung tâm mua sắm", image: "images/Unit_1/Shopping mall.jpg" },
    { topic: "Local Places & Facilities", word: "Tourist attraction", type: "N", meaning: "Điểm thu hút khách du lịch", image: "images/Unit_1/Tourist attraction.jpg" },
    { topic: "Local Places & Facilities", word: "Place of interest", type: "N", meaning: "Địa điểm đáng quan tâm, Thắng cảnh", image: "images/Unit_1/Place of interest.jpg" },
    { topic: "Local Places & Facilities", word: "Pedestrian street", type: "N", meaning: "Phố đi bộ", image: "images/Unit_1/Pedestrian street.jpg" },
    { topic: "Local Places & Facilities", word: "Park", type: "N", meaning: "Công viên", image: "images/Unit_1/Park.jpg" },
    { topic: "Local Places & Facilities", word: "Hospital", type: "N", meaning: "Bệnh viện", image: "images/Unit_1/Hospital.jpg" },
    { topic: "Local Places & Facilities", word: "Bus station", type: "N", meaning: "Trạm xe buýt", image: "images/Unit_1/Bus station.jpg" },
    { topic: "Local Places & Facilities", word: "Craft village", type: "N", meaning: "Làng nghề", image: "images/Unit_1/Craft village.jpg" },
    { topic: "Local Places & Facilities", word: "Workshop", type: "N", meaning: "Xưởng, Phân xưởng", image: "images/Unit_1/Workshop.jpg" },
    // Unit 2
    { topic: "Community Helpers", word: "Police officer", type: "N", meaning: "Cảnh sát", image: "images/Unit_2/Police officer.jpg" },
    { topic: "Community Helpers", word: "Garbage collector", type: "N", meaning: "Người thu gom rác", image: "images/Unit_2/Garbage collector.avif" },
    { topic: "Community Helpers", word: "Electrician", type: "N", meaning: "Thợ điện", image: "images/Unit_2/Electrician.jpg" },
    { topic: "Community Helpers", word: "Firefighter", type: "N", meaning: "Lính cứu hỏa", image: "images/Unit_2/Firefighter.png" },
    { topic: "Community Helpers", word: "Delivery person", type: "N", meaning: "Người giao hàng", image: "images/Unit_2/Delivery person.webp" },
    { topic: "Community Helpers", word: "Artisan", type: "N", meaning: "Nghệ nhân, Thợ thủ công", image: "images/Unit_2/Artisan.webp" },
    { topic: "Community Helpers", word: "Neighbour", type: "N", meaning: "Hàng xóm", image: "images/Unit_2/Neighbour.jpg" },
    // Unit 3
    { topic: "Traditional Handicrafts & Specialities", word: "Handicraft", type: "N", meaning: "Đồ thủ công mỹ nghệ", image: "images/Unit_3/Handicraft.jpg" },
    { topic: "Traditional Handicrafts & Specialities", word: "Pottery", type: "N", meaning: "Đồ gốm", image: "images/Unit_3/Pottery.jpg" },
    { topic: "Traditional Handicrafts & Specialities", word: "Speciality food", type: "N", meaning: "Đặc sản ẩm thực", image: "images/Unit_3/Speciality food.webp" },
    { topic: "Traditional Handicrafts & Specialities", word: "Conical hat", type: "N", meaning: "Nón lá", image: "images/Unit_3/Conical hat.jpg" },
    { topic: "Traditional Handicrafts & Specialities", word: "Lantern", type: "N", meaning: "Đèn lồng", image: "images/Unit_3/Lantern.jpg" },
    { topic: "Traditional Handicrafts & Specialities", word: "Clay", type: "N", meaning: "Đất sét", image: "images/Unit_3/Clay.webp" },
    { topic: "Traditional Handicrafts & Specialities", word: "Souvenir", type: "N", meaning: "Quà lưu niệm", image: "images/Unit_3/Souvenir.jpg" },
    { topic: "Traditional Handicrafts & Specialities", word: "Spring rolls", type: "N", meaning: "Chả giò, nem rán", image: "images/Unit_3/Spring rolls.jpg" },
    { topic: "Traditional Handicrafts & Specialities", word: "Paper fan", type: "N", meaning: "quạt giấy", image: "images/Unit_3/Paper fan.jpg" },
    { topic: "Traditional Handicrafts & Specialities", word: "Sticky rice flakes", type: "N", meaning: "Cốm, Gạo nếp non", image: "images/Unit_3/Sticky rice flakes.webp" },
    { topic: "Traditional Handicrafts & Specialities", word: "Bamboo", type: "N", meaning: "Tre, Trúc", image: "images/Unit_3/Bamboo.jpg" },
    { topic: "Traditional Handicrafts & Specialities", word: "Flower vase", type: "N", meaning: "Bình hoa", image: "images/Unit_3/Flower vase.webp" },
    { topic: "Traditional Handicrafts & Specialities", word: "Weaving", type: "N", meaning: "Nghề dệt, Việc dệt", image: "images/Unit_3/Weaving.webp" },
    // Unit 4
    { topic: "Products & Production", word: "Preserve", type: "V", meaning: "Bảo tồn, Giữ gìn", image: "images/Preserve.jpg" },
    { topic: "Products & Production", word: "Shorten", type: "V", meaning: "Rút ngắn, Làm ngắn lại", image: "images/Shorten.jpg" },
    { topic: "Products & Production", word: "Wrap", type: "V", meaning: "Gói, Bọc", image: "images/Wrap.jpg" },
    { topic: "Products & Production", word: "Technique", type: "N", meaning: "Kỹ thuật", image: "images/Technique.jpg" },
    { topic: "Products & Production", word: "Purpose", type: "N", meaning: "Mục đích", image: "images/Purpose.jpg" },
    { topic: "Products & Production", word: "Layer", type: "N", meaning: "Lớp", image: "images/Layer.jpg" },
    { topic: "Products & Production", word: "Consumer", type: "N", meaning: "Người tiêu dùng", image: "images/Consumer.jpg" },
    { topic: "Products & Production", word: "Generation", type: "N", meaning: "Thế hệ", image: "images/Generation.jpg" },
    { topic: "Products & Production", word: "Property", type: "N", meaning: "Tài sản", image: "images/Property.jpg" },
    // Unit 5
    { topic: "Daily Life & Objects", word: "Health check-up", type: "N", meaning: "Khám sức khỏe", image: "images/Health check-up.jpg" },
    { topic: "Daily Life & Objects", word: "House-warming party", type: "N", meaning: "Tiệc tân gia", image: "images/House-warming party.jpg" },
    { topic: "Daily Life & Objects", word: "Water bill", type: "N", meaning: "Hóa đơn tiền nước", image: "images/Water bill.jpg" },
    { topic: "Daily Life & Objects", word: "Electrical wires", type: "N", meaning: "Dây điện", image: "images/Electrical wires.jpg" },
    { topic: "Daily Life & Objects", word: "Rubbish", type: "N", meaning: "Rác", image: "images/Rubbish.jpg" },
    { topic: "Daily Life & Objects", word: "Goods", type: "N", meaning: "Hàng hóa", image: "images/Goods.jpg" },
    { topic: "Daily Life & Objects", word: "Uniform", type: "N", meaning: "Đồng phục", image: "images/Uniform.avif" },
    { topic: "Daily Life & Objects", word: "Bin", type: "N", meaning: "Thùng rác", image: "images/Bin.jpg" },
    { topic: "Daily Life & Objects", word: "Advice", type: "N", meaning: "Lời khuyên", image: "images/Advice.jpg" },
    // Unit 6
    { topic: "Adjectives & Descriptions", word: "Original", type: "Adj", meaning: "Nguyên bản, Ban đầu", image: "images/Original.jpg" },
    { topic: "Adjectives & Descriptions", word: "Well-known", type: "Adj", meaning: "Nổi tiếng", image: "images/Well-known.webp" },
    { topic: "Adjectives & Descriptions", word: "World-famous", type: "Adj", meaning: "Nổi tiếng thế giới", image: "images/World-famous.jpg" },
    { topic: "Adjectives & Descriptions", word: "Hard-working", type: "Adj", meaning: "Chăm chỉ, Siêng năng", image: "images/Hard-working.jpg" },
    { topic: "Adjectives & Descriptions", word: "Responsible", type: "Adj", meaning: "Có trách nhiệm", image: "images/Responsible.jpg" },
    // Unit 7
    { topic: "Actions & Verbs", word: "Deliver", type: "V", meaning: "Giao hàng", image: "images/Deliver.jpg" },
    { topic: "Actions & Verbs", word: "Protect", type: "V", meaning: "Bảo vệ", image: "images/Protect.jpg" },
    { topic: "Actions & Verbs", word: "Repair", type: "V", meaning: "Sửa chữa", image: "images/Repair.jpg" },
    { topic: "Actions & Verbs", word: "Instruct", type: "V", meaning: "Hướng dẫn, Chỉ dẫn", image: "images/Instruct.jpg" },
    { topic: "Actions & Verbs", word: "Symbolise", type: "V", meaning: "Tượng trưng cho", image: "images/Symbolise.jpg" },
    { topic: "Actions & Verbs", word: "Obey the law", type: "V phr", meaning: "Tuân thủ pháp luật", image: "images/Obey the law.jpg" },
    { topic: "Actions & Verbs", word: "Solve crimes", type: "V phr", meaning: "Giải quyết tội phạm", image: "images/Solve crimes.jpg" },
    { topic: "Actions & Verbs", word: "Sort rubbish", type: "V phr", meaning: "Phân loại rác", image: "images/Sort rubbish.jpg" },
    { topic: "Actions & Verbs", word: "Law and order", type: "N phr", meaning: "Luật pháp và Trật tự", image: "images/Law and order.jpg" },
    { topic: "Actions & Verbs", word: "Crime", type: "N", meaning: "Tội phạm", image: "images/Crime.jpg" },
    { topic: "Actions & Verbs", word: "Get on with", type: "Phr.v", meaning: "Hòa hợp với, Có quan hệ tốt với", image: "images/Get on with.jpg" },
    { topic: "Actions & Verbs", word: "Remind sb of", type: "Phr.v", meaning: "Gợi nhớ ai về điều gì", image: "images/Remind sb of.jpg" },
    // Unit 8
    { topic: "Phrasal Verbs", word: "Pass down", type: "Phr.v", meaning: "Truyền lại cho thế hệ sau", image: "images/Pass down.jpg" },
    { topic: "Phrasal Verbs", word: "Hand down", type: "Phr.v", meaning: "Truyền lại, Trao lại", image: "images/Hand down.webp" },
    { topic: "Phrasal Verbs", word: "Cut down on", type: "Phr.v", meaning: "Giảm bớt", image: "images/Cut down on.jpg" },
    { topic: "Phrasal Verbs", word: "Run out of", type: "Phr.v", meaning: "Hết, Cạn kiệt", image: "images/Run out of.webp" },
    { topic: "Phrasal Verbs", word: "Go out", type: "Phr.v", meaning: "Ra ngoài, Đi chơi", image: "images/Go out.jpg" },
    { topic: "Phrasal Verbs", word: "Look around", type: "Phr.v", meaning: "Đi xem xung quanh, Tham quan", image: "images/Look around.jpg" },
    { topic: "Phrasal Verbs", word: "Come back", type: "Phr.v", meaning: "Trở về, Quay lại", image: "images/Come back.jpg" },
    { topic: "Phrasal Verbs", word: "Find out", type: "Phr.v", meaning: "Tìm hiểu, Phát hiện", image: "images/Find out.jpg" },
    { topic: "Phrasal Verbs", word: "Take care of", type: "Phr.v", meaning: "Chăm sóc, Trông nom", image: "images/Take care of.jpg" },
    { topic: "Phrasal Verbs", word: "Move in", type: "Phr.v", meaning: "Dọn vào nhà mới", image: "images/Move in.jpg" },
    { topic: "Phrasal Verbs", word: "Put in", type: "Phr.v", meaning: "Lắp đặt", image: "images/Put in.jpg" },
    { topic: "Phrasal Verbs", word: "Put out", type: "Phr.v", meaning: "Dập tắt lửa", image: "images/Put out.jpg" },
    { topic: "Phrasal Verbs", word: "Break down", type: "Phr.v", meaning: "Hỏng, Ngừng hoạt động", image: "images/Break down.jpg" }
];

let currentIndex = 0;

function updateCard() {
    const currentItem = vocabList[currentIndex];
    
    document.getElementById("topicText").textContent = currentItem.topic;
    document.getElementById("wordText").textContent = currentItem.word;
    document.getElementById("meaningText").textContent = `(${currentItem.type.toLowerCase()}): ${currentItem.meaning}`;
    document.getElementById("counterText").textContent = `${currentIndex + 1} / ${vocabList.length}`;
    
    const imgElement = document.getElementById("wordImage");
    if (currentItem.image) {
        imgElement.src = currentItem.image;
    } else {
        imgElement.src = "images/anh-mac-dinh.jpg"; 
    }

    // Tự động xử lý nếu ảnh không tồn tại/lỗi đường dẫn
    imgElement.onerror = function() {
        this.src = "images/anh-mac-dinh.jpg";
    };

    // Vô hiệu hóa nút khi ở đầu hoặc cuối danh sách
    document.getElementById("prevBtn").disabled = (currentIndex === 0);
    document.getElementById("nextBtn").disabled = (currentIndex === vocabList.length - 1);
}

function playAudio() {
    const currentItem = vocabList[currentIndex];
    // Dừng phát âm cũ trước khi đọc âm mới
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(currentItem.word);
    utterance.lang = 'en-GB'; 
    utterance.rate = 0.9; 
    window.speechSynthesis.speak(utterance);
}

function nextCard() {
    if (currentIndex < vocabList.length - 1) {
        currentIndex++;
        updateCard();
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
    }
}

// Bổ sung phím tắt phím mũi tên & phím Space
document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowRight") {
        nextCard();
    } else if (event.key === "ArrowLeft") {
        prevCard();
    } else if (event.key === " " || event.key === "Spacebar") {
        event.preventDefault(); // Ngăn cuộn trang
        playAudio();
    }
});

window.onload = updateCard;