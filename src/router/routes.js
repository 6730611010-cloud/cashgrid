const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'dashboard', component: () => import('../pages/DashboardPage.vue'), meta: { requiresAuth: true } },
      { path: 'transactions', name: 'transactions', component: () => import('../pages/TransactionsPage.vue'), meta: { requiresAuth: true } },
      { path: 'admin', name: 'admin', component: () => import('../pages/AdminAuditPage.vue'), meta: { requiresAuth: true, roles: ['admin'] } }
    ]
  },
  {
    path: '/login',
    component: () => import('../layouts/BlankLayout.vue'),
    children: [
      { path: '', name: 'login', component: () => import('../pages/LoginPage.vue'), meta: { requiresAuth: false } }
    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('../pages/ErrorNotFound.vue')
  }
]

export default routes