import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Mail, Download, Loader2, CheckCircle2, XCircle, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from './ui/use-toast';

const FileUploadPlatform = ({ onLogout }) => {
  const [pdfFile, setPdfFile] = useState(null);
  const [emlFile, setEmlFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const {
    toast
  } = useToast();
  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;
    if (type === 'pdf' && file.type !== 'application/pdf') {
      toast({
        title: "Erro no arquivo",
        description: "Por favor, selecione apenas arquivos PDF",
        variant: "destructive"
      });
      return;
    }
    if (type === 'eml' && !file.name.endsWith('.eml')) {
      toast({
        title: "Erro no arquivo",
        description: "Por favor, selecione apenas arquivos EML",
        variant: "destructive"
      });
      return;
    }
    if (type === 'pdf') {
      setPdfFile(file);
    } else {
      setEmlFile(file);
    }
    toast({
      title: "Arquivo adicionado!",
      description: `${file.name} foi selecionado com sucesso`
    });
  };
  const handleSubmit = async () => {
    if (!pdfFile && !emlFile) {
      toast({
        title: "Nenhum arquivo selecionado",
        description: "Por favor, selecione pelo menos um arquivo PDF ou EML",
        variant: "destructive"
      });
      return;
    }
    setIsUploading(true);
    setUploadStatus(null);
    const formData = new FormData();
    if (pdfFile) formData.append('pdf', pdfFile);
    if (emlFile) formData.append('eml', emlFile);
    try {
      const response = await fetch('https://n8n.srv1028813.hstgr.cloud/webhook/extraction', {
        method: 'POST',
        body: formData
      });
      if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status}`);
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `resultado_${Date.now()}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      setUploadStatus('success');
      toast({
        title: "Sucesso! 🎉",
        description: "Arquivo Excel baixado com sucesso!"
      });
      setPdfFile(null);
      setEmlFile(null);
    } catch (error) {
      setUploadStatus('error');
      toast({
        title: "Erro no processamento",
        description: error.message || "Não foi possível processar os arquivos. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };
  const removeFile = type => {
    if (type === 'pdf') {
      setPdfFile(null);
    } else {
      setEmlFile(null);
    }
    toast({
      title: "Arquivo removido",
      description: "Arquivo foi removido da lista"
    });
  };
  return <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHs0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }} 
          className="text-center mb-12 flex justify-between items-center"
        >
          <div></div>
          <div className="flex-grow">
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-primary">Plataforma Extraction Block</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Envie seus arquivos PDF e EML para processamento automático e receba o resultado em Excel
            </p>
          </div>
          <Button onClick={onLogout} variant="ghost" className="text-muted-foreground hover:text-primary">
            <LogOut className="w-6 h-6" />
          </Button>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        scale: 0.95
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.5,
        delay: 0.2
      }} className="max-w-4xl mx-auto">
          <div className="bg-card/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-border p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <motion.div whileHover={{
              scale: 1.02
            }} className="relative">
                <input type="file" id="pdf-upload" accept=".pdf" onChange={e => handleFileChange(e, 'pdf')} className="hidden" />
                <label htmlFor="pdf-upload" className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-primary rounded-2xl cursor-pointer bg-secondary/30 hover:bg-secondary/50 transition-all duration-300 group">
                  <FileText className="w-16 h-16 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <span className="text-foreground font-semibold text-lg mb-2">Upload PDF</span>
                  <span className="text-muted-foreground text-sm">Clique para selecionar</span>
                </label>
                
                <AnimatePresence>
                  {pdfFile && <motion.div initial={{
                  opacity: 0,
                  y: 10
                }} animate={{
                  opacity: 1,
                  y: 0
                }} exit={{
                  opacity: 0,
                  y: -10
                }} className="mt-4 bg-card/50 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-8 h-8 text-primary" />
                        <div>
                          <p className="text-foreground font-medium text-sm truncate max-w-[200px]">{pdfFile.name}</p>
                          <p className="text-muted-foreground text-xs">{(pdfFile.size / 1024).toFixed(2)} KB</p>
                        </div>
                      </div>
                      <button onClick={() => removeFile('pdf')} className="text-destructive hover:text-destructive-foreground transition-colors">
                        <XCircle className="w-6 h-6" />
                      </button>
                    </motion.div>}
                </AnimatePresence>
              </motion.div>

              <motion.div whileHover={{
              scale: 1.02
            }} className="relative">
                <input type="file" id="eml-upload" accept=".eml" onChange={e => handleFileChange(e, 'eml')} className="hidden" />
                <label htmlFor="eml-upload" className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-primary rounded-2xl cursor-pointer bg-secondary/30 hover:bg-secondary/50 transition-all duration-300 group">
                  <Mail className="w-16 h-16 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <span className="text-foreground font-semibold text-lg mb-2">Upload EML</span>
                  <span className="text-muted-foreground text-sm">Clique para selecionar</span>
                </label>
                
                <AnimatePresence>
                  {emlFile && <motion.div initial={{
                  opacity: 0,
                  y: 10
                }} animate={{
                  opacity: 1,
                  y: 0
                }} exit={{
                  opacity: 0,
                  y: -10
                }} className="mt-4 bg-card/50 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Mail className="w-8 h-8 text-primary" />
                        <div>
                          <p className="text-foreground font-medium text-sm truncate max-w-[200px]">{emlFile.name}</p>
                          <p className="text-muted-foreground text-xs">{(emlFile.size / 1024).toFixed(2)} KB</p>
                        </div>
                      </div>
                      <button onClick={() => removeFile('eml')} className="text-destructive hover:text-destructive-foreground transition-colors">
                        <XCircle className="w-6 h-6" />
                      </button>
                    </motion.div>}
                </AnimatePresence>
              </motion.div>
            </div>

            <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 0.4
          }} className="flex justify-center">
              <Button onClick={handleSubmit} disabled={isUploading || !pdfFile && !emlFile} className="bg-gradient-to-r from-primary to-primary-foreground text-primary-foreground hover:from-primary/80 hover:to-primary-foreground/80 font-bold py-6 px-12 rounded-2xl text-lg shadow-2xl hover:shadow-primary/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                {isUploading ? <>
                    <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                    Processando...
                  </> : <>
                    <Upload className="w-6 h-6 mr-3" />
                    Enviar e Processar
                  </>}
              </Button>
            </motion.div>

            <AnimatePresence>
              {uploadStatus === 'success' && <motion.div initial={{
              opacity: 0,
              scale: 0.9
            }} animate={{
              opacity: 1,
              scale: 1
            }} exit={{
              opacity: 0,
              scale: 0.9
            }} className="mt-8 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-2xl p-6 flex items-center gap-4">
                  <CheckCircle2 className="w-12 h-12 text-green-300" />
                  <div>
                    <h3 className="text-foreground font-bold text-lg">Processamento Concluído!</h3>
                    <p className="text-muted-foreground">Seu arquivo Excel foi baixado com sucesso</p>
                  </div>
                </motion.div>}

              {uploadStatus === 'error' && <motion.div initial={{
              opacity: 0,
              scale: 0.9
            }} animate={{
              opacity: 1,
              scale: 1
            }} exit={{
              opacity: 0,
              scale: 0.9
            }} className="mt-8 bg-destructive/20 backdrop-blur-sm border border-destructive/30 rounded-2xl p-6 flex items-center gap-4">
                  <XCircle className="w-12 h-12 text-destructive" />
                  <div>
                    <h3 className="text-foreground font-bold text-lg">Erro no Processamento</h3>
                    <p className="text-destructive-foreground">Tente novamente ou verifique seus arquivos</p>
                  </div>
                </motion.div>}
            </AnimatePresence>
          </div>

          <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.6
        }} className="mt-8 bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border">
            <h3 className="text-foreground font-bold text-lg mb-4 flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              Como funciona?
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">1.</span>
                <span>Selecione um arquivo PDF, EML ou ambos</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">2.</span>
                <span>Clique em "Enviar e Processar" para iniciar a automação</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">3.</span>
                <span>Aguarde o processamento e o download automático do Excel</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </div>;
};
export default FileUploadPlatform;