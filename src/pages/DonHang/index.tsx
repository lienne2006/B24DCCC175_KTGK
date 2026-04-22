import { TRANG_THAI } from '@/services/DonHang';
import {
	ExclamationCircleOutlined,
	EyeOutlined,
	EditOutlined,
	PlusOutlined,
	SearchOutlined,
	StopOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import {
	Button,
	Card,
	Col,
	Descriptions,
	Input,
	Modal,
	Row,
	Select,
	Space,
	Table,
	Tag,
	Tooltip,
	Typography,
} from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormDonHang from './Form';

const { Text, Title } = Typography;

/** Map trạng thái với màu tag */
const trangThaiColor: Record<string, string> = {
	[TRANG_THAI.CHO_XAC_NHAN]: 'gold',
	[TRANG_THAI.DANG_GIAO]: 'blue',
	[TRANG_THAI.HOAN_THANH]: 'green',
	[TRANG_THAI.HUY]: 'red',
};

const DonHangPage = () => {
	const {
		data,
		loading,
		visible,
		setVisible,
		isEdit,
		setIsEdit,
		setRow,
		getDataDonHang,
		huyDonHangAction,
	} = useModel('donhang');

	const [searchText, setSearchText] = useState<string>('');
	const [filterTrangThai, setFilterTrangThai] = useState<string | undefined>();
	const [sortField, setSortField] = useState<string>('ngayDatHang');
	const [sortOrder, setSortOrder] = useState<string>('descend');
	const [detailVisible, setDetailVisible] = useState<boolean>(false);
	const [detailRecord, setDetailRecord] = useState<DonHang.Record>();

	useEffect(() => {
		getDataDonHang();
	}, []);

	/** Lọc và sắp xếp dữ liệu */
	const getFilteredData = () => {
		let filtered = [...data];

		// Tìm kiếm theo mã đơn hàng hoặc tên khách hàng
		if (searchText) {
			const search = searchText.toLowerCase();
			filtered = filtered.filter(
				(item) =>
					item.maDH.toLowerCase().includes(search) || item.tenKH.toLowerCase().includes(search),
			);
		}

		// Lọc theo trạng thái
		if (filterTrangThai) {
			filtered = filtered.filter((item) => item.trangThai === filterTrangThai);
		}

		// Sắp xếp
		filtered.sort((a, b) => {
			let compare = 0;
			if (sortField === 'ngayDatHang') {
				compare = moment(a.ngayDatHang).valueOf() - moment(b.ngayDatHang).valueOf();
			} else if (sortField === 'tongTien') {
				compare = a.tongTien - b.tongTien;
			}
			return sortOrder === 'ascend' ? compare : -compare;
		});

		return filtered;
	};

	/** Xác nhận hủy đơn hàng */
	const xacNhanHuy = (record: DonHang.Record) => {
		if (record.trangThai !== TRANG_THAI.CHO_XAC_NHAN) {
			Modal.warning({
				title: 'Không thể hủy',
				content: `Chỉ được hủy đơn hàng ở trạng thái "${TRANG_THAI.CHO_XAC_NHAN}". Đơn hàng này đang ở trạng thái "${record.trangThai}".`,
			});
			return;
		}
		Modal.confirm({
			title: 'Xác nhận hủy đơn hàng',
			icon: <ExclamationCircleOutlined />,
			content: (
				<div>
					<p>
						Bạn có chắc chắn muốn hủy đơn hàng <strong>{record.maDH}</strong>?
					</p>
					<p>
						Khách hàng: <strong>{record.tenKH}</strong>
					</p>
					<p>
						Tổng tiền: <strong style={{ color: '#f5222d' }}>{record.tongTien.toLocaleString('vi-VN')} ₫</strong>
					</p>
				</div>
			),
			okText: 'Xác nhận hủy',
			okType: 'danger',
			cancelText: 'Không',
			onOk: () => huyDonHangAction(record.maDH),
		});
	};

	/** Xem chi tiết đơn hàng */
	const xemChiTiet = (record: DonHang.Record) => {
		setDetailRecord(record);
		setDetailVisible(true);
	};

	/** Columns */
	const columns = [
		{
			title: 'Mã ĐH',
			dataIndex: 'maDH',
			key: 'maDH',
			width: 100,
			render: (val: string) => <Text strong style={{ color: '#1890ff' }}>{val}</Text>,
		},
		{
			title: 'Khách hàng',
			dataIndex: 'tenKH',
			key: 'tenKH',
			width: 180,
		},
		{
			title: 'Ngày đặt hàng',
			dataIndex: 'ngayDatHang',
			key: 'ngayDatHang',
			width: 130,
			render: (val: string) => moment(val).format('DD/MM/YYYY'),
		},
		{
			title: 'Số SP',
			key: 'soSP',
			width: 70,
			align: 'center' as const,
			render: (_: any, record: DonHang.Record) => (
				<Tag>{record.danhSachSP?.length || 0}</Tag>
			),
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'tongTien',
			key: 'tongTien',
			width: 160,
			render: (val: number) => (
				<Text strong style={{ color: '#f5222d' }}>
					{val?.toLocaleString('vi-VN')} ₫
				</Text>
			),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			key: 'trangThai',
			width: 140,
			render: (val: string) => <Tag color={trangThaiColor[val] || 'default'}>{val}</Tag>,
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: 150,
			align: 'center' as const,
			render: (_: any, record: DonHang.Record) => (
				<Space>
					<Tooltip title='Xem chi tiết'>
						<Button
							type='text'
							icon={<EyeOutlined />}
							onClick={() => xemChiTiet(record)}
							style={{ color: '#1890ff' }}
						/>
					</Tooltip>
					<Tooltip title='Chỉnh sửa'>
						<Button
							type='text'
							icon={<EditOutlined />}
							onClick={() => {
								setVisible(true);
								setRow(record);
								setIsEdit(true);
							}}
							style={{ color: '#52c41a' }}
							disabled={record.trangThai === TRANG_THAI.HUY || record.trangThai === TRANG_THAI.HOAN_THANH}
						/>
					</Tooltip>
					<Tooltip title='Hủy đơn'>
						<Button
							type='text'
							danger
							icon={<StopOutlined />}
							onClick={() => xacNhanHuy(record)}
							disabled={record.trangThai !== TRANG_THAI.CHO_XAC_NHAN}
						/>
					</Tooltip>
				</Space>
			),
		},
	];

	/** Thống kê */
	const thongKe = {
		tongDon: data.length,
		choXacNhan: data.filter((d) => d.trangThai === TRANG_THAI.CHO_XAC_NHAN).length,
		dangGiao: data.filter((d) => d.trangThai === TRANG_THAI.DANG_GIAO).length,
		hoanThanh: data.filter((d) => d.trangThai === TRANG_THAI.HOAN_THANH).length,
		huy: data.filter((d) => d.trangThai === TRANG_THAI.HUY).length,
		tongDoanhThu: data
			.filter((d) => d.trangThai !== TRANG_THAI.HUY)
			.reduce((sum, d) => sum + d.tongTien, 0),
	};

	return (
		<PageContainer title={false}>
			{/* Thống kê */}
			<Row gutter={16} style={{ marginBottom: 16 }}>
				<Col span={4}>
					<Card size='small' style={{ textAlign: 'center', borderLeft: '3px solid #1890ff' }}>
						<Text type='secondary'>Tổng đơn</Text>
						<Title level={4} style={{ margin: 0, color: '#1890ff' }}>
							{thongKe.tongDon}
						</Title>
					</Card>
				</Col>
				<Col span={4}>
					<Card size='small' style={{ textAlign: 'center', borderLeft: '3px solid #faad14' }}>
						<Text type='secondary'>Chờ xác nhận</Text>
						<Title level={4} style={{ margin: 0, color: '#faad14' }}>
							{thongKe.choXacNhan}
						</Title>
					</Card>
				</Col>
				<Col span={4}>
					<Card size='small' style={{ textAlign: 'center', borderLeft: '3px solid #1890ff' }}>
						<Text type='secondary'>Đang giao</Text>
						<Title level={4} style={{ margin: 0, color: '#1890ff' }}>
							{thongKe.dangGiao}
						</Title>
					</Card>
				</Col>
				<Col span={4}>
					<Card size='small' style={{ textAlign: 'center', borderLeft: '3px solid #52c41a' }}>
						<Text type='secondary'>Hoàn thành</Text>
						<Title level={4} style={{ margin: 0, color: '#52c41a' }}>
							{thongKe.hoanThanh}
						</Title>
					</Card>
				</Col>
				<Col span={4}>
					<Card size='small' style={{ textAlign: 'center', borderLeft: '3px solid #ff4d4f' }}>
						<Text type='secondary'>Đã hủy</Text>
						<Title level={4} style={{ margin: 0, color: '#ff4d4f' }}>
							{thongKe.huy}
						</Title>
					</Card>
				</Col>
				<Col span={4}>
					<Card size='small' style={{ textAlign: 'center', borderLeft: '3px solid #722ed1' }}>
						<Text type='secondary'>Doanh thu</Text>
						<Title level={5} style={{ margin: 0, color: '#722ed1' }}>
							{(thongKe.tongDoanhThu / 1000000).toFixed(1)}M
						</Title>
					</Card>
				</Col>
			</Row>

			{/* Bộ lọc */}
			<Card size='small' style={{ marginBottom: 16 }}>
				<Row gutter={16} align='middle'>
					<Col span={7}>
						<Input
							placeholder='Tìm theo mã đơn hàng hoặc tên khách hàng...'
							prefix={<SearchOutlined />}
							value={searchText}
							onChange={(e) => setSearchText(e.target.value)}
							allowClear
						/>
					</Col>
					<Col span={5}>
						<Select
							placeholder='Lọc theo trạng thái'
							value={filterTrangThai}
							onChange={(val) => setFilterTrangThai(val)}
							allowClear
							style={{ width: '100%' }}
						>
							<Select.Option value={TRANG_THAI.CHO_XAC_NHAN}>
								<Tag color='gold'>Chờ xác nhận</Tag>
							</Select.Option>
							<Select.Option value={TRANG_THAI.DANG_GIAO}>
								<Tag color='blue'>Đang giao</Tag>
							</Select.Option>
							<Select.Option value={TRANG_THAI.HOAN_THANH}>
								<Tag color='green'>Hoàn thành</Tag>
							</Select.Option>
							<Select.Option value={TRANG_THAI.HUY}>
								<Tag color='red'>Hủy</Tag>
							</Select.Option>
						</Select>
					</Col>
					<Col span={4}>
						<Select
							value={sortField}
							onChange={(val) => setSortField(val)}
							style={{ width: '100%' }}
						>
							<Select.Option value='ngayDatHang'>Sắp xếp: Ngày đặt</Select.Option>
							<Select.Option value='tongTien'>Sắp xếp: Tổng tiền</Select.Option>
						</Select>
					</Col>
					<Col span={3}>
						<Select
							value={sortOrder}
							onChange={(val) => setSortOrder(val)}
							style={{ width: '100%' }}
						>
							<Select.Option value='descend'>Giảm dần</Select.Option>
							<Select.Option value='ascend'>Tăng dần</Select.Option>
						</Select>
					</Col>
					<Col span={5} style={{ textAlign: 'right' }}>
						<Button
							type='primary'
							icon={<PlusOutlined />}
							onClick={() => {
								setVisible(true);
								setIsEdit(false);
								setRow(undefined);
							}}
						>
							Thêm đơn hàng
						</Button>
					</Col>
				</Row>
			</Card>

			{/* Bảng dữ liệu */}
			<Card>
				<Table
					dataSource={getFilteredData()}
					columns={columns}
					rowKey='maDH'
					loading={loading}
					pagination={{
						pageSize: 10,
						showSizeChanger: true,
						showTotal: (total) => `Tổng ${total} đơn hàng`,
					}}
					bordered
					size='middle'
				/>
			</Card>

			{/* Modal thêm/sửa đơn hàng */}
			<Modal
				destroyOnClose
				footer={false}
				title={isEdit ? '✏️ Chỉnh sửa đơn hàng' : '➕ Thêm đơn hàng mới'}
				visible={visible}
				onCancel={() => setVisible(false)}
				width={900}
			>
				<FormDonHang />
			</Modal>

			{/* Modal xem chi tiết */}
			<Modal
				title={`📋 Chi tiết đơn hàng ${detailRecord?.maDH || ''}`}
				visible={detailVisible}
				onCancel={() => setDetailVisible(false)}
				footer={[
					<Button key='close' onClick={() => setDetailVisible(false)}>
						Đóng
					</Button>,
				]}
				width={800}
			>
				{detailRecord && (
					<div>
						<Descriptions bordered column={2} size='small' style={{ marginBottom: 16 }}>
							<Descriptions.Item label='Mã đơn hàng'>
								<Text strong>{detailRecord.maDH}</Text>
							</Descriptions.Item>
							<Descriptions.Item label='Trạng thái'>
								<Tag color={trangThaiColor[detailRecord.trangThai]}>
									{detailRecord.trangThai}
								</Tag>
							</Descriptions.Item>
							<Descriptions.Item label='Khách hàng'>{detailRecord.tenKH}</Descriptions.Item>
							<Descriptions.Item label='Ngày đặt'>
								{moment(detailRecord.ngayDatHang).format('DD/MM/YYYY')}
							</Descriptions.Item>
							<Descriptions.Item label='Tổng tiền' span={2}>
								<Text strong style={{ color: '#f5222d', fontSize: 16 }}>
									{detailRecord.tongTien?.toLocaleString('vi-VN')} ₫
								</Text>
							</Descriptions.Item>
							{detailRecord.ghiChu && (
								<Descriptions.Item label='Ghi chú' span={2}>
									{detailRecord.ghiChu}
								</Descriptions.Item>
							)}
						</Descriptions>

						<Text strong style={{ display: 'block', marginBottom: 8 }}>
							📦 Danh sách sản phẩm:
						</Text>
						<Table
							dataSource={detailRecord.danhSachSP}
							rowKey='maSP'
							size='small'
							bordered
							pagination={false}
							columns={[
								{ title: 'Mã SP', dataIndex: 'maSP', width: 80 },
								{ title: 'Tên sản phẩm', dataIndex: 'tenSP' },
								{
									title: 'Đơn giá',
									dataIndex: 'donGia',
									width: 140,
									render: (v: number) => v?.toLocaleString('vi-VN') + ' ₫',
								},
								{ title: 'SL', dataIndex: 'soLuong', width: 60, align: 'center' as const },
								{
									title: 'Thành tiền',
									dataIndex: 'thanhTien',
									width: 140,
									render: (v: number) => (
										<Text strong style={{ color: '#1890ff' }}>
											{v?.toLocaleString('vi-VN')} ₫
										</Text>
									),
								},
							]}
						/>
					</div>
				)}
			</Modal>
		</PageContainer>
	);
};

export default DonHangPage;
