import { answersType } from '../../interface.js'

export const mockStr = (answers: answersType) => {
    return (`${answers['is-ts'] ? `import type { MockMethod } from 'vite-plugin-mock'` : ''}
    
const mock${answers['is-ts'] ? `: Array<MockMethod>` : ''} = [
    {
        url: '/api/test',
        method: 'get',
        response: () => {
            return {
                code: 0,
                msg: 'success',
                name: 'hello world'
            }
        },
    },
]

export default mock
    
    `)
}

export const apiStr = () => {
    return `import req from '@/utils/request.js'

export const testApi = () => req<{ name: string }>({ url: '/api/test', method: 'get' })`
}
