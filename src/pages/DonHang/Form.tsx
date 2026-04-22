import { danhSachKhachHang, danhSachSanPham, kiemTraTrungMaDH, TRANG_THAI } from '@/services/DonHang';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Col, DatePicker, Form, Input, InputNumber, Modal, Row, Select, Table, Tag, Typography } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const { Text } = Typography;

const FormDonHang = () => {
	const { row, isEdit, setVisible, themDonHang, capNhatDonHang } = useModel('donhang');
	const [form] = Form.useForm();
	const [danhSachSP, setDanhSachSP] = useState<DonHang.SanPham[]>([]);
	const [tongTien, setTongTien] = useState<number>(0);
	const [modalSP, setModalSP] = useState<boolean>(false);

	useEffect(() => {
		if (isEdit && row) {
			form.setFieldsValue({
				maDH: row.maDH,
				maKH: row.maKH,
				ngayDatHang: moment(row.ngayDatHang),
				trangThai: row.trangThai,
				ghiChu: row.ghiChu,
			});
			setDanhSachSP(row.danhSachSP || []);
			setTongTien(row.tongTien || 0);
		}
	}, [isEdit, row]);

	/** Tính tổng tiền */
	const tinhTongTien = (list: DonHang.SanPham[]) => {
		const total = list.reduce((sum, item) => sum + item.thanhTien, 0);
		setTongTien(total);
		return total;
	};

	/** Thêm sản phẩm vào đơn */
	const themSanPham = (maSP: string) => {
		const sp = danhSachSanPham.find((item) => item.maSP === maSP);
		if (!sp) return;

		const existing = danhSachSP.find((item) => item.maSP === maSP);
		if (existing) {
			const updated = danhSachSP.map((item) =>
				item.maSP === maSP
					? { ...item, soLuong: item.soLuong + 1, thanhTien: (item.soLuong + 1) * item.donGia }
					: item,
			);
			setDanhSachSP(updated);
			tinhTongTien(updated);
		} else {
			const newItem: DonHang.SanPham = {
				maSP: sp.maSP,
				tenSP: sp.tenSP,
				donGia: sp.donGia,
				soLuong: 1,
				thanhTien: sp.donGia,
			};
			const updated = [...danhSachSP, newItem];
			setDanhSachSP(updated);
			tinhTongTien(updated);
		}
		setModalSP(false);
	};

	/** Xóa sản phẩm khỏi đơn */
	const xoaSanPham = (maSP: string) => {
		const updated = danhSachSP.filter((item) => item.maSP !== maSP);
		setDanhSachSP(updated);
		tinhTongTien(updated);
	};

	/** Cập nhật số lượng */
	const capNhatSoLuong = (maSP: string, soLuong: number) => {
		if (soLuong < 1) return;
		const updated = danhSachSP.map((item) =>
			item.maSP === maSP ? { ...item, soLuong, thanhTien: soLuong * item.donGia } : item,
		);
		setDanhSachSP(updated);
		tinhTongTien(updated);
	};

	/** Submit form */
	const onFinish = (values: any) => {
		if (danhSachSP.length === 0) {
			Modal.warning({ title: 'Cảnh báo', content: 'Vui lòng chọn ít nhất 1 sản phẩm!' });
			return;
		}

		// Kiểm tra trùng mã đơn hàng
		if (kiemTraTrungMaDH(values.maDH, isEdit ? row?.maDH : undefined)) {
			Modal.error({ title: 'Lỗi', content: 'Mã đơn hàng đã tồn tại!' });
			return;
		}

		const khachHang = danhSachKhachHang.find((kh) => kh.maKH === values.maKH);
		const donHang: DonHang.Record = {
			maDH: values.maDH,
			maKH: values.maKH,
			tenKH: khachHang?.tenKH || '',
			ngayDatHang: values.ngayDatHang.format('YYYY-MM-DD'),
			danhSachSP: danhSachSP,
			tongTien: tongTien,
			trangThai: values.trangThai || TRANG_THAI.CHO_XAC_NHAN,
			ghiChu: values.ghiChu,
		};

		if (isEdit) {
			capNhatDonHang(donHang);
		} else {
			themDonHang(donHang);
		}
	};

	/** Columns cho bảng sản phẩm */
	const columnsSanPham = [
		{
			title: 'Mã SP',
			dataIndex: 'maSP',
			key: 'maSP',
			width: 100,
		},
		{
			title: 'Tên sản phẩm',
			dataIndex: 'tenSP',
			key: 'tenSP',
		},
		{
			title: 'Đơn giá',
			dataIndex: 'donGia',
			key: 'donGia',
			width: 150,
			render: (val: number) => val?.toLocaleString('vi-VN') + ' ₫',
		},
		{
			title: 'Số lượng',
			dataIndex: 'soLuong',
			key: 'soLuong',
			width: 120,
			render: (val: number, record: DonHang.SanPham) => (
				<InputNumber
					min={1}
					value={val}
					onChange={(v) => capNhatSoLuong(record.maSP, v as number)}
					size='small'
					style={{ width: 80 }}
				/>
			),
		},
		{
			title: 'Thành tiền',
			dataIndex: 'thanhTien',
			key: 'thanhTien',
			width: 150,
			render: (val: number) => <Text strong style={{ color: '#1890ff' }}>{val?.toLocaleString('vi-VN')} ₫</Text>,
		},
		{
			title: '',
			key: 'action',
			width: 50,
			render: (_: any, record: DonHang.SanPham) => (
				<Button type='text' danger icon={<DeleteOutlined />} onClick={() => xoaSanPham(record.maSP)} size='small' />
			),
		},
	];

	return (
		<div>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Row gutter={16}>
					<Col span={8}>
						<Form.Item
							label='Mã đơn hàng'
							name='maDH'
							rules={[{ required: true, message: 'Vui lòng nhập mã đơn hàng!' }]}
						>
							<Input placeholder='VD: DH006' disabled={isEdit} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item
							label='Khách hàng'
							name='maKH'
							rules={[{ required: true, message: 'Vui lòng chọn khách hàng!' }]}
						>
							<Select placeholder='Chọn khách hàng' showSearch optionFilterProp='children'>
								{danhSachKhachHang.map((kh) => (
									<Select.Option key={kh.maKH} value={kh.maKH}>
										{kh.tenKH} - {kh.soDienThoai}
									</Select.Option>
								))}
							</Select>
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item
							label='Ngày đặt hàng'
							name='ngayDatHang'
							rules={[{ required: true, message: 'Vui lòng chọn ngày!' }]}
						>
							<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' placeholder='Chọn ngày' />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={16}>
					<Col span={8}>
						<Form.Item label='Trạng thái' name='trangThai' initialValue={TRANG_THAI.CHO_XAC_NHAN}>
							<Select>
								<Select.Option value={TRANG_THAI.CHO_XAC_NHAN}>{TRANG_THAI.CHO_XAC_NHAN}</Select.Option>
								<Select.Option value={TRANG_THAI.DANG_GIAO}>{TRANG_THAI.DANG_GIAO}</Select.Option>
								<Select.Option value={TRANG_THAI.HOAN_THANH}>{TRANG_THAI.HOAN_THANH}</Select.Option>
								<Select.Option value={TRANG_THAI.HUY}>{TRANG_THAI.HUY}</Select.Option>
							</Select>
						</Form.Item>
					</Col>
					<Col span={16}>
						<Form.Item label='Ghi chú' name='ghiChu'>
							<Input.TextArea rows={1} placeholder='Ghi chú cho đơn hàng...' />
						</Form.Item>
					</Col>
				</Row>

				{/* Danh sách sản phẩm */}
				<div style={{ marginBottom: 16 }}>
					<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
						<Text strong style={{ fontSize: 15 }}>📦 Danh sách sản phẩm trong đơn</Text>
						<Button type='dashed' icon={<PlusOutlined />} onClick={() => setModalSP(true)}>
							Thêm sản phẩm
						</Button>
					</div>
					<Table
						dataSource={danhSachSP}
						columns={columnsSanPham}
						rowKey='maSP'
						pagination={false}
						size='small'
						bordered
						locale={{ emptyText: 'Chưa có sản phẩm nào. Bấm "Thêm sản phẩm" để bắt đầu.' }}
					/>
					<div style={{ textAlign: 'right', marginTop: 8, padding: '8px 16px', background: '#f0f5ff', borderRadius: 4 }}>
						<Text style={{ fontSize: 16 }}>
							Tổng tiền: <Text strong style={{ fontSize: 18, color: '#f5222d' }}>{tongTien.toLocaleString('vi-VN')} ₫</Text>
						</Text>
					</div>
				</div>

				<div className='form-footer' style={{ textAlign: 'right', marginTop: 16 }}>
					<Button onClick={() => setVisible(false)} style={{ marginRight: 8 }}>
						Hủy bỏ
					</Button>
					<Button htmlType='submit' type='primary'>
						{isEdit ? 'Cập nhật' : 'Thêm mới'}
					</Button>
				</div>
			</Form>

			{/* Modal chọn sản phẩm */}
			<Modal
				title='📋 Chọn sản phẩm'
				visible={modalSP}
				onCancel={() => setModalSP(false)}
				footer={false}
				width={700}
			>
				<Table
					dataSource={danhSachSanPham}
					rowKey='maSP'
					size='small'
					pagination={false}
					columns={[
						{ title: 'Mã SP', dataIndex: 'maSP', key: 'maSP', width: 100 },
						{ title: 'Tên sản phẩm', dataIndex: 'tenSP', key: 'tenSP' },
						{
							title: 'Đơn giá',
							dataIndex: 'donGia',
							key: 'donGia',
							width: 150,
							render: (val: number) => val?.toLocaleString('vi-VN') + ' ₫',
						},
						{
							title: 'Tồn kho',
							dataIndex: 'tonKho',
							key: 'tonKho',
							width: 80,
							render: (val: number) => <Tag color={val > 20 ? 'green' : 'orange'}>{val}</Tag>,
						},
						{
							title: '',
							key: 'action',
							width: 80,
							render: (_: any, record: DonHang.SanPhamDanhMuc) => (
								<Button
									type='primary'
									size='small'
									icon={<PlusOutlined />}
									onClick={() => themSanPham(record.maSP)}
								>
									Chọn
								</Button>
							),
						},
					]}
				/>
			</Modal>
		</div>
	);
};

export default FormDonHang;
