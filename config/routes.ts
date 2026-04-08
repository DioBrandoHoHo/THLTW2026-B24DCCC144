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

  // Trang chủ mock
  {
    path: '/home',
    name: 'Trang chủ',
    icon: 'HomeOutlined',
    component: '@/pages/Home',
  },
  {
    path: '/itinerary',
    name: 'Lịch trình',
    icon: 'CalendarOutlined',
    component: '@/pages/Itinerary',
  },
  {
    path: '/budget',
    name: 'Ngân sách',
    icon: 'PieChartOutlined',
    component: '@/pages/Budget',
  },
  {
    path: '/admin',
    name: 'Quản trị',
    icon: 'SettingOutlined',
    component: '@/pages/Admin',
  },

  // Giữ lại các route cũ nếu cần
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: './TrangChu',
    icon: 'HomeOutlined',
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

  // Exception pages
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
