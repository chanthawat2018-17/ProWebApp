import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { useAuthStore } from '@/store/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

// meta.requiresAuth → ต้องล็อกอิน, meta.requiresAdmin → ต้องมี custom claim role=admin
router.beforeEach(async to => {
  if (!to.meta.requiresAuth && !to.meta.requiresAdmin && !to.meta.guestOnly)
    return true

  const authStore = useAuthStore()

  await authStore.waitUntilReady()

  if (to.meta.guestOnly && authStore.isLoggedIn)
    return { path: '/dashboard' }
  if ((to.meta.requiresAuth || to.meta.requiresAdmin) && !authStore.isLoggedIn)
    return { path: '/login', query: { redirect: to.fullPath } }
  if (to.meta.requiresAdmin && !authStore.isAdmin)
    return { path: '/dashboard' }

  return true
})

export default function (app) {
  app.use(router)
}
export { router }
