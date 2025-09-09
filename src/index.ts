import express, { Request } from 'express'
import connectDb from './lib/db'
import Category from './model/categorySchema'

const PORT = 3000
const app = express()

app.use(express.json())

connectDb()

app.get('/', (_, res) => {
  res.json({ message: "Welcome to Art Bucket!" })
})

app.get('/api/categories', async (_, res) => {
  const data = await Category.find()
  res.json(data)
})

app.post("/api/categories", async (req: Request, res) => {
  const { name, description } = req.body;
  const newcategory = new Category({ name, description })
  await newcategory.save()
  res.json(newcategory)
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
