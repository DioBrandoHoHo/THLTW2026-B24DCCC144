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
  // SỨC KHỎE & THỂ DỤC (PHẦN MỚI THÊM)
  {
    path: '/health-app',
    name: 'Quản lý sức khỏe',
    icon: 'HeartOutlined', // Antd Icon
    routes: [
      {
        path: '/health-app/dashboard',
        name: 'Bảng điều khiển',
        icon: 'DashboardOutlined',
        component: './Dashboard',
      },
      {
        path: '/health-app/workout-log',
        name: 'Nhật ký tập luyện',
        icon: 'HistoryOutlined',
        component: './WorkoutLog',
      },
      {
        path: '/health-app/health-stats',
        name: 'Chỉ số cơ thể',
        icon: 'LineChartOutlined',
        component: './HealthStats',
      },
      {
        path: '/health-app/goals',
        name: 'Mục tiêu cá nhân',
        icon: 'FlagOutlined',
        component: './Goals',
      },
      {
        path: '/health-app/library',
        name: 'Thư viện bài tập',
        icon: 'BookOutlined',
        component: './ExerciseLibrary',
      },
    ],
  },

  ///////////////////////////////////
  // DEFAULT MENU (GIỮ NGUYÊN CỦA BẠN)
  {
    path: '/dashboard',
    name: 'Dashboard cũ',
    component: './TrangChu',
    icon: 'HomeOutlined',
  },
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
    redirect: '/health-app/dashboard', // Chuyển hướng mặc định vào app mới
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