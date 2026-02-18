import { useState, useRef } from 'react';
import { FileText, AlertCircle, X, Upload } from 'lucide-react';

interface PDFUploadProps {
  onFileSelect?: (file: File | null) => void;
  maxSizeMB?: number;
}

export default function PDFUpload({ onFileSelect, maxSizeMB = 10 }: PDFUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  const validateFile = (file: File): boolean => {
    if (file.type !== 'application/pdf') {
      setError('Seuls les fichiers PDF sont acceptés');
      return false;
    }

    if (file.size > maxSizeBytes) {
      setError(`La taille du fichier ne doit pas dépasser ${maxSizeMB}Mo`);
      return false;
    }

    return true;
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setError('');
      if (validateFile(file)) {
        setSelectedFile(file);
        onFileSelect?.(file);
      }
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    onFileSelect?.(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(2)} Ko`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} Mo`;
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="w-full">
        <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
            id="pdf-upload"
        />

        {!selectedFile ? (
            <label
            htmlFor="pdf-upload"
            className="flex flex-col items-center justify-center gap-3 px-6 py-8 sm:px-8 sm:py-10 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer group"
            >
            <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
            </div>
            <div className="text-center">
                <p className="font-semibold text-gray-900 text-sm sm:text-base">
                Cliquez pour charger un PDF
                </p>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Format accepté: PDF • Taille maximale: {maxSizeMB}Mo
                </p>
            </div>
            </label>
        ) : (
            <div className="space-y-4 ">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-6 bg-gradient-to-br from-green-50 border-2 border-dashed to-green-100 border-green-300 rounded-xl">
                <div className="flex items-center py-8 sm:px-8 sm:py-10 gap-3 sm:gap-4">
                    <div className="p-2 sm:p-3 bg-green-200 rounded-lg flex-shrink-0">
                        <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-green-700" />
                    </div>
                    <div className="min-w-0">
                        <p className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                        {selectedFile.name}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">
                        {formatFileSize(selectedFile.size)}
                        </p>
                    </div>
                </div>
                <button
                onClick={handleRemoveFile}
                className="self-start sm:self-center px-4 py-2 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-red-700 bg-red-100 hover:bg-red-200 rounded-lg transition-colors flex items-center gap-2"
                >
                <X className="w-4 h-4" />
                Supprimer
                </button>
            </div>

            </div>
        )}

        {error && (
            <div className="mt-4 flex flex-col sm:flex-row sm:items-start gap-3 p-4 sm:p-5 bg-red-50 border border-red-300 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 sm:mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
            </div>
        )}
    
    </div>
  );
}
