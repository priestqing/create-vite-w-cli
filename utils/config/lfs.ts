import type { answersType } from '../interface.js'

const lfsStr = (answers: answersType) => {
    const lines = [
        '.husky/* text eol=lf',
    ]

    if (answers['is-lfs']) {
        lines.push(
            '',
            '# Large data files',
            'data/** filter=lfs diff=lfs merge=lfs -text',
            'src/**/data/** filter=lfs diff=lfs merge=lfs -text',
            'public/data/** filter=lfs diff=lfs merge=lfs -text',
        )
    }

    return `${lines.join('\n')}\n`
}

export default lfsStr
