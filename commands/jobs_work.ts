import { BaseCommand } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'
import JobService from '#services/job_service'

/**
 * Vòng lặp cho máy phát triển, thay cho cron
 */
export default class JobsWork extends BaseCommand {
  static commandName = 'jobs:work'
  static description = 'Chạy việc định kỳ mỗi phút cho đến khi dừng'
  static options: CommandOptions = { startApp: true }

  async run() {
    let stop = false
    process.on('SIGINT', () => {
      stop = true
    })
    this.logger.info('Đang chạy việc định kỳ mỗi phút. Nhấn Ctrl+C để dừng.')
    while (!stop) {
      const report = await JobService.run()
      const total = report.careReminders + report.abandonedCarts + report.cancelledPayments + report.backInStock + report.lowStock
      if (total) {
        this.logger.info(
          `Nhắc khô ${report.careReminders}, giỏ bỏ quên ${report.abandonedCarts}, huỷ VNPay ${report.cancelledPayments}, có hàng ${report.backInStock}, tồn thấp ${report.lowStock}`
        )
      }
      await new Promise((resolve) => setTimeout(resolve, 60_000))
    }
  }
}
