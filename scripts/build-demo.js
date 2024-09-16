import fs from 'fs-extra'
import path from 'path'
import process from 'process'
const sourceFolder = path.join(process.cwd(), 'packages', 'vue3', 'dist')
const destinationFolder = path.join(process.cwd(), 'docs', '.vitepress', 'dist')
const destinationFolderDev = path.join(process.cwd(), 'docs', 'public')

fs.copy(sourceFolder, destinationFolder)
  .then(() => {
    console.log('Folder copied successfully!')
    const oldPath = `${destinationFolder}/index.html`
    const newPath = `${destinationFolder}/ex.html`
    fs.rename(oldPath, newPath)
      .then(() => {
        console.log('File renamed successfully!')
      })
      .catch((err) => {
        console.error('Error renaming file:', err)
      })
  })
  .catch((err) => {
    console.error('Error copying folder:', err)
  })
fs.copy(sourceFolder, destinationFolderDev)
  .then(() => {
    console.log('Folder copied successfully!')
    const oldPath = `${destinationFolderDev}/index.html`
    const newPath = `${destinationFolderDev}/ex.html`
    fs.rename(oldPath, newPath)
      .then(() => {
        console.log('File renamed successfully!')
      })
      .catch((err) => {
        console.error('Error renaming file:', err)
      })
  })
  .catch((err) => {
    console.error('Error copying folder:', err)
  })
