import fs from 'fs'
import path from 'path'

interface User {
  id: string
  name: string
  email: string
  password: string
}

const usersFilePath = path.join(process.cwd(), 'data', 'users.json')

// Ensure data directory exists
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data')
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

export async function getUsers(): Promise<User[]> {
  ensureDataDirectory()
  
  if (!fs.existsSync(usersFilePath)) {
    return []
  }

  try {
    const fileContents = fs.readFileSync(usersFilePath, 'utf8')
    return JSON.parse(fileContents)
  } catch {
    return []
  }
}

export async function saveUser(user: User): Promise<void> {
  ensureDataDirectory()
  
  const users = await getUsers()
  users.push(user)
  
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2))
}

