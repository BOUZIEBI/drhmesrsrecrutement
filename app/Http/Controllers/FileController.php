use Illuminate\Support\Facades\Storage;
use ZipArchive;

class FileController extends Controller
{
    public function telecharger()
    {
        $privatePath = 'private/mon_fichier.pdf';
        $destinationDir = 'fichiertelecharger';
        $zipName = 'fichier.zip';

        // Vérifier si le fichier existe
        if (!Storage::exists($privatePath)) {
            abort(404, 'Fichier introuvable');
        }

        // Créer le dossier si inexistant
        if (!Storage::exists($destinationDir)) {
            Storage::makeDirectory($destinationDir);
        }

        // Copier le fichier vers fichiertelecharger
        $fileName = basename($privatePath);
        Storage::copy($privatePath, "$destinationDir/$fileName");

        // Chemin physique du zip
        $zipPath = storage_path("app/$destinationDir/$zipName");

        // Création du zip
        $zip = new ZipArchive;
        if ($zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE)) {
            $zip->addFile(
                storage_path("app/$destinationDir/$fileName"),
                $fileName
            );
            $zip->close();
        } else {
            abort(500, 'Impossible de créer le zip');
        }

        // Télécharger et supprimer après envoi
        return response()->download($zipPath)->deleteFileAfterSend(true);
    }
}

Storage::delete("$destinationDir/$fileName");




use Illuminate\Support\Facades\Storage;
use ZipArchive;

class FileController extends Controller
{
    public function telechargerMultiple()
    {
        // Liste des fichiers à zipper (chemins relatifs)
        $files = [
            'private/cv.pdf',
            'private/contrat.docx',
            'private/photo.png',
        ];

        $zipName = 'documents.zip';
        $destinationDir = 'fichiertelecharger';
        $zipPath = storage_path("app/$destinationDir/$zipName");

        // Créer le dossier si nécessaire
        if (!Storage::exists($destinationDir)) {
            Storage::makeDirectory($destinationDir);
        }

        $zip = new ZipArchive;

        if ($zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE)) {

            foreach ($files as $file) {

                // Vérifier si le fichier existe
                if (Storage::exists($file)) {
                    $zip->addFile(
                        storage_path("app/$file"),
                        basename($file) // nom dans le zip
                    );
                }
            }

            $zip->close();
        } else {
            abort(500, 'Impossible de créer le fichier ZIP');
        }

        // Télécharger et supprimer après envoi
        return response()->download($zipPath)->deleteFileAfterSend(true);
    }
}

/////////// Code avec 4 candidats ////////////////
use ZipArchive;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;

class ExportCandidatController extends Controller
{
    public function downloadAll()
    {
        $candidats = Candidate::with('files')->get(); // adapte ton modèle

        $basePath = storage_path('app/private/tmp/grandDossierCandidat');
        File::deleteDirectory($basePath);
        File::makeDirectory($basePath, 0755, true);

        // 1️⃣ Créer dossiers candidats + copier fichiers
        foreach ($candidats as $candidat) {
            $candidatFolder = $basePath . "/candidat_" . $candidat->id;
            File::makeDirectory($candidatFolder, 0755, true);

            foreach ($candidat->files as $file) {
                $source = storage_path("app/private/uploads/" . $file->path);
                $dest = $candidatFolder . "/" . $file->original_name;

                File::copy($source, $dest);
            }
        }

        // 2️⃣ Zip grand dossier
        $zipPath = storage_path('app/private/tmp/grandDossierCandidat.zip');
        $zip = new ZipArchive;
        $zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE);

        $files = new \RecursiveIteratorIterator(
            new \RecursiveDirectoryIterator($basePath),
            \RecursiveIteratorIterator::LEAVES_ONLY
        );

        foreach ($files as $file) {
            if (!$file->isDir()) {
                $filePath = $file->getRealPath();
                $relativePath = substr($filePath, strlen($basePath) + 1);
                $zip->addFile($filePath, $relativePath);
            }
        }

        $zip->close();

        // 3️⃣ Télécharger + supprimer zip
        return response()->download($zipPath, 'grandDossierCandidat.zip')
            ->deleteFileAfterSend(true);
    }
}
