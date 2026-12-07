import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'

if (existsSync('.env')) {
  process.loadEnvFile('.env')
}

const required = ['NETLIFY_AUTH_TOKEN', 'NETLIFY_SITE_ID']
const missing = required.filter((name) => !process.env[name])

if (missing.length > 0) {
  console.error(`Missing ${missing.join(', ')}. Copy .env.example to .env and fill it in.`)
  process.exit(1)
}

const result = spawnSync('npx', ['--yes', 'netlify-cli', 'deploy', '--prod', '--dir=dist'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
})

process.exit(result.status ?? 1)
