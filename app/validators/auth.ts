import vine from '@vinejs/vine'

const email = () => vine.string().trim().email().normalizeEmail({ gmail_remove_dots: false }).maxLength(150)
const password = () => vine.string().minLength(8).maxLength(64)

export const signupValidator = vine.create({
  fullName: vine.string().trim().minLength(2).maxLength(100),
  email: email().unique({ table: 'users', column: 'email' }),
  password: password(),
  passwordConfirmation: password().sameAs('password'),
  consent: vine.accepted(),
  marketingOptIn: vine.boolean().optional(),
  turnstileToken: vine.string().optional(),
})

export const loginValidator = vine.create({
  email: email(),
  password: vine.string().maxLength(64),
  remember: vine.boolean().optional(),
  next: vine.string().optional(),
})

export const forgotPasswordValidator = vine.create({
  email: email(),
  turnstileToken: vine.string().optional(),
})

export const resetPasswordValidator = vine.create({
  token: vine.string(),
  password: password(),
  passwordConfirmation: password().sameAs('password'),
})

export const twoFactorValidator = vine.create({
  code: vine.string().trim().fixedLength(6),
})

export const profileValidator = vine.create({
  fullName: vine.string().trim().minLength(2).maxLength(100),
  phone: vine.string().trim().regex(/^(0|\+84)(3|5|7|8|9)\d{8}$/).optional(),
  marketingOptIn: vine.boolean().optional(),
  locale: vine.enum(['vi', 'en']).optional(),
})

export const changePasswordValidator = vine.create({
  currentPassword: vine.string().optional(),
  password: password(),
  passwordConfirmation: password().sameAs('password'),
})

export const deleteAccountValidator = vine.create({
  password: vine.string().optional(),
})
