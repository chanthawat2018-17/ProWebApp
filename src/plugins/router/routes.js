export const routes = [
  { path: '/', redirect: '/dashboard' },

  {
    path: '/',
    component: () => import('@/layouts/default.vue'),
    children: [
      { path: 'dashboard', name: 'Dashboard', component: () => import('@/pages/dashboard.vue') },
      { path: 'part', name: 'Part', component: () => import('@/pages/part.vue') },
      { path: 'product/:id', name: 'ProductDetail', component: () => import('@/views/ProductDetail.vue') },
      { path: 'build', name: 'Build', component: () => import('@/pages/build.vue') },
      { path: 'cart', name: 'Cart', component: () => import('@/pages/Cart.vue') },
      { path: 'article/:id', name: 'ArticleDetail', component: () => import('@/views/ArticleDetail.vue'), props: true },
      { path: 'aboutus', name: 'AboutUs', component: () => import('@/pages/AboutUs.vue') },
      { path: 'contactus', name: 'Contactus', component: () => import('@/pages/Contactus.vue') },
      { path: 'insurance', name: 'Insurance', component: () => import('@/pages/insurance.vue') },
      { path: 'privacy', name: 'Privacy', component: () => import('@/pages/Privacy.vue') },

      { path: 'transaction', name: 'Transaction', component: () => import('@/pages/transaction.vue'), meta: { requiresAuth: true } },
      { path: 'profile', name: 'Profile', component: () => import('@/pages/Profile.vue'), meta: { requiresAuth: true } },
      { path: 'admin-part', name: 'AdminPart', component: () => import('@/pages/AdminPart.vue'), meta: { requiresAdmin: true } },
    ],
  },

  {
    path: '/',
    component: () => import('@/layouts/blank.vue'),
    children: [
      { path: 'login', name: 'Login', component: () => import('@/pages/login.vue'), meta: { guestOnly: true } },
      { path: 'register', name: 'Register', component: () => import('@/pages/register.vue'), meta: { guestOnly: true } },
      { path: '/:pathMatch(.*)*', component: () => import('@/pages/[...error].vue') },
    ],
  },
]
