import { getDonHangData, saveDonHangData, TRANG_THAI } from '@/services/DonHang';
import { message } from 'antd';
import { useState } from 'react';

export default () => {
	const [data, setData] = useState<DonHang.Record[]>([]);
	const [visible, setVisible] = useState<boolean>(false);
	const [isEdit, setIsEdit] = useState<boolean>(false);
	const [row, setRow] = useState<DonHang.Record>();
	const [loading, setLoading] = useState<boolean>(false);

	/** Lấy danh sách đơn hàng */
	const getDataDonHang = () => {
		setLoading(true);
		try {
			const result = getDonHangData();
			setData(result);
		} catch (error) {
			message.error('Lỗi khi tải dữ liệu đơn hàng!');
		} finally {
			setLoading(false);
		}
	};

	/** Thêm đơn hàng */
	const themDonHang = (donHang: DonHang.Record) => {
		try {
			const currentData = getDonHangData();
			currentData.unshift(donHang);
			saveDonHangData(currentData);
			setData(currentData);
			message.success('Thêm đơn hàng thành công!');
			setVisible(false);
		} catch (error) {
			message.error('Thêm đơn hàng thất bại!');
		}
	};

	/** Cập nhật đơn hàng */
	const capNhatDonHang = (donHang: DonHang.Record) => {
		try {
			const currentData = getDonHangData();
			const index = currentData.findIndex((item) => item.maDH === donHang.maDH);
			if (index !== -1) {
				currentData[index] = donHang;
				saveDonHangData(currentData);
				setData([...currentData]);
				message.success('Cập nhật đơn hàng thành công!');
				setVisible(false);
			} else {
				message.error('Không tìm thấy đơn hàng!');
			}
		} catch (error) {
			message.error('Cập nhật đơn hàng thất bại!');
		}
	};

	/** Hủy đơn hàng */
	const huyDonHangAction = (maDH: string) => {
		try {
			const currentData = getDonHangData();
			const index = currentData.findIndex((item) => item.maDH === maDH);
			if (index !== -1) {
				if (currentData[index].trangThai !== TRANG_THAI.CHO_XAC_NHAN) {
					message.warning('Chỉ được hủy đơn hàng ở trạng thái "Chờ xác nhận"!');
					return;
				}
				currentData[index].trangThai = TRANG_THAI.HUY;
				saveDonHangData(currentData);
				setData([...currentData]);
				message.success('Hủy đơn hàng thành công!');
			}
		} catch (error) {
			message.error('Hủy đơn hàng thất bại!');
		}
	};

	return {
		data,
		setData,
		visible,
		setVisible,
		isEdit,
		setIsEdit,
		row,
		setRow,
		loading,
		getDataDonHang,
		themDonHang,
		capNhatDonHang,
		huyDonHangAction,
	};
};
