import type { HttpContext } from '@adonisjs/core/http'
import AuditLog from '#models/audit_log'
import User from '#models/user'
import { paginate } from '#controllers/admin/helpers'

export default class AdminAuditLogsController {
  async index(ctx: HttpContext) {
    const { data, meta } = await paginate(AuditLog.query().orderBy('created_at', 'desc'), ctx, 40)
    const users = await User.query().whereIn('id', [...new Set(data.map((l) => l.userId).filter(Boolean))] as number[])
    const names = new Map(users.map((u) => [u.id, u.fullName ?? u.email]))
    return ctx.inertia.render('admin/audit_logs/index', {
      logs: data.map((l) => ({
        id: l.id,
        action: l.action,
        entity: l.entityType ? `${l.entityType} #${l.entityId}` : '—',
        actor: l.userId ? (names.get(l.userId) ?? `#${l.userId}`) : 'Hệ thống',
        ip: l.ipAddress,
        data: l.data ? JSON.stringify(l.data) : null,
        createdAt: l.createdAt.toISO()!,
      })),
      meta,
    })
  }
}
