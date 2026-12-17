import { BaseCommand } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'
import JobService from '#services/job_service'

/**
 * Một lượt việc định kỳ. Gắn cron mỗi 15 phút: node ace jobs:run
 */
export default class JobsRun extends BaseCommand {
  static commandName = 'jobs:run'
  static description = 'Nhắc làm khô, giỏ bỏ quên, huỷ VNPay quá hạn, báo có hàng và cảnh báo tồn kho'
  static options: CommandOptions = { startApp: true }

  async run() {
    const report = await JobService.run()
    this.logger.info(
      `Nhắc khô ${report.careReminders}, giỏ bỏ quên ${report.abandonedCarts}, huỷ VNPay ${report.cancelledPayments}, có hàng ${report.backInStock}, tồn thấp ${report.lowStock}`
    )
  }
}
