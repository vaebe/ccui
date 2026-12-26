import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const reports = mkdtempSync(join(tmpdir(), 'ccui-tests-'))
try {
  for (const pkg of ['ai', 'ccui', 'resolver']) {
    const file = join(reports, pkg + '.json')
    const { status, error } = spawnSync('vp', ['test', 'run', '--reporter=json', '--outputFile=' + file], {
      cwd: new URL('../packages/' + pkg + '/', import.meta.url),
      stdio: 'inherit',
      shell: process.platform === 'win32',
    })
    if (error) throw error
    const result = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
    const { numTotalTests: found = 0, numPassedTests: passed = 0, numFailedTests: failed = 0 } = result
    const executed = passed + failed
    console.log(
      `[${pkg}] discovered=${found} executed=${executed} passed=${passed} failed=${failed} skipped=${found - executed}`,
    )
    if (status !== 0 || !executed || failed || !result.success) {
      for (const suite of result.testResults ?? []) {
        if (suite.status !== 'failed') continue
        console.error(suite.name, suite.message)
        for (const item of suite.assertionResults) {
          if (item.status === 'failed') console.error(item.fullName, ...item.failureMessages)
        }
      }
      console.error(pkg + ': expected at least one executed test and no failures')
      process.exitCode = 1
    }
  }
} finally {
  rmSync(reports, { recursive: true, force: true })
}
