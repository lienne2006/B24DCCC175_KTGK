/* Danh sách khách hàng có sẵn */
export const danhSachKhachHang: DonHang.KhachHang[] = [
	{ maKH: 'KH001', tenKH: 'Hoàng Ngọc Liên', soDienThoai: '0901234567', diaChi: 'Hà Nội' },
	{ maKH: 'KH002', tenKH: 'Vũ Thị Diệu Linh', soDienThoai: '0912345678', diaChi: 'TP.HCM' },
	{ maKH: 'KH003', tenKH: 'Nguyễn Hoàng Anh', soDienThoai: '0923456789', diaChi: 'Đà Nẵng' },
	{ maKH: 'KH004', tenKH: 'Phạm Minh Đức', soDienThoai: '0934567890', diaChi: 'Hải Phòng' },
	{ maKH: 'KH005', tenKH: 'Hoàng Thị Em', soDienThoai: '0945678901', diaChi: 'Cần Thơ' },
];

/* Danh sách sản phẩm có sẵn */
export const danhSachSanPham: DonHang.SanPhamDanhMuc[] = [
	{ maSP: 'SP001', tenSP: 'Laptop Dell XPS 15', donGia: 35000000, tonKho: 20 },
	{ maSP: 'SP002', tenSP: 'iPhone 15 Pro Max', donGia: 34990000, tonKho: 50 },
	{ maSP: 'SP003', tenSP: 'Samsung Galaxy S24 Ultra', donGia: 31990000, tonKho: 30 },
	{ maSP: 'SP004', tenSP: 'iPad Air M2', donGia: 18990000, tonKho: 25 },
	{ maSP: 'SP005', tenSP: 'AirPods Pro 2', donGia: 6790000, tonKho: 100 },
	{ maSP: 'SP006', tenSP: 'Apple Watch Ultra 2', donGia: 23990000, tonKho: 15 },
	{ maSP: 'SP007', tenSP: 'Bàn phím cơ Keychron K8', donGia: 2490000, tonKho: 80 },
	{ maSP: 'SP008', tenSP: 'Chuột Logitech MX Master 3S', donGia: 2690000, tonKho: 60 },
	{ maSP: 'SP009', tenSP: 'Màn hình LG 27" 4K', donGia: 12990000, tonKho: 10 },
	{ maSP: 'SP010', tenSP: 'Tai nghe Sony WH-1000XM5', donGia: 8490000, tonKho: 40 },
];

/* Trạng thái đơn hàng */
export const TRANG_THAI = {
	CHO_XAC_NHAN: 'Chờ xác nhận',
	DANG_GIAO: 'Đang giao',
	HOAN_THANH: 'Hoàn thành',
	HUY: 'Hủy',
};

/* Dữ liệu mẫu */
const duLieuMau: DonHang.Record[] = [
	{
		maDH: 'DH001',
		maKH: 'KH001',
		tenKH: 'Hoàng Ngọc Liên',
		ngayDatHang: '2024-12-01',
		danhSachSP: [
			{ maSP: 'SP001', tenSP: 'Laptop Dell XPS 15', donGia: 35000000, soLuong: 1, thanhTien: 35000000 },
			{ maSP: 'SP005', tenSP: 'AirPods Pro 2', donGia: 6790000, soLuong: 1, thanhTien: 6790000 },
		],
		tongTien: 41790000,
		trangThai: TRANG_THAI.HOAN_THANH,
	},
	{
		maDH: 'DH002',
		maKH: 'KH002',
		tenKH: 'Vũ Thị Diệu Linh',
		ngayDatHang: '2024-12-05',
		danhSachSP: [
			{ maSP: 'SP002', tenSP: 'iPhone 15 Pro Max', donGia: 34990000, soLuong: 2, thanhTien: 69980000 },
		],
		tongTien: 69980000,
		trangThai: TRANG_THAI.DANG_GIAO,
	},
	{
		maDH: 'DH003',
		maKH: 'KH003',
		tenKH: 'Lê Hoàng Cường',
		ngayDatHang: '2024-12-10',
		danhSachSP: [
			{ maSP: 'SP004', tenSP: 'iPad Air M2', donGia: 18990000, soLuong: 1, thanhTien: 18990000 },
			{ maSP: 'SP008', tenSP: 'Chuột Logitech MX Master 3S', donGia: 2690000, soLuong: 2, thanhTien: 5380000 },
		],
		tongTien: 24370000,
		trangThai: TRANG_THAI.CHO_XAC_NHAN,
	},
	{
		maDH: 'DH004',
		maKH: 'KH004',
		tenKH: 'Phạm Minh Đức',
		ngayDatHang: '2024-12-15',
		danhSachSP: [
			{ maSP: 'SP010', tenSP: 'Tai nghe Sony WH-1000XM5', donGia: 8490000, soLuong: 1, thanhTien: 8490000 },
		],
		tongTien: 8490000,
		trangThai: TRANG_THAI.HUY,
	},
	{
		maDH: 'DH005',
		maKH: 'KH005',
		tenKH: 'Hoàng Thị Em',
		ngayDatHang: '2024-12-20',
		danhSachSP: [
			{ maSP: 'SP003', tenSP: 'Samsung Galaxy S24 Ultra', donGia: 31990000, soLuong: 1, thanhTien: 31990000 },
			{ maSP: 'SP007', tenSP: 'Bàn phím cơ Keychron K8', donGia: 2490000, soLuong: 1, thanhTien: 2490000 },
			{ maSP: 'SP009', tenSP: 'Màn hình LG 27" 4K', donGia: 12990000, soLuong: 1, thanhTien: 12990000 },
		],
		tongTien: 47470000,
		trangThai: TRANG_THAI.CHO_XAC_NHAN,
	},
];

const LOCAL_STORAGE_KEY = 'donhang_data';

/*Lấy danh sách đơn hàng từ localStorage */
export const getDonHangData = (): DonHang.Record[] => {
	const data = localStorage.getItem(LOCAL_STORAGE_KEY);
	if (!data) {
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(duLieuMau));
		return duLieuMau;
	}
	return JSON.parse(data);
};

/* Lưu danh sách đơn hàng vào localStorage */
export const saveDonHangData = (data: DonHang.Record[]): void => {
	localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
};

/* Thêm đơn hàng mới */
export const themDonHang = (donHang: DonHang.Record): DonHang.Record[] => {
	const data = getDonHangData();
	data.unshift(donHang);
	saveDonHangData(data);
	return data;
};

/* Cập nhật đơn hàng */
export const capNhatDonHang = (donHang: DonHang.Record): DonHang.Record[] => {
	const data = getDonHangData();
	const index = data.findIndex((item) => item.maDH === donHang.maDH);
	if (index !== -1) {
		data[index] = donHang;
	}
	saveDonHangData(data);
	return data;
};

/* Hủy đơn hàng */
export const huyDonHang = (maDH: string): DonHang.Record[] => {
	const data = getDonHangData();
	const index = data.findIndex((item) => item.maDH === maDH);
	if (index !== -1) {
		data[index].trangThai = TRANG_THAI.HUY;
	}
	saveDonHangData(data);
	return data;
};

/* Kiểm tra trùng mã đơn hàng */
export const kiemTraTrungMaDH = (maDH: string, maDHHienTai?: string): boolean => {
	const data = getDonHangData();
	return data.some((item) => item.maDH === maDH && item.maDH !== maDHHienTai);
};
