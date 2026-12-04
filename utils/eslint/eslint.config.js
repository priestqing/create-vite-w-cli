// 规则清单以参考项目的 @antfu/eslint-config 9.4.1 和自定义配置为基准展开，后续直接在本地维护。
// 不调用任何第三方推荐规则集；来源与许可见 eslint-rules/THIRD_PARTY_LICENSES.txt。
import pluginE18e from '@e18e/eslint-plugin'
import pluginComments from '@eslint-community/eslint-plugin-eslint-comments'
import pluginImportLite from 'eslint-plugin-import-lite'
import pluginNode from 'eslint-plugin-n'
import pluginPerfectionist from 'eslint-plugin-perfectionist'
import pluginUnicorn from 'eslint-plugin-unicorn'
import pluginUnusedImports from 'eslint-plugin-unused-imports'
import pluginTs from '@typescript-eslint/eslint-plugin'
import parserTs from '@typescript-eslint/parser'
import pluginStylistic from '@stylistic/eslint-plugin'
import pluginVue from 'eslint-plugin-vue'
import parserVue from 'vue-eslint-parser'
import pluginRegexp from 'eslint-plugin-regexp'
import pluginVitest from '@vitest/eslint-plugin'
import pluginNoOnlyTests from 'eslint-plugin-no-only-tests'
import pluginJsdoc from 'eslint-plugin-jsdoc'
import pluginJsonc from 'eslint-plugin-jsonc'
import pluginYaml from 'eslint-plugin-yml'
import * as parserYaml from 'yaml-eslint-parser'
import pluginToml from 'eslint-plugin-toml'
import * as parserToml from 'toml-eslint-parser'
import pluginMarkdown from '@eslint/markdown'
import pluginCommand from 'eslint-plugin-command'
import globals from 'globals'
import gitignore from 'eslint-config-flat-gitignore'
import { mergeProcessors, processorPassThrough } from 'eslint-merge-processors'
import processorVueBlocks from 'eslint-processor-vue-blocks'
import localRules from './eslint-rules/localRules.js'

const tailwindEnabled = __TAILWIND_ENABLED__
const betterTailwindcss = tailwindEnabled ? (await import('eslint-plugin-better-tailwindcss')).default : undefined
const testPlugin = { ...pluginVitest, rules: { ...pluginVitest.rules, ...pluginNoOnlyTests.rules } }

const configs = [
    {
        ignores: [
            '**/node_modules',
            '**/dist',
            '**/package-lock.json',
            '**/yarn.lock',
            '**/pnpm-lock.yaml',
            '**/bun.lockb',
            '**/output',
            '**/coverage',
            '**/temp',
            '**/.temp',
            '**/tmp',
            '**/.tmp',
            '**/.history',
            '**/.vitepress/cache',
            '**/.nuxt',
            '**/.next',
            '**/.svelte-kit',
            '**/.vercel',
            '**/.changeset',
            '**/.idea',
            '**/.cache',
            '**/.output',
            '**/.vite-inspect',
            '**/.yarn',
            '**/CHANGELOG*.md',
            '**/LICENSE*',
            '**/*.min.*',
            '**/__snapshots__',
            '**/vite.config.*.timestamp-*',
            '**/auto-import?(s).d.ts',
            '**/components.d.ts',
            '**/.context',
            '**/.claude',
            '**/.agents',
            '**/.*/skills',
            'package.json',
            'tsconfig.json',
            'tsconfig.app.json',
            'tsconfig.node.json',
            'src/utils/ase.ts',
            'eslint.config.js',
            'global.d.ts',
            '**/*.json',
            'vite-plugins/*',
            '*.yml',
            'eslint-rules/**',
            'eslint.config.*'
        ],
        name: 'local/ignores'
    },
    {
        languageOptions: {
            ecmaVersion: 'latest',
            globals: { ...globals.browser, ...globals.es2021, ...globals.node, document: 'readonly', navigator: 'readonly', window: 'readonly' },
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                },
                ecmaVersion: 'latest',
                sourceType: 'module'
            },
            sourceType: 'module'
        },
        linterOptions: {
            reportUnusedDisableDirectives: true
        },
        name: 'local/javascript/setup'
    },
    {
        name: 'local/javascript/rules',
        plugins: {
            local: localRules,
            'unused-imports': pluginUnusedImports
        },
        rules: {
            'accessor-pairs': [
                'error',
                {
                    enforceForClassMembers: true,
                    setWithoutGet: true
                }
            ],
            'local/no-top-level-await': 'error',
            'array-callback-return': 'error',
            'block-scoped-var': 'error',
            'constructor-super': 'error',
            'default-case-last': 'error',
            'dot-notation': [
                'error',
                {
                    allowKeywords: true
                }
            ],
            eqeqeq: ['error', 'smart'],
            'new-cap': [
                'error',
                {
                    capIsNew: false,
                    newIsCap: true,
                    properties: true
                }
            ],
            'no-alert': 'error',
            'no-array-constructor': 'error',
            'no-async-promise-executor': 'error',
            'no-caller': 'error',
            'no-case-declarations': 'error',
            'no-class-assign': 'error',
            'no-compare-neg-zero': 'error',
            'no-cond-assign': ['error', 'always'],
            'no-console': [
                'error',
                {
                    allow: ['warn', 'error']
                }
            ],
            'no-const-assign': 'error',
            'no-control-regex': 'error',
            'no-debugger': 'error',
            'no-delete-var': 'error',
            'no-dupe-args': 'error',
            'no-dupe-class-members': 'error',
            'no-dupe-keys': 'error',
            'no-duplicate-case': 'error',
            'no-empty': [
                'error',
                {
                    allowEmptyCatch: true
                }
            ],
            'no-empty-character-class': 'error',
            'no-empty-pattern': 'error',
            'no-eval': 'error',
            'no-ex-assign': 'error',
            'no-extend-native': 'error',
            'no-extra-bind': 'error',
            'no-extra-boolean-cast': 'error',
            'no-fallthrough': 'error',
            'no-func-assign': 'error',
            'no-global-assign': 'error',
            'no-implied-eval': 'error',
            'no-import-assign': 'error',
            'no-invalid-regexp': 'error',
            'no-irregular-whitespace': 'error',
            'no-iterator': 'error',
            'no-labels': [
                'error',
                {
                    allowLoop: false,
                    allowSwitch: false
                }
            ],
            'no-lone-blocks': 'error',
            'no-loss-of-precision': 'error',
            'no-misleading-character-class': 'error',
            'no-multi-str': 'error',
            'no-new': 'error',
            'no-new-func': 'error',
            'no-new-native-nonconstructor': 'error',
            'no-new-wrappers': 'error',
            'no-obj-calls': 'error',
            'no-octal': 'error',
            'no-octal-escape': 'error',
            'no-proto': 'error',
            'no-prototype-builtins': 'error',
            'no-redeclare': [
                'error',
                {
                    builtinGlobals: false
                }
            ],
            'no-regex-spaces': 'error',
            'no-restricted-globals': [
                'error',
                {
                    message: 'Use `globalThis` instead.',
                    name: 'global'
                },
                {
                    message: 'Use `globalThis` instead.',
                    name: 'self'
                }
            ],
            'no-restricted-properties': [
                'error',
                {
                    message: 'Use `Object.getPrototypeOf` or `Object.setPrototypeOf` instead.',
                    property: '__proto__'
                },
                {
                    message: 'Use `Object.defineProperty` instead.',
                    property: '__defineGetter__'
                },
                {
                    message: 'Use `Object.defineProperty` instead.',
                    property: '__defineSetter__'
                },
                {
                    message: 'Use `Object.getOwnPropertyDescriptor` instead.',
                    property: '__lookupGetter__'
                },
                {
                    message: 'Use `Object.getOwnPropertyDescriptor` instead.',
                    property: '__lookupSetter__'
                }
            ],
            'no-restricted-syntax': ['error', 'TSEnumDeclaration[const=true]', 'TSExportAssignment'],
            'no-self-assign': [
                'error',
                {
                    props: true
                }
            ],
            'no-self-compare': 'error',
            'no-sequences': 'error',
            'no-shadow-restricted-names': 'error',
            'no-sparse-arrays': 'error',
            'no-template-curly-in-string': 'error',
            'no-this-before-super': 'error',
            'no-throw-literal': 'error',
            'no-undef': 'error',
            'no-undef-init': 'error',
            'no-unexpected-multiline': 'error',
            'no-unmodified-loop-condition': 'error',
            'no-unneeded-ternary': [
                'error',
                {
                    defaultAssignment: false
                }
            ],
            'no-unreachable': 'error',
            'no-unreachable-loop': 'error',
            'no-unsafe-finally': 'error',
            'no-unsafe-negation': 'error',
            'no-unused-expressions': [
                'error',
                {
                    allowShortCircuit: true,
                    allowTaggedTemplates: true,
                    allowTernary: true
                }
            ],
            'no-unused-vars': [
                'error',
                {
                    args: 'none',
                    caughtErrors: 'none',
                    ignoreRestSiblings: true,
                    vars: 'all'
                }
            ],
            'no-use-before-define': [
                'error',
                {
                    classes: false,
                    functions: false,
                    variables: true
                }
            ],
            'no-useless-backreference': 'error',
            'no-useless-call': 'error',
            'no-useless-catch': 'error',
            'no-useless-computed-key': 'error',
            'no-useless-constructor': 'error',
            'no-useless-rename': 'error',
            'no-useless-return': 'error',
            'no-var': 'error',
            'no-with': 'error',
            'object-shorthand': [
                'error',
                'always',
                {
                    avoidQuotes: true,
                    ignoreConstructors: false
                }
            ],
            'one-var': [
                'error',
                {
                    initialized: 'never'
                }
            ],
            'prefer-arrow-callback': [
                'error',
                {
                    allowNamedFunctions: false,
                    allowUnboundThis: true
                }
            ],
            'prefer-const': [
                'error',
                {
                    destructuring: 'all',
                    ignoreReadBeforeAssign: true
                }
            ],
            'prefer-exponentiation-operator': 'error',
            'prefer-promise-reject-errors': 'error',
            'prefer-regex-literals': [
                'error',
                {
                    disallowRedundantWrapping: true
                }
            ],
            'prefer-rest-params': 'error',
            'prefer-spread': 'error',
            'prefer-template': 'error',
            'symbol-description': 'error',
            'unicode-bom': ['error', 'never'],
            'unused-imports/no-unused-imports': 'error',
            'unused-imports/no-unused-vars': [
                'error',
                {
                    args: 'after-used',
                    argsIgnorePattern: '^_',
                    ignoreRestSiblings: true,
                    vars: 'all',
                    varsIgnorePattern: '^_'
                }
            ],
            'use-isnan': [
                'error',
                {
                    enforceForIndexOf: true,
                    enforceForSwitchCase: true
                }
            ],
            'valid-typeof': [
                'error',
                {
                    requireStringLiterals: true
                }
            ],
            'vars-on-top': 'error',
            yoda: ['error', 'never']
        },
        ignores: ['**/*.md']
    },
    {
        name: 'local/eslint-comments/rules',
        plugins: {
            'eslint-comments': pluginComments
        },
        rules: {
            'eslint-comments/no-aggregating-enable': 'error',
            'eslint-comments/no-duplicate-disable': 'error',
            'eslint-comments/no-unlimited-disable': 'error',
            'eslint-comments/no-unused-enable': 'error'
        },
        ignores: ['**/*.md']
    },
    {
        plugins: {
            command: pluginCommand
        },
        rules: {
            'command/command': 'error'
        },
        name: 'local/command/rules',
        ignores: ['**/*.md']
    },
    {
        name: 'local/perfectionist/setup',
        plugins: {
            perfectionist: pluginPerfectionist
        },
        rules: {
            'perfectionist/sort-exports': [
                'error',
                {
                    order: 'asc',
                    type: 'natural'
                }
            ],
            'perfectionist/sort-imports': [
                'error',
                {
                    groups: [
                        'type-import',
                        ['type-parent', 'type-sibling', 'type-index', 'type-internal'],
                        'value-builtin',
                        'value-external',
                        'value-internal',
                        ['value-parent', 'value-sibling', 'value-index'],
                        'side-effect',
                        'ts-equals-import',
                        'unknown'
                    ],
                    newlinesBetween: 'ignore',
                    newlinesInside: 'ignore',
                    order: 'asc',
                    type: 'natural'
                }
            ],
            'perfectionist/sort-named-exports': [
                'error',
                {
                    order: 'asc',
                    type: 'natural'
                }
            ],
            'perfectionist/sort-named-imports': [
                'error',
                {
                    order: 'asc',
                    type: 'natural'
                }
            ]
        },
        ignores: ['**/*.md']
    },
    {
        name: 'local/node/setup',
        plugins: {
            node: pluginNode
        }
    },
    {
        files: ['**/*.?([cm])[jt]s?(x)'],
        name: 'local/node/rules',
        rules: {
            'node/handle-callback-err': ['error', '^(err|error)$'],
            'node/no-deprecated-api': 'error',
            'node/no-exports-assign': 'error',
            'node/no-new-require': 'error',
            'node/no-path-concat': 'error',
            'node/prefer-global/buffer': ['error', 'never'],
            'node/prefer-global/process': ['error', 'never'],
            'node/process-exit-as-throw': 'error'
        }
    },
    {
        name: 'local/jsdoc/setup',
        plugins: {
            jsdoc: pluginJsdoc
        }
    },
    {
        files: ['**/*.?([cm])[jt]s?(x)'],
        name: 'local/jsdoc/rules',
        rules: {
            'jsdoc/check-access': 'warn',
            'jsdoc/check-param-names': 'warn',
            'jsdoc/check-property-names': 'warn',
            'jsdoc/check-types': 'warn',
            'jsdoc/empty-tags': 'warn',
            'jsdoc/implements-on-classes': 'warn',
            'jsdoc/no-defaults': 'warn',
            'jsdoc/no-multi-asterisks': 'warn',
            'jsdoc/require-param-name': 'warn',
            'jsdoc/require-property': 'warn',
            'jsdoc/require-property-description': 'warn',
            'jsdoc/require-property-name': 'warn',
            'jsdoc/require-returns-check': 'warn',
            'jsdoc/require-returns-description': 'warn',
            'jsdoc/require-yields-check': 'warn',
            'jsdoc/check-alignment': 'warn',
            'jsdoc/multiline-blocks': 'warn'
        }
    },
    {
        name: 'local/imports/rules',
        plugins: {
            local: localRules,
            import: pluginImportLite
        },
        rules: {
            'local/import-dedupe': 'error',
            'local/no-import-dist': 'error',
            'local/no-import-node-modules-by-path': 'error',
            'import/consistent-type-specifier-style': ['error', 'top-level'],
            'import/first': 'error',
            'import/no-duplicates': 'error',
            'import/no-mutable-exports': 'error',
            'import/no-named-default': 'error',
            'import/newline-after-import': [
                'error',
                {
                    count: 1
                }
            ]
        },
        ignores: ['**/*.md']
    },
    {
        name: 'local/e18e/rules',
        plugins: {
            e18e: pluginE18e
        },
        rules: {
            'e18e/prefer-array-at': 'off',
            'e18e/prefer-array-fill': 'error',
            'e18e/prefer-includes': 'error',
            'e18e/prefer-array-to-reversed': 'off',
            'e18e/prefer-array-to-sorted': 'off',
            'e18e/prefer-array-to-spliced': 'off',
            'e18e/prefer-nullish-coalescing': 'error',
            'e18e/prefer-object-has-own': 'error',
            'e18e/prefer-spread-syntax': 'off',
            'e18e/prefer-url-canparse': 'error',
            'e18e/prefer-array-from-map': 'off',
            'e18e/prefer-timer-args': 'error',
            'e18e/prefer-date-now': 'error',
            'e18e/prefer-regex-test': 'error',
            'e18e/prefer-array-some': 'error',
            'e18e/prefer-static-regex': 'off',
            'e18e/prefer-string-fromcharcode': 'error'
        },
        ignores: ['**/*.md']
    },
    {
        name: 'local/unicorn/setup',
        plugins: {
            unicorn: pluginUnicorn
        }
    },
    {
        files: ['**/*.?([cm])[jt]s?(x)'],
        name: 'local/unicorn/rules',
        rules: {
            'unicorn/consistent-empty-array-spread': 'error',
            'unicorn/error-message': 'error',
            'unicorn/escape-case': 'error',
            'unicorn/new-for-builtins': 'error',
            'unicorn/no-instanceof-builtins': 'error',
            'unicorn/no-new-array': 'error',
            'unicorn/no-new-buffer': 'error',
            'unicorn/number-literal-case': 'error',
            'unicorn/prefer-dom-node-text-content': 'error',
            'unicorn/prefer-includes': 'error',
            'unicorn/prefer-node-protocol': 'error',
            'unicorn/prefer-number-properties': 'error',
            'unicorn/prefer-string-starts-ends-with': 'error',
            'unicorn/prefer-type-error': 'error',
            'unicorn/throw-new-error': 'error'
        }
    },
    {
        files: ['**/*.?([cm])jsx', '**/*.?([cm])tsx'],
        languageOptions: {
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                }
            }
        },
        name: 'local/jsx/setup',
        plugins: {},
        rules: {}
    },
    {
        name: 'local/typescript/setup',
        plugins: {
            local: localRules,
            ts: pluginTs
        }
    },
    {
        files: ['**/*.?([cm])ts', '**/*.?([cm])tsx', '**/*.vue'],
        languageOptions: {
            parser: parserTs,
            parserOptions: {
                extraFileExtensions: ['.vue'],
                sourceType: 'module'
            }
        },
        name: 'local/typescript/parser'
    },
    {
        files: ['**/*.?([cm])ts', '**/*.?([cm])tsx', '**/*.vue'],
        name: 'local/typescript/rules',
        rules: {
            'constructor-super': 'off',
            'getter-return': 'off',
            'no-class-assign': 'off',
            'no-const-assign': 'off',
            'no-dupe-args': 'off',
            'no-dupe-class-members': 'off',
            'no-dupe-keys': 'off',
            'no-func-assign': 'off',
            'no-import-assign': 'off',
            'no-new-native-nonconstructor': 'off',
            'no-new-symbol': 'off',
            'no-obj-calls': 'off',
            'no-redeclare': 'off',
            'no-setter-return': 'off',
            'no-this-before-super': 'off',
            'no-undef': 'off',
            'no-unreachable': 'off',
            'no-unsafe-negation': 'off',
            'no-var': 'error',
            'no-with': 'off',
            'prefer-const': 'error',
            'prefer-rest-params': 'error',
            'prefer-spread': 'error',
            'ts/ban-ts-comment': [
                'error',
                {
                    'ts-expect-error': 'allow-with-description'
                }
            ],
            'no-array-constructor': 'off',
            'ts/no-array-constructor': 'error',
            'ts/no-duplicate-enum-values': 'error',
            'ts/no-dynamic-delete': 'off',
            'ts/no-empty-object-type': [
                'error',
                {
                    allowInterfaces: 'always'
                }
            ],
            'ts/no-explicit-any': 'off',
            'ts/no-extra-non-null-assertion': 'error',
            'ts/no-extraneous-class': 'off',
            'ts/no-invalid-void-type': 'off',
            'ts/no-misused-new': 'error',
            'ts/no-namespace': 'error',
            'ts/no-non-null-asserted-nullish-coalescing': 'error',
            'ts/no-non-null-asserted-optional-chain': 'error',
            'ts/no-non-null-assertion': 'off',
            'ts/no-require-imports': 'error',
            'ts/no-this-alias': 'error',
            'ts/no-unnecessary-type-constraint': 'error',
            'ts/no-unsafe-declaration-merging': 'error',
            'ts/no-unsafe-function-type': 'error',
            'no-unused-expressions': 'off',
            'ts/no-unused-expressions': [
                'error',
                {
                    allowShortCircuit: true,
                    allowTaggedTemplates: true,
                    allowTernary: true
                }
            ],
            'no-unused-vars': 'off',
            'ts/no-unused-vars': 'off',
            'no-useless-constructor': 'off',
            'ts/no-useless-constructor': 'off',
            'ts/no-wrapper-object-types': 'error',
            'ts/prefer-as-const': 'error',
            'ts/prefer-literal-enum-member': 'error',
            'ts/prefer-namespace-keyword': 'error',
            'ts/triple-slash-reference': 'off',
            'ts/unified-signatures': 'off',
            'no-use-before-define': 'off',
            'ts/consistent-type-definitions': ['error', 'interface'],
            'ts/consistent-type-imports': [
                'error',
                {
                    disallowTypeAnnotations: false,
                    fixStyle: 'separate-type-imports',
                    prefer: 'type-imports'
                }
            ],
            'ts/method-signature-style': ['error', 'property'],
            'ts/no-dupe-class-members': 'error',
            'ts/no-import-type-side-effects': 'error',
            'ts/no-redeclare': [
                'error',
                {
                    builtinGlobals: false
                }
            ],
            'ts/no-use-before-define': [
                'error',
                {
                    classes: false,
                    functions: false,
                    variables: true
                }
            ]
        }
    },
    {
        name: 'local/stylistic/rules',
        plugins: {
            local: localRules,
            style: pluginStylistic
        },
        rules: {
            'style/array-bracket-spacing': ['error', 'never'],
            'style/arrow-parens': [
                'error',
                'as-needed',
                {
                    requireForBlockBody: true
                }
            ],
            'style/arrow-spacing': [
                'error',
                {
                    after: true,
                    before: true
                }
            ],
            'style/block-spacing': ['error', 'always'],
            'style/brace-style': [
                'error',
                'stroustrup',
                {
                    allowSingleLine: true
                }
            ],
            'style/comma-dangle': ['error', 'always-multiline'],
            'style/comma-spacing': [
                'error',
                {
                    after: true,
                    before: false
                }
            ],
            'style/comma-style': ['error', 'last'],
            'style/computed-property-spacing': [
                'error',
                'never',
                {
                    enforceForClassMembers: true
                }
            ],
            'style/dot-location': ['error', 'property'],
            'style/eol-last': 'error',
            'style/generator-star-spacing': [
                'error',
                {
                    after: true,
                    before: false
                }
            ],
            'style/indent': [
                'error',
                4,
                {
                    ArrayExpression: 1,
                    CallExpression: {
                        arguments: 1
                    },
                    flatTernaryExpressions: false,
                    FunctionDeclaration: {
                        body: 1,
                        parameters: 1,
                        returnType: 1
                    },
                    FunctionExpression: {
                        body: 1,
                        parameters: 1,
                        returnType: 1
                    },
                    ignoreComments: false,
                    ignoredNodes: ['TSUnionType', 'TSIntersectionType'],
                    ImportDeclaration: 1,
                    MemberExpression: 1,
                    ObjectExpression: 1,
                    offsetTernaryExpressions: true,
                    outerIIFEBody: 1,
                    SwitchCase: 1,
                    tabLength: 4,
                    VariableDeclarator: 1
                }
            ],
            'style/indent-binary-ops': ['error', 4],
            'style/key-spacing': [
                'error',
                {
                    afterColon: true,
                    beforeColon: false
                }
            ],
            'style/keyword-spacing': [
                'error',
                {
                    after: true,
                    before: true
                }
            ],
            'style/lines-between-class-members': [
                'error',
                'always',
                {
                    exceptAfterSingleLine: true
                }
            ],
            'style/max-statements-per-line': [
                'error',
                {
                    max: 1
                }
            ],
            'style/member-delimiter-style': [
                'error',
                {
                    multiline: {
                        delimiter: 'none',
                        requireLast: false
                    },
                    multilineDetection: 'brackets',
                    overrides: {
                        interface: {
                            multiline: {
                                delimiter: 'none',
                                requireLast: false
                            }
                        }
                    },
                    singleline: {
                        delimiter: 'comma'
                    }
                }
            ],
            'style/multiline-ternary': ['error', 'always-multiline'],
            'style/new-parens': 'error',
            'style/no-extra-parens': ['error', 'functions'],
            'style/no-floating-decimal': 'error',
            'style/no-mixed-operators': [
                'error',
                {
                    allowSamePrecedence: true,
                    groups: [
                        ['==', '!=', '===', '!==', '>', '>=', '<', '<='],
                        ['&&', '||'],
                        ['in', 'instanceof']
                    ]
                }
            ],
            'style/no-mixed-spaces-and-tabs': 'error',
            'style/no-multi-spaces': 'error',
            'style/no-multiple-empty-lines': [
                'error',
                {
                    max: 1,
                    maxBOF: 0,
                    maxEOF: 0
                }
            ],
            'style/no-tabs': 'error',
            'style/no-trailing-spaces': 'error',
            'style/no-whitespace-before-property': 'error',
            'style/object-curly-spacing': ['error', 'always'],
            'style/operator-linebreak': ['error', 'before'],
            'style/padded-blocks': [
                'error',
                {
                    blocks: 'never',
                    classes: 'never',
                    switches: 'never'
                }
            ],
            'style/quote-props': ['error', 'consistent-as-needed'],
            'style/quotes': [
                'error',
                'single',
                {
                    allowTemplateLiterals: 'always',
                    avoidEscape: false
                }
            ],
            'style/rest-spread-spacing': ['error', 'never'],
            'style/semi': ['error', 'never'],
            'style/semi-spacing': [
                'error',
                {
                    after: true,
                    before: false
                }
            ],
            'style/space-before-blocks': ['error', 'always'],
            'style/space-before-function-paren': [
                'error',
                {
                    anonymous: 'always',
                    asyncArrow: 'always',
                    named: 'never'
                }
            ],
            'style/space-in-parens': ['error', 'never'],
            'style/space-infix-ops': 'error',
            'style/space-unary-ops': [
                'error',
                {
                    nonwords: false,
                    words: true
                }
            ],
            'style/spaced-comment': [
                'error',
                'always',
                {
                    block: {
                        balanced: true,
                        exceptions: ['*'],
                        markers: ['!']
                    },
                    line: {
                        exceptions: ['/', '#'],
                        markers: ['/']
                    }
                }
            ],
            'style/template-curly-spacing': 'error',
            'style/template-tag-spacing': ['error', 'never'],
            'style/type-annotation-spacing': [
                'error',
                {}
            ],
            'style/type-generic-spacing': 'error',
            'style/type-named-tuple-spacing': 'error',
            'style/wrap-iife': [
                'error',
                'any',
                {
                    functionPrototypeMethods: true
                }
            ],
            'style/yield-star-spacing': [
                'error',
                {
                    after: true,
                    before: false
                }
            ],
            'style/jsx-closing-bracket-location': 'error',
            'style/jsx-closing-tag-location': 'error',
            'style/jsx-curly-brace-presence': [
                'error',
                {
                    propElementValues: 'always'
                }
            ],
            'style/jsx-curly-newline': 'error',
            'style/jsx-curly-spacing': ['error', 'never'],
            'style/jsx-equals-spacing': 'error',
            'style/jsx-first-prop-new-line': 'error',
            'style/jsx-function-call-newline': ['error', 'multiline'],
            'style/jsx-indent-props': ['error', 4],
            'style/jsx-max-props-per-line': [
                'error',
                {
                    maximum: 1,
                    when: 'multiline'
                }
            ],
            'style/jsx-one-expression-per-line': [
                'error',
                {
                    allow: 'single-child'
                }
            ],
            'style/jsx-quotes': 'error',
            'style/jsx-tag-spacing': [
                'error',
                {
                    afterOpening: 'never',
                    beforeClosing: 'never',
                    beforeSelfClosing: 'always',
                    closingSlash: 'never'
                }
            ],
            'style/jsx-wrap-multilines': [
                'error',
                {
                    arrow: 'parens-new-line',
                    assignment: 'parens-new-line',
                    condition: 'parens-new-line',
                    declaration: 'parens-new-line',
                    logical: 'parens-new-line',
                    prop: 'parens-new-line',
                    propertyValue: 'parens-new-line',
                    return: 'parens-new-line'
                }
            ],
            'local/consistent-list-newline': 'error',
            'local/consistent-chaining': 'error',
            'local/curly': 'error',
            'local/if-newline': 'error',
            'local/top-level-function': 'error'
        },
        ignores: ['**/*.md']
    },
    {
        plugins: {
            regexp: pluginRegexp
        },
        rules: {
            'no-control-regex': 'error',
            'no-misleading-character-class': 'error',
            'no-regex-spaces': 'error',
            'prefer-regex-literals': 'error',
            'no-invalid-regexp': 'off',
            'no-useless-backreference': 'off',
            'no-empty-character-class': 'off',
            'regexp/confusing-quantifier': 'warn',
            'regexp/control-character-escape': 'error',
            'regexp/match-any': 'error',
            'regexp/negation': 'error',
            'regexp/no-contradiction-with-assertion': 'error',
            'regexp/no-dupe-characters-character-class': 'error',
            'regexp/no-dupe-disjunctions': 'error',
            'regexp/no-empty-alternative': 'warn',
            'regexp/no-empty-capturing-group': 'error',
            'regexp/no-empty-character-class': 'error',
            'regexp/no-empty-group': 'error',
            'regexp/no-empty-lookarounds-assertion': 'error',
            'regexp/no-empty-string-literal': 'error',
            'regexp/no-escape-backspace': 'error',
            'regexp/no-extra-lookaround-assertions': 'error',
            'regexp/no-invalid-regexp': 'error',
            'regexp/no-invisible-character': 'error',
            'regexp/no-lazy-ends': 'warn',
            'regexp/no-legacy-features': 'error',
            'regexp/no-misleading-capturing-group': 'error',
            'regexp/no-misleading-unicode-character': 'error',
            'regexp/no-missing-g-flag': 'error',
            'regexp/no-non-standard-flag': 'error',
            'regexp/no-obscure-range': 'error',
            'regexp/no-optional-assertion': 'error',
            'regexp/no-potentially-useless-backreference': 'warn',
            'regexp/no-super-linear-backtracking': 'error',
            'regexp/no-trivially-nested-assertion': 'error',
            'regexp/no-trivially-nested-quantifier': 'error',
            'regexp/no-unused-capturing-group': 'error',
            'regexp/no-useless-assertions': 'error',
            'regexp/no-useless-backreference': 'error',
            'regexp/no-useless-character-class': 'error',
            'regexp/no-useless-dollar-replacements': 'error',
            'regexp/no-useless-escape': 'error',
            'regexp/no-useless-flag': 'warn',
            'regexp/no-useless-lazy': 'error',
            'regexp/no-useless-non-capturing-group': 'error',
            'regexp/no-useless-quantifier': 'error',
            'regexp/no-useless-range': 'error',
            'regexp/no-useless-set-operand': 'error',
            'regexp/no-useless-string-literal': 'error',
            'regexp/no-useless-two-nums-quantifier': 'error',
            'regexp/no-zero-quantifier': 'error',
            'regexp/optimal-lookaround-quantifier': 'warn',
            'regexp/optimal-quantifier-concatenation': 'error',
            'regexp/prefer-character-class': 'error',
            'regexp/prefer-d': 'error',
            'regexp/prefer-plus-quantifier': 'error',
            'regexp/prefer-predefined-assertion': 'error',
            'regexp/prefer-question-quantifier': 'error',
            'regexp/prefer-range': 'error',
            'regexp/prefer-set-operation': 'error',
            'regexp/prefer-star-quantifier': 'error',
            'regexp/prefer-unicode-codepoint-escapes': 'error',
            'regexp/prefer-w': 'error',
            'regexp/simplify-set-operations': 'error',
            'regexp/sort-flags': 'error',
            'regexp/strict': 'error',
            'regexp/use-ignore-case': 'error'
        },
        name: 'local/regexp/rules',
        ignores: ['**/*.md']
    },
    {
        name: 'local/test/setup',
        plugins: {
            test: testPlugin
        }
    },
    {
        files: [
            '**/__tests__/**/*.?([cm])[jt]s?(x)',
            '**/*.spec.?([cm])[jt]s?(x)',
            '**/*.test.?([cm])[jt]s?(x)',
            '**/*.bench.?([cm])[jt]s?(x)',
            '**/*.benchmark.?([cm])[jt]s?(x)'
        ],
        name: 'local/test/rules',
        rules: {
            'test/consistent-test-it': [
                'error',
                {
                    fn: 'it',
                    withinDescribe: 'it'
                }
            ],
            'test/no-identical-title': 'error',
            'test/no-import-node-test': 'error',
            'test/no-only-tests': 'error',
            'test/prefer-hooks-in-order': 'error',
            'test/prefer-lowercase-title': 'error',
            'local/no-top-level-await': 'off',
            'e18e/prefer-static-regex': 'off',
            'no-unused-expressions': 'off',
            'node/prefer-global/process': 'off',
            'ts/explicit-function-return-type': 'off'
        }
    },
    {
        languageOptions: {
            globals: {
                computed: 'readonly',
                defineEmits: 'readonly',
                defineExpose: 'readonly',
                defineProps: 'readonly',
                onMounted: 'readonly',
                onUnmounted: 'readonly',
                reactive: 'readonly',
                ref: 'readonly',
                shallowReactive: 'readonly',
                shallowRef: 'readonly',
                toRef: 'readonly',
                toRefs: 'readonly',
                watch: 'readonly',
                watchEffect: 'readonly'
            }
        },
        name: 'local/vue/setup',
        plugins: {
            vue: pluginVue
        }
    },
    {
        files: ['**/*.vue'],
        languageOptions: {
            parser: parserVue,
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                },
                extraFileExtensions: ['.vue'],
                parser: parserTs,
                sourceType: 'module'
            }
        },
        name: 'local/vue/rules',
        processor: mergeProcessors([pluginVue.processors['.vue'], processorVueBlocks({"blocks":{"styles":true}})]),
        rules: {
            'vue/comment-directive': 'error',
            'vue/jsx-uses-vars': 'error',
            'vue/multi-word-component-names': 'off',
            'vue/no-arrow-functions-in-watch': 'error',
            'vue/no-async-in-computed-properties': 'error',
            'vue/no-child-content': 'error',
            'vue/no-computed-properties-in-data': 'error',
            'vue/no-deprecated-data-object-declaration': 'error',
            'vue/no-deprecated-delete-set': 'error',
            'vue/no-deprecated-destroyed-lifecycle': 'error',
            'vue/no-deprecated-dollar-listeners-api': 'error',
            'vue/no-deprecated-dollar-scopedslots-api': 'error',
            'vue/no-deprecated-events-api': 'error',
            'vue/no-deprecated-filter': 'error',
            'vue/no-deprecated-functional-template': 'error',
            'vue/no-deprecated-html-element-is': 'error',
            'vue/no-deprecated-inline-template': 'error',
            'vue/no-deprecated-model-definition': 'error',
            'vue/no-deprecated-props-default-this': 'error',
            'vue/no-deprecated-router-link-tag-prop': 'error',
            'vue/no-deprecated-scope-attribute': 'error',
            'vue/no-deprecated-slot-attribute': 'error',
            'vue/no-deprecated-slot-scope-attribute': 'error',
            'vue/no-deprecated-v-bind-sync': 'error',
            'vue/no-deprecated-v-is': 'error',
            'vue/no-deprecated-v-on-native-modifier': 'error',
            'vue/no-deprecated-v-on-number-modifiers': 'error',
            'vue/no-deprecated-vue-config-keycodes': 'error',
            'vue/no-dupe-keys': 'off',
            'vue/no-dupe-v-else-if': 'error',
            'vue/no-duplicate-attributes': 'error',
            'vue/no-export-in-script-setup': 'error',
            'vue/no-expose-after-await': 'error',
            'vue/no-lifecycle-after-await': 'error',
            'vue/no-mutating-props': 'error',
            'vue/no-parsing-error': 'error',
            'vue/no-ref-as-operand': 'error',
            'vue/no-reserved-component-names': 'error',
            'vue/no-reserved-keys': 'error',
            'vue/no-reserved-props': 'error',
            'vue/no-shared-component-data': 'error',
            'vue/no-side-effects-in-computed-properties': 'error',
            'vue/no-template-key': 'error',
            'vue/no-textarea-mustache': 'error',
            'vue/no-unused-components': 'error',
            'vue/no-unused-vars': 'error',
            'vue/no-use-computed-property-like-method': 'error',
            'vue/no-use-v-if-with-v-for': 'error',
            'vue/no-useless-template-attributes': 'error',
            'vue/no-v-for-template-key-on-child': 'error',
            'vue/no-v-text-v-html-on-component': 'error',
            'vue/no-watch-after-await': 'error',
            'vue/prefer-import-from-vue': 'error',
            'vue/require-component-is': 'error',
            'vue/require-prop-type-constructor': 'error',
            'vue/require-render-return': 'error',
            'vue/require-slots-as-functions': 'error',
            'vue/require-toggle-inside-transition': 'error',
            'vue/require-v-for-key': 'error',
            'vue/require-valid-default-prop': 'error',
            'vue/return-in-computed-property': 'error',
            'vue/return-in-emits-validator': 'error',
            'vue/use-v-on-exact': 'error',
            'vue/valid-attribute-name': 'error',
            'vue/valid-define-emits': 'error',
            'vue/valid-define-options': 'error',
            'vue/valid-define-props': 'error',
            'vue/valid-next-tick': 'error',
            'vue/valid-template-root': 'error',
            'vue/valid-v-bind': 'error',
            'vue/valid-v-cloak': 'error',
            'vue/valid-v-else-if': 'error',
            'vue/valid-v-else': 'error',
            'vue/valid-v-for': 'error',
            'vue/valid-v-html': 'error',
            'vue/valid-v-if': 'error',
            'vue/valid-v-is': 'error',
            'vue/valid-v-memo': 'error',
            'vue/valid-v-model': 'error',
            'vue/valid-v-on': 'error',
            'vue/valid-v-once': 'error',
            'vue/valid-v-pre': 'error',
            'vue/valid-v-show': 'error',
            'vue/valid-v-slot': 'error',
            'vue/valid-v-text': 'error',
            'vue/attribute-hyphenation': 'warn',
            'vue/component-definition-name-casing': 'warn',
            'vue/first-attribute-linebreak': 'warn',
            'vue/html-closing-bracket-newline': 'warn',
            'vue/html-closing-bracket-spacing': 'warn',
            'vue/html-end-tags': 'warn',
            'vue/html-indent': ['error', 4],
            'vue/html-quotes': ['error', 'double'],
            'vue/html-self-closing': 'warn',
            'vue/max-attributes-per-line': 'off',
            'vue/multiline-html-element-content-newline': 'warn',
            'vue/mustache-interpolation-spacing': 'warn',
            'vue/no-multi-spaces': 'warn',
            'vue/no-spaces-around-equal-signs-in-attribute': 'warn',
            'vue/no-template-shadow': 'warn',
            'vue/one-component-per-file': 'warn',
            'vue/prop-name-casing': ['error', 'camelCase'],
            'vue/require-default-prop': 'off',
            'vue/require-explicit-emits': 'warn',
            'vue/require-prop-types': 'off',
            'vue/singleline-html-element-content-newline': 'warn',
            'vue/v-bind-style': 'warn',
            'vue/v-on-event-hyphenation': [
                'warn',
                'always',
                {
                    autofix: true
                }
            ],
            'vue/v-on-style': 'warn',
            'vue/v-slot-style': 'warn',
            'vue/attributes-order': 'warn',
            'vue/block-order': [
                'error',
                {
                    order: ['script', 'template', 'style']
                }
            ],
            'vue/no-lone-template': 'warn',
            'vue/no-multiple-slot-args': 'warn',
            'vue/no-required-prop-with-default': 'warn',
            'vue/no-v-html': 'off',
            'vue/order-in-components': 'warn',
            'vue/this-in-template': 'warn',
            'local/no-top-level-await': 'off',
            'node/prefer-global/process': 'off',
            'ts/explicit-function-return-type': 'off',
            'vue/component-name-in-template-casing': ['error', 'PascalCase'],
            'vue/component-options-name-casing': ['error', 'PascalCase'],
            'vue/component-tags-order': 'off',
            'vue/custom-event-name-casing': ['error', 'camelCase'],
            'vue/define-macros-order': [
                'error',
                {
                    order: ['defineOptions', 'defineProps', 'defineEmits', 'defineSlots']
                }
            ],
            'vue/dot-location': ['error', 'property'],
            'vue/dot-notation': [
                'error',
                {
                    allowKeywords: true
                }
            ],
            'vue/eqeqeq': ['error', 'smart'],
            'vue/no-empty-pattern': 'error',
            'vue/no-irregular-whitespace': 'error',
            'vue/no-loss-of-precision': 'error',
            'vue/no-restricted-syntax': ['error', 'DebuggerStatement', 'LabeledStatement', 'WithStatement'],
            'vue/no-restricted-v-bind': ['error', '/^v-/'],
            'vue/no-setup-props-reactivity-loss': 'off',
            'vue/no-sparse-arrays': 'error',
            'vue/no-unused-refs': 'error',
            'vue/no-useless-v-bind': 'error',
            'vue/object-shorthand': [
                'error',
                'always',
                {
                    avoidQuotes: true,
                    ignoreConstructors: false
                }
            ],
            'vue/prefer-separate-static-class': 'error',
            'vue/prefer-template': 'error',
            'vue/space-infix-ops': 'error',
            'vue/space-unary-ops': [
                'error',
                {
                    nonwords: false,
                    words: true
                }
            ],
            'vue/array-bracket-spacing': ['error', 'never'],
            'vue/arrow-spacing': [
                'error',
                {
                    after: true,
                    before: true
                }
            ],
            'vue/block-spacing': ['error', 'always'],
            'vue/block-tag-newline': [
                'error',
                {
                    multiline: 'always',
                    singleline: 'always'
                }
            ],
            'vue/brace-style': [
                'error',
                'stroustrup',
                {
                    allowSingleLine: true
                }
            ],
            'vue/comma-dangle': ['error', 'always-multiline'],
            'vue/comma-spacing': [
                'error',
                {
                    after: true,
                    before: false
                }
            ],
            'vue/comma-style': ['error', 'last'],
            'vue/html-comment-content-spacing': [
                'error',
                'always',
                {
                    exceptions: ['-']
                }
            ],
            'vue/key-spacing': [
                'error',
                {
                    afterColon: true,
                    beforeColon: false
                }
            ],
            'vue/keyword-spacing': [
                'error',
                {
                    after: true,
                    before: true
                }
            ],
            'vue/object-curly-newline': 'off',
            'vue/object-curly-spacing': ['error', 'always'],
            'vue/object-property-newline': [
                'error',
                {
                    allowAllPropertiesOnSameLine: true
                }
            ],
            'vue/operator-linebreak': ['error', 'before'],
            'vue/padding-line-between-blocks': ['error', 'always'],
            'vue/quote-props': ['error', 'consistent-as-needed'],
            'vue/space-in-parens': ['error', 'never'],
            'vue/template-curly-spacing': 'error'
        }
    },
    {
        name: 'local/jsonc/setup',
        plugins: {
            jsonc: pluginJsonc
        }
    },
    {
        files: ['**/*.json', '**/*.json5', '**/*.jsonc'],
        language: 'jsonc/x',
        name: 'local/jsonc/rules',
        rules: {
            'jsonc/no-bigint-literals': 'error',
            'jsonc/no-binary-expression': 'error',
            'jsonc/no-binary-numeric-literals': 'error',
            'jsonc/no-dupe-keys': 'error',
            'jsonc/no-escape-sequence-in-identifier': 'error',
            'jsonc/no-floating-decimal': 'error',
            'jsonc/no-hexadecimal-numeric-literals': 'error',
            'jsonc/no-infinity': 'error',
            'jsonc/no-multi-str': 'error',
            'jsonc/no-nan': 'error',
            'jsonc/no-number-props': 'error',
            'jsonc/no-numeric-separators': 'error',
            'jsonc/no-octal': 'error',
            'jsonc/no-octal-escape': 'error',
            'jsonc/no-octal-numeric-literals': 'error',
            'jsonc/no-parenthesized': 'error',
            'jsonc/no-plus-sign': 'error',
            'jsonc/no-regexp-literals': 'error',
            'jsonc/no-sparse-arrays': 'error',
            'jsonc/no-template-literals': 'error',
            'jsonc/no-undefined-value': 'error',
            'jsonc/no-unicode-codepoint-escapes': 'error',
            'jsonc/no-useless-escape': 'error',
            'jsonc/space-unary-ops': 'error',
            'jsonc/valid-json-number': 'error',
            'jsonc/vue-custom-block/no-parsing-error': 'error',
            'jsonc/array-bracket-spacing': ['error', 'never'],
            'jsonc/comma-dangle': ['error', 'never'],
            'jsonc/comma-style': ['error', 'last'],
            'jsonc/indent': ['error', 4],
            'jsonc/key-spacing': [
                'error',
                {
                    afterColon: true,
                    beforeColon: false
                }
            ],
            'jsonc/object-curly-newline': [
                'error',
                {
                    consistent: true,
                    multiline: true
                }
            ],
            'jsonc/object-curly-spacing': ['error', 'always'],
            'jsonc/object-property-newline': [
                'error',
                {
                    allowAllPropertiesOnSameLine: true
                }
            ],
            'jsonc/quote-props': 'error',
            'jsonc/quotes': 'error'
        }
    },
    {
        files: ['**/package.json'],
        name: 'local/sort/package-json',
        rules: {
            'jsonc/sort-array-values': [
                'error',
                {
                    order: {
                        type: 'asc'
                    },
                    pathPattern: '^files$'
                }
            ],
            'jsonc/sort-keys': [
                'error',
                {
                    order: [
                        'publisher',
                        'name',
                        'displayName',
                        'type',
                        'version',
                        'private',
                        'packageManager',
                        'description',
                        'author',
                        'contributors',
                        'license',
                        'funding',
                        'homepage',
                        'repository',
                        'bugs',
                        'keywords',
                        'categories',
                        'sideEffects',
                        'imports',
                        'exports',
                        'main',
                        'module',
                        'unpkg',
                        'jsdelivr',
                        'types',
                        'typesVersions',
                        'bin',
                        'icon',
                        'files',
                        'engines',
                        'activationEvents',
                        'contributes',
                        'scripts',
                        'scripts-info',
                        'peerDependencies',
                        'peerDependenciesMeta',
                        'dependencies',
                        'optionalDependencies',
                        'devDependencies',
                        'pnpm',
                        'overrides',
                        'resolutions',
                        'husky',
                        'simple-git-hooks',
                        'lint-staged',
                        'eslintConfig'
                    ],
                    pathPattern: '^$'
                },
                {
                    order: {
                        type: 'asc'
                    },
                    pathPattern: '^(?:dev|peer|optional|bundled)?[Dd]ependencies(Meta)?$'
                },
                {
                    order: {
                        type: 'asc'
                    },
                    pathPattern: '^(?:resolutions|overrides|pnpm.overrides)$'
                },
                {
                    order: {
                        type: 'asc'
                    },
                    pathPattern: '^workspaces\\.catalog$'
                },
                {
                    order: {
                        type: 'asc'
                    },
                    pathPattern: '^workspaces\\.catalogs\\.[^.]+$'
                },
                {
                    order: ['types', 'import', 'require', 'default'],
                    pathPattern: '^exports.*$'
                },
                {
                    order: ['pre-commit', 'prepare-commit-msg', 'commit-msg', 'post-commit', 'pre-rebase', 'post-rewrite', 'post-checkout', 'post-merge', 'pre-push', 'pre-auto-gc'],
                    pathPattern: '^(?:gitHooks|husky|simple-git-hooks)$'
                }
            ]
        }
    },
    {
        files: ['**/[jt]sconfig.json', '**/[jt]sconfig.*.json'],
        name: 'local/sort/tsconfig-json',
        rules: {
            'jsonc/sort-keys': [
                'error',
                {
                    order: ['extends', 'compilerOptions', 'references', 'files', 'include', 'exclude'],
                    pathPattern: '^$'
                },
                {
                    order: [
                        'incremental',
                        'composite',
                        'tsBuildInfoFile',
                        'disableSourceOfProjectReferenceRedirect',
                        'disableSolutionSearching',
                        'disableReferencedProjectLoad',
                        'target',
                        'jsx',
                        'jsxFactory',
                        'jsxFragmentFactory',
                        'jsxImportSource',
                        'lib',
                        'moduleDetection',
                        'noLib',
                        'reactNamespace',
                        'useDefineForClassFields',
                        'emitDecoratorMetadata',
                        'experimentalDecorators',
                        'libReplacement',
                        'baseUrl',
                        'rootDir',
                        'rootDirs',
                        'customConditions',
                        'module',
                        'moduleResolution',
                        'moduleSuffixes',
                        'noResolve',
                        'paths',
                        'resolveJsonModule',
                        'resolvePackageJsonExports',
                        'resolvePackageJsonImports',
                        'typeRoots',
                        'types',
                        'allowArbitraryExtensions',
                        'allowImportingTsExtensions',
                        'allowUmdGlobalAccess',
                        'allowJs',
                        'checkJs',
                        'maxNodeModuleJsDepth',
                        'strict',
                        'strictBindCallApply',
                        'strictFunctionTypes',
                        'strictNullChecks',
                        'strictPropertyInitialization',
                        'allowUnreachableCode',
                        'allowUnusedLabels',
                        'alwaysStrict',
                        'exactOptionalPropertyTypes',
                        'noFallthroughCasesInSwitch',
                        'noImplicitAny',
                        'noImplicitOverride',
                        'noImplicitReturns',
                        'noImplicitThis',
                        'noPropertyAccessFromIndexSignature',
                        'noUncheckedIndexedAccess',
                        'noUnusedLocals',
                        'noUnusedParameters',
                        'useUnknownInCatchVariables',
                        'declaration',
                        'declarationDir',
                        'declarationMap',
                        'downlevelIteration',
                        'emitBOM',
                        'emitDeclarationOnly',
                        'importHelpers',
                        'importsNotUsedAsValues',
                        'inlineSourceMap',
                        'inlineSources',
                        'mapRoot',
                        'newLine',
                        'noEmit',
                        'noEmitHelpers',
                        'noEmitOnError',
                        'outDir',
                        'outFile',
                        'preserveConstEnums',
                        'preserveValueImports',
                        'removeComments',
                        'sourceMap',
                        'sourceRoot',
                        'stripInternal',
                        'allowSyntheticDefaultImports',
                        'esModuleInterop',
                        'forceConsistentCasingInFileNames',
                        'isolatedDeclarations',
                        'isolatedModules',
                        'preserveSymlinks',
                        'verbatimModuleSyntax',
                        'erasableSyntaxOnly',
                        'skipDefaultLibCheck',
                        'skipLibCheck'
                    ],
                    pathPattern: '^compilerOptions$'
                }
            ]
        }
    },
    {
        name: 'local/yaml/setup',
        plugins: {
            yaml: pluginYaml
        }
    },
    {
        files: ['**/*.y?(a)ml'],
        languageOptions: {
            parser: parserYaml
        },
        name: 'local/yaml/rules',
        rules: {
            'style/spaced-comment': 'off',
            'yaml/block-mapping': 'error',
            'yaml/block-sequence': 'error',
            'yaml/no-empty-key': 'error',
            'yaml/no-empty-sequence-entry': 'error',
            'yaml/no-irregular-whitespace': 'error',
            'yaml/plain-scalar': 'error',
            'yaml/vue-custom-block/no-parsing-error': 'error',
            'yaml/block-mapping-question-indicator-newline': 'error',
            'yaml/block-sequence-hyphen-indicator-newline': 'error',
            'yaml/flow-mapping-curly-newline': 'error',
            'yaml/flow-mapping-curly-spacing': 'error',
            'yaml/flow-sequence-bracket-newline': 'error',
            'yaml/flow-sequence-bracket-spacing': 'error',
            'yaml/indent': ['error', 4],
            'yaml/key-spacing': 'error',
            'yaml/no-multiple-empty-lines': [
                'error',
                {
                    max: 1,
                    maxBOF: 0,
                    maxEOF: 0
                }
            ],
            'yaml/no-tab-indent': 'error',
            'yaml/quotes': [
                'error',
                {
                    avoidEscape: true,
                    prefer: 'single'
                }
            ],
            'yaml/spaced-comment': 'error'
        }
    },
    {
        name: 'local/toml/setup',
        plugins: {
            toml: pluginToml
        }
    },
    {
        files: ['**/*.toml'],
        languageOptions: {
            parser: parserToml
        },
        name: 'local/toml/rules',
        rules: {
            'style/spaced-comment': 'off',
            'toml/comma-style': 'error',
            'toml/keys-order': 'error',
            'toml/no-space-dots': 'error',
            'toml/no-unreadable-number-separator': 'error',
            'toml/precision-of-fractional-seconds': 'error',
            'toml/precision-of-integer': 'error',
            'toml/tables-order': 'error',
            'toml/vue-custom-block/no-parsing-error': 'error',
            'toml/array-bracket-newline': 'error',
            'toml/array-bracket-spacing': 'error',
            'toml/array-element-newline': 'error',
            'toml/indent': ['error', 4],
            'toml/inline-table-curly-spacing': 'error',
            'toml/key-spacing': 'error',
            'toml/padding-line-between-pairs': 'error',
            'toml/padding-line-between-tables': 'error',
            'toml/quoted-keys': 'error',
            'toml/spaced-comment': 'error',
            'toml/table-bracket-spacing': 'error'
        }
    },
    {
        name: 'local/markdown/setup',
        plugins: {
            markdown: pluginMarkdown
        }
    },
    {
        files: ['**/*.md'],
        ignores: ['**/*.md/*.md'],
        name: 'local/markdown/processor',
        processor: mergeProcessors([pluginMarkdown.processors.markdown, processorPassThrough])
    },
    {
        files: ['**/*.md'],
        language: 'markdown/gfm',
        name: 'local/markdown/parser'
    },
    {
        files: ['**/*.md'],
        name: 'local/markdown/rules',
        rules: {
            'markdown/fenced-code-language': 'off',
            'markdown/heading-increment': 'error',
            'markdown/no-duplicate-definitions': 'error',
            'markdown/no-empty-definitions': 'error',
            'markdown/no-empty-images': 'error',
            'markdown/no-empty-links': 'error',
            'markdown/no-invalid-label-refs': 'error',
            'markdown/no-missing-atx-heading-space': 'error',
            'markdown/no-missing-label-refs': 'off',
            'markdown/no-missing-link-fragments': 'error',
            'markdown/no-multiple-h1': 'error',
            'markdown/no-reference-like-urls': 'error',
            'markdown/no-reversed-media-syntax': 'error',
            'markdown/no-space-in-emphasis': 'error',
            'markdown/no-unused-definitions': 'error',
            'markdown/require-alt-text': 'error',
            'markdown/table-column-count': 'error'
        }
    },
    {
        files: ['**/*.md/**/*.?([cm])[jt]s?(x)', '**/*.md/**/*.vue'],
        languageOptions: {
            parserOptions: {
                ecmaFeatures: {
                    impliedStrict: true
                }
            }
        },
        name: 'local/markdown/disables/code',
        rules: {
            'local/no-top-level-await': 'off',
            'e18e/prefer-static-regex': 'off',
            'no-alert': 'off',
            'no-console': 'off',
            'no-labels': 'off',
            'no-lone-blocks': 'off',
            'no-restricted-syntax': 'off',
            'no-undef': 'off',
            'no-unused-expressions': 'off',
            'no-unused-labels': 'off',
            'no-unused-vars': 'off',
            'node/prefer-global/process': 'off',
            'style/comma-dangle': 'off',
            'style/eol-last': 'off',
            'style/padding-line-between-statements': 'off',
            'ts/consistent-type-imports': 'off',
            'ts/explicit-function-return-type': 'off',
            'ts/no-namespace': 'off',
            'ts/no-redeclare': 'off',
            'ts/no-require-imports': 'off',
            'ts/no-unused-expressions': 'off',
            'ts/no-unused-vars': 'off',
            'ts/no-use-before-define': 'off',
            'unicode-bom': 'off',
            'unused-imports/no-unused-imports': 'off',
            'unused-imports/no-unused-vars': 'off'
        }
    },
    {
        files: ['**/scripts/**/*.?([cm])[jt]s?(x)'],
        name: 'local/disables/scripts',
        rules: {
            'local/no-top-level-await': 'off',
            'no-console': 'off',
            'ts/explicit-function-return-type': 'off'
        }
    },
    {
        files: ['**/cli/**/*.?([cm])[jt]s?(x)', '**/cli.?([cm])[jt]s?(x)'],
        name: 'local/disables/cli',
        rules: {
            'local/no-top-level-await': 'off',
            'no-console': 'off'
        }
    },
    {
        files: ['**/bin/**/*', '**/bin.?([cm])[jt]s?(x)'],
        name: 'local/disables/bin',
        rules: {
            'local/no-import-dist': 'off',
            'local/no-import-node-modules-by-path': 'off'
        }
    },
    {
        files: ['**/*.d.?([cm])ts'],
        name: 'local/disables/dts',
        rules: {
            'eslint-comments/no-unlimited-disable': 'off',
            'no-restricted-syntax': 'off',
            'unused-imports/no-unused-vars': 'off'
        }
    },
    {
        files: ['**/*.js', '**/*.cjs'],
        name: 'local/disables/cjs',
        rules: {
            'ts/no-require-imports': 'off'
        }
    },
    {
        files: ['**/*.config.?([cm])[jt]s?(x)', '**/*.config.*.?([cm])[jt]s?(x)'],
        name: 'local/disables/config-files',
        rules: {
            'local/no-top-level-await': 'off',
            'no-console': 'off',
            'ts/explicit-function-return-type': 'off'
        }
    },
    {
        files: ['**/*.vue'],
        plugins: {
            'better-tailwindcss': betterTailwindcss
        },
        settings: {
            'better-tailwindcss': {
                entryPoint: 'src/style.css'
            }
        },
        rules: {
            'vue/operator-linebreak': ['error', 'after'],
            'vue/block-order': 'off',
            'vue/first-attribute-linebreak': [
                'error',
                {
                    singleline: 'beside',
                    multiline: 'below'
                }
            ],
            'vue/html-closing-bracket-newline': [
                'error',
                {
                    singleline: 'never',
                    multiline: 'always',
                    selfClosingTag: {
                        singleline: 'never',
                        multiline: 'always'
                    }
                }
            ],
            'vue/max-attributes-per-line': [
                'error',
                {
                    singleline: {
                        max: 8
                    },
                    multiline: {
                        max: 1
                    }
                }
            ],
            'vue/max-len': [
                'error',
                {
                    code: 220,
                    template: 220,
                    comments: 220,
                    tabWidth: 4,
                    ignoreUrls: true
                }
            ],
            'vue/singleline-html-element-content-newline': 'off',
            'vue/attributes-order': 'off',
            'vue/valid-template-root': 'off',
            'unicorn/filename-case': [
                'error',
                {
                    case: 'pascalCase',
                    checkDirectories: false
                }
            ],
            'max-lines': [
                'error',
                {
                    max: 1500,
                    skipBlankLines: true,
                    skipComments: true
                }
            ],
            'style/operator-linebreak': 'off',
            'vue/no-restricted-class': 'off',
            'better-tailwindcss/no-unknown-classes': [
    'error',
    {
        ignore: ['^animate__[A-Za-z0-9_-]+$', '^[a-z0-9]+(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)*(?:--[a-z0-9]+(?:-[a-z0-9]+)*)*$']
    }
]
        },
        name: 'local/custom-1'
    },
    {
        files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
        rules: {
            'max-lines': [
                'error',
                {
                    max: 1500,
                    skipBlankLines: true,
                    skipComments: true
                }
            ],
            'style/max-len': [
                'error',
                {
                    code: 220,
                    tabWidth: 4,
                    ignoreUrls: true
                }
            ]
        },
        name: 'local/custom-2'
    },
    {
        rules: {
            'style/indent': 'warn',
            'style/eol-last': 'off',
            'style/key-spacing': 'off',
            'style/comma-dangle': 'off',
            'style/spaced-comment': 'off',
            'style/no-tabs': 'off',
            'style/no-multiple-empty-lines': [
                'error',
                {
                    max: 1,
                    maxBOF: 0,
                    maxEOF: 0
                }
            ],
            'style/brace-style': 'off',
            'style/quotes': 'warn',
            'style/no-trailing-spaces': 'off',
            'style/arrow-parens': 'off',
            'style/member-delimiter-style': 'off',
            'node/prefer-global/process': 'off',
            'array-callback-return': 'off',
            'perfectionist/sort-imports': 'off',
            'perfectionist/sort-named-imports': 'off',
            'jsdoc/check-param-names': 'off',
            'ts/no-use-before-define': 'off',
            'ts/no-explicit-any': 'error',
            'no-useless-catch': 'error',
            'no-console': 'warn'
        },
        ignores: ['**/*.md'],
        name: 'local/custom-3'
    },
    {
        rules: {
            'local/top-level-function': 'off',
            'local/if-newline': 'off',
            'local/curly': 'off',
            'local/consistent-list-newline': 'off'
        },
        ignores: ['**/*.md'],
        name: 'local/custom-4'
    }
]

if (!tailwindEnabled) {
    const vueOverrides = configs.find(config => config.name === 'local/custom-1')
    delete vueOverrides.plugins['better-tailwindcss']
    delete vueOverrides.settings['better-tailwindcss']
    delete vueOverrides.rules['better-tailwindcss/no-unknown-classes']
}

export default [gitignore({ name: 'local/gitignore', strict: false }), ...configs]
