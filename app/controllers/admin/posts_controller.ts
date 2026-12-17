import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import Post from '#models/post'
import ImageService, { IMAGE_RULES } from '#services/image_service'
import { imageUrl } from '#services/catalog_service'
import { postValidator } from '#validators/admin'
import { flashOk, log, paginate, parseDateTime, rememberSlug, uniqueSlug, vi } from '#controllers/admin/helpers'
import type { Translatable } from '#database/json_column'

const t = (data: Record<string, any>, name: string): Translatable | null =>
  data[`${name}_vi`] ? { vi: data[`${name}_vi`], en: data[`${name}_en`] || data[`${name}_vi`] } : null

const required = (data: Record<string, any>, name: string): Translatable => t(data, name) ?? { vi: '', en: '' }

async function slugs(data: Record<string, any>, ignoreId: number | null) {
  return {
    vi: data.slug_vi || (await uniqueSlug(Post, data.title_vi, 'slug', 'vi', ignoreId ?? undefined)),
    en: data.slug_en || (await uniqueSlug(Post, data.title_en || data.title_vi, 'slug', 'en', ignoreId ?? undefined)),
  }
}

export default class AdminPostsController {
  async index(ctx: HttpContext) {
    const { data, meta } = await paginate(Post.query().orderBy('published_at', 'desc'), ctx)
    return ctx.inertia.render('admin/posts/index', {
      posts: data.map((p) => ({ id: p.id, title: vi(p.title), slug: p.slug.vi, isActive: p.isActive, publishedAt: p.publishedAt?.toISO()! ?? null })),
      meta,
    })
  }

  async create(ctx: HttpContext) {
    return ctx.inertia.render('admin/posts/form', { post: null })
  }

  async store(ctx: HttpContext) {
    const data = await ctx.request.validateUsing(postValidator)
    const cover = ctx.request.file('cover', IMAGE_RULES)
    const post = await Post.create({
      ...(await this.attributes(data, null)),
      coverPath: cover && !cover.hasErrors ? await ImageService.store(cover, 'posts') : null,
      authorId: ctx.auth.user!.id,
    })
    await log(ctx, 'post.create', { type: 'post', id: post.id })
    flashOk(ctx, 'Đã đăng bài viết')
    return ctx.response.redirect('/admin/posts')
  }

  async edit(ctx: HttpContext) {
    const p = await Post.findOrFail(ctx.params.id)
    return ctx.inertia.render('admin/posts/form', {
      post: {
        id: p.id,
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        content: p.content,
        isActive: p.isActive,
        publishedAt: p.publishedAt?.toFormat("yyyy-MM-dd'T'HH:mm") ?? '',
        cover: imageUrl(p.coverPath, 400),
      },
    })
  }

  async update(ctx: HttpContext) {
    const post = await Post.findOrFail(ctx.params.id)
    const data = await ctx.request.validateUsing(postValidator)
    const before = post.slug
    const cover = ctx.request.file('cover', IMAGE_RULES)
    post.merge(await this.attributes(data, post.id))
    if (cover && !cover.hasErrors) {
      await ImageService.remove(post.coverPath)
      post.coverPath = await ImageService.store(cover, 'posts')
    }
    await post.save()
    await rememberSlug('post', post.id, before, post.slug)
    await log(ctx, 'post.update', { type: 'post', id: post.id })
    flashOk(ctx, 'Đã cập nhật bài viết')
    return ctx.response.redirect('/admin/posts')
  }

  async destroy(ctx: HttpContext) {
    const post = await Post.findOrFail(ctx.params.id)
    await post.delete()
    await ImageService.remove(post.coverPath)
    flashOk(ctx, 'Đã xoá bài viết')
    return ctx.response.redirect().back()
  }

  private async attributes(data: Record<string, any>, ignoreId: number | null) {
    return {
      title: required(data, 'title'),
      slug: await slugs(data, ignoreId),
      excerpt: t(data, 'excerpt'),
      content: required(data, 'content'),
      publishedAt: parseDateTime(data.publishedAt) ?? DateTime.now(),
      isActive: Boolean(data.isActive),
    }
  }
}
