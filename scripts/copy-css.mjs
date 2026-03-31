import { mkdir, copyFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const from = fileURLToPath(new URL('../src/components/toast/toast.css', import.meta.url))
const to = fileURLToPath(new URL('../dist/toast.css', import.meta.url))

await mkdir(dirname(to), { recursive: true })
await copyFile(from, to)
