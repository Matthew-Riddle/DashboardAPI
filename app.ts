import express, { Request, Response, Application} from 'express'
import cors from 'cors'
import fs from 'node:fs/promises'
import path from 'path'
import os from 'node:os'

const app = express()
const port = 3000
const homeDir = os.homedir()
const TARGET_DIR = '~/Pictures/'

app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello from the api!')
})

app.get('/folder', async (req, res) => {
  const dirents = await fs.readdir(path.join(homeDir, 'Pictures'), { withFileTypes: true }) 
  const files = dirents.map(file => ({
      name: file.name,
      isDirectory: file.isDirectory(),
      icon: file.isDirectory() ? 'pi pi-folder' : 'pi pi-file-video'
    }))
  console.log(files)

  res.json(files)
})
app.listen(port, () => {
  console.log(`API running on port ${port}`)
})
