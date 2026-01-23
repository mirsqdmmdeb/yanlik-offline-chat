import { useState, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useFileReader, FileContent } from '@/hooks/useFileReader';
import { FileText, Upload, X, File, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFileProcessed: (content: string, fileName: string) => void;
}

const FileUploadDialog = ({ open, onOpenChange, onFileProcessed }: FileUploadDialogProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [processedFile, setProcessedFile] = useState<FileContent | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { readFile, isLoading, error, formatFileSize, getSupportedFormats } = useFileReader();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const processFile = async (file: File) => {
    const result = await readFile(file);
    if (result) {
      setProcessedFile(result);
    }
  };

  const handleUseFile = () => {
    if (processedFile) {
      onFileProcessed(processedFile.content, processedFile.name);
      setProcessedFile(null);
      onOpenChange(false);
    }
  };

  const handleClose = () => {
    setProcessedFile(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl glass">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Dosya Yükle
          </DialogTitle>
          <DialogDescription>
            PDF, TXT veya kod dosyalarınızı yükleyip içeriğini sohbete ekleyin
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {!processedFile ? (
            <>
              {/* Drop Zone */}
              <div
                className={cn(
                  "relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 text-center",
                  dragActive 
                    ? "border-primary bg-primary/10" 
                    : "border-border hover:border-primary/50 hover:bg-muted/50",
                  isLoading && "pointer-events-none opacity-50"
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={inputRef}
                  type="file"
                  className="hidden"
                  onChange={handleFileSelect}
                  accept=".pdf,.txt,.md,.json,.csv,.html,.css,.js,.ts,.tsx,.jsx,.py,.java,.c,.cpp,.h,.xml,.yaml,.yml,.sql,.sh,.bat,.ps1,.log,.env"
                />

                {isLoading ? (
                  <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                    <p className="text-muted-foreground">Dosya işleniyor...</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <p className="text-lg font-medium mb-1">
                        Dosyayı sürükleyip bırakın
                      </p>
                      <p className="text-sm text-muted-foreground">
                        veya{' '}
                        <button
                          type="button"
                          className="text-primary hover:underline font-medium"
                          onClick={() => inputRef.current?.click()}
                        >
                          dosya seçin
                        </button>
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Maksimum 10MB
                    </p>
                  </div>
                )}
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-sm text-destructive">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              {/* Supported Formats */}
              <div className="space-y-2">
                <p className="text-sm font-medium">Desteklenen Formatlar</p>
                <div className="flex flex-wrap gap-2">
                  {getSupportedFormats().slice(0, 10).map((format, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 rounded-md bg-muted text-xs text-muted-foreground"
                    >
                      {format}
                    </span>
                  ))}
                  <span className="px-2 py-1 rounded-md bg-muted text-xs text-muted-foreground">
                    +{getSupportedFormats().length - 10} daha
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* File Preview */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <File className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium truncate max-w-[300px]">{processedFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatFileSize(processedFile.size)}
                        {processedFile.pages && ` · ${processedFile.pages} sayfa`}
                      </p>
                    </div>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>

                {/* Content Preview */}
                <div className="space-y-2">
                  <p className="text-sm font-medium">İçerik Önizleme</p>
                  <ScrollArea className="h-48 rounded-lg border border-border bg-muted/30 p-4">
                    <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                      {processedFile.content.slice(0, 2000)}
                      {processedFile.content.length > 2000 && '...\n\n[İçerik kısaltıldı]'}
                    </pre>
                  </ScrollArea>
                  <p className="text-xs text-muted-foreground">
                    Toplam {processedFile.content.length.toLocaleString()} karakter
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setProcessedFile(null)}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Farklı Dosya Seç
                  </Button>
                  <Button
                    className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
                    onClick={handleUseFile}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Sohbete Ekle
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FileUploadDialog;
