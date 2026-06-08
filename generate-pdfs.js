const {mdToPdf} = require('md-to-pdf');
const fs = require('fs');
const path = require('path');

const folders = ['flows', 'user-stories', 'tests'];
const baseDir = __dirname;

async function generatePdfs() {
  console.log('Iniciando a geração de PDFs...');
  
  for (const folder of folders) {
    const folderPath = path.join(baseDir, folder);
    
    if (!fs.existsSync(folderPath)) {
      console.log(`Pasta não encontrada: ${folderPath}`);
      continue;
    }
    
    const files = fs.readdirSync(folderPath).filter(file => file.endsWith('.md'));
    
    for (const file of files) {
      const mdFilePath = path.join(folderPath, file);
      const pdfFilePath = path.join(folderPath, file.replace('.md', '.pdf'));
      
      console.log(`Convertendo: ${mdFilePath} -> ${pdfFilePath}`);
      try {
        // A biblioteca md-to-pdf converte o arquivo MD e o salva no destino.
        // Ela também suporta Mermaid.js caso seja necessário adicionar na config,
        // mas na versão mais nova o suporte básico ou plugins via Markdown-It já ajudam.
        await mdToPdf({path: mdFilePath}, {dest: pdfFilePath});
        console.log(`Sucesso: ${file.replace('.md', '.pdf')}`);
      } catch (error) {
        console.error(`Erro ao converter ${file}:`, error.message);
      }
    }
  }
  
  console.log('Geração finalizada!');
}

generatePdfs();
