import type { HttpContext } from '@adonisjs/core/http'
import AuditLog from '#models/audit_log'

export default class AuditService {
  static async log(
    ctx: HttpContext,
    action: string,
    entity?: { type: string; id: number } | null,
    data?: Record<string, unknown> | null
  ) {
    await AuditLog.create({
      userId: ctx.auth.user?.id ?? null,
      action,
      entityType: entity?.type ?? null,
      entityId: entity?.id ?? null,
      data: data ?? null,
      ipAddress: ctx.request.ip(),
    })
  }
}
