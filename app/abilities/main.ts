import User from '#models/user'
import { Bouncer } from '@adonisjs/bouncer'

/**
 * Nhân viên và admin được vào trang quản trị
 */
export const accessAdmin = Bouncer.ability((user: User) => {
  return user.role === 'staff' || user.role === 'admin'
})

/**
 * Chỉ admin được quản lý tài khoản nhân viên và cấu hình hệ thống
 */
export const manageSystem = Bouncer.ability((user: User) => {
  return user.role === 'admin'
})
