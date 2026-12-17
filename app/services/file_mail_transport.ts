import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { JSONTransport } from '@adonisjs/mail/transports/json'
import type { MailTransportContract, NodeMailerMessage } from '@adonisjs/mail/types'

/**
 * Ghi email ra file HTML thay vì gửi thật, dùng khi phát triển
 */
export class FileTransport implements MailTransportContract {
  #json = new JSONTransport()

  constructor(private directory: string) {}

  async send(message: NodeMailerMessage) {
    const response = await this.#json.send(message)
    await mkdir(this.directory, { recursive: true })
    const subject = String(message.subject ?? 'mail').replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 60)
    const to = JSON.stringify(message.to)
    const html = `<!-- to: ${to} | subject: ${message.subject} -->\n${message.html ?? message.text ?? ''}`
    await writeFile(join(this.directory, `${Date.now()}-${subject}.html`), html)
    return response
  }
}
