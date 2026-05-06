export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},

	// --- BẮT ĐẦU PHẦN THÊM MỚI CHO TH09 ---
	{
		path: '/th09',
		name: 'Thực hành 09',
		icon: 'CheckSquareOutlined',
		routes: [
			{
				path: '/th09/dashboard',
				name: 'Thống kê',
				component: './Dashboard',
			},
			{
				path: '/th09/kanban',
				name: 'Kanban Board',
				component: './Kanban',
			},
			{
				path: '/th09/tasks',
				name: 'Danh sách Task',
				component: './TaskList',
			},
		],
	},
	// --- KẾT THÚC PHẦN THÊM MỚI ---

	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},

	// DANH MUC HE THONG
	// { ... } (Giữ nguyên phần này)

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
		redirect: '/dashboard', // Nên thêm redirect để vào thẳng dashboard khi mở web
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
