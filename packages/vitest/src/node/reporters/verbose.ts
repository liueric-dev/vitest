import type { TestCase, TestModule, TestSuite } from './reported-tasks'
import c from 'tinyrainbow'
import { getTestName } from '../../utils/tasks'
import { DefaultReporter } from './default'
import { F_DOWN_RIGHT, F_RIGHT } from './renderers/figures'
import { separator } from './renderers/utils'

export class VerboseReporter extends DefaultReporter {
  protected verbose = true
  renderSucceed = true

  printTestModule(_module: TestModule): void {
    // don't print test module, only print tests
  }

  onTestSuiteResult(testSuite: TestSuite): void {
    super.onTestSuiteResult(testSuite)
    this.printSlowSuiteHooks(testSuite)
  }

  onTestModuleEnd(testModule: TestModule): void {
    super.onTestModuleEnd(testModule)
    this.printSlowSuiteHooks(testModule)
  }

  private printSlowSuiteHooks(entity: TestSuite | TestModule): void {
    const name = this.getFullName(entity.task, separator)
    for (const label of [
      this.getSlowSuiteHookLabel(entity, 'beforeAll'),
      this.getSlowSuiteHookLabel(entity, 'afterAll'),
    ]) {
      if (label) {
        this.log(` ${c.dim(F_DOWN_RIGHT)} ${name}${separator}${label}`)
      }
    }
  }

  onTestCaseResult(test: TestCase): void {
    super.onTestCaseResult(test)

    const testResult = test.result()

    if (
      this.ctx.config.hideSkippedTests &&
      testResult.state === 'skipped' &&
      test.options.mode !== 'todo'
    ) {
      return
    }

    let title = ` ${this.getEntityPrefix(test)} `

    title += test.module.task.name
    if (test.location) {
      title += c.dim(`:${test.location.line}`)
    }
    title += separator

    title += getTestName(test.task, separator)
    title += this.getTestCaseSuffix(test)

    this.log(title)

    if (testResult.state === 'failed') {
      testResult.errors.forEach((error) => this.log(c.red(`   ${F_RIGHT} ${error.message}`)))
    }

    if (test.annotations().length) {
      this.log()
      this.printAnnotations(test, 'log', 3)
      this.log()
    }

    const benchmarks = test.benchmarks()
    const inlineBenchmarks = benchmarks.filter((b) => b.tasks.length > 0)
    if (inlineBenchmarks.length > 0) {
      this.printBenchmarkTable(inlineBenchmarks, '')
    }
  }
}
