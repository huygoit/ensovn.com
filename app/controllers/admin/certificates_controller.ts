import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import Certificate from '#models/certificate'
import ImageService, { IMAGE_RULES } from '#services/image_service'
import { imageUrl } from '#services/catalog_service'
import { certificateValidator } from '#validators/admin'
import { flashOk, log, vi } from '#controllers/admin/helpers'
import type { Translatable } from '#database/json_column'

const t = (data: Record<string, any>, name: string): Translatable | null =>
  data[`${name}_vi`] ? { vi: data[`${name}_vi`], en: data[`${name}_en`] || data[`${name}_vi`] } : null

const required = (data: Record<string, any>, name: string): Translatable => t(data, name) ?? { vi: '', en: '' }

export default class AdminCertificatesController {
  async index({ inertia }: HttpContext) {
    const certificates = await Certificate.query().orderBy('sort_order')
    return inertia.render('admin/certificates/index', {
      certificates: certificates.map((c) => ({ id: c.id, title: vi(c.title), issuer: c.issuer, isActive: c.isActive, image: imageUrl(c.imagePath, 400) })),
    })
  }

  async create(ctx: HttpContext) {
    return ctx.inertia.render('admin/certificates/form', { certificate: null })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(certificateValidator)
    const image = ctx.request.file('image', IMAGE_RULES)
    const file = ctx.request.file('file', { size: '15mb', extnames: ['pdf'] })
    const certificate = await Certificate.create({
      ...this.attributes(data),
      imagePath: image && !image.hasErrors ? await ImageService.store(image, 'certificates') : null,
      filePath: file && !file.hasErrors ? await ImageService.storeFile(file, 'certificates') : null,
    })
    await log(ctx, 'certificate.create', { type: 'certificate', id: certificate.id })
    flashOk(ctx, 'Đã thêm chứng nhận')
    return ctx.response.redirect('/admin/certificates')
  }

  async edit(ctx: HttpContext) {
    const c = await Certificate.findOrFail(ctx.params.id)
    return ctx.inertia.render('admin/certificates/form', {
      certificate: { id: c.id, title: c.title, description: c.description, issuer: c.issuer, issuedOn: c.issuedOn?.toISODate() ?? '', isActive: c.isActive, sortOrder: c.sortOrder, image: imageUrl(c.imagePath, 400), file: c.filePath },
    })
  }

  async update(ctx: HttpContext) {
    const certificate = await Certificate.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(certificateValidator)
    const image = ctx.request.file('image', IMAGE_RULES)
    const file = ctx.request.file('file', { size: '15mb', extnames: ['pdf'] })
    certificate.merge(this.attributes(data))
    if (image && !image.hasErrors) {
      await ImageService.remove(certificate.imagePath)
      certificate.imagePath = await ImageService.store(image, 'certificates')
    }
    if (file && !file.hasErrors) certificate.filePath = await ImageService.storeFile(file, 'certificates')
    await certificate.save()
    flashOk(ctx, 'Đã cập nhật chứng nhận')
    return ctx.response.redirect('/admin/certificates')
  }

  async destroy(ctx: HttpContext) {
    const certificate = await Certificate.findOrFail(ctx.params.id)
    await certificate.delete()
    await ImageService.remove(certificate.imagePath)
    flashOk(ctx, 'Đã xoá chứng nhận')
    return ctx.response.redirect().back()
  }

  private attributes(data: Record<string, any>) {
    return {
      title: required(data, 'title'),
      description: t(data, 'description'),
      issuer: data.issuer || null,
      issuedOn: data.issuedOn ? DateTime.fromISO(data.issuedOn) : null,
      isActive: Boolean(data.isActive),
      sortOrder: data.sortOrder ?? 0,
    }
  }
}
