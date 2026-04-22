declare module DonHang {
	/** Trạng thái đơn hàng */
	export enum TrangThai {
		CHO_XAC_NHAN = 'Chờ xác nhận',
		DANG_GIAO = 'Đang giao',
		HOAN_THANH = 'Hoàn thành',
		HUY = 'Hủy',
	}

	/** Sản phẩm */
	export interface SanPham {
		maSP: string;
		tenSP: string;
		donGia: number;
		soLuong: number;
		thanhTien: number;
	}

	/** Khách hàng */
	export interface KhachHang {
		maKH: string;
		tenKH: string;
		soDienThoai: string;
		diaChi: string;
	}

	/** Sản phẩm có sẵn  */
	export interface SanPhamDanhMuc {
		maSP: string;
		tenSP: string;
		donGia: number;
		tonKho: number;
	}

	/** Đơn hàng */
	export interface Record {
		maDH: string;
		maKH: string;
		tenKH: string;
		ngayDatHang: string;
		danhSachSP: SanPham[];
		tongTien: number;
		trangThai: string;
		ghiChu?: string;
	}
}
