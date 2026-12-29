import { defineConfig } from 'vite-plus';

export default defineConfig({
    lint: {
        ignorePatterns: ['**/dist/**', '**/node_modules/**', 'fixtures/**'],
    },
    fmt: {
        singleQuote: true,
        semi: true,
        printWidth: 100,
        tabWidth: 4,
        sortPackageJson: false,
        ignorePatterns: [
            '**/dist/**',
            '**/node_modules/**',
            'fixtures/**',
            '**/*.md',
            '**/*.mdx',
            '**/*.yaml',
            '**/*.yml',
            '**/package-lock.json',
            '**/*.lock',
            '**/.beads/**',
        ],
    },
});
