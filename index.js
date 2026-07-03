// ============================================
//  BÀI HỌC 1: JAVASCRIPT CƠ BẢN
// ============================================
// Cách chạy file này:  node learn-javascript.js
//
// Quy tắc học: đọc câu hỏi -> TỰ VIẾT code trả lời ->
// chạy thử -> so sánh với suy nghĩ ban đầu.
// Mentor sẽ KHÔNG đưa đáp án sẵn, chỉ gợi ý.
// ============================================


// --- Phần 1: Biến & kiểu dữ liệu ---
// Câu hỏi: let, const và var khác nhau ở điểm nào?
// Hãy khai báo 1 biến "canGiaChung" (const) và 1 biến "soHoDan" (let).
// TODO: viết code của bạn ở dưới



// --- Phần 2: Hàm ---
// Trong dự án quản lý khu dân cư, bạn cần tính tổng tiền phí.
// Hãy viết 1 hàm tinhTongPhi(danhSachHo) nhận vào mảng các hộ,
// mỗi hộ có dạng { ten: 'A', phi: 100000 }, trả về tổng phí.
// Gợi ý: nghĩ tới reduce() hoặc vòng lặp for...of
// TODO:



// --- Phần 3: Mảng & object ---
// Cho danh sách hộ dân dưới đây. Hãy thử:
//  a) Lọc ra các hộ chưa đóng phí (daDong === false)
//  b) Lấy ra mảng chỉ chứa tên các hộ đó
const hoDan = [
  { ten: 'Nguyen Van A', phi: 100000, daDong: true },
  { ten: 'Tran Thi B',   phi: 150000, daDong: false },
  { ten: 'Le Van C',     phi: 100000, daDong: false },
];
// TODO: dùng filter() và map()



// --- Phần 4: Bất đồng bộ (async) ---
// Câu hỏi để suy nghĩ (chưa cần code): Promise dùng để làm gì?
// Khi gọi API lấy danh sách hộ dân từ server, tại sao cần async/await?
// Ghi câu trả lời của bạn dưới dạng comment:
// Trả lời:
