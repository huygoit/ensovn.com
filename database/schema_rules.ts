import { type SchemaRules } from '@adonisjs/lucid/types/schema_generator'

const source = '#database/json_column'

const json = (tsType: string, typeImports: string[] = []) => ({
  tsType,
  imports: [{ source, namedImports: ['jsonColumn'], typeImports }],
  decorators: [{ name: '@jsonColumn' }],
})

/**
 * Mặc định mọi cột jsonb là nội dung song ngữ, các cột khác được khai báo riêng
 */
export default {
  types: {
    jsonb: json('Translatable', ['Translatable']),
  },
  tables: {
    products: { columns: { specs: json('ProductSpec[]', ['ProductSpec']) } },
    reviews: { columns: { images: json('string[]') } },
    return_requests: { columns: { images: json('string[]') } },
    payment_transactions: { columns: { payload: json('Record<string, unknown>') } },
    audit_logs: { columns: { data: json('Record<string, unknown>') } },
    settings: { columns: { value: json('any') } },
  },
} satisfies SchemaRules
