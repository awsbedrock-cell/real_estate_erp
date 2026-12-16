import type { ReactNode } from 'react'
import { S } from '../../strings'
import { PageHeader } from '../ui'
import { ScreenRules } from './ScreenRules'

/** Title + description of a workbench, followed by its BPML / business-rule / validation bar. */
export function WorkbenchHeader({ wb, actions, rules = true }: { wb: string; actions?: ReactNode; rules?: boolean }) {
  return (
    <>
      <PageHeader title={S.wb[wb].title} subtitle={S.wb[wb].sub} actions={actions} />
      {rules && <ScreenRules workbench={wb} title={S.wb[wb].title} />}
    </>
  )
}
